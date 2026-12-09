function getCategoryTemplate(c) {
    let category = myCategories[c];
    return `
        <div class="${category.className}">
            <img src="${category.icon}" alt="">
            <h2>${category.name}</h2>
        </div>
    `;
}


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
                <button class="btn btn_delete" onclick="removeFromBasket(${i})" aria-label="Remove ${dish.name}"></button>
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
