import os
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from controllers import web_controller

root = os.path.dirname(os.path.abspath(__file__))

app = FastAPI()

app.mount("/js", StaticFiles(directory=os.path.join(root, 'views', 'js')), name="js")
app.mount("/css", StaticFiles(directory=os.path.join(root, 'views', 'css')), name="css")

app.include_router(web_controller.router)
