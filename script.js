const menuData = {
    "Burger": { price: 60, icon: "🍔" },
    "Fries": { price: 50, icon: "🍟" },
    "Fishbol": { price: 20, icon: "🍡" },
    "Kikiam": { price: 25, icon: "🥖" }
};

const menuItemsKeys = Object.keys(menuData);

// --- DOM References ---
const orderContainer = document.getElementById('order-container');
const addItemBtn = document.getElementById('add-item-btn');
const totalPriceDisplay = document.getElementById('total-price');
const cashInput = document.getElementById('cash-input');
const payBtn = document.getElementById('pay-btn');
const changeDisplay = document.getElementById('change-display');
const changeAmount = document.getElementById('change-amount');
const menuTagsList = document.getElementById('menu-tag-list');

// --- Initialization ---
populateMenuTags();
// Initialize with one row on start
createOrderRow();

// --- Functions ---

function populateMenuTags() {
    menuTagsList.innerHTML = ''; // Clear existing
    menuItemsKeys.forEach(key => {
        const item = menuData[key];
        const li = document.createElement('li');
        li.className = 'menu-tag';
        li.innerHTML = `${item.icon} ${key} <span class="price-dot">${item.price}</span>`;
        menuTagsList.appendChild(li);
    });
}

function createOrderRow() {
    const row = document.createElement('div');
    row.className = 'order-row';

    // Item Selection Column
    const choiceCol = document.createElement('div');
    choiceCol.className = 'row-column';
    choiceCol.innerHTML = `
        <label class="form-label">Food Item</label>
        <select class="form-control item-select">
            ${menuItemsKeys.map(item => `<option value="${item}">${item}</option>`).join('')}
        </select>
    `;

    // Quantity Column
    const qtyCol = document.createElement('div');
    qtyCol.className = 'row-column';
    qtyCol.innerHTML = `
        <label class="form-label">Quantity</label>
        <input type="number" class="form-control item-qty" value="1" min="1">
    `;

    // Calculation Column
    const calcCol = document.createElement('div');
    calcCol.className = 'row-column align-end';
    calcCol.innerHTML = `
        <label class="form-label">Subtotal</label>
        <div class="row-subtotal">PHP <span class="subtotal-amount">0</span></div>
    `;
    
    // Create the HTML structure for the new colorful design
    row.innerHTML = `
        <div class="row-column">
            <label class="form-label">Choice</label>
            <select class="form-control item-select">
                ${menuItemsKeys.map(item => `<option value="${item}">${item}</option>`).join('')}
            </select>
        </div>
        <div class="row-column">
            <label class="form-label">Quantity</label>
            <input type="number" class="form-control item-qty" value="1" min="1">
        </div>
        <div class="row-column align-end">
            <label class="form-label">Subtotal</label>
            <div class="row-subtotal">PHP <span class="subtotal-amount">0</span></div>
        </div>
        <button class="btn btn-remove">X Remove</button>
    `;

    // Add interactivity to this specific row
    const itemSelect = row.querySelector('.item-select');
    const itemQty = row.querySelector('.item-qty');
    const removeBtn = row.querySelector('.btn-remove');

    // Update row subtotal and grand total whenever this row changes
    itemSelect.addEventListener('change', () => calculateRowAndGrandTotal(row));
    itemQty.addEventListener('input', () => calculateRowAndGrandTotal(row));
    
    removeBtn.addEventListener('click', () => {
        row.remove();
        calculateGrandTotal();
    });

    // Add row to container
    orderContainer.appendChild(row);
    
    // Ensure new row is scrolled into view if the grid overflows
    orderContainer.scrollTop = orderContainer.scrollHeight;

    calculateRowAndGrandTotal(row); // Init calculation for new row
}

function calculateRowAndGrandTotal(rowElement) {
    const item = rowElement.querySelector('.item-select').value;
    const qty = parseInt(rowElement.querySelector('.item-qty').value) || 0;
    const subtotalDisplay = rowElement.querySelector('.subtotal-amount');
    
    if (qty < 1) { // Input safety
        rowElement.querySelector('.item-qty').value = 1;
        qty = 1;
    }

    const rowTotal = menuData[item].price * qty;
    subtotalDisplay.textContent = rowTotal;

    calculateGrandTotal();
}

function calculateGrandTotal() {
    let grandTotal = 0;
    const rowsSubtotals = document.querySelectorAll('.subtotal-amount');
    
    rowsSubtotals.forEach(subDisplay => {
        grandTotal += parseFloat(subDisplay.textContent) || 0;
    });

    totalPriceDisplay.textContent = grandTotal;
}

// --- Event Listeners ---

addItemBtn.addEventListener('click', createOrderRow);

payBtn.addEventListener('click', () => {
    const total = parseFloat(totalPriceDisplay.textContent);
    const cash = parseFloat(cashInput.value);

    // Error handling with attractive alert or display
    if (isNaN(cash)) {
        alert("Please enter the cash amount received.");
        changeDisplay.classList.add('hidden');
        cashInput.focus();
        return;
    }

    if (cash < total) {
        alert("Error: Insufficient cash payment!");
        changeDisplay.classList.add('hidden');
        cashInput.focus();
    } else {
        const change = cash - total;
        changeAmount.textContent = change;
        changeDisplay.classList.remove('hidden');
        // Optional: Smooth scroll down to change section
        changeDisplay.scrollIntoView({ behavior: 'smooth' });
    }
});