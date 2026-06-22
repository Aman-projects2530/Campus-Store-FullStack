document.addEventListener("DOMContentLoaded", () => {
    loadAdminDashboard();
});

// 1. MongoDB Database se orders fetch karke table me dikhana
async function loadAdminDashboard() {
    const tbody = document.getElementById('admin-orders-rows');
    if (!tbody) return;
    tbody.innerHTML = ""; 

    try {
        // GET Request to Node.js Server API
        const response = await fetch('http://localhost:5000/api/orders');
        const ordersList = await response.json();

        let totalOrders = ordersList.length;
        let totalRevenue = 0;

        if (totalOrders === 0) {
            tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:#888; padding:30px;">Abhi tak database me koi order nahi mila.</td></tr>`;
            updateStats(0, 0);
            return;
        }

        // Table Rows Rendering
        ordersList.forEach((order) => {
            if (order.status === "Completed") {
                const cleanPrice = parseInt(order.amount.replace("₹", "")) || 0;
                totalRevenue += cleanPrice;
            }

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
                            ? `<button class="btn-action" onclick="completeOrder('${order.orderId}')">Mark Paid & Deliver</button>` 
                            : `<button class="btn-action btn-disabled" disabled>Collected ✅</button>`
                        }
                    </td>
                </tr>
            `;
            tbody.innerHTML += rowHTML;
        });

        updateStats(totalOrders, totalRevenue);

    } catch (error) {
        console.error("Fetch Error:", error);
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:red; padding:30px;">Backend Server connect nahi ho raha hai!</td></tr>`;
    }
}

// 2. PUT Request dwara Database me Status 'Completed' karne ka function
window.completeOrder = async function(orderId) {
    try {
        const response = await fetch(`http://localhost:5000/api/orders/${orderId}`, {
            method: 'PUT'
        });
        const result = await response.json();

        if(result.success) {
            alert(`Order ${orderId} successfully delivered & logged!`);
            loadAdminDashboard(); // Refresh current UI table state
        } else {
            alert("Status update failed.");
        }
    } catch (error) {
        console.error("Update Error:", error);
        alert("Server error! Status badal nahi paya.");
    }
}

function updateStats(count, money) {
    document.getElementById('stat-total-orders').innerText = count;
    document.getElementById('stat-total-revenue').innerText = `₹${money}`;
}