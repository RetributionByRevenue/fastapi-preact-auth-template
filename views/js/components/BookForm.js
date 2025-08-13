import { h } from '../libraries/preact-min.js'
import { useState } from '../libraries/preact-min-hooks.js'
import htm from '../libraries/htm-min.js'
import { genericStore } from '../libraries/simple-store.js'

const html = htm.bind(h)

const BookForm = () => {
    const [bookName, setBookName] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const addBook = async (bookName) => {
        try {
            const formData = new FormData()
            formData.append('book_name', bookName)
            
            const response = await fetch('/books', {
                method: 'POST',
                body: formData
            })
            
            if (response.ok) {
                // Add book to current state immediately
                const currentState = genericStore.getState()
                const newBook = { 
                    id: Date.now().toString(), 
                    name: bookName 
                }
                genericStore.setState({ 
                    items: [...currentState.items, newBook] 
                })
            }
        } catch (error) {
            console.error('Error adding book:', error)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!bookName.trim()) return
        
        setIsSubmitting(true)
        await addBook(bookName.trim())
        setBookName('') // Clear the form
        setIsSubmitting(false)
    }

    return html`
        <form onSubmit=${handleSubmit} style="margin-bottom: 30px; padding: 20px; background: #f8f9fa; border-radius: 8px;">
            <div style="margin-bottom: 15px;">
                <label for="book_name" style="display: block; margin-bottom: 5px; font-weight: bold;">Book Name:</label>
                <input 
                    type="text" 
                    id="book_name" 
                    name="book_name" 
                    required 
                    value=${bookName}
                    onInput=${(e) => setBookName(e.target.value)}
                    disabled=${isSubmitting}
                    style="width: 300px; padding: 8px; border: 1px solid #ddd; border-radius: 4px;"
                />
            </div>
            <button 
                type="submit" 
                disabled=${isSubmitting || !bookName.trim()}
                style="background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; opacity: ${isSubmitting || !bookName.trim() ? '0.6' : '1'};"
            >
                ${isSubmitting ? 'Adding...' : 'Add Book'}
            </button>
        </form>
    `
}

export default BookForm