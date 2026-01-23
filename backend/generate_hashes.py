"""
Password Hash Generator for Database Insertion
Use this script to generate bcrypt hashes for user passwords
Passwords are hashed the same way your application does it
"""

from passlib.context import CryptContext

# Initialize the password context (SAME as in your application)
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

print("=" * 100)
print("🔐 BCRYPT PASSWORD HASH GENERATOR FOR DATABASE INSERTION")
print("=" * 100)
print()
print("📌 INSTRUCTIONS FOR YOUR FRIEND:")
print("=" * 100)
print("""
1. Type a username (or just press Enter to see example hashes)
2. Type the password for that user
3. The script will generate the bcrypt hash
4. Copy the hash and paste it in the 'hashed_password' column in pgAdmin

Example:
Username: john_doe
Password: SecurePass123
Hashed:   $2b$12$aBcDeFgHiJkLmNoPqRsTuVwXyZ1234567890...
""")
print("=" * 100)
print()

# Option 1: Generate hashes interactively
def interactive_hash_generator():
    print("🔐 INTERACTIVE MODE")
    print("-" * 100)
    
    while True:
        username = input("\nEnter username (or 'quit' to exit): ").strip()
        
        if username.lower() == 'quit':
            print("\n✅ Hash generator closed.")
            break
        
        if not username:
            print("⚠️  Username cannot be empty!")
            continue
        
        password = input(f"Enter password for '{username}': ").strip()
        
        if not password:
            print("⚠️  Password cannot be empty!")
            continue
        
        hashed = pwd_context.hash(password)
        
        print()
        print("✅ GENERATED HASH:")
        print("-" * 100)
        print(f"Username:        {username}")
        print(f"Password:        {password}")
        print(f"Hashed Password: {hashed}")
        print("-" * 100)
        print("📋 SQL INSERT snippet:")
        print(f"INSERT INTO users (username, hashed_password, ...) VALUES ('{username}', '{hashed}', ...);")
        print()


# Option 2: Pre-defined hashes for common test users
def generate_predefined_hashes():
    print("📋 PRE-DEFINED TEST USERS")
    print("=" * 100)
    print()
    
    test_users = {
        "admin": "admin123",
        "manager": "manager123",
        "hr": "hr123",
        "finance": "finance123",
        "employee": "employee123",
        "employee_a": "employee_a123",
        "employee_b": "employee_b123",
        "test_user": "test123",
        "demo_user": "demo123"
    }
    
    print("Generating hashes for test users...\n")
    
    hashes = {}
    for username, password in test_users.items():
        hashed = pwd_context.hash(password)
        hashes[username] = hashed
        print(f"✅ {username:<20} → Password: {password:<20}")
        print(f"   Hash: {hashed}\n")
    
    print("\n" + "=" * 100)
    print("📋 SQL INSERT STATEMENT (COPY & PASTE READY)")
    print("=" * 100)
    print()
    
    sql_template = """
-- Template: Adjust email, full_name, employee_id, role, grade, department as needed
-- Then copy and paste into pgAdmin SQL query tool

INSERT INTO users (email, username, full_name, employee_id, hashed_password, role, grade, department, is_active, can_claim_expenses, created_at) 
VALUES
(
    'testuser@expensesystem.com',
    'test_user',
    'Test User',
    'EMP999',
    '{test_user_hash}',
    'EMPLOYEE',
    'A',
    'Operations',
    true,
    true,
    NOW()
),
(
    'demouser@expensesystem.com',
    'demo_user',
    'Demo User',
    'EMP998',
    '{demo_user_hash}',
    'EMPLOYEE',
    'B',
    'Sales',
    true,
    true,
    NOW()
);
"""
    
    print(sql_template.format(
        test_user_hash=hashes.get('test_user', ''),
        demo_user_hash=hashes.get('demo_user', '')
    ))
    
    return hashes


# Option 3: Single hash generator
def generate_single_hash():
    print("🔐 GENERATE SINGLE HASH")
    print("-" * 100)
    print()
    
    username = input("Enter username: ").strip()
    password = input("Enter password: ").strip()
    
    if not username or not password:
        print("❌ Username and password cannot be empty!")
        return
    
    hashed = pwd_context.hash(password)
    
    print()
    print("✅ RESULT:")
    print("-" * 100)
    print(f"Username:        {username}")
    print(f"Password:        {password}")
    print(f"Hashed Password: {hashed}")
    print("-" * 100)
    print()
    print("📋 Use this in your SQL INSERT:")
    print(f"'{hashed}'")
    print()


# Main menu
def main():
    while True:
        print("\n" + "=" * 100)
        print("CHOOSE AN OPTION:")
        print("=" * 100)
        print("1️⃣  Interactive Mode (Generate hashes one by one)")
        print("2️⃣  View Pre-defined Test User Hashes")
        print("3️⃣  Generate Single Hash")
        print("4️⃣  Exit")
        print()
        
        choice = input("Enter your choice (1-4): ").strip()
        
        if choice == "1":
            interactive_hash_generator()
        elif choice == "2":
            generate_predefined_hashes()
        elif choice == "3":
            generate_single_hash()
        elif choice == "4":
            print("\n✅ Goodbye!")
            break
        else:
            print("❌ Invalid choice. Please enter 1, 2, 3, or 4.")


if __name__ == "__main__":
    main()