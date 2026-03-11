let products=[];

fetch("php/load_products.php")
.then(res=>res.json())
.then(data=>{
products=data;
render(products);
});

function render(list){

const container=document.getElementById("products");

container.innerHTML="";

list.forEach(p=>{

const card=document.createElement("div");

card.className="product";

card.innerHTML=`

<img src="${p.image}" width="150">

<h3>${p.name}</h3>

<p>$${p.price}</p>

<a href="product.html?id=${p.id}">View</a>

<button onclick="addCart(${p.id})">Add Cart</button>

`;

container.appendChild(card);

});

}

function addCart(id){

let cart=JSON.parse(localStorage.getItem("cart"))||[];

cart.push(id);

localStorage.setItem("cart",JSON.stringify(cart));

alert("Added to cart");

}

document.getElementById("search").oninput=e=>{

const text=e.target.value.toLowerCase();

const filtered=products.filter(p=>

p.name.toLowerCase().includes(text)

);

render(filtered);

};

document.getElementById("filter").onchange=e=>{

const cat=e.target.value;

if(cat==="all"){

render(products);

}else{

render(products.filter(p=>p.category===cat));

}

};