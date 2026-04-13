const itemsFile = document.getElementById("itemsFile");
const loadItemsBTN = document.getElementById("loadItems");
const deleteItemsBTN = document.getElementById("deleteItems");
const itms = document.getElementById("itms");

document.addEventListener("DOMContentLoaded", loadItems);

loadItemsBTN.addEventListener("click", () => {
    if (itemsFile) {
        if (itemsFile.files.length > 0) {
            const fr = new FileReader();

            fr.onload = function (e) {
                const lines = e.target.result.split("\n");
                const items = [];

                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].trim() !== "") {
                        items.push(lines[i].split(","));
                    }
                }
                localStorage.setItem("items", JSON.stringify(items));
                window.location.reload();
            };

            fr.readAsText(itemsFile.files[0]);
        } else {
            alert("Carica un file prima");
        }
    } else {
        alert("Errore, pagina malformata");
        window.location.reload();
    }
});

deleteItemsBTN.addEventListener("click", () => {
    localStorage.removeItem("items");
    window.location.reload();
});

function loadItems() {
    const rawData = localStorage.getItem("items");
    if (!rawData) return;

    const items = JSON.parse(rawData);
    itms.innerHTML = "";

    let k = 3;
    let grid = document.createElement("div");
    grid.classList.add("grid");

    for (let j = 0; j < items.length; j++) {
        if (k === 0) { 
            itms.appendChild(grid);
            grid = document.createElement("div");
            grid.classList.add("grid");
            k = 3;
        }

        let div = document.createElement("div");
        div.innerHTML = `
        <article>
            <p>Marca: ${items[j][0]}</p>
            <p>Modello: ${items[j][1]}</p>
            <p>Potenza: ${items[j][2]}cv</p>
            <p>Prezzo: ${items[j][3]}€</p>
            <a href="./details.html?id=${j}" role="button">Compra</a>
        </article>
        `;
        
        grid.appendChild(div);
        k--;
    }
    if (grid.childNodes.length > 0) {
        itms.appendChild(grid);
    }
}