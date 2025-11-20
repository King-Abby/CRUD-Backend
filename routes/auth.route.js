const router = require("express").Router();
const { register, login } = require("../controllers/authcon");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

router.post("/register", register);
router.post("/login", login);

module.exports = router;
