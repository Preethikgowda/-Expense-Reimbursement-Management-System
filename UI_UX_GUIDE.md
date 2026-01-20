# 📱 UI/UX Guide - Expense Reimbursement System

## 🎨 Design System

### Color Palette

```
Primary Colors:
  - Blue (#007bff) - Main actions, primary buttons
  - Dark Gray (#2c3e50) - Text, headings
  - Light Gray (#f5f5f5) - Background

Status Colors:
  - Green (#28a745) - Success, Approved
  - Red (#dc3545) - Danger, Rejected
  - Yellow (#ffc107) - Warning, Pending
  - Blue (#17a2b8) - Info

Neutral Colors:
  - White (#ffffff) - Cards, backgrounds
  - Light Gray (#f8f9fa) - Hover states
  - Medium Gray (#6c757d) - Secondary text
```

### Typography

```
Headings:
  - H1: 32px, Bold, Dark Gray (Dashboard titles)
  - H2: 24px, Bold, Dark Gray (Page titles)
  - H3: 18px, Semi-bold, Dark Gray (Card titles)
  
Body:
  - Regular: 14px, Normal, Dark Gray
  - Small: 12px, Normal, Medium Gray
  
Labels:
  - 14px, Semi-bold, Dark Gray
```

### Spacing

```
Small: 8px
Default: 16px
Medium: 20px
Large: 30px
XL: 40px

Card Padding: 20px
Container Padding: 20px (mobile), 40px (desktop)
```

---

## 📄 Page Layouts

### 1. Login Page
```
┌─────────────────────────────────────────┐
│                                         │
│      Gradient Background (Purple)       │
│                                         │
│      ┌─────────────────────────────┐   │
│      │                             │   │
│      │  Expense Reimbursement      │   │
│      │       System                │   │
│      │                             │   │
│      │  [Username Input]           │   │
│      │  [Password Input]           │   │
│      │  [Login Button]             │   │
│      │                             │   │
│      │  Demo Credentials:          │   │
│      │  admin / admin123           │   │
│      │                             │   │
│      └─────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘

Features:
- Centered card design
- Input validation feedback
- Remember me option (future)
- Demo credentials shown
- Responsive for mobile
```

### 2. Dashboard Page
```
┌──────────────────────────────────────────────────┐
│ [Logo] ERS  [Links]  [User]  [Logout]           │ ← Navbar
├──────────────────────────────────────────────────┤
│                                                  │
│  Welcome, admin!                                │
│  Role: admin                                    │
│                                                  │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌──────┐ │
│  │   📊    │ │   ⏳    │ │   ✅    │ │  💵  │ │
│  │ Total   │ │Pending  │ │Approved │ │Amount│ │
│  │Expenses │ │Approvals│ │Expenses │ │      │ │
│  │ 24      │ │ 5       │ │ 18      │ │50,000│ │
│  └─────────┘ └─────────┘ └─────────┘ └──────┘ │
│                                                  │
│  ┌─────────────────────┐  ┌─────────────────┐  │
│  │ ➕ Submit Expense   │  │ 👀 View Expenses│  │
│  └─────────────────────┘  └─────────────────┘  │
│                                                  │
└──────────────────────────────────────────────────┘

Components:
- Stats grid (responsive)
- Quick action buttons
- Navigation menu
- Role-based content
```

### 3. Expense List Page
```
┌──────────────────────────────────────────────────┐
│ [Navbar]                                         │
├──────────────────────────────────────────────────┤
│ My Expenses              ➕ New Expense          │
│                                                  │
│ Filter: [ALL] [PENDING] [APPROVED] [REJECTED]   │
│                                                  │
│ ┌──────────────────────────────────────────────┐ │
│ │ Date │ Category │ Description │ Amount │ S...│ │
│ ├──────────────────────────────────────────────┤ │
│ │ 2026 │ TRAVEL   │ Office trip │ ₹5000  │ ⏳ │ │
│ ├──────────────────────────────────────────────┤ │
│ │ 2026 │ MEALS    │ Team lunch  │ ₹2000  │ ✅ │ │
│ ├──────────────────────────────────────────────┤ │
│ │ 2026 │ TRAVEL   │ Client meet │ ₹8000  │ ❌ │ │
│ └──────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────┘

Components:
- Filter buttons
- Sortable table
- Status badges
- Action buttons
- Pagination ready
```

### 4. Create Expense Page
```
┌──────────────────────────────────────────────────┐
│ [Navbar]                                         │
├──────────────────────────────────────────────────┤
│ Submit New Expense                               │
│                                                  │
│ ┌──────────────────────────────────────────────┐ │
│ │                                              │ │
│ │  [Date Field]        [Category Dropdown]     │ │
│ │  (Today)             (TRAVEL)                │ │
│ │                                              │ │
│ │  [Description Text Area]                     │ │
│ │  (Enter expense description)                 │ │
│ │                                              │ │
│ │  [Amount Field]      [Receipt Upload]        │ │
│ │  (₹0.00)             (Optional)              │ │
│ │                                              │ │
│ │  [Submit Button]  [Cancel Button]            │ │
│ │                                              │ │
│ └──────────────────────────────────────────────┘ │
│                                                  │
└──────────────────────────────────────────────────┘

Components:
- Date picker
- Category dropdown
- Text area
- Number input
- File upload
- Submit/Cancel buttons
- Validation feedback
```

### 5. Approvals Page
```
┌──────────────────────────────────────────────────┐
│ [Navbar]                                         │
├──────────────────────────────────────────────────┤
│ Pending Approvals                      (5)       │
│                                                  │
│  ┌──────────────┐  ┌──────────────────────────┐ │
│  │ Employee 1   │  │ Expense Details          │ │
│  │ Travel       │  │                          │ │
│  │ ₹5,000       │  │ Employee: Employee 1     │ │
│  │              │  │ Date: 2026-01-15        │ │
│  ├──────────────┤  │ Category: TRAVEL         │ │
│  │ Employee 2   │  │ Amount: ₹5,000           │ │
│  │ Meals        │  │ Description: Office trip │ │
│  │ ₹2,000       │  │                          │ │
│  │              │  │ [Remarks Text Area]      │ │
│  ├──────────────┤  │                          │ │
│  │ Employee 3   │  │ [Approve] [Reject]       │ │
│  │ Accomm       │  │                          │ │
│  │ ₹8,000       │  │                          │ │
│  └──────────────┘  └──────────────────────────┘ │
│                                                  │
└──────────────────────────────────────────────────┘

Components:
- Two-column layout
- Approval items list
- Details panel
- Remarks textarea
- Action buttons
```

### 6. Reports Page
```
┌──────────────────────────────────────────────────┐
│ [Navbar]                                         │
├──────────────────────────────────────────────────┤
│ Expense Reports                                  │
│                                                  │
│ [From Date] [To Date] [Generate Report]          │
│                                                  │
│ ┌──────────┬──────────┬──────────┬──────────┐   │
│ │ Total    │ Approved │ Pending  │ Rejected │   │
│ │ 50       │ ₹35,000  │ ₹10,000  │ ₹5,000   │   │
│ └──────────┴──────────┴──────────┴──────────┘   │
│                                                  │
│ Expense Details                                  │
│ ┌──────────────────────────────────────────────┐ │
│ │ Date │ Employee │ Category │ Amount │ Status│ │
│ ├──────────────────────────────────────────────┤ │
│ │ 2026 │ John     │ TRAVEL   │ ₹5000  │ ✅   │ │
│ │ 2026 │ Jane     │ MEALS    │ ₹2000  │ ⏳   │ │
│ └──────────────────────────────────────────────┘ │
│                                                  │
│ [🖨️ Print] [📥 Export CSV]                       │
│                                                  │
└──────────────────────────────────────────────────┘

Components:
- Date range filters
- Summary cards
- Data table
- Export buttons
- Print friendly
```

---

## 🎯 User Flows

### Login Flow
```
User
  ↓
Login Page
  ↓ [Enter credentials]
  ↓
Validate Form
  ↓
Call API /auth/login
  ↓ [Success]
  ↓
Store JWT Token
  ↓
Navigate to Dashboard
  ↓
Dashboard
```

### Submit Expense Flow
```
Employee
  ↓
Dashboard
  ↓
Click "Submit Expense"
  ↓
Create Expense Form
  ↓ [Fill details]
  ↓
Click Submit
  ↓
Validate Form
  ↓
Call API POST /expenses
  ↓ [Success]
  ↓
Show Success Message
  ↓
Redirect to Expense List
  ↓
Show in PENDING status
```

### Approval Flow
```
Manager
  ↓
Dashboard
  ↓
Click "Approvals"
  ↓
Select Expense
  ↓
Review Details
  ↓ [Add remarks]
  ↓
[Approve or Reject]
  ↓
Call API POST /approvals/{id}/approve|reject
  ↓ [Success]
  ↓
Show Success Message
  ↓
Refresh List
  ↓
Status Updated
```

---

## 🎨 Component Variants

### Buttons
```
Primary Button (Blue)
[Button text]

Secondary Button (Gray)
[Button text]

Success Button (Green)
[✅ Approve]

Danger Button (Red)
[❌ Reject]

Disabled Button (Gray)
[Button text]
```

### Status Badges
```
Success: [✅ APPROVED] - Green background
Danger:  [❌ REJECTED] - Red background
Warning: [⏳ PENDING]  - Yellow background
Info:    [ℹ️ INFO]     - Blue background
```

### Cards
```
┌─────────────────────┐
│ Card Title          │
├─────────────────────┤
│ Card Content Here   │
│                     │
└─────────────────────┘

With Hover Effect:
- Slight elevation
- Shadow increase
- Smooth transition
```

### Forms
```
[Label]
[Input Field]
Optional Help Text

Validation States:
- Valid: Green border
- Invalid: Red border + error message
- Loading: Disabled + spinner
```

---

## 📐 Responsive Breakpoints

```
Mobile:     < 576px
Tablet:     576px - 1024px
Desktop:    > 1024px

Grid Layouts:
Mobile:     1 column
Tablet:     2 columns
Desktop:    3-4 columns
```

---

## ⌨️ Keyboard Navigation

```
Tab:       Navigate between elements
Enter:     Activate buttons/submit forms
Escape:    Close modals/cancel actions
Arrow Keys: Navigate tables/lists
```

---

## ♿ Accessibility

- ✅ ARIA labels
- ✅ Semantic HTML
- ✅ Color contrast ratios
- ✅ Keyboard navigation
- ✅ Focus indicators
- ✅ Form validation messages

---

## 🔊 User Feedback

### Success Messages
```
✅ Expense submitted successfully!
✅ Approval completed!
✅ Expense updated!
```

### Error Messages
```
❌ Invalid email format
❌ Amount must be greater than 0
❌ Failed to submit expense
```

### Loading States
```
Loading data...
[Spinner animation]
```

---

## 📊 State Indicators

```
PENDING   → ⏳ (Yellow)  - Awaiting action
APPROVED  → ✅ (Green)   - Completed
REJECTED  → ❌ (Red)     - Rejected
SUBMITTED → 📤 (Blue)    - In process
```

---

## 🎭 Dark Mode Ready

All colors are defined in CSS variables, making it easy to implement dark mode:

```css
:root {
  --primary-bg: #ffffff;
  --primary-text: #2c3e50;
  --accent-color: #007bff;
}

@media (prefers-color-scheme: dark) {
  :root {
    --primary-bg: #1a1a1a;
    --primary-text: #ecf0f1;
    --accent-color: #4a9eff;
  }
}
```

---

## 📱 Mobile Optimizations

- Touch-friendly button sizes (44px min)
- Simplified navigation
- Single-column layouts
- Readable font sizes
- Minimal scrolling
- Fast interactions

---

## 🚀 Performance Indicators

- Page Load: < 2 seconds
- API Response: < 1 second
- Animation Smoothness: 60 FPS
- Mobile Lighthouse: 90+

---

## 🎉 Microinteractions

- Button hover effects
- Smooth transitions
- Loading spinners
- Success animations
- Error shake
- Scroll smooth behavior

---

This comprehensive UI/UX guide ensures:
✅ Consistency across pages
✅ Professional appearance
✅ Intuitive user experience
✅ Accessibility compliance
✅ Mobile responsiveness
✅ Performance optimization
