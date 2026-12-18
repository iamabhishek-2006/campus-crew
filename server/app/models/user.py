import uuid
from app.models.base import Base
from datetime import datetime,timezone
from typing import TYPE_CHECKING
from sqlalchemy.orm import Mapped,mapped_column ,relationship
from sqlalchemy import Uuid ,String , DateTime , ForeignKeyConstraint, UniqueConstraint , Boolean , Enum
import sqlalchemy as sa
from app.models.enums import UserRole

if TYPE_CHECKING:
    from app.models import College,Student, Teacher

class User(Base):
    __tablename__= "users"

    __table_args__= (
       UniqueConstraint("email",name="uq_users_email"),
       ForeignKeyConstraint(["college_id"],["colleges.id"],"fk_users_college_Id")
    )

    id:Mapped[uuid.UUID]=mapped_column(Uuid(as_uuid=True),primary_key=True,default=uuid.uuid4)

    name:Mapped[str]=mapped_column(String(150),nullable=False)

    email:Mapped[str]=mapped_column(String(100),index=True,nullable=False)

    password_hash:Mapped[str]=mapped_column(String,nullable=False)

    role: Mapped["UserRole"] = mapped_column(Enum(UserRole, native_enum=False), nullable=False)   
    avatar: Mapped[str] = mapped_column(String, nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, server_default=sa.true())

    created_at:Mapped[datetime]=mapped_column(DateTime(timezone=True),default=lambda:datetime.now(timezone.utc),nullable=False)

    updated_at:Mapped[datetime]=mapped_column(DateTime(timezone=True),default=lambda:datetime.now(timezone.utc),nullable=False)

    college_id:Mapped[uuid.UUID]=mapped_column(Uuid(as_uuid=True),nullable=False)
    
    college:Mapped["College"] = relationship("College",back_populates="users")

    student_profile:Mapped["Student | None "]=relationship("Student",back_populates="user")
    teacher_profile:Mapped["Teacher | None "]=relationship("Teacher",back_populates="user")
    
