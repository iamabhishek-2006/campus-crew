from fastapi import FastAPI , HTTPException
import uvicorn
import logging
from app.routes.base import router
from fastapi.exceptions import RequestValidationError
from app.utils.exceptions import http_exception_handler,request_validation_error, unexcepted_exception_handler 
from fastapi.middleware.cors import CORSMiddleware

logging.basicConfig(
   filename="exceptions.log"
)

app=FastAPI()

app.add_middleware(
   CORSMiddleware,
   allow_origins=["http://localhost:3000"],
   allow_methods=["*"],
   allow_headers=["*"]

)

app.add_exception_handler(
    RequestValidationError,
    request_validation_error
)

app.add_exception_handler(
   HTTPException,
   http_exception_handler
)

app.add_exception_handler(
   Exception,
   unexcepted_exception_handler
)

@app.get("/")
def root():
    return {"message":"Server is up!"}

app.include_router(router)

def start():
 uvicorn.run("app.main:app",port=5000,reload=True)

