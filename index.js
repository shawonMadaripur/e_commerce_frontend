

const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
const cartNumber = new Set(cartItems);




const handleLogout = (event) => {
    event.preventDefault();

    fetch("https://e-commerce-backend-n6mh.onrender.com/users/logout/",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);
        window.location.href = "http://127.0.0.1:5500/login.html";
    })
    .catch(err => {
        console.log({'error': err});
        alert("Logout failed! Please try again.");
    });
}



const handleCard = (event) => {

    fetch("https://e-commerce-backend-n6mh.onrender.com/products/product/")
    .then(res => res.json())
    .then(data => {
        displayCards(data);
        document.getElementById('cartNumber').innerText = cartNumber.size;
    })
    .catch(err => {
        console.log({'error': err});
    });
}

const handleSearch = (event) => {
    event.preventDefault();
    const query = document.getElementById('searchInput').value.toLowerCase();
    // window.location.reload();
    fetch(`https://e-commerce-backend-n6mh.onrender.com/products/product/?category=${query}`)
    .then(res => res.json())
    .then(data => {
        displayCards(data); 
    })
    .catch(err => {
        console.log({'error': err});
    });
}



const displayCards = (products) => {
    const parent = document.getElementById('card_design');
    parent.innerHTML = "";

    products.forEach(product => {
        // console.log(product);
        const div = document.createElement('div');
        div.className = "card m-3";
        div.style.width = "18rem";

        div.innerHTML = `
            <img src="${product.image}" class="card-img-top" alt="image" style="height:276px; width:276px; object-fit:contain;">
            <div class="card-body">
                <h5 class="card-title">${product.category}</h5>
                <p class="card-text">${product.description.length > 40 ? product.description.slice(0, 70) + "..." : product.description}</p>
                <h5 class="card-title">Price : ${product.price}</h5>
                <a href="#" class="btn btn-primary" onclick="displayCartNumber('${product.id}', event)">Add To Cart</a>
                <a href="#" class="btn btn-primary" onclick="displayDetails('${product.id}', event)">Details</a>
            </div>
        `
        parent.appendChild(div);
    });
}


const displayDetails = (id, event) => {
    event.preventDefault();
    fetch(`https://e-commerce-backend-n6mh.onrender.com/products/product/${id}/`)
    .then(res => res.json())
    .then(data => {
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <img src="${data.image}" alt="Product Image" style="width:100%;object-fit:contain;">
            <h5>Category: ${data.category}</h5>
            <p>Description: ${data.description}</p>
            <h5>Price: ${data.price}</h5>
            <a href="#" class="btn btn-primary" onclick="displayCartNumber('${id}', event)">Add To Cart</a>
        `;
        const detailsModal = new bootstrap.Modal(document.getElementById('detailsModal'));
        detailsModal.show();
    })
    .catch(err => {
        console.log({'error': err});
    });
}


const displayCartNumber = (id, event) => {
    console.log(id);
    event.preventDefault();
    cartNumber.add(id);
    localStorage.setItem('cartItems', JSON.stringify(Array.from(cartNumber)));
    document.getElementById('cartNumber').innerText = cartNumber.size;
}

// display cart items on clicking cart icon
const displayCartItem = () => {
    const array = JSON.parse(localStorage.getItem('cartItems')) || [];
    array.forEach(item => {
        console.log(item);
    }
)}

handleCard();
