from app.dependencies.get_db import DbSession
from app.schemas.college import CreateDepartment , CreateTeacher
from app.models.user import User
from fastapi import Depends
from app.dependencies.auth import get_current_user
from app.models.department import Department
from app.utils.exceptions import handle_exception
from app.models.teacher import Teacher
from fastapi import HTTPException
from pwdlib import PasswordHash
from app.models.enums import UserRole
from sqlalchemy import select
from app.schemas.college import CreateCourse , CreateStudent, CreateTeacher
from app.models import User, Department, Course, Teacher, Student
from app.dependencies.auth import required_roles

password_hash=PasswordHash.recommended()

def create_department(db:DbSession,body:CreateDepartment,user:User=Depends(required_roles(UserRole.Owner))):
    try:
     department= Department(
        name=body.name,
        college_id=user.college_id
     )

     department = db.scalar(
      select(Department).where(
        Department.id == body.department_id, 
        Department.college_id == user.college_id
      )
    )
     if department is None:
       raise HTTPException(
         status_code=404,
         detail="Department not found"
       )

     db.add(department)
     db.commit()

     return {"success":True,"message":"department created successfully","data":department}

    except Exception as exc:
        print(exc,"excution failed")
        db.rollback()
        handle_exception(exc)

def create_course(db:DbSession, body:CreateCourse,user:User=Depends(required_roles(UserRole.Owner))):
  try:
    department=db.scalar(select(Department).where(Department.id == body.department_id,Department.college_id == user.college_id))
    print(department,"department id is here")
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

def create_teacher(
    db:DbSession,
    body: CreateTeacher,
    user: User = Depends(required_roles(UserRole.Owner))
):
  try:
    if body.password != body.confirm_password:
      raise HTTPException(
        status_code=400,
        detail="Password do not match!"
      )

    department=db.scalar(select(Department).where(Department.id == body.department_id, Department.college_id == user.college_id))

    if department is None:
      raise HTTPException(
        status_code=404,
        detail="Department not found"
      )

    hashedPassword = password_hash.hash(body.password)
    newUser = User(
      name=body.name,
      email=body.email,
      password_hash=hashedPassword,
      college_id=user.college_id,
      role=UserRole.Teacher
    )
    db.add(newUser)
    db.flush()
    teacher = Teacher(
      employee_id=body.employee_id,
      designation=body.designation,
      user_id=newUser.id,
      department_id=body.department_id,
      college_id=user.college_id, # logged in user
    )
    db.add(teacher)
    db.commit()
    
    return { 
      "success": True, 
      "message": "Teacher created successfully!",
      "data":teacher
    }
  except Exception as exc:
    db.rollback()
    handle_exception(exc)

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