from app.dependencies.get_db import DbSession
from app.models.user import User

from fastapi import Depends
from app.utils.exceptions import handle_exception
from fastapi import HTTPException
from pwdlib import PasswordHash
from app.models.enums import UserRole
from sqlalchemy import select
from app.schemas.college import CreateStudent
from app.models import User, Course, Student
from app.dependencies.auth import required_roles
from sqlalchemy.orm import joinedload

password_hash=PasswordHash.recommended()

def create_student(
  db:DbSession,
  body: CreateStudent,
  user: User = Depends(required_roles(UserRole.Owner, UserRole.Teacher))
):
  try:
    if body.password != body.confirm_password:
      raise HTTPException(
        status_code=400,
        detail="Password do not match!"
      )

    course = db.scalar(
      select(Course).where(
        Course.id == body.course_id, 
        Course.college_id == user.college_id
      )
    )
    if course is None:
      raise HTTPException(
        status_code=404,
        detail="Course not found!"
      )

    hashedPassword = password_hash.hash(body.password)

    newUser = User(
      name=body.name,
      email=body.email,
      password_hash=hashedPassword,
      college_id=user.college_id,
      role=UserRole.Student
    )
    db.add(newUser)
    db.flush()

    student = Student(
      roll_number=body.roll_number,
      semester=body.semester,
      user_id=newUser.id,
      course_id=body.course_id,
      college_id=user.college_id
    )
    db.add(student)
    db.commit()

    return { 
      "success": True, 
      "message": "Student created successfully!",
      "data": student
    }
  except Exception as exc:
    db.rollback()
    handle_exception(exc)

def list_students(db:DbSession,user:User=Depends(required_roles(UserRole.Owner))):
  try:

   students=db.scalars(select(Student).options(joinedload(Student.user).load_only(User.name, User.avatar, User.email , User.is_active),joinedload(Student.course).load_only(Course.name)).where(Student.college_id == user.college_id)).all()
   return {
     "success":True,
     "message":"Students fetched successfully",
     "data":students
   }

  except Exception as exc:
    db.rollback()
    handle_exception(exc)

