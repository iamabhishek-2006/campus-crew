from fastapi import APIRouter
from app.handlers.teacher import list_teachers
from app.handlers.department import list_department, create_department
from app.handlers.teacher import list_teachers , create_teacher
from app.handlers.course import create_course,list_courses
from app.handlers.student import create_student,list_students

router=APIRouter(prefix="/college")


router.get("/departments")(list_department)
router.post("/department")(create_department)

router.get("/teachers")(list_teachers)
router.post("/teacher")(create_teacher)

router.get("/courses")(list_courses)
router.post("/course")(create_course)

router.post("/student")(create_student)

router.get("/students")(list_students)

