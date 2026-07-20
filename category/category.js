const params = new URLSearchParams(window.location.search);

const category = params.get("category");


document.getElementById("categoryTitle").innerHTML =
    category.toUpperCase();

const allProducts = {

    indian: [

        {
            name: "Red Saree",
            price: 2499,
            image: "../images/saree.jpg"
        },

        {
            name: "Pink Kurti",
            price: 1499,
            image: "../images/kurti.jpg"
        },

        {
            name: "Lehenga",
            price: 4999,
            image: "../images/lehanga.jpg"
        }

    ],

    western: [

        {
            name: "Jeans",
            price: 1999,
            image: "../images/jeans.jpg"
        },

        {
            name: "Top",
            price: 999,
            image: "../images/top.jpg"
        },

        {
            name: "Dress",
            price: 2499,
            image: "../images/dress.jpg"
        },

        {
            name: "Jumpsuit",
            price: 2499,
            image: "../images/jumpsuit.jpg"
        }

    ],

    furniture: [

        {
            name: "Sofa",
            price: 25000,
            image: "../images/sofa.jpg"
        },

        {
            name: "Chair",
            price: 3500,
            image: "../images/chair.jpg"
        },

        {
            name: "Bed",
            price: 18000,
            image: "../images/bed.jpg"
        }

    ],

    beauty: [

        {
            name: "Lipstick",
            price: 699,
            image: "../images/lipstick.jpg"
        },

        {
            name: "Perfume",
            price: 1599,
            image: "../images/perfume.jpg"
        },
        {
        name: "Maybelline Mascara",
        price: 599,
        image: "../images/mascara.jpg"
    },

    {
        name: "Lakme Face Serum",
        price: 799,
        image: "../images/serum.jpg"
    }


    ],

    electronics: [

        {
            name: "Laptop",
            price: 65000,
            image: "../images/laptop.jpg"
        },

        {
            name: "Headphones",
            price: 2999,
            image: "../images/headphone.jpg"
        },

        {
            name: "fitness Tracker",
            price: 2998,
            image: "../images/tracker.jpg"
        },

        {
            name: "Smartphone",
            price: 65000,
            image: "../images/smartphone.jpg"
        }

    ],
    shoes: [

        {
            name: "Sports Shoes",
            price: 2999,
            image: "../images/sportshoes.jpg"
        },

        {
            name: "Sneakers",
            price: 2499,
            image: "../images/sneaker.jpg"
        },

        {
            name: "Boots",
            price: 3499,
            image: "../images/boots.jpg"
        },

        {
            name: "Sandals",
            price: 3499,
            image: "../images/sandal.jpg"
        },

    ],
    formal: [

        {
            name: "Formal Shirt",
            price: 1499,
            image: "../images/formalshirt.jpg"
        },

        {
            name: "Formal Pant",
            price: 1999,
            image: "../images/pants.jpg"
        },

        {
            name: "Blazer",
            price: 3999,
            image: "../images/blazer.jpg"
        },

         {
            name: "T-shirt",
            price: 3999,
            image: "../images/tshirt.jpg"
        }

    ],
    fashion: [

    {
        name: "Red Saree",
        price: 2499,
        image: "../images/saree.jpg"
    },

    {
        name: "Pink Kurti",
        price: 1499,
        image: "../images/kurti.jpg"
    },

    {
        name: "Jeans",
        price: 1999,
        image: "../images/jeans.jpg"
    },

    {
        name: "Top",
        price: 999,
        image: "../images/top.jpg"
    },

    {
        name: "Formal Shirt",
        price: 1499,
        image: "../images/formalshirt.jpg"
    },

    {
        name: "Sports Shoes",
        price: 2999,
        image: "../images/sportshoes.jpg"
    },
    {
            name: "Gucci Handbag",
            price: 3999,
            image: "../images/handbag.jpg"
    },
    {
            name: "T-shirt",
            price: 3999,
            image: "../images/tshirt.jpg"
    }


],
     home: [

    {
        name: "Iron Table",
        price: 5999,
        image: "../images/table.jpg"
    },

    {
        name: "Sofa Set",
        price: 24999,
        image: "../images/sofa.jpg"
    },

    {
        name: "Wall Clock",
        price: 999,
        image: "../images/clock.jpg"
    },

    {
        name: "Bed",
        price: 18999,
        image: "../images/bed.jpg"
    }

],

mobiles: [

    {
        name: "iPhone 15",
        price: 69999,
        image: "../images/iphone.webp"
    },

    {
        name: "Samsung Galaxy S24",
        price: 64999,
        image: "../images/samsung.webp"
    },

    {
        name: "OnePlus 12",
        price: 54999,
        image: "../images/oneplus.jpg"
    },

    {
        name: "Realme GT",
        price: 32999,
        image: "../images/realme.jpg"
    }

],

food: [

    {
        name: "Basmati Rice",
        price: 899,
        image: "../images/rice.jpg"
    },
    {
        name: "Tata Tea Premium",
        price: 299,
        image: "../images/tea.jpg"
    },

    {
        name: "Britannia Biscuits",
        price: 45,
        image: "../images/biscuit.jpg"
    },

    {
        name: "Dry Fruits",
        price: 799,
        image: "../images/dryfruit.jpg"
    }

],
appliance: [

    {
        name: "Refrigerator",
        price: 28999,
        image: "../images/fridge.jpg"
    },

    {
        name: "Washing Machine",
        price: 22999,
        image: "../images/washingmachine.jpg"
    },

    {
        name: "Microwave Oven",
        price: 10999,
        image: "../images/microwave.jpg"
    },

    {
        name: "Air Conditioner",
        price: 39999,
        image: "../images/ac.jpg"
    }

],

toys: [

    {
        name: "Teddy Bear",
        price: 799,
        image: "../images/teddy.jpg"
    },

    {
        name: "Remote Car",
        price: 1499,
        image: "../images/car.jpg"
    },

    {
        name: "Building Blocks",
        price: 999,
        image: "../images/block.jpg"
    },

    {
        name: "Doll",
        price: 699,
        image: "../images/doll.jpg"
    }

],


};

const container = document.getElementById("productContainer");

if (allProducts[category]) {

    allProducts[category].forEach(product => {

        container.innerHTML += `

    <div class="product">

    <img src="${product.image}">

    <h3>${product.name}</h3>

    <p>₹${product.price}</p>

    <button onclick="addToCart('${product.name}',${product.price},'${product.image}')">

    Add to Cart

    </button>

    </div>
`;
    });

} else {
    container.innerHTML = "<h2>No Products Found</h2>";

}