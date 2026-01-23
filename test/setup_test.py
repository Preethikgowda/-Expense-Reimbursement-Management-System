import psycopg2
from datetime import datetime

conn = psycopg2.connect(
    host='localhost', 
    port=5432, 
    database='expense_db', 
    user='expense_user', 
    password='expense_password'
)
cursor = conn.cursor()

# Clear old data
cursor.execute('DELETE FROM audit_logs')
cursor.execute('DELETE FROM notifications')
cursor.execute('DELETE FROM approvals')
cursor.execute('DELETE FROM expenses')
print('Cleared old data')

# Create test expense
exp_num = 'EXP-20260118-TEST01'
cursor.execute("""
    INSERT INTO expenses (
        expense_number, employee_id, amount, currency, category, description,
        status, current_approver_level, expense_date, submitted_at, created_at,
        bill_file_path, bill_file_name, is_self_declaration
    ) VALUES (%s, 1, 5000, 'INR', 'TRAVEL', 'Business trip to Delhi', 
              'SUBMITTED', 'MANAGER', %s, %s, %s, 'uploads/r.pdf', 'r.pdf', false)
    RETURNING id
""", (exp_num, datetime.now(), datetime.now(), datetime.now()))

expense_id = cursor.fetchone()[0]
print(f'Created expense {expense_id}: {exp_num}')

# Create MANAGER approval (PENDING)
cursor.execute("""
    INSERT INTO approvals (expense_id, approver_id, level, status, created_at)
    VALUES (%s, 2, 'MANAGER', 'PENDING', %s)
""", (expense_id, datetime.now()))
print('Created MANAGER approval')

conn.commit()

print('')
print('=== FULL FLOW TEST ===')
print('1. Login as MANAGER: manager@expensesystem.com / Test@123')
print('   - Approve the expense -> It goes to Finance')
print('')
print('2. Login as FINANCE: finance@expensesystem.com / Test@123')
print('   - You will see manager-approved expense')
print('   - Approve it -> Employee gets final notification')
print('')
print('3. Login as EMPLOYEE: employeea@expensesystem.com / Test@123')
print('   - Check status - should be APPROVED')

cursor.close()
conn.close()
