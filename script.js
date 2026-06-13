// Get all checkbox inputs
const serviceCheckboxes = document.querySelectorAll('input[name="service"]');
const discountTypeInputs = document.querySelectorAll('input[name="discount-type"]');
const discountAmountInput = document.getElementById('discount-amount');

// Attach event listeners
serviceCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateCalculation);
});

discountTypeInputs.forEach(radio => {
    radio.addEventListener('change', updateCalculation);
});

discountAmountInput.addEventListener('input', updateCalculation);

/**
 * Main calculation function
 */
function updateCalculation() {
    // Get selected services
    const selectedServices = [];
    let subtotal = 0;

    serviceCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
            const price = parseFloat(checkbox.getAttribute('data-price'));
            const serviceName = checkbox.value;
            const label = checkbox.closest('.service-item');
            const displayName = label.querySelector('.service-name').textContent;

            selectedServices.push({
                name: displayName,
                price: price
            });

            subtotal += price;
        }
    });

    // Calculate discount
    const discountType = document.querySelector('input[name="discount-type"]:checked').value;
    const discountValue = parseFloat(discountAmountInput.value) || 0;
    
    let discountAmount = 0;
    if (discountType === 'percent') {
        discountAmount = (subtotal * discountValue) / 100;
    } else {
        discountAmount = discountValue;
    }

    // Ensure discount doesn't exceed subtotal
    discountAmount = Math.min(discountAmount, subtotal);

    // Calculate total
    const total = subtotal - discountAmount;

    // Update display
    updateSummary(selectedServices, subtotal, discountAmount, total);
}

/**
 * Update the summary section with current values
 */
function updateSummary(services, subtotal, discount, total) {
    const summaryItemsContainer = document.getElementById('summary-items');
    const subtotalDisplay = document.getElementById('subtotal');
    const discountDisplay = document.getElementById('discount-amount-display');
    const totalDisplay = document.getElementById('total');

    // Update services list
    if (services.length === 0) {
        summaryItemsContainer.innerHTML = '<p class="empty-state">No services selected</p>';
    } else {
        summaryItemsContainer.innerHTML = services.map(service => `
            <div class="summary-item">
                <span class="service-name">${service.name}</span>
                <span class="service-price">$${service.price.toFixed(2)}</span>
            </div>
        `).join('');
    }

    // Update totals
    subtotalDisplay.textContent = `$${subtotal.toFixed(2)}`;
    discountDisplay.textContent = `-$${discount.toFixed(2)}`;
    totalDisplay.textContent = `$${total.toFixed(2)}`;
}

/**
 * Reset calculator to initial state
 */
function resetCalculator() {
    // Uncheck all services
    serviceCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    // Reset discount
    document.querySelector('input[name="discount-type"][value="percent"]').checked = true;
    discountAmountInput.value = '';

    // Update display
    updateCalculation();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCalculation();
});
