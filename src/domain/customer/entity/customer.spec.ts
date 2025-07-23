import Address from "../value-object/address";
import Customer from "./customer";

describe('Customer unit tests', () => {

    it('should throw error when ID is empty', () => {
        expect(() => {
            new Customer('', 'John');
        }).toThrow('Id is required');
    });

    it('should throw error when Name is empty', () => {
        expect(() => {
            new Customer('123', '');
        }).toThrow('Name is required');
    });

    it('should throw error when changing Name to empty value', () => {
        expect(() => {
            let customer = new Customer('123', 'John');
            customer.changeName('');
        }).toThrow('Name is required');
    });

    it('should change Name', () => {
        const customer = new Customer('123', 'John');
        customer.changeName('Jane');
        expect(customer.name).toBe('Jane');
    });

    it('should activate Customer', () => {
        const customer = new Customer('123', 'John');
        const address = new Address('Street 1', 123, '123456-789', 'SP');
        customer.Address = address;

        customer.activate();

        expect(customer.isActive()).toBe(true);
    });

    it('should not activate Customer when not supplying Address properly', () => {
        expect(() => {
            let customer = new Customer('123', 'John');
            customer.activate();
        }).toThrow('Address is mandatory to activate a customer');
    });

    it('should deactivate Customer', () => {
        const customer = new Customer('123', 'John');
        customer.deactivate();
        expect(customer.isActive()).toBe(false);
    });

    it('should handle reward points increments properly', () => {
        const customer = new Customer('1', 'Customer1');
        expect(customer.rewardPoints).toBe(0);

        customer.addRewardPoints(10);
        expect(customer.rewardPoints).toBe(10);

        customer.addRewardPoints(10);
        expect(customer.rewardPoints).toBe(20);
    });
});