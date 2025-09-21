import { generateRandomId } from "../../utils/generateRandomId.js";
import { eventBus } from '../eventBus';

class ReactRoot {
    #rootHtmlElement;
    #rootId;
    #nodes = new Map();
    #eventBus = eventBus;
    #componentInstances = new Map();

    constructor(rootHtmlElement) {
        this.#rootHtmlElement = rootHtmlElement;
        this.#rootId = generateRandomId();
    }

    render(node, container = this.#rootHtmlElement) {
        if (typeof node.type === 'function') {
            const component = new node.type(node.props);
            component.eventBus = this.#eventBus;

            const componentNode = component.render();
            component.nodeId = componentNode.nodeId;
            this.#componentInstances.set(componentNode.nodeId, component);
            this.#nodes.set(componentNode.nodeId, componentNode);

            this.#eventBus.on(`Update:${componentNode.nodeId}`, () => {
                this.#updateNode(componentNode.nodeId);
            });
            this.#renderElement(componentNode, container);
            return;
        }
        this.#renderElement(node, container);
    }

    #updateNode(nodeId) {
        const component = this.#componentInstances.get(nodeId);
        const oldVNode = this.#nodes.get(nodeId);
        const newVNode = component.render();

        newVNode.nodeId = oldVNode.nodeId;
        this.#nodes.set(nodeId, newVNode);

        const oldElement = oldVNode.domElement;
        const parent = oldElement.parentNode;

        const newElement = newVNode.createHtml();
        newVNode.domElement = newElement;

        if (newVNode.children && Array.isArray(newVNode.children)) {
            for (const child of newVNode.children) {
                this.#renderElement(child, newElement);
            }
        }

        parent.replaceChild(newElement, oldElement);
    }

    #renderElement(node, container) {
        if (node.type === 'text') {
            const text = document.createTextNode(node.props.textContent ?? '');
            node.domElement = text;
            container.appendChild(text);
            return;
        }

        const element = node.createHtml();
        node.domElement = element;

        if (node.children && Array.isArray(node.children)) {
            for (const child of node.children) {
                this.#renderElement(child, element);
            }
        }

        container.appendChild(element);
    }
}

export { ReactRoot };
