const db = require("../config/db");

exports.list = (req, res) => {
  db.query("SELECT * FROM categories", (err, categories) => {
    res.render("categories/list", { categories });
  });
};

exports.addForm = (req, res) => {
  res.render("categories/form", { category: null });
};

exports.add = (req, res) => {
  db.query(
    "INSERT INTO categories (name) VALUES (?)",
    [req.body.name],
    () => res.redirect("/categories")
  );
};

exports.editForm = (req, res) => {
  db.query(
    "SELECT * FROM categories WHERE id=?",
    [req.params.id],
    (err, result) => {
      res.render("categories/form", { category: result[0] });
    }
  );
};

exports.update = (req, res) => {
  db.query(
    "UPDATE categories SET name=? WHERE id=?",
    [req.body.name, req.params.id],
    () => res.redirect("/categories")
  );
};

exports.delete = (req, res) => {
  db.query(
    "DELETE FROM categories WHERE id=?",
    [req.params.id],
    () => res.redirect("/categories")
  );
};
