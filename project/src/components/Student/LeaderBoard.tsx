// src/components/Student/LeaderBoard.tsx


import { motion } from "framer-motion";
import { Award, User as UserIcon } from 'lucide-react';

interface LeaderBoardProps {
  data: { id: string; name: string; points: number }[];
  userRank: number;
}

export function LeaderBoard({ data, userRank }: LeaderBoardProps) {
  return (
    <motion.div 
      className="p-6 bg-white rounded-xl shadow-2xl"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <h1 className="text-3xl font-extrabold text-gray-900 mb-4 flex items-center gap-3">
        <Award className="text-yellow-500" size={32} /> Entrepreneur Leaderboard
      </h1>
      <p className="text-lg text-gray-600 mb-6">
        Your current rank: <span className="font-bold text-purple-600">#{userRank}</span>
      </p>

      <div className="space-y-3">
        {data.map((entry, index) => (
          <div
            key={entry.id}
            className={`flex justify-between items-center p-4 rounded-lg transition-all duration-200 
                        ${index < 3 ? 'bg-yellow-50 border-2 border-yellow-400' : 'bg-gray-50 hover:bg-gray-100'}
                        ${entry.points === data[userRank - 1]?.points ? 'ring-2 ring-indigo-500 ring-offset-2' : ''}
                        `}
          >
            <div className="flex items-center space-x-4">
              <span className={`font-bold text-xl w-6 text-center 
                               ${index === 0 ? 'text-yellow-600' : 
                                 index === 1 ? 'text-gray-500' :
                                 index === 2 ? 'text-amber-700' : 'text-gray-700'}
              `}>
                {index + 1}.
              </span>
              <UserIcon size={20} className="text-blue-500" />
              <span className="font-medium text-lg">
                {entry.name}
                {entry.points === data[userRank - 1]?.points && <span className="text-sm text-indigo-600 ml-2">(You)</span>}
              </span>
            </div>
            <span className="font-extrabold text-xl text-green-600">{entry.points} pts</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}