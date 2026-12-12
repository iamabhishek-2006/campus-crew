from enum import Enum

class UserRole(str, Enum):
  Owner = "Owner"
  Teacher = "Teacher"
  Student = "Student"