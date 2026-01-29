const express = require("express");
const router = express.Router();
const controller = require("../controllers/categoryController");

router.get("/", controller.list);
router.get("/add", controller.addForm);
router.post("/add", controller.add);
router.get("/edit/:id", controller.editForm);
router.post("/edit/:id", controller.update);
router.get("/delete/:id", controller.delete);

module.exports = router;
