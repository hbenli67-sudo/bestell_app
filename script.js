const DELIVERY_COSTS = 5;
let basketOrder = [];


function init() {
    renderMenu();
    renderBasket();
}


function renderMenu() {
    let menuRef = document.getElementById('menu');
    menuRef.innerHTML = '';
    for (let c = 0; c < myCategories.length; c++) {
        menuRef.innerHTML += getCategoryTemplate(c);
        for (let i = 0; i < myDishes.length; i++) {
            if (myDishes[i].category === myCategories[c].category) {
                menuRef.innerHTML += getDishTemplate(i);
            }
        }
    }
}


function formatPrice(price) {
    return price.toFixed(2).replace('.', ',') + ' €';
}


function addToBasket(i) {
    if (myDishes[i].amount === 0) {
        basketOrder.push(i);
    }
    myDishes[i].amount++;
    renderBasket();
}


function decreaseAmount(i) {
    if (myDishes[i].amount > 0) {
        myDishes[i].amount--;
    }
    if (myDishes[i].amount === 0) {
        removeFromBasketOrder(i);
    }
    renderBasket();
}


function removeFromBasket(i) {
    myDishes[i].amount = 0;
    removeFromBasketOrder(i);
    renderBasket();
}


function removeFromBasketOrder(i) {
    let position = basketOrder.indexOf(i);
    if (position !== -1) {
        basketOrder.splice(position, 1);
    }
}


function getBasketHtml() {
    let html = '';
    let subtotal = 0;
    for (let j = 0; j < basketOrder.length; j++) {
        let i = basketOrder[j];
        let linePrice = myDishes[i].price * myDishes[i].amount;
        html += getBasketItemTemplate(i, linePrice);
        subtotal += linePrice;
    }
    if (subtotal === 0) {
        return getBasketTemplate(getEmptyBasketTemplate(), '');
    }
    let total = subtotal + DELIVERY_COSTS;
    return getBasketTemplate(html, getBasketSumTemplate(subtotal, total));
}


function renderBasket() {
    let basketRef = document.getElementById('basket');
    let basketResponsiveRef = document.getElementById('basket_responsive');
    let html = getBasketHtml();
    basketRef.innerHTML = html;
    basketResponsiveRef.innerHTML = html;
    renderBasketBadge();
}


function getBasketCount() {
    let count = 0;
    for (let j = 0; j < basketOrder.length; j++) {
        count += myDishes[basketOrder[j]].amount;
    }
    return count;
}


function renderBasketBadge() {
    let badgeRefs = document.getElementsByClassName('basket_badge');
    let count = getBasketCount();
    for (let b = 0; b < badgeRefs.length; b++) {
        if (count > 0) {
            badgeRefs[b].innerHTML = count;
            badgeRefs[b].classList.remove('basket_badge_hidden');
        } else {
            badgeRefs[b].innerHTML = '';
            badgeRefs[b].classList.add('basket_badge_hidden');
        }
    }
}


function toggleBasket(forceClose) {
    let isClosed = document.getElementById('basket_responsive').classList.toggle('basket_responsive_closed', forceClose);
    if (isClosed) {
        document.documentElement.classList.remove('no_scroll');
    } else {
        document.documentElement.classList.add('no_scroll');
    }
}


function placeOrder() {
    for (let i = 0; i < myDishes.length; i++) {
        myDishes[i].amount = 0;
    }
    basketOrder = [];
    renderBasket();
    toggleBasket(true);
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
