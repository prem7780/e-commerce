document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: 'Saffron Threads', price: 500, image: 'https://via.placeholder.com/250x200?text=Saffron+Threads' },
        { id: 2, name: 'Assorted Spices', price: 250, image: 'https://via.placeholder.com/250x200?text=Assorted+Spices' },
        { id: 3, name: 'Indian Tea', price: 180, image: 'https://via.placeholder.com/250x200?text=Indian+Tea' },
        { id: 4, name: 'Basmati Rice', price: 900, image: 'https://via.placeholder.com/250x200?text=Basmati+Rice' },
        { id: 5, name: 'Organic Lentils', price: 150, image: 'https://via.placeholder.com/250x200?text=Organic+Lentils' },
        { id: 6, name: 'Ghee', price: 450, image: 'https://via.placeholder.com/250x200?text=Ghee' },
    ];

    let cart = [];

    const productGrid = document.querySelector('.product-grid');
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeModalBtn = document.querySelector('.close-btn');
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceSpan = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Function to render products on the page
    function renderProducts() {
        productGrid.innerHTML = '';
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
            `;
            productGrid.appendChild(productCard);
        });
    }

    // Function to update the cart modal
    function updateCart() {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.classList.add('cart-item');
                cartItem.innerHTML = `
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>₹${item.price.toFixed(2)} x ${item.quantity}</p>
                    </div>
                    <div class="cart-item-actions">
                        <button class="remove-from-cart-btn" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="add-one-btn" data-id="${item.id}">+</button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItem);
                total += item.price * item.quantity;
            });
        }
        totalPriceSpan.textContent = total.toFixed(2);
    }

    // Event listeners
    productGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const productId = parseInt(e.target.dataset.id);
            const productToAdd = products.find(p => p.id === productId);

            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...productToAdd, quantity: 1 });
            }

            updateCart();
            alert(`${productToAdd.name} added to cart!`);
        }
    });

    cartItemsContainer.addEventListener('click', (e) => {
        const productId = parseInt(e.target.dataset.id);
        const cartItem = cart.find(item => item.id === productId);

        if (e.target.classList.contains('add-one-btn')) {
            cartItem.quantity++;
        } else if (e.target.classList.contains('remove-from-cart-btn')) {
            if (cartItem.quantity > 1) {
                cartItem.quantity--;
            } else {
                cart = cart.filter(item => item.id !== productId);
            }
        }
        updateCart();
    });

    cartBtn.addEventListener('click', () => {
        cartModal.style.display = 'flex';
        updateCart();
    });

    closeModalBtn.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    checkoutBtn.addEventListener('click', () => {
        alert('Thank you for your purchase! Your order has been placed.');
        cart = [];
        updateCart();
        cartModal.style.display = 'none';
    });

    // Initial render
    renderProducts();
});