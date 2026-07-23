// ===== البيانات =====
const products = [
    { id: 1, name: "طماطم", category: "خضروات", price: 8.50, image: "https://via.placeholder.com/200/FF6B6B/FFF?text=طماطم" },
    { id: 2, name: "خيار", category: "خضروات", price: 6.00, image: "https://via.placeholder.com/200/51CF66/FFF?text=خيار" },
    { id: 3, name: "تفاح", category: "فواكه", price: 12.00, image: "https://via.placeholder.com/200/FFA94D/FFF?text=تفاح" },
    { id: 4, name: "موز", category: "فواكه", price: 9.00, image: "https://via.placeholder.com/200/FCC419/FFF?text=موز" },
    { id: 5, name: "حليب", category: "ألبان", price: 11.50, image: "https://via.placeholder.com/200/4DABF7/FFF?text=حليب" },
    { id: 6, name: "جبن", category: "ألبان", price: 18.00, image: "https://via.placeholder.com/200/FAB005/FFF?text=جبن" },
    { id: 7, name: "خبز", category: "مخبوزات", price: 5.00, image: "https://via.placeholder.com/200/FF922B/FFF?text=خبز" },
    { id: 8, name: "كرواسان", category: "مخبوزات", price: 7.50, image: "https://via.placeholder.com/200/CC5DE8/FFF?text=كرواسان" },
];

let cart = [];
let filteredProducts = [...products];

// ===== عرض المنتجات =====
function displayProducts(productList) {
    const grid = document.getElementById('product-grid');
    if (productList.length === 0) {
        grid.innerHTML = `<p style="text-align:center;font-size:20px;color:#888;grid-column:1/-1;">😕 لا توجد منتجات مطابقة</p>`;
        return;
    }
    grid.innerHTML = productList.map(p => `
        <div class="product-card" onclick="openProduct(${p.id})">
            <img src="${p.image}" alt="${p.name}" />
            <div class="category">${p.category}</div>
            <h3>${p.name}</h3>
            <p class="price">${p.price.toFixed(2)} درهم</p>
            <button onclick="event.stopPropagation(); addToCart(${p.id})">➕ أضف للسلة</button>
        </div>
    `).join('');
}

// ===== السلة =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
    showNotification(`✅ تم إضافة "${product.name}" للسلة`);
}

function updateCartUI() {
    const count = cart.reduce((sum, i) => sum + i.quantity, 0);
    const total = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    document.getElementById('cart-count').textContent = count;
    document.getElementById('cart-total').textContent = total.toFixed(2);
}

// ===== نافذة السلة =====
document.getElementById('cartBtn').addEventListener('click', () => {
    const modal = document.getElementById('cartModal');
    const list = document.getElementById('cart-items-list');
    if (cart.length === 0) {
        list.innerHTML = '<li style="text-align:center;color:#888;">السلة فارغة 🛒</li>';
    } else {
        list.innerHTML = cart.map(item => `
            <li>
                <span>${item.name} × ${item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)} درهم</span>
            </li>
        `).join('');
    }
    document.getElementById('cartTotalModal').textContent = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0).toFixed(2);
    modal.style.display = 'block';
});

document.getElementById('closeCart').onclick = () => document.getElementById('cartModal').style.display = 'none';
window.onclick = (e) => {
    if (e.target.classList.contains('modal')) e.target.style.display = 'none';
};

// ===== إتمام الشراء =====
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return alert('السلة فارغة!');
    alert(`🎉 شكراً لتسوقك! تم إرسال طلبك بنجاح.\nالمجموع: ${cart.reduce((s, i) => s + (i.price * i.quantity), 0).toFixed(2)} درهم`);
    cart = [];
    updateCartUI();
    document.getElementById('cartModal').style.display = 'none';
});

// ===== تفاصيل المنتج =====
function openProduct(id) {
    const p = products.find(pr => pr.id === id);
    const modal = document.getElementById('productModal');
    document.getElementById('product-details').innerHTML = `
        <div style="text-align:center;">
            <img src="${p.image}" style="width:100%;max-height:250px;object-fit:cover;border-radius:16px;" />
            <h2 style="margin:20px 0 10px;">${p.name}</h2>
            <p style="color:#888;margin-bottom:10px;">${p.category}</p>
            <p style="font-size:28px;color:#e67e22;font-weight:bold;">${p.price.toFixed(2)} درهم</p>
            <button onclick="addToCart(${p.id}); document.getElementById('productModal').style.display='none';" 
                    style="background:#27ae60;color:#fff;border:none;padding:14px 40px;border-radius:30px;font-size:18px;cursor:pointer;margin-top:15px;">
                ➕ أضف للسلة
            </button>
        </div>
    `;
    modal.style.display = 'block';
}
document.getElementById('closeProduct').onclick = () => document.getElementById('productModal').style.display = 'none';

// ===== البحث والتصفية =====
document.getElementById('searchInput').addEventListener('input', filterProducts);
document.getElementById('categoryFilter').addEventListener('change', filterProducts);

function filterProducts() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    filteredProducts = products.filter(p => {
        const matchSearch = p.name.includes(search) || p.category.includes(search);
        const matchCategory = category === 'all' || p.category === category;
        return matchSearch && matchCategory;
    });
    displayProducts(filteredProducts);
}

// ===== إشعارات =====
function showNotification(msg) {
    const old = document.querySelector('.notification');
    if (old) old.remove();
    const div = document.createElement('div');
    div.className = 'notification';
    div.textContent = msg;
    Object.assign(div.style, {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        background: '#1a3c4b',
        color: '#fff',
        padding: '16px 28px',
        borderRadius: '30px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
        zIndex: '9999',
        fontFamily: 'sans-serif',
        animation: 'slideUp 0.4s ease',
        direction: 'rtl'
    });
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 2500);
}

// إضافة الأنيميشن
const styleAnim = document.createElement('style');
styleAnim.textContent = `
    @keyframes slideUp {
        from { opacity: 0; transform: translateY(40px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(styleAnim);

// ===== تشغيل =====
displayProducts(products);
updateCartUI();
