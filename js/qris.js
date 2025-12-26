document.addEventListener('DOMContentLoaded', () => {
            const qrisTotalAmountEl = document.getElementById('qris-total-amount');
            const qrisTimerEl = document.getElementById('qris-timer').querySelector('strong');

          
            const totalAmount = localStorage.getItem('qrisPaymentAmount');
            
            const formatRupiah = (number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);

            if (totalAmount) {
                qrisTotalAmountEl.innerText = formatRupiah(totalAmount);
            }

            // Logika Timer
            let duration = 60 * 15; // 15 menit
            let timerInterval = setInterval(() => {
                let minutes = parseInt(duration / 60, 10);
                let seconds = parseInt(duration % 60, 10);
                minutes = minutes < 10 ? "0" + minutes : minutes;
                seconds = seconds < 10 ? "0" + seconds : seconds;
                qrisTimerEl.textContent = `${minutes}:${seconds}`;

                if (--duration < 0) {
                    clearInterval(timerInterval);
                    document.body.innerHTML = '<h1>Waktu Pembayaran Habis. Silakan coba lagi.</h1>';
                }
            }, 1000);
        });