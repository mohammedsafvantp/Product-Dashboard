const productsContainer = document.getElementById("products")
const searchInput = document.getElementById("search")
const sortSelect = document.getElementById("sort")

let products = []

async function fetchProducts(){
const response = await fetch("https://fakestoreapi.com/products")
products = await response.json()
displayProducts(products)
}

fetchProducts()

function displayProducts(items){
productsContainer.innerHTML = ""
items.forEach(product => {
const card = document.createElement("div")
card.classList.add("card")

card.innerHTML = `
<img src="${product.image}">
<h3>${product.title}</h3>
<p class="price">$${product.price}</p>

`

card.addEventListener("click", ()=>{
window.location.href = `product.html?id=${product.id}`
})

productsContainer.appendChild(card)
})
}

searchInput.addEventListener("input", () => {
const value = searchInput.value.toLowerCase()
const filtered = products.filter(product =>
product.title.toLowerCase().includes(value)
)

displayProducts(filtered)

})

sortSelect.addEventListener("change", () => {
let sorted = [...products]
if(sortSelect.value === "low"){
sorted.sort((a,b)=>a.price-b.price)
}
if(sortSelect.value === "high"){
sorted.sort((a,b)=>b.price-a.price)
}
displayProducts(sorted)
})
