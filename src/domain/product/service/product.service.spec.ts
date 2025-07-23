import Product from "../entity/product";
import ProductService from "./product.service";

describe('Product Service unit tests', () => {

    it('should change the prices of all products', () => {
        const firstProduct = new Product('123', 'Product 1', 10);
        const secondProduct = new Product('456', 'Product 2', 20);
        const products = [firstProduct, secondProduct];

        ProductService.increasePrice(products, 100);

        expect(firstProduct.price).toBe(20);
        expect(secondProduct.price).toBe(40);
    });
});