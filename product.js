const container = document.getElementById("productDetails")

const params = new URLSearchParams(window.location.search)
const id = params.get("id")

async function getProduct(){

const res = await fetch(`https://fakestoreapi.com/products/${id}`)
const product = await res.json()

displayProduct(product)

}

getProduct()

function displayProduct(product){

container.innerHTML = `
<div class="details-container">

<img src="${product.image}" class="details-img">
<div class="details-info">
<h2>${product.title}</h2>
<p class="price">$${product.price}</p>
<p class="category">Category: ${product.category}</p>
<p class="desc">${product.description}</p>

</div>

</div>
`



}