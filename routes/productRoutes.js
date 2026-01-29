const express = require("express");
const router = express.Router();
const controller = require("../controllers/productController");

router.get("/", controller.list);
router.get("/add", controller.addForm);
router.post("/add", controller.add);
router.get("/delete/:id", controller.delete);

module.exports = router;
