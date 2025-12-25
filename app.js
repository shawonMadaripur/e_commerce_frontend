const handleRegistration = (event) => {
    event.preventDefault();
    const username = getValue('username');
    const firstName = getValue('first_name');
    const lastName = getValue('last_name');
    const email = getValue('email');
    const password = getValue('password');
    const confirmPassword = getValue('confirmPassword');

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }
    else{
        fetch("https://e-commerce-backend-n6mh.onrender.com/users/create/",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username: username, first_name: firstName, last_name: lastName, email: email, password: password})
        })
        .then(res => res.json())
        .then(data => {
            console.log(data);
            console.log("Registration successful!");
            alert("Registration successful! Please login.");
            window.location.href = "http://127.0.0.1:5500/index.html";
        })
        .catch(err => {
            console.log({'error': err});
            alert("Registration failed! Please try again.");
        });
    }

    

}


// login

const handleLogin = (event) => {
    event.preventDefault();
    const username = getValue('loginUsername');
    const password = getValue('loginPassword');

    if (username && password) {
        fetch("https://e-commerce-backend-n6mh.onrender.com/users/login/",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ username : username, password: password  })
        })
        .then(res => res.json())
        .then(data => {
            window.location.href = "http://127.0.0.1:5500/index.html";
        })
        .catch(err => {
            console.log({'error': err});
            alert("Invalid username or password");
        });
    }
    
}

const getValue = (id) => {
    return document.getElementById(id).value;
}