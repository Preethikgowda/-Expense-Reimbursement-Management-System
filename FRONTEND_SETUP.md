# Complete Project Setup Guide

## End-to-End Installation

This guide will help you set up the complete Expense Reimbursement System with both backend and frontend.

## Prerequisites

- Docker Desktop (for backend)
- Node.js v14+ and npm (for frontend)
- Git

## Backend Setup

The backend is already configured and running in Docker. To restart:

### 1. Start Backend Services

```bash
cd expense-reimbursement-systemfinal

# Start all services
docker-compose up -d

# Verify all services are running
docker-compose ps
```

### 2. Verify Backend is Running

Access the backend API documentation:
- **Swagger UI**: http://localhost:8000/api/docs
- **ReDoc**: http://localhost:8000/api/redoc

### 3. Backend Credentials

- **Admin Login**
  - Username: `admin`
  - Password: `admin123`

- **pgAdmin** (Database Management)
  - URL: http://localhost:5050
  - Email: admin@expense.com
  - Password: admin123

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

This will install:
- React 18.2.0
- React Router v6
- Axios
- And other required packages

### 2. Start Frontend Development Server

```bash
npm start
```

The app will automatically open at: **http://localhost:3000**

### 3. Login to Frontend

Use the same credentials as backend:
- **Username**: `admin`
- **Password**: `admin123`

## Project Structure

```
expense-reimbursement-systemfinal/
├── src/                          # Backend Python code
│   ├── main.py                  # FastAPI entry point
│   ├── routes/                  # API endpoints
│   ├── models/                  # Database models
│   ├── services/                # Business logic
│   ├── schemas/                 # Pydantic validators
│   └── config/                  # Configuration
├── frontend/                     # React UI
│   ├── src/
│   │   ├── pages/              # Page components
│   │   ├── components/         # Reusable components
│   │   ├── api.js              # API client
│   │   ├── AuthContext.js      # Authentication
│   │   └── App.js              # Main app
│   ├── package.json            # Dependencies
│   └── public/                 # Static files
├── docker-compose.yml           # Docker services
├── requirements.txt             # Python dependencies
└── README.md
```

## Services Running

### Backend Services (Docker)

| Service | URL | Purpose |
|---------|-----|---------|
| FastAPI | http://localhost:8000 | Main API |
| PostgreSQL | localhost:5432 | Database |
| Redis | localhost:6379 | Cache |
| Elasticsearch | http://localhost:9200 | Search |
| pgAdmin | http://localhost:5050 | DB Management |

### Frontend

| Service | URL |
|---------|-----|
| React Dev Server | http://localhost:3000 |

## API Endpoints Overview

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/set-password` - Set password
- `POST /api/auth/reset-password` - Reset password

### Expense Management
- `GET /api/expenses` - List expenses
- `POST /api/expenses` - Create expense
- `GET /api/expenses/{id}` - Get expense details
- `PUT /api/expenses/{id}` - Update expense
- `DELETE /api/expenses/{id}` - Delete expense

### Approvals
- `GET /api/approvals` - List pending approvals
- `POST /api/approvals/{id}/approve` - Approve
- `POST /api/approvals/{id}/reject` - Reject

### Reports
- `GET /api/reports/summary` - Summary statistics
- `GET /api/reports/expenses` - Expense details

## Running in Production

### Backend

```bash
# Build Docker images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f app
```

### Frontend

```bash
# Build for production
npm run build

# This creates a 'build' folder
# Deploy to any static hosting (Netlify, Vercel, GitHub Pages, etc.)
```

## Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Find and kill process on port 8000
lsof -ti:8000 | xargs kill -9
```

**Docker containers failing:**
```bash
# Check logs
docker-compose logs app

# Rebuild containers
docker-compose build --no-cache
docker-compose up -d
```

### Frontend Issues

**Dependencies not installing:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Port 3000 already in use:**
```bash
# Use different port
PORT=3001 npm start
```

**API connection errors:**
- Verify backend is running: `docker-compose ps`
- Check API URL in `frontend/src/api.js`
- Ensure both services are on same network

## Development Workflow

### Making Changes

**Backend:**
1. Edit Python files in `src/`
2. Backend auto-reloads with Uvicorn

**Frontend:**
1. Edit React files in `frontend/src/`
2. Frontend auto-refreshes

### Testing

**Backend:**
```bash
# Run tests
pytest tests/
```

**Frontend:**
```bash
# Run tests
npm test
```

## Key Features Implemented

✅ Employee Expense Submission
✅ Manager Approval Workflow
✅ Financial Reporting
✅ Role-Based Access Control
✅ Audit Trail
✅ JWT Authentication
✅ Responsive UI
✅ Data Validation
✅ Error Handling
✅ API Documentation

## User Roles

| Role | Permissions |
|------|-------------|
| **Employee** | Submit expenses, view own claims |
| **Manager** | Approve/reject claims, view team reports |
| **HR** | View all expenses, run reports |
| **Finance** | Audit trail, financial reconciliation |
| **Admin** | Full system access, user management |

## Database Schema

- **users** - System users with roles
- **expenses** - Expense claims submitted
- **approvals** - Approval workflow tracking
- **audit_logs** - Complete audit trail
- **notifications** - User notifications

## Next Steps

1. ✅ Backend is running
2. ✅ Frontend is created
3. Login with admin credentials
4. Test all features
5. Customize as needed

## Support

For detailed documentation:
- Backend: See `README.md` in root
- Frontend: See `frontend/README.md`
- API Docs: http://localhost:8000/api/docs

## Deployment Checklist

- [ ] Update `.env` with production settings
- [ ] Set `DEBUG=False` in backend
- [ ] Use production database credentials
- [ ] Build React app: `npm run build`
- [ ] Deploy built files to hosting
- [ ] Configure CORS if needed
- [ ] Set up SSL certificates
- [ ] Enable monitoring and logging

---

**Happy coding! 🚀**
