# AI-Driven Gamified Learning Platform

An interactive web application designed to foster entrepreneurial mindset in school students (5th-10th grade) through gamified learning modules.

## Features

### User Roles

#### Student Login
- Access structured learning modules with video lessons
- Track progress with visual progress bars
- Earn badges and achievements
- Level up system based on completion
- Submit problems, ideas, and create posters
- AI-assisted grammar correction and feedback

#### Teacher/Parent Login
- Comprehensive dashboard to view all students
- Monitor individual student progress
- View submitted problems, ideas, and posters
- Provide personalized feedback and encouragement
- Track badges and achievements across students

### Learning Modules

**Module 1: Discover a Problem**
- Animated video explainer about problem identification
- Real story examples (Sara, Arjun, Maya)
- Interactive mini-quiz
- Student activity: Submit a problem (text/voice/image)
- AI grammar correction

**Module 2: Generate an Idea**
- Video lesson on solution thinking
- AI-generated idea prompts
- Multiple input methods (text/voice)

**Module 3: Validate the Idea**
- Video explainer on idea validation
- AI-generated yes/no quiz
- Smart feedback based on responses

**Module 4: Communicate the Idea**
- Video lesson on pitching
- AI-assisted poster creation
- Problem → Solution → Impact format

### Gamification System

- Progress tracking across all modules
- Animated badge system:
  - 🏅 Problem Finder (Complete Module 1)
  - 🎨 Creative Thinker (Complete Module 2)
  - 🏗 Solution Builder (Complete Module 3)
  - 🎤 Confident Communicator (Complete Module 4)
  - ⭐ Rising Star (Reach Level 5)
  - 🚀 Super Entrepreneur (Reach Level 10)
- Level progression based on scores
- Celebratory animations for achievements

### AI Features (Stub Implementation)

- Grammar correction for text input
- Smart prompts for idea generation
- Auto-generated quizzes
- Validation feedback engine
- Poster content generation

### Input Methods

- Text typing with rich text area
- Voice input support (UI ready)
- Image upload for problem submissions

## Tech Stack

- **Frontend:** React 18 + TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **State Management:** React Context API
- **Storage:** LocalStorage (ready for Supabase migration)
- **Build Tool:** Vite

## Getting Started

### Quick Test

To test the application:

1. **Register as a Student:**
   - Click "Register here"
   - Fill in your details
   - Select "Student" role
   - Create account

2. **Explore Student Dashboard:**
   - View your progress stats (Level, Points, Badges)
   - Click "Start Module" on Module 1
   - Watch the video lesson
   - Complete examples and quiz
   - Submit a problem description
   - See AI grammar correction in action
   - Earn your first badge!

3. **Register as a Teacher:**
   - Open in a new browser tab (or incognito mode)
   - Register with a different email
   - Select "Teacher" role

4. **Explore Teacher Dashboard:**
   - View all registered students
   - Check student progress and badges
   - Click on a student to see their submissions
   - Provide feedback on student work

## Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── LoginForm.tsx
│   │   └── RegisterForm.tsx
│   ├── Student/
│   │   └── StudentDashboard.tsx
│   ├── Teacher/
│   │   └── TeacherDashboard.tsx
│   ├── Modules/
│   │   └── Module1.tsx
│   └── Shared/
│       ├── ProgressBar.tsx
│       ├── BadgeCard.tsx
│       └── VideoPlayer.tsx
├── context/
│   └── AuthContext.tsx
├── services/
│   ├── aiService.ts
│   └── storageService.ts
├── types/
│   └── index.ts
├── App.tsx
└── main.tsx
```

## Future Enhancements

- Complete implementation of Modules 2-4
- Real video integration (currently demo placeholders)
- Voice recording functionality
- Image processing and analysis
- Integration with actual AI services (GPT-4, etc.)
- Supabase backend integration
- Real-time collaboration features
- Mobile app version
- Advanced analytics for teachers
- Parental controls and reports

## Development Notes

- The application uses localStorage for data persistence
- AI services are currently stub implementations
- Video players show demo UI (ready for actual video URLs)
- Voice input UI is ready but functionality needs WebRTC implementation
- All animations use Framer Motion for smooth transitions
- Responsive design works across mobile, tablet, and desktop

## Design Philosophy

- Clean, playful, cartoon-like interface suitable for students
- Bright, engaging colors (avoiding purple/violet hues)
- Smooth animations and micro-interactions
- Clear visual hierarchy with proper spacing
- Accessible and intuitive navigation
- Production-ready UI/UX

---

Built with modern web technologies for an engaging educational experience.
