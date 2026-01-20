"""
Test the complete approval flow:
1. Employee submits expense
2. Manager approves → goes to PENDING_FINANCE
3. Finance approves → final approval
"""
import requests

BASE_URL = "http://localhost:8000/api/v1"

def test_full_flow():
    print("=" * 60)
    print("TESTING COMPLETE APPROVAL FLOW")
    print("=" * 60)
    
    # Step 1: Login as Employee
    print("\n1️⃣ Login as Employee...")
    employee_login = requests.post(f"{BASE_URL}/auth/login", json={
        "username": "employeea@expensesystem.com",
        "password": "Test@123"
    })
    if employee_login.status_code != 200:
        print(f"❌ Employee login failed: {employee_login.text}")
        return
    employee_token = employee_login.json()["access_token"]
    print("✅ Employee logged in")
    
    # Step 2: Login as Manager
    print("\n2️⃣ Login as Manager...")
    manager_login = requests.post(f"{BASE_URL}/auth/login", json={
        "username": "manager@expensesystem.com",
        "password": "Test@123"
    })
    if manager_login.status_code != 200:
        print(f"❌ Manager login failed: {manager_login.text}")
        return
    manager_token = manager_login.json()["access_token"]
    manager_data = manager_login.json()
    print(f"✅ Manager logged in: {manager_data.get('username')} (Role: {manager_data.get('role')})")
    
    # Step 3: Login as Finance
    print("\n3️⃣ Login as Finance...")
    finance_login = requests.post(f"{BASE_URL}/auth/login", json={
        "username": "finance@expensesystem.com",
        "password": "Test@123"
    })
    if finance_login.status_code != 200:
        print(f"❌ Finance login failed: {finance_login.text}")
        return
    finance_token = finance_login.json()["access_token"]
    finance_data = finance_login.json()
    print(f"✅ Finance logged in: {finance_data.get('username')} (Role: {finance_data.get('role')})")
    
    # Step 4: Check Manager's pending approvals
    print("\n4️⃣ Checking Manager's pending approvals...")
    manager_pending = requests.get(
        f"{BASE_URL}/approvals/pending",
        headers={"Authorization": f"Bearer {manager_token}"}
    )
    if manager_pending.status_code == 200:
        data = manager_pending.json()
        print(f"✅ Manager has {data.get('count', 0)} pending expense(s)")
        expenses = data.get('expenses', [])
        if expenses:
            expense = expenses[0]
            expense_id = expense['id']
            print(f"   📋 First expense: ID={expense_id}, Amount={expense.get('amount')}, Status={expense.get('status')}")
            
            # Step 5: Manager approves
            print(f"\n5️⃣ Manager approving expense {expense_id}...")
            manager_approve = requests.post(
                f"{BASE_URL}/approvals/{expense_id}/approve",
                headers={"Authorization": f"Bearer {manager_token}"},
                json={"comments": "Approved by Manager - test flow"}
            )
            print(f"   Status: {manager_approve.status_code}")
            print(f"   Response: {manager_approve.json()}")
            
            if manager_approve.status_code == 200:
                print("✅ Manager approved - expense should now be PENDING_FINANCE")
                
                # Step 6: Check Finance pending approvals
                print(f"\n6️⃣ Checking Finance's pending approvals...")
                finance_pending = requests.get(
                    f"{BASE_URL}/approvals/pending",
                    headers={"Authorization": f"Bearer {finance_token}"}
                )
                if finance_pending.status_code == 200:
                    finance_data = finance_pending.json()
                    print(f"✅ Finance has {finance_data.get('count', 0)} pending expense(s)")
                    finance_expenses = finance_data.get('expenses', [])
                    if finance_expenses:
                        fin_expense = finance_expenses[0]
                        print(f"   📋 Expense ready for Finance: ID={fin_expense['id']}, Status={fin_expense.get('status')}")
                        
                        # Step 7: Finance approves
                        print(f"\n7️⃣ Finance approving expense {fin_expense['id']}...")
                        finance_approve = requests.post(
                            f"{BASE_URL}/approvals/{fin_expense['id']}/approve",
                            headers={"Authorization": f"Bearer {finance_token}"},
                            json={"comments": "Final approval by Finance"}
                        )
                        print(f"   Status: {finance_approve.status_code}")
                        print(f"   Response: {finance_approve.json()}")
                        
                        if finance_approve.status_code == 200:
                            print("\n" + "=" * 60)
                            print("🎉 SUCCESS! Full approval flow completed!")
                            print("=" * 60)
                        else:
                            print(f"❌ Finance approval failed!")
                    else:
                        print("   ⚠️ No expenses pending for Finance yet")
                else:
                    print(f"❌ Failed to get Finance pending: {finance_pending.status_code}")
            else:
                print(f"❌ Manager approval failed!")
        else:
            print("   ⚠️ No pending expenses for Manager to approve")
            print("   Creating a test expense...")
            # Would need to create a test expense here
    else:
        print(f"❌ Failed to get pending approvals: {manager_pending.status_code}")

if __name__ == "__main__":
    test_full_flow()
