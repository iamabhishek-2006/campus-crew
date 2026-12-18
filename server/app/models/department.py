import uuid
from app.models.base import Base
from sqlalchemy.orm import Mapped,mapped_column,relationship
from sqlalchemy import Uuid, String,ForeignKey,UniqueConstraint
from typing import TYPE_CHECKING

if TYPE_CHECKING:
  from app.models import College, Course, Teacher

class Department(Base):

  __tablename__="departments"

  __table_args__=(
    UniqueConstraint("name","college_id", name="uq_departments_college_name"),
  )

  id: Mapped[uuid.UUID] = mapped_column(Uuid(as_uuid=True), 
    primary_key=True,
    default=uuid.uuid4
  )    

  name:Mapped[str]=mapped_column(String(200),nullable=False)

  college_id:Mapped[str]=mapped_column(ForeignKey("colleges.id"),nullable=False)

  college:Mapped["College"]=relationship("College",back_populates="departments")

  courses:Mapped[list["Course"]]=relationship("Course",back_populates="department")

  teachers:Mapped[list["Teacher"]]=relationship("Teacher",back_populates="department")






  

  
    
  