import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Header from '@/components/Header';
import { db, auth, isFirebaseConfigured } from '@/lib/firebase';
import { User } from 'firebase/auth';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  getDocs,
  QueryConstraint,
} from 'firebase/firestore';

interface EducationalContent {
  id: string;
  title: string;
  body: string;
  category: string;
  region: string;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState(auth?.currentUser || null);
  const [loading, setLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [contents, setContents] = useState<EducationalContent[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    category: 'estudo',
    region: 'nacional',
    is_published: true,
  });

  // Verificar permissão de admin
  useEffect(() => {
    if (!isFirebaseConfigured) {
      router.push('/login');
      return;
    }

    const unsubscribe = auth?.onAuthStateChanged(async (currentUser: User | null) => {
      if (!currentUser) {
        router.push('/login');
        return;
      }

      setUser(currentUser);

      try {
        const token = await currentUser.getIdTokenResult(true);
        const hasAdminClaim = token.claims.admin === true;
        setIsAdmin(hasAdminClaim);

        if (!hasAdminClaim) {
          router.push('/');
        }
      } catch (error) {
        console.error('Erro ao verificar admin:', error);
        router.push('/');
      }
    });

    return () => unsubscribe?.();
  }, [router]);

  // Carregar conteúdos
  useEffect(() => {
    if (!isAdmin) return;

    const loadContents = async () => {
      try {
        setLoading(true);
        const q = query(
          collection(db, 'educational_content'),
          where('region', '==', 'nacional')
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as EducationalContent[];
        setContents(data);
      } catch (error) {
        console.error('Erro ao carregar conteúdos:', error);
      } finally {
        setLoading(false);
      }
    };

    loadContents();
  }, [isAdmin]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSave = async () => {
    if (!formData.title.trim() || !formData.body.trim()) {
      alert('Título e conteúdo são obrigatórios');
      return;
    }

    setLoading(true);
    try {
      const data = {
        ...formData,
        updated_at: new Date().toISOString(),
      };

      if (editingId) {
        // Atualizar
        await updateDoc(doc(db, 'educational_content', editingId), data);
        alert('Conteúdo atualizado com sucesso!');
      } else {
        // Criar novo
        await addDoc(collection(db, 'educational_content'), {
          ...data,
          created_at: new Date().toISOString(),
        });
        alert('Conteúdo criado com sucesso!');
      }

      // Recarregar lista
      const q = query(collection(db, 'educational_content'), where('region', '==', 'nacional'));
      const snapshot = await getDocs(q);
      const updatedData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as EducationalContent[];
      setContents(updatedData);

      // Limpar form
      setFormData({ title: '', body: '', category: 'estudo', region: 'nacional', is_published: true });
      setEditingId(null);
      setShowForm(false);
    } catch (error) {
      console.error('Erro ao salvar:', error);
      alert('Erro ao salvar conteúdo');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (content: EducationalContent) => {
    setFormData({
      title: content.title,
      body: content.body,
      category: content.category,
      region: content.region,
      is_published: content.is_published,
    });
    setEditingId(content.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja deletar este conteúdo?')) {
      return;
    }

    setLoading(true);
    try {
      await deleteDoc(doc(db, 'educational_content', id));
      alert('Conteúdo deletado com sucesso!');

      // Recarregar lista
      const q = query(collection(db, 'educational_content'), where('region', '==', 'nacional'));
      const snapshot = await getDocs(q);
      const updatedData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as EducationalContent[];
      setContents(updatedData);
    } catch (error) {
      console.error('Erro ao deletar:', error);
      alert('Erro ao deletar conteúdo');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({ title: '', body: '', category: 'estudo', region: 'nacional', is_published: true });
    setEditingId(null);
    setShowForm(false);
  };

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-center">
          <p className="text-gray-600">Verificando permissões...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title='Admin' />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Painel Administrativo</h1>
          <p className="text-gray-600">Gerencie conteúdos educacionais</p>
        </div>

        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            disabled={loading}
            className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            + Novo Conteúdo
          </button>
        )}

        {/* Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">
              {editingId ? 'Editar Conteúdo' : 'Novo Conteúdo'}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Título *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Ex: Primeiros Socorros"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Conteúdo *
                </label>
                <textarea
                  name="body"
                  value={formData.body}
                  onChange={handleInputChange}
                  placeholder="Digite o conteúdo educacional..."
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Categoria
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="estudo">Estudo</option>
                    <option value="saude">Saúde</option>
                    <option value="seguranca">Segurança</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Região
                  </label>
                  <select
                    name="region"
                    value={formData.region}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="nacional">Nacional</option>
                    <option value="norte">Norte</option>
                    <option value="nordeste">Nordeste</option>
                    <option value="centro-oeste">Centro-Oeste</option>
                    <option value="sudeste">Sudeste</option>
                    <option value="sul">Sul</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="is_published"
                  checked={formData.is_published}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600"
                />
                <label className="ml-2 text-sm font-medium text-gray-700">
                  Publicar conteúdo
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  {loading ? 'Salvando...' : 'Salvar'}
                </button>
                <button
                  onClick={handleCancel}
                  disabled={loading}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 disabled:opacity-50"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Lista */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Conteúdos ({contents.length})</h2>

            {loading && !showForm ? (
              <p className="text-gray-500">Carregando...</p>
            ) : contents.length === 0 ? (
              <p className="text-gray-500">Nenhum conteúdo criado ainda</p>
            ) : (
              <div className="space-y-4">
                {contents.map((content) => (
                  <div key={content.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{content.title}</h3>
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{content.body}</p>
                        <div className="flex gap-2 mt-2">
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                            {content.category}
                          </span>
                          <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                            {content.region}
                          </span>
                          <span
                            className={`text-xs px-2 py-1 rounded ${
                              content.is_published
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {content.is_published ? 'Publicado' : 'Rascunho'}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => handleEdit(content)}
                          disabled={loading}
                          className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(content.id)}
                          disabled={loading}
                          className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
                        >
                          Deletar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
