#!/usr/bin/env python3
"""
Setup Employee Login - Create/Update employee account with correct credentials
"""

import sys
from passlib.context import CryptContext
from sqlalchemy import create_engine, text
from src.config.settings import settings

# Initialize password context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Generate hash for "test@123"
password = "test@123"
hashed_password = pwd_context.hash(password)

print("=" * 80)
print("EMPLOYEE LOGIN SETUP")
print("=" * 80)
print(f"\n📝 Password: {password}")
print(f"🔐 Hashed:   {hashed_password}")

# Connect to database
try:
    engine = create_engine(settings.DATABASE_URL)
    
    with engine.connect() as connection:
        # First, check if employee exists
        query = text("""
            SELECT id, email, username, hashed_password 
            FROM users 
            WHERE email = 'employeea@expensesystem.com'
            LIMIT 1
        """)
        
        result = connection.execute(query).fetchone()
        
        if result:
            print(f"\n✅ Employee account exists!")
            print(f"   Email: employeea@expensesystem.com")
            print(f"   Current Hash: {result[3][:50]}...")
            
            # Update with correct hash
            update_query = text("""
                UPDATE users 
                SET hashed_password = :hashed_password,
                    is_active = true,
                    is_password_set = true,
                    account_status = 'active'
                WHERE email = 'employeea@expensesystem.com'
            """)
            connection.execute(update_query, {"hashed_password": hashed_password})
            connection.commit()
            print(f"\n✅ Password updated successfully!")
            
        else:
            print(f"\n❌ Employee 'employeea@expensesystem.com' not found.")
            print(f"\n📌 Creating new employee account...")
            
            # Create new employee
            insert_query = text("""
                INSERT INTO users (
                    email, 
                    username, 
                    full_name, 
                    employee_id, 
                    hashed_password, 
                    role, 
                    grade, 
                    department, 
                    phone,
                    is_active, 
                    can_claim_expenses,
                    is_password_set,
                    account_status,
                    created_at
                ) 
                VALUES (
                    'employeea@expensesystem.com',
                    'employeea',
                    'Employee A',
                    'EMPA001',
                    :hashed_password,
                    'employee',
                    'C',
                    'Sales',
                    '+91-9999999997',
                    true,
                    true,
                    true,
                    'active',
                    NOW()
                )
            """)
            
            connection.execute(insert_query, {"hashed_password": hashed_password})
            connection.commit()
            print(f"\n✅ Employee account created successfully!")
    
    print("\n" + "=" * 80)
    print("✅ Setup Complete!")
    print("=" * 80)
    print(f"\n🔐 You can now login with:")
    print(f"   Email/Username: employeea@expensesystem.com")
    print(f"   Password: {password}")
    print()

except Exception as e:
    print(f"\n❌ Error: {e}")
    sys.exit(1)
