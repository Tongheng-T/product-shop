let cart=JSON.parse(localStorage.getItem("cart"))||[];

function addCart(id){

cart.push(id);

localStorage.setItem("cart",JSON.stringify(cart));

alert("Added to cart");

}