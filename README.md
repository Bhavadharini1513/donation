# Donation Management System with RBAC 
  
## 1. System Overview  
The Donation Management System is a comprehensive web application designed to streamline the management of donations for non-profit organizations. It incorporates Role-Based Access Control (RBAC) to ensure secure and appropriate access to features based on user roles. The system allows donors to make contributions, staff to manage donations, managers to oversee operations, accountants to handle financial reporting, and administrators to maintain the entire system. 
  
## 2. Roles and Permissions  
The system implements five distinct roles with specific permissions:  
  
- **Admin**: Full system access including user management, donation oversight, and system configuration  
- **Manager**: Can manage donations, staff assignments, and view reports  
- **Accountant**: Access to financial reports, donation tracking, and audit logs  
- **Staff/Volunteer**: Can update donation statuses, add donor information, and view assigned donations  
- **Donor**: Can view their donation history, make new donations, and update their profile 
  
## 3. User Management  
Users can register as donors or be created by admins/managers. The system includes:  
- User registration and authentication  
- Profile management  
- Role assignment (admin/manager only)  
- Password reset functionality  
- Account activation/deactivation 
  
## 4. Donation Management  
Core functionality includes:  
- Donation creation (online forms, manual entry)  
- Donation tracking and status updates  
- Donor information management  
- Recurring donation setup  
- Donation categorization and tagging  
- Receipt generation 
  
## 5. Reporting and Analytics  
The system provides comprehensive reporting:  
- Financial summaries and breakdowns  
- Donation trends and analytics  
- Donor demographics and behavior  
- Campaign performance reports  
- Tax-related documentation  
- Custom report generation 
  
## 6. Security Features  
Security measures include:  
- JWT-based authentication  
- Password hashing with bcrypt  
- Role-based route protection  
- Input validation and sanitization  
- HTTPS enforcement  
- Session management  
- Audit logging 
  
## 7. Technology Stack  
- **Frontend**: React.js with React Router for navigation  
- **Backend**: Node.js with Express.js framework  
- **Database**: MongoDB with Mongoose ODM  
- **Authentication**: JSON Web Tokens (JWT)  
- **Security**: bcrypt for password hashing, CORS for cross-origin requests  
- **Deployment**: Ready for deployment on platforms like Heroku, Vercel, or AWS 
  
## 8. Database Design  
The database consists of two main collections:  
  
**Users Collection:**  
- _id: ObjectId  
- name: String  
- email: String (unique)  
- password: String (hashed)  
- role: String (enum: admin, manager, accountant, staff, donor)  
- isActive: Boolean  
- createdAt: Date  
- updatedAt: Date  
  
**Donations Collection:**  
- _id: ObjectId  
- donorId: ObjectId (ref: Users)  
- amount: Number  
- currency: String  
- description: String  
- category: String  
- status: String (enum: pending, received, processed, cancelled)  
- createdAt: Date  
- updatedAt: Date  
- processedBy: ObjectId (ref: Users) 
  
## 9. API Endpoints  
Key API endpoints include:  
  
**Authentication:**  
- POST /api/auth/register - User registration  
- POST /api/auth/login - User login  
- POST /api/auth/logout - User logout  
  
**Users:**  
- GET /api/users - Get all users (admin/manager)  
- POST /api/users - Create user (admin/manager)  
- PUT /api/users/:id - Update user (admin/manager)  
- DELETE /api/users/:id - Delete user (admin)  
  
**Donations:**  
- GET /api/donations - Get donations (role-based filtering)  
- POST /api/donations - Create donation  
- PUT /api/donations/:id - Update donation  
- DELETE /api/donations/:id - Delete donation (admin/manager)  
  
**Reports:**  
- GET /api/reports/financial - Financial reports (accountant+)  
- GET /api/reports/donations - Donation reports (manager+) 
  
## Getting Started  
  
### Prerequisites  
- Node.js (v14 or higher)  
- MongoDB (local or Atlas)  
- npm or yarn  
  
### Installation  
  
1. Clone the repository  
Unknown command: "install`"


Did you mean one of these?
  npm install # Install a package
  npm uninstall # Remove a package
To see a list of supported npm commands, run:
  npm help
