// Cart functionality
const cart = [];
const TAX_RATE = 0.05; // 5% GST
const SERVICE_TAX_RATE = 0.05; // 5% Service Tax
const DELIVERY_FEE = 49.00;

// DOM Elements
const cartCount = document.querySelector('.cart-count');
const cartItemsContainer = document.querySelector('.cart-items');

// Load cart from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderCart();
    updateCart();
});

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart.length = 0; // Clear current cart
        cart.push(...JSON.parse(savedCart));
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Handle cart interactions
document.addEventListener('click', function(e) {
    // Handle quantity buttons
    if (e.target.classList.contains('quantity-btn')) {
        e.preventDefault();
        const button = e.target.closest('.quantity-btn');
        const action = button.dataset.action;
        const index = parseInt(button.closest('.cart-item').dataset.index);
        
        if (action === 'increase') {
            updateQuantity(index, 1);
        } else if (action === 'decrease') {
            updateQuantity(index, -1);
        }
    }
    
    // Handle remove item
    if (e.target.classList.contains('remove-item') || e.target.closest('.remove-item')) {
        e.preventDefault();
        const button = e.target.classList.contains('remove-item') ? e.target : e.target.closest('.remove-item');
        const index = parseInt(button.dataset.index);
        removeFromCart(index);
    }
});

// Add item to cart
function addToCart(item) {
    const existingItem = cart.find(cartItem => 
        cartItem.id === item.id && 
        cartItem.name === item.name && 
        cartItem.price === item.price
    );
    
    if (existingItem) {
        existingItem.quantity += item.quantity;
    } else {
        cart.push(item);
    }
    
    updateCart();
}

// Update item quantity
function updateQuantity(index, change) {
    if (index >= 0 && index < cart.length) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        
        updateCart();
    }
}

// Remove item from cart
function removeFromCart(index) {
    if (index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        updateCart();
    }
}

// Render cart items
function renderCart() {
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h2>Your cart is empty</h2>
                <a href="menu.html" class="continue-shopping">Continue Shopping</a>
            </div>`;
        
        const cartSummary = document.querySelector('.cart-summary');
        if (cartSummary) {
            cartSummary.style.display = 'none';
        }
        return;
    }
    
    // Show cart summary if it exists
    const cartSummary = document.querySelector('.cart-summary');
    if (cartSummary) {
        cartSummary.style.display = 'block';
    }
    
    // Build cart items HTML
    let cartHTML = `
        <div class="cart-header-row">
            <span>Item</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Total</span>
            <span>Action</span>
        </div>`;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        cartHTML += `
            <div class="cart-item" data-index="${index}" data-id="${item.id}">
                <div class="item-info">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100'">
                    <div>
                        <h4>${item.name}</h4>
                        ${item.description ? `<p>${item.description}</p>` : ''}
                    </div>
                </div>
                <div class="item-price">₹${item.price.toFixed(2)}</div>
                <div class="item-quantity">
                    <button class="quantity-btn" data-action="decrease">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" data-action="increase">+</button>
                </div>
                <div class="item-total">₹${itemTotal.toFixed(2)}</div>
                <button class="remove-item" data-index="${index}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>`;
    });
    
    cartItemsContainer.innerHTML = cartHTML;
}

// Update cart totals and summary
function updateCart() {
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const gst = subtotal * TAX_RATE;
    const serviceTax = subtotal * SERVICE_TAX_RATE;
    const total = subtotal + gst + serviceTax + (cart.length > 0 ? DELIVERY_FEE : 0);
    
    // Save cart and totals to localStorage
    saveCart();
    localStorage.setItem('cartTotals', JSON.stringify({
        subtotal: subtotal,
        gst: gst,
        serviceTax: serviceTax,
        deliveryFee: cart.length > 0 ? DELIVERY_FEE : 0,
        total: total
    }));
    
    // Update cart count in header
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    
    // Update cart page if we're on it
    if (cartItemsContainer) {
        renderCart();
        updateCartSummary(subtotal, gst, serviceTax, total);
    }
}

// Update cart summary with calculated values
function updateCartSummary(subtotal, gst, serviceTax, total) {
    const summary = document.querySelector('.cart-summary');
    if (!summary) return;
    
    // Update summary values
    summary.querySelector('.subtotal-amount').textContent = `₹${subtotal.toFixed(2)}`;
    summary.querySelector('.gst-amount').textContent = `₹${gst.toFixed(2)} (5%)`;
    summary.querySelector('.service-tax-amount').textContent = `₹${serviceTax.toFixed(2)} (5%)`;
    summary.querySelector('.delivery-fee').textContent = `₹${(cart.length > 0 ? DELIVERY_FEE : 0).toFixed(2)}`;
    summary.querySelector('.total-amount').textContent = `₹${total.toFixed(2)}`;
    
    // Update checkout button state
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        if (cart.length === 0) {
            checkoutBtn.style.opacity = '0.6';
            checkoutBtn.style.pointerEvents = 'none';
            checkoutBtn.onclick = (e) => e.preventDefault();
        } else {
            checkoutBtn.style.opacity = '1';
            checkoutBtn.style.pointerEvents = 'auto';
            checkoutBtn.onclick = null;
        }
    }
}

// Initialize cart interactions
function initializeCartInteractions() {
    // Any additional initialization can go here
}
