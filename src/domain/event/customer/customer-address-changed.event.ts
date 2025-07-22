import EventInterface from "../../event/@shared/event.interface";

export default class CustomerAddressChangedEvent implements EventInterface {
    dateTimeOccurred: Date;
    eventData: any;

    constructor(id: string, name: string, address: string) {
        this.dateTimeOccurred = new Date();
        this.eventData = { id, name, address };
    }
}