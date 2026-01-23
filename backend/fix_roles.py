"""Fix user roles to match Python enum (lowercase)"""
import psycopg2

conn = psycopg2.connect(
    host='localhost', 
    port=5432, 
    database='expense_db', 
    user='expense_user', 
    password='expense_password'
)
c = conn.cursor()

# First check the PostgreSQL enum values
c.execute("SELECT enumlabel FROM pg_enum WHERE enumtypid = (SELECT oid FROM pg_type WHERE typname = 'userrole')")
print("PostgreSQL userrole enum values:")
for row in c.fetchall():
    print(f"  - {row[0]}")

# Check current user roles
c.execute('SELECT id, email, role FROM users')
print("\nCurrent users:")
for row in c.fetchall():
    print(f"  ID={row[0]}, Email={row[1]}, Role='{row[2]}'")

# The issue: DB has UPPERCASE (FINANCE) but Python enum expects lowercase (finance)
# Need to add lowercase values to the enum OR convert existing values

# Let's update the existing data to lowercase
updates = [
    ("UPDATE users SET role = 'employee' WHERE role = 'EMPLOYEE'", 'EMPLOYEE -> employee'),
    ("UPDATE users SET role = 'manager' WHERE role = 'MANAGER'", 'MANAGER -> manager'),
    ("UPDATE users SET role = 'finance' WHERE role = 'FINANCE'", 'FINANCE -> finance'),
    ("UPDATE users SET role = 'hr' WHERE role = 'HR'", 'HR -> hr'),
    ("UPDATE users SET role = 'admin' WHERE role = 'ADMIN'", 'ADMIN -> admin'),
]

print("\nUpdating roles to lowercase...")
for sql, desc in updates:
    try:
        c.execute(sql)
        if c.rowcount > 0:
            print(f"  {desc}: {c.rowcount} rows updated")
    except Exception as e:
        print(f"  {desc}: Error - {e}")

conn.commit()

# Verify
c.execute('SELECT id, email, role FROM users')
print("\nUpdated users:")
for row in c.fetchall():
    print(f"  ID={row[0]}, Email={row[1]}, Role='{row[2]}'")

conn.close()
print("\nDone!")
