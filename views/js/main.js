import { h, render } from './libraries/preact-min.js'
import BookList from "./components/BookList.js"
import BookForm from "./components/BookForm.js"
import UserWelcome from "./components/UserWelcome.js"
import htm from './libraries/htm-min.js'

const html = htm.bind(h)

render(html`<${BookForm} />`, document.querySelector('#book-form-container'))
render(html`<${BookList} />`, document.querySelector('#book-list-container'))
render(html`<${UserWelcome} />`, document.querySelector('#user-welcome-container'))