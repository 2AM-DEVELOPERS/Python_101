# Full-Stack Data Management & Reporting Application

## 1. Project Overview

A full-stack web application built with **Next.js** and **Python FastAPI** that allows authenticated users to enter and manage data, view records, generate PDF reports, and export data into formatted Excel files.

The application will support:

- User authentication and authorization
- Login / logout
- Dashboard / landing page
- Multiple application routes
- Multi-step data-entry forms
- Draft and submitted records
- Record search, filtering, sorting, and pagination
- PDF report generation
- Excel file generation
- Report history
- Admin functionality
- Optional audit logging, notifications, Redis, and cloud storage

---

# 2. Technology Stack

## Frontend

| Technology | Purpose |
|---|---|
| Next.js | Frontend framework and routing |
| TypeScript | Type safety |
| React | UI development |
| Tailwind CSS | Styling |
| React Hook Form | Form management |
| Zod | Frontend validation |
| Fetch / Axios | API communication |

## Backend

| Technology | Purpose |
|---|---|
| Python | Backend language |
| FastAPI | REST API framework |
| Pydantic | Request/response validation |
| SQLAlchemy | ORM |
| Alembic | Database migrations |
| JWT | Authentication |
| Argon2 / bcrypt | Password hashing |

## Database

| Technology | Purpose |
|---|---|
| PostgreSQL | Primary relational database |

## File Generation

| Technology | Purpose |
|---|---|
| ReportLab | PDF report generation |
| openpyxl | Excel workbook generation |

## Optional Infrastructure

| Technology | Purpose |
|---|---|
| Redis | Caching / background-job support |
| Celery / RQ | Background PDF/Excel generation |
| AWS S3 | File storage |
| Docker | Containerization |
| GitHub Actions | CI/CD |
| Vercel | Next.js deployment |
| AWS / Render / Railway | FastAPI deployment |

---

# 3. High-Level Architecture

```text
                           USER
                            |
                            v
                  +---------------------+
                  |      Next.js        |
                  |     Frontend        |
                  +----------+----------+
                             |
                             | HTTPS / REST API
                             v
                  +---------------------+
                  |      FastAPI        |
                  |    Python Backend   |
                  +----------+----------+
                             |
              +--------------+--------------+
              |              |              |
              v              v              v
       +-------------+ +-----------+ +-------------+
       | PostgreSQL  | |   Redis   | |    S3       |
       |  Database   | |  Optional | |   Optional  |
       +-------------+ +-----------+ +-------------+
              |
              |
              v
       +----------------------+
       |  Report Services     |
       |                      |
       |  ReportLab -> PDF    |
       |  openpyxl  -> Excel  |
       +----------------------+
```

---

# 4. Application Flow

```text
User
 |
 v
Login
 |
 v
Authentication
 |
 +----------------------------+
 |                            |
 v                            v
Dashboard                  Logout
 |
 +-------------------------------+
 |               |               |
 v               v               v
Data Entry     Records         Reports
 |               |               |
 v               v               v
Submit         View/Edit       Generate
 |               |              PDF/Excel
 v               |               |
Database <-------+---------------+
```

---

# 5. Main Application Modules

## 5.1 Authentication

Features:

- Login
- Logout
- Forgot password
- Reset password
- JWT authentication
- Password hashing
- Token expiration
- Protected routes
- Role-based authorization

### Roles

#### User

- Create data
- Save drafts
- Edit own records
- View own records
- Generate PDF
- Generate Excel

#### Admin

- View all users
- View all records
- Manage users
- View reports
- Export data
- View audit logs

---

# 6. Application Routes

## Public Routes

```text
/login
/forgot-password
/reset-password
```

## Protected Routes

```text
/dashboard
/data-entry
/records
/records/[id]
/reports
/profile
```

## Admin Routes

```text
/admin/users
/admin/records
/admin/reports
/admin/audit-logs
```

---

# 7. Dashboard

The dashboard will provide a high-level overview of the user's data.

Example:

```text
+------------------------------------------------+
| Dashboard                                      |
+------------------------------------------------+
| Total Entries | Completed | Drafts | Reports  |
|      150      |    120    |   30   |    85    |
+------------------------------------------------+

Recent Records

ID       Name        Status       Created
001      John        Completed    21 Aug
002      Alex        Draft        21 Aug
003      Rahul       Completed    20 Aug
```

Possible dashboard features:

- Total records
- Completed records
- Draft records
- Reports generated
- Recent records
- Quick actions
- Recent activity

---

# 8. Data Entry Module

The data-entry functionality should use a multi-step form rather than one very large form.

```text
Step 1
Personal Information
        |
        v
Step 2
Organization Information
        |
        v
Step 3
Project Information
        |
        v
Step 4
Financial Information
        |
        v
Step 5
Additional Information
        |
        v
Step 6
Review
        |
        v
Submit
```

## Form Features

- Client-side validation
- Server-side validation
- Save as draft
- Continue later
- Edit existing records
- Review before submission
- Error handling
- Required-field validation

### Validation

Frontend:

```text
React Hook Form
        +
       Zod
```

Backend:

```text
FastAPI
   +
Pydantic
```

Both layers should validate the incoming data.

---

# 9. Records Module

The records page will display submitted and draft data.

Example:

| ID | Name | Category | Status | Created | Actions |
|---|---|---|---|---|---|
| 001 | John | A | Completed | 21 Aug | View |
| 002 | Alex | B | Draft | 21 Aug | Edit |
| 003 | Rahul | A | Completed | 20 Aug | View |

Features:

- Search
- Filtering
- Sorting
- Pagination
- View
- Edit
- Delete
- Export
- Status filtering

---

# 10. PDF Report Generation

Users can generate a PDF report from a submitted record.

## Flow

```text
Next.js
   |
   | POST /reports/{id}/pdf
   v
FastAPI
   |
   +-- Fetch record
   |
   +-- Validate data
   |
   +-- Build report
   |
   +-- ReportLab
   |
   v
PDF File
   |
   v
Browser Download / Preview
```

## PDF Contents

```text
====================================
              REPORT
====================================

Report ID: 001
Generated: 21-Aug-2026

PERSONAL INFORMATION
------------------------------------
Name:
Email:
Phone:

ORGANIZATION INFORMATION
------------------------------------
Organization:
Department:

PROJECT INFORMATION
------------------------------------
Project:
Category:
Start Date:

SUMMARY
------------------------------------
...

====================================
```

Possible enhancements:

- Company logo
- Header and footer
- Page numbers
- Tables
- Signature section
- Generated timestamp
- Custom report templates

---

# 11. Excel Generation

The application will generate formatted Excel workbooks from application data.

## Flow

```text
Next.js
   |
   | POST /reports/{id}/excel
   v
FastAPI
   |
   +-- Fetch data
   |
   +-- Process data
   |
   +-- Generate workbook
   |
   +-- openpyxl
   |
   v
Excel File
   |
   v
Browser Download
```

## Workbook Structure

```text
Report.xlsx

+-------------------+
| Summary           |
+-------------------+
| User Data         |
+-------------------+
| Project Data      |
+-------------------+
| Metadata          |
+-------------------+
```

Excel features:

- Multiple sheets
- Formatted headers
- Column widths
- Filters
- Freeze panes
- Borders
- Formulas
- Conditional formatting
- Auto-adjusted columns

---

# 12. Reports Module

The reports page will maintain a history of generated reports.

Example:

| Report ID | Generated By | Type | Date | Action |
|---|---|---|---|---|
| 001 | John | PDF | 21 Aug | View |
| 002 | John | Excel | 21 Aug | Download |
| 003 | Admin | PDF | 20 Aug | View |

Features:

- Generate PDF
- Generate Excel
- View report history
- Download generated files
- Track who generated the report
- Track report type
- Track generation timestamp

---

# 13. Database Design

## Users

```text
users
--------------------------------
id
name
email
password_hash
role
is_active
created_at
updated_at
```

## Data Entries

```text
data_entries
--------------------------------
id
user_id
status
personal_data
organization_data
project_data
financial_data
additional_data
submitted_at
created_at
updated_at
```

## Reports

```text
reports
--------------------------------
id
data_entry_id
generated_by
report_type
file_path
created_at
```

## Optional Audit Logs

```text
audit_logs
--------------------------------
id
user_id
action
entity_type
entity_id
metadata
created_at
```

### Important Database Principle

Avoid storing the entire application dataset as one unstructured JSON object unless there is a strong reason to do so.

Use proper relational columns/tables for frequently searched, filtered, or reported fields.

---

# 14. Backend API Structure

Example API endpoints:

## Authentication

```text
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
```

## Users

```text
GET    /api/users/me
PUT    /api/users/me
GET    /api/admin/users
```

## Data Entries

```text
POST   /api/entries
GET    /api/entries
GET    /api/entries/{id}
PUT    /api/entries/{id}
DELETE /api/entries/{id}
POST   /api/entries/{id}/submit
```

## Reports

```text
POST   /api/reports/{id}/pdf
POST   /api/reports/{id}/excel
GET    /api/reports
GET    /api/reports/{id}
```

---

# 15. Backend Folder Structure

```text
backend/
│
├── app/
│   ├── main.py
│   │
│   ├── api/
│   │   ├── auth.py
│   │   ├── users.py
│   │   ├── entries.py
│   │   └── reports.py
│   │
│   ├── models/
│   │   ├── user.py
│   │   ├── entry.py
│   │   └── report.py
│   │
│   ├── schemas/
│   │   ├── auth.py
│   │   ├── user.py
│   │   ├── entry.py
│   │   └── report.py
│   │
│   ├── services/
│   │   ├── auth_service.py
│   │   ├── entry_service.py
│   │   ├── pdf_service.py
│   │   └── excel_service.py
│   │
│   ├── database/
│   │   ├── database.py
│   │   └── migrations/
│   │
│   └── core/
│       ├── config.py
│       ├── security.py
│       └── dependencies.py
│
├── tests/
├── requirements.txt
├── .env
└── Dockerfile
```

---

# 16. Next.js Folder Structure

```text
frontend/
│
├── app/
│   ├── login/
│   │   └── page.tsx
│   │
│   ├── dashboard/
│   │   └── page.tsx
│   │
│   ├── data-entry/
│   │   └── page.tsx
│   │
│   ├── records/
│   │   ├── page.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   │
│   ├── reports/
│   │   └── page.tsx
│   │
│   ├── profile/
│   │   └── page.tsx
│   │
│   └── admin/
│       ├── users/
│       ├── records/
│       └── reports/
│
├── components/
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   ├── DataTable.tsx
│   ├── Loading.tsx
│   └── forms/
│
├── services/
│   ├── auth.ts
│   ├── entries.ts
│   └── reports.ts
│
├── hooks/
├── types/
├── lib/
├── middleware.ts
├── package.json
└── Dockerfile
```

---

# 17. Authentication Architecture

```text
                    Login
                      |
                      v
                  Next.js
                      |
                      | POST credentials
                      v
                  FastAPI
                      |
                Validate User
                      |
                      v
                Password Hash
                      |
                      v
                 JWT Token
                      |
                      v
                  Next.js
                      |
                      v
              Protected Routes
```

Protected pages should verify authentication before allowing access.

Role-based access should additionally verify:

```text
User -> User routes
Admin -> User + Admin routes
```

---

# 18. Error Handling

The application should have consistent error handling.

## Frontend

Handle:

- Validation errors
- Unauthorized requests
- Forbidden requests
- Not found
- Server errors
- Network errors

## Backend

Use consistent API responses:

```json
{
  "success": false,
  "message": "Unable to process request",
  "error_code": "ENTRY_NOT_FOUND"
}
```

---

# 19. Security

Security should be considered from the beginning.

- Password hashing
- JWT expiration
- Protected API endpoints
- Role-based authorization
- Input validation
- SQL injection protection through ORM
- CORS configuration
- Environment variables for secrets
- Secure file handling
- File type validation
- Rate limiting where appropriate
- Audit logging for sensitive operations

Never commit:

```text
.env
database passwords
JWT secrets
API keys
AWS credentials
```

---

# 20. Optional Advanced Architecture

For large PDF/Excel files, generation can be moved to a background worker.

```text
Next.js
   |
   v
FastAPI
   |
   v
Redis Queue
   |
   v
Background Worker
   |
   +----------+
   |          |
   v          v
 ReportLab  openpyxl
   |          |
   v          v
   PDF       Excel
      \       /
       \     /
        v   v
        S3
```

The UI can then show:

```text
Generating Report...

[████████████░░░░] 75%

Your report will be available shortly.
```

This is optional for the first version.

---

# 21. Development Phases

## Phase 1 — Project Setup

- [ ] Create Next.js application
- [ ] Create FastAPI application
- [ ] Configure PostgreSQL
- [ ] Configure environment variables
- [ ] Configure Git
- [ ] Setup basic API communication

## Phase 2 — Authentication

- [ ] User model
- [ ] Registration / seed users
- [ ] Login
- [ ] Logout
- [ ] JWT authentication
- [ ] Password hashing
- [ ] Protected Next.js routes
- [ ] Role-based authorization

## Phase 3 — Dashboard

- [ ] Dashboard layout
- [ ] Sidebar
- [ ] Navbar
- [ ] Statistics cards
- [ ] Recent records
- [ ] Protected dashboard

## Phase 4 — Data Entry

- [ ] Database model
- [ ] Multi-step form
- [ ] Form validation
- [ ] Save draft
- [ ] Edit draft
- [ ] Submit record
- [ ] Backend validation

## Phase 5 — Records

- [ ] Records table
- [ ] Search
- [ ] Filters
- [ ] Sorting
- [ ] Pagination
- [ ] View record
- [ ] Edit record
- [ ] Delete record

## Phase 6 — PDF Generation

- [ ] PDF service
- [ ] Report template
- [ ] Generate PDF endpoint
- [ ] Download PDF
- [ ] Report history

## Phase 7 — Excel Generation

- [ ] Excel service
- [ ] Workbook template
- [ ] Multiple sheets
- [ ] Formatting
- [ ] Generate Excel endpoint
- [ ] Download Excel

## Phase 8 — Admin

- [ ] Admin dashboard
- [ ] User management
- [ ] Record management
- [ ] Report management
- [ ] Audit logs

## Phase 9 — Production Improvements

- [ ] Docker
- [ ] Unit tests
- [ ] Integration tests
- [ ] CI/CD
- [ ] Logging
- [ ] Error monitoring
- [ ] Redis
- [ ] S3
- [ ] Background jobs

---

# 22. Recommended MVP

The first working version should contain only:

```text
Login
  ↓
Dashboard
  ↓
Data Entry
  ↓
Save / Submit
  ↓
Records
  ↓
Generate PDF
  ↓
Generate Excel
```

Once this works end-to-end, add:

```text
Admin
Reports History
Search / Filters
Audit Logs
Redis
S3
Background Jobs
Docker
CI/CD
```

This approach keeps the first release manageable while leaving room to evolve the application into a production-grade system.

---

# 23. Final Architecture

```text
                                      ┌──────────────────┐
                                      │       User       │
                                      └────────┬─────────┘
                                               │
                                               v
                              ┌─────────────────────────────┐
                              │          Next.js            │
                              │        TypeScript           │
                              │                             │
                              │ Login / Dashboard           │
                              │ Data Entry / Records        │
                              │ Reports / Admin             │
                              └──────────────┬──────────────┘
                                             │
                                      HTTPS / REST
                                             │
                                             v
                              ┌─────────────────────────────┐
                              │          FastAPI             │
                              │           Python             │
                              │                             │
                              │ Auth / Users / Entries      │
                              │ Reports / Business Logic    │
                              └──────┬──────────┬───────────┘
                                     │          │
                      ┌──────────────┘          └──────────────┐
                      v                                         v
             ┌─────────────────┐                       ┌─────────────────┐
             │   PostgreSQL    │                       │ Report Services │
             │                 │                       │                 │
             │ Users           │                       │ ReportLab       │
             │ Entries         │                       │     ↓           │
             │ Reports         │                       │    PDF          │
             │ Audit Logs      │                       │                 │
             └─────────────────┘                       │ openpyxl        │
                                                       │     ↓           │
                                                       │   Excel         │
                                                       └────────┬────────┘
                                                                │
                                             ┌──────────────────┴────────────┐
                                             v                               v
                                      ┌─────────────┐                 ┌─────────────┐
                                      │    Redis    │                 │   AWS S3    │
                                      │  Optional   │                 │  Optional   │
                                      └─────────────┘                 └─────────────┘
```

---

# 24. Project Goal

The final application should demonstrate a complete full-stack workflow:

**Authentication → Authorization → Data Entry → Database → Data Management → PDF Generation → Excel Generation → Reporting**

The architecture should remain modular so that additional modules, users, reports, integrations, and infrastructure can be added without significantly restructuring the application.
