"""
uvicorn api.main:app --reload --port 5723
"""
from fastapi import FastAPI, Request
import requests
import uvicorn

from .routers import ask
app = FastAPI()
PORT = 5723


app.include_router(ask, prefix="/ask")
@app.get("/")
async def root():
    return "Server ready"


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=PORT)
