// --- Элементы страницы ---
const soupsEl = document.getElementById('soups');
const drinksEl = document.getElementById('drinks');
const orderEl = document.getElementById('order');
const totalEl = document.getElementById('total');
const priceEl = document.getElementById('price');
const submitBtn = document.getElementById('submit');
const soupKey = document.getElementById('soup-keyword');
const drinkKey = document.getElementById('drink-keyword');

let selected = { soup: null, drink: null };

// --- Сортировка блюд по алфавиту ---
dishes.sort((a, b) => a.name.localeCompare(b.name));

// --- Создание карточки блюда ---
function createCard(dish) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.dish = dish.keyword;

  card.innerHTML = `
    <img src="${dish.image}" alt="${dish.name}">
    <h3>${dish.name}</h3>
    <p>${dish.count}</p>
    <p>${dish.price} ₽</p>
    <button>Добавить</button>
  `;

  // Клик по кнопке — выбор блюда
  card.querySelector('button').addEventListener('click', () => selectDish(dish));
  return card;
}

// --- Отображение всех карточек ---
function renderMenu() {
  dishes.forEach(dish => {
    const card = createCard(dish);
    if (dish.category === 'soup') soupsEl.append(card);
    if (dish.category === 'drink') drinksEl.append(card);
  });
}

// --- Обработка выбора блюда ---
function selectDish(dish) {
  document.querySelectorAll(`[data-dish]`).forEach(el => el.classList.remove('selected'));
  selected[dish.category] = dish;
  document.querySelector(`[data-dish="${dish.keyword}"]`).classList.add('selected');
  updateOrder();
}

// --- Обновление раздела "Ваш заказ" ---
function updateOrder() {
  const soup = selected.soup ? `${selected.soup.name} — ${selected.soup.price} ₽` : null;
  const drink = selected.drink ? `${selected.drink.name} — ${selected.drink.price} ₽` : null;

  if (!soup && !drink) {
    orderEl.textContent = 'Ничего не выбрано';
    totalEl.style.display = 'none';
    submitBtn.disabled = true;
    soupKey.value = drinkKey.value = '';
    return;
  }

  orderEl.innerHTML = `
    <div>Суп: ${soup || 'Блюдо не выбрано'}</div>
    <div>Напиток: ${drink || 'Напиток не выбран'}</div>
  `;

  const total = (selected.soup?.price || 0) + (selected.drink?.price || 0);
  priceEl.textContent = total;
  totalEl.style.display = 'block';
  submitBtn.disabled = false;

  soupKey.value = selected.soup ? selected.soup.keyword : '';
  drinkKey.value = selected.drink ? selected.drink.keyword : '';
}

// --- Отправка формы ---
document.getElementById('order-form').addEventListener('submit', e => {
  e.preventDefault();

  // Собираем объект заказа
  const orderData = {
    name: e.target.username.value,
    phone: e.target.phone.value,
    soup: selected.soup ? selected.soup.name : null,
    drink: selected.drink ? selected.drink.name : null,
    total: (selected.soup?.price || 0) + (selected.drink?.price || 0),
    keywords: {
      soup: soupKey.value,
      drink: drinkKey.value
    }
  };

  console.log("Отправлен заказ:", orderData);
  alert('Заказ успешно оформлен!');
});

renderMenu();