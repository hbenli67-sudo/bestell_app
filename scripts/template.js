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
