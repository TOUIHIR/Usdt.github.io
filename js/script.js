document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Order Form Logic
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        const addressInput = document.getElementById('address');
        const networkIndicator = document.getElementById('networkIndicator');
        const networkIcon = document.getElementById('networkIcon');
        const networkText = document.getElementById('networkText');
        const submitBtn = document.getElementById('submitBtn');
        const btnText = document.getElementById('btnText');
        const statusMessage = document.getElementById('statusMessage');

        // Address Network Detection
        addressInput.addEventListener('input', (e) => {
            const address = e.target.value.trim();
            let network = '';
            let iconClass = '';
            let color = '';

            if (address.length === 0) {
                networkIndicator.classList.remove('active');
                return;
            }

            // Simple validation patterns
            if (address.startsWith('T') && address.length >= 33) {
                network = 'TRC20';
                iconClass = 'fa-solid fa-bolt'; // TRON
                color = '#ff0013';
            } else if (address.startsWith('0x') && address.length === 42) {
                network = 'ERC20 / BEP20';
                iconClass = 'fa-brands fa-ethereum';
                color = '#627eea'; // ETH color
            } else if ((address.startsWith('1') || address.startsWith('3') || address.startsWith('bc1')) && address.length >= 26) {
                network = 'BTC';
                iconClass = 'fa-brands fa-btc';
                color = '#f7931a';
            } else if (address.length >= 32 && address.length <= 44 && !address.startsWith('0x') && !address.startsWith('T')) {
                // Approximate Solana detection
                network = 'SOL';
                iconClass = 'fa-solid fa-link';
                color = '#14F195';
            } else {
                networkIndicator.classList.remove('active');
                return;
            }

            networkIcon.className = iconClass;
            networkText.textContent = network;
            networkIndicator.style.color = color;
            networkIndicator.style.backgroundColor = color + '1a'; // 10% opacity
            networkIndicator.classList.add('active');
        });

        // Form Submission
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Form data extraction
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const email = document.getElementById('email').value.trim();
            const quantity = document.getElementById('quantity').value.trim();
            const address = document.getElementById('address').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!firstName || !lastName || !email || !quantity || !address) {
                return;
            }

            // Activate loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            statusMessage.style.opacity = '1';
            statusMessage.textContent = 'Processing your order...';

            // Simulate processing time before WhatsApp redirect
            setTimeout(() => {
                // Construct WhatsApp message
                const phone = '212607500401';
                const waMessage = `*New USDT Order:*
Name: ${firstName} ${lastName}
Email: ${email}
Quantity: ${quantity} USDT
Address: ${address}
Message: ${message ? message : 'None'}`;

                const encodedMessage = encodeURIComponent(waMessage);
                const waUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

                // Reset button
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                statusMessage.textContent = 'Redirecting to WhatsApp...';
                
                // Redirect
                window.location.href = waUrl;
                
                // Allow some time for redirect before clearing message
                setTimeout(() => {
                    statusMessage.style.opacity = '0';
                    orderForm.reset();
                    networkIndicator.classList.remove('active');
                }, 3000);

            }, 2000); // 2 seconds fake loading
        });
    }
});
