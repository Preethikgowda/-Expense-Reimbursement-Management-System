"""Insert initial users into database"""
import psycopg2

conn = psycopg2.connect(
    host='localhost', 
    port=5432, 
    database='expense_db', 
    user='expense_user', 
    password='expense_password'
)
cursor = conn.cursor()

# Clear existing users first
cursor.execute("DELETE FROM users")
print("Cleared existing users...")

# Reset the ID sequence to start from 1
cursor.execute("ALTER SEQUENCE users_id_seq RESTART WITH 1")
print("Reset ID sequence to 1...")

cursor.execute("""
INSERT INTO users (
    email,
    username,
    full_name,
    employee_id,
    hashed_password,
    role,
    grade,
    department,
    is_active,
    can_claim_expenses,
    is_password_set,
    account_status,
    created_at
)
VALUES
(
    'employeea@expensesystem.com',
    'employee',
    'Employee User',
    'EMP005',
    '$2b$12$OyAqmXgidW2tF41EJaH7ZuxDZfkQWhBola8WQYJFtMFz4.nNxeSgu',
    'EMPLOYEE',
    'A',
    'Operations',
    true,
    true,
    true,
    'active',
    NOW()
),
(
    'manager@expensesystem.com',
    'manager',
    'Department Manager',
    'EMP002',
    '$2b$12$Pw5Ng41iLiJtpCy.R8wO..ZpC6dQ4PZIJUdMaZhdovy/sZHBmyYJS',
    'MANAGER',
    'C',
    'Operations',
    true,
    true,
    true,
    'active',
    NOW()
),
(
    'hr@expensesystem.com',
    'hr',
    'HR Manager',
    'EMP003',
    '$2b$12$zshqgV1F9.lpqxMB8B89S.V0Jh.kjSIXRUd7c9XhlXYop7z2qltZS',
    'HR',
    'C',
    'Human Resources',
    true,
    true,
    true,
    'active',
    NOW()
),
(
    'finance@expensesystem.com',
    'finance',
    'Finance Manager',
    'EMP004',
    '$2b$12$u67tUGyy84ZtkkwUTXKV9u2txxk/gdIP.QvieArTO7m4ho5haLSAy',
    'FINANCE',
    'C',
    'Finance',
    true,
    true,
    true,
    'active',
    NOW()
),
(
    'admin@expensesystem.com',
    'admin',
    'System Administrator',
    'EMP001',
    '$2b$12$gFmYcrYZzLeTHM0Q/FVpDOpIiLv0Vqs2Li77aTdP.pVUd7GHsNkGO',
    'ADMIN',
    'D',
    'IT',
    true,
    true,
    true,
    'active',
    NOW()
);
""")

conn.commit()
print('✅ 5 users inserted successfully!')

# Verify
cursor.execute('SELECT email, username, role FROM users ORDER BY id')
for row in cursor.fetchall():
    print(f'  - {row[0]} ({row[1]}) - {row[2]}')

cursor.close()
conn.close()
