const DELIVERY_COSTS = 5;


function init() {
    renderMenu();
    renderBasket();
}


function renderMenu() {
    document.getElementById('menu_burger').innerHTML = '';
    document.getElementById('menu_pizza').innerHTML = '';
    document.getElementById('menu_salad').innerHTML = '';
    for (let i = 0; i < myDishes.length; i++) {
        let menuRef = document.getElementById('menu_' + myDishes[i].category);
        menuRef.innerHTML += getDishTemplate(i);
    }
}


function formatPrice(price) {
    return price.toFixed(2).replace('.', ',') + ' €';
}


function addToBasket(i) {
    myDishes[i].amount++;
    renderBasket();
}


function decreaseAmount(i) {
    if (myDishes[i].amount > 0) {
        myDishes[i].amount--;
    }
    renderBasket();
}


function removeFromBasket(i) {
    myDishes[i].amount = 0;
    renderBasket();
}


function getBasketHtml() {
    let html = '<h2>Your Basket</h2><div class="basket_items">';
    let subtotal = 0;
    for (let i = 0; i < myDishes.length; i++) {
        if (myDishes[i].amount > 0) {
            html += getBasketItemTemplate(i);
            subtotal += myDishes[i].price * myDishes[i].amount;
        }
    }
    if (subtotal === 0) {
        return html + getEmptyBasketTemplate() + '</div>';
    }
    return html + '</div>' + getBasketSumTemplate(subtotal);
}


function renderBasket() {
    let basketRef = document.getElementById('basket');
    let basketResponsiveRef = document.getElementById('basket_responsive');
    let html = getBasketHtml();
    basketRef.innerHTML = html;
    basketResponsiveRef.innerHTML = html;
}


function toggleBasket() {
    document.getElementById('basket_responsive').classList.toggle('basket_responsive_closed');
}


function placeOrder() {
    for (let i = 0; i < myDishes.length; i++) {
        myDishes[i].amount = 0;
    }
    renderBasket();
    showOrderConfirmation();
}


function showOrderConfirmation() {
    let confirmationRef = document.getElementById('order_confirmation');
    confirmationRef.innerHTML = getOrderConfirmationTemplate();
    confirmationRef.classList.remove('order_confirmation_closed');
    setTimeout(closeOrderConfirmation, 3000);
}


function closeOrderConfirmation() {
    let confirmationRef = document.getElementById('order_confirmation');
    confirmationRef.classList.add('order_confirmation_closed');
}
