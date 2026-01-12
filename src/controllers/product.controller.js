// Import the necessary modules here

//ii) Complete the getProducts method in the ProductController class to respond with the fetched product data when a GET request is made to the root ('/') route on port 3000.
import ProductModel from '../models/product.model.js';
export default class ProductController {
  getProducts = (req, res) => {
    //  Write your code here
    const productModel = new ProductModel();
    const products = productModel.fetchProducts();
    res.json(products);
    //res.sendFile(path.join(process.cwd(), 'src', 'views', 'index.html'));
  };
}
