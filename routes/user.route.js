const express = require("express");
const { getAllUsers, deleteUser } = require("../controllers/usercon");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const router = express.Router();

// GET ALL USERS
router.get("/", auth, role("admin"), getAllUsers);

// DELETE USER
router.delete("/:id", auth, role("admin"), deleteUser);

module.exports = router;
