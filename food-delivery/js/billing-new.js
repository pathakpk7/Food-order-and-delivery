// Billing page functionality
document.addEventListener('DOMContentLoaded', function() {
    const orderItemsContainer = document.getElementById('orderItems');
    const orderSummary = document.querySelector('.order-summary');
    
    // Get cart items and totals from localStorage
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const totals = JSON.parse(localStorage.getItem('cartTotals') || '{}');
    
    // Display order items
    if (orderItemsContainer) {
        if (cart.length === 0) {
            orderItemsContainer.innerHTML = `
                <div class="empty-order">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Your cart is empty</p>
                    <a href="menu.html" class="continue-shopping">Continue Shopping</a>
                </div>`;
        } else {
            let orderItemsHTML = '';
            
            cart.forEach(item => {
                orderItemsHTML += `
                    <div class="order-item">
                        <div class="item-details">
                            <h4>${item.name} <span class="item-quantity">x${item.quantity}</span></h4>
                            <p class="item-price">₹${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                    </div>`;
            });
            
            orderItemsContainer.innerHTML = orderItemsHTML;
        }
    }
    
    // Update order summary
    if (orderSummary) {
        orderSummary.querySelector('.subtotal-amount').textContent = `₹${(totals.subtotal || 0).toFixed(2)}`;
        orderSummary.querySelector('.gst-amount').textContent = `₹${(totals.gst || 0).toFixed(2)} (5%)`;
        orderSummary.querySelector('.service-tax-amount').textContent = `₹${(totals.serviceTax || 0).toFixed(2)} (5%)`;
        orderSummary.querySelector('.delivery-fee').textContent = `₹${(totals.deliveryFee || 0).toFixed(2)}`;
        orderSummary.querySelector('.total-amount').textContent = `₹${(totals.total || 0).toFixed(2)}`;
    }
    
    // Handle form submission
    const paymentForm = document.getElementById('paymentForm');
    if (paymentForm) {
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (cart.length === 0) {
                alert('Your cart is empty. Please add items before checking out.');
                return;
            }
            
            // Basic form validation
            const formData = new FormData(paymentForm);
            const formValues = Object.fromEntries(formData.entries());
            
            // Add order details to the form data
            formValues.orderTotal = totals.total || 0;
            formValues.orderItems = cart;
            
            // Here you would typically send this data to your server
            console.log('Order submitted:', formValues);
            
            // Show success message
            alert('Order placed successfully! Thank you for your purchase.');
            
            // Clear cart and redirect
            localStorage.removeItem('cart');
            localStorage.removeItem('cartTotals');
            window.location.href = '../index.html';
        });
    }
});
