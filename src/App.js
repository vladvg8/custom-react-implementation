import {ReactNode} from "../libs/react/ReactNode.js";
import { ReactComponent } from '../libs/react/ReactComponent.js';

class App extends ReactComponent {
    constructor(props) {
        super(props);
        this.state = { counter: 1 }
        this.handleIncrement = this.handleIncrement.bind(this);
    }

    handleIncrement() {
        this.setState(prevState => ({ counter: prevState.counter + 1 }));
        alert(this.state.counter);
    }

    render() {
        return new ReactNode('p', { style: 'color: red; background-color: black;', textContent: this.props.text }, [
            new ReactNode('div', { style: 'color: white;' }, [
                new ReactNode('p', { style: 'color: white;', textContent: this.state.counter }),
                new ReactNode('button', { style: 'color: black;', onClick: this.handleIncrement, textContent: 'Increment' }),
            ]),
        ]);
    }
}

export { App };