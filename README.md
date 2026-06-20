# 🎓 Crash Course - AI Interview Preparation Platform

An interactive platform for interview preparation with AI-powered quiz generation and real-time feedback.

## ✨ Features

- **AI Interview Preparation**: Master interview skills with AI-powered interviewer
- **Dynamic Quiz Generation**: AI-powered quiz questions based on course topics
- **Course Management**: Organized curriculum with progress tracking
- **Certificate Generation**: Digital certificates upon course completion
- **Responsive Design**: Mobile-friendly interface with beautiful gradient UI

## 🚀 Live Demo

- **AI Interviewer**: https://ai-interviewer-6ff0.onrender.com/
- **Course Platform**: (Your Render deployment)

## 📁 Project Structure

```
.
├── index.html          # Main HTML template
├── app.js              # Main application logic
├── quiz.js             # Quiz engine with AI integration
├── data.js             # Course data
├── styles.css          # Styling
├── server.js           # Express server & API proxy
├── package.json        # Dependencies & scripts
├── .env.example        # Environment variables template
└── README.md           # This file
```

## 🛠️ Local Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- OpenRouter API key (get one at https://openrouter.ai/)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/rahul5892/CRASH_COURSE.git
cd CRASH_COURSE
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Add your OpenRouter API key to `.env`:
```
OPENROUTER_API_KEY=your_key_here
```

5. Start the development server:
```bash
npm start
```

6. Open http://localhost:8080 in your browser

## 🌐 Deployment on Render

### Step 1: Connect GitHub Repository
1. Go to https://dashboard.render.com
2. Click "New +" → "Web Service"
3. Connect your `rahul5892/CRASH_COURSE` GitHub repository

### Step 2: Configure Render Service

| Setting | Value |
|---------|-------|
| **Name** | crash-course |
| **Environment** | Node |
| **Branch** | main |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Plan** | Free (or paid for production) |

### Step 3: Set Environment Variables

In Render dashboard, go to **Environment**:

```
OPENROUTER_API_KEY=your_actual_openrouter_key
REFERER_URL=https://crash-course.onrender.com
```

### Step 4: Deploy

1. Click "Create Web Service"
2. Render will automatically deploy whenever you push to GitHub
3. Your app will be live at: `https://crash-course-xxx.onrender.com`

## 🔐 Security Notes

- ✅ API key is stored securely on the backend
- ✅ `.env` file is in `.gitignore` (never committed to GitHub)
- ✅ All sensitive data handled server-side
- ✅ CORS properly configured

## 📝 API Endpoints

### Generate Quiz
**POST** `/api/quiz/generate`

Request:
```json
{
  "topic": "React Hooks",
  "count": 3
}
```

Response:
```json
{
  "success": true,
  "quiz": [
    {
      "question": "What does useState return?",
      "options": ["Object", "Array", "Function", "String"],
      "correct": 1,
      "explanation": "useState returns an array with state value and setter function."
    }
  ]
}
```

## 🎨 Features Highlights

- 🤖 **AI-Powered**: Uses Google Gemini 2.5 Flash via OpenRouter
- 🎯 **Interview Focus**: Primary feature is AI Interview Preparation
- 📊 **Progress Tracking**: Visual progress bars for courses
- 🏆 **Certificates**: Digital certificates on completion
- 📱 **Responsive**: Works seamlessly on desktop and mobile
- 🎭 **Beautiful UI**: Modern gradient design with smooth animations

## 🐛 Troubleshooting

### Quiz generation fails
- Check if OpenRouter API key is valid
- Verify OPENROUTER_API_KEY is set in Render environment variables
- Check browser console for error messages

### Port already in use
```bash
# Use a different port
PORT=3000 npm start
```

### Changes not reflecting after push
- Wait 2-3 minutes for Render to rebuild
- Check deployment logs in Render dashboard

## 📚 Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **AI**: Google Gemini 2.5 Flash (via OpenRouter)
- **Hosting**: Render.com
- **Version Control**: GitHub

## 👨‍💻 Author

**Rahul** - AI Interview Preparation Platform

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For issues or questions:
- Check GitHub Issues
- Review troubleshooting section above
- Check Render deployment logs

---

**Happy Learning! 🚀**
