

```markdown
# TutorConnect - Online Tutoring Platform

A full-stack web application that connects students with expert tutors for personalized learning.

---

## ✨ Features

- Dual role system (Student & Tutor)
- Advanced tutor search with filters
- Booking management system
- Real-time booking status updates
- Profile & Account management
- Responsive UI for all devices

---

## 🛠️ Tech Stack

**Frontend:** React.js + TypeScript, Ant Design, Tailwind CSS, Vite  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT  
**State Management:** React Context API

---

## 📁 Project Structure

```bash
TutorConnect/
├── frontend/                          # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── pages/
│   │   │   │   ├── admin/
│   │   │   │   ├── landing-page/
│   │   │   │   ├── student-dashboard/
│   │   │   │   └── teacher-dashboard/
│   │   │   ├── reviews/
│   │   │   ├── teacher/
│   │   │   ├── BookingModal.tsx
│   │   │   ├── BookingStatus.tsx
│   │   │   ├── FilterSidebar.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── RequestStatus.tsx
│   │   │   ├── Signup.tsx
│   │   │   └── ...
│   │   ├── guards/                    # Route protection
│   │   ├── lib/                       # Utilities & Http Interceptor
│   │   ├── context/                   # Context API
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                           # Node.js Backend
│   ├── controllers/
│   │   ├── booking.controller.ts
│   │   ├── tutor.controller.ts
│   │   └── user.controller.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   └── role.middleware.ts
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── .env
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (Local or MongoDB Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install

# Create environment file
cp .env.example .env
# Add your MongoDB URI and JWT_SECRET in .env
```

**Run Backend:**
```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
```

**Run Frontend:**
```bash
npm run dev
```

---

## 🌐 Default URLs

- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000` (or port mentioned in backend)

---

## 📋 Available Scripts

### Backend
- `npm run dev` → Start development server
- `npm start` → Production server

### Frontend
- `npm run dev` → Start Vite dev server
- `npm run build` → Build for production

---

## 🔑 Key Features & Pages

### Landing Page
- Hero Section
- How It Works
- Features
- Testimonials

### Student Dashboard
- My Bookings
- My Profile
- Settings
- Find Tutors

### Teacher Dashboard
- My Bookings
- Student Requests
- Profile Management

### Authentication
- Login / Signup
- Role-based access (Student / Tutor)

---

## 👨‍💻 Developer

**Your Name**  
Full Stack Developer  

- GitHub: [https://github.com/prashant43-creator](https://github.com/prashant43-creator)
- LinkedIn: [https://www.linkedin.com/in/prashant-shinde-705951342/](https://www.linkedin.com/in/prashant-shinde-705951342/)

---

## 📄 License

This project is developed for educational and portfolio purposes.

---

**Made with ❤️ to improve education accessibility**

`
