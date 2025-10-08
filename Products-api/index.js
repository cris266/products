const express = require('express');
const products = require('./data/Products');
const app = express()
const port = 3000

app.use(express.json());

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    next();
});

//http://localhost:3000/
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'hello',
        timestamp: new Date().toISOString(),
        status: "success"
    })
})

//GET ALL PRODUCTS
// http://localhost:3000/products
app.get('/products', (req, res) => {
    res.json({
        message: 'products',
        timestamp: new Date().toISOString(),
        status: "success",
        products: products
    })
});

//GET PRODUCT BY ID
app.get('/products/:id', (req, res) => {
    const{id} = req.params;
    const product = products.find((product) => product.id === id);
    if(!product){
        return res.status(404).json({
            message: 'Producto no encontrado',
            timestamp: new Date().toISOString(),
            status: "error"
        });
    }
    res.json({
        message: 'product',
        timestamp: new Date().toISOString(),
        status: "success",
        product: product
    });
});


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})