async function signupUser() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirm").value;

    if (password !== confirm) {

        alert("Passwords do not match");
        return;

    }

    const response = await fetch("http://localhost:3000/api/auth/signup", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            email,
            password
        })

    });

    const data = await response.json();

    if (response.ok) {

        alert("Signup Successful");

        window.location.href = "../login/login.html";

    } else {

        alert(data.message);

    }

}