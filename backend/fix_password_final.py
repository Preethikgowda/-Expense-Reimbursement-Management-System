#!/usr/bin/env python3
"""
Generate correct password hash and update database
"""
import sys
import os

# Add the project to path
sys.path.insert(0, 'C:\\Users\\PREETHI\\Desktop\\capston\\expense-reimbursement-systemfinal')

# Now import
from src.utils.security import get_password_hash
from sqlalchemy import create_engine, text

password = "test@123"
hashed = get_password_hash(password)

print("=" * 80)
print("PASSWORD HASH GENERATOR")
print("=" * 80)
print(f"\nPassword: {password}")
print(f"Hash:     {hashed}\n")

# Update database
try:
    DATABASE_URL = "postgresql://expense_user:expense_password@localhost:5432/expense_db"
    engine = create_engine(DATABASE_URL)
    
    with engine.connect() as connection:
        # Update the password
        update_query = text("""
            UPDATE users 
            SET hashed_password = :hashed_password
            WHERE email = 'employeea@expensesystem.com'
        """)
        
        connection.execute(update_query, {"hashed_password": hashed})
        connection.commit()
        
        # Verify
        verify_query = text("""
            SELECT id, email, username, role, is_active, account_status, 
                   LEFT(hashed_password, 20) as password_preview
            FROM users 
            WHERE email = 'employeea@expensesystem.com'
        """)
        
        result = connection.execute(verify_query).fetchone()
        print("\n✅ Password updated successfully!")
        print(f"\nUser details:")
        print(f"  ID: {result[0]}")
        print(f"  Email: {result[1]}")
        print(f"  Username: {result[2]}")
        print(f"  Role: {result[3]}")
        print(f"  Active: {result[4]}")
        print(f"  Status: {result[5]}")
        print(f"  Hash Preview: {result[6]}...")
        print("\n" + "=" * 80)
        print("✅ Ready to login with: test@123")
        print("=" * 80)

except Exception as e:
    print(f"❌ Error: {e}")
    import traceback
    traceback.print_exc()
    sys.exit(1)
