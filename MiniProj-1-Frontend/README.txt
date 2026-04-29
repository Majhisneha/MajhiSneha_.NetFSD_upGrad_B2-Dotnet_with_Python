PROJECT: Employee Management System (Mini Project 1)
AUTHOR: Majhi Sneha
BATCH:Batch_02

=========================================================
1. PROJECT OVERVIEW
=========================================================
This is a browser-based Employee Management System built using HTML5, CSS3, Bootstrap 5, JavaScript (ES6+), and jQuery. 
It features a modular, service-oriented architecture with in-memory data storage and authentication.

Features:
- Admin Signup & Login (In-memory authentication)
- Dashboard with KPI summary, department breakdown, and recent employees
- Full CRUD operations (Add, View, Edit, Delete) for employees
- Real-time Search, Filtering, and Sorting
- Responsive design for Desktop, Tablet, and Mobile

=========================================================
2. HOW TO RUN THE APPLICATION
=========================================================
Prerequisites: 
- A modern web browser (Chrome, Firefox, Edge).
- A local web server is recommended (like VS Code Live Server) to avoid CORS issues with ES6 modules, though opening the file directly works in most standard setups.

Steps:
1. Unzip the submitted folder.
2. Open the `index.html` file in a web browser.
   (OR right-click `index.html` -> "Open with Live Server" if using VS Code).
3. You will be redirected to the Login Page.

Default Credentials:
- Username: admin
- Password: admin123

=========================================================
3. HOW TO RUN THE TESTS
=========================================================
Prerequisites:
- Node.js must be installed on your machine.

Steps:
1. Open your terminal/command prompt.
2. Navigate to the project root directory:
   cd "Employee Management System_[YourName]"
3. Install dependencies:
   npm install
4. Run the test suite:
   npm test

Expected Result:
- All unit tests in the `tests/` folder should pass (PASS status).

=========================================================
4. PROJECT STRUCTURE
=========================================================
Employee_Management_System/
├── index.html              (Main entry point)
├── css/
│   └── styles.css          (Custom styles)
├── js/
│   ├── app.js              (Main orchestrator)
│   ├── data.js             (Static data)
│   ├── storageService.js   (Data interface)
│   ├── authService.js      (Auth logic)
│   ├── employeeService.js  (Employee logic)
│   ├── validationService.js(Validation logic)
│   ├── dashboardService.js (Dashboard logic)
│   └── uiService.js        (DOM rendering)
├── tests/                  (Jest unit tests)
├── package.json            (Project config)
└── jest.config.js          (Jest config)