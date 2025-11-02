// Billing page functionality
document.addEventListener('DOMContentLoaded', function() {
    const orderItemsContainer = document.getElementById('orderItems');
    const orderSummary = document.querySelector('.order-summary');
    const billingForm = document.getElementById('billingForm');
    const modal = document.getElementById('orderConfirmation');
    const closeModal = document.querySelector('.close');
    const orderIdElement = document.getElementById('orderId');
    const deliveryTimeElement = document.getElementById('deliveryTime');

    // Tax and delivery fees
    const GST_RATE = 0.05; // 5%
    const SERVICE_TAX_RATE = 0.05; // 5%
    const DELIVERY_FEE = 49;

    // Load cart from localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Initialize billing page
    if (cart.length === 0) {
        window.location.href = 'menu.html';
        return;
    }

    // Display order items and calculate totals
    function displayOrderSummary() {
        orderItems.innerHTML = '';
        let subtotal = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            const itemElement = document.createElement('div');
            itemElement.className = 'order-item';
            itemElement.innerHTML = `
                <div class="order-item-details">
                    <span class="item-name">${item.name} × ${item.quantity}</span>
                    <span class="item-price">₹${itemTotal.toFixed(2)}</span>
                </div>`;
            orderItems.appendChild(itemElement);
        });

        const gst = subtotal * GST_RATE;
        const serviceTax = subtotal * SERVICE_TAX_RATE;
        const total = subtotal + gst + serviceTax + DELIVERY_FEE;

        // Update totals
        subtotalElement.textContent = `₹${subtotal.toFixed(2)}`;
        gstElement.textContent = `₹${gst.toFixed(2)}`;
        serviceTaxElement.textContent = `₹${serviceTax.toFixed(2)}`;
        deliveryFeeElement.textContent = `₹${DELIVERY_FEE.toFixed(2)}`;
        totalElement.textContent = `₹${total.toFixed(2)}`;

        // Save total to localStorage for order confirmation
        localStorage.setItem('orderTotal', total.toFixed(2));
    }

    // Handle form submission
    if (billingForm) {
        billingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                address: document.getElementById('address').value,
                landmark: document.getElementById('landmark').value,
                city: document.getElementById('city').value,
                pincode: document.getElementById('pincode').value,
                deliveryTime: document.getElementById('deliveryTime').value,
                specialInstructions: document.getElementById('specialInstructions').value,
                paymentMethod: document.querySelector('input[name="payment"]:checked').value,
                saveInfo: document.getElementById('saveInfo').checked,
                orderTotal: localStorage.getItem('orderTotal') || '0.00',
                orderId: 'ORD' + Math.floor(100000 + Math.random() * 900000)
            };

            // In a real app, you would send this data to your server here
            console.log('Order submitted:', formData);

            // Show order confirmation
            showOrderConfirmation(formData);
        });
    }

    // Show order confirmation modal
    function showOrderConfirmation(orderData) {
        orderIdElement.textContent = orderData.orderId;
        
        // Calculate estimated delivery time
        const now = new Date();
        let deliveryTime = new Date(now);
        
        if (orderData.deliveryTime === 'asap') {
            deliveryTime.setMinutes(deliveryTime.getMinutes() + 30);
        } else if (orderData.deliveryTime) {
            deliveryTime.setMinutes(deliveryTime.getMinutes() + parseInt(orderData.deliveryTime));
        } else {
            deliveryTime.setHours(deliveryTime.getHours() + 1);
        }
        
        const options = { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true
        };
        
        deliveryTimeElement.textContent = deliveryTime.toLocaleTimeString('en-US', options);
        
        // Show the modal
        modal.style.display = 'block';
        
        // Clear cart
        localStorage.removeItem('cart');
        
        // Update cart count
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) cartCount.textContent = '0';
    }

    // Close modal when clicking the X
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }

    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Initialize the page
    displayOrderSummary();
});
