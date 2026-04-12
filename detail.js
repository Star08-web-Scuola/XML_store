const mm = document.getElementById("mm");
const pr = document.getElementById("pr");
const po = document.getElementById("po");
const items = JSON.parse(localStorage.getItem("items"));
const id = new URLSearchParams(window.location.search).get("id");
const addToCartBtn = document.getElementById("addToCartBtn");

document.addEventListener("DOMContentLoaded", () => {
    console.log(items);
    console.log(id);
    mm.textContent = `${items[id][0]} ${items[id][1]}`;
    pr.textContent = `${items[id][3]}€`;
    po.textContent = `${items[id][2]}cv`;
});

addToCartBtn.addEventListener("click", () => {
    if (loggedIn()){
        addToCart(id);
    } else {
        alert("Prima fai il login");
    }
});

