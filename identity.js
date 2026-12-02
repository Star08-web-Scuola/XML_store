
const ID_loginf = document.getElementById("ID_loginf");
const ID_name = document.getElementById("ID_name");
const ID_em = document.getElementById("ID_em");
const ID_loginBtn = document.getElementById("ID_LoginBtn");
const ID_logoutf = document.getElementById("ID_logoutf");
const ID_logoutBtn = document.getElementById("ID_logoutBtn");

document.addEventListener("DOMContentLoaded", () => {
    const data = JSON.parse(localStorage.getItem("logindata"));
    if (data){
        ID_loginf.style.display = "none";
        ID_logoutf.style.display = "block";
    }
})

ID_loginBtn.addEventListener("click", () => {
    localStorage.setItem("logindata", JSON.stringify({
      name: ID_name.value,
      email: ID_em.value
    }))
    window.location.replace("./index.html");
})

ID_logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("logindata");
    window.location.replace("./index.html")
})
