import { createAppRoot } from './libs/react';
import {ReactNode} from "./libs/react/ReactNode.js";
import { App } from "./src/App.js";

const reactRootElement = createAppRoot();

reactRootElement.render(new ReactNode(App, {text: 'Hello'}));
