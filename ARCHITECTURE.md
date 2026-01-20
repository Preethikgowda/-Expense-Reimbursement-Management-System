# System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT TIER (Web Browser)                   │
│                                                                 │
│                    React Application (3000)                     │
│            ┌──────────────────────────────────────┐             │
│            │         Frontend Components         │             │
│            │  - Login & Authentication           │             │
│            │  - Dashboard                        │             │
│            │  - Expense Management               │             │
│            │  - Approval Interface               │             │
│            │  - Reports                          │             │
│            └──────────────────────────────────────┘             │
└─────────────────────────────────────────────────────────────────┘
                              │
                      HTTPS/REST API
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                   APPLICATION TIER (Backend)                    │
│                                                                 │
│              FastAPI Server (uvicorn:8000)                      │
│            ┌──────────────────────────────────────┐             │
│            │      FastAPI Application            │             │
│            │  ┌──────────────────────────────┐   │             │
│            │  │      Route Handlers          │   │             │
│            │  │ /auth /expenses /approvals   │   │             │
│            │  └──────────────────────────────┘   │             │
│            │  ┌──────────────────────────────┐   │             │
│            │  │     Middleware Layer         │   │             │
│            │  │ JWT Auth | Logging | CORS    │   │             │
│            │  └──────────────────────────────┘   │             │
│            │  ┌──────────────────────────────┐   │             │
│            │  │    Services & Business       │   │             │
│            │  │    - Auth Service            │   │             │
│            │  │    - Expense Service         │   │             │
│            │  │    - Validation Service      │   │             │
│            │  │    - Email Service           │   │             │
│            │  │    - AI/OCR Service          │   │             │
│            │  └──────────────────────────────┘   │             │
│            │  ┌──────────────────────────────┐   │             │
│            │  │     Data Access Layer        │   │             │
│            │  │ SQLAlchemy ORM Models        │   │             │
│            │  └──────────────────────────────┘   │             │
│            └──────────────────────────────────────┘             │
└─────────────────────────────────────────────────────────────────┘
                              │
                    Database & Cache Access
                      │               │
                      ▼               ▼
        ┌──────────────────┐    ┌──────────────┐
        │   PostgreSQL DB  │    │   Redis      │
        │   (Port 5432)    │    │   (Port 6379)│
        └──────────────────┘    └──────────────┘
                      │               │
                      ▼               ▼
        ┌──────────────────────────────────────┐
        │    Elasticsearch (Port 9200)         │
        │    Full-Text Search & Indexing       │
        └──────────────────────────────────────┘
```

## Component Interaction Diagram

```
┌──────────────────┐
│   React Client   │
└────────┬─────────┘
         │ HTTP/CORS
         ▼
┌─────────────────────────────────────────┐
│     FastAPI Server                      │
├─────────────────────────────────────────┤
│  Request Middleware                     │
│  ├─ JWT Token Validation                │
│  ├─ Logging                             │
│  └─ CORS Headers                        │
├─────────────────────────────────────────┤
│  Routes                                 │
│  ├─ /api/auth       → AuthService       │
│  ├─ /api/expenses   → ExpenseService    │
│  ├─ /api/approvals  → ApprovalService   │
│  └─ /api/reports    → ReportService     │
├─────────────────────────────────────────┤
│  Services                               │
│  ├─ AuthService                         │
│  ├─ ExpenseService                      │
│  ├─ ValidationService                   │
│  ├─ EmailService                        │
│  ├─ AIService (OCR)                     │
│  └─ ElasticsearchService                │
├─────────────────────────────────────────┤
│  Data Models (SQLAlchemy)               │
│  ├─ User                                │
│  ├─ Expense                             │
│  ├─ Approval                            │
│  ├─ AuditLog                            │
│  └─ Notification                        │
└──────────┬──────────────────────────────┘
           │
      ┌────┴────┬──────────┬────────────┐
      ▼         ▼          ▼            ▼
   ┌────┐  ┌────────┐  ┌──────┐  ┌──────────┐
   │ DB │  │ Cache  │  │Search│  │ File Sys │
   │ PG │  │ Redis  │  │ Elst │  │ Upload   │
   └────┘  └────────┘  └──────┘  └──────────┘
```

## Data Flow - Expense Submission

```
┌─────────────────────────────────────────────────────────┐
│  1. Employee fills form & clicks Submit                 │
│     (Date, Category, Description, Amount, Receipt)      │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  2. React validates form data locally                   │
│     - Required fields check                             │
│     - Amount validation                                 │
│     - File size check                                   │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  3. POST /api/expenses request sent to backend          │
│     - JWT token in Authorization header                 │
│     - Form data in request body                         │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  4. Backend receives request                            │
│     - JWT middleware validates token                    │
│     - Extract user from token                           │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  5. ExpenseService processes                            │
│     - ValidationService validates financial rules       │
│     - Check user's expense limits                       │
│     - Check for duplicate claims                        │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  6. File uploaded if present                            │
│     - Save to /uploads/{user_id}/                       │
│     - Process with Tesseract if needed                  │
│     - Index in Elasticsearch                           │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  7. Create Expense record in database                   │
│     - INSERT into expenses table                        │
│     - Set status = 'PENDING'                            │
│     - Record created_at timestamp                       │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  8. Create Approval record                              │
│     - INSERT into approvals table                       │
│     - Assign to appropriate manager                     │
│     - Trigger approval notification                     │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  9. Create AuditLog entry                               │
│     - Record action: 'EXPENSE_CREATED'                  │
│     - Store user ID, timestamp, changes                 │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  10. Send notification email                            │
│      - EmailService sends to manager                    │
│      - Notification stored in database                  │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  11. Return response to React                           │
│      - Status: 201 Created                              │
│      - Body: Expense details with ID                    │
│      - Cache invalidated                                │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  12. React displays success message                     │
│      - Show expense in list                             │
│      - Navigate to expense details                      │
│      - Refresh dashboard stats                          │
└─────────────────────────────────────────────────────────┘
```

## Database Schema Diagram

```
USERS
├─ id (PK)
├─ username (UNIQUE)
├─ email (UNIQUE)
├─ hashed_password
├─ full_name
├─ employee_id (UNIQUE)
├─ role (ENUM)
├─ grade (ENUM)
├─ department
├─ is_active
├─ can_claim_expenses
├─ is_password_set
├─ account_status
├─ created_at
├─ updated_at
└─ last_login
    │
    ├─────────────────┬──────────────┬─────────────┐
    ▼                 ▼              ▼             ▼
EXPENSES          APPROVALS    AUDIT_LOGS   NOTIFICATIONS
├─ id (PK)         ├─ id (PK)     ├─ id (PK)     ├─ id (PK)
├─ employee_id (FK)├─ expense_id  ├─ user_id (FK)├─ user_id (FK)
├─ date            ├─ (FK)        ├─ action      ├─ expense_id
├─ category        ├─ approver_id ├─ entity_type ├─ title
├─ description     ├─ (FK)        ├─ entity_id   ├─ message
├─ amount          ├─ status      ├─ changes     ├─ read
├─ status          ├─ remarks     ├─ created_at  ├─ created_at
├─ receipt_path    ├─ created_at  └─ updated_at  └─ updated_at
├─ created_at      └─ updated_at
└─ updated_at
```

## Authentication Flow

```
┌──────────────┐
│   Frontend   │
└──────┬───────┘
       │ 1. POST /auth/login
       │    {username, password}
       ▼
┌──────────────────────────────────────┐
│   Backend - Auth Route Handler       │
└──────┬───────────────────────────────┘
       │ 2. Call AuthService.authenticate_user()
       ▼
┌──────────────────────────────────────┐
│   AuthService                        │
│   - Query user by username           │
│   - Verify password with bcrypt      │
│   - Check account status             │
└──────┬───────────────────────────────┘
       │ 3. Verify successful
       ▼
┌──────────────────────────────────────┐
│   Generate JWT Tokens                │
│   - Access Token (15 min)            │
│   - Refresh Token (7 days)           │
└──────┬───────────────────────────────┘
       │ 4. Return tokens
       ▼
┌──────────────────────────────────────┐
│   Frontend                           │
│   - Store access_token in memory     │
│   - Store refresh_token in localStorage│
│   - Set Authorization header         │
│   - Navigate to dashboard            │
└──────────────────────────────────────┘

Subsequent Requests:
┌──────────────────────────────────────┐
│   Frontend sends request              │
│   Authorization: Bearer {access_token}│
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│   Backend JWT Middleware              │
│   - Extract token from header         │
│   - Verify signature & expiration     │
│   - Decode payload                    │
│   - Extract user info                 │
└──────┬───────────────────────────────┘
       │
       ├─ Valid → Process request
       │
       └─ Invalid/Expired → 401 Unauthorized
                           → Frontend redirects to login
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────┐
│           Production Environment                    │
│                                                     │
│  ┌────────────────────────────────────────────┐   │
│  │  Web Server (Nginx)                        │   │
│  │  - Reverse proxy                           │   │
│  │  - SSL/TLS termination                     │   │
│  │  - Static file serving                     │   │
│  └────────────┬─────────────────────────────┘   │
│               │                                   │
│               ▼                                   │
│  ┌────────────────────────────────────────────┐   │
│  │  Application Server (Gunicorn + FastAPI)   │   │
│  │  - Multiple worker processes               │   │
│  │  - Load balancing                          │   │
│  └────────────┬─────────────────────────────┘   │
│               │                                   │
│      ┌────────┴─────────┬──────────────┐         │
│      ▼                  ▼              ▼         │
│  ┌───────┐         ┌────────┐    ┌──────────┐  │
│  │  DB   │         │ Cache  │    │  Search  │  │
│  │Server │         │ Redis  │    │Elasticsearch│
│  └───────┘         └────────┘    └──────────┘  │
│                                                     │
│  ┌────────────────────────────────────────────┐   │
│  │  Frontend (CDN - Static Files)              │   │
│  │  - React built app (dist/)                  │   │
│  │  - Gzip compression                         │   │
│  │  - Browser caching                          │   │
│  └────────────────────────────────────────────┘   │
│                                                     │
│  ┌────────────────────────────────────────────┐   │
│  │  Monitoring & Logging                       │   │
│  │  - Application logs                         │   │
│  │  - Performance metrics                      │   │
│  │  - Error tracking                           │   │
│  └────────────────────────────────────────────┘   │
│                                                     │
└─────────────────────────────────────────────────────┘
```

## Approval Workflow Process

```
┌─────────────────────┐
│ Employee Submits    │
│   Expense Claim     │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────────────────────┐
│ Status: PENDING                     │
│ Assigned to: Manager                │
└──────────┬──────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Manager Reviews                      │
│ - View details                       │
│ - Check financials                   │
│ - Add remarks                        │
└──────────┬───────────────────────────┘
           │
      ┌────┴──────────────┐
      ▼                   ▼
┌──────────────┐   ┌──────────────┐
│   APPROVE    │   │    REJECT    │
└──────┬───────┘   └──────┬───────┘
       │                   │
       ▼                   ▼
┌──────────────────┐  ┌──────────────────┐
│ Status: APPROVED │  │ Status: REJECTED │
│ Email: Yes       │  │ Email: Yes       │
│ Payment: Prepare │  │ Reason: Email    │
└──────┬───────────┘  └──────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Audit Log Entry Created              │
│ - Action logged                      │
│ - Timestamp recorded                 │
│ - Changes stored                     │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Employee Notified                    │
│ - Update in Dashboard                │
│ - Email notification                 │
│ - Next steps (if any)                │
└──────────────────────────────────────┘
```

---

This architecture ensures:
- ✅ Scalability
- ✅ Security
- ✅ Reliability
- ✅ Maintainability
- ✅ Performance
