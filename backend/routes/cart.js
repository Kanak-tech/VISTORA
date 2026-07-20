const express = require("express");
const router = express.Router();

const Cart = require("../model/Cart");

router.post("/add", async (req, res) => {

    try {

        const { userId, productName, price, image } = req.body;

        const existingItem = await Cart.findOne({
            userId,
            productName
        });

        if (existingItem) {

            existingItem.quantity += 1;

            await existingItem.save();

            return res.json({
                message: "Quantity Updated"
            });

        }

        const cartItem = new Cart({
            userId,
            productName,
            price,
            image,
            quantity: 1
        });

        await cartItem.save();

        res.status(201).json({
            message: "Product Added to Cart"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

router.get("/:userId", async (req, res) => {

    try {

        const cartItems = await Cart.find({
            userId: req.params.userId
        });

        res.json(cartItems);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

// Remove item
router.delete("/:id", async (req, res) => {

    try {

        await Cart.findByIdAndDelete(req.params.id);

        res.json({
            message: "Item Removed"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;