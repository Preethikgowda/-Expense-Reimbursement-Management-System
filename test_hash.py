from passlib.context import CryptContext

pwd_context = CryptContext(schemes=['bcrypt'], deprecated='auto')

# Test the current hash
hashed_stored = '$2b$12$G2VKDoebc3cuSpereq6TAO9h0bdTSeO6yT73Kuej8JtbEhqA9I3bC'
password = 'admin123'

print(f"Hash length: {len(hashed_stored)}")
print(f"Hash: {hashed_stored}")
print(f"Password: {password}")

try:
    result = pwd_context.verify(password, hashed_stored)
    print(f"Verification result: {result}")
except Exception as e:
    print(f"Error during verification: {e}")
    import traceback
    traceback.print_exc()

# If it doesn't work, generate a new one
print("\nGenerating new hash...")
new_hash = pwd_context.hash(password)
print(f"New hash: {new_hash}")
print(f"New hash length: {len(new_hash)}")
