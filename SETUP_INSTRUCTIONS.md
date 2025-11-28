# 🚀 Complete Setup & Run Instructions

## Prerequisites Installation

### 1. Install Node.js (if not already installed)
- Download from: https://nodejs.org/ (LTS version recommended)
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

### 2. Install Angular CLI (First Time Only)
```bash
npm install -g @angular/cli
```

### 3. Install Nodemon (Optional but recommended for development)
```bash
npm install -g nodemon
```

---

## Step-by-Step Setup Guide

### Step 1: Navigate to Project Root
```bash
cd "c:\Users\ghazi\OneDrive\Desktop\M1 DevOps\Mr Wahid\lab2"
```

### Step 2: Install Backend Dependencies
```bash
npm install
```
This installs Express and Mongoose for the backend.

### Step 3: Install Frontend Dependencies
```bash
cd appname
npm install
cd ..
```
This installs Angular dependencies in the appname folder.

### Step 4: Configure MongoDB Atlas

**⚠️ IMPORTANT: Do this before running the server!**

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (or log in if you have an account)
3. Create a new project
4. Create a new cluster (free tier is fine):
   - Select AWS as cloud provider
   - Name it "Cluster0"
5. Create a database user:
   - Go to "Database Access"
   - Add a new user with username and password
   - Save these credentials
6. Whitelist your IP:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Select "Allow access from anywhere" (for development)
7. Get connection string:
   - Click "Connect" on the cluster
   - Select "Connect your application"
   - Copy the connection string (looks like):
     ```
     mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/myFirstDatabase?retryWrites=true&w=majority
     ```

8. **Update `server.js` with your credentials:**
   Open the file: `server.js`
   
   Find this line (around line 8):
   ```javascript
   mongoose.connect(
     "mongodb+srv://VOTRE_USER:VOTRE_PASSWORD@cluster0.rpxl2.mongodb.net/appareilsDB?retryWrites=true&w=majority&appName=Cluster0"
   )
   ```
   
   Replace `VOTRE_USER` and `VOTRE_PASSWORD` with your actual MongoDB credentials.
   The final URL should look like:
   ```javascript
   mongoose.connect(
     "mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/appareilsDB?retryWrites=true&w=majority&appName=Cluster0"
   )
   ```

---

## Running the Application

### Development Mode (Recommended for Testing)

**Step 1: Start Backend Server (Terminal 1)**
```bash
cd "c:\Users\ghazi\OneDrive\Desktop\M1 DevOps\Mr Wahid\lab2"
nodemon server.js
```

**Expected Output:**
```
[nodemon] 2.x.x
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,json
Connexion à MongoDB réussie !
Server listening on port 3001...
```

**Step 2: Start Frontend Server (Terminal 2)**
```bash
cd "c:\Users\ghazi\OneDrive\Desktop\M1 DevOps\Mr Wahid\lab2\appname"
ng serve
```

**Expected Output:**
```
⠙ Building...
✔ Compiled successfully.

★ Executing browser-sync...

  [BS] Access URLs:
    Local: http://localhost:4200
    UI: http://localhost:3001
```

**Step 3: Open in Browser**
- Frontend: http://localhost:4200
- Backend API: http://localhost:3001/api/appareils

---

### Production Mode (Full Stack Deployment)

**Step 1: Build the Frontend**
```bash
cd "c:\Users\ghazi\OneDrive\Desktop\M1 DevOps\Mr Wahid\lab2\appname"
ng build --output-path ../backend/public
```

**Expected Output:**
```
✔ Compiled successfully.
Build at: ...
Hash: ...
Time: ...
```

**Step 2: Start the Full Stack Server**
```bash
cd "c:\Users\ghazi\OneDrive\Desktop\M1 DevOps\Mr Wahid\lab2"
npm start
```

**Expected Output:**
```
Connexion à MongoDB réussie !
Server listening on port 3001...
```

**Step 3: Open in Browser**
- Full App: http://localhost:3001

---

## 🧪 Test the Application

### 1. Test Navigation
- Click "Home" - Should see welcome page
- Click "Appareils" - Should see device list
- Click "Login" - Should see authentication page
- Click "Contact" - Should see contact info

### 2. Test Device Management
- On Appareils page, click "Allumer Tout" - All devices should turn green
- Click "Eteindre Tout" - Confirmation dialog should appear
- Click "Yes" - All devices should turn red
- Click individual "Allumer" button - Single device should toggle

### 3. Test 2-Way Binding
- Try editing a device name in the text input
- Name should update in real-time

### 4. Test API Integration
- Use Postman or curl to test API:
  ```bash
  curl http://localhost:3001/api/appareils
  ```

---

## 🔌 API Testing with Postman

### Get All Devices
```
GET http://localhost:3001/api/appareils
```

### Get Single Device
```
GET http://localhost:3001/api/appareils/{device_id}
```

### Create New Device
```
POST http://localhost:3001/api/appareils
Content-Type: application/json

{
  "name": "Lave-Vaisselle",
  "status": "Eteint"
}
```

### Update Device
```
PUT http://localhost:3001/api/appareils/{device_id}
Content-Type: application/json

{
  "name": "Lave-Vaisselle",
  "status": "Allumé"
}
```

### Delete Device
```
DELETE http://localhost:3001/api/appareils/{device_id}
```

---

## 📁 Project Files Overview

### Important Frontend Files
- `appname/src/app/app.ts` - Root component class
- `appname/src/app/app.html` - Navigation bar and router outlet
- `appname/src/app/services/appareil.ts` - Main service for device data
- `appname/src/app/appareil-dashboard/` - Main dashboard component
- `appname/angular.json` - Angular build configuration

### Important Backend Files
- `server.js` - Express server configuration
- `backend/models/appareil.model.js` - MongoDB device schema
- `backend/routes/appareil.route.js` - API routes
- `package.json` - Backend dependencies

---

## ⚙️ Key Ports & URLs

| Service | URL | Port |
|---------|-----|------|
| Frontend Dev | http://localhost:4200 | 4200 |
| Backend Server | http://localhost:3001 | 3001 |
| API Endpoint | http://localhost:3001/api/appareils | 3001 |
| MongoDB | Connection only | 27017 |

---

## 🆘 Troubleshooting

### Issue: "Cannot find module 'express'"
**Solution:**
```bash
npm install
```

### Issue: "ng: command not found"
**Solution:**
```bash
npm install -g @angular/cli
```

### Issue: "Port 3001 already in use"
**Solutions:**
1. Change port in `server.js` (replace 3001 with another port)
2. Or kill process on port 3001:
   ```powershell
   # PowerShell
   Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess | Stop-Process
   ```

### Issue: "MongoDB connection failed"
**Solutions:**
1. Check connection string in server.js
2. Verify MongoDB Atlas cluster is running
3. Check database user credentials
4. Verify IP whitelist in MongoDB Atlas

### Issue: "Cannot find module 'mongoose'"
**Solution:**
```bash
npm install mongoose
```

### Issue: Frontend shows "Building Frontend Application..."
**Solution:**
Build the frontend first:
```bash
cd appname
ng build --output-path ../backend/public
cd ..
```

---

## 📊 Monitoring the Application

### Monitor Backend Logs
When running with `nodemon`, you'll see:
- File changes triggering restart
- MongoDB connection status
- HTTP requests to the server
- Error messages

### Monitor Frontend Compilation
Angular CLI shows:
- Compilation status (✔ successful, ✘ failed)
- Build time
- File changes triggering recompilation
- Any warnings or errors

---

## 🛑 Stopping the Application

### Stop Frontend Server (Terminal 2)
```
Press: Ctrl + C
```

### Stop Backend Server (Terminal 1)
```
Press: Ctrl + C
```

---

## 📝 Environment Configuration

### Development Environment Variables
- Angular: Automatically uses `ng serve` defaults
- Node.js: Uses PORT 3001 by default

### Production Environment Variables
- Set PORT environment variable:
  ```powershell
  $env:PORT=5000
  npm start
  ```

---

## ✅ Quick Reference Commands

```bash
# Install dependencies
npm install
cd appname && npm install && cd ..

# Start development servers
nodemon server.js          # Terminal 1
ng serve                  # Terminal 2 (in appname folder)

# Build for production
cd appname
ng build --output-path ../backend/public
cd ..

# Start production server
npm start

# View backend API
curl http://localhost:3001/api/appareils

# Stop any process on port 3001
lsof -ti:3001 | xargs kill -9  # Mac/Linux
```

---

## 🎓 Learning Resources

- Angular Documentation: https://angular.io/docs
- Express.js Guide: https://expressjs.com/
- MongoDB Documentation: https://docs.mongodb.com/
- Bootstrap 5: https://getbootstrap.com/

---

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review error messages in terminal
3. Check browser console for frontend errors (F12)
4. Verify MongoDB connection string
5. Ensure ports 3001 and 4200 are not blocked

---

**Setup Complete! You're ready to develop and deploy your Full Stack application! 🚀**
