const path = window.location.pathname;

// DASHBOARD (index.html) - RENDER KARTU BARU
if (path.includes("index.html") || path === "/" || path.endsWith("/")) {
    
    const container = document.getElementById('productContainer');
    
    // Ambil data
    let products = JSON.parse(localStorage.getItem('products'));

    // Dummy Data jika kosong (Data contoh dari gambar)
    if (!products || products.length === 0) {
        products = [
            {
                name: "Wireless Earbuds",
                category: "Electronics",
                price: "108",
                desc: "Compact wireless earbuds delivering crisp audio and seamless Bluetooth connectivity. With long-lasting battery life and noise-isolating design...",
                image: "https://via.placeholder.com/100?text=Earbuds" // Placeholder image
            },
            {
                name: "Yoga Mat",
                category: "Fitness",
                price: "30",
                desc: "A durable, non-slip yoga mat designed for stability and comfort. Its cushioned surface supports your joints during stretching...",
                image: "https://via.placeholder.com/100?text=YogaMat"
            },
            {
                name: "Leather Backpack",
                category: "Accessories",
                price: "64",
                desc: "A stylish genuine-leather backpack crafted for everyday use. Featuring multiple compartments for organized storage...",
                image: "https://via.placeholder.com/100?text=Backpack"
            }
        ];
        localStorage.setItem('products', JSON.stringify(products));
    }

    // RENDER HTML KARTU PRODUK (Sesuai Foto ke-2)
    container.innerHTML = products.map((product, index) => `
        <div class="product-card">
            <div class="card-header-blue">
                <img src="${product.image}" alt="${product.name}" class="card-thumb">
                <h3 class="card-title">${product.name}</h3>
            </div>

            <div class="card-body">
                <div class="info-row">
                    <span class="info-label">Category:</span> ${product.category}
                </div>
                <div class="info-row">
                    <span class="info-label">Price:</span> $ ${product.price}
                </div>
                <div class="info-row">
                    <span class="info-label">Desc:</span>
                    <span class="desc-text">${product.desc.substring(0, 120)}${product.desc.length > 120 ? '...' : ''}</span>
                </div>
            </div>

            <div class="card-footer">
                <button class="action-icon" onclick="editProduct(${index})">
                    <i class="fas fa-pencil-alt"></i>
                </button>
                <button class="action-icon" onclick="deleteProduct(${index})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// ADD PRODUCT (add-product.html)
if (path.includes("add-product.html")) {
    const form = document.getElementById('addProductForm');
    if(form){
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('pName').value;
            const category = document.getElementById('pCategory').value;
            const price = document.getElementById('pPrice').value;
            const desc = document.getElementById('pDesc').value;
            const photoInput = document.getElementById('pPhoto');

            const saveAndRedirect = (imgUrl) => {
                const newProduct = { name, category, price, desc, image: imgUrl };
                const products = JSON.parse(localStorage.getItem('products')) || [];
                products.push(newProduct);
                localStorage.setItem('products', JSON.stringify(products));
                window.location.href = 'index.html';
            };

            if (photoInput.files && photoInput.files[0]) {
                const reader = new FileReader();
                reader.onload = (e) => saveAndRedirect(e.target.result);
                reader.readAsDataURL(photoInput.files[0]);
            } else {
                // Gambar default jika tidak ada yang diupload
                saveAndRedirect("https://via.placeholder.com/100?text=No+Image");
            }
        });
    }
}

// UPDATE PRODUCT (update-product.html)
if (path.includes("update-product.html")) {
    const editIndex = localStorage.getItem('editIndex');
    const products = JSON.parse(localStorage.getItem('products')) || [];

    if (editIndex === null) {
        alert("No product selected.");
        window.location.href = 'index.html';
    }

    const productToEdit = products[editIndex];

    // Isi form dengan data lama
    document.getElementById('pName').value = productToEdit.name;
    document.getElementById('pCategory').value = productToEdit.category;
    document.getElementById('pPrice').value = productToEdit.price;
    document.getElementById('pDesc').value = productToEdit.desc;
    
    const imgPreview = document.getElementById('imgPreview');
    if(productToEdit.image && imgPreview) {
        imgPreview.src = productToEdit.image;
        imgPreview.style.display = 'block';
    }

    const form = document.getElementById('updateProductForm');
    if(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('pName').value;
            const category = document.getElementById('pCategory').value;
            const price = document.getElementById('pPrice').value;
            const desc = document.getElementById('pDesc').value;
            const photoInput = document.getElementById('pPhoto');

            const updateAndRedirect = (imgUrl) => {
                products[editIndex] = {
                    name: name,
                    category: category,
                    price: price,
                    desc: desc,
                    image: imgUrl 
                };

                localStorage.setItem('products', JSON.stringify(products));
                localStorage.removeItem('editIndex');
                window.location.href = 'index.html';
            };

            if (photoInput.files && photoInput.files[0]) {
                const reader = new FileReader();
                reader.onload = (e) => updateAndRedirect(e.target.result);
                reader.readAsDataURL(photoInput.files[0]);
            } else {
                updateAndRedirect(productToEdit.image); 
            }
        });
    }
}

// Fungsi Global
function editProduct(index) {
    localStorage.setItem('editIndex', index);
    window.location.href = 'update-product.html';
}

function deleteProduct(index) {
    if(confirm("Are you sure you want to delete this product?")) {
        let products = JSON.parse(localStorage.getItem('products'));
        products.splice(index, 1);
        localStorage.setItem('products', JSON.stringify(products));
        location.reload();
    }
}