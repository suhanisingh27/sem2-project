const products = [

{
name:"Wireless Headphones",
category:"Electronics",
price:2999,
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
},

{
name:"Smart Watch",
category:"Electronics",
price:4999,
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"
},

{
name:"Bluetooth Speaker",
category:"Electronics",
price:1999,
image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1"
},

{
name:"Laptop Backpack",
category:"Accessories",
price:1499,
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
},

{
name:"Sunglasses",
category:"Accessories",
price:999,
image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083"
},

{
name:"Lip Balm",
    category:"Skin Care",
    price:249,
    image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa"
},

{
name:"Men's Casual Shirt",
category:"Fashion Wear",
price:1299,
image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
},

{
name:"Women's Jacket",
category:"Fashion Wear",
price:2499,
image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
},

{
name:"Face Wash",
category:"Skin Care",
price:399,
image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be"
},

{
name:"Moisturizer",
category:"Skin Care",
price:599,
image:"https://images.unsplash.com/photo-1556228578-8c89e6adf883"
}

];

let cartCount = 0;

const productContainer =
document.getElementById("products");

function displayProducts(productList){

    productContainer.innerHTML = "";

    productList.forEach(product => {

        productContainer.innerHTML += `
        <div class="product">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-details">

                <p class="category">${product.category}</p>

                <h3>${product.name}</h3>

                <p class="price">₹${product.price}</p>

                <button onclick="addToCart()">
                    Add to Cart
                </button>

            </div>

        </div>
        `;
    });
}

function addToCart(){

    cartCount++;

    document.getElementById("cartCount")
    .textContent = cartCount;

    alert("Product added to cart!");
}

displayProducts(products);

document
.getElementById("search")
.addEventListener("keyup", function(){

    const value =
    this.value.toLowerCase();

    const filtered =
    products.filter(product =>

        product.name
        .toLowerCase()
        .includes(value)

        ||

        product.category
        .toLowerCase()
        .includes(value)
    );

    displayProducts(filtered);
});

document
.getElementById("feedbackForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you for your feedback!");

    this.reset();
});