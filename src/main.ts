import Address from "./domain/entity/address";
import Customer from "./domain/entity/customer";
import Order from "./domain/entity/order";
import OrderItem from "./domain/entity/order_item";

let customer = new Customer('123', 'Foo');
const address = new Address('Street', 2, '12345-678', 'SP');

customer.Address = address;
customer.activate();

const firstItem = new OrderItem('1', 'First', 10, '', 10);
const secondItem = new OrderItem('2', 'Second', 15, '', 15);

const order = new Order('1', '123', [firstItem, secondItem]);