const LoadItemsBTN = document.getElementById("loadItems");
const deleteItemsBTN = document.getElementById("deleteItems");
const itms = document.getElementById("itms");

document.addEventListener("DOMContentLoaded", loadItems);

function appendItems(newItems) {
    const currentItems = JSON.parse(localStorage.getItem("items") || "[]");
    localStorage.setItem("items", JSON.stringify(currentItems.concat(newItems)));
    window.location.reload();
}

function loadFromXml() {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "./nonfood.xml", true);

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            const xmlDoc = xhr.responseXML;

            if (!xmlDoc || xmlDoc.querySelector("parsererror")) {
                alert("File XML non valido");
                return;
            }

            const items = Array.from(xmlDoc.querySelectorAll("item")).map((node) =>
                Array.from(node.children).map((child) => child.textContent.trim())
            );

            appendItems(items);
        } else {
            alert("File nonfood.xml assente o non raggiungibile, i prodotti nonfood non verranno caricati");
        }
    };

    xhr.onerror = function () {
        alert("File nonfood.xml assente, i prodotti nonfood non verranno caricati");
    };

    xhr.send();
}

function loadFromJson() {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "./food.json", true);
    xhr.responseType = "json";

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let data = xhr.response;
            if (typeof data === "string") {
                try {
                    data = JSON.parse(data);
                } catch {
                    alert("File JSON non valido");
                    return;
                }
            }

            if (!data) {
                alert("File JSON non valido");
                return;
            }

            const list = Array.isArray(data) ? data : (data.items || []);
            const items = list.map((entry) => {
                if (Array.isArray(entry)) return entry;
                return [
                    entry.produttore ?? "",
                    entry.nome ?? "",
                    entry.categoria ?? "",
                    entry.prezzo ?? ""
                ];
            });

            appendItems(items);
        } else {
            alert("File food.json assente o non raggiungibile, i prodotti food non verranno caricati");
        }
    };

    xhr.onerror = function () {
        alert("File food.json assente, i prodotti food non verranno caricati");
    };

    xhr.send();
}

LoadItemsBTN.addEventListener("click", () => {
  loadFromXml();
  loadFromJson();
})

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

        const div = document.createElement("div");
        div.innerHTML = `
        <article>
            <p>Produttore: ${items[j][0]}</p>
            <p>Nome: ${items[j][1]}</p>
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
