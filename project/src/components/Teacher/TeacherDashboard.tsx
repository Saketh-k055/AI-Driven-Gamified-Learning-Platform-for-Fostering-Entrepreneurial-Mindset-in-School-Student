import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, Award, LogOut, Search, MessageSquare } from 'lucide-react';
import { User } from '../../types';
import { storageService } from '../../services/storageService';
import { ProgressBar } from '../Shared/ProgressBar';

interface TeacherDashboardProps {
  user: User;
  onLogout: () => void;
}

interface StudentData {
  student: User;
  progress: any;
  badges: number;
  submissions: any;
}

export function TeacherDashboard({ user, onLogout }: TeacherDashboardProps) {
  const [students, setStudents] = useState<StudentData[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<StudentData | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    const allStudents = storageService.getAllStudents();
    const studentsData: StudentData[] = allStudents.map((student) => {
      const progress = storageService.getStudentProgress(student.id);
      const badges = storageService.getStudentBadges(student.id);
      const submissions = storageService.getAllSubmissionsForStudent(student.id);

      return {
        student,
        progress,
        badges: badges.length,
        submissions,
      };
    });

    setStudents(studentsData);
  };

  const handleSendFeedback = async (studentId: string, submissionType: string, submissionId: string) => {
    if (!feedbackText.trim()) return;

    try {
      await storageService.saveTeacherFeedback({
        teacherId: user.id,
        studentId,
        submissionType: submissionType as any,
        submissionId,
        feedbackText,
        encouragement: 'Keep up the great work!',
      });

      setFeedbackText('');
      alert('Feedback sent successfully!');
    } catch (error) {
      console.error('Error sending feedback:', error);
    }
  };

  const filteredStudents = students.filter((s) =>
    s.student.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalStudents = students.length;
  const avgProgress = students.length > 0
    ? students.reduce((sum, s) => {
        const progress = ((s.progress?.module1Completed ? 25 : 0) +
          (s.progress?.module2Completed ? 25 : 0) +
          (s.progress?.module3Completed ? 25 : 0) +
          (s.progress?.module4Completed ? 25 : 0));
        return sum + progress;
      }, 0) / students.length
    : 0;
  const totalBadges = students.reduce((sum, s) => sum + s.badges, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Teacher Dashboard</h1>
            <p className="text-gray-600">Welcome, {user.fullName}</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLogout}
            className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white font-semibold rounded-xl shadow-lg hover:bg-red-600"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">{totalStudents}</div>
                <div className="text-sm text-gray-600">Total Students</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">{Math.round(avgProgress)}%</div>
                <div className="text-sm text-gray-600">Avg Progress</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-yellow-500 to-orange-500 p-3 rounded-xl">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">{totalBadges}</div>
                <div className="text-sm text-gray-600">Badges Awarded</div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Student Progress</h2>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          {filteredStudents.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              {searchTerm ? 'No students found matching your search.' : 'No students registered yet.'}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredStudents.map((studentData, index) => {
                const overallProgress =
                  (studentData.progress?.module1Completed ? 25 : 0) +
                  (studentData.progress?.module2Completed ? 25 : 0) +
                  (studentData.progress?.module3Completed ? 25 : 0) +
                  (studentData.progress?.module4Completed ? 25 : 0);

                return (
                  <motion.div
                    key={studentData.student.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-6 border-2 border-gray-200 rounded-xl hover:border-green-400 transition cursor-pointer"
                    onClick={() => setSelectedStudent(studentData)}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{studentData.student.fullName}</h3>
                        <p className="text-sm text-gray-600">{studentData.student.email}</p>
                      </div>

                      <div className="flex gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-gray-900">{studentData.progress?.level || 1}</div>
                          <div className="text-xs text-gray-600">Level</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900">{studentData.badges}</div>
                          <div className="text-xs text-gray-600">Badges</div>
                        </div>
                      </div>
                    </div>

                    <ProgressBar progress={overallProgress} label="Overall Progress" color="green" />

                    <div className="mt-4 grid grid-cols-4 gap-2">
                      {[1, 2, 3, 4].map((moduleNum) => {
                        const isCompleted = studentData.progress?.[`module${moduleNum}Completed`] as boolean;
                        return (
                          <div
                            key={moduleNum}
                            className={`text-center py-2 rounded-lg text-sm font-medium ${
                              isCompleted
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-500'
                            }`}
                          >
                            Module {moduleNum}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {selectedStudent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-8 z-50"
            onClick={() => setSelectedStudent(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl p-8 max-w-3xl w-full max-h-[80vh] overflow-y-auto"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {selectedStudent.student.fullName}'s Journey
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Problems Identified</h3>
                  {selectedStudent.submissions.problems.length === 0 ? (
                    <p className="text-gray-500">No problems submitted yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {selectedStudent.submissions.problems.map((problem: any) => (
                        <div key={problem.id} className="p-4 bg-orange-50 rounded-lg border-l-4 border-orange-400">
                          <p className="text-gray-800">{problem.problemText}</p>
                          {problem.aiCorrectedText && problem.aiCorrectedText !== problem.problemText && (
                            <p className="text-sm text-gray-600 mt-2">
                              <strong>AI Corrected:</strong> {problem.aiCorrectedText}
                            </p>
                          )}
                          <div className="mt-3">
                            <textarea
                              value={feedbackText}
                              onChange={(e) => setFeedbackText(e.target.value)}
                              placeholder="Provide feedback..."
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              rows={2}
                            />
                            <button
                              onClick={() => handleSendFeedback(selectedStudent.student.id, 'problem', problem.id)}
                              className="mt-2 px-4 py-2 bg-green-500 text-white rounded-lg text-sm flex items-center gap-2 hover:bg-green-600"
                            >
                              <MessageSquare className="w-4 h-4" />
                              Send Feedback
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Ideas Generated</h3>
                  {selectedStudent.submissions.ideas.length === 0 ? (
                    <p className="text-gray-500">No ideas submitted yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {selectedStudent.submissions.ideas.map((idea: any) => (
                        <div key={idea.id} className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                          <p className="text-gray-800">{idea.ideaText}</p>
                          {idea.aiFeedback && (
                            <p className="text-sm text-gray-600 mt-2">
                              <strong>AI Feedback:</strong> {idea.aiFeedback}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Idea Posters</h3>
                  {selectedStudent.submissions.posters.length === 0 ? (
                    <p className="text-gray-500">No posters created yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {selectedStudent.submissions.posters.map((poster: any) => (
                        <div key={poster.id} className="p-4 bg-pink-50 rounded-lg border-l-4 border-pink-400">
                          <p className="text-sm font-semibold text-gray-700">Problem:</p>
                          <p className="text-gray-800 mb-2">{poster.posterData.problem}</p>
                          <p className="text-sm font-semibold text-gray-700">Solution:</p>
                          <p className="text-gray-800 mb-2">{poster.posterData.solution}</p>
                          <p className="text-sm font-semibold text-gray-700">Impact:</p>
                          <p className="text-gray-800">{poster.posterData.impact}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="mt-6 w-full py-3 bg-gray-200 text-gray-800 font-semibold rounded-xl hover:bg-gray-300"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
