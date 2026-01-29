const db = require("../config/db");

exports.list = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const offset = (page - 1) * limit;

  const query = `
    SELECT 
      products.id AS productId,
      products.name AS productName,
      categories.id AS categoryId,
      categories.name AS categoryName
    FROM products
    JOIN categories ON products.category_id = categories.id
    LIMIT ? OFFSET ?
  `;

  db.query(query, [limit, offset], (err, products) => {
    db.query("SELECT COUNT(*) AS total FROM products", (err, count) => {
      const totalPages = Math.ceil(count[0].total / limit);
      res.render("products/list", { products, page, totalPages });
    });
  });
};

exports.addForm = (req, res) => {
  db.query("SELECT * FROM categories", (err, categories) => {
    res.render("products/form", { categories });
  });
};

exports.add = (req, res) => {
  db.query(
    "INSERT INTO products (name, category_id) VALUES (?, ?)",
    [req.body.name, req.body.category_id],
    () => res.redirect("/products")
  );
};

exports.delete = (req, res) => {
  db.query(
    "DELETE FROM products WHERE id=?",
    [req.params.id],
    () => res.redirect("/products")
  );
};
