import { Sequelize } from 'sequelize-typescript';
import Address from '../../../domain/customer/value-object/address';
import Customer from '../../../domain/customer/entity/customer';
import Order from '../../../domain/checkout/entity/order';
import Product from '../../../domain/product/entity/product';
import CustomerModel from '../../customer/repository/sequelize/customer.model';
import OrderItemModel from './sequelize/order-item.model';
import OrderModel from './sequelize/order.model';
import ProductModel from '../../product/repository/sequelize/product.model';
import ProductRepository from '../../product/repository/product.repository';
import OrderItem from '../../../domain/checkout/entity/order_item';
import CustomerRepository from '../../customer/repository/customer.repository';
import OrderRepository from './order.repository';

describe('Order repository test', () => {

    let sequelize: Sequelize;

    beforeEach(async () => {
        sequelize = new Sequelize({
            dialect: 'sqlite',
            storage: ':memory:',
            logging: false,
            sync: { force: true }
        });

        sequelize.addModels([
            CustomerModel,
            OrderModel,
            OrderItemModel,
            ProductModel,
        ]);

        await sequelize.sync();
    });

    afterEach(async () => {
        await sequelize.close();
    });

    async function createCustomer() {
        const customerRepository = new CustomerRepository();
        const customer = new Customer('123', 'Customer 1');
        const address = new Address('Street 1', 1, 'Zipcode 1', 'City 1');
        customer.changeAddress(address);
        await customerRepository.create(customer);
        return customer;
    }

    async function createProduct(id = '123', name = 'Product 1', price = 10) {
        const productRepository = new ProductRepository();
        const product = new Product(id, name, price);
        await productRepository.create(product);
        return product;
    }

    async function createOrder(orderId: string, customerId: string, items: OrderItem[]) {
        const order = new Order(orderId, customerId, items);
        const orderRepository = new OrderRepository();
        await orderRepository.create(order);
        return order;
    }

    it('should create a new order', async () => {
        await createCustomer();
        const product = await createProduct();
        const orderItem = new OrderItem('1', product.name, product.price, product.id, 2);
        const order = await createOrder('123', '123', [orderItem]);

        const orderModel = await OrderModel.findOne({
            where: { id: order.id },
            include: ['items']
        });

        expect(orderModel.toJSON()).toStrictEqual({
            id: '123',
            customerId: '123',
            total: order.total(),
            items: [
                {
                    id: orderItem.id,
                    name: orderItem.name,
                    price: orderItem.price,
                    quantity: orderItem.quantity,
                    orderId: '123',
                    productId: '123',
                }
            ]
        });
    });

    it('should find an order by id', async () => {
        await createCustomer();
        const product = await createProduct();
        const orderItem = new OrderItem('1', product.name, product.price, product.id, 2);
        await createOrder('123', '123', [orderItem]);

        const foundOrder = await OrderModel.findOne({
            where: { id: '123' },
            include: ['items']
        });

        expect(foundOrder.toJSON()).toStrictEqual({
            id: '123',
            customerId: '123',
            items: [
                {
                    id: '1',
                    name: 'Product 1',
                    price: 10,
                    productId: '123',
                    quantity: 2,
                    orderId: '123',
                }
            ],
            total: 20
        });
    });

    it('should throw error when order id does not exist', async () => {
        const orderRepository = new OrderRepository();
        await expect(orderRepository.find('non-existent-id')).rejects.toThrow('Order not found');
    });

    it('should update an order', async () => {
        await createCustomer();
        const product = await createProduct();
        const orderItem = new OrderItem('1', product.name, product.price, product.id, 2);
        const order = await createOrder('123', '123', [orderItem]);

        const newProduct = await createProduct('456', 'Product 2', 20);
        const newOrderItem = new OrderItem('2', newProduct.name, newProduct.price, newProduct.id, 1);
        order['items'] = [newOrderItem];
        const orderRepository = new OrderRepository();
        await orderRepository.update(order);

        const updatedOrderModel = await OrderModel.findOne({ where: { id: order.id }, include: ['items'] });
        expect(updatedOrderModel.toJSON()).toStrictEqual({
            id: '123',
            customerId: '123',
            total: 20,
            items: [
                {
                    id: '2',
                    name: 'Product 2',
                    price: 20,
                    productId: '456',
                    quantity: 1,
                    orderId: '123',
                }
            ]
        });
    });

    it('should find all orders', async () => {
        await createCustomer();
        const product1 = await createProduct('123', 'Product 1', 10);
        const product2 = await createProduct('456', 'Product 2', 20);
        const orderItem1 = new OrderItem('1', product1.name, product1.price, product1.id, 2);
        const orderItem2 = new OrderItem('2', product2.name, product2.price, product2.id, 1);
        await createOrder('123', '123', [orderItem1]);
        await createOrder('456', '123', [orderItem2]);

        const orderRepository = new OrderRepository();
        const orders = await orderRepository.findAll();

        expect(orders.length).toBe(2);
        expect(orders[0].id).toBe('123');
        expect(orders[1].id).toBe('456');
        expect(orders[0].items[0].name).toBe('Product 1');
        expect(orders[1].items[0].name).toBe('Product 2');
    });
});