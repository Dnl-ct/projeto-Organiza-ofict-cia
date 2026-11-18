const app = document.querySelector("#app");
app.innerHTML = templateHome();

const linkHome = document.querySelector("#home");

linkHome.addEventListener("click", function (event) {
  event.preventDefault();
  app.innerHTML = templateHome();
});

const linkProjetos = document.querySelector("#projetos");

linkProjetos.addEventListener("click", function (event) {
  event.preventDefault();
  app.innerHTML = templateProjetos();
});

const linkVoluntarios = document.querySelector("#voluntarios");

linkVoluntarios.addEventListener("click", function (event) {
  event.preventDefault();
  app.innerHTML = templateVoluntarios();
});

document.addEventListener("click", function (event) {
  const linkHistoria = event.target.closest("#historia");
  if (!linkHistoria) return;

  event.preventDefault();
  app.innerHTML = templateSobre();
});

//const linkProjetos = document.querySelector("#projetos");

//("click", (event) => {
// event.preventDefault(); // só para testar sem sair da página
// console.log("Funcionando!");
//});
