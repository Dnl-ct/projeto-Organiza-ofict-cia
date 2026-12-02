const app = document.querySelector("#app");
app.innerHTML = templateHome();

const linkHome = document.querySelector("#home");

linkHome.addEventListener("click", function (event) {
  event.preventDefault();
  app.innerHTML = templateHome();
});

document.addEventListener("click", function (event) {
  const linkProjetos = event.target.closest("#projetos");
  if (!linkProjetos) return;

  event.preventDefault();
  app.innerHTML = templateProjetos();
});

document.addEventListener("click", function (event) {
  const linkVoluntarios = event.target.closest("#voluntarios");
  if (!linkVoluntarios) return;

  event.preventDefault();
  app.innerHTML = templateVoluntarios();
});

document.addEventListener("click", function (event) {
  const linkHistoria = event.target.closest("#historia");
  if (!linkHistoria) return;

  event.preventDefault();

  app.innerHTML = templateSobre();
});

document.addEventListener("click", function (event) {
  const linkDoacao = event.target.closest("#doacao");
 
  event.preventDefault();
  console.log("Funciona!")
});

const formulario = document.querySelector(".formulario");

if (formulario) {
  formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Obrigado por se inscrever! Entraremos em contato em breve. 🌱");
    formulario.reset();
  });
}
