/**
 * Script para definir um usuário como admin no Firebase.
 * 
 * Uso:
 *   node scripts/set-admin.js <email-do-usuario>
 * 
 * Exemplo:
 *   node scripts/set-admin.js admin@guardia.com
 * 
 * Pré-requisito: baixe a chave de serviço do Firebase Console:
 *   Project Settings → Service accounts → Generate new private key
 *   Salve o arquivo como scripts/serviceAccountKey.json
 */

const admin = require('firebase-admin');
const path = require('path');

const serviceAccountPath = path.join(__dirname, 'serviceAccountKey.json');
const email = process.argv[2];

if (!email) {
  console.error('❌ Informe o email do usuário: node scripts/set-admin.js <email>');
  process.exit(1);
}

let serviceAccount;
try {
  serviceAccount = require(serviceAccountPath);
} catch {
  console.error('❌ Arquivo serviceAccountKey.json não encontrado em scripts/');
  console.error('   Acesse: Firebase Console → Project Settings → Service accounts → Generate new private key');
  process.exit(1);
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

async function setAdmin(email) {
  try {
    const user = await admin.auth().getUserByEmail(email);
    await admin.auth().setCustomUserClaims(user.uid, { admin: true });
    console.log(`✅ Usuário ${email} agora é admin!`);
    console.log(`   UID: ${user.uid}`);
    console.log('');
    console.log('   ⚠️  O usuário precisa fazer logout e login novamente para o claim ser atualizado.');
  } catch (err) {
    if (err.code === 'auth/user-not-found') {
      console.error(`❌ Usuário com email "${email}" não encontrado.`);
      console.error('   Crie a conta primeiro pelo app em /login');
    } else {
      console.error('❌ Erro:', err.message);
    }
  } finally {
    process.exit(0);
  }
}

setAdmin(email);
