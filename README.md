🧑‍💻 User Authentication System

A full-stack web application built as part of a **machine test**.
This project demonstrates user **registration** and **login** functionality using **React.js**, **ASP.NET Core Web API**, and **Microsoft SQL Server**.

🚀 Tech Stack

**Frontend:** React.js (Functional Components + Hooks)
**Backend:** ASP.NET Core Web API (C#)
**Database:** Microsoft SQL Server
**Communication:** Axios (for API requests)

---

## 📋 Features

### 🔐 1. User Registration

* Fields: **Full Name**, **Email**, **Password**, **Confirm Password**
* Validates:

  * Matching passwords
  * Valid email format
  * Unique email constraint
* Stores user details securely in the database

### 🔑 2. User Login

* Login using **Email** and **Password**
* Validates credentials against database
* On successful login, redirects to a **Welcome Page** displaying the user’s name

### ⚙️ 3. Optional Enhancements

* Password hashing before storing (using **BCrypt**)
* Maintains session using **JWT (JSON Web Token)**
* Frontend form validations with error messages
* Clean folder structure for scalability

---

## 🗂️ Project Structure

```
UserAuthSystem/
│
├── Backend/
│   ├── AuthApi/
│   │   ├── Controllers/
│   │   ├── Models/
│   │   ├── Services/
│   │   ├── appsettings.json
│   │   └── Program.cs
│   └── AuthApi.sln
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── Database/
    ├── UserAuthDB.sql   # Database schema and seed data
    └── UserAuthDB.bak   # Backup file (optional)
```

---

## ⚡ Setup Instructions

### 🔧 Backend Setup

1. Open the **AuthApi** project in **Visual Studio**.
2. Update the connection string in `appsettings.json`:

   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=YOUR_SERVER_NAME;Database=UserAuthDB;Trusted_Connection=True;TrustServerCertificate=True;"
   }
   ```
3. Run the following command in the **Package Manager Console**:

   ```
   update-database
   ```
4. Start the API (`Ctrl + F5` or `dotnet run`).

---

### 💻 Frontend Setup

1. Navigate to the frontend folder:

   ```bash
   cd Frontend
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Start the React development server:

   ```bash
   npm start
   ```
4. The app will run at **[http://localhost:3000](http://localhost:3000)**

---

## 🧩 API Endpoints

| Method | Endpoint             | Description             |
| ------ | -------------------- | ----------------------- |
| POST   | `/api/auth/register` | Register a new user     |
| POST   | `/api/auth/login`    | Authenticate user login |

---

## 🛡️ Security (Optional)

* **Password Hashing:** Using BCrypt before storing credentials.
* **JWT Authentication:** Token-based authentication for secure session management.


## 🖼️ Screenshots (Optional)
---

## 🧠 Future Improvements
---


Would you like me to make it **ready for GitHub formatting (with badges, emojis, and section links)** or keep it simple like this version?
