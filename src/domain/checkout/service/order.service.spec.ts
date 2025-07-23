import Customer from "../../customer/entity/customer";
import Order from "../entity/order";
import OrderItem from "../entity/order_item";
import OrderService from "./order.service";

describe('Order Service unit tests', () => {

    it('should get total of all orders', () => {
        const firstItem = new OrderItem('1', 'Item 1', 100, "p1", 1);
        const firstOrder = new Order('1', 'c1', [firstItem]);

        const secondItem = new OrderItem('2', 'Item 2', 200, "p2", 2);
        const secondOrder = new Order('2', 'c2', [secondItem]);

        const total = OrderService.total([firstOrder, secondOrder]);

        expect(total).toBe(500);
    });

    it('should handle place an order expcetion when there are no items', () => {
        expect(() => {
            OrderService.placeOrder(new Customer('c1', 'Foo'), []);
        }).toThrow('Order must have at least one item');
    });

    it('should place an order', () => {
        const customer = new Customer('c1', 'Foo');
        const orderItem1 = new OrderItem('i1', 'Item1', 10, 'p1', 1);
        
        const order = OrderService.placeOrder(customer, [orderItem1]);

        expect(customer.rewardPoints).toBe(5);
        expect(order.total()).toBe(10);
    });
});