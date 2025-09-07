const express = require('express');
const router = express.Router();
const db = require('./database');

// GET all items
router.get('/items', (req, res) => {
    db.all("SELECT * FROM items", [], (err, rows) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": rows
        });
    });
});

// GET a single item by id
router.get('/items/:id', (req, res) => {
    const id = req.params.id;
    db.get("SELECT * FROM items WHERE id = ?", [id], (err, row) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": row
        });
    });
});

// POST a new item
router.post('/items', (req, res) => {
    const { name, description } = req.body;
    if (!name) {
        res.status(400).json({ "error": "El 'name' es un campo requerido." });
        return;
    }
    const stmt = db.prepare("INSERT INTO items (name, description) VALUES (?, ?)");
    stmt.run(name, description, function (err) {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": { id: this.lastID, name, description }
        });
    });
});

// PUT (update) an item
router.put('/items/:id', (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;
    db.run("UPDATE items SET name = ?, description = ? WHERE id = ?", [name, description, id], function (err) {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "changes": this.changes
        });
    });
});

// DELETE an item
router.delete('/items/:id', (req, res) => {
    const { id } = req.params;
    db.run("DELETE FROM items WHERE id = ?", id, function (err) {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "changes": this.changes
        });
    });
});

module.exports = router;
