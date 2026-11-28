from fastapi import APIRouter
from app.routes.auth import router as auth_routes

router=APIRouter(prefix="/api/v1")

router.include_router(
    auth_routes
)

# @router.post("/register-college")
# def registerCollege():
#     return {"message":"college register successfully"}