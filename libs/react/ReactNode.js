import {generateRandomId} from "../../utils/generateRandomId.js";

class ReactNode {
    constructor(type, props = {}, children) {
        this.nodeId = props.key ?? generateRandomId();
        this.props = props;
        this.type = type;
        this.children = children;
    }

    createHtml() {
        const entity = document.createElement(this.type);

        for (const [key, value] of Object.entries(this.props)) {
            if (key.startsWith('on') && typeof value === 'function') {
                const eventName = key.slice(2).toLowerCase();
                entity.addEventListener(eventName, value);
            } else if (key === 'textContent') {
                entity.innerText = value;
            } else {
                entity.setAttribute(key, value)
            }
        }

        this.domElement = entity;
        return entity;
    }
}

export { ReactNode };