from app.models.base import Base
import uuid
from sqlalchemy.orm import Mapped ,mapped_column , relationship
from sqlalchemy import Uuid , String,DateTime , UniqueConstraint , ForeignKey
from datetime import datetime,timezone
from typing import TYPE_CHECKING


from app.models.file import File

if TYPE_CHECKING:
 from app.models import User , Student, Teacher, Department ,Course

class College(Base):  
    __tablename__ = "colleges"

    __table_args__=(
       UniqueConstraint("email",name="uq_college_email"),
       UniqueConstraint("slug",name="uq_college_slug"),
       UniqueConstraint("short_name",name="uq_colleges_short_name")
    )


    id:Mapped[uuid.UUID]=mapped_column(
        Uuid(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )
    name:Mapped[str]=mapped_column(
        String(150),
        nullable=False
    )

    short_name:Mapped[str]=mapped_column(String(25),nullable=False)
    slug:Mapped[str]=mapped_column( String(150),index=True, nullable=False)

    email:Mapped[str]=mapped_column(String(100),index=True,nullable=False)

    website:Mapped[str]=mapped_column(String(150),nullable=True)

    phone:Mapped[str]=mapped_column(String(15),nullable=True)

    address:Mapped[str]=mapped_column(String(200),nullable=True)

    city:Mapped[str]=mapped_column(String(30),nullable=True)

    state:Mapped[str]=mapped_column(String(30),nullable=True)

    ownerName:Mapped[str]=mapped_column(String(100),nullable=True)

    ownerEmail:Mapped[str]=mapped_column(String(100),nullable=True)

    logo_file_id: Mapped[str] = mapped_column(ForeignKey("files.id"), nullable=False)
    id_proof_file_id: Mapped[str] = mapped_column(ForeignKey("files.id"), nullable=False)
    
    logo_file: Mapped["File"] = relationship("File", foreign_keys=[logo_file_id])
    id_proof_file: Mapped["File"] = relationship("File", foreign_keys=[id_proof_file_id])

    created_at:Mapped[datetime]=mapped_column(
        DateTime(timezone=True),
        default=lambda:datetime.now(timezone.utc))

    updated_at:Mapped[datetime]=mapped_column(
        DateTime(timezone=True),
        default=lambda:datetime.now(timezone.utc),
        nullable=False)

    users:Mapped[list["User"]]=relationship("User",back_populates="college")
    students:Mapped[list["Student"]]=relationship("Student",back_populates="college")
    departments:Mapped[list["Department"]]=relationship("Department",back_populates="college")
    teachers:Mapped[list["Teacher"]]=relationship("Teacher",back_populates="college")

    courses:Mapped[list["Course"]]=relationship("Course",back_populates="college")
    