# 🎯 Expense Reimbursement System - Complete Project Documentation

## Project Overview

A full-stack web application for managing employee expense reimbursement claims with an approval workflow. The system includes role-based access control, audit trails, and comprehensive reporting.

## ✨ Key Features

### 1. Authentication & Authorization
- JWT-based authentication
- Role-based access control (RBAC)
- Secure password hashing with bcrypt
- Session management

### 2. Expense Management
- Submit expense claims with categories
- Track expense status (Pending, Approved, Rejected)
- Attach receipts and supporting documents
- Expense categorization and validation

### 3. Approval Workflow
- Multi-level approval process
- Manager/HR/Finance can approve or reject
- Add remarks and comments to decisions
- Automated notifications

### 4. Reporting & Analytics
- Summary reports by date range
- Expense categorization reports
- Status-based filtering and analysis
- Export functionality (CSV, PDF)

### 5. Admin Functions
- User management
- System configuration
- Audit trail viewing
- Permission management

## 📁 Project Structure

```
expense-reimbursement-systemfinal/
│
├── 📂 src/                         # Backend (Python/FastAPI)
│   ├── main.py                    # Application entry point
│   ├── config/
│   │   ├── database.py            # Database connection
│   │   ├── settings.py            # Application settings
│   │   └── self_declaration_limits.py
│   ├── models/                    # SQLAlchemy models
│   │   ├── user.py               # User model with roles
│   │   ├── expense.py            # Expense claim model
│   │   ├── approval.py           # Approval workflow model
│   │   ├── audit_log.py          # Audit trail model
│   │   ├── notification.py       # Notification model
│   ├── routes/                   # API endpoints
│   │   ├── auth.py              # Authentication endpoints
│   │   ├── expense.py           # Expense endpoints
│   │   ├── approval.py          # Approval endpoints
│   │   ├── reports.py           # Report endpoints
│   │   └── admin.py             # Admin endpoints
│   ├── services/                # Business logic
│   │   ├── auth_service.py      # Authentication logic
│   │   ├── expense_service.py   # Expense processing
│   │   ├── validation_service.py # Data validation
│   │   ├── email_service.py     # Email notifications
│   │   ├── ai_service.py        # AI features (OCR)
│   │   └── elasticsearch_service.py # Search indexing
│   ├── schemas/                 # Request/Response validation
│   │   ├── auth.py
│   │   ├── expense.py
│   │   ├── approval.py
│   │   └── user.py
│   ├── middleware/              # Custom middleware
│   │   ├── auth_middleware.py   # JWT validation
│   │   └── logging_middleware.py # Request logging
│   ├── utils/                   # Utility functions
│   │   ├── security.py          # Security utilities
│   │   ├── helpers.py           # General helpers
│   │   ├── logger.py            # Logging setup
│   │   ├── file_handler.py      # File upload handling
│   │   ├── duplicate_detector.py # Duplicate detection
│   │   └── validators.py        # Data validators
│   ├── database/
│   │   └── setup_database.py    # Database initialization
│   └── tests/                   # Unit & integration tests
│
├── 📂 frontend/                 # Frontend (React)
│   ├── src/
│   │   ├── pages/              # Page components
│   │   │   ├── Login.js        # Login page
│   │   │   ├── Dashboard.js    # Dashboard
│   │   │   ├── ExpenseList.js  # Expense listing
│   │   │   ├── ExpenseCreate.js # Create expense
│   │   │   ├── Approvals.js    # Approval interface
│   │   │   └── Reports.js      # Reports page
│   │   ├── components/         # Reusable components
│   │   │   └── Navbar.js       # Navigation bar
│   │   ├── api.js              # API client
│   │   ├── AuthContext.js      # Auth state management
│   │   ├── PrivateRoute.js     # Route protection
│   │   ├── App.js              # Main component
│   │   ├── index.js            # Entry point
│   │   └── index.css           # Global styles
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── README.md
│
├── 📂 uploads/                 # User-uploaded files
├── 📂 logs/                    # Application logs
│
├── docker-compose.yml          # Docker services
├── Dockerfile                  # Backend container
├── requirements.txt            # Python dependencies
├── .env                        # Environment variables
├── migrate_database.py         # Database migration
├── EMERGENCY_HOTFIX.bat        # Emergency recovery
├── README.md                   # Main README
├── setup_guide.md              # Setup instructions
└── FRONTEND_SETUP.md           # Frontend setup guide
```

## 🛠️ Technology Stack

### Backend
- **Framework**: FastAPI 0.109.0
- **Server**: Uvicorn 0.27.0
- **Database**: PostgreSQL 15
- **ORM**: SQLAlchemy 2.0.25
- **Authentication**: Python-Jose + Passlib + Bcrypt
- **Validation**: Pydantic 2.5.3
- **Search**: Elasticsearch 8.12.0
- **Cache**: Redis 7
- **Email**: FastAPI-Mail 1.4.1
- **AI/OCR**: Google Generative AI, Tesseract
- **File Processing**: PyPDF2, pdf2image

### Frontend
- **Framework**: React 18.2.0
- **Routing**: React Router v6.20.0
- **HTTP Client**: Axios 1.6.2
- **State Management**: React Context API
- **Build Tool**: Webpack (via react-scripts)
- **Styling**: CSS3

### DevOps
- **Containerization**: Docker + Docker Compose
- **Database Admin**: pgAdmin 8.5

## 🚀 Installation & Setup

### Prerequisites
- Docker Desktop
- Node.js v14+
- npm or yarn
- Python 3.11 (for local development)

### Quick Start

#### 1. Backend Setup
```bash
# Navigate to project root
cd expense-reimbursement-systemfinal

# Start Docker services
docker-compose up -d

# Verify services
docker-compose ps
```

**Verify Backend:**
- API Docs: http://localhost:8000/api/docs
- pgAdmin: http://localhost:5050

#### 2. Frontend Setup
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start dev server
npm start
```

**Access Frontend:**
- Application: http://localhost:3000

#### 3. Login
```
Username: admin
Password: admin123
```

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username VARCHAR UNIQUE NOT NULL,
    email VARCHAR UNIQUE NOT NULL,
    hashed_password VARCHAR NOT NULL,
    full_name VARCHAR NOT NULL,
    employee_id VARCHAR UNIQUE NOT NULL,
    role ENUM(EMPLOYEE, MANAGER, HR, FINANCE, ADMIN),
    grade ENUM(A, B, C, D),
    department VARCHAR,
    is_active BOOLEAN DEFAULT TRUE,
    can_claim_expenses BOOLEAN DEFAULT TRUE,
    is_password_set BOOLEAN DEFAULT FALSE,
    account_status VARCHAR DEFAULT 'pending_setup',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    last_login TIMESTAMP
);
```

### Expenses Table
```sql
CREATE TABLE expenses (
    id INTEGER PRIMARY KEY,
    employee_id INTEGER FOREIGN KEY,
    date DATE NOT NULL,
    category VARCHAR NOT NULL,
    description TEXT NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    status ENUM(PENDING, APPROVED, REJECTED) DEFAULT 'PENDING',
    receipt_path VARCHAR,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Approvals Table
```sql
CREATE TABLE approvals (
    id INTEGER PRIMARY KEY,
    expense_id INTEGER FOREIGN KEY,
    approver_id INTEGER FOREIGN KEY,
    status ENUM(PENDING, APPROVED, REJECTED),
    remarks TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Audit Logs Table
```sql
CREATE TABLE audit_logs (
    id INTEGER PRIMARY KEY,
    user_id INTEGER FOREIGN KEY,
    action VARCHAR NOT NULL,
    entity_type VARCHAR,
    entity_id INTEGER,
    changes TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);
```

## 🔐 API Endpoints

### Authentication
```
POST   /api/auth/login              - Login user
POST   /api/auth/set-password       - Set initial password
POST   /api/auth/reset-password     - Reset password
GET    /api/auth/me                 - Get current user
POST   /api/auth/logout             - Logout user
```

### Expenses
```
GET    /api/expenses                - List user's expenses
POST   /api/expenses                - Create new expense
GET    /api/expenses/{id}           - Get expense details
PUT    /api/expenses/{id}           - Update expense
DELETE /api/expenses/{id}           - Delete expense
POST   /api/expenses/upload         - Upload receipt
```

### Approvals
```
GET    /api/approvals               - List pending approvals
GET    /api/approvals/{id}          - Get approval details
POST   /api/approvals/{id}/approve  - Approve expense
POST   /api/approvals/{id}/reject   - Reject expense
```

### Reports
```
GET    /api/reports/summary         - Get summary statistics
GET    /api/reports/expenses        - Get detailed expense report
GET    /api/reports/approvals       - Get approval report
```

### Admin
```
GET    /api/admin/users             - List all users
POST   /api/admin/users             - Create user
PUT    /api/admin/users/{id}        - Update user
DELETE /api/admin/users/{id}        - Delete user
GET    /api/admin/audit-logs        - View audit logs
```

## 👥 User Roles & Permissions

| Role | Can Submit | Can Approve | Can View All | Can Manage Users | Special Access |
|------|-----------|-----------|------------|-----------------|----------------|
| Employee | ✅ | ❌ | ❌ Own only | ❌ | OCR for receipts |
| Manager | ✅ | ✅ Team | ✅ Team | ❌ | Team analytics |
| HR | ✅ | ✅ All | ✅ All | ❌ | HR reports |
| Finance | ✅ | ✅ All | ✅ All | ❌ | Financial reconciliation |
| Admin | ✅ | ✅ All | ✅ All | ✅ All | System configuration |

## 🔄 Expense Approval Workflow

```
User Submits Expense
        ↓
    PENDING Status
        ↓
Manager Reviews → Approve → APPROVED Status ✅
             └→ Reject → REJECTED Status ❌
                     (with remarks)
        ↓
Audit Log Entry Created
        ↓
Notification Sent to Employee
```

## 📝 Example Workflow

1. **Employee submits expense:**
   - Fill form with date, category, description, amount
   - Optionally upload receipt
   - System validates financial limits

2. **Manager reviews:**
   - See pending expenses dashboard
   - Click to view details
   - Add remarks if needed
   - Approve or Reject

3. **System processes:**
   - Create audit log entry
   - Send notification email
   - Update expense status
   - Update analytics

4. **Employee sees result:**
   - Dashboard shows updated status
   - Can download approval/rejection letter

## 🧪 Testing

### Backend Tests
```bash
# Run all tests
pytest tests/

# Run specific test file
pytest tests/test_auth.py

# Run with coverage
pytest --cov=src tests/
```

### Frontend Tests
```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

## 📦 Docker Services

| Service | Port | Environment Variable |
|---------|------|---------------------|
| FastAPI | 8000 | API_URL |
| PostgreSQL | 5432 | DATABASE_URL |
| Redis | 6379 | REDIS_URL |
| Elasticsearch | 9200 | ELASTICSEARCH_URL |
| pgAdmin | 5050 | PGADMIN_DEFAULT_EMAIL |

## 🛡️ Security Features

- JWT token-based authentication
- Bcrypt password hashing
- SQL injection prevention via ORM
- CORS enabled for frontend
- Rate limiting on API endpoints
- Input validation on all endpoints
- HTTPS ready (configure in production)
- Audit trail for all actions
- Role-based access control

## 📊 Performance Optimizations

- Database query optimization with indexes
- Redis caching layer
- Elasticsearch for full-text search
- Lazy loading of components
- API response pagination
- Gzip compression enabled
- Static file caching

## 🚨 Error Handling

- Comprehensive error messages
- HTTP status codes compliance
- Validation error details
- Proper exception handling
- Request/response logging

## 📋 Deployment Checklist

- [ ] Update `.env` with production values
- [ ] Set `DEBUG=False`
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Set up database backups
- [ ] Enable rate limiting
- [ ] Configure email service
- [ ] Set up monitoring
- [ ] Enable logging
- [ ] Test approval workflow
- [ ] Load test the system

## 🤝 Contributing

1. Create feature branch from `main`
2. Make changes with clear commit messages
3. Test thoroughly
4. Submit pull request with description

## 📞 Support

For issues or questions:
1. Check the documentation
2. Review API documentation at /api/docs
3. Check logs: `docker-compose logs app`
4. Review database state in pgAdmin

## 📄 License

This project is part of a capstone project for educational purposes.

## 🎓 Learning Outcomes

Students will understand:
- Full-stack web development
- RESTful API design
- Database design and optimization
- User authentication and authorization
- Financial data handling and validation
- Approval workflow implementation
- Testing and debugging
- Docker containerization
- Frontend-backend integration
- Audit trail implementation

---

**Version**: 1.0.0  
**Last Updated**: January 16, 2026  
**Status**: Production Ready ✅
