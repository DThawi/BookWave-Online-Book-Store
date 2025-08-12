window.onload = function() {
    document.getElementById('filter-toggle1').addEventListener('click', function() {
        const checkboxes1 = document.getElementById('checkboxes1');
        if (checkboxes1.classList.contains('hidden')) {
            checkboxes1.classList.remove('hidden');
            this.textContent = '-';
        } else {
            checkboxes1.classList.add('hidden');
            this.textContent = '+';
        }
    });

    document.getElementById('filter-toggle2').addEventListener('click', function() {
        const checkboxes2 = document.getElementById('checkboxes2');
        if (checkboxes2.classList.contains('hidden')) {
            checkboxes2.classList.remove('hidden');
            this.textContent = '-';
        } else {
            checkboxes2.classList.add('hidden');
            this.textContent = '+';
        }
    });

    document.getElementById('filter-toggle3').addEventListener('click', function() {
        const checkboxes3 = document.getElementById('checkboxes3');
        if (checkboxes3.classList.contains('hidden')) {
            checkboxes3.classList.remove('hidden');
            this.textContent = '-';
        } else {
            checkboxes3.classList.add('hidden');
            this.textContent = '+';
        }
    });
    
    document.getElementById('filter-toggle4').addEventListener('click', function() {
        const checkboxes4 = document.getElementById('checkboxes4');
        if (checkboxes4.classList.contains('hidden')) {
            checkboxes4.classList.remove('hidden');
            this.textContent = '-';
        } else {
            checkboxes4.classList.add('hidden');
            this.textContent = '+';
        }
    });

    document.getElementById('filter-toggle5').addEventListener('click', function() {
        const checkboxes5 = document.getElementById('checkboxes5');
        if (checkboxes5.classList.contains('hidden')) {
            checkboxes5.classList.remove('hidden');
            this.textContent = '-';
        } else {
            checkboxes5.classList.add('hidden');
            this.textContent = '+';
        }
    });
};

function filterBooks() {
    // Get filter values
    const minPrice = parseFloat(document.getElementById("price-min").value) || 0;
    const maxPrice = parseFloat(document.getElementById("price-max").value) || Infinity;

    // Get selected filters for each category
    const bookTypeFilters = Array.from(document.querySelectorAll('#checkboxes1 input:checked')).map(cb => cb.id);
    const languageFilters = Array.from(document.querySelectorAll('#checkboxes2 input:checked')).map(cb => cb.id);
    const ageFilters = Array.from(document.querySelectorAll('#checkboxes3 input:checked')).map(cb => cb.id);
    const availabilityFilters = Array.from(document.querySelectorAll('#checkboxes4 input:checked')).map(cb => cb.id);
    const categoryFilters = Array.from(document.querySelectorAll('#checkboxes5 input:checked')).map(cb => cb.id);

    // Get all products
    const products = document.querySelectorAll('.product-card');

    // Filter products
    products.forEach(product => {
        const productPrice = parseFloat(product.getAttribute('data-price'));
        const productType = product.getAttribute('data-type');
        const productLanguage = product.getAttribute('data-language');
        const productAge = product.getAttribute('data-age');
        const productAvailability = product.getAttribute('data-availability');
        const productCategory = product.getAttribute('data-category');

        const matchPrice = productPrice >= minPrice && productPrice <= maxPrice;
        const matchType = bookTypeFilters.length === 0 || bookTypeFilters.includes(productType);
        const matchLanguage = languageFilters.length === 0 || languageFilters.includes(productLanguage);
        const matchAge = ageFilters.length === 0 || ageFilters.includes(productAge);
        const matchAvailability = availabilityFilters.length === 0 || availabilityFilters.includes(productAvailability);
        const matchCategory = categoryFilters.length === 0 || categoryFilters.includes(productCategory);

        // Show or hide product based on filters
        if (matchPrice && matchType && matchLanguage && matchAge && matchAvailability && matchCategory) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}



function changeItemsPerPage() {
    const itemsPerPage = parseInt(document.getElementById('items-per-page').value);
    const products = document.querySelectorAll('.product-card');
    const totalProducts = products.length;

    products.forEach((product, index) => {
        if (index < itemsPerPage) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });

    const paginationInfo = document.querySelector('.pagination-info p');
    paginationInfo.textContent = `Showing 1 - ${Math.min(itemsPerPage, totalProducts)} of ${totalProducts} results`;
}


function sortBooks() {
    const sortOption = document.getElementById('sort-products').value;
    const productContainer = document.getElementById('product-grid');
    const products = Array.from(productContainer.querySelectorAll('.product-card'));

    let sortedProducts;

    if (sortOption === 'alphabetically-asc') {
        sortedProducts = products.sort((a, b) => a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent));
    } else if (sortOption === 'alphabetically-desc') {
        sortedProducts = products.sort((a, b) => b.querySelector('h3').textContent.localeCompare(a.querySelector('h3').textContent));
    } else if (sortOption === 'price-asc') {
        sortedProducts = products.sort((a, b) => parseFloat(a.getAttribute('data-price')) - parseFloat(b.getAttribute('data-price')));
    } else if (sortOption === 'price-desc') {
        sortedProducts = products.sort((a, b) => parseFloat(b.getAttribute('data-price')) - parseFloat(a.getAttribute('data-price')));
    }

    productContainer.innerHTML = '';
    sortedProducts.forEach(product => productContainer.appendChild(product));
}

let cartCount = 0; 

function addToCart() {
    cartCount++; 
    updateCartCount(); 
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    cartCountElement.textContent = cartCount; 
}


// Replace with your actual "Add to Cart" button handler
document.getElementById('add-to-cart-button').onclick = addToCart;

let wishlistCount = 0;

function toggleWishlist(button) {
    const heartIcon = button.querySelector('i');

    if (heartIcon.classList.contains('bxs-heart')) {
        heartIcon.classList.remove('bxs-heart');
        heartIcon.classList.add('bx-heart');
        wishlistCount--; 
    } else {
        heartIcon.classList.remove('bx-heart');
        heartIcon.classList.add('bxs-heart');
        wishlistCount++; 
    }

    // Update the wishlist count display in the top bar
    document.getElementById('wishlist-count').innerText = wishlistCount;
}

// Pagination


const productsContainer = document.getElementById('product-grid');
const products = document.querySelectorAll('.product-card');
const prevButton = document.getElementById('prev-page');
const nextButton = document.getElementById('next-page');
const pageInfo = document.getElementById('page-info');

const productsPerPage = 6;
let currentPage = 1;
const totalPages = Math.ceil(products.length / productsPerPage);

// Function to show products for the current page
function showProducts() {
    // Hide all products
    products.forEach((product, index) => {
        product.style.display = 'none';
    });

    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;

   
    for (let i = startIndex; i < endIndex && i < products.length; i++) {
        products[i].style.display = 'block';
    }

    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

   
    prevButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;
}


prevButton.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        showProducts();
    }
});

nextButton.addEventListener('click', () => {
    if (currentPage < totalPages) {
        currentPage++;
        showProducts();
    }
});


showProducts();



// Get the modal element
var modal = document.getElementById("popup-form");

// Get the button that opens the modal
var btn = document.getElementById("open-form");


var span = document.getElementsByClassName("close-btn")[0];


btn.onclick = function() {
    modal.style.display = "block";
}


span.onclick = function() {
    modal.style.display = "none";
}


window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
