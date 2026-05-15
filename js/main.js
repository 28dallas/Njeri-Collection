const cartCounter = document.getElementById('cart-counter');
const cartButtons = document.querySelectorAll('.btn-add-cart');
let cartCount = 0;

function updateCartCounter() {
  if (!cartCounter) return;
  cartCounter.textContent = cartCount;
  cartCounter.classList.add('badge-pulse');
  setTimeout(() => cartCounter.classList.remove('badge-pulse'), 300);
}

cartButtons.forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();
    cartCount += 1;
    updateCartCounter();
  });
});

function startCountdown(targetDate) {
  const countdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;
    if (distance < 0) {
      clearInterval(countdown);
      document.getElementById('countdownTimer').innerHTML = '<span class="text-white">Sale ended</span>';
      return;
    }
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }, 1000);
}

const saleEnds = new Date();
saleEnds.setDate(saleEnds.getDate() + 2);
startCountdown(saleEnds);

const qtyMinus = document.getElementById('qtyMinus');
const qtyPlus = document.getElementById('qtyPlus');
const quantityInput = document.getElementById('quantity');

if (qtyMinus && qtyPlus && quantityInput) {
  qtyMinus.addEventListener('click', () => {
    const value = Math.max(1, Number(quantityInput.value) - 1);
    quantityInput.value = value;
  });
  qtyPlus.addEventListener('click', () => {
    const value = Math.max(1, Number(quantityInput.value) + 1);
    quantityInput.value = value;
  });
}

const badgeStyle = document.createElement('style');
badgeStyle.innerHTML = `
  .badge-pulse {
    animation: pulse-counter 0.35s ease;
  }
  @keyframes pulse-counter {
    0% { transform: scale(1); }
    50% { transform: scale(1.25); }
    100% { transform: scale(1); }
  }
`;
document.head.appendChild(badgeStyle);
