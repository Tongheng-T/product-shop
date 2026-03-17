const params = new URLSearchParams(location.search);

const id = params.get("id");

fetch("php/load_products.php")
.then(res => res.json())
.then(products => {

const p = products.find(x => x.id == id);

// បម្លែង image ទៅជា array
const imgs = Array.isArray(p.image) ? p.image : [p.image];

let thumbs = "";

imgs.forEach(img=>{
thumbs += `<img src="${img}" onclick="changeImg(this)">`;
});

document.getElementById("product").innerHTML = `

<div class="product-view">

<div class="gallery">

<img src="${imgs[0]}" id="mainImage">

<div class="thumbs">
${thumbs}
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
<td>${p.brand}</td>
</tr>

<tr>
<td>Warranty</td>
<td>${p.warranty} Year</td>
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

const main = document.getElementById("mainImage");

if(main){
main.src = el.src;
}

}