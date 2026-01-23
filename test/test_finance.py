import requests

# Test Finance login and approval
try:
    # Login as Finance
    login_data = {"username": "finance@expensesystem.com", "password": "Test@123"}
    r = requests.post("http://localhost:8000/api/auth/login", data=login_data)
    print(f"Finance Login status: {r.status_code}")
    
    if r.status_code == 200:
        token = r.json().get("access_token")
        headers = {"Authorization": f"Bearer {token}"}
        
        # Get pending approvals for Finance
        r = requests.get("http://localhost:8000/api/approvals/pending", headers=headers)
        print(f"Finance Pending approvals: {r.status_code}")
        expenses = r.json().get("expenses", [])
        print(f"Pending expenses for Finance: {len(expenses)}")
        
        if expenses:
            for exp in expenses:
                print(f"  - ID: {exp['id']}, Number: {exp['expense_number']}, Status: {exp['status']}")
            
            # Approve the first one
            expense_id = expenses[0]["id"]
            print(f"\nFinance approving expense ID: {expense_id}")
            r = requests.post(
                f"http://localhost:8000/api/approvals/{expense_id}/approve",
                headers=headers,
                json={"comments": "Finance approved"}
            )
            print(f"Finance Approve status: {r.status_code}")
            print(f"Response: {r.text}")
        else:
            print("No pending expenses for Finance")
    else:
        print(f"Finance login failed: {r.text}")
        
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
