// 1. DUMMY DATA: Ye data real project me database se aayega
const productsArray = [
    // --- Category: Apparel (Kapde) ---
    { 
        id: "P101", 
        name: "Official KC Hoodie (Navy Blue)", 
        price: 599, 
        img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&auto=format&fit=crop&q=60", 
        cat: "Apparel" 
    },
    { 
        id: "P102", 
        name: "Kharagpur College Tech Fest T-Shirt", 
        price: 250, 
        img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=60", 
        cat: "Apparel" 
    },
    { 
        id: "P103", 
        name: "KC Annual Sports Polo Tee", 
        price: 350, 
        img: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&auto=format&fit=crop&q=60", 
        cat: "Apparel" 
    },
    { 
        id: "P104", 
        name: "Official Convocation Blazer", 
        price: 1499, 
        img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&auto=format&fit=crop&q=60", 
        cat: "Apparel" 
    },

    // --- Category: Lab Essentials (Lab ka Saman) ---
    { 
        id: "P105", 
        name: "Premium White Lab Coat (Cotton)", 
        price: 299, 
        img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&auto=format&fit=crop&q=60", 
        cat: "Lab" 
    },
    { 
        id: "P106", 
        name: "Anti-Fog Chemistry Safety Goggles", 
        price: 80, 
        // DYNAMIC NEW LINK: Yeh link hamesha perfect load hoga
        img: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400&auto=format&fit=crop&q=60", 
        cat: "Lab"
    },
    { 
        id: "P107", 
        name: "BCA Electronics DIY Starter Kit", 
        price: 450, 
        img: "https://images.unsplash.com/photo-1517055729445-fa7d27394b48?w=400&auto=format&fit=crop&q=60", 
        cat: "Lab" 
    },

    // --- Category: Stationery & Books (Padhai ka Saman) ---
    { 
        id: "P108", 
        name: "BCA Semester Practical Notebook", 
        price: 60, 
        img: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&auto=format&fit=crop&q=60", 
        cat: "Stationery" 
    },
    { 
        id: "P109", 
        name: "Kharagpur College Leather Diary", 
        price: 120, 
        img: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&auto=format&fit=crop&q=60", 
        cat: "Stationery" 
    },
    { 
        id: "P110", 
        name: "Transparent Clip Writing Pad", 
        price: 70, 
        img: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=400&auto=format&fit=crop&q=60", 
        cat: "Stationery" 
    },

    // --- Category: Accessories (Extra Campus Items) ---
    { 
        id: "P111", 
        name: "Waterproof Campus Backpack", 
        price: 799, 
        img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&fit=crop&q=60", 
        cat: "Accessories" 
    },
    { 
        id: "P112", 
        name: "Stainless Steel Insulated Water Bottle", 
        price: 240, 
        img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&auto=format&fit=crop&q=60", 
        cat: "Accessories" 
    }
];

// 2. DOM Elements Local Storage Setup
let cart = JSON.parse(localStorage.getItem('campus_cart')) || [];

// DOM load hote hi functions chalana
document.addEventListener("DOMContentLoaded", () => {
    displayProducts();
    updateCartCount();
});

// 3. Products ko Screen par render karne ka function
function displayProducts() {
    const container = document.getElementById('products-container');
    if(!container) return;

    container.innerHTML = ""; // Container clear karna

    productsArray.forEach(product => {
        // Card HTML Structure banana
        const cardHTML = `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <button class="btn-add" onclick="addItemToCart('${product.id}', '${product.name}', ${product.price})">
                    Add to Cart
                </button>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

// 4. Item ko Cart me Add karne ka logic
window.addItemToCart = function(id, name, price) {
    // Check karna ki item pehle se cart me hai ya nahi
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }

    // Storage and UI update

    localStorage.setItem('campus_cart', JSON.stringify(cart));
    updateCartCount();
    
    // User feedback alert ki jagah simple toast notification ya simple alert
    alert(`${name} cart mein jod diya gaya hai!`);
}

// 5. Cart badge counter refresh karna

function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if(!countElement) return;
    
    // Total quantity calculate karna
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    countElement.innerText = totalItems;
}