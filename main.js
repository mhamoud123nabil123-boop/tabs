let tabsLi = document.querySelectorAll("li");
let divs = document.querySelectorAll(".content div");

for (let index = 0; index < tabsLi.length; index++) {
  tabsLi[index].addEventListener("click", (e) => {
    for (let index = 0; index < tabsLi.length; index++) {
      tabsLi[index].classList.remove("active");
    }
    e.currentTarget.classList.add("active");
    for (let index = 0; index < divs.length; index++) {
      divs[index].style.display = "none";
    }
    document.querySelector(e.currentTarget.dataset.conentent).style.display =
      "block";
  });
}
