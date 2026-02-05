// Retro Print Shop Basic Scripts
document.addEventListener('DOMContentLoaded', function() {
    console.log("Press Start: Retro Print Shop Engine Loaded.");

    // Simple Variant Price Updater
    const variantSelector = document.querySelector('#OptionSelector');
    if (variantSelector) {
        variantSelector.addEventListener('change', function() {
            // In a full implementation, you'd use the Shopify AJAX API
            // to update the price display when a user picks a different size/color.
            console.log("Variant changed to: " + this.value);
        });
    }

    // Halftone Texture Jitter (Optional visual flair)
    // Adds a slight 'misprint' movement to images on hover
    const productImages = document.querySelectorAll('.product-card');
    productImages.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = `translate(${Math.random() * 2}px, ${Math.random() * 2}px)`;
        });
    });
});