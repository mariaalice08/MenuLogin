const menu = document.getElementById("itensMenu");


function mudarTamanho() {
  if (window.innerWidth >= 768) {
    menu.style.display = "block";
  } else {
    menu.style.display = "none";
  }
}


const modeIcon = document.getElementById("mode-icon");
const body = document.querySelector('body');
const main = document.querySelector('main');

modeIcon.addEventListener("click", () => {

//   body.classList.toggle("dark");
//   main.classList.toggle("dark");

  if (modeIcon.classList.contains("fa-moon")) {
    modeIcon.classList.remove("fa-moon");
    modeIcon.classList.add("fa-sun");
    body.classList.add('dark');
    main.classList.add("dark");
   
  } else {
    modeIcon.classList.remove("fa-sun");
    modeIcon.classList.add("fa-moon");
    body.classList.remove("dark");
    main.classList.remove("dark");
  }
});