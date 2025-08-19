const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");

router.get("/", bookController.getBooks);
router.post("/add", bookController.createBook);
router.post("/edit/:id", bookController.updateBook);
router.get("/delete/:id", bookController.deleteBook);

module.exports = router;
