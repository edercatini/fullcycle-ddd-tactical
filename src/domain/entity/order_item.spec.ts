import OrderItem from "./order_item";

describe('Order Item unit tests', () => {
    
    it('should throw error when item quantity is not greater than zero (instantiating OrderItem)', () => {
        expect(() => {
            new OrderItem('123', 'Item 1', 10, 'Product 1', 0);
        }).toThrow('Item quantity must be greater than 0');
    });
});