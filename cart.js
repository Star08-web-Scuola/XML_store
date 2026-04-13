const cartP = document.getElementById("cartP");
const cartPrice = document.getElementById("cartPrice");

function getCart(){
    return JSON.parse(localStorage.getItem("cart"));
}

function eraseCart(){
    localStorage.removeItem("cart");
}

function addToCart(id) {
    const data = getCart();
    const prods = JSON.parse(localStorage.getItem("items"));
    const prod = [prods[id][0], prods[id][1], prods[id][2], prods[id][3]]
    let cart = []
    if (data) {
        cart = data
    }
    cart.push(prod);
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.href = "./index.html"
}

function removeFromCart(id) {
    const cart = getCart();
    if (!cart) {
        alert("Non c'è nulla nel carrello");
    }
    if (cart) {
        cart.splice(id, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.reload();
}

function isCartEmpty(){
    const cart = getCart();
    if (cart === null){
        return false;
    }
    return cart.length > 0;
}



if (cartP && cartPrice) {
    const cart = getCart();
    if (!cart) {
        let h1 = document.createElement("h1");
        h1.textContent = "Carrello Vuoto";
        cartP.append(h1);
    } else {
        let p = 0;
        for (let i = 0; i < cart.length; i++) {
            
            const art = document.createElement("article")
            art.innerHTML = `
            <p>Marca: ${cart[i][0]}</p>
            <p>Modello: ${cart[i][1]}</p>
            <p>Potenza: ${cart[i][2]}cv</p>
            <p>Prezzo: ${cart[i][3]}€</p>
            <button onclick="removeFromCart(${i})">Rimuovi</button>
            `;
            cartP.appendChild(art);
            p += parseInt(cart[i][3]);
        }
        cartPrice.textContent = p;
    }
}