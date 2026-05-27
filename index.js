const express = require('express');
const app = express();
const fs = require('fs');
app.use(express.json());

const products = JSON.parse(fs.readFileSync('./data/products.json', 'utf-8'));

app.get('/api/v1/products', (req,res) => {
    res.status(200).json({
        status: 'success',
        results: 'products.length',
        data: {
            products
        }
    });
});

app.get('/api/v1/products/:id', (req,res) => {
console.log(req.params);
const {id} = req.params;
const singleProduct = products.find(product => product.id === Number(id));
if (!singleProduct){
    return res.status(404).json({
    status: 'fail',
    message: 'Product not found'
});
    
}
res.status(200).json({
    status: 'success',
    data : {
        product: singleProduct
    }
});

});

//post request
app.post('/api/v1/products', (req,res) => {
    console.log(req.body);
const body = req.body;
const newId = products.at(-1).id + 1
const newProducts = {id: newId, ...body};
products.push(newProducts);
fs.writeFile('./data/products.json', JSON.stringify(products), err => {
    if(err){
        return res.status(500).json({
            status: 'error',
            message: 'could not save product'
        });
    }

})
    res.status(201).json({
        status: 'success',
        data: {
            product: 'New Product'
        }
    })
})
// put request
app.put('/api/v1/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const productIndex = products.findIndex(product => product.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            status: 'fail',
            message: 'Product not found'
        });
    }

    
    const updatedProduct = { ...products[productIndex], ...req.body };
    products[productIndex] = updatedProduct;

    fs.writeFile('./data/products.json', JSON.stringify(products), err => {
        if (err) {
            return res.status(500).json({ status: 'error', message: 'Update failed' });
        }
        res.status(200).json({
            status: 'success',
            data: { product: updatedProduct }
        });
    });
});

//delete method
app.delete('/api/v1/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const productIndex = products.findIndex(product => product.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            status: 'fail',
            message: 'Product not found'
        });
    }

   
    products.splice(productIndex, 1);

    fs.writeFile('./data/products.json', JSON.stringify(products), err => {
        if (err) {
            return res.status(500).json({ status: 'error', message: 'Delete failed' });
        }
        res.status(204).json({
            status: 'success',
            data: null
        });
    });
});

app.listen(5000, ()=> {
    console.log('The server is running on port 5000')
})



