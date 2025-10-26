import { motion } from 'framer-motion';
import { Badge } from '../../types';
import { Lock } from 'lucide-react';

interface BadgeCardProps {
  badge: Badge;
  earned: boolean;
  earnedAt?: string;
}

export function BadgeCard({ badge, earned, earnedAt }: BadgeCardProps) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: earned ? 1.05 : 1 }}
      className={`relative p-6 rounded-xl border-2 transition ${
        earned
          ? 'border-yellow-400 bg-gradient-to-br from-yellow-50 to-orange-50 shadow-lg'
          : 'border-gray-300 bg-gray-50 opacity-60'
      }`}
    >
      {!earned && (
        <div className="absolute top-3 right-3">
          <Lock className="w-4 h-4 text-gray-400" />
        </div>
      )}

      <div className="text-center">
        <motion.div
          animate={earned ? { rotate: [0, 10, -10, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="text-5xl mb-3"
        >
          {badge.icon}
        </motion.div>

        <h3 className={`font-bold text-lg mb-2 ${earned ? 'text-gray-900' : 'text-gray-600'}`}>
          {badge.name}
        </h3>

        <p className={`text-sm mb-3 ${earned ? 'text-gray-700' : 'text-gray-500'}`}>
          {badge.description}
        </p>

        <div className={`text-xs px-3 py-1 rounded-full inline-block ${
          earned ? 'bg-yellow-200 text-yellow-800' : 'bg-gray-200 text-gray-600'
        }`}>
          {earned ? (earnedAt ? `Earned ${new Date(earnedAt).toLocaleDateString()}` : 'Earned') : badge.criteria}
        </div>
      </div>

      {earned && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ duration: 0.6 }}
          className="absolute -top-2 -right-2 bg-green-500 rounded-full p-2"
        >
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
}
