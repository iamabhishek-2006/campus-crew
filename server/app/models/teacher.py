import uuid
from app.models.base import Base
from sqlalchemy.orm import Mapped ,mapped_column , relationship
from sqlalchemy import Uuid, String, DateTime , ForeignKey,UniqueConstraint
import uuid
from datetime import datetime,timezone

from datetime import datetime, timezone
from typing import TYPE_CHECKING

if TYPE_CHECKING:
  from app.models import College , User, Department
 
class Teacher(Base):
    __tablename__="teachers"

    __table_args__ = (
    UniqueConstraint("employee_id", "college_id", name="uq_teachers_college_employee"),
  )

    id: Mapped[uuid.UUID] = mapped_column(Uuid(as_uuid=True), primary_key=True,default=uuid.uuid4)    
    employee_id:Mapped[str]=mapped_column(String,nullable=False)
    designation: Mapped[str] = mapped_column(String, nullable=False)
    joining_date:Mapped[datetime]=mapped_column(DateTime(timezone=True),nullable=False,default=lambda:datetime.now(timezone.utc))

    user_id:Mapped[uuid.UUID] = mapped_column(ForeignKey("users.id"), nullable=False)
    department_id: Mapped[str] = mapped_column(ForeignKey("departments.id"), nullable=False)
    college_id:Mapped[uuid.UUID] = mapped_column(ForeignKey("colleges.id"),nullable=False)

    user:Mapped["User"]=relationship("User",back_populates="teacher_profile")
    department:Mapped["Department"]=relationship("Department",back_populates="teachers")
    college:Mapped["College"]=relationship("College",back_populates="teachers")





