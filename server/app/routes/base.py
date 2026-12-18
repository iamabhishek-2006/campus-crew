from fastapi import APIRouter
from app.routes.auth import router as auth_routes
from app.routes.college import router as college_router

router=APIRouter(prefix="/api/v1")

router.include_router(
    auth_routes
)

router.include_router(college_router)

# @router.post("/register-college")
# def registerCollege():
#     return {"message":"college register successfully"}