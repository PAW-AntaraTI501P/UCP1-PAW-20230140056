const Book = require("../models/bookModel");

exports.getBooks = (req, res) => {
  Book.getAll((err, results) => {
    if (err) throw err;
    res.render("books/list", { books: results });
  });
};

exports.createBook = (req, res) => {
  const data = req.body;
  Book.create(data, (err) => {
    if (err) throw err;
    res.redirect("/books");
  });
};

exports.updateBook = (req, res) => {
  const id = req.params.id;
  const data = req.body;
  Book.update(id, data, (err) => {
    if (err) throw err;
    res.redirect("/books");
  });
};

exports.deleteBook = (req, res) => {
  const id = req.params.id;
  Book.delete(id, (err) => {
    if (err) throw err;
    res.redirect("/books");
  });
};
