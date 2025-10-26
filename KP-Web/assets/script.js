// Burger menu
const burger = document.getElementById('burger');
const menu = document.querySelector('.menu');
burger.addEventListener('click', () => {
  menu.classList.toggle('active');
});

// Swiper
const swiper = new Swiper('.mySwiper', {
  loop: true,
  pagination: {el: '.swiper-pagination', clickable: true,},
  navigation: {nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev',},
});

// Динамічні крипто-картки
const cryptoCards = [
  {name:'Bitcoin BTC', text:'Цифрова валюта з реєстром транзакцій', img:'image/bitcoin.webp'},
  {name:'Ethereum ETH', text:'Блокчейн для децентралізованих додатків', img:'image/ethereum.webp'},
  {name:'Litecoin LTC', text:'Миттєві платежі по всьому світу', img:'image/litecoin.webp'}
];
const container = document.getElementById('crypto-cards');
cryptoCards.forEach(c => {
  const div = document.createElement('div');
  div.classList.add('crypto-card');
  div.innerHTML = `<img src="${c.img}" alt="${c.name}"><h3>${c.name}</h3><p>${c.text}</p>`;
  container.appendChild(div);
});

// Модальне вікно
const modal = document.getElementById('modal');
const close = document.getElementById('close');
// Відкривати для прикладу через try-btn
document.querySelector('.try-btn').addEventListener('click', e => {
  e.preventDefault();
  modal.style.display = 'flex';
});
close.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', e => {if(e.target===modal){modal.style.display='none';}});
