# Society Management System (SMS)

A full-stack web application designed for residential societies and apartment complexes to streamline management operations, resident access, billing, complaints, visitor passes, notices, and parking allocations.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, Redux Toolkit, React Router, Socket.IO Client, Axios, React Hot Toast
- **Backend**: Node.js, Express 5, MongoDB (Mongoose), Socket.IO, JWT, Nodemailer, Cloudinary

---

## 🔐 Demo Login Credentials

Use the following credentials to access the live project:

| Field     | Credentials |
|---|---|
| **Email** | `yadavrohit@gmail.com` |
| **Password** | `password123` |

**Note:** These credentials are provided for testing and demonstration purposes only.

## 📋 Prerequisites

Make sure you have installed on your system:
- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** / **pnpm**
- **MongoDB** (Local instance or MongoDB Atlas cluster URI)

---

## 🚀 Getting Started (Clone & Setup)

### 1. Clone the Repository

```bash
git clone https://github.com/rohityadav34/soc-management-system.git
cd soc-management-system
```

---

### 2. Environment Variables Configuration

Both the **server** and **client** require their own `.env` file before running the application.

> **Note**: Provide only the variable names in `.env` files without pushing secret values to git.

#### **Backend (`server/.env`)**

Create a `.env` file inside the `server/` directory:

```env
PORT=
MONGO_URL=
CLIENT_URL=
JWT_SECRET_STRING=
JWT_EXPIRES_IN=
SMTP_HOST=
SMTP_PORT=
SMTP_SECURE=
SMTP_USER=
SMTP_PASSWORD=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
BREVO_API_KEY=
```

##### Backend Environment Variables Description:
| Variable Name | Description | Example / Recommended Value |
|---|---|---|
| `PORT` | Port for the backend server | `xxxx` |
| `MONGO_URL` | MongoDB connection URI string | or Mongo Atlas URI |
| `CLIENT_URL` | Frontend client URL (for CORS) | `http://localhost:5173` |
| `JWT_SECRET_STRING` | Secret key for signing JWT tokens | Any strong random string |
| `JWT_EXPIRES_IN` | JWT expiration duration | `24h` |
| `SMTP_HOST` | SMTP server host for sending emails | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP port | `587` |
| `SMTP_SECURE` | Secure SMTP flag (`true` or `false`) | `false` |
| `SMTP_USER` | Email username / address | `your-email@gmail.com` |
| `SMTP_PASSWORD` | Email app password | `your-app-password` |
| `CLOUDINARY_CLOUD_NAME`| Cloudinary cloud name for media upload | Cloudinary account name |
| `CLOUDINARY_API_KEY` | Cloudinary API key | Cloudinary API key |
| `CLOUDINARY_API_SECRET`| Cloudinary API secret | Cloudinary API secret |
| `BREVO_API_KEY` | Brevo (Sendinblue) API key (optional/fallback) | Brevo API key |

---

#### **Frontend (`client/.env`)**

Create a `.env` file inside the `client/` directory:

```env
VITE_API_URL=
```

##### Frontend Environment Variables Description:
| Variable Name | Description | Example / Recommended Value |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `http://localhost:xxxx/api/v1` |

---

### 3. Install Dependencies

#### Install Backend Dependencies:
```bash
cd server
npm install
```

#### Install Frontend Dependencies:
```bash
cd ../client
npm install
```

---

### 4. Database Seeding (Optional but Recommended)

To populate the database with initial roles, users, and flats:

```bash
cd server
npm run seed:role
npm run seed:user
npm run seed:flat
```

---

### 5. Running the Application

You can run both backend and frontend servers in separate terminal windows.

#### Start the Backend Server:
```bash
cd server
npm run dev
```
Backend will start on `http://localhost:5000` (or the configured `PORT`).

#### Start the Frontend Client:
```bash
cd client
npm run dev
```
Frontend will be available at `http://localhost:5173`.

---

## 📁 Project Structure

```text
soc-management-system/
├── client/                 # React frontend (Vite + Tailwind CSS)
│   ├── public/             # Static assets
│   ├── src/
│   │   ├── components/     # UI and reusable components
│   │   ├── pages/          # Application views / pages
│   │   ├── redux/          # Redux Toolkit state slices
│   │   └── App.jsx         # App router and layouts
│   ├── .env                # Client environment variables (create manually)
│   └── package.json
│
├── server/                 # Express backend API
│   ├── config/             # Database connection & configurations
│   ├── controllers/        # Request handlers & business logic
│   ├── lib/                # Services (Notifications, Privacy worker)
│   ├── middleware/         # Auth, validation, & error handling
│   ├── models/             # Mongoose schemas
│   ├── routers/            # Express route declarations
│   ├── seeder/             # Database seed scripts
│   ├── .env                # Server environment variables (create manually)
│   └── server.js           # Server entry point
│
└── README.md
```

---

## 📌 Available Scripts

### In `server/`:
- `npm run dev`: Runs the backend with nodemon for hot-reloading.
- `npm start`: Starts the backend server with standard Node.js.
- `npm run seed:role`: Seeds initial user roles.
- `npm run seed:user`: Seeds initial test/admin users.
- `npm run seed:flat`: Seeds flat information.

### In `client/`:
- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the production bundle.
- `npm run preview`: Previews the production build locally.
