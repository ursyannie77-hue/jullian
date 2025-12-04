const products = [
    {id:1,name:"Nike Air Zoom",price:120,img:"https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/2d44f9ac-dfae-4451-981e-fd57e7b0bbcd/W+NIKE+ZOOM+AIR+FIRE.png"},
    {id:2,name:"Adidas Ultraboost",price:140,img:"https://assets.adidas.com/images/w_600,f_auto,q_auto/5c1d8c6c9b61497bbbe24fb429023195_faec/ULTRABOOST_1.0_SHOES_Grey_IE8976_db01_00_standard.tiff.jpg"},
    {id:3,name:"Puma Runner",price:95,img:"https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa/global/377028/01/sv01/fnd/IND/fmt/png"},
    {id:4,name:"Reebok Classic",price:85,img:"https://i5.walmartimages.com/seo/Reebok-Footwear-Unisex-Classic-Leather-Reebok-Classics-Ftw-Men-Black-10-5-M-US_04188654-4fb5-4d13-a43d-031641eab11c.2df7a6b1ee92115a3749c33759905ef3.jpeg"},
    {id:5,name:"New Balance 550",price:110,img:"https://nb.scene7.com/is/image/NB/bb550wtg_nb_02_i?$pdpflexf2$&wid=600&hei=600"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ---------- Login ----------
function login() {
    const user = document.getElementById("user").value;
    const pass = document.getElementById("pass").value;

    if(user === "admin" && pass === "123") {
        localStorage.setItem("loggedIn", "true");
        showStore();
    } else {
        const msg = document.getElementById("loginMsg");
        msg.innerText = "Wrong login!";
        msg.style.color = "red";
    }
}

function showStore() {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("store").classList.remove("hidden");
    loadProducts();
    updateCart();
}

function logout() {
    localStorage.removeItem("loggedIn");
    cart = [];
    localStorage.removeItem("cart");
    document.getElementById("store").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}

// ---------- Load Products ----------
function loadProducts() {
    const list = document.getElementById("productList");
    list.innerHTML = "";

    products.forEach(p=>{
        list.innerHTML+=`
        <div class="item">
            <img src="${p.img}" alt="${p.name}" />
            <h3>${p.name}</h3>
            <p>$${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="buyNow(${p.id})" class="buyNow">Buy Now</button>
        </div>`;
    });
}

// ---------- Search ----------
function searchProducts(){
    const term = document.getElementById("search").value.toLowerCase();
    const list = document.getElementById("productList");
    list.innerHTML = "";

    const filtered = products.filter(p=>p.name.toLowerCase().includes(term));

    filtered.forEach(p=>{
        list.innerHTML+=`
        <div class="item">
            <img src="${p.img}" alt="${p.name}" />
            <h3>${p.name}</h3>
            <p>$${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="buyNow(${p.id})" class="buyNow">Buy Now</button>
        </div>`;
    });
}

// ---------- Cart ----------
function addToCart(id){
    const product = products.find(p=>p.id===id);
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

function updateCart(){
    const list = document.getElementById("cartItems");
    let total=0;
    list.innerHTML="";

    cart.forEach(item=>{
        list.innerHTML+=`<li>${item.name} - $${item.price}</li>`;
        total+=item.price;
    });

    document.getElementById("total").innerText=total.toFixed(2);
}

// ---------- Checkout ----------
function checkout(){
    if(cart.length===0){
        alert("Cart is empty!");
        return;
    }

    localStorage.setItem("checkoutCart", JSON.stringify(cart));
    window.location.href="checkout.html";
}

// ---------- Buy Now ----------
function buyNow(id){
    const product = products.find(p=>p.id===id);
    localStorage.setItem("checkoutCart", JSON.stringify([product]));
    window.location.href="checkout.html";
}

// ---------- Check login on page load ----------
window.onload = function() {
    if(localStorage.getItem("loggedIn") === "true") {
        showStore();
    }
};