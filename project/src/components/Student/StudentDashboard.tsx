import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trophy, LogOut, Book } from "lucide-react";
import { User, StudentProgress, StudentBadge } from "../../types";
import { storageService } from "../../services/storageService";
import { ProgressBar } from "../Shared/ProgressBar";
import { BadgeCard } from "../Shared/BadgeCard";
import { Module1 } from "../Modules/Module1";
import { Module2 } from "../Modules/Module2";
import { Module3 } from "../Modules/Module3";
import { Module4 } from "../Modules/Module4";

// Import your chatbot component here:
import { EntrepreneurshipChatbot } from "../Chatbot";

interface StudentDashboardProps {
  user: User;
  onLogout: () => void;
}

const MODULES = [
  { id: 1, title: "Discover a Problem", icon: "🔍", color: "from-yellow-400 to-orange-500" },
  { id: 2, title: "Generate an Idea", icon: "💡", color: "from-blue-400 to-cyan-500" },
  { id: 3, title: "Validate the Idea", icon: "✅", color: "from-green-400 to-emerald-500" },
  { id: 4, title: "Communicate the Idea", icon: "🎤", color: "from-pink-400 to-rose-500" },
];

export function StudentDashboard({ user, onLogout }: StudentDashboardProps) {
  const [progress, setProgress] = useState<StudentProgress | null>(null);
  const [badges, setBadges] = useState<StudentBadge[]>([]);
  const allBadges = storageService.getAllBadges();
  const [currentView, setCurrentView] = useState<"dashboard" | "module">("dashboard");
  const [selectedModule, setSelectedModule] = useState<number | null>(null);
  const [showLeaderBoard, setShowLeaderBoard] = useState(false);
  const [leaderBoardData, setLeaderBoardData] = useState<
    { id: string; name: string; points: number }[]
  >([]);
  const [showChatbot, setShowChatbot] = useState(false);

  useEffect(() => {
    loadData();
  }, [user.id]);

  useEffect(() => {
    if (showLeaderBoard) {
      loadLeaderBoard();
    }
  }, [showLeaderBoard]);

  function loadData() {
    const studentProgress = storageService.getStudentProgress(user.id);
    const studentBadges = storageService.getStudentBadges(user.id);
    setProgress(studentProgress);
    setBadges(studentBadges);
  }

  function loadLeaderBoard() {
    const allUsers = storageService.getAllUsers();
    const allProgress = allUsers.map((u: User) => ({
      id: u.id,
      name: u.fullName,
      points: storageService.getStudentProgress(u.id)?.totalScore || 0,
    }));
    allProgress.sort((a, b) => b.points - a.points);
    setLeaderBoardData(allProgress.slice(0, 10));
  }

  function getUserRank() {
    const all = storageService.getAllUsers().map((u: User) => ({
      id: u.id,
      points: storageService.getStudentProgress(u.id)?.totalScore || 0,
    }));
    all.sort((a, b) => b.points - a.points);
    return all.findIndex((u) => u.id === user.id) + 1;
  }

  function handleModuleComplete() {
    if (!progress || selectedModule === null) return;
    const updates: Partial<StudentProgress> = {
      totalScore: progress.totalScore + 25,
    };
    if (selectedModule === 1) {
      updates.module1Completed = true;
      updates.currentModule = 2;
      storageService.awardBadge(user.id, "1");
    } else if (selectedModule === 2) {
      updates.module2Completed = true;
      updates.currentModule = 3;
      storageService.awardBadge(user.id, "2");
    } else if (selectedModule === 3) {
      updates.module3Completed = true;
      updates.currentModule = 4;
      storageService.awardBadge(user.id, "3");
    } else if (selectedModule === 4) {
      updates.module4Completed = true;
      storageService.awardBadge(user.id, "4");
    }
    const newScore = updates.totalScore || 0;
    updates.level = Math.floor(newScore / 50) + 1;
    storageService.updateStudentProgress(user.id, updates);
    loadData();
    setCurrentView("dashboard");
    setSelectedModule(null);
  }

  function startModule(moduleId: number) {
    setSelectedModule(moduleId);
    setCurrentView("module");
  }

  const overallProgress = progress
    ? ((progress.module1Completed ? 25 : 0) +
        (progress.module2Completed ? 25 : 0) +
        (progress.module3Completed ? 25 : 0) +
        (progress.module4Completed ? 25 : 0))
    : 0;

  if (showLeaderBoard) {
    return (
      <motion.div className="p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={() => setShowLeaderBoard(false)}
          className="text-gray-600 hover:text-gray-800 font-medium mb-4"
        >
          ← Back to Dashboard
        </button>
        <h2 className="text-2xl font-bold mb-4 text-blue-700">Leaderboard - Top 10 Students</h2>
        <div className="max-w-lg mx-auto bg-white rounded-lg shadow-lg p-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-2">Rank</th>
                <th className="py-2">Name</th>
                <th className="py-2">Points</th>
              </tr>
            </thead>
            <tbody>
              {leaderBoardData.map((userData, idx) => (
                <tr
                  key={userData.id}
                  className={`border-b border-gray-200 ${
                    userData.id === user.id ? "bg-yellow-100 font-semibold" : ""
                  }`}
                >
                  <td className="py-2">{idx + 1}</td>
                  <td className="py-2">{userData.name}</td>
                  <td className="py-2">{userData.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 text-center">
            Your Rank: {getUserRank()} | Your Points: {progress?.totalScore || 0}
          </div>
        </div>
      </motion.div>
    );
  }

  if (currentView === "module") {
    return (
      <motion.div className="p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={() => {
            setCurrentView("dashboard");
            setSelectedModule(null);
          }}
          className="text-gray-600 hover:text-gray-800 font-medium mb-4"
        >
          ← Back to Dashboard
        </button>

        {selectedModule === 1 && <Module1 studentId={user.id} onComplete={handleModuleComplete} />}
        {selectedModule === 2 && <Module2 user={user} onComplete={handleModuleComplete} />}
        {selectedModule === 3 && <Module3 user={user} onComplete={handleModuleComplete} />}
        {selectedModule === 4 && <Module4 user={user} onComplete={handleModuleComplete} />}
      </motion.div>
    );
  }

  return (
    <motion.div
      className="p-6 bg-gradient-to-br from-orange-100 to-orange-50 min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Welcome back, {user.fullName}!</h1>
          <p className="text-gray-600 text-sm">Continue your entrepreneurial journey 🚀</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowLeaderBoard(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            LeaderBoard
          </button>
          <button
            onClick={() => setShowChatbot(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
          >
            Entrepreneurship Chatbot
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {showChatbot && (
        <EntrepreneurshipChatbot onClose={() => setShowChatbot(false)} />
      )}

      <div className="grid grid-cols-3 gap-4 text-center mb-6">
        <div className="bg-white shadow rounded-xl p-4">
          <Trophy className="mx-auto text-yellow-500" size={30} />
          <p className="font-bold text-lg">{progress?.level || 1}</p>
          <p className="text-sm text-gray-600">Current Level</p>
        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <Book className="mx-auto text-blue-500" size={30} />
          <p className="font-bold text-lg">{progress?.totalScore || 0}</p>
          <p className="text-sm text-gray-600">Total Points</p>
        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <Trophy className="mx-auto text-green-500" size={30} />
          <p className="font-bold text-lg">{badges.length}</p>
          <p className="text-sm text-gray-600">Badges Earned</p>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-2">Overall Progress</h2>
      <ProgressBar progress={overallProgress} />

      <h2 className="text-xl font-semibold mt-6 mb-2">Learning Modules</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MODULES.map((module) => {
          const isCompleted = progress
            ? (progress[`module${module.id}Completed` as keyof StudentProgress] as boolean)
            : false;
          const isUnlocked = !progress || progress.currentModule >= module.id;

          return (
            <motion.div
              key={module.id}
              className={`p-5 rounded-xl bg-gradient-to-br ${module.color} text-white shadow-lg transition-all duration-300`}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl mb-2">{module.icon}</div>
              <h3 className="font-bold text-lg">{module.title}</h3>
              {isCompleted ? (
                <p className="mt-2 text-green-100">✅ Completed</p>
              ) : isUnlocked ? (
                <button
                  onClick={() => startModule(module.id)}
                  className="mt-3 bg-white text-gray-700 font-medium px-4 py-1.5 rounded-md hover:bg-gray-100"
                >
                  Start Module →
                </button>
              ) : (
                <p className="mt-2 text-gray-200">🔒 Locked</p>
              )}
            </motion.div>
          );
        })}
      </div>

      <h2 className="text-xl font-semibold mt-6 mb-3">Your Badges</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {allBadges.map((badge) => {
          const earned = badges.some((b) => b && b.badge && b.badge.id === badge.id);
          const earnedBadge = badges.find((b) => b && b.badge && b.badge.id === badge.id);
          return (
            <BadgeCard
              key={badge.id}
              badge={badge}
              earned={!!earned}
              earnedAt={earnedBadge?.earnedAt}
            />
          );
        })}
      </div>
    </motion.div>
  );
}
