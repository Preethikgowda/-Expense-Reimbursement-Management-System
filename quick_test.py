"""Quick test of Finance approval"""
import requests

BASE_URL = "http://localhost:8000/api/v1"

# Login as Finance
print("1. Logging in as Finance...")
resp = requests.post(f"{BASE_URL}/auth/login", json={
    "username": "finance@expensesystem.com",
    "password": "Test@123"
})
print(f"   Status: {resp.status_code}")
if resp.status_code != 200:
    print(f"   Error: {resp.text}")
    exit(1)
    
token = resp.json()["access_token"]
user_data = resp.json()
print(f"   Logged in as: {user_data.get('username')} | Role: {user_data.get('role')}")

# Get pending approvals
print("\n2. Getting pending approvals for Finance...")
resp = requests.get(
    f"{BASE_URL}/approvals/pending",
    headers={"Authorization": f"Bearer {token}"}
)
print(f"   Status: {resp.status_code}")
data = resp.json()
print(f"   Count: {data.get('count', 0)}")

if data.get('count', 0) > 0:
    expense = data['expenses'][0]
    expense_id = expense['id']
    print(f"   First expense: ID={expense_id}, Status={expense.get('status')}")
    
    # Approve it
    print(f"\n3. Approving expense {expense_id}...")
    resp = requests.post(
        f"{BASE_URL}/approvals/{expense_id}/approve",
        headers={"Authorization": f"Bearer {token}"},
        json={"comments": "Approved by Finance test"}
    )
    print(f"   Status: {resp.status_code}")
    print(f"   Response: {resp.json()}")
else:
    print("   No pending expenses for Finance")
