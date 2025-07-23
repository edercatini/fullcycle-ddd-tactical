import EventDispatcher from "../../@shared/event-dispatcher";
import CustomerCreatedEvent from "./customer-created.event";
import CustomerAddressChangedEvent from "./customer-address-changed.event";
import EnviaConsoleLog1Handler from "./handler/envia-console-log1.handler";
import EnviaConsoleLog2Handler from "./handler/envia-console-log2.handler";
import EnviaConsoleLogHandler from "./handler/envia-console-log.handler";

describe('Customer Domain Events', () => {
    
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
