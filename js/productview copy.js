const params = new URLSearchParams(location.search);

const id = params.get("id");

fetch("php/load_products.php")
.then(res => res.json())
.then(products => {

const p = products.find(x => x.id == id);

document.getElementById("product").innerHTML = `

<div class="product-view">

<div class="gallery">

<img src="${p.image}" id="mainImage">

<div class="thumbs">

<img src="${p.image}" onclick="changeImg(this)">

</div>

</div>


<div class="info">

<h1>${p.name}</h1>

<div class="stars">⭐⭐⭐⭐☆</div>

<p class="price">$${p.price}</p>

<p>${p.description || "High quality product."}</p>

<div class="qty">

<button onclick="changeQty(-1)">-</button>

<input type="number" value="1" id="qty">

<button onclick="changeQty(1)">+</button>

</div>

<div class="buttons">

<button class="cart">Add to Cart</button>

<a href="https://t.me/Heng_Heng_Computer?text=សួស្តី ខ្ញុំចង់បញ្ជាទិញ ${p.name}" class="order">
Order Telegram
</a>

</div>

<table class="spec">

<tr>
<td>Brand</td>
<td>Heng Heng Computer</td>
</tr>

<tr>
<td>Warranty</td>
<td>1 Year</td>
</tr>

<tr>
<td>Category</td>
<td>${p.category}</td>
</tr>

</table>

</div>

</div>

`;

showRelated(products,p.category,p.id);

});

function changeImg(el){

document.getElementById("mainImage").src = el.src;

}

function changeQty(n){

let input = document.getElementById("qty");

let value = parseInt(input.value);

value += n;

if(value < 1) value = 1;

input.value = value;

}

function showRelated(products,cat,id){

const div = document.getElementById("related-products");

products
.filter(p => p.category === cat && p.id != id)
.slice(0,4)
.forEach(p =>{

div.innerHTML += `

<div class="product">

<img src="${p.image}">

<h4>${p.name}</h4>

<p>$${p.price}</p>

<a href="product.html?id=${p.id}">View</a>

</div>

`;

});

}