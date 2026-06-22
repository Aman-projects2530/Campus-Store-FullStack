document.addEventListener("DOMContentLoaded", () => {
    loadAdminDashboard();
});

function loadAdminDashboard() {
    // 1. LocalStorage se saare placed orders nikalna
    let ordersList = JSON.parse(localStorage.getItem('campus_orders_db')) || [];
    const tbody = document.getElementById('admin-orders-rows');
    
    if (!tbody) return;
    tbody.innerHTML = ""; // Pehle clear karein

    let totalOrders = ordersList.length;
    let totalRevenue = 0;

    if (totalOrders === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:#888; padding:30px;">Abhi tak koi order nahi aaya hai.</td></tr>`;
        updateStats(0, 0);
        return;
    }

    // 2. Loop chala kar table rows banana
    ordersList.forEach((order, index) => {
        // Sirf completed orders ka paisa total earnings me jodna
        if (order.status === "Completed") {
            // Price string se ₹ hata kar number me convert karna
            const cleanPrice = parseInt(order.amount.replace("₹", "")) || 0;
            totalRevenue += cleanPrice;
        }

        // Items array ko string format me dikhane ke liye format karna
        let itemsString = order.items.map(i => `${i.name} (${i.quantity}x)`).join(", ");

        const rowHTML = `
            <tr>
                <td><strong>${order.orderId}</strong></td>
                <td>${order.studentName}</td>
                <td>${order.rollNumber}</td>
                <td>${order.hostelName}</td>
                <td style="max-width:250px; font-size:0.85rem; color:#555;">${itemsString}</td>
                <td style="font-weight:600; color:#28a745;">${order.amount}</td>
                <td>
                    <span class="status-badge ${order.status.toLowerCase()}">${order.status}</span>
                </td>
                <td>
                    ${order.status === "Pending" 
                        ? `<button class="btn-action" onclick="completeOrder(${index})">Mark Paid & Deliver</button>` 
                        : `<button class="btn-action btn-disabled" disabled>Collected ✅</button>`
                    }
                </td>
            </tr>
        `;
        tbody.innerHTML += rowHTML;
    });

    updateStats(totalOrders, totalRevenue);
}

// 3. Status update karne ka function (Pending -> Completed)
window.completeOrder = function(index) {
    let ordersList = JSON.parse(localStorage.getItem('campus_orders_db')) || [];
    
    ordersList[index].status = "Completed"; // Status change kiya
    
    localStorage.setItem('campus_orders_db', JSON.stringify(ordersList));
    loadAdminDashboard(); // Dashboard refresh kiya
    alert("Order status update ho gaya! Collection successfully logged.");
}

// 4. Analytics counter top panels ko refresh karna
function updateStats(count, money) {
    document.getElementById('stat-total-orders').innerText = count;
    document.getElementById('stat-total-revenue').innerText = `₹${money}`;
}