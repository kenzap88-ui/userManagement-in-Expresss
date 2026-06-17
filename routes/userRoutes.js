

const express = require("express");
const multer = require("multer");

const User = require("../models/User");
const protect = require("../middleware/authMiddleware");

const router = express.Router();


// MULTER CONFIG

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(
            null,
            Date.now() + "-" + file.originalname
        );
    }

});

const upload = multer({ storage });


// CREATE USER

router.post(
    "/users",
    protect,
    upload.single("photo"),
    async (req, res) => {

        try {

            const user = await User.create({

                name: req.body.name,
                email: req.body.email,
                username: req.body.username,
                photo: req.file
                    ? req.file.filename
                    : null

            });

            res.json(user);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    }
);


// GET ALL USERS

router.get("/users", protect, async (req, res) => {

    const users = await User.find();

    res.json(users);

});


// GET USER BY ID

router.get("/users/:id", protect, async (req, res) => {

    const user =
        await User.findById(req.params.id);

    res.json(user);

});


// UPDATE USER

router.put(
    "/users/:id",
    protect,
    upload.single("photo"),
    async (req, res) => {

        const updatedUser =
            await User.findByIdAndUpdate(

                req.params.id,

                {
                    name: req.body.name,
                    email: req.body.email,
                    username: req.body.username,
                    photo: req.file
                        ? req.file.filename
                        : undefined
                },

                { new: true }

            );

        res.json(updatedUser);

    }
);


// DELETE USER

router.delete(
    "/users/:id",
    protect,
    async (req, res) => {

        await User.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "User deleted"
        });

    }
);

module.exports = router;