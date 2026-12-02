const ID_name = document.getElementById("ID_name");
const ID_cart = document.getElementById("ID_cart");
const ID_lobtn = document.getElementById("ID_Lobtn");
const data = JSON.parse(localStorage.getItem("logindata"));

document.addEventListener("DOMContentLoaded", () => {
    if (loggedIn) {
        ID_name.textContent = getUserName();
        if (ID_cart) {
            ID_cart.removeAttribute("style");
        }
        ID_lobtn.textContent = "Logout";
    }
});

function getUserName() {
    return data.name || "Anon";
}

function getUserEmail() {
  return data.email || "anon@example.com"
}

function loggedIn() {
    if (data) {
        return true
    }
    return false
}
