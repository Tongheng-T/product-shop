fetch("php/load_products.php")
.then(res => res.json())
.then(products => {

const cameras = document.querySelector("#camera .products");
const computers = document.querySelector("#computer .products");
const accessories = document.querySelector("#accessories .products");

products.forEach(p => {
const imgs = Array.isArray(p.image) ? p.image : [p.image];
const html = `

<div class="product">

<img src="${imgs[0]}">

<h3>${p.name}</h3>

<p>$${p.price}</p>


<div class="buttons">
  <a href="product.html?id=${p.id}" class="view">View</a>
  <a href="https://t.me/Heng_Heng_Computer?text=សួស្តី ខ្ញុំចង់បញ្ជាទិញ ${p.name}" class="order">Order</a>
</div>

</div>

`;

if(p.category === "camera"){

cameras.innerHTML += html;

}

if(p.category === "computer"){

computers.innerHTML += html;

}

if(p.category === "accessories"){

accessories.innerHTML += html;

}

});

});

const params = new URLSearchParams(location.search);

const id = params.get("id");

fetch("php/load_products.php")
.then(res => res.json())
.then(products => {

const p = products.find(x => x.id == id);

document.getElementById("product").innerHTML = `

<div class="product-view">

<div class="image-box">
<img src="${p.image}">
</div>

<div class="info-box">

<h1>${p.name}</h1>

<p class="price">$${p.price}</p>

<p class="desc">
${p.description || "High quality product suitable for home and office use."}
</p>

<div class="buttons">

<button class="cart">Add to Cart</button>

<a href="https://t.me/Heng_Heng_Computer?text=សួស្តី ខ្ញុំចង់បញ្ជាទិញ ${p.name}" class="order">
Order Telegram
</a>

</div>

<a href="index.html" class="back">← Back to Shop</a>

</div>

</div>

`;

});