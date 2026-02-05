document.addEventListener('DOMContentLoaded', function() {
    const addToCartForms = document.querySelectorAll('form[action="/cart/add"]');

    addToCartForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const submitButton = form.querySelector('button[type="submit"]');
            const formData = new FormData(form);

            // Visual feedback: Start loading
            const originalText = submitButton.textContent;
            submitButton.disabled = true;
            submitButton.textContent = 'INKING...'; // Retro print shop flavor

            fetch('/cart/add.js', {
                method: 'POST',
                body: formData
            })
                .then(response => response.json())
                .then(data => {
                    // Success feedback
                    submitButton.textContent = 'ADDED TO PRESS!';
                    submitButton.style.backgroundColor = 'var(--retro-terracotta)';

                    // Update the cart count in the header if it exists
                    updateCartCount();

                    setTimeout(() => {
                        submitButton.textContent = originalText;
                        submitButton.disabled = false;
                        submitButton.style.backgroundColor = ''; // Reset to original
                    }, 2000);
                })
                .catch(error => {
                    console.error('Error:', error);
                    submitButton.textContent = 'ERROR';
                    submitButton.disabled = false;
                });
        });
    });
});

function updateCartCount() {
    fetch('/cart.js')
        .then(response => response.json())
        .then(cart => {
            const cartCounter = document.querySelector('.cart-count');
            if (cartCounter) {
                cartCounter.textContent = cart.item_count;
            }
        });
}