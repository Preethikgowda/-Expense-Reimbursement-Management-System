"""Fix user login issue - Reset password"""
import psycopg2
from src.utils.security import get_password_hash

# Connect to database (using localhost since we're outside Docker)
conn = psycopg2.connect(
    host="localhost",
    port=5432,
    database="expense_db",
    user="expense_user",
    password="expense_password"
)
cursor = conn.cursor()

# Set a known password
new_password = "Password123"
new_hash = get_password_hash(new_password)

cursor.execute("""
    UPDATE users 
    SET hashed_password = %s,
        is_active = TRUE,
        is_password_set = TRUE,
        account_status = 'active'
    WHERE email = 'preethikgowda26@gmail.com'
""", (new_hash,))
conn.commit()

print(f"✅ Password reset for preethikgowda26@gmail.com")
print(f"   New password: {new_password}")
print(f"   Now try logging in!")

cursor.close()
conn.close()
