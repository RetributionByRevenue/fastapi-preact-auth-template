
from fastapi import APIRouter, Response, Request, Form, HTTPException
from fastapi.responses import RedirectResponse, JSONResponse
import os
from models.books_service import BooksService

router = APIRouter()

root = os.path.dirname(os.path.abspath(__file__))
books_service = BooksService()

# User credentials dictionary
users = {
    "mark": "pass123",
    "luke": "pass456"
}

# Simple session store (in production, use Redis or database)
active_sessions = set()
# Store session to username mapping
session_users = {}

@router.get("/")
async def main(request: Request):
    # Check if user is authenticated
    session_id = request.cookies.get("session_id")
    if not session_id or session_id not in active_sessions:
        return RedirectResponse(url="/login", status_code=302)
    
    with open(os.path.join(root, '..', 'views', 'index.html')) as fh:
        data = fh.read()
    return Response(content=data, media_type="text/html")

@router.get("/login")
async def login_page():
    with open(os.path.join(root, '..', 'views', 'login.html')) as fh:
        data = fh.read()
    return Response(content=data, media_type="text/html")

@router.post("/login")
async def login(username: str = Form(...), password: str = Form(...)):
    if username in users and users[username] == password:
        # Create session
        session_id = f"session_{username}_{hash(username + password)}"
        active_sessions.add(session_id)
        session_users[session_id] = username
        
        # Redirect to main page with session cookie
        response = RedirectResponse(url="/", status_code=302)
        response.set_cookie(key="session_id", value=session_id, httponly=True)
        return response
    else:
        # Invalid credentials - redirect back to login with error
        return RedirectResponse(url="/login?error=1", status_code=302)

@router.get("/api/user")
async def get_current_user(request: Request):
    session_id = request.cookies.get("session_id")
    if session_id and session_id in active_sessions:
        username = session_users.get(session_id)
        if username:
            return JSONResponse({"username": username, "authenticated": True})
    
    return JSONResponse({"authenticated": False}, status_code=401)

@router.post("/books")
async def add_book(request: Request, book_name: str = Form(...)):
    # Check if user is authenticated
    session_id = request.cookies.get("session_id")
    if not session_id or session_id not in active_sessions:
        return RedirectResponse(url="/login", status_code=302)
    
    # Add book using the service
    books_service.add_book(book_name)
    
    return RedirectResponse(url="/", status_code=302)

@router.get("/api/books")
async def get_books(request: Request):
    # Check if user is authenticated
    session_id = request.cookies.get("session_id")
    if not session_id or session_id not in active_sessions:
        return JSONResponse({"error": "Not authenticated"}, status_code=401)
    
    # Get books using the service
    books = books_service.get_all_books()
    
    return JSONResponse({"books": books})

@router.get("/logout")
async def logout(request: Request):
    session_id = request.cookies.get("session_id")
    if session_id and session_id in active_sessions:
        active_sessions.remove(session_id)
        session_users.pop(session_id, None)
    
    response = RedirectResponse(url="/login", status_code=302)
    response.delete_cookie(key="session_id")
    return response
