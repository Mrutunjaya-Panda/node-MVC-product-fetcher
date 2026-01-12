// Import the necessary modules here

//i) Implement the fetchProducts method in the ProductModel class to fetch an array of products from 'src/assets/products.js'. No need to modify the pre-written code in 'src/assets/products.js'.
import {products} from '../assets/products.js';
export default class ProductModel {
  fetchProducts = () => {
    // Write your code here
    return products;
  };
}
