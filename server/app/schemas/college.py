from pydantic import BaseModel, field_validator, EmailStr, Field
from uuid import UUID

class CreateDepartment(BaseModel):
  name: str = Field(min_length=3, max_length=150)

  @field_validator(
    "name",
    mode="before"
  )
  @classmethod
  def remove_whitespace(cls, value):
    value = value.strip()
    if not value:
      raise ValueError("This field is required!")
    return value

class CreateTeacher(BaseModel):
  name: str = Field(min_length=3, max_length=100)
  email: EmailStr
  password: str = Field(min_length=8, max_length=50)
  confirm_password: str = Field(min_length=8, max_length=50)
  employee_id: str
  designation: str = Field(min_length=3, max_length=100)
  department_id: UUID

  @field_validator(
    "name",
    "email",
    "password",
    "confirm_password",
    "designation",
    "department_id",
    mode="before"
  )
  @classmethod
  def remove_whitespace(cls, value):
    value = value.strip()
    if not value:
      raise ValueError("This field is required!")
    return value
@field_validator("password","confirm_password",mode="before")
@classmethod
def validate_password(cls,value:str)->str:
  if not any(char.isupper() for char in value):
    raise ValueError("Password must-contain an uppercase letter")

  if not any(char.isdigit() for char in value):
    raise ValueError("Password must contain a number")
  return value

class CreateCourse(BaseModel):
  name: str = Field(min_length=3, max_length=100)
  duration:str
  department_id:UUID

  @field_validator(
    "name",
    "duration",
    "department_id",
    mode="before"
  )
  @classmethod
  def remove_whitespace(cls, value):
    value = value.strip()
    if not value:
      raise ValueError("This field is required!")
    return value

class CreateStudent(BaseModel):
  name:str=Field(min_length=3,max_length=100)
  email:EmailStr
  password:str=Field(min_length=8,max_length=50)
  confirm_password: str = Field(min_length=8, max_length=50)
  roll_number: str
  semester: str
  course_id: UUID

@field_validator(
  "name",
  "email",
  "password",
  "confirm_password",
  "roll_number",
  "semester",
  "course_id",
  mode="before"
)

@classmethod
def remove_whitespace(cls, value):
    value = value.strip()
    if not value:
      raise ValueError("This field is required!")
    return value

@field_validator("password", "confirm_password", mode="before")
@classmethod
def validate_password(cls, value: str) -> str:
  if not any(char.isupper() for char in value):
    raise ValueError("Password must contain an uppercase letter")
  if not any(char.isdigit() for char in value):
    raise ValueError("Password must contain a number")
  return value
