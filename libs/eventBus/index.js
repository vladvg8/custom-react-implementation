class EventBus {
    #events = new Map();

    on(eventName, callback) {
        const callbacks = this.#events.get(eventName);
        if (callbacks) {
            this.#events.set(eventName, [...callbacks, callback]);
        } else {
            this.#events.set(eventName, [callback]);
        }
    }

    invoke(eventName, params = undefined) {
        const callbacks = this.#events.get(eventName);
        for (const callback of callbacks) {
            try {
                callback(params);
            } catch (e) {
                console.error(e);
            }
        }
    }
}

const eventBus = new EventBus();

export { eventBus };
