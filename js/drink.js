document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const currentYearElement = document.getElementById('current-year');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartIcon = document.getElementById('cart-icon');
    const cartCounter = document.getElementById('cart-counter');
    const cartModal = document.getElementById('cart-modal');
    const closeCartModalBtn = document.getElementById('close-cart-modal');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const cartTitle = document.getElementById('cart-title');
    const cartView = document.getElementById('cart-view');
    const successViewModal = document.getElementById('success-view-modal');
    const confirmPaymentBtn = document.getElementById('confirm-payment-btn-modal');
    const paymentOptionsContainer = document.querySelector('.payment-options-modal');
    const qrisModal = document.getElementById('qris-modal');
    const closeQrisModalBtn = document.getElementById('close-qris-modal');
    const qrisTotalAmountEl = document.getElementById('qris-total-amount');
    const orderNumberContainer = document.getElementById('order-number-container');
    const orderNumberModalEl = document.getElementById('order-number-modal');
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    let qrisTimerInterval;

   
    const formatRupiah = (number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);

    function generateOrderNumber() {
        let lastOrderNumber = parseInt(localStorage.getItem('lastOrderNumber')) || 0;
        const newOrderNumber = lastOrderNumber + 1;
        localStorage.setItem('lastOrderNumber', newOrderNumber);
        return newOrderNumber;
    }


    function updateCartUI() {
        renderCartItems();
        const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        if (totalQuantity > 0) {
            cartCounter.innerText = totalQuantity;
            cartCounter.style.display = 'block';
        } else {
            cartCounter.style.display = 'none';
        }
        

        cartTotalPriceEl.innerText = formatRupiah(totalPrice);
        if (qrisTotalAmountEl) qrisTotalAmountEl.innerText = formatRupiah(totalPrice);
        
        localStorage.setItem('shoppingCart', JSON.stringify(cart));
    }


    function renderCartItems() {
        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Keranjang Anda masih kosong.</p>';
            if(confirmPaymentBtn) confirmPaymentBtn.style.display = 'none';
            if(paymentOptionsContainer) paymentOptionsContainer.style.display = 'none';
        } else {
            if(confirmPaymentBtn) confirmPaymentBtn.style.display = 'block';
            if(paymentOptionsContainer) paymentOptionsContainer.style.display = 'block';
            cart.forEach(item => {
                const cartItemEl = document.createElement('div');
                cartItemEl.classList.add('cart-item-modal');
                cartItemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-modal-details">
                        <h4>${item.name}</h4>
                        <p>${item.quantity} x ${formatRupiah(item.price)}</p>
                    </div>
                    <button class="remove-item-btn" data-name="${item.name}">&times;</button>
                `;
                cartItemsContainer.appendChild(cartItemEl);
            });
        }
    }

    function addToCart(e) {
        const menuItem = e.target.closest('.menu-item');
        const name = menuItem.querySelector('.menu-item-name').innerText;
        const priceText = menuItem.querySelector('.menu-item-price').innerText;
        const image = menuItem.querySelector('.menu-item-image img').src;
        const price = parseInt(priceText.replace(/[^0-9]/g, ''));
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ name, price, image, quantity: 1 });
        }
        updateCartUI();
        alert(`${name} telah ditambahkan ke keranjang!`);
    }

    function handleCartItemActions(e) {
        if (e.target.classList.contains('remove-item-btn')) {
            const itemName = e.target.dataset.name;
            cart = cart.filter(item => item.name !== itemName);
            updateCartUI();
        }
    }

  
function showSuccessScreenInModal(isCash, orderNumber) {
    const title = successViewModal.querySelector('h2');
    const message = successViewModal.querySelector('p');
    
    
    if (cart.length > 0) {
    
        const orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
        
  
        const newOrder = {
            id: orderNumber,
            date: new Date().toISOString(), // Simpan tanggal dalam format standar
            items: cart,
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            paymentMethod: isCash ? 'Bayar di Kasir' : 'QRIS'
        };

    
        orderHistory.unshift(newOrder);


        localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
    }


    if (isCash) {
        title.innerText = "Pesanan Diterima!";
        message.innerText = "Silakan lakukan pembayaran di kasir. Pesanan Anda telah tersimpan di riwayat.";
    } else {
        title.innerText = "Pembayaran Berhasil!";
        message.innerText = "Pesanan Anda sedang diproses dan telah tersimpan di riwayat.";
    }
    
    orderNumberModalEl.innerText = orderNumber;
    orderNumberContainer.style.display = 'block';
    
    cartView.style.display = 'none';
    successViewModal.style.display = 'block';
    cartTitle.innerText = "Status Pesanan";
    

    cart = [];
    updateCartUI();
}
    
    function handleQrisPayment() {
        const orderNumber = generateOrderNumber();
        localStorage.setItem('pendingOrderNumber', orderNumber);

        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        localStorage.setItem('qrisPaymentAmount', totalPrice);
        
        window.open('qris-payment.html', '_blank');
        
        alert('Anda akan diarahkan ke tab baru untuk pembayaran QRIS. Setelah membayar, status pesanan akan terkonfirmasi di sini.');

        cartModal.style.display = 'none';
        
        setTimeout(() => {
            const confirmedOrderNumber = localStorage.getItem('pendingOrderNumber');
            showSuccessScreenInModal(false, confirmedOrderNumber);
            cartModal.style.display = 'block';
            localStorage.removeItem('pendingOrderNumber');
        }, 10000);
    }

    
    if (menuToggle) menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    if (currentYearElement) currentYearElement.textContent = new Date().getFullYear();
    addToCartButtons.forEach(button => button.addEventListener('click', addToCart));
    cartItemsContainer.addEventListener('click', handleCartItemActions);
    
    cartIcon.addEventListener('click', () => {
        cartView.style.display = 'block';
        successViewModal.style.display = 'none';
        orderNumberContainer.style.display = 'none';
        cartTitle.innerText = "Keranjang Belanja Anda";
        updateCartUI();
        cartModal.style.display = 'block';
    });
    
    closeCartModalBtn.addEventListener('click', () => cartModal.style.display = 'none');
    
    if(closeQrisModalBtn) {
        closeQrisModalBtn.addEventListener('click', () => {
            clearInterval(qrisTimerInterval);
            qrisModal.style.display = 'none';
        });
    }

    document.getElementById('back-to-menu-btn').addEventListener('click', () => {
        cartModal.style.display = 'none';
    });
    
    if(confirmPaymentBtn) {
        confirmPaymentBtn.addEventListener('click', () => {
            const selectedPayment = document.querySelector('input[name="payment-method-modal"]:checked');
            if (!selectedPayment) {
                alert('Silakan pilih metode pembayaran terlebih dahulu.');
                return;
            }
            if (cart.length === 0) {
                alert('Keranjang Anda kosong!');
                return;
            }

            if (selectedPayment.value === 'qris') {
                handleQrisPayment();
            } else {
                const orderNumber = generateOrderNumber();
                showSuccessScreenInModal(true, orderNumber);
            }
        });
    }
    
    updateCartUI();
    });