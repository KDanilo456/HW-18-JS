let arrayCategories = document.querySelectorAll('#categories > li');
let acc = 0;

console.log(`У списку ${arrayCategories.length} категорії.`);

arrayCategories.forEach(() => {
    let categorieTitle = document.querySelectorAll('#categories > li > h2')[acc];
    let categories = document.querySelectorAll('#categories > li > ul')[acc];
    categories.classList.add('categorie');
    let categoriesItems = Array.from(document.querySelectorAll('.categorie > li'));
    console.log(`категорія: ${categorieTitle.textContent}. Кількість елементів: ${categoriesItems.length}`);
    acc ++;
    categoriesItems.forEach(item => item.remove());
});

const ingredients = [
 'Картопля',
 'Гриби',
 'Часник',
 'Помідори',
 'Зелень',
 'Приправи',
];

let ingredientsList = document.querySelector('#ingredients');

ingredients.forEach(ingredient => {
    let ingredientsListItem = document.createElement('li');
    ingredientsListItem.textContent = ingredient;
    ingredientsList.append(ingredientsListItem);
});

const images = [
 {
  url:
   'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'White and Black Long Fur Cat',
 },
 {
  url:
   'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
 },
 {
  url:
   'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'Group of Horses Running',
 },
];

let gallery = document.querySelector('#gallery');

images.forEach(item => {
    gallery.insertAdjacentHTML('afterbegin', `<img src="${item.url}" alt="${item.alt}">`);
});

let counterValue = document.querySelector('#value');
let decrementBtn = document.querySelector('button[data-action="decrement"]');
let incrementBtn = document.querySelector('button[data-action="increment"]');

function decrement() {
    return Number(counterValue.textContent) - 1;
}

function increment() {
    return Number(counterValue.textContent) + 1;
}



decrementBtn.addEventListener('click', () => {
    counterValue.textContent = decrement();
});

incrementBtn.addEventListener('click', () => {
    counterValue.textContent = increment();
});

