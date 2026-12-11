import { products } from './products.js';


const productCardTemplate = document.querySelector(".product-card__template");
const productCardList = document.querySelector(".product-cards");

console.log(products);
console.log(productCardTemplate);
console.log(productCardList);


const productDescription = products.reduce((result, product) => {
    result[product.name] = product.description;
    return result;
}, {});
console.log(productDescription);

//hhiuguyfuf

function getCardsCount() {
    const count = Number(prompt('Сколько карточек отобразить? От 1 до 5'));

    if (count >= 1 && count <= 5 && Number.isInteger(count)) {
        return count;
    } else {
        alert('Введите целое число от 1 до 5');
        return getCardsCount();
    }
}

function renderProducts(productsArray) {
    productsArray.forEach((product) => {
        const productCardClone = productCardTemplate.content.cloneNode(true);

        productCardClone.querySelector('.product-card__image').src = product.image;
        productCardClone.querySelector('.product-card__image').alt = product.alt;
        productCardClone.querySelector('.product-card__skin-type').textContent = product.skinType;
        productCardClone.querySelector('.product-card__name').textContent = product.name;
        productCardClone.querySelector('.product-card__description').textContent = product.description;

        const compoundList = productCardClone.querySelector('.product-card__compound-list');
        compoundList.innerHTML = '';

        product.compound.forEach((item) => {
            const li = document.createElement('li');
            li.classList.add('product-card__compound-item');
            li.textContent = item;
            compoundList.append(li);
        });

        productCardClone.querySelector('.price__value').textContent = `${product.price} ₽`;

        productCardList.appendChild(productCardClone);
    });
}

const cardsCount = getCardsCount();

renderProducts(products.slice(0, cardsCount));