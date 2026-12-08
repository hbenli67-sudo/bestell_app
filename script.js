const DELIVERY_COSTS = 5;


// Was? Startet die App | Wann? onload | Anzeige? ganze Seite
function init() {
    renderMenu();
    renderBasket();
}


// Was? Alle Gerichte aus myDishes | Wann? onload | Anzeige? in #menu_burger, #menu_pizza, #menu_salad
function renderMenu() {
    document.getElementById('menu_burger').innerHTML = '';
    document.getElementById('menu_pizza').innerHTML = '';
    document.getElementById('menu_salad').innerHTML = '';
    for (let i = 0; i < myDishes.length; i++) {
        let menuRef = document.getElementById('menu_' + myDishes[i].category);
        menuRef.innerHTML += getDishTemplate(i);
    }
}


// Was? Preis als Zahl | Wann? in jedem Template | Anzeige? "16,90 €"
function formatPrice(price) {
    return price.toFixed(2).replace('.', ',') + ' €';
}


// Was? Gericht mit index i | Wann? onclick "Add to basket" / "+" | Anzeige? im Warenkorb
function addToBasket(i) {
    myDishes[i].amount++;
    renderBasket();
}


// Was? Gericht mit index i | Wann? onclick "−" im Warenkorb | Anzeige? im Warenkorb
function decreaseAmount(i) {
    if (myDishes[i].amount > 0) {
        myDishes[i].amount--;
    }
    renderBasket();
}


// Was? Gericht mit index i | Wann? onclick 🗑 im Warenkorb | Anzeige? im Warenkorb
function removeFromBasket(i) {
    myDishes[i].amount = 0;
    renderBasket();
}


// Was? HTML für den ganzen Warenkorb | Wann? bei jedem renderBasket() | Anzeige? – (gibt nur Text zurück)
function getBasketHtml() {
    let html = '<h2>Your Basket</h2>';
    let subtotal = 0;
    for (let i = 0; i < myDishes.length; i++) {
        if (myDishes[i].amount > 0) {
            html += getBasketItemTemplate(i);
            subtotal += myDishes[i].price * myDishes[i].amount;
        }
    }
    if (subtotal === 0) {
        html += getEmptyBasketTemplate();
    } else {
        html += getBasketSumTemplate(subtotal);
    }
    return html;
}


// Was? Ganzer Warenkorb | Wann? onload + nach jeder Änderung von amount | Anzeige? #basket und #basket_responsive
function renderBasket() {
    let basketRef = document.getElementById('basket');
    let basketResponsiveRef = document.getElementById('basket_responsive');
    let html = getBasketHtml();
    basketRef.innerHTML = html;
    basketResponsiveRef.innerHTML = html;
}


// Was? Mobilen Warenkorb öffnen/schließen | Wann? onclick .basket_toggle | Anzeige? #basket_responsive
function toggleBasket() {
    document.getElementById('basket_responsive').classList.toggle('basket_responsive_closed');
}
