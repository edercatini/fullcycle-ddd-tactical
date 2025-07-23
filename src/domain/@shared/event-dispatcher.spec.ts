import CustomerAddressChangedEvent from "../customer/event/customer-address-changed.event";
import CustomerCreatedEvent from "../customer/event/customer-created.event";
import EnviaConsoleLogHandler from "../customer/event/handler/envia-console-log.handler";
import EnviaConsoleLog1Handler from "../customer/event/handler/envia-console-log1.handler";
import EnviaConsoleLog2Handler from "../customer/event/handler/envia-console-log2.handler";
import SendEmailWhenProductIsCreatedHandler from "../product/event/handler/send-email-when-product-is-created.handler";
import ProductCreatedEvent from "../product/event/product-created.event";
import EventDispatcher from "./event-dispatcher";

describe('Domain events tests', () => {

    it('should register an event handler', () => {
        const eventDispatcher = new EventDispatcher();
        const eventHandler = new SendEmailWhenProductIsCreatedHandler();

        eventDispatcher.register('ProductCreatedEvent', eventHandler);

        expect(eventDispatcher.getEventHandlers['ProductCreatedEvent']).toBeDefined();
        expect(eventDispatcher.getEventHandlers['ProductCreatedEvent'].length).toBe(1);
        expect(eventDispatcher.getEventHandlers['ProductCreatedEvent'][0]).toMatchObject(eventHandler);
    });

    it('should unregister an event handler', () => {
        const eventDispatcher = new EventDispatcher();
        const eventHandler = new SendEmailWhenProductIsCreatedHandler();

        eventDispatcher.register('ProductCreatedEvent', eventHandler);
        expect(eventDispatcher.getEventHandlers['ProductCreatedEvent'].length).toBe(1);

        eventDispatcher.unregister('ProductCreatedEvent', eventHandler);
        expect(eventDispatcher.getEventHandlers['ProductCreatedEvent']).toBeDefined();
        expect(eventDispatcher.getEventHandlers['ProductCreatedEvent'].length).toBe(0);
    });

    it('should unregister all event handlers', () => {
        const eventDispatcher = new EventDispatcher();
        const eventHandler1 = new SendEmailWhenProductIsCreatedHandler();
        const eventHandler2 = new SendEmailWhenProductIsCreatedHandler();

        eventDispatcher.register('ProductCreatedEvent', eventHandler1);
        eventDispatcher.register('ProductCreatedEvent', eventHandler2);
        expect(eventDispatcher.getEventHandlers['ProductCreatedEvent'].length).toBe(2);

        eventDispatcher.unregisterAll();
        expect(eventDispatcher.getEventHandlers['ProductCreatedEvent']).toBeUndefined();
    });

    it('should notify all handlers of an event', () => {
        const eventDispatcher = new EventDispatcher();
        const eventHandler = new SendEmailWhenProductIsCreatedHandler();
        const notifySpy = jest.spyOn(eventHandler, 'handle');

        eventDispatcher.register('ProductCreatedEvent', eventHandler);

        const productCreatedEvent = new ProductCreatedEvent({
            name: 'Product 1',
            price: 100,
            description: 'Description of Product 1'
        });

        eventDispatcher.notify(productCreatedEvent);

        expect(notifySpy).toHaveBeenCalledWith(productCreatedEvent);
        expect(notifySpy).toHaveBeenCalledTimes(1);
    });

    it('should register handlers for CustomerCreatedEvent', () => {
            const dispatcher = new EventDispatcher();
            const handler1 = new EnviaConsoleLog1Handler();
            const handler2 = new EnviaConsoleLog2Handler();
    
            dispatcher.register('CustomerCreatedEvent', handler1);
            dispatcher.register('CustomerCreatedEvent', handler2);
    
            expect(dispatcher.getEventHandlers['CustomerCreatedEvent']).toBeDefined();
            expect(dispatcher.getEventHandlers['CustomerCreatedEvent'].length).toBe(2);
        });
    
        it('should notify both handlers for CustomerCreatedEvent', () => {
            const dispatcher = new EventDispatcher();
            const handler1 = new EnviaConsoleLog1Handler();
            const handler2 = new EnviaConsoleLog2Handler();
            const spy1 = jest.spyOn(handler1, 'handle');
            const spy2 = jest.spyOn(handler2, 'handle');
    
            dispatcher.register('CustomerCreatedEvent', handler1);
            dispatcher.register('CustomerCreatedEvent', handler2);
            const event = new CustomerCreatedEvent({ id: 'c1', name: 'John' });
            dispatcher.notify(event);
    
            expect(spy1).toHaveBeenCalledWith(event);
            expect(spy2).toHaveBeenCalledWith(event);
        });
    
        it('should register and notify handler for CustomerAddressChangedEvent', () => {
            const dispatcher = new EventDispatcher();
            const handler = new EnviaConsoleLogHandler();
            const spy = jest.spyOn(handler, 'handle');
    
            dispatcher.register('CustomerAddressChangedEvent', handler);
            const event = new CustomerAddressChangedEvent('c1', 'John', 'Rua 1, 123, Cidade');
            dispatcher.notify(event);
    
            expect(spy).toHaveBeenCalledWith(event);
        });
    
        it('should unregister handler for CustomerCreatedEvent', () => {
            const dispatcher = new EventDispatcher();
            const handler1 = new EnviaConsoleLog1Handler();
            dispatcher.register('CustomerCreatedEvent', handler1);
            expect(dispatcher.getEventHandlers['CustomerCreatedEvent'].length).toBe(1);
            dispatcher.unregister('CustomerCreatedEvent', handler1);
            expect(dispatcher.getEventHandlers['CustomerCreatedEvent'].length).toBe(0);
        });
    
        it('should unregister all handlers', () => {
            const dispatcher = new EventDispatcher();
            const handler1 = new EnviaConsoleLog1Handler();
            const handler2 = new EnviaConsoleLog2Handler();
    
            dispatcher.register('CustomerCreatedEvent', handler1);
            dispatcher.register('CustomerCreatedEvent', handler2);
            dispatcher.unregisterAll();
    
            expect(dispatcher.getEventHandlers['CustomerCreatedEvent']).toBeUndefined();
        });
});