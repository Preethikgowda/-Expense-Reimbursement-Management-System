# Expense Reimbursement System - Frontend

A modern React-based frontend for the Expense Reimbursement Management System.

## Features

- **User Authentication**: Secure login with JWT tokens
- **Dashboard**: Quick overview of expenses and approvals
- **Expense Management**: 
  - Submit new expenses
  - View expense history
  - Filter by status
- **Approval Workflow**: 
  - Review pending expenses
  - Approve/Reject with remarks
- **Reports**: 
  - Generate reports by date range
  - View summary statistics
  - Export functionality
- **Role-Based Access**: Different views for employees, managers, and admins

## Tech Stack

- React 18.2.0
- React Router v6
- Axios for API calls
- CSS3 for styling

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Dashboard.js
│   │   ├── ExpenseList.js
│   │   ├── ExpenseCreate.js
│   │   ├── Approvals.js
│   │   └── Reports.js
│   ├── components/
│   │   └── Navbar.js
│   ├── api.js
│   ├── AuthContext.js
│   ├── PrivateRoute.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Update API Base URL** (if needed):
   - Edit `src/api.js`
   - Change `API_BASE_URL` if your backend is on a different URL

3. **Start the development server:**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

4. **Login with demo credentials:**
   - Username: `admin`
   - Password: `admin123`

## API Integration

The frontend connects to the FastAPI backend at `http://localhost:8000/api`.

### Endpoints Used

#### Authentication
- `POST /auth/login` - Login user
- `POST /auth/set-password` - Set initial password
- `POST /auth/reset-password` - Reset password

#### Expenses
- `GET /expenses` - List expenses
- `POST /expenses` - Create expense
- `GET /expenses/{id}` - Get expense details
- `PUT /expenses/{id}` - Update expense
- `DELETE /expenses/{id}` - Delete expense

#### Approvals
- `GET /approvals` - List pending approvals
- `POST /approvals/{id}/approve` - Approve expense
- `POST /approvals/{id}/reject` - Reject expense

#### Reports
- `GET /reports/summary` - Get summary statistics
- `GET /reports/expenses` - Get expense details

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

## Features by Role

### Employee
- Submit new expense claims
- View their own expense history
- Track approval status
- Download receipts

### Manager
- View team member expenses
- Approve/Reject claims
- Add remarks/comments
- Generate reports

### HR / Finance
- Full visibility of all expenses
- Approve/Reject claims
- Generate financial reports
- Export data

### Admin
- Full system access
- User management
- System-wide reports
- Configure settings

## Styling

The application uses vanilla CSS with a modern, clean design:
- Color scheme: Blues, Grays, and Greens
- Responsive layout for mobile and desktop
- Card-based design pattern
- Professional gradients and shadows

## Authentication Flow

1. User logs in with credentials
2. Backend returns JWT access token and refresh token
3. Token is stored in localStorage
4. Token is included in Authorization header for all API requests
5. Expired tokens trigger automatic redirect to login

## Error Handling

- API errors are caught and displayed to the user
- 401 errors trigger automatic logout
- Form validation on client side
- Network errors are handled gracefully

## Future Enhancements

- Real-time notifications
- File upload for receipts
- Email notifications
- Advanced filtering and search
- Data export to Excel/PDF
- Budget tracking and analytics
- Mobile app version

## Support

For issues or questions, please refer to the backend documentation or contact the development team.
