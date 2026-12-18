from fastapi import APIRouter
from app.handlers.college import create_department,create_teacher, create_course , create_student

router=APIRouter(prefix="/college")

router.post("/department")(create_department)
router.post("/teacher")(create_teacher)
router.post("/course")(create_course)
router.post("/student")(create_student)



