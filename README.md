# ICU Management System

A comprehensive ICU (Intensive Care Unit) Management System for hospitals, built with a Node.js/Express backend and a React/Vite frontend. This system streamlines hospital operations, staff management, patient tracking, and ICU resource allocation.

## Features
- User authentication and role-based access (Admin, Manager, Doctor, Nurse, Receptionist, Cleaner, Patient)
- Hospital, ICU, and room management
- Employee management (add/remove/assign tasks)
- Patient registration, medical history, and health reports
- Shift and vacation request management
- Feedback and service tracking
- Real-time updates with socket integration

## Project Structure
```
ICU-Management-system/
├── backend/        # Node.js/Express API server
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── utils/
├── frontend/       # React/Vite client app
│   ├── src/
│   ├── public/
│   └── ...
├── package.json    # Workspace-level dependencies
└── README.md       # Project documentation
```

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm or yarn

### Installation
1. **Clone the repository:**
   ```sh
   git clone https://github.com/Faculty-Team-2026/ICU-Management-system.git
   cd ICU-Management-system
   ```
2. **Install dependencies for backend and frontend:**
   ```sh
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

### Running the Application
1. **Start the backend server:**
   ```sh
   cd backend
   npm start
   ```
2. **Start the frontend app:**
   ```sh
   cd frontend
   npm run dev
   ```
3. **Access the app:**
   - Frontend: [http://localhost:5173](http://localhost:5173)
   - Backend: [http://localhost:3030](http://localhost:3030)

## Technologies Used
- **Backend:** Node.js, Express, MongoDB
- **Frontend:** React, Vite, CSS Modules
- **Other:** Socket.io, JWT Authentication

## Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License
This project is licensed under the MIT License.
