// Cart functionality
let cart = [];
const CART_STORAGE_KEY = 'bake_and_taste_cart';

// DOM Elements
let cartCount = document.querySelector('.cart-count');
let cartItemsContainer = document.querySelector('.cart-items');
let subtotalElement = document.querySelector('.subtotal-amount');
let gstElement = document.querySelector('.gst-amount');
let serviceTaxElement = document.querySelector('.service-tax-amount');
let deliveryFeeElement = document.querySelector('.delivery-fee-amount');
let totalElement = document.querySelector('.total-amount');

// Tax and delivery fees
const GST_RATE = 0.05; // 5%
const SERVICE_TAX_RATE = 0.05; // 5%
const DELIVERY_FEE = 49.00;

// Initialize cart when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    updateCart();
    
    // Handle add to cart from menu page
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
            e.preventDefault();
            const button = e.target.classList.contains('add-to-cart') ? e.target : e.target.closest('.add-to-cart');
            const card = button.closest('.menu-item');
            if (!card) return;
            
            const itemId = card.dataset.id || Date.now();
            const name = card.querySelector('h3')?.textContent?.trim() || 'Food Item';
            const priceText = card.querySelector('.price')?.textContent || '0';
            const price = parseFloat(priceText.replace(/[^0-9.-]+/g, '')) || 0;
            const image = card.querySelector('img')?.src || '';
            
            const itemToAdd = {
                id: itemId,
                name: name,
                price: price,
                image: image,
                quantity: 1
            };
            
            addToCart(itemToAdd);
            
            // Visual feedback
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i> Added!';
            button.style.backgroundColor = '#4CAF50';
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.backgroundColor = '';
            }, 1500);
        }
    });

    // Handle cart interactions
    if (cartItemsContainer) {
        cartItemsContainer.addEventListener('click', function(e) {
            // Handle quantity increase
            if (e.target.classList.contains('increase-quantity') || e.target.closest('.increase-quantity')) {
                const button = e.target.classList.contains('increase-quantity') ? e.target : e.target.closest('.increase-quantity');
                const itemId = button.dataset.id;
                updateQuantity(itemId, 1);
            }
            
            // Handle quantity decrease
            if (e.target.classList.contains('decrease-quantity') || e.target.closest('.decrease-quantity')) {
                const button = e.target.classList.contains('decrease-quantity') ? e.target : e.target.closest('.decrease-quantity');
                const itemId = button.dataset.id;
                updateQuantity(itemId, -1);
            }
            
            // Handle remove item
            if (e.target.classList.contains('remove-item') || e.target.closest('.remove-item')) {
                const button = e.target.classList.contains('remove-item') ? e.target : e.target.closest('.remove-item');
                const itemId = button.dataset.id;
                removeFromCart(itemId);
            }
        });
    }
});

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    cart = savedCart ? JSON.parse(savedCart) : [];
    updateCartCount();
    renderCart();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

// Update cart count in header
function updateCartCount() {
    if (!cartCount) return;
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'inline-block' : 'none';
}

// Add item to cart
function addToCart(item) {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({...item});
    }
    
    saveCart();
}

// Update item quantity
function updateQuantity(itemId, change) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex === -1) return;
    
    cart[itemIndex].quantity += change;
    
    if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1);
    }
    
    saveCart();
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
}

// Render cart items
function renderCart() {
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <a href="../pages/menu.html" class="btn">Browse Menu</a>
            </div>
        `;
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-img">
                <img src="${item.image || '../images/placeholder-food.jpg'}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p class="item-price">₹${item.price.toFixed(2)}</p>
                <div class="quantity-controls">
                    <button class="quantity-btn decrease-quantity" data-id="${item.id}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn increase-quantity" data-id="${item.id}">+</button>
                </div>
            </div>
            <button class="remove-item" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    updateCart();
}

// Update cart totals and UI
function updateCart() {
    // Calculate subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const gst = subtotal * GST_RATE;
    const serviceTax = subtotal * SERVICE_TAX_RATE;
    const total = subtotal + gst + serviceTax + (cart.length > 0 ? DELIVERY_FEE : 0);
    
    // Update UI if elements exist
    if (subtotalElement) subtotalElement.textContent = `₹${subtotal.toFixed(2)}`;
    if (gstElement) gstElement.textContent = `₹${gst.toFixed(2)}`;
    if (serviceTaxElement) serviceTaxElement.textContent = `₹${serviceTax.toFixed(2)}`;
    if (deliveryFeeElement) {
        deliveryFeeElement.textContent = cart.length > 0 ? `₹${DELIVERY_FEE.toFixed(2)}` : '₹0.00';
    }
    if (totalElement) totalElement.textContent = `₹${total.toFixed(2)}`;
    
    // Save cart after updates
    saveCart();
}

// Expose functions to global scope for menu page
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.renderCart = renderCart;
window.updateCart = updateCart;

// Update checkout button state
function updateCheckoutButton() {
    if (!checkoutBtn) return;
    
    if (cart.length === 0) {
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.6';
        checkoutBtn.style.cursor = 'not-allowed';
    } else {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
        checkoutBtn.style.cursor = 'pointer';
    }
}

// Initialize checkout button state
updateCheckoutButton();

// Render cart items with detailed view
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    if (!cartItemsContainer || !cartSummary) return;

    // Clear existing content
    cartItemsContainer.innerHTML = '';
    
    let subtotal = 0;
    let totalItems = 0;
    const deliveryFee = 49; // Example delivery fee
    const taxRate = 0.18; // 18% GST

    // Render each cart item
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        totalItems += item.quantity;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.dataset.index = index;
        
        cartItem.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='../images/placeholder-food.jpg'">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-header">
                    <h4>${item.name}</h4>
                    <button class="remove-item" data-index="${index}" title="Remove item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <p class="item-description">${item.description || 'Delicious food item'}</p>
                <div class="item-price-row">
                    <div class="quantity-controls">
                        <button class="quantity-btn" data-action="decrease" ${item.quantity <= 1 ? 'disabled' : ''}>
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" data-action="increase">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <div class="item-total">₹${itemTotal.toFixed(2)}</div>
                </div>
                <div class="item-price-details">
                    <span>₹${item.price.toFixed(2)} × ${item.quantity}</span>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    // Calculate totals
    const tax = subtotal * taxRate;
    const grandTotal = subtotal + tax + deliveryFee;

    // Update cart summary
    cartSummary.innerHTML = `
        <div class="summary-section">
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal (${totalItems} ${totalItems === 1 ? 'item' : 'items'})</span>
                <span>₹${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Delivery Fee</span>
                <span>₹${deliveryFee.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Tax (18% GST)</span>
                <span>₹${tax.toFixed(2)}</span>
            </div>
            <div class="summary-divider"></div>
            <div class="summary-row total">
                <span>Total Amount</span>
                <span>₹${grandTotal.toFixed(2)}</span>
            </div>
        </div>
        <div class="cart-actions">
            <button id="refresh-cart" class="btn btn-secondary" ${totalItems === 0 ? 'disabled' : ''}>
                <i class="fas fa-sync-alt"></i> Clear Cart
            </button>
            <button id="checkout-btn" class="checkout-btn" ${totalItems === 0 ? 'disabled' : ''}>
                Proceed to Checkout (${totalItems} ${totalItems === 1 ? 'item' : 'items'})
                <i class="fas fa-arrow-right"></i>
            </button>
        </div>
    `;
    
    // Initialize cart interactions
    initializeCartInteractions();
    
    // Update cart count in header
    updateCartCount();
}

// Initialize cart interactions (for cart page)
function initializeCartInteractions() {
    // Handle quantity controls
    document.addEventListener('click', function(e) {
        const button = e.target.closest('.quantity-btn') || e.target.closest('.remove-item') || e.target.closest('#refresh-cart');
        if (!button) return;
        
        e.preventDefault();
        
        // Handle refresh cart button
        if (button.id === 'refresh-cart') {
            if (confirm('Are you sure you want to clear your cart?')) {
                cart = [];
                saveCart();
                updateCart();
                renderCart();
            }
            return;
        }
        
        const cartItem = button.closest('.cart-item');
        const index = parseInt(cartItem.dataset.index);
        
        if (button.classList.contains('quantity-btn')) {
            const action = button.dataset.action;
            
            if (action === 'increase') {
                cart[index].quantity += 1;
            } else if (action === 'decrease') {
                if (cart[index].quantity > 1) {
                    cart[index].quantity -= 1;
                } else {
                    // If quantity is 1 and user clicks minus, remove the item
                    if (confirm('Remove this item from cart?')) {
                        cart.splice(index, 1);
                    } else {
                        return; // User cancelled removal
                    }
                }
            }
        } 
        // Handle remove item button
        else if (button.classList.contains('remove-item')) {
            if (confirm('Remove this item from cart?')) {
                cart.splice(index, 1);
            } else {
                return; // User cancelled removal
            }
        }
        
        saveCart();
        updateCart();
        renderCart();
    });
    
    // Handle checkout button
    document.addEventListener('click', function(e) {
        if (e.target.id === 'checkout-btn' || e.target.closest('#checkout-btn')) {
            e.preventDefault();
            
            if (cart.length === 0) {
                alert('Your cart is empty. Please add items before checking out.');
                return;
            }
            
            // Here you can add more validation (e.g., user details)
            // For now, just proceed to checkout
            alert('Proceeding to checkout!');
            // window.location.href = 'checkout.html'; // Uncomment when checkout page is ready
        }
    });
}

// Update cart totals and UI
function updateCart() {
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const gst = subtotal * GST_RATE;
    const serviceTax = subtotal * SERVICE_TAX_RATE;
    const total = subtotal + gst + serviceTax + (cart.length > 0 ? DELIVERY_FEE : 0);
    
    // Update cart count in header
    updateCartCount();
    
    // Update cart page totals if on cart page
    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (gstElement) gstElement.textContent = `$${gst.toFixed(2)}`;
    if (serviceTaxElement) serviceTaxElement.textContent = `$${serviceTax.toFixed(2)}`;
    if (deliveryFeeElement) deliveryFeeElement.textContent = cart.length > 0 ? `$${DELIVERY_FEE.toFixed(2)}` : '$0.00';
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
    
    // Save cart to localStorage
    saveCart();
}
