# 🧠 Decision Fatigue Reducer

**A Full-Stack MERN Application to Reduce Mental Stress and Automate Daily Decisions**

---

## 📖 Project Overview

Decision Fatigue Reducer is a web application designed to help users manage their mental energy by tracking decisions, prioritizing tasks based on deadlines, and automating routine choices. The system provides intelligent insights to reduce cognitive overload and promote stress-free productivity.

### **The Problem**
People make 20-40 small decisions daily (what to eat, wear, study first, etc.) which causes mental fatigue. Most productivity apps add MORE stress through constant notifications. This app takes a different approach.

### **The Solution**
- **Smart Task Management**: Prioritize deadline-based tasks automatically
- **Routine Automation**: Track and get insights on repetitive decisions (food, sleep, exercise)
- **Minimal Interaction**: No overwhelming notifications, just helpful weekly insights
- **Stress Reduction**: Calm, professional interface designed to reduce anxiety

---

## 🛠️ Tech Stack

### **Frontend**
- ⚛️ React.js (with Vite)
- 🎨 CSS3 (Custom styling with animations)
- 📱 Responsive Design (Mobile-first approach)

### **Backend** *(In Development)*
- 🟢 Node.js
- 🚂 Express.js
- 🔐 JWT Authentication
- 📡 RESTful API

### **Database** *(In Development)*
- 🍃 MongoDB
- 📦 Mongoose ODM

---

## ✨ Key Features

### **Current Implementation (Frontend)**

#### 1. **Landing Page**
- Animated space-themed background with stars
- Calming, professional design
- Stress-reducing quotes and content
- User authentication (Login/Register)

#### 2. **Data Logging**
- **Deadline Tasks**: Log tasks with deadlines, categories, and importance scores
- **Routine Tracking**: Fun, emoji-based tracking for food, sleep, exercise, and hydration
- Quick and easy input (under 30 seconds)

#### 3. **Smart Insights**
- **Priority Ladder**: Tasks sorted by urgency (red/orange/green color coding)
- **List View**: Traditional task list with mark-as-done functionality
- **Calendar View**: Visual monthly overview of all deadlines
- **Routine Insights**: Positive feedback on habits with actionable suggestions

#### 4. **Additional Features**
- 🌙 Dark/Light mode toggle
- 💾 Local data persistence
- 📊 Smart priority calculation (auto + manual override)
- ✅ Task completion tracking

### **Upcoming Features (Backend Integration)**
- User authentication and authorization
- Cloud data storage and sync
- Weekly automated insights via email
- Pattern detection algorithms
- Data export functionality

---

## 📂 Project Structure

```
decision-fatigue-reducer/
│
├── frontend/                 # React Frontend Application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Main page components
│   │   ├── styles/          # CSS files
│   │   ├── assets/          # Images, fonts, etc.
│   │   ├── App.jsx          # Main App component
│   │   └── main.jsx         # Entry point
│   ├── package.json
│   └── vite.config.js
│
├── backend/                  # Node.js Backend (Structure Ready)
│   ├── config/              # Database and environment config
│   ├── controllers/         # Business logic
│   ├── models/              # MongoDB schemas
│   ├── routes/              # API endpoints
│   ├── middleware/          # Authentication, error handling
│   ├── utils/               # Helper functions
│   ├── server.js            # Express server
│   └── package.json
│
├── README.md                 # Project documentation
└── .gitignore               # Git ignore file
```

---

## 🚀 Installation & Setup

### **Prerequisites**
- Node.js (v18 or higher)
- npm or yarn
- MongoDB (for backend - coming soon)

### **Frontend Setup**

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app will run on `http://localhost:5173`

### **Backend Setup** *(Coming Soon)*

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Start server
npm start
```

---

## 🎯 Current Development Status

### ✅ **Completed**
- [x] Project structure setup
- [x] Frontend UI/UX design
- [x] Landing page with space theme
- [x] User authentication UI
- [x] Data logging interface
- [x] Insights dashboard (list + calendar views)
- [x] Routine tracking system
- [x] Dark/Light mode
- [x] Priority calculation logic
- [x] Local storage implementation

### 🔄 **In Progress**
- [ ] Backend API development
- [ ] MongoDB database schema design
- [ ] User authentication (JWT)
- [ ] API endpoint creation

### 📋 **Planned**
- [ ] Frontend-Backend integration
- [ ] Cloud deployment (Vercel + Render)
- [ ] Pattern detection algorithms
- [ ] Weekly automated reports
- [ ] Email notifications
- [ ] Data export features

---

## 🎨 Design Philosophy

### **Stress-Free Interface**
- Calming color palette (blues, greens, purples)
- Minimal text and clutter
- Smooth animations and transitions
- Gen Z aesthetic with professional touch

### **User-Centric Features**
- Quick logging (under 30 seconds)
- Positive, encouraging feedback
- No guilt-inducing notifications
- Focus on progress, not perfection

### **Smart Automation**
- Auto-calculate task priorities
- Detect repetitive decision patterns
- Suggest routines for common tasks
- Reduce cognitive load systematically

---

## 📊 How Priority Calculation Works

### **For Deadline Tasks:**
```javascript
Priority Score = (User Importance Score × 20) + (Deadline Urgency × 80)

Where:
- User Importance: 1-5 scale (user input)
- Deadline Urgency: 
  * Today = 100
  * Tomorrow = 80
  * 2-3 days = 60
  * 4-7 days = 40
  * 7+ days = 20
```

### **Color Coding:**
- 🔴 **Red (High)**: Score 80-100 (Today/Tomorrow)
- 🟡 **Orange (Medium)**: Score 50-79 (2-3 days)
- 🟢 **Green (Low)**: Score 0-49 (4+ days)

### **Tie-Breaker:**
When 3+ tasks have the same deadline, they're sorted by user importance score.

---

## 🧪 Testing

### **Manual Testing Checklist**
- [ ] Landing page loads correctly
- [ ] Login/Register forms functional
- [ ] Task logging saves data
- [ ] Priority sorting works correctly
- [ ] Calendar view displays tasks
- [ ] Dark mode toggle works
- [ ] Routine tracking saves responses
- [ ] Mark as done removes tasks
- [ ] Data persists on page refresh

---

## 🤝 Contributing

This is an educational project. Contributions, issues, and feature requests are welcome!

### **How to Contribute:**
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is created for educational purposes.

---

## 👨‍💻 Developer

**Your Name**  
*Full Stack Developer*

- 📧 Email: your.email@example.com
- 💼 LinkedIn: [Your Profile]
- 🐙 GitHub: [Your Profile]

---

## 🙏 Acknowledgments

- Inspired by research on decision fatigue and cognitive load
- Design inspired by modern stress-reduction applications
- Built as a learning project to master the MERN stack

---

## 📚 Learning Resources Used

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [MongoDB University](https://university.mongodb.com)
- [Express.js Guide](https://expressjs.com)
- [MDN Web Docs](https://developer.mozilla.org)

---

**Last Updated**: February 2026  
**Status**: Frontend Complete | Backend In Development

---

*"Your mental energy is precious. Spend it wisely."* ✨
