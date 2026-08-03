const usuario = {
  id: 101,
  nome: "Miguel Oliveira",
  email: "miguel@senai.br",
  ehAdmin: false
};

console.log("Nome do Usuário:", usuario.nome);
console.log("Email:", usuario.email);
console.log("Perfil:", usuario.ehAdmin ? "Administrador" : "Aluno");