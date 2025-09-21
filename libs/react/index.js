import { ReactRoot } from './ReactRoot.js';
import {generateRandomId} from "../../utils/generateRandomId.js";

export function createAppRoot() {
    const rootElement = document.createElement("div");
    const rootId = generateRandomId();
    rootElement.setAttribute("id", rootId);
    document.body.appendChild(rootElement);

    return new ReactRoot(rootElement);
}