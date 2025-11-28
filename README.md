# DeviceManager - Full Stack Web Application

A complete Full Stack web application built with Angular (Frontend) and Node.js/Express/MongoDB (Backend).

## Project Structure

```
lab2/
├── appname/                    # Angular Frontend Application
│   ├── src/app/
│   │   ├── models/            # Data models
│   │   ├── services/          # Services
│   │   ├── components/        # Angular components
│   │   └── app-routing-module # Routing configuration
│   └── package.json
├── backend/
│   ├── models/                # Mongoose models
│   ├── routes/                # API routes
│   └── public/                # Built Angular app (output)
├── server.js                  # Node.js/Express server
└── package.json               # Root package.json
```

## Prerequisites

- Node.js (v16 or higher)
- Angular CLI (`npm install -g @angular/cli`)
- MongoDB Atlas account (for database)

## Installation & Setup

### 1. Frontend Setup (Angular)

```bash
cd appname
npm install
ng serve
```

The Angular app will be available at `http://localhost:4200`

### 2. Backend Setup (Node.js/Express)

#### Install dependencies:
```bash
npm install
npm install -g nodemon  # For auto-restart on file changes
```

#### Configure MongoDB Connection:

1. Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a cluster named `Cluster0`
3. Create a database named `appareilsDB` with collection `appareils`
4. Get the connection string from MongoDB Atlas
5. Update `server.js` with your credentials:

```javascript
mongoose.connect(
  "mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster0.rpxl2.mongodb.net/appareilsDB?retryWrites=true&w=majority&appName=Cluster0"
)
```

#### Start the backend server:
```bash
# Using node
npm start
# OR using nodemon (auto-restart on changes)
nodemon server.js
```

The backend API will be available at `http://localhost:3001`

### 3. Build and Deploy

#### Build Angular for production:
```bash
npm run build
```

This command will build the Angular app and output it to `backend/public/`

#### Run the full stack application:
```bash
npm start
```

Then open your browser and navigate to `http://localhost:3001`

## API Endpoints

The backend provides the following REST API endpoints:

- **GET** `/api/appareils` - Get all devices
- **GET** `/api/appareils/:id` - Get device by ID
- **POST** `/api/appareils` - Create new device
- **PUT** `/api/appareils/:id` - Update device
- **DELETE** `/api/appareils/:id` - Delete device

## Features

### Frontend (Angular)

- ✅ Responsive design with Bootstrap CSS
- ✅ Component-based architecture
- ✅ Routing with Angular Router
- ✅ Two-way data binding with ngModel
- ✅ String interpolation
- ✅ ngFor loop for dynamic lists
- ✅ ngClass for conditional styling
- ✅ Service injection
- ✅ HttpClient for API communication
- ✅ Observable-based async handling

### Backend (Node.js/Express)

- ✅ Express server setup
- ✅ MongoDB database integration
- ✅ Mongoose ODM
- ✅ RESTful API design
- ✅ Error handling
- ✅ Static file serving for SPA

### Components

1. **Welcome** - Home page with introduction
2. **AppareilDashboard** - Main device management dashboard
3. **Appareil** - Individual device list item component
4. **AppareilDetail** - Device detail page
5. **Authentif** - Authentication page
6. **Contact** - Contact information page
7. **Premier** - Sample component

## Navigation

The application includes a Bootstrap dark navigation bar with links to:
- Home (`/home`)
- Appareils (`/appareils`)
- Login (`/login`)
- Contact (`/contact`)

## Device List Features

- View all devices
- Turn all devices on/off
- Turn individual devices on/off
- View device details
- Two-way binding for device name editing
- Color-coded status (green for on, red for off)

## Development Notes

- The frontend uses standalone: false to work with NgModule-based architecture
- FormsModule is imported for ngModel support
- HttpClient is provided in app.module.ts for API calls
- Bootstrap 5 is integrated for responsive UI
- Services handle business logic and API calls

## Testing the Application

1. Start the backend: `npm start` (or `nodemon server.js`)
2. In another terminal, start the frontend: `cd appname && ng serve`
3. Open `http://localhost:4200` to test the Angular app
4. OR open `http://localhost:3001` to test the full stack deployment

## Database Schema

### Appareil Collection

```json
{
  "_id": ObjectId,
  "name": String,
  "status": String ("Allumé" or "Eteint")
}
```

## Troubleshooting

- **MongoDB Connection Error**: Verify your MongoDB Atlas connection string and credentials
- **Port Already in Use**: Change the PORT in server.js or terminate the process using the port
- **CORS Issues**: Backend serves frontend, so CORS is not a concern for the full stack deployment
- **ng build errors**: Ensure Angular CLI is installed globally: `npm install -g @angular/cli`

## Additional Commands

```bash
# Generate a new component
ng generate component component-name --skip-tests

# Generate a new service
ng generate service services/service-name --skip-tests

# Run tests
ng test

# Run linting
ng lint

# Build for production
ng build --configuration production
```

## License

ISC
