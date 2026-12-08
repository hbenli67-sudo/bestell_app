// Was? Ein Gericht (index i) | Wann? beim renderMenu() | Anzeige? im Container seiner Kategorie
function getDishTemplate(i) {
    let dish = myDishes[i];
    return `
        <div class="dish">
            <img src="${dish.image}" alt="${dish.name}">
            <div>
                <h3>${dish.name}</h3>
                <span class="price">${formatPrice(dish.price)}</span>
                <p>${dish.description}</p>
                <button class="btn_add" onclick="addToBasket(${i})">Add to basket</button>
            </div>
        </div>
    `;
}


// Was? Ein Gericht im Warenkorb (index i) | Wann? beim getBasketHtml(), wenn amount > 0 | Anzeige? #basket und #basket_responsive
function getBasketItemTemplate(i) {
    let dish = myDishes[i];
    return `
        <div class="basket_item">
            <p>${dish.amount} x ${dish.name}</p>
            <div class="basket_item_row">
                <button class="btn" onclick="decreaseAmount(${i})">−</button>
                <span>${dish.amount}</span>
                <button class="btn" onclick="addToBasket(${i})">+</button>
                <span class="price">${formatPrice(dish.price * dish.amount)}</span>
                <button class="btn" onclick="removeFromBasket(${i})">🗑</button>
            </div>
        </div>
    `;
}


// Was? Zwischensumme, Lieferkosten, Gesamt | Wann? beim getBasketHtml(), wenn Warenkorb nicht leer | Anzeige? unten im Warenkorb
function getBasketSumTemplate(subtotal) {
    let total = subtotal + DELIVERY_COSTS;
    return `
        <div class="basket_sum">
            <p><span>Subtotal</span><span>${formatPrice(subtotal)}</span></p>
            <p><span>Delivery fee</span><span>${formatPrice(DELIVERY_COSTS)}</span></p>
            <p class="total"><span>Total</span><span>${formatPrice(total)}</span></p>
            <button class="btn">Buy now (${formatPrice(total)})</button>
        </div>
    `;
}


// Was? Infotext für leeren Warenkorb | Wann? beim getBasketHtml(), wenn nichts drin | Anzeige? im Warenkorb
function getEmptyBasketTemplate() {
    return `
        <div class="basket_empty">
            <p>Nothing here yet. Go ahead and choose something delicious!</p>
        </div>
    `;
}
