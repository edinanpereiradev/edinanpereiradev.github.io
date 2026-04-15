const projetos = [
  {
    nome: "Projeto 1",
    descricao: "Sistema de cadastro simples",
    link: "#"
  },
  {
    nome: "Projeto 2",
    descricao: "Landing page responsiva",
    link: "#"
  },
  {
    nome: "Projeto 3",
    descricao: "Aplicação com JavaScript",
    link: "#"
  }
];

const container = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const div = document.createElement("div");
  div.classList.add("projeto");

  div.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
    <a href="${projeto.link}" target="_blank">Ver projeto</a>
  `;

  container.appendChild(div);
});
