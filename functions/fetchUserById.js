// 9. Simula busca assíncrona (Promise)
function fetchUserById(id) {
  return new Promise((resolve, reject) => {
    if (!id) reject(new Error("ID inválido"));

    setTimeout(() => {
      resolve({ id, name: "Usuário Teste" });
    }, 100);
  });
}

module.exports = { fetchUserById };
