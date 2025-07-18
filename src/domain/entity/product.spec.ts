import Product from "./product";

describe('Product unit tests', () => {

    it('should throw error when ID is empty', () => {
        expect(() => {
            new Product('', 'Product 1', 100);
        }).toThrow('ID is required');
    });

    it('should throw error when Name is empty', () => {
        expect(() => {
            new Product('123', '', 100);
        }).toThrow('Name is required');
    });

    it('should throw error when Price is not valid', () => {
        expect(() => {
            new Product('123', 'Product 1', 0);
        }).toThrow('Price must be greater than 0');
    });

    it('should change name', () => {
        const product = new Product('123', 'Product 1', 10);
        product.changeName('Product 1.1');
        expect(product.name).toBe('Product 1.1');
    });

    it('should throw error when Name is changed to empty', () => {
        expect(() => {
            const product = new Product('123', 'Product 1', 10);
            product.changeName('');
        }).toThrow('Name is required');
    });

    it('should change price', () => {
        const product = new Product('123', 'Product 1', 10);
        product.changePrice(15);
        expect(product.price).toBe(15);
    });

    it('should throw error when Price is changed to invalid value', () => {
        expect(() => {
            const product = new Product('123', 'Product 1', 10);
            product.changePrice(-1);
        }).toThrow('Price must be greater than 0');
    });
})