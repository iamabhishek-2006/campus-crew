from app.dependencies.get_db import DbSession
from app.schemas.college import CreateDepartment 
from app.models.user import User

from fastapi import Depends
from app.models.department import Department
from app.utils.exceptions import handle_exception
from app.models.enums import UserRole
from sqlalchemy import select
from app.models import User, Department
from app.dependencies.auth import required_roles

def create_department(db:DbSession,body:CreateDepartment,user:User=Depends(required_roles(UserRole.Owner))):
    try:
     department= Department(
        name=body.name,
        college_id=user.college_id
     )

    #  department = db.scalar(
    #   select(Department).where(
    #     Department.id == body, 
    #     Department.college_id == user.college_id
    #   )
    # )
    #  if department is None:
    #    raise HTTPException(
    #      status_code=404,
    #      detail="Department not found"
    #    )

     db.add(department)
     db.commit()

     return {"success":True,"message":"department created successfully","data":department}

    except Exception as exc:
        db.rollback()
        handle_exception(exc)

def list_department(db:DbSession,user:User=Depends(required_roles(UserRole.Owner))):
  try:
    departments=db.scalars(select(Department).where(Department.college_id == user.college_id)).all()

    return {
      "success":True,
      "message":"Department fetched successfully!",
      "data":departments
    }
  except Exception as exc:
    db.rollback()
    handle_exception(exc)

