let api1 = "https://fakestoreapi.com/products";

let card = document.querySelector(".card");

let search = document.querySelector(".search");

let cartCount = document.querySelector(".cartCount");

let total = document.querySelector(".total");

let allProducts = [];

let cart = [];


// Loading

card.innerHTML = `<h1>Loading...</h1>`;

fetch(api1)

.then((jsonData) => {
    return jsonData.json();
})

.then((jsData) => {

    allProducts = jsData;
    setTimeout(()=>{
        displayProducts(allProducts);
    },2000);
})

.catch((error) => {

    card.innerHTML = `<h1>Error Fetching Data</h1>`;

    console.log(error);

});



// Display Products

function displayProducts(products){

    card.innerHTML = "";

    products.forEach((c) => {

        let incard = document.createElement("div");

        incard.setAttribute("class","active");

        incard.innerHTML = `
        
        <h1>${c.title.slice(0,20)}...</h1>

        <img src="${c.image}"/>

        <p>${c.description.slice(0,50)}...</p>

        <h2>$${c.price}</h2>

        <button onclick="addToCart(${c.id})">
            Add To Cart
        </button>

        <button onclick="removeFromCart(${c.id})">
            Remove
        </button>
        
        `;

        card.append(incard);

    });

}



// Search Feature

search.addEventListener("input", () => {

    let searchValue = search.value.toLowerCase();

    let filteredProducts = allProducts.filter((product) => {

        return product.title.toLowerCase().includes(searchValue);

    });

    displayProducts(filteredProducts);

});



// Category Filter

function filterCategory(category){

    let filteredCategory = allProducts.filter((product) => {

        return product.category === category;

    });

    displayProducts(filteredCategory);

}



// Add To Cart

function addToCart(id){

    let product = allProducts.find((p) => {

        return p.id === id;

    });

    cart.push(product);

    updateCart();

}



// Remove From Cart

function removeFromCart(id){

    let index = cart.findIndex((p) => {

        return p.id === id;

    });

    if(index !== -1){

        cart.splice(index,1);

    }

    updateCart();

}



// Update Cart

function updateCart(){

    cartCount.innerHTML = `Cart : ${cart.length}`;

    let totalPrice = 0;

    cart.forEach((item) => {

        totalPrice += item.price;

    });

    total.innerHTML = `Total : $${totalPrice.toFixed(2)}`;

}