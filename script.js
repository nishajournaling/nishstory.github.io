const cart = [];
const cartList = document.getElementById('cart-items');
const checkoutBtn = document.getElementById('checkout');

document.querySelectorAll('#slider .slide img').forEach(img => {
  img.addEventListener('click', () => {
    cart.push(img.alt);
    renderCart();
  });
});

function renderCart(){
  cartList.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    cartList.appendChild(li);
  });
}

checkoutBtn.addEventListener('click', () => {
  if(cart.length === 0){
    alert('Keranjang masih kosong!');
  } else {
    alert('Checkout berhasil! Terima kasih sudah berbelanja.');
    cart.length = 0;
    renderCart();
  }
});

// Feedback form
document.getElementById('feedbackForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Terima kasih atas masukan Anda!');
  e.target.reset();
});

// Testimoni form
document.getElementById('testimoniForm').addEventListener('submit', e => {
  e.preventDefault();
  const nama = document.getElementById('nama').value;
  const pesan = document.getElementById('pesan').value;
  const li = document.createElement('li');
  li.textContent = `"${pesan}" - ${nama}`;
  document.getElementById('testimoni-list').appendChild(li);
  e.target.reset();
});