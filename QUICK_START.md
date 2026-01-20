# 🚀 Quick Start Guide - Expense Reimbursement System

## Get Up & Running in 5 Minutes

### Step 1: Start Backend (Docker)
```bash
cd expense-reimbursement-systemfinal
docker-compose up -d
```

✅ Backend will be available at: `http://localhost:8000/api/docs`

### Step 2: Start Frontend (React)
```bash
cd frontend
npm install  # First time only
npm start
```

✅ Frontend will open at: `http://localhost:3000`

### Step 3: Login
```
Username: admin
Password: admin123
```

**Done! 🎉**

---

## What's Working

✅ **Authentication**
- Login with JWT tokens
- Role-based access control
- Secure password hashing

✅ **Expense Management**
- Submit new expenses
- View expense history
- Filter by status

✅ **Approval Workflow**
- Review pending expenses
- Approve/Reject with remarks
- Automated notifications

✅ **Reporting**
- Summary statistics
- Detailed reports
- Export functionality

✅ **Admin Features**
- User management
- Audit trail
- System configuration

---

## Dashboard Overview

### Employee View
```
Dashboard
├─ Quick Stats (Total, Pending, Approved, Amount)
├─ Quick Actions
│  ├─ Submit New Expense
│  └─ View My Expenses
└─ Menu
   ├─ Dashboard
   ├─ Submit Expense
   └─ My Expenses
```

### Manager/HR/Finance View
```
Dashboard
├─ Quick Stats (All stats)
├─ Quick Actions
│  ├─ Pending Approvals
│  └─ View Reports
└─ Menu
   ├─ Dashboard
   ├─ Approvals
   └─ Reports
```

### Admin View
```
Dashboard
├─ All stats + system metrics
├─ Menu
   ├─ Dashboard
   ├─ Approvals
   ├─ Reports
   └─ Users Management
```

---

## Common Tasks

### Submit an Expense
1. Click "Submit Expense" or go to `/expenses/create`
2. Fill in the form:
   - Select date
   - Choose category (Travel, Meals, etc.)
   - Enter description
   - Enter amount
   - (Optional) Upload receipt
3. Click "Submit Expense"
4. See in "My Expenses" as PENDING

### Approve/Reject Expense
1. Go to Approvals section
2. Click on an expense from the list
3. View details on the right
4. Add remarks/comments
5. Click "Approve" ✅ or "Reject" ❌

### View Reports
1. Go to Reports
2. Select date range
3. Click "Generate Report"
4. See summary statistics
5. View detailed table
6. (Optional) Print or Export

---

## API Endpoints Quick Reference

### Authentication
```
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
```

### Expenses
```
GET    /api/expenses           # Your expenses
POST   /api/expenses           # Create new
GET    /api/expenses/{id}      # Get details
PUT    /api/expenses/{id}      # Update
DELETE /api/expenses/{id}      # Delete
```

### Approvals
```
GET    /api/approvals                # List pending
POST   /api/approvals/{id}/approve   # Approve
POST   /api/approvals/{id}/reject    # Reject
```

### Reports
```
GET    /api/reports/summary   # Statistics
GET    /api/reports/expenses  # Detailed data
```

---

## Troubleshooting

### Backend won't start
```bash
# Check if services are running
docker-compose ps

# View logs
docker-compose logs app

# Rebuild and restart
docker-compose build --no-cache
docker-compose up -d
```

### Frontend won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Try different port
PORT=3001 npm start
```

### Login not working
1. Verify backend is running: `docker-compose ps`
2. Check backend logs: `docker-compose logs app`
3. Verify username/password are correct

### Can't access database (pgAdmin)
```
URL: http://localhost:5050
Email: admin@expense.com
Password: admin123
```

---

## Database Access

### Via pgAdmin (GUI)
```
http://localhost:5050
admin@expense.com / admin123
```

### Via Command Line
```bash
# Connect to database
docker exec -it expense_postgres psql -U expense_user -d expense_db

# Common queries
SELECT * FROM users;
SELECT * FROM expenses;
SELECT * FROM approvals;
```

---

## File Locations

| Item | Location |
|------|----------|
| Backend | `/src/` |
| Frontend | `/frontend/src/` |
| Database | Docker volume |
| Uploads | `/uploads/` |
| Logs | `/logs/` |
| Config | `.env` |

---

## Environment Variables

Key variables in `.env`:
```
# Database
DATABASE_URL=postgresql://expense_user:password@localhost/expense_db

# JWT
SECRET_KEY=your-secret-key
ACCESS_TOKEN_EXPIRE_MINUTES=15

# Email
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password

# Debug
DEBUG=True
```

---

## Testing the System

### Create Test Expense
```bash
curl -X POST http://localhost:8000/api/expenses \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2026-01-16",
    "category": "TRAVEL",
    "description": "Office trip",
    "amount": 5000
  }'
```

### Get Expenses
```bash
curl http://localhost:8000/api/expenses \
  -H "Authorization: Bearer {token}"
```

---

## React Components

### Key Components
- `Login` - Authentication page
- `Dashboard` - Main dashboard
- `ExpenseList` - List all expenses
- `ExpenseCreate` - Create new expense
- `Approvals` - Approval interface
- `Reports` - Report generation
- `Navbar` - Navigation bar

### Services
- `api.js` - API client
- `AuthContext.js` - Auth state
- `PrivateRoute.js` - Route protection

---

## Performance Tips

### Backend
- Use indexes on frequently queried fields
- Implement caching for reports
- Paginate large result sets
- Monitor database performance

### Frontend
- Use lazy loading for routes
- Cache API responses
- Optimize images
- Minimize bundle size

---

## Security Checklist

✅ JWT tokens for auth
✅ Bcrypt password hashing
✅ SQL injection prevention (ORM)
✅ CORS configured
✅ Input validation
✅ Rate limiting ready
✅ HTTPS ready
✅ Audit logging

---

## Next Steps

1. ✅ Backend running
2. ✅ Frontend running
3. ✅ Login working
4. 📋 Test all features
5. 📋 Customize styling
6. 📋 Add more users
7. 📋 Deploy to production

---

## Resources

- **API Docs**: http://localhost:8000/api/docs
- **Frontend README**: `/frontend/README.md`
- **Backend README**: `/README.md`
- **Full Documentation**: `/PROJECT_DOCUMENTATION.md`
- **Architecture**: `/ARCHITECTURE.md`

---

## Support Commands

```bash
# Check all services
docker-compose ps

# View backend logs
docker-compose logs app

# View database
docker-compose logs postgres

# Restart services
docker-compose restart

# Stop everything
docker-compose down

# Kill everything and start fresh
docker-compose down -v
docker-compose up -d
```

---

## Common Errors & Solutions

### Error: "Incorrect username or password"
- ✅ Verify credentials in database
- ✅ Check backend is running
- ✅ Verify user account_status is 'active'

### Error: "Port 8000 already in use"
- Kill process: `lsof -ti:8000 | xargs kill -9`
- Or use different port

### Error: "Cannot find module in React"
- Run: `npm install`
- Clear cache: `npm cache clean --force`

### Error: Database connection failed
- Check Docker: `docker-compose ps`
- Restart database: `docker-compose restart postgres`

---

## Success Indicators

You'll know everything is working when:
1. ✅ Backend API docs load at `/api/docs`
2. ✅ Frontend loads at `localhost:3000`
3. ✅ You can login with admin/admin123
4. ✅ Dashboard shows stats
5. ✅ You can submit an expense
6. ✅ You can view approvals (if manager)
7. ✅ pgAdmin is accessible

---

**Congratulations! 🎉 Your Expense Reimbursement System is ready!**

For detailed information, see the full documentation files.
