/**
 * Simple Store - Lightweight state management for Preact
 * A minimal alternative to complex state management libraries
 */

export class SimpleStore {
    constructor(initialState = {}) {
        this.state = initialState
        this.listeners = []
    }

    /**
     * Get the current state
     * @returns {Object} Current state
     */
    getState() {
        return this.state
    }

    /**
     * Update the state and notify all listeners
     * @param {Object} newState - Partial state to merge with current state
     */
    setState(newState) {
        this.state = { ...this.state, ...newState }
        this.listeners.forEach(listener => listener(this.state))
    }

    /**
     * Subscribe to state changes
     * @param {Function} listener - Function called when state changes
     * @returns {Function} Unsubscribe function
     */
    subscribe(listener) {
        this.listeners.push(listener)
        
        // Return unsubscribe function
        return () => {
            const index = this.listeners.indexOf(listener)
            if (index > -1) {
                this.listeners.splice(index, 1)
            }
        }
    }

    /**
     * Reset the store to initial state
     * @param {Object} initialState - New initial state (optional)
     */
    reset(initialState = {}) {
        this.state = initialState
        this.listeners.forEach(listener => listener(this.state))
    }

    /**
     * Get the number of active listeners
     * @returns {Number} Number of listeners
     */
    getListenerCount() {
        return this.listeners.length
    }
}

/**
 * Create a new store instance
 * @param {Object} initialState - Initial state for the store
 * @returns {SimpleStore} New store instance
 */
export function createStore(initialState = {}) {
    return new SimpleStore(initialState)
}

// Create and export a generic store instance
export const genericStore = createStore({
    items: [],
    isLoading: true
})

export default SimpleStore