let products=[];

// Load products from JSON
fetch("../php/load_products.php")
.then(res => res.json())
.then(data=>{
    products=data;
    render();
});

function render(){
    const div = document.getElementById("list");
    div.innerHTML = "";
    products.forEach(p => {
        div.innerHTML += `
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;background:#f4f4f4;padding:10px;border-radius:5px;">
          <img src="../${p.image}" style="width:60px;height:60px;object-fit:cover;border-radius:5px;">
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
function del(id){
    products = products.filter(p => p.id != id);
    save();
}

// Edit product
async function edit(id){
    const p = products.find(x=>x.id==id);

    // Create temporary inline form
    const newName = prompt("Enter new name:", p.name);
    if(newName !== null) p.name = newName;

    const newPrice = prompt("Enter new price:", p.price);
    if(newPrice !== null) p.price = parseFloat(newPrice);

    const newCategory = prompt("Enter category (camera/computer/accessories):", p.category);
    if(newCategory !== null) p.category = newCategory;

    // Ask if want to change image
    if(confirm("Do you want to change image?")){
        const inputFile = document.createElement("input");
        inputFile.type = "file";
        inputFile.accept = "image/*";

        inputFile.onchange = async e => {
            const file = e.target.files[0];
            let formData = new FormData();
            formData.append("image", file);

            let res = await fetch("../php/upload.php", {method:"POST", body:formData});
            let img = await res.json();
            p.image = img.path; // update image path

            save();
        };

        inputFile.click(); // open file selector
    } else {
        save();
    }
}

// Save products to JSON
function save(){
    fetch("../php/save_products.php",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(products)
    }).then(()=>render());
}

// Handle add new product
document.getElementById("form").onsubmit = async e => {
    e.preventDefault();
    const file = document.getElementById("image").files[0];
    let formData = new FormData();
    formData.append("image", file);

    let res = await fetch("../php/upload.php", {method:"POST", body:formData});
    let img = await res.json(); // { path: "images/xxx.jpg" }

    products.push({
        id: Date.now(),
        name: document.getElementById("name").value,
        price: parseFloat(document.getElementById("price").value),
        category: document.getElementById("category").value,
        image: img.path
    });

    save();
};

// Preview image
document.getElementById("image").onchange = e => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = evt => {
        document.getElementById("preview").src = evt.target.result;
    };
    reader.readAsDataURL(file);
};