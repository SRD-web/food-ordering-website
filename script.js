// Scroll top button
window.onscroll = () => {
    const scrollBtn = document.querySelector('#scroll-top');
    if (window.scrollY > 60) {
        scrollBtn.classList.add('active');
    } else {
        scrollBtn.classList.remove('active');
    }
}

// Menu toggle
const menuBar = document.querySelector('#menu-bar');
const navbar = document.querySelector('.navbar');
menuBar.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

// Smooth scrolling for all navbar links
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
        navbar.classList.remove('active'); // Close menu on mobile
    });
});
// Cart functionality
let cart = [];
const cartBtn = document.getElementById('cart-btn');
const cartContainer = document.getElementById('cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const closeCart = document.getElementById('close-cart');

// Show/Hide Cart
cartBtn.addEventListener('click', () => {
    cartContainer.style.display = 'block';
});
closeCart.addEventListener('click', () => {
    cartContainer.style.display = 'none';
});

// Add item to cart
document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', e => {
        e.preventDefault();
        const name = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);

        const existing = cart.find(item => item.name === name);
        if(existing){
            existing.qty += 1;
        } else {
            cart.push({name, price, qty: 1});
        }
        updateCart();
    });
});

// Remove item from cart
function removeItem(name){
    cart = cart.filter(item => item.name !== name);
    updateCart();
}

// Update Cart
function updateCart(){
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;
    cart.forEach(item => {
        total += item.price * item.qty;
        count += item.qty;
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <span>${item.name} x${item.qty}</span>
            <span>₹${item.price * item.qty} <button onclick="removeItem('${item.name}')">x</button></span>
        `;
        cartItemsContainer.appendChild(div);
    });
    cartTotal.textContent = total;
    cartCount.textContent = count;
}

// Checkout button
document.getElementById('checkout-btn').addEventListener('click', () => {
    if(cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Order placed! Total: ₹" + cartTotal.textContent);
    cart = [];
    updateCart();
    cartContainer.style.display = 'none';
});
