from app.dependencies.get_db import DbSession
from app.models.user import User

from fastapi import Depends
from app.models.department import Department
from app.utils.exceptions import handle_exception
from fastapi import HTTPException
from pwdlib import PasswordHash
from app.models.enums import UserRole
from sqlalchemy import select
from app.schemas.college import CreateCourse 
from app.models import User, Department, Course
from app.dependencies.auth import required_roles
from sqlalchemy.orm import joinedload

password_hash=PasswordHash.recommended()


def create_course(db:DbSession, body:CreateCourse,user:User=Depends(required_roles(UserRole.Owner))):
  try:
    department=db.scalar(select(Department).where(Department.id == body.department_id,Department.college_id == user.college_id))

    if department is None:
      raise HTTPException(
        status_code=404,
        detail="Department not found"
      )

    course = Course(
      name=body.name,
      duration=body.duration,
      department_id=department.id,
      college_id=user.college_id
    )

    db.add(course)
    db.commit()

    return {"success":True, "message":"Course created successfully","data":course}

  except Exception as exc:
    db.rollback()
    handle_exception(exc)


def list_courses(db:DbSession,user:User=Depends(required_roles(UserRole.Owner))):
  try:
    courses=db.scalars(select(Course).options(joinedload(Course.department).load_only(Department.name)).where(Course.college_id == user.college_id)).all()

    return {
      "success":True,
       "message":"Courses fetched successfully",
       "data":courses
    }

  except Exception as exc:
    db.rollback()
    handle_exception(exc)




