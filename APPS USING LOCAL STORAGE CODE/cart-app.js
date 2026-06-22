// ==========================================================================
// 1. Initial Setup: LocalStorage se cart fetch karna
// ==========================================================================
let cart = JSON.parse(localStorage.getItem('campus_cart')) || [];

// Page load hote hi cart list render karna
document.addEventListener("DOMContentLoaded", () => {
    renderCart();
});

// ==========================================================================
// 2. Cart ke items ko Screen par Dynamic Render karne ka function
// ==========================================================================
function renderCart() {
    const wrapper = document.getElementById('cart-items-wrapper');
    if (!wrapper) return;

    // Agar cart khali hai toh empty state message dikhana
    if (cart.length === 0) {
        wrapper.innerHTML = `
            <div style="text-align:center; padding:40px; color:#666;">
                <p style="font-size:1.1rem; margin-bottom:15px;">🛒 Aapka cart abhi khali hai.</p>
                <a href="index.html" style="color:#004085; font-weight:bold; text-decoration:none;">Kharagpur College Store se kuch items add karein!</a>
            </div>
        `;
        updateSummary(0, 0);
        return;
    }

    wrapper.innerHTML = ""; // Pehle wrapper container ko clear karein
    let totalQty = 0;
    let totalBill = 0;

    // Cart array par loop chala kar items ki row matrix banana
    cart.forEach((item, index) => {
        totalQty += item.quantity;
        totalBill += (item.price * item.quantity);

        const itemHTML = `
            <div class="cart-item">
                <div class="item-details">
                    <h4 style="color:#222; font-weight:600;">${item.name}</h4>
                    <p style="color:#28a745; font-weight:700; margin-top:4px;">₹${item.price} × ${item.quantity}</p>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
                    <span style="font-weight:600; min-width:20px; text-align:center;">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
                    <button class="remove-btn" onclick="removeItem(${index})" style="margin-left:10px;">🗑️</button>
                </div>
            </div>
        `;
        wrapper.innerHTML += itemHTML;
    });

    // Top panel totals ko live screen par update karna
    updateSummary(totalQty, totalBill);
}

// ==========================================================================
// 3. Quantity control (+ / -) badhane ya ghatane ka arithmetic logic
// ==========================================================================
window.changeQuantity = function(index, change) {
    cart[index].quantity += change;

    // Agar quantity minus hote-hote 0 ho jaye, toh product list se uda do
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem('campus_cart', JSON.stringify(cart));
    renderCart(); // UI reload karke fresh totals dikhana
}

// ==========================================================================
// 4. Item direct Delete (Trash Icon) karne ka function
// ==========================================================================
window.removeItem = function(index) {
    cart.splice(index, 1);
    localStorage.setItem('campus_cart', JSON.stringify(cart));
    renderCart(); // Screen refresh
}

// ==========================================================================
// 5. Bill Summary values update karne ka inner helper function
// ==========================================================================
function updateSummary(qty, bill) {
    document.getElementById('total-qty').innerText = qty;
    document.getElementById('total-amount').innerText = `₹${bill}`;
}

// ==========================================================================
// 6. Checkout Form Submission Logic: Connecting to Admin System
// ==========================================================================
document.getElementById('checkoutForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Default boring page reload block karna

    // Validation check: Empty cart safety handle
    if (cart.length === 0) {
        alert("Aapka cart khali hai! Please Kharagpur College page se items add karein.");
        return;
    }

    // Input fields se values extract karna
    const name = document.getElementById('studentName').value;
    const roll = document.getElementById('rollNumber').value;
    const hostel = document.getElementById('hostelName').value;
    const finalAmount = document.getElementById('total-amount').innerText;

    // Project standard unique Random Order ID format banana
    const orderId = "KC-" + Math.floor(100000 + Math.random() * 900000);
    
    // Naye order data structure ka object schema model banana
    const newOrder = {
        orderId: orderId,
        studentName: name,
        rollNumber: roll,
        hostelName: hostel,
        items: [...cart], // Current cart items ki explicit copy backup
        amount: finalAmount,
        status: "Pending" // Default initialization status hamesha pending rahega
    };

    // Global admin central database me order save karna (LocalStorage repository)
    let currentOrdersDB = JSON.parse(localStorage.getItem('campus_orders_db')) || [];
    currentOrdersDB.push(newOrder);
    localStorage.setItem('campus_orders_db', JSON.stringify(currentOrdersDB));

    // Student UI Feedback notification box handler
    const msgDiv = document.getElementById('responseMessage');
    msgDiv.style.display = 'block';
    msgDiv.style.background = '#d4edda';
    msgDiv.style.color = '#155724';
    msgDiv.style.border = '1px solid #c3e6cb';
    
    msgDiv.innerHTML = `
        <strong style="font-size:1.1rem;">🎉 Order Confirmed Successfully!</strong><br><br>
        Thank you, <strong>${name}</strong>.<br>
        Aapka order ID <strong>${orderId}</strong> register ho gaya hai.<br>
        Delivery Location: <em>${hostel}</em><br><br>
        <span style="font-size:0.85rem; color:#155724;">Kripya admin panel check karein, order wahan live table me update ho gaya hai!</span>
    `;

    // Process Complete: System buffer arrays aur storage flush/reset karna
    cart = [];
    localStorage.setItem('campus_cart', JSON.stringify(cart));
    renderCart(); // Interface clear to empty state
    document.getElementById('checkoutForm').reset(); // Form inputs empty karna
});