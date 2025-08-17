# ICU Management System

A comprehensive healthcare management system designed for Intensive Care Units (ICUs) with role-based access control and modern UI/UX.

## 🏗️ Project Structure

### Root Level
```
ICU-Management-system/
├── package.json              # Unified package.json for both frontend and backend
├── frontend/                 # React.js frontend application
├── backend/                  # Node.js/Express backend API
├── README.md                 # This file
└── .gitignore               # Git ignore file
```

### Frontend Structure (Role-Based & Component-Based)

```
frontend/src/
├── components/               # Reusable UI components
│   ├── ui/                   # Basic UI components (Alert, LoadingSpinner, etc.)
│   ├── forms/                # Form components (LoginForm, RegisterForm, etc.)
│   ├── dashboard/            # Dashboard-specific components (DashboardCard, etc.)
│   └── layout/               # Layout components (Navigation, etc.)
├── pages/                    # Page components organized by role
│   ├── auth/                 # Authentication pages
│   │   ├── LoginForm.jsx
│   │   ├── LoginForm.css
│   │   ├── RegisterForm.jsx
│   │   └── RegisterForm.css
│   ├── admin/                # Admin-specific pages
│   │   ├── AdminPage.jsx
│   │   └── AdminPage.module.css
│   ├── manager/              # Manager-specific pages
│   │   ├── ManagerDashboard.jsx
│   │   ├── ManagerDashboard.module.css
│   │   ├── EmployeeMgmt.jsx
│   │   └── EmployeeMgmt.module.css
│   ├── doctor/               # Doctor-specific pages
│   │   ├── Doctor.jsx
│   │   └── Doctor.module.css
│   ├── patient/              # Patient-specific pages
│   │   ├── UserHomeScreen.jsx
│   │   ├── UserHomeScreen.module.css
│   │   ├── PatientHomePage.jsx
│   │   ├── PatientHomePage.module.css
│   │   ├── UpdateMedicalDetails.jsx
│   │   └── UpdateMedicalDetails.module.css
│   ├── nurse/                # Nurse-specific pages
│   ├── receptionist/         # Receptionist-specific pages

│   └── shared/               # Shared/common pages
│       ├── LandingPage.jsx
│       ├── LandingPage.module.css
│       ├── Homepage.jsx
│       ├── Homepage.module.css
│       ├── PageNotFound.jsx
│       └── PrivateRoute.jsx
├── utils/                    # Utility functions
│   ├── api.js                # API configuration and common functions
│   ├── auth.js               # Authentication utility functions
│   └── validation.js         # Form validation utility functions
├── assets/                   # Static assets (images, icons, etc.)
├── App.jsx                   # Main application component with routing
├── main.jsx                  # Application entry point
└── index.css                 # Global styles and design system
```

### Backend Structure (Service-Oriented Architecture)

```
backend/
├── controllers/              # Request handlers (thin controllers)
│   ├── userController.js
│   ├── adminController.js
│   ├── managerController.js
│   ├── doctorController.js
│   ├── patientController.js
│   ├── nurseController.js
│   └── receptionistController.js
├── services/                 # Business logic layer
│   ├── userService.js
│   ├── hospitalService.js
│   └── icuService.js
├── models/                   # Database models
│   ├── userModel.js
│   ├── hospitalmodel.js
│   ├── icuModel.js
│   ├── departmentModel.js
│   ├── feedbackModel.js
│   ├── healthReportModel.js
│   ├── medicalHistoryModel.js
│   ├── roomModel.js
│   ├── serviceModel.js
│   ├── shiftModel.js
│   ├── taskModel.js
│   ├── vacationRequestModel.js
│   └── visitorsRoomModel.js
├── routes/                   # API route definitions
│   ├── userRoutes.js
│   ├── adminRoutes.js
│   ├── managerRoutes.js
│   ├── doctorRoutes.js
│   ├── patientRoutes.js
│   ├── nurseRoutes.js
│   ├── receptionistRoutes.js
│   └── hospitalRoutes.js
├── utils/                    # Utility functions and middleware
│   ├── authMiddleware.js
│   ├── errorHandler.js
│   ├── token.js
│   └── databaseCleanup.js
├── scripts/                  # Database maintenance scripts
│   └── cleanupDatabase.js
└── index.js                  # Main server entry point
```
└── README.md                 # This file
```

### Frontend Structure (Role-Based & Component-Based)

```
frontend/src/
├── components/               # Reusable UI components
│   ├── ui/                   # Basic UI components (Button, Input, etc.)
│   ├── forms/                # Form components (LoginForm, RegisterForm, etc.)
│   ├── dashboard/            # Dashboard-specific components
│   └── layout/               # Layout components (Navigation, Sidebar, etc.)
├── pages/                    # Page components organized by role
│   ├── auth/                 # Authentication pages
│   │   ├── LoginForm.jsx
│   │   ├── LoginForm.css
│   │   ├── RegisterForm.jsx
│   │   └── RegisterForm.css
│   ├── admin/                # Admin-specific pages
│   │   └── AdminDashboard.jsx
│   ├── manager/              # Manager-specific pages
│   │   ├── ManagerDashboard.jsx
│   │   └── ManagerDashboard.module.css
│   ├── doctor/               # Doctor-specific pages
│   │   └── DoctorDashboard.jsx
│   ├── nurse/                # Nurse-specific pages
│   │   └── NurseDashboard.jsx
│   ├── patient/              # Patient-specific pages
│   │   └── PatientDashboard.jsx
│   ├── receptionist/         # Receptionist-specific pages
│   │   └── ReceptionistDashboard.jsx

│   └── shared/               # Shared/common pages
│       ├── LandingPage.jsx
│       └── LandingPage.module.css
├── assets/                   # Static assets (images, icons, etc.)
├── App.jsx                   # Main application component with routing
├── main.jsx                  # Application entry point
└── index.css                 # Global styles and design system
```

### Backend Structure

```
backend/
├── controllers/              # Route controllers
│   ├── adminController.js
│   ├── doctorController.js
│   ├── managerController.js
│   ├── nurseController.js
│   ├── patientController.js
│   ├── receptionistController.js
│   └── userController.js
├── models/                   # Database models
├── routes/                   # API routes
├── utils/                    # Utility functions
├── index.js                  # Server entry point
└── package.json              # Backend dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (>= 18.0.0)
- npm (>= 8.0.0)
- MongoDB

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ICU-Management-system
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   # Create .env file in backend directory
   cp backend/.env.example backend/.env
   # Edit the .env file with your configuration
   ```

4. **Run database cleanup (optional but recommended)**
   ```bash
   npm run db:cleanup
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

This will start both frontend (port 5173) and backend (port 3030) servers concurrently.

## 📋 Available Scripts

### Root Level Scripts
- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:frontend` - Start only frontend development server
- `npm run dev:backend` - Start only backend development server
- `npm run build` - Build frontend for production
- `npm run install:all` - Install dependencies for all packages
- `npm run lint` - Run linting for both frontend and backend
- `npm run clean` - Remove all node_modules directories
- `npm run setup` - Complete setup (install + build)
- `npm run db:cleanup` - Run database cleanup and validation
- `npm run db:validate` - Validate database integrity only

### Frontend Scripts
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend Scripts
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Design System

The application uses a comprehensive design system with:

### Colors
- **Primary**: Medical blue theme (#3B82F6 to #1E40AF)
- **Success**: Green (#10B981 to #047857)
- **Warning**: Yellow (#F59E0B to #D97706)
- **Error**: Red (#EF4444 to #DC2626)
- **Neutral**: Gray scale (#F9FAFB to #111827)

### Typography
- **Font Family**: Inter
- **Font Sizes**: xs, sm, base, lg, xl, 2xl, 3xl, 4xl
- **Font Weights**: 400, 500, 600, 700, 800

### Spacing
- **Scale**: 1px to 20px (--space-1 to --space-20)
- **Consistent spacing throughout the application**

### Components
- **Modern UI components** with hover effects and animations
- **Responsive design** for all screen sizes
- **Accessibility features** including keyboard navigation
- **Loading states** and error handling

## 🔐 Role-Based Access Control

The system supports multiple user roles:

### Admin
- Manage hospitals and ICUs
- View system-wide analytics
- User management

### Manager
- Manage ICU operations
- Employee management
- Vacation request approval

### Doctor
- Patient care management
- Medical records
- Treatment planning

### Nurse
- Patient monitoring
- Care coordination
- Shift management

### Patient
- View medical records
- Update personal information
- Communication with healthcare team

### Receptionist
- Patient registration
- Appointment scheduling
- Visitor management



## 🛣️ Routing Structure

### Public Routes
- `/` - Landing page
- `/login` - Login form
- `/register` - Registration form

### Role-Based Routes
- `/admin/*` - Admin pages
- `/manager/*` - Manager pages
- `/doctor/*` - Doctor pages
- `/nurse/*` - Nurse pages
- `/patient/*` - Patient pages
- `/receptionist/*` - Receptionist pages


### Legacy Routes
Maintained for backward compatibility with existing links.

## 🔧 Development

### Code Organization
- **Role-based pages**: Each role has its own directory under `pages/`
- **Component-based architecture**: Reusable components organized by type
- **CSS Modules**: Scoped styling for components
- **Design system**: Consistent styling with CSS variables

### Recent Refactoring Improvements

#### Frontend Organization
- **Clean Structure**: Organized pages into role-based directories (`auth/`, `admin/`, `manager/`, `doctor/`, `patient/`, etc.)
- **Component Categorization**: Components organized into `ui/`, `forms/`, `dashboard/`, and `layout/` directories
- **Utility Functions**: Created `utils/` directory with `api.js`, `auth.js`, and `validation.js`
- **Consistent Imports**: Updated all import paths to reflect new structure
- **Removed Duplicates**: Cleaned up duplicate files and unused code

#### Backend Restructuring
- **Service Layer**: Added `services/` directory with business logic separation
  - `userService.js` - User management business logic
  - `hospitalService.js` - Hospital management business logic
  - `icuService.js` - ICU management business logic
- **Thin Controllers**: Controllers now focus on request/response handling
- **Database Validation**: Enhanced model validation and relationships

#### Database Cleanup
- **Duplicate Detection**: Automated detection and removal of duplicate records
- **Unique Indexes**: Added unique constraints to prevent future duplicates
- **Data Integrity**: Validation scripts to check for orphaned records and invalid relationships
- **Cleanup Scripts**: `npm run db:cleanup` for automated database maintenance

### Best Practices
- Use TypeScript for better type safety
- Follow ESLint rules
- Write meaningful commit messages
- Test components before deployment
- Maintain responsive design

### Adding New Features
1. Create components in appropriate directories
2. Add routes in `App.jsx`
3. Update navigation if needed
4. Test across different screen sizes
5. Update documentation

## 🚀 Deployment

### Frontend
```bash
npm run build
# Deploy the dist/ folder to your hosting service
```

### Backend
```bash
npm start
# Deploy to your server (Heroku, AWS, etc.)
```

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔒 Security Features

- JWT-based authentication
- Role-based access control
- Input validation
- XSS protection
- CSRF protection
- Rate limiting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**ICU Management System** - Streamlining critical care operations with modern technology. 