# from sqlalchemy import text

# with engine.connect() as conn:
#     conn.execute(text("SELECT 1"))

# print("Database connection successful")


from sqlalchemy import text
from app.database.engine import engine

try:
    with engine.connect() as connection:
        result = connection.execute(text("SELECT version()"))
        print("Database Connected Successfully!")
        print(result.fetchone()[0])

except Exception as e:
    print("Database Connection Failed!")
    print(e)