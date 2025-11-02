// main.js
document.addEventListener('DOMContentLoaded', function() {
    // Sample food data (in a real app, this would come from an API)
    const foodItems = [
        {
            id: 1,
            name: "Margherita Pizza",
            description: "Classic pizza with tomato sauce, mozzarella, and basil",
            price: 12.99,
            image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            category: "pizza"
        },
        {
            id: 2,
            name: "Veg Supreme Burger",
            description: "Plant-based patty with vegan cheese, lettuce, tomato, and special sauce",
            price: 10.99,
            image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            category: "burger"
        },
        {
            id: 3,
            name: "Caesar Salad",
            description: "Fresh romaine lettuce with Caesar dressing, croutons, and parmesan",
            price: 8.99,
            image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            category: "salad"
        },
        {
            id: 4,
            name: "Pasta Alfredo",
            description: "Creamy pasta with parmesan cheese and garlic sauce",
            price: 13.99,
            image: "https://images.unsplash.com/photo-1645112411351-ae995c0e059f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            category: "pasta"
        },
        {
            id: 5,
            name: "Veggie Wrap",
            description: "Grilled vegetables with hummus in a whole wheat wrap",
            price: 9.49,
            image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            category: "wrap"
        },
        {
            id: 6,
            name: "Mango Lassi",
            description: "Refreshing yogurt-based drink with mango puree",
            price: 4.99,
            image: "https://images.unsplash.com/photo-1601050691149-8b5f13a0700a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            category: "drink"
        }
    ];

    // Shopping cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // DOM Elements
    const featuredItemsContainer = document.getElementById('featuredItems');
    const cartCount = document.querySelector('.cart-count');
    
    // Initialize the app
    function init() {
        displayFeaturedItems();
        updateCartCount();
        setupEventListeners();
    }
    
    // Display featured food items
    function displayFeaturedItems() {
        if (!featuredItemsContainer) return;
        
        featuredItemsContainer.innerHTML = '';
        
        foodItems.forEach(item => {
            const foodCard = createFoodCard(item);
            featuredItemsContainer.appendChild(foodCard);
        });
    }
    
    // Create food card element
    function createFoodCard(item) {
        const card = document.createElement('div');
        card.className = 'food-card card-hover';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="food-img">
            <div class="food-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="food-price">
                    <span class="price">$${item.price.toFixed(2)}</span>
                    <button class="add-to-cart btn-hover" data-id="${item.id}">Add to Cart</button>
                </div>
            </div>
        `;
        return card;
    }
    
    // Add item to cart
    function addToCart(itemId) {
        const item = foodItems.find(i => i.id === itemId);
        if (!item) return;
        
        const existingItem = cart.find(i => i.id === itemId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...item,
                quantity: 1
            });
        }
        
        updateCart();
        showNotification(`${item.name} added to cart!`);
    }
    
    // Update cart count and save to localStorage
    function updateCart() {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        localStorage.setItem('cart', JSON.stringify(cart));
    }
    
    // Update cart count display
    function updateCartCount() {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
    
    // Show notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Setup event listeners
    function setupEventListeners() {
        // Add to cart button click
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('add-to-cart')) {
                const itemId = parseInt(e.target.getAttribute('data-id'));
                addToCart(itemId);
            }
        });
        
        // Cart icon click
        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            cartIcon.addEventListener('click', function() {
                // In a real app, this would open a cart modal/sidebar
                alert('Cart functionality will be implemented in the next version!');
            });
        }
    }
    
    // Initialize the app
    init();
});
