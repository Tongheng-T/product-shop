let products = [];

// Load products from JSON
fetch("../php/load_products.php")
  .then((res) => res.json())
  .then((data) => {
    products = data;
    render();
  });

function render() {
  const div = document.getElementById("list");
  div.innerHTML = "";
  products.forEach((p) => {
    const imgs = Array.isArray(p.image) ? p.image : [p.image];
    div.innerHTML += `
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;background:#f4f4f4;padding:10px;border-radius:5px;">
          <img src="../${imgs[0]}" style="width:60px;height:60px;object-fit:cover;border-radius:5px;">
          <div style="flex:1;">
            <strong>${p.name}</strong><br>
            $${p.price} [${p.category}]
          </div>
          <div>
            <button onclick="edit(${p.id})">Edit</button>
            <button onclick="del(${p.id})">Delete</button>
          </div>
        </div>
        `;
  });
}
// Delete product
async function del(id){

const p = products.find(x => x.id == id);

if(!confirm("Delete this product?")) return;

// delete images from server
const imgs = Array.isArray(p.image) ? p.image : [p.image];

for(let img of imgs){

await fetch("../php/delete_image.php",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({path:img})
});

}

// delete product data
products = products.filter(x => x.id != id);

save();

render();

}


let currentEditId = null;
let editImages = [];

function edit(id){

const p = products.find(x => x.id == id);

currentEditId = id;

document.getElementById("editName").value = p.name;
document.getElementById("editPrice").value = p.price;
document.getElementById("editBrand").value = p.brand || "";
document.getElementById("editWarranty").value = p.warranty || "";
document.getElementById("editDescription").value = p.description || "";
document.getElementById("editCategory").value = p.category;

editImages = [...p.image];

renderEditImages();

document.getElementById("editModal").style.display="flex";

}

function renderEditImages(){

const preview = document.getElementById("editPreview");

preview.innerHTML="";

editImages.forEach((img,i)=>{

const div = document.createElement("div");

div.innerHTML=`
<div style="position:relative;display:inline-block;margin:5px;">
<img src="../${img}" style="width:80px;height:80px;object-fit:cover;border-radius:6px;${i===0?'border:3px solid green':''}">
<button onclick="setMainImage(${i})" style="position:absolute;bottom:2px;left:2px;font-size:10px;">⭐</button>
<button onclick="removeEditImage(${i})" style="position:absolute;top:2px;right:2px;background:red;color:white;border:none;">x</button>
</div>
`;

preview.appendChild(div);

});

}
function setMainImage(index){

const img = editImages.splice(index,1)[0];

editImages.unshift(img);

renderEditImages();

}
async function removeEditImage(index){

const img = editImages[index];

// delete image from server
await fetch("../php/delete_image.php",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({path:img})
});

// remove from array
editImages.splice(index,1);

renderEditImages();

}

document.getElementById("editImage").onchange = async function(){

for(let file of this.files){

let formData = new FormData();
formData.append("image", file);

let res = await fetch("../php/upload.php",{
method:"POST",
body:formData
});

let img = await res.json();

editImages.push(img.path);

}

renderEditImages();

}
function saveEdit(){

const p = products.find(x=>x.id==currentEditId);

p.name = document.getElementById("editName").value;
p.price = parseFloat(document.getElementById("editPrice").value);
p.brand = document.getElementById("editBrand").value;
p.warranty = document.getElementById("editWarranty").value;
p.description = document.getElementById("editDescription").value;
p.category = document.getElementById("editCategory").value;

p.image = editImages;

save();

closeEdit();

}
function closeEdit(){
document.getElementById("editModal").style.display="none";
}
// Save products to JSON
function save() {
  fetch("../php/save_products.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(products),
  }).then(() => render());
}

// Handle add new product
document.getElementById("form").onsubmit = async e => {

e.preventDefault();


let images = [];

for (let file of filesArray){

const img = await uploadImage(file);

images.push(img.path);


}

products.push({

id: Date.now(),
name: document.getElementById("name").value,
price: parseFloat(document.getElementById("price").value),
brand: document.getElementById("brand").value,
warranty: document.getElementById("warranty").value,
description: document.getElementById("description").value,
category: document.getElementById("category").value,
image: images

});

save();

};



document.getElementById("image").onchange = function(e){

const files = e.target.files;
const preview = document.getElementById("preview");

preview.innerHTML="";

for(let file of files){

const reader = new FileReader();

reader.onload = function(evt){

preview.innerHTML += `<img src="${evt.target.result}" width="80">`;

};

reader.readAsDataURL(file);

}

};

// async function uploadImage(file) {
//   return new Promise((resolve, reject) => {
//     const xhr = new XMLHttpRequest();

//     xhr.open("POST", "../php/upload.php");

//     xhr.upload.onprogress = function (e) {
//       if (e.lengthComputable) {
//         let percent = Math.round((e.loaded / e.total) * 100);

//         document.getElementById("uploadProgressBox").style.display = "flex";
//         document.getElementById("progressFill").style.width = percent + "%";
//         document.getElementById("progressText").innerText = percent + "%";
//       }
//     };

//     xhr.onload = function () {
//       document.getElementById("uploadProgressBox").style.display = "none";

//       resolve(JSON.parse(xhr.responseText));
//     };

//     let formData = new FormData();
//     formData.append("image", file);

//     xhr.send(formData);
//   });
// }
// ///////////////////////

function uploadImage(file) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    const formData = new FormData();
    formData.append("image", file);

    const ui = document.getElementById("uploadUI");
    const bar = document.getElementById("progressFill");
    const text = document.getElementById("progressText");

    ui.style.display = "flex";

    xhr.upload.onprogress = function (e) {
      if (e.lengthComputable) {
        let percent = Math.round((e.loaded / e.total) * 100);

        bar.style.width = percent + "%";
        text.innerText = percent + "%";
      }
    };

    xhr.onload = function () {
      ui.style.display = "none";

      try {
        resolve(JSON.parse(xhr.responseText));
      } catch (err) {
        alert("Upload error");
      }
    };

    xhr.onerror = function () {
      alert("Upload failed");
    };

    xhr.open("POST", "../php/upload.php");
    xhr.send(formData);
  });
}

const imageInput = document.getElementById("image");
const preview = document.getElementById("preview");
const imgCount = document.getElementById("imgCount");
let filesArray = [];

imageInput.onchange = function(e){

filesArray = Array.from(e.target.files);

renderPreview();

};

function renderPreview(){

preview.innerHTML = "";

filesArray.forEach((file,index)=>{

const reader = new FileReader();

reader.onload = function(e){

const div = document.createElement("div");

if(index === 0) div.classList.add("main");

div.innerHTML = `
<img src="${e.target.result}">
<span class="remove-img">x</span>
`;

div.onclick = function(){

const img = filesArray.splice(index,1)[0];
filesArray.unshift(img);

renderPreview();

};

div.querySelector(".remove-img").onclick = function(ev){

ev.stopPropagation();

filesArray.splice(index,1);

renderPreview();

};

preview.appendChild(div);

};

reader.readAsDataURL(file);

});
imgCount.innerText = filesArray.length + " images";
}


