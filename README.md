# 📝 BlogVerse – MERN Stack Blogging Platform

BlogVerse is a full-stack blogging platform built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**. It enables users to securely register, log in, create and manage blog posts, interact with content through likes and comments, and explore stories in a clean, responsive interface.

---

# 🚀 Features

* 🔐 User Authentication using JWT
* 👤 Secure Registration & Login
* ✍️ Create, Read, Update & Delete Blog Posts
* ❤️ Like & Unlike Posts
* 💬 Add and View Comments
* 👀 Blog View Counter
* 🔍 Search Blogs by Title
* 🛡️ Protected Routes
* 👨‍💻 Only Authors Can Edit or Delete Their Posts
* 🔒 Password Validation
* 📱 Fully Responsive Design
* 🎨 Clean & Modern User Interface

---

# 🛠️ Tech Stack

## Frontend

* React.js
* React Router DOM
* Axios
* React Icons
* CSS3

## Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* bcryptjs
* dotenv
* CORS

---

# 📂 Project Structure

```text
blog-platform/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── context/
│   ├── services/
│   └── App.jsx
│
└── README.md
```

---

# ⚙️ Installation

## Clone the Repository

```bash
git clone https://github.com/your-username/blogverse-mern-blog-platform.git
```

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# 🔑 Environment Variables

Create a `.env` file inside the **backend** folder and add:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

JWT_EXPIRE=7d
```

---

# 📖 Sample Blog

**Title:**
**Where the Sun Meets the Sea: A Morning at RK Beach, Vizag**

**Category:** Travel

---

# 🌟 Future Enhancements

* 👤 User Profile Page
* 🖼️ Avatar Upload
* 🌙 Dark Mode
* 📚 Saved Blogs
* 📊 User Dashboard
* 📈 Trending Blogs
* 🏷️ Blog Categories
* 🔔 Notifications

---

# 👩‍💻 Author

**Gunapalli Chandra Sai Sri**

B.Tech – Information Technology

MERN Stack Developer

GitHub: https://github.com/saisri202

LinkedIn: https://www.linkedin.com/in/gunapalli-chandra-sai-sri-93948b2a3

---

# 📜 License

This project is created for educational purposes as part of the **Main Flow Services & Technologies MERN Stack Internship Program**.

---

## ⭐ Thank You

Thank you for exploring **BlogVerse**! If you found this project interesting, feel free to fork it, give it a ⭐ on GitHub, and share your feedback.
