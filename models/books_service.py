import shelve
import uuid
from typing import List, Dict, Any, Optional


class BooksService:
    def __init__(self, db_path: str = 'books.db'):
        self.db_path = db_path
    
    def add_book(self, book_name: str) -> str:
        """Add a new book to the database and return the book ID."""
        with shelve.open(self.db_path) as shelf:
            book_id = str(uuid.uuid4())
            shelf[book_id] = book_name
            return book_id
    
    def get_all_books(self) -> List[Dict[str, Any]]:
        """Retrieve all books from the database."""
        books = []
        try:
            with shelve.open(self.db_path) as shelf:
                for book_id, book_name in shelf.items():
                    books.append({"id": book_id, "name": book_name})
        except Exception as e:
            print(f"Error reading books: {e}")
        return books