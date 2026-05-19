var swiper = new Swiper(".mySwiper", {
    loop: true,
    navigation: {
        nextEl: "#next",
        prevEl: "#prev",
    },
});

// ELEMENTS
const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');

const cardList = document.querySelector('.card-list');
const cartList = document.querySelector('.cart-list');

const cartTotal=document.querySelector('.cart-total');
const cartValue=document.querySelector('.cart-value');

const hamburger=document.querySelector('.hamburger');
const mobileMenu=document.querySelector('.mobile-menu');
// OPEN CART
cartIcon.addEventListener('click', () => {
    cartTab.classList.add('cart-tab-active');
});

// CLOSE CART
closeBtn.addEventListener('click', () => {
    cartTab.classList.remove('cart-tab-active');
});
hamburger.addEventListener('click',()=>{
    mobileMenu.classList.toggle('mobile-menu-active');
});

// PRODUCTS ARRAY
let productList = [];
let cartProduct = [];
const updateTotals=()=>{
    let totalPrice=0;
    let totalQuantity=0;
    document.querySelectorAll('.item').forEach(item=>{
const quantity=parseInt(item.querySelector('.quantity-value').textContent);
        const price = parseFloat(item.querySelector('.item-total').textContent.replace('Rs.', ''));
        totalPrice += price;
totalQuantity+= quantity;
    });
     cartTotal.textContent = ` Rs.${totalPrice}`;
cartValue.textContent=totalQuantity;
}

// SHOW PRODUCTS
const showProducts = () => {

    cardList.innerHTML = "";

    productList.forEach(product => {

        const orderCard = document.createElement('div');

        orderCard.classList.add('order-card');

        orderCard.innerHTML = `
            <div class="card-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <h4>${product.name}</h4>

           <h4 class="price">Rs.${product.price}</h4>

            <button class="btn card-btn">
                Add to cart
            </button>
        `;

        // APPEND PRODUCT CARD
        cardList.appendChild(orderCard);

        // BUTTON
        const cardBtn = orderCard.querySelector('.card-btn');

        // ADD TO CART EVENT
        cardBtn.addEventListener('click', () => {
            addToCart(product);
        });

    });

};

// ADD TO CART
const addToCart = (product) => {
    const existingProducts = cartProduct.find(item => item.id === product.id);
    if (existingProducts) {
        alert('Item already in your cart!');
        return;
    }
    cartProduct.push(product);

    let quantity = 1;
    let price = product.price;
    const cardItem = document.createElement('div');

    cardItem.classList.add('item');

    cardItem.innerHTML = `
        <div class="item-image">
            <img src="${product.image}" tem-totalalt="${product.name}">
        </div>

        <div class="item-details">
            <h4>${product.name}</h4>
            <h4 class="item-total">Rs.${price}</h4>
        </div>

        <div class="quantity">

            <button class="quantity-btn minus">
                <i class="fa-solid fa-minus"></i>
            </button>

            <h4 class="quantity-value">${quantity}</h4>

            <button class="quantity-btn plus">
                <i class="fa-solid fa-plus"></i>
            </button>

        </div>
    `;

    // APPEND TO CART
    cartList.appendChild(cardItem);
updateTotals();
    const plusBtn = cardItem.querySelector('.plus');
    const quantityValue = cardItem.querySelector('.quantity-value');
    const itemTotal = cardItem.querySelector('.item-total');
    const minusBtn = cardItem.querySelector('.minus');
    plusBtn.addEventListener('click', (e) => {
        e.preventDefault();
        quantity++;
        quantityValue.textContent = quantity;
        itemTotal.textContent = `Rs.${price * quantity}`;
        updateTotals(); // ✅ add this
    });
    minusBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (quantity > 1) {
            quantity--;
            quantityValue.textContent = quantity;
            itemTotal.textContent = `Rs.${price * quantity}`;
            updateTotals(); // ✅ add this

        }else{
            cardItem.classList.add('slide-out');
            setTimeout(()=>{
                 cardItem.remove();
            cartProduct=cartProduct.filter(item=> item.id !== product.id);
            updateTotals(); // ✅ add this
            },300);
            
        
        }

    })




};

// FETCH PRODUCTS
const initApp = () => {

    fetch('products.json')

        .then(response => response.json())

        .then(data => {

            productList = data;

            showProducts();

        })

        .catch(error => {

            console.log("Error:", error);

        });

};

// START APP
initApp();

console.log("JS WORKING PERFECT");