function getCategoryTemplate(c) {
    return `
        <div class="${myCategories[c].className}">
            <img src="${myCategories[c].icon}" alt="">
            <h2>${myCategories[c].name}</h2>
        </div>
    `;
}


function getDishTemplate(i) {
    return `
        <div class="dish">
            <img src="${myDishes[i].image}" alt="${myDishes[i].name}">
            <div>
                <h3>${myDishes[i].name}</h3>
                <span class="price">${formatPrice(myDishes[i].price)}</span>
                <p>${myDishes[i].description}</p>
                <button class="btn_add" onclick="addToBasket(${i})">Add to basket</button>
            </div>
        </div>
    `;
}


function getBasketTemplate(itemsHtml, sumHtml) {
    return `
        <h2 class="basket_title">
            Your Basket
            <span class="basket_badge basket_badge_hidden"></span>
        </h2>
        <div class="basket_items">
            ${itemsHtml}
        </div>
        ${sumHtml}
    `;
}


function getBasketItemTemplate(i, linePrice) {
    return `
        <div class="basket_item">
            <p>${myDishes[i].amount} x ${myDishes[i].name}</p>
            <div class="basket_item_row">
                <button class="btn" onclick="decreaseAmount(${i})">−</button>
                <span>${myDishes[i].amount}</span>
                <button class="btn" onclick="addToBasket(${i})">+</button>
                <span class="price">${formatPrice(linePrice)}</span>
                <button class="btn btn_delete" onclick="removeFromBasket(${i})" aria-label="Remove ${myDishes[i].name}"></button>
            </div>
        </div>
    `;
}


function getBasketSumTemplate(subtotal, total) {
    return `
        <div class="basket_sum">
            <p><span>Subtotal</span><span>${formatPrice(subtotal)}</span></p>
            <p><span>Delivery fee</span><span>${formatPrice(DELIVERY_COSTS)}</span></p>
            <p class="total"><span>Total</span><span>${formatPrice(total)}</span></p>
            <button class="btn" onclick="placeOrder()">Buy now (${formatPrice(total)})</button>
        </div>
    `;
}


function getEmptyBasketTemplate() {
    return `
        <div class="basket_empty">
            <p>Nothing here yet. Go ahead and choose something delicious!</p>
            <img src="./assets/icons/cart_icon.png" alt="Empty basket">
        </div>
    `;
}


function getOrderConfirmationTemplate() {
    return `
        <div>
            <button onclick="closeOrderConfirmation()">×</button>
            <img src="./assets/icons/order_confirmed.png" alt="Delivery truck">
            <h2>Order confirmed!</h2>
            <p>Your food is on the way!</p>
        </div>
    `;
}
