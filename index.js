import loadHome from "./home.js"
const div = document.querySelector(".third")
function showTab(loadTab){
   div.textContent = ""
   loadTab()
}
const home = document.querySelector(".home")
home.addEventListener("click", ()=> showTab(loadHome))
const menu = document.querySelector(".menu")
menu.addEventListener("click", ()=> showTab(loadMenu))
const contact = document.querySelector(".contact")
contact.addEventListener("click", ()=> showTab(loadContact))
loadHome()
