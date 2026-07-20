const userId = localStorage.getItem("userId");

async function loadCart() {

    if (!userId) {
        alert("Please Login First");
        return;
    }

    try {

        const response = await fetch(`http://localhost:3000/api/cart/${userId}`);

        const products = await response.json();

        const cartItems = document.getElementById("cartItems");

        const totalPrice = document.getElementById("totalPrice");

        cartItems.innerHTML = "";

        let total = 0;

        if (products.length === 0) {

            cartItems.innerHTML = "<p>No products added yet.</p>";
            totalPrice.innerHTML = "Total : ₹0";
            return;

        }

        products.forEach(product => {

            total += product.price * product.quantity;

            cartItems.innerHTML += `
                <div class="cart-item">
                    <img src="../${product.image}" width="120">

                    <h3>${product.productName}</h3>

                    <p>₹${product.price}</p>

                    <p>Quantity : ${product.quantity}</p>
                </div>

                <hr>
            `;

        });

        totalPrice.innerHTML = `Total : ₹${total}`;

    } catch (error) {

        console.log(error);
        alert("Unable to load cart");

    }

}

loadCart();