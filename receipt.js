const buyBtn = document.getElementById("buyCart");

document.addEventListener("DOMContentLoaded", () => {
    const cart = getCart();
    if (cart === null || cart.length <= 0) {
        buyBtn.setAttribute("disabled", true);
    }
})

buyBtn.addEventListener("click", () => {
    const cart = getCart();
    if (cart && cart.length > 0) {
        const receipt = new jsPDF();
        const receiptText = [
            "Negozio XML - Ricevuta",
            `Cliente: ${getUserName()} - ${getUserEmail()}`,
            `Data: ${new Date().toString().substring(0, 15)}`,
        ];

        for (let i = 0; i < cart.length; i++) {
            receiptText.push(`Articolo: ${cart[i][0]} ${cart[i][1]} | Prezzo: ${cart[i][3].replace("&", "")} EUR`);
        }
        receiptText.push("Totale: " + document.getElementById("cartPrice").textContent + " EUR");
        const text = receiptText.join("\n");
        console.log(text);
        receipt.text(receiptText, 15, 30);
        receipt.save(`Receipt_${getUserName()}`)
        eraseCart();
        window.location.replace("./index.html");
    }
})
