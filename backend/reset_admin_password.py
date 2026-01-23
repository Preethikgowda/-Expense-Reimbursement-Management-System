#!/usr/bin/env python3
"""Reset admin password to admin123"""

from passlib.context import CryptContext
from sqlalchemy import create_engine, text

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
password = "admin123"
hashed = pwd_context.hash(password)

print(f"Generated hash for 'admin123': {hashed}")

# Update database
db_url = "postgresql://expense_user:expense_password@postgres:5432/expense_db"
engine = create_engine(db_url)
with engine.connect() as conn:
    conn.execute(text(f"UPDATE users SET hashed_password = '{hashed}' WHERE username='admin'"))
    conn.commit()
    result = conn.execute(text("SELECT username, hashed_password FROM users WHERE username='admin'"))
    for row in result:
        print(f"✅ Updated: {row[0]} with hash: {row[1][:20]}...")

print("✅ Password reset complete!")
