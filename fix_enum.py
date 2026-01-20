import psycopg2

conn = psycopg2.connect(
    host='localhost', 
    port=5432, 
    database='expense_db', 
    user='expense_user', 
    password='expense_password'
)
cursor = conn.cursor()

# Add PENDING_FINANCE to enum if not exists
try:
    cursor.execute("ALTER TYPE expensestatus ADD VALUE IF NOT EXISTS 'PENDING_FINANCE'")
    conn.commit()
    print("Added PENDING_FINANCE to expensestatus enum")
except Exception as e:
    print(f"Error adding enum value: {e}")
    conn.rollback()

# Check current enum values
cursor.execute("""
    SELECT e.enumlabel 
    FROM pg_enum e 
    JOIN pg_type t ON e.enumtypid = t.oid 
    WHERE t.typname = 'expensestatus'
""")
print("Current expensestatus values:", [r[0] for r in cursor.fetchall()])

cursor.close()
conn.close()
