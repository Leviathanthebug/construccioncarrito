const express = require('express');
const cors = require('cors');
const Producto = require('./models/Producto');
const Carrito = require('./models/Carrito');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/producto', async (req, res) => {
    try {
        const productos = await Producto.findAll();
        res.status(200).json(productos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/producto', async (req, res) => {
    try {
        const producto = await Producto.create(req.body);
        res.status(200).json(producto);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/producto/:idproducto', async (req, res) => {
    try {
        const [updated] = await Producto.update(req.body, {
            where: { id: req.params.idproducto }
        });
        if (updated) {
            res.status(200).json({ mensaje: 'Actualizado' });
        } else {
            res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/producto/:idproducto', async (req, res) => {
    try {
        const deleted = await Producto.destroy({
            where: { id: req.params.idproducto }
        });
        if (deleted) {
            res.status(200).json({ mensaje: 'Producto eliminado' });
        } else {
            res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/carrito', async (req, res) => {
    try {
        const items = await Carrito.findAll({
            include: [{
                model: Producto,
                attributes: ['nombreProducto', 'precioProducto', 'urlImageProducto']
            }]
        });
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/carrito', async (req, res) => {
    try {
        const { idproducto } = req.body;
        const producto = await Producto.findByPk(idproducto);
        if (!producto) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        const nuevoItem = await Carrito.create({
            idproducto,
            totalpagar: producto.precioProducto
        });
        res.status(201).json(nuevoItem);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/carrito/:id', async (req, res) => {
    try {
        const deleted = await Carrito.destroy({
            where: { idcarrito: req.params.id }
        });
        if (deleted) {
            res.status(200).json({ mensaje: 'Item eliminado' });
        } else {
            res.status(404).json({ mensaje: 'Item no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Backend corriendo en http://localhost:${PORT}`);
});