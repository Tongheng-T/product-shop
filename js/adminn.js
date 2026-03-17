let products = [];

fetch("../php/load_products.php")
  .then((r) => r.json())
  .then((data) => {
    products = data;

    render();
  });

function render(){

const div = document.getElementById("list");

div.innerHTML = "";

products.forEach(p => {

div.innerHTML += `

<div class="product-card">

<div class="product-left">
<img src="${p.image}">
</div>

<div class="product-middle">
<h3>${p.name}</h3>
<p class="price">$${p.price}</p>
<span class="category">${p.category}</span>
</div>

<div class="product-right">
<button class="edit-btn" onclick="edit(${p.id})">Edit</button>
<button class="delete-btn" onclick="del(${p.id})">Delete</button>
</div>

</div>

`;

});

}

function del(id) {
  products = products.filter((p) => p.id != id);

  save();
}

function save() {
  fetch("../php/save_products.php", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(products),
  });

  render();
}

document.getElementById("form").onsubmit = async (e) => {
  e.preventDefault();

  const file = document.getElementById("image").files[0];

  let form = new FormData();

  form.append("image", file);

  let res = await fetch("../php/upload.php", {
    method: "POST",

    body: form,
  });

  let img = await res.json();

  products.push({
    id: Date.now(),

    name: document.getElementById("name").value,

    price: document.getElementById("price").value,

    category: document.getElementById("category").value,

    image: img.path,
  });

  save();
};

document.getElementById("image").onchange = (e) => {
  const file = e.target.files[0];

  const reader = new FileReader();

  reader.onload = function (evt) {
    document.getElementById("preview").src = evt.target.result;
  };

  reader.readAsDataURL(file);
};
async function edit(id) {
  const p = products.find((x) => x.id == id);

  // Create temporary inline form
  const newName = prompt("Enter new name:", p.name);
  if (newName !== null) p.name = newName;

  const newPrice = prompt("Enter new price:", p.price);
  if (newPrice !== null) p.price = parseFloat(newPrice);

  const newCategory = prompt(
    "Enter category (camera/computer/accessories):",
    p.category,
  );
  if (newCategory !== null) p.category = newCategory;

  // Ask if want to change image
  if (confirm("Do you want to change image?")) {
    const inputFile = document.createElement("input");
    inputFile.type = "file";
    inputFile.accept = "image/*";

    inputFile.onchange = async (e) => {
      const file = e.target.files[0];
      let formData = new FormData();
      formData.append("image", file);

      let res = await fetch("../php/upload.php", {
        method: "POST",
        body: formData,
      });
      let img = await res.json();
      p.image = img.path; // update image path

      save();
    };

    inputFile.click(); // open file selector
  } else {
    save();
  }
}
