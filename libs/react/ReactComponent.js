import {eventBus} from "../eventBus";

class ReactComponent {
    nodeId;

    constructor(props = {}) {
        this.props = props;
        this.state = {};
        this.eventBus = eventBus;
    }

    setState(stateChanger) {
        if (typeof stateChanger === 'function') {
            this.state = stateChanger(this.state);
        } else {
            this.state = stateChanger;
        }
        this.eventBus.invoke(`Update:${this.nodeId}`);
    }
}

export { ReactComponent };