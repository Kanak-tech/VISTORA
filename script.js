console.log("Script Loaded");
async function addToCart(productName, price, image) {
    console.log("Add to clicked");
    const userId = localStorage.getItem("userId");

    if (!userId) {
        alert("Please login first!");
        return;
    }

    try {

        const response = await fetch("http://localhost:3000/api/cart/add", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                userId: userId,
                productName: productName,
                price: price,
                image: image
            })

        });

        const data = await response.json();

        alert(data.message);

    } catch (error) {

        console.log(error);
        alert("Something went wrong!");

    }

}