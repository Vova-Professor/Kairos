document.addEventListener("DOMContentLoaded", ()=> {
    const main = document.querySelector('main');
    const prices = {};

    for (let i = 1; i < 100; i++) {
        const el = document.createElement("div");
        el.classList.add("element");

        let type = "";
        let price = 0;

        if (i <= 10 || i === 1_000_000 || i === 1_000_000_000) {
            type = "Premium Number";
            price = 8000 / (i + 1);
        }
        else if (i % 2 !== 0) {
            type = "Progressive Numbers"
            price = 8000 / Math.log(i +2);
        }
        else {
            type = "Stable Numbers"
            price = 200;
        }

        prices[i] = price;


        el.innerHTML = `
            <div class="element" data-id="${i}">
                <div class="name">
                    <h2 id="number">${i}</h2>
                    <p>${type}</p>
                </div>
                
                <div class="price">
                    <h3 class="price-val">$${price.toFixed(2)}</h3>
                    <p class="curr-perc positive">0.0%</p>
                </div>
            </div>
        `;

        main.appendChild(el);
    }

    setInterval(() => {
        document.querySelectorAll(".element .element").forEach(el => {
            const i = parseInt(el.getAttribute("data-id"));
            const previousPrice = prices[i];

            let volat = 0.005;
            if (i <= 10) {
                volat = 0.03;
            }
            else if (i % 2 !== 0) {
                volat = 0.12;
            }

            const change = (Math.random() - 0.5) * volat;

            prices[i] = previousPrice * (1 + change);

            const percent = parseFloat((change * 100).toFixed(2));
            const priceEl = el.querySelector('.price-val');
            const percEl = el.querySelector(".curr-perc");

            priceEl.textContent = `$${prices[i].toFixed(2)}`;
            percEl.textContent = `${percent > 0 ? "+" : ""}${percent.toFixed(2)}%`;
            percEl.className = `curr-perc ${change >= 0 ? "positive" : "negative"}`;

        })
    }, 2000)
})