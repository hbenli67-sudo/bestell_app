const DELIVERY_COSTS = 5;


// Was? Startet die App | Wann? onload | Anzeige? ganze Seite
function init() {
    renderMenu();
}


// Was? Alle Gerichte aus myDishes | Wann? onload | Anzeige? im #menu und #menu_pizza
function renderMenu() {
    let menuRef = document.getElementById('menu_burger');
    let menuPizzaRef = document.getElementById('menu_pizza');
    let menuSaladRef = document.getElementById('menu_salad');
    menuRef.innerHTML = '';
    menuPizzaRef.innerHTML = '';
    menuSaladRef.innerHTML = '';
    for (let i = 0; i < myDishes.length; i++) {
        if (myDishes[i].category === 'burger') {
            menuRef.innerHTML += getDishTemplate(i);
        }
        if (myDishes[i].category === 'pizza') {
            menuPizzaRef.innerHTML += getDishTemplate(i);
        }
       if (myDishes[i].category === 'salad') {
            menuSaladRef.innerHTML += getDishTemplate(i);
        }
    }
}


// Was? Preis als Zahl | Wann? in jedem Template | Anzeige? "16,90 €"
function formatPrice(price) {
    return price.toFixed(2).replace('.', ',') + ' €';
}

function toggleBasket() {
  document.querySelector('.basket').classList.toggle('open');
}