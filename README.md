# Project Camp Backend ⛺

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/Node.js-v14%2B-green)

A robust RESTful API designed for collaborative project management. This system enables teams to organize projects, manage hierarchical tasks (tasks & subtasks), maintain project notes, and handle secure user authentication with role-based access control (RBAC).

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture & Security](#-architecture--security)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Permission Matrix](#-permission-matrix)
- [Contact](#-contact)

---

## 🚀 Features

### 🔐 Authentication & Security
- **Secure Auth:** JWT-based authentication with Access and Refresh token rotation.
- **Account Management:** Registration with email verification, secure password reset flows, and password change functionality.
- **RBAC:** Strictly enforced Role-Based Access Control (Admin, Project Admin, Member).

### 📂 Project & Team Management
- **Projects:** Create, list, and manage project details.
- **Team Collaboration:** Invite members via email, manage roles, and track member activity.

### ✅ Task System
- **Hierarchical Tasks:** Create tasks with nested subtasks.
- **Status Tracking:** Workflow management (Todo, In Progress, Done).
- **File Attachments:** Support for multiple file uploads per task (Images/Docs).
- **Assignments:** Assign tasks to specific team members.

### 📝 Notes & Utilities
- **Project Notes:** Dedicated section for project-level documentation.
- **System Health:** Dedicated endpoints for monitoring API uptime.

---

## 🛠 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (or your specific SQL/NoSQL DB)
- **Authentication:** JSON Web Tokens (JWT)
- **File Handling:** Multer
- **Validation:** Joi / Express-Validator
- **Email Services:** Nodemailer (SMTP)

---

## 🛡 Architecture & Security

This API follows a structured **MVC (Model-View-Controller)** pattern and implements strict security measures:

1.  **Token Management:** Uses short-lived Access Tokens and long-lived Refresh Tokens to balance security and user experience.
2.  **Middleware:**
    - `authMiddleware`: Verifies JWT validity.
    - `roleMiddleware`: Checks user permissions against the requested resource.
    - `uploadMiddleware`: Sanitizes and handles file uploads securely.
3.  **Data Isolation:** Users can only access projects and tasks they are explicitly assigned to (unless Super Admin).

---

## 🔌 API Documentation

Base URL: `/api/v1`

### 1. Authentication
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Register new user | Public |
| `POST` | `/auth/login` | Login user | Public |
| `POST` | `/auth/refresh-token` | Refresh access token | Public |
| `GET` | `/auth/verify-email/:token` | Verify email address | Public |
| `POST` | `/auth/forgot-password` | Request password reset | Public |
| `POST` | `/auth/reset-password/:token`| Reset password | Public |
| `POST` | `/auth/logout` | Logout user | User |

### 2. Projects
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/projects` | List all user projects | User |
| `POST` | `/projects` | Create new project | Admin |
| `GET` | `/projects/:id` | Get project details | Member+ |
| `POST` | `/projects/:id/members` | Add member to project | Admin |
| `PUT` | `/projects/:id/members/:uid`| Update member role | Admin |

### 3. Tasks & Subtasks
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/tasks/:projectId` | List project tasks | Member+ |
| `POST` | `/tasks/:projectId` | Create task | Admin/Proj Admin |
| `POST` | `/tasks/:pid/t/:tid/subtasks`| Create subtask | Admin/Proj Admin |
| `PUT` | `/tasks/:pid/st/:sid` | Update subtask status | Member+ |

### 4. Notes
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/notes/:projectId` | List project notes | Member+ |
| `POST` | `/notes/:projectId` | Create note | Admin |

---

## 👮 Permission Matrix

| Feature | Admin | Project Admin | Member |
| :--- | :---: | :---: | :---: |
| **Create Project** | ✅ | ❌ | ❌ |
| **Manage Members** | ✅ | ❌ | ❌ |
| **Create/Edit Tasks** | ✅ | ✅ | ❌ |
| **View Tasks** | ✅ | ✅ | ✅ |
| **Update Subtask Status**| ✅ | ✅ | ✅ |
| **Create/Edit Notes** | ✅ | ❌ | ❌ |
| **View Notes** | ✅ | ✅ | ✅ |

---

## 💻 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Instance (Local or Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone [https://github.com/yourusername/project-camp-backend.git](https://github.com/yourusername/project-camp-backend.git)
   cd project-camp-backend
   
