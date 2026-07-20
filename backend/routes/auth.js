const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../model/user");


router.post("/signup", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({
                message: "User already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({

            name,
            email,
            password: hashedPassword

        });

        await newUser.save();

        res.status(201).json({
            message: "Signup Successful"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(400).json({
                message: "User not found"
            });

        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.status(400).json({
                message: "Wrong Password"
            });

        }

        const token = jwt.sign(
            { id: user._id },
             process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({

            message: "Login Successful",
            token,
            userId: user._id
        });
    }

    catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;
