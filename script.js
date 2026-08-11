let products = JSON.parse(localStorage.getItem("cartProducts")) || [
    {
        id: "1",
        name: "Apple Watch Series 9",
        price: 430,
        image: "https://assets.myntassets.com/w_412,q_50,,dpr_3,fl_progressive,f_webp/assets/images/25547790/2023/10/26/82b66a06-601b-4c9c-a0af-d97d58a086b71698324291870AppleWatchSeries9GPSCellular41mmSilverCaseStormBlueSportBand1.jpg",
        category: "Watch"
    },
    {
        id: "2",
        name: "samsung galaxy z folder 8",
        price: 3000,
        image: "https://images.samsung.com/in/smartphones/galaxy-z-fold8/images/galaxy-z-fold8-features-summary-camera-mo.jpg?imbypass=true",
        category: "Mobile"
    },
    {
        id: "3",
        name: "Samsung Galaxy S24 Ultra",
        price: 1299,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSckMqRPe5BEhv7x4bwKHQpqBKNg5Z9Q4qj_Lb2o-tcKv31vRUJP1fLhzM&s=10",
        category: "Mobile"
    },
    {
        id: "4",
        name: "Gaming Laptop RTX 4060",
        price: 1650,
        image: "https://sclgaming.in/wp-content/uploads/2024/09/Msi-Katana-15-B13VFK-Gaming-Laptop-I9-13900H-Rtx-4060-8Gb-1-1.webp",
        category: "Laptop"
    },
    {
        id: "5",
        name: "Air Jordan White Shoes",
        price: 180,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfv53rGo8w1If4RgCI1GCA8aE_fkEQCdWqMKHjNZ875ZeLaizjVa7CKHI&s=10",
        category: "Shoes"
    },
    {
        id: "6",
        name: "iPhone 17 Pro Max",
        price: 1499,
        image: "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/1.webp",
        category: "Mobile"
    }
];

let editId = null;

const productContainer =
    document.getElementById("productContainer");

const productCount =
    document.getElementById("productCount");

const searchInput =
    document.getElementById("searchInput");

const sortSelect =
    document.getElementById("sortSelect");

const categoryFilter =
    document.getElementById("categoryFilter");

const addProductBtn =
    document.getElementById("addProductBtn");

const productName =
    document.getElementById("productName");

const productPrice =
    document.getElementById("productPrice");

const productImage =
    document.getElementById("productImage");

const productCategory =
    document.getElementById("productCategory");

const toast =
    document.getElementById("toast");


function saveProducts() {

    localStorage.setItem(
        "cartProducts",
        JSON.stringify(products)
    );

}


function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 1800);

}


function updateCategories() {

    const current =
        categoryFilter.value;

    const categories =
        [...new Set(
            products.map(function(product) {
                return product.category;
            })
        )];


    categoryFilter.innerHTML =
        '<option value="all">All Categories</option>';


    categories.forEach(function(category) {

        const option =
            document.createElement("option");

        option.value = category;

        option.textContent = category;

        categoryFilter.appendChild(option);

    });


    if (categories.includes(current)) {

        categoryFilter.value = current;

    } else {

        categoryFilter.value = "all";

    }

}


function renderProducts() {

    let result = [...products];


    const search =
        searchInput.value.trim().toLowerCase();

    const category =
        categoryFilter.value;

    const sort =
        sortSelect.value;


    if (search) {

        result =
            result.filter(function(product) {

                return product.name
                    .toLowerCase()
                    .includes(search);

            });

    }


    if (category !== "all") {

        result =
            result.filter(function(product) {

                return product.category === category;

            });

    }


    if (sort === "low") {

        result.sort(function(a, b) {

            return a.price - b.price;

        });

    }


    if (sort === "high") {

        result.sort(function(a, b) {

            return b.price - a.price;

        });

    }


    productCount.textContent =
        result.length + " Items";


    if (!result.length) {

        productContainer.innerHTML =
            '<div class="empty">No products found</div>';

        return;

    }


    productContainer.innerHTML =
        result.map(function(product) {

            return `

                <div class="product-card">

                    <div class="product-image-box">

                        <span class="category-badge">
                            ${product.category}
                        </span>

                        <img
                            class="product-image"
                            src="${product.image}"
                            alt="${product.name}"
                            onerror="this.src='https://via.placeholder.com/400x400?text=Product'"
                        >

                    </div>


                    <div class="product-info">

                        <div class="product-title">
                            ${product.name}
                        </div>

                        <div class="product-price">
                            $${Number(product.price).toFixed(2)}
                        </div>


                        <div class="actions">

                            <button
                                class="action-btn edit-btn"
                                onclick="editProduct('${product.id}')"
                            >
                                ✎
                            </button>


                            <button
                                class="action-btn delete-btn"
                                onclick="deleteProduct('${product.id}')"
                            >
                                ▮
                            </button>

                        </div>

                    </div>

                </div>

            `;

        }).join("");

}


function clearForm() {

    productName.value = "";

    productPrice.value = "";

    productImage.value = "";

    productCategory.value = "";

    editId = null;

    addProductBtn.textContent =
        "Add Product";

}


function addProduct() {

    const name =
        productName.value.trim();

    const price =
        Number(productPrice.value);

    const image =
        productImage.value.trim();

    const category =
        productCategory.value;


    if (!name) {

        showToast(
            "Please enter product name"
        );

        return;

    }


    if (!price || price < 0) {

        showToast(
            "Please enter valid price"
        );

        return;

    }


    if (!category) {

        showToast(
            "Please select category"
        );

        return;

    }


    if (editId) {

        const index =
            products.findIndex(function(product) {

                return product.id === editId;

            });


        if (index !== -1) {

            products[index].name =
                name;

            products[index].price =
                price;

            products[index].image =
                image ||
                products[index].image;

            products[index].category =
                category;

        }


        saveProducts();

        clearForm();

        updateCategories();

        renderProducts();

        showToast(
            "Product updated"
        );

        return;

    }


    products.push({

        id:
            Date.now().toString(),

        name:
            name,

        price:
            price,

        image:
            image ||
            "https://via.placeholder.com/400x400?text=Product",

        category:
            category

    });


    saveProducts();

    clearForm();

    updateCategories();

    renderProducts();

    showToast(
        "Product added"
    );

}


function editProduct(id) {

    const product =
        products.find(function(item) {

            return item.id === id;

        });


    if (!product) {

        return;

    }


    productName.value =
        product.name;

    productPrice.value =
        product.price;

    productImage.value =
        product.image;

    productCategory.value =
        product.category;


    editId = id;

    addProductBtn.textContent =
        "Update Product";


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


function deleteProduct(id) {

    if (
        !confirm(
            "Are you sure you want to delete this product?"
        )
    ) {

        return;

    }


    products =
        products.filter(function(product) {

            return product.id !== id;

        });


    saveProducts();


    if (editId === id) {

        clearForm();

    }


    updateCategories();

    renderProducts();

    showToast(
        "Product deleted"
    );

}


addProductBtn.addEventListener(
    "click",
    addProduct
);


searchInput.addEventListener(
    "input",
    renderProducts
);


sortSelect.addEventListener(
    "change",
    renderProducts
);


categoryFilter.addEventListener(
    "change",
    renderProducts
);


[
    productName,
    productPrice,
    productImage,
    productCategory
].forEach(function(input) {

    input.addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                addProduct();

            }

        }
    );

});


updateCategories();

renderProducts();