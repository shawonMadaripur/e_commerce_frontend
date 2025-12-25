

const displayCards = () => {
    const parent = document.getElementById('card_design');
    parent.innerHTML = "";

    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    cartItems.forEach(item => {
        fetch(`https://e-commerce-backend-n6mh.onrender.com/products/product/${item}/`)
        .then(res => res.json())
        .then(product => {
            const div = document.createElement('div');
            div.className = "card m-3";
            div.style.width = "18rem";

            div.innerHTML = `
                <img src="${product.image}" class="card-img-top" alt="image" style="height:276px; width:276px; object-fit:contain;">
                <div class="card-body">
                    <h5 class="card-title">${product.category}</h5>
                    <p class="card-text">${product.description.length > 40 ? product.description.slice(0, 70) + "..." : product.description}</p>
                    <h5 class="card-title">Price : ${product.price}</h5>
                    <a href="#" class="btn btn-primary">Buy</a>
                    <a href="#" class="btn btn-primary" onclick="deleteItem(${item})">Delete</a>
                </div>
            `
            parent.appendChild(div);
    }

        );
    });
}


// const deleteItem = (id) => {
//     let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
//     cartItems = cartItems.filter(item => item !== id);
//     localStorage.setItem('cartItems', JSON.stringify(cartItems));
//     displayCards();
// }

const deleteItem = (id) => {
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    cartItems = cartItems.filter(item => String(item) !== String(id));
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    displayCards();
}

displayCards();