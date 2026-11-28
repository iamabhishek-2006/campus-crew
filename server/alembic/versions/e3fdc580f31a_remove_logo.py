"""remove logo

Revision ID: e3fdc580f31a
Revises: 2108a8120950
Create Date: 2026-10-30 22:23:55.620294

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'e3fdc580f31a'
down_revision: Union[str, Sequence[str], None] = '2108a8120950'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.drop_column("colleges", "logo")


def downgrade() -> None:
    """Downgrade schema."""
    sa.Column("logo", sa.String(), nullable=True)
