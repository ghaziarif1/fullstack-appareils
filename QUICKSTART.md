# Quick Start Guide - DeviceManager Application

## ⚡ Quick Start

### Step 1: Configure MongoDB
Before running the application, you need to set up MongoDB Atlas:

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new project
4. Create a cluster (name it "Cluster0")
5. Create a database called "appareilsDB"
6. Get your connection string from "Connect" button
7. Update `server.js` with your credentials:
   ```javascript
   mongoose.connect(
     "mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/appareilsDB?retryWrites=true&w=majority"
   )
   ```

### Step 2: Install Global Dependencies (First Time Only)
```bash
npm install -g @angular/cli
npm install -g nodemon
```

### Step 3: Run the Application

#### Option A: Development Mode (Two Terminals)

**Terminal 1 - Frontend (Angular):**
```bash
cd appname
npm install  # (if not already installed)
ng serve
# Frontend runs at http://localhost:4200
```

**Terminal 2 - Backend (Node.js):**
```bash
# From the root lab2 folder
npm install  # (if not already installed)
nodemon server.js
# Backend runs at http://localhost:3001
```

#### Option B: Production Mode (Full Stack)

```bash
# Build Angular
cd appname
ng build --output-path ../backend/public
cd ..

# Run full stack
npm start
# App runs at http://localhost:3001
```

### Step 4: Access the Application

**Development:**
- Frontend: http://localhost:4200
- Backend API: http://localhost:3001/api/appareils

**Production:**
- Full App: http://localhost:3001

## 📋 What's Included

### Frontend (Angular)
- ✅ Bootstrap 5 CSS Framework
- ✅ Responsive Design
- ✅ 7 Components (Welcome, AppareilDashboard, Appareil, AppareilDetail, Authentif, Contact, Premier)
- ✅ Routing & Navigation
- ✅ Forms with 2-way binding
- ✅ List rendering with ngFor
- ✅ Conditional styling with ngClass
- ✅ API integration with HttpClient

### Backend (Node.js/Express)
- ✅ Express REST API
- ✅ MongoDB Database Integration
- ✅ CRUD Operations
- ✅ Mongoose ODM
- ✅ Static File Serving

## 🧪 Test the Application

1. Navigate to the "Appareils" page
2. View the list of devices
3. Click "Allumer Tout" to turn on all devices
4. Click individual device buttons to toggle status
5. Click "Détail" to view device details
6. Try the 2-way binding by editing device names

## 📁 Project Structure

```
lab2/
├── appname/                          # Angular Application
│   ├── src/app/
│   │   ├── models/
│   │   │   └── appareil.model.ts     # Device model
│   │   ├── services/
│   │   │   └── appareil.ts           # Device service
│   │   ├── premier/                  # Sample component
│   │   ├── appareil/                 # Device item component
│   │   ├── appareil-dashboard/       # Main dashboard
│   │   ├── appareil-detail/          # Detail view
│   │   ├── welcome/                  # Home page
│   │   ├── authentif/                # Login page
│   │   ├── contact/                  # Contact page
│   │   ├── app.ts                    # Root component
│   │   ├── app.html                  # Root template
│   │   ├── app-module.ts             # Module config
│   │   └── app-routing-module.ts     # Routing config
│   └── package.json
├── backend/
│   ├── models/
│   │   └── appareil.model.js         # Mongoose model
│   ├── routes/
│   │   └── appareil.route.js         # API routes
│   └── public/                       # Built Angular app
├── server.js                         # Express server
├── package.json                      # Backend dependencies
└── README.md                         # Full documentation
```

## 🔧 Common Tasks

### Add a new device to database
```bash
# Use Postman or curl
POST http://localhost:3001/api/appareils
Content-Type: application/json

{
  "name": "Nouveau Appareil",
  "status": "Eteint"
}
```

### Update a device
```bash
PUT http://localhost:3001/api/appareils/{id}
Content-Type: application/json

{
  "name": "Appareil Modifié",
  "status": "Allumé"
}
```

### Delete a device
```bash
DELETE http://localhost:3001/api/appareils/{id}
```

### Get all devices
```bash
GET http://localhost:3001/api/appareils
```

## ⚙️ Troubleshooting

| Issue | Solution |
|-------|----------|
| `Cannot find module 'express'` | Run `npm install` in root folder |
| `Cannot find module '@angular/cli'` | Install globally: `npm install -g @angular/cli` |
| `Port 3001 already in use` | Kill process on port 3001 or change port in server.js |
| `MongoDB connection error` | Check connection string and firewall settings |
| `ng: command not found` | Install Angular CLI: `npm install -g @angular/cli` |

## 📚 Key Features Implemented

✅ String Interpolation ({{ name }})
✅ Event Binding (@click)
✅ Two-Way Binding ([(ngModel)])
✅ Structural Directives (*ngFor, *ngIf)
✅ Attribute Binding ([ngClass])
✅ Service Injection
✅ HTTP Client Integration
✅ Observable & RxJS
✅ Angular Routing
✅ Bootstrap Integration
✅ Responsive Design
✅ CRUD Operations

## 📝 Notes

- The frontend and backend communicate via HTTP at `http://localhost:3001/api/appareils/`
- Bootstrap provides responsive grid layout and styling
- The app uses NgModule-based architecture (not standalone)
- FormsModule enables 2-way binding with ngModel
- HttpClient is configured for API calls
- All API responses are JSON formatted
- MongoDB uses Mongoose for schema validation

## 🚀 Next Steps

1. Customize the device list with your data
2. Add authentication to the login page
3. Implement user dashboard
4. Add device configuration options
5. Deploy to cloud platform (Heroku, AWS, Azure, etc.)

---

**For complete documentation, see README.md**
