import Order from "./order";
import OrderItem from "./order_item";

describe('Order unit test', () => {

    it('should throw error when ID is empty', () => {
        expect(() => {
            new Order('', '123', []);
        }).toThrow('ID is required');
    });

    it('should throw error when Customer ID is empty', () => {
        expect(() => {
            new Order('123', '', []);
        }).toThrow('Customer ID is required');
    });

    it('should throw error when Item is not set', () => {
        expect(() => {
            new Order('123', '123', []);
        }).toThrow('Item quantity must be greater than 0');
    });

    it('should sum price properly according to order items and its quantities', () => {
        const firstItem = new OrderItem('123', 'Item 1', 10, 'Product 1', 2);
        const secondItem = new OrderItem('123', 'Item 2', 15, 'Product 2', 1);
        const order = new Order('123', '123', [firstItem, secondItem]);

        expect(order.total()).toBe(35);
    });

    it('should throw error when order item quantity is not greater than zero', () => {
        expect(() => {
            const item = new OrderItem('123', 'Item 1', 10, 'Product 1', 0);
            const order = new Order('123', '123', [new OrderItem('123', 'Item 1', 10, 'Product 1', 0)]);
        }).toThrow('Item quantity must be greater than 0');
    });
});