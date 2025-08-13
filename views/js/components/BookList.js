import { h } from '../libraries/preact-min.js'
import { useEffect, useState } from '../libraries/preact-min-hooks.js'
import htm from '../libraries/htm-min.js'
import { genericStore } from '../libraries/simple-store.js'

const html = htm.bind(h)

const BookList = () => {
    const [items, setItems] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    const fetchItems = async () => {
        try {
            const response = await fetch('/api/books')
            if (response.ok) {
                const data = await response.json()
                genericStore.setState({ items: data.books || [], isLoading: false })
            } else {
                genericStore.setState({ isLoading: false })
            }
        } catch (error) {
            console.error('Error loading books:', error)
            genericStore.setState({ isLoading: false })
        }
    }

    useEffect(() => {
        // Subscribe to store changes
        const unsubscribe = genericStore.subscribe((state) => {
            setItems(state.items)
            setIsLoading(state.isLoading)
        })

        // Initial fetch
        fetchItems()

        // Cleanup subscription on unmount
        return unsubscribe
    }, [])

    if (isLoading) {
        return html`<div>Loading...</div>`
    }

    if (items.length === 0) {
        return html`<div>No books found. Add some books above!</div>`
    }

    return html`
        <div>
            <h3>Your Books:</h3>
            <ul>
                ${items.map(item => html`
                    <li key=${item.id}>${item.name}</li>
                `)}
            </ul>
        </div>
    `
}

export default BookList