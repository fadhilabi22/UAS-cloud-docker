document.addEventListener('DOMContentLoaded', function() {
        const historyContainer = document.getElementById('history-container');
        const orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];

        // --- Helper Functions ---
        const formatRupiah = (number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
        
        const formatTanggal = (dateString) => {
            const date = new Date(dateString);
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
            return date.toLocaleDateString('id-ID', options);
        };

     
        if (orderHistory.length === 0) {
            historyContainer.innerHTML = `
                <div class="no-history">
                    <i class="fas fa-history"></i>
                    <h3>Anda Belum Punya Riwayat Pesanan</h3>
                    <p>Silakan buat pesanan pertama Anda dari halaman menu kami.</p>
                </div>
            `;
        } else {
            orderHistory.forEach(order => {
                const card = document.createElement('div');
                card.className = 'history-card';

              
                let itemsHtml = '<ul>';
                order.items.forEach(item => {
                    itemsHtml += `<li><span>${item.quantity}x ${item.name}</span> <span>${formatRupiah(item.price * item.quantity)}</span></li>`;
                });
                itemsHtml += '</ul>';

            
                card.innerHTML = `
                    <div class="history-header">
                        <h3>Pesanan #${order.id}</h3>
                        <span class="order-date">${formatTanggal(order.date)}</span>
                    </div>
                    <div class="history-body">
                        ${itemsHtml}
                    </div>
                    <div class="history-footer">
                        <span>Metode: ${order.paymentMethod}</span> | 
                        <strong>Total: ${formatRupiah(order.total)}</strong>
                    </div>
                `;
                historyContainer.appendChild(card);
            });
        }


        const menuToggle = document.getElementById('menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active');
            });
        }
        const currentYearElement = document.getElementById('current-year');
        if (currentYearElement) {
            currentYearElement.textContent = new Date().getFullYear();
        }

    });