import requests

# Test if backend is running
try:
    r = requests.get("http://localhost:8000/")
    print(f"Root endpoint: {r.status_code}")
except Exception as e:
    print(f"Root endpoint error: {e}")

# Test auth - login as manager
try:
    login_data = {"username": "manager@expensesystem.com", "password": "Test@123"}
    r = requests.post("http://localhost:8000/api/auth/login", data=login_data)
    print(f"Login status: {r.status_code}")
    if r.status_code == 200:
        token = r.json().get("access_token")
        print(f"Got token: {token[:50]}...")
        
        # Test pending approvals
        headers = {"Authorization": f"Bearer {token}"}
        r = requests.get("http://localhost:8000/api/approvals/pending", headers=headers)
        print(f"Pending approvals status: {r.status_code}")
        print(f"Response: {r.json()}")
        
        # If there are pending expenses, try to approve one
        expenses = r.json().get("expenses", [])
        if expenses:
            expense_id = expenses[0]["id"]
            print(f"\nTrying to approve expense ID: {expense_id}")
            r = requests.post(
                f"http://localhost:8000/api/approvals/{expense_id}/approve",
                headers=headers,
                json={"comments": "Approved via test"}
            )
            print(f"Approve status: {r.status_code}")
            print(f"Response: {r.text}")
        else:
            print("No pending expenses to approve")
    else:
        print(f"Login failed: {r.text}")
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
