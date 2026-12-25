// 1. Бургер-меню
const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
burger.addEventListener('click', function () {
  burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
});

// 2. Фильтр каталога
const buttons = document.querySelectorAll('[data-filter]');
function showCategory(name) {
  buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === name); });
  document.querySelectorAll('.card').forEach(function (card) {
    card.classList.toggle('hide', name !== 'all' && card.dataset.category !== name);
  });
}
buttons.forEach(function (b) {
  b.addEventListener('click', function () { showCategory(b.dataset.filter); });
});

const params = new URLSearchParams(location.search);
if (buttons.length && params.get('category')) showCategory(params.get('category'));

// 3. Форма: подставляем модель и проверяем поля
const form = document.querySelector('#form');
if (form) {
  document.querySelector('#model').value = params.get('model') || '';
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    let ok = true;
    form.querySelectorAll('input').forEach(function (input) {
      const bad = input.value.trim() === '' || !input.checkValidity();
      input.classList.toggle('error', bad);
      input.setAttribute('aria-invalid', bad);
      if (bad) ok = false;
    });
    document.querySelector('#message').textContent = ok
      ? 'Данные заполнены верно. Это учебный сайт: чтобы заказать, позвоните +7 771 297 3103.'
      : 'Заполните выделенные поля. Размер: от 39 до 45.';
  });
}

// 4. Появление блоков при прокрутке
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.remove('wait'); });
  });
  document.querySelectorAll('.reveal').forEach(function (el) {
    el.classList.add('wait');
    observer.observe(el);
  });
}
