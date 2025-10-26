// import { User, StudentProgress, Badge, StudentBadge, ProblemSubmission, IdeaSubmission, ValidationResponse, IdeaPoster, TeacherFeedback } from '../types';

// const STORAGE_KEYS = {
//   USERS: 'learning_platform_users',
//   CURRENT_USER: 'learning_platform_current_user',
//   STUDENT_PROGRESS: 'learning_platform_student_progress',
//   BADGES: 'learning_platform_badges',
//   STUDENT_BADGES: 'learning_platform_student_badges',
//   PROBLEM_SUBMISSIONS: 'learning_platform_problem_submissions',
//   IDEA_SUBMISSIONS: 'learning_platform_idea_submissions',
//   VALIDATION_RESPONSES: 'learning_platform_validation_responses',
//   IDEA_POSTERS: 'learning_platform_idea_posters',
//   TEACHER_FEEDBACK: 'learning_platform_teacher_feedback',
// };

// const DEFAULT_BADGES: Badge[] = [
//   { id: '1', name: 'Problem Finder', description: 'Identified a real-world problem', icon: '🏅', criteria: 'Complete Module 1' },
//   { id: '2', name: 'Creative Thinker', description: 'Generated innovative solutions', icon: '🎨', criteria: 'Complete Module 2' },
//   { id: '3', name: 'Solution Builder', description: 'Validated a viable solution', icon: '🏗', criteria: 'Complete Module 3' },
//   { id: '4', name: 'Confident Communicator', description: 'Created and presented an idea poster', icon: '🎤', criteria: 'Complete Module 4' },
//   { id: '5', name: 'Rising Star', description: 'Reached Level 5', icon: '⭐', criteria: 'Reach Level 5' },
//   { id: '6', name: 'Super Entrepreneur', description: 'Reached Level 10', icon: '🚀', criteria: 'Reach Level 10' },
// ];

// class StorageService {
//   constructor() {
//     this.initializeDefaultData();
//   }

//   private initializeDefaultData() {
//     if (!localStorage.getItem(STORAGE_KEYS.BADGES)) {
//       localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(DEFAULT_BADGES));
//     }
//     if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
//       localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
//     }
//   }

//   private generateId(): string {
//     return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
//   }

//   getCurrentUser(): User | null {
//     const userStr = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
//     return userStr ? JSON.parse(userStr) : null;
//   }

//   setCurrentUser(user: User | null) {
//     if (user) {
//       localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
//     } else {
//       localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
//     }
//   }

//   register(email: string, fullName: string, role: 'student' | 'teacher', password: string): User {
//     const users: Array<User & { password: string }> = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');

//     if (users.find(u => u.email === email)) {
//       throw new Error('User already exists');
//     }

//     const newUser: User & { password: string } = {
//       id: this.generateId(),
//       email,
//       fullName,
//       role,
//       password,
//     };

//     users.push(newUser);
//     localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

//     if (role === 'student') {
//       this.initializeStudentProgress(newUser.id);
//     }

//     const { password: _, ...userWithoutPassword } = newUser;
//     return userWithoutPassword;
//   }

//   login(email: string, password: string): User {
//     const users: Array<User & { password: string }> = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
//     const user = users.find(u => u.email === email && u.password === password);

//     if (!user) {
//       throw new Error('Invalid credentials');
//     }

//     const { password: _, ...userWithoutPassword } = user;
//     this.setCurrentUser(userWithoutPassword);
//     return userWithoutPassword;
//   }

//   logout() {
//     this.setCurrentUser(null);
//   }

//   private initializeStudentProgress(studentId: string) {
//     const progressList: StudentProgress[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS) || '[]');

//     const newProgress: StudentProgress = {
//       id: this.generateId(),
//       studentId,
//       currentModule: 1,
//       module1Completed: false,
//       module2Completed: false,
//       module3Completed: false,
//       module4Completed: false,
//       totalScore: 0,
//       level: 1,
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };

//     progressList.push(newProgress);
//     localStorage.setItem(STORAGE_KEYS.STUDENT_PROGRESS, JSON.stringify(progressList));
//   }

//   getStudentProgress(studentId: string): StudentProgress | null {
//     const progressList: StudentProgress[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS) || '[]');
//     return progressList.find(p => p.studentId === studentId) || null;
//   }

//   updateStudentProgress(studentId: string, updates: Partial<StudentProgress>): StudentProgress {
//     const progressList: StudentProgress[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS) || '[]');
//     const index = progressList.findIndex(p => p.studentId === studentId);

//     if (index === -1) {
//       throw new Error('Progress not found');
//     }

//     progressList[index] = {
//       ...progressList[index],
//       ...updates,
//       updatedAt: new Date().toISOString(),
//     };

//     localStorage.setItem(STORAGE_KEYS.STUDENT_PROGRESS, JSON.stringify(progressList));
//     return progressList[index];
//   }

//   getAllBadges(): Badge[] {
//     return JSON.parse(localStorage.getItem(STORAGE_KEYS.BADGES) || '[]');
//   }

//   getStudentBadges(studentId: string): StudentBadge[] {
//     const allBadges = this.getAllBadges();
//     const studentBadges: StudentBadge[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT_BADGES) || '[]');
//     return studentBadges
//       .filter(sb => sb.studentId === studentId)
//       .map(sb => ({
//         ...sb,
//         badge: allBadges.find(b => b.id === (sb as any).badgeId)!,
//       }));
//   }

//   awardBadge(studentId: string, badgeId: string): StudentBadge {
//     const studentBadges: Array<Omit<StudentBadge, 'badge'> & { badgeId: string }> = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT_BADGES) || '[]');
//     const allBadges = this.getAllBadges();

//     if (studentBadges.find(sb => sb.studentId === studentId && sb.badgeId === badgeId)) {
//       throw new Error('Badge already earned');
//     }

//     const newBadge = {
//       id: this.generateId(),
//       studentId,
//       badgeId,
//       earnedAt: new Date().toISOString(),
//     };

//     studentBadges.push(newBadge);
//     localStorage.setItem(STORAGE_KEYS.STUDENT_BADGES, JSON.stringify(studentBadges));

//     return {
//       ...newBadge,
//       badge: allBadges.find(b => b.id === badgeId)!,
//     };
//   }

//   saveProblemSubmission(submission: Omit<ProblemSubmission, 'id' | 'createdAt' | 'updatedAt'>): ProblemSubmission {
//     const submissions: ProblemSubmission[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROBLEM_SUBMISSIONS) || '[]');

//     const newSubmission: ProblemSubmission = {
//       ...submission,
//       id: this.generateId(),
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };

//     submissions.push(newSubmission);
//     localStorage.setItem(STORAGE_KEYS.PROBLEM_SUBMISSIONS, JSON.stringify(submissions));
//     return newSubmission;
//   }

//   getProblemSubmissions(studentId: string): ProblemSubmission[] {
//     const submissions: ProblemSubmission[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROBLEM_SUBMISSIONS) || '[]');
//     return submissions.filter(s => s.studentId === studentId);
//   }

//   saveIdeaSubmission(submission: Omit<IdeaSubmission, 'id' | 'createdAt' | 'updatedAt'>): IdeaSubmission {
//     const submissions: IdeaSubmission[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.IDEA_SUBMISSIONS) || '[]');

//     const newSubmission: IdeaSubmission = {
//       ...submission,
//       id: this.generateId(),
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };

//     submissions.push(newSubmission);
//     localStorage.setItem(STORAGE_KEYS.IDEA_SUBMISSIONS, JSON.stringify(submissions));
//     return newSubmission;
//   }

//   getIdeaSubmissions(studentId: string): IdeaSubmission[] {
//     const submissions: IdeaSubmission[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.IDEA_SUBMISSIONS) || '[]');
//     return submissions.filter(s => s.studentId === studentId);
//   }

//   saveValidationResponse(response: Omit<ValidationResponse, 'id' | 'createdAt'>): ValidationResponse {
//     const responses: ValidationResponse[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.VALIDATION_RESPONSES) || '[]');

//     const newResponse: ValidationResponse = {
//       ...response,
//       id: this.generateId(),
//       createdAt: new Date().toISOString(),
//     };

//     responses.push(newResponse);
//     localStorage.setItem(STORAGE_KEYS.VALIDATION_RESPONSES, JSON.stringify(responses));
//     return newResponse;
//   }

//   getValidationResponses(studentId: string): ValidationResponse[] {
//     const responses: ValidationResponse[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.VALIDATION_RESPONSES) || '[]');
//     return responses.filter(r => r.studentId === studentId);
//   }

//   saveIdeaPoster(poster: Omit<IdeaPoster, 'id' | 'createdAt'>): IdeaPoster {
//     const posters: IdeaPoster[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.IDEA_POSTERS) || '[]');

//     const newPoster: IdeaPoster = {
//       ...poster,
//       id: this.generateId(),
//       createdAt: new Date().toISOString(),
//     };

//     posters.push(newPoster);
//     localStorage.setItem(STORAGE_KEYS.IDEA_POSTERS, JSON.stringify(posters));
//     return newPoster;
//   }

//   getIdeaPosters(studentId: string): IdeaPoster[] {
//     const posters: IdeaPoster[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.IDEA_POSTERS) || '[]');
//     return posters.filter(p => p.studentId === studentId);
//   }

//   saveTeacherFeedback(feedback: Omit<TeacherFeedback, 'id' | 'createdAt'>): TeacherFeedback {
//     const feedbackList: TeacherFeedback[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEACHER_FEEDBACK) || '[]');

//     const newFeedback: TeacherFeedback = {
//       ...feedback,
//       id: this.generateId(),
//       createdAt: new Date().toISOString(),
//     };

//     feedbackList.push(newFeedback);
//     localStorage.setItem(STORAGE_KEYS.TEACHER_FEEDBACK, JSON.stringify(feedbackList));
//     return newFeedback;
//   }

//   getTeacherFeedback(studentId: string): TeacherFeedback[] {
//     const feedbackList: TeacherFeedback[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEACHER_FEEDBACK) || '[]');
//     return feedbackList.filter(f => f.studentId === studentId);
//   }

//   getAllStudents(): User[] {
//     const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
//     return users.filter(u => u.role === 'student');
//   }

//   getAllSubmissionsForStudent(studentId: string): {
//     problems: ProblemSubmission[];
//     ideas: IdeaSubmission[];
//     validations: ValidationResponse[];
//     posters: IdeaPoster[];
//   } {
//     return {
//       problems: this.getProblemSubmissions(studentId),
//       ideas: this.getIdeaSubmissions(studentId),
//       validations: this.getValidationResponses(studentId),
//       posters: this.getIdeaPosters(studentId),
//     };
//   }
// }

// export const storageService = new StorageService();
import { User, StudentProgress, Badge, StudentBadge, ProblemSubmission, IdeaSubmission, ValidationResponse, IdeaPoster, TeacherFeedback } from '../types';

const STORAGE_KEYS = {
    USERS: 'learning_platform_users',
    CURRENT_USER: 'learning_platform_current_user',
    STUDENT_PROGRESS: 'learning_platform_student_progress',
    BADGES: 'learning_platform_badges',
    STUDENT_BADGES: 'learning_platform_student_badges',
    PROBLEM_SUBMISSIONS: 'learning_platform_problem_submissions',
    IDEA_SUBMISSIONS: 'learning_platform_idea_submissions',
    VALIDATION_RESPONSES: 'learning_platform_validation_responses',
    IDEA_POSTERS: 'learning_platform_idea_posters',
    TEACHER_FEEDBACK: 'learning_platform_teacher_feedback',
};

const DEFAULT_BADGES: Badge[] = [
    { id: '1', name: 'Problem Finder', description: 'Identified a real-world problem', icon: '🏅', criteria: 'Complete Module 1' },
    { id: '2', name: 'Creative Thinker', description: 'Generated innovative solutions', icon: '🎨', criteria: 'Complete Module 2' },
    { id: '3', name: 'Solution Builder', description: 'Validated a viable solution', icon: '🏗', criteria: 'Complete Module 3' },
    { id: '4', name: 'Confident Communicator', description: 'Created and presented an idea poster', icon: '🎤', criteria: 'Complete Module 4' },
    { id: '5', name: 'Rising Star', description: 'Reached Level 5', icon: '⭐', criteria: 'Reach Level 5' },
    { id: '6', name: 'Super Entrepreneur', description: 'Reached Level 10', icon: '🚀', criteria: 'Reach Level 10' },
];

class StorageService {
    constructor() {
        this.initializeDefaultData();
    }

    private initializeDefaultData() {
        if (!localStorage.getItem(STORAGE_KEYS.BADGES)) {
            localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(DEFAULT_BADGES));
        }
        if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
            localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
        }
    }

    private generateId(): string {
        return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    // --- Auth & Users ---

    getAllUsers(): User[] {
        const usersWithPassword: Array<User & { password: string }> = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
        return usersWithPassword.map(u => {
            const { password, ...user } = u;
            return user;
        });
    }

    getCurrentUser(): User | null {
        const userStr = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
        return userStr ? JSON.parse(userStr) : null;
    }

    setCurrentUser(user: User | null) {
        if (user) {
            localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
        } else {
            localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        }
    }

    register(email: string, fullName: string, role: 'student' | 'teacher', password: string): User {
        const users: Array<User & { password: string }> = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');

        if (users.find(u => u.email === email)) {
            throw new Error('User already exists');
        }

        const newUser: User & { password: string } = {
            id: this.generateId(),
            email,
            fullName,
            role,
            password,
        };

        users.push(newUser);
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

        if (role === 'student') {
            this.initializeStudentProgress(newUser.id);
        }

        const { password: _, ...userWithoutPassword } = newUser;
        return userWithoutPassword;
    }

    login(email: string, password: string): User {
        const users: Array<User & { password: string }> = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            throw new Error('Invalid credentials');
        }

        const { password: _, ...userWithoutPassword } = user;
        this.setCurrentUser(userWithoutPassword);
        return userWithoutPassword;
    }

    logout() {
        this.setCurrentUser(null);
    }

    // --- Progress & Badges ---

    private initializeStudentProgress(studentId: string) {
        const progressList: StudentProgress[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS) || '[]');

        const newProgress: StudentProgress = {
            id: this.generateId(),
            studentId,
            currentModule: 1,
            module1Completed: false,
            module2Completed: false,
            module3Completed: false,
            module4Completed: false,
            totalScore: 0,
            level: 1,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        progressList.push(newProgress);
        localStorage.setItem(STORAGE_KEYS.STUDENT_PROGRESS, JSON.stringify(progressList));
    }

    getStudentProgress(studentId: string): StudentProgress | null {
        const progressList: StudentProgress[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS) || '[]');
        return progressList.find(p => p.studentId === studentId) || null;
    }

    updateStudentProgress(studentId: string, updates: Partial<StudentProgress>): StudentProgress {
        const progressList: StudentProgress[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS) || '[]');
        const index = progressList.findIndex(p => p.studentId === studentId);

        if (index === -1) {
            throw new Error('Progress not found');
        }

        const currentProgress = progressList[index];

        const updatedProgress: StudentProgress = {
            ...currentProgress,
            ...updates,
            updatedAt: new Date().toISOString(),
        };

        // --- Automatic Badge Awarding (Level-Up) ---
        if (updatedProgress.level >= 5 && currentProgress.level < 5) {
            try { this.awardBadge(studentId, '5'); } catch (e) { /* already awarded */ }
        }
        if (updatedProgress.level >= 10 && currentProgress.level < 10) {
            try { this.awardBadge(studentId, '6'); } catch (e) { /* already awarded */ }
        }
        // ---------------------------------------------


        progressList[index] = updatedProgress;
        localStorage.setItem(STORAGE_KEYS.STUDENT_PROGRESS, JSON.stringify(progressList));
        return updatedProgress;
    }

    getAllBadges(): Badge[] {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.BADGES) || '[]');
    }

    getStudentBadges(studentId: string): StudentBadge[] {
        const allBadges = this.getAllBadges();
        const studentBadges: Array<Omit<StudentBadge, 'badge'> & { badgeId: string }> = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT_BADGES) || '[]');

        return studentBadges
            .filter(sb => sb.studentId === studentId)
            .map(sb => ({
                ...sb,
                badge: allBadges.find(b => b.id === sb.badgeId)!,
            }));
    }

    awardBadge(studentId: string, badgeId: string): StudentBadge {
        const studentBadges: Array<Omit<StudentBadge, 'badge'> & { badgeId: string }> = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT_BADGES) || '[]');
        const allBadges = this.getAllBadges();
        const badge = allBadges.find(b => b.id === badgeId);

        if (!badge) {
            throw new Error(`Badge with ID ${badgeId} not found.`);
        }

        // Check if already earned (Idempotency)
        const existingBadge = studentBadges.find(sb => sb.studentId === studentId && sb.badgeId === badgeId);
        if (existingBadge) {
            // Return existing badge with full badge object attached
            return { ...existingBadge, badge: badge };
        }

        const newBadge = {
            id: this.generateId(),
            studentId,
            badgeId,
            earnedAt: new Date().toISOString(),
        };

        studentBadges.push(newBadge);
        localStorage.setItem(STORAGE_KEYS.STUDENT_BADGES, JSON.stringify(studentBadges));

        return {
            ...newBadge,
            badge: badge,
        };
    }

    // --- Submissions (No significant changes needed) ---

    saveProblemSubmission(submission: Omit<ProblemSubmission, 'id' | 'createdAt' | 'updatedAt'>): ProblemSubmission {
        const submissions: ProblemSubmission[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROBLEM_SUBMISSIONS) || '[]');

        const newSubmission: ProblemSubmission = {
            ...submission,
            id: this.generateId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        submissions.push(newSubmission);
        localStorage.setItem(STORAGE_KEYS.PROBLEM_SUBMISSIONS, JSON.stringify(submissions));
        return newSubmission;
    }

    getProblemSubmissions(studentId: string): ProblemSubmission[] {
        const submissions: ProblemSubmission[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROBLEM_SUBMISSIONS) || '[]');
        return submissions.filter(s => s.studentId === studentId);
    }

    saveIdeaSubmission(submission: Omit<IdeaSubmission, 'id' | 'createdAt' | 'updatedAt'>): IdeaSubmission {
        const submissions: IdeaSubmission[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.IDEA_SUBMISSIONS) || '[]');

        const newSubmission: IdeaSubmission = {
            ...submission,
            id: this.generateId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        submissions.push(newSubmission);
        localStorage.setItem(STORAGE_KEYS.IDEA_SUBMISSIONS, JSON.stringify(submissions));
        return newSubmission;
    }

    getIdeaSubmissions(studentId: string): IdeaSubmission[] {
        const submissions: IdeaSubmission[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.IDEA_SUBMISSIONS) || '[]');
        return submissions.filter(s => s.studentId === studentId);
    }

    // src/services/storageService.ts (Snippet - only the changed function)

// ... (other methods)

saveValidationResponse(response: Omit<ValidationResponse, 'id' | 'createdAt'>): ValidationResponse {
  const responses: ValidationResponse[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.VALIDATION_RESPONSES) || '[]');

  // NOTE: The 'response' object passed here must now include quizResponses.
  // The previous error implied the ValidationResponse type was missing this field.
  
  const newResponse: ValidationResponse = {
      ...response,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
  };

  responses.push(newResponse);
  localStorage.setItem(STORAGE_KEYS.VALIDATION_RESPONSES, JSON.stringify(responses));
  return newResponse;
}

// ... (other methods)
    

    getValidationResponses(studentId: string): ValidationResponse[] {
        const responses: ValidationResponse[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.VALIDATION_RESPONSES) || '[]');
        return responses.filter(r => r.studentId === studentId);
    }

    saveIdeaPoster(poster: Omit<IdeaPoster, 'id' | 'createdAt'>): IdeaPoster {
        const posters: IdeaPoster[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.IDEA_POSTERS) || '[]');

        const newPoster: IdeaPoster = {
            ...poster,
            id: this.generateId(),
            createdAt: new Date().toISOString(),
        };

        posters.push(newPoster);
        localStorage.setItem(STORAGE_KEYS.IDEA_POSTERS, JSON.stringify(posters));
        return newPoster;
    }

    getIdeaPosters(studentId: string): IdeaPoster[] {
        const posters: IdeaPoster[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.IDEA_POSTERS) || '[]');
        return posters.filter(p => p.studentId === studentId);
    }

    saveTeacherFeedback(feedback: Omit<TeacherFeedback, 'id' | 'createdAt'>): TeacherFeedback {
        const feedbackList: TeacherFeedback[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEACHER_FEEDBACK) || '[]');

        const newFeedback: TeacherFeedback = {
            ...feedback,
            id: this.generateId(),
            createdAt: new Date().toISOString(),
        };

        feedbackList.push(newFeedback);
        localStorage.setItem(STORAGE_KEYS.TEACHER_FEEDBACK, JSON.stringify(feedbackList));
        return newFeedback;
    }

    getTeacherFeedback(studentId: string): TeacherFeedback[] {
        const feedbackList: TeacherFeedback[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEACHER_FEEDBACK) || '[]');
        return feedbackList.filter(f => f.studentId === studentId);
    }

    /**
     * ✅ This function correctly filters users by role: 'student', excluding teachers.
     * This is the method used by StudentDashboard to build a student-only leaderboard.
     */
    getAllStudents(): User[] {
        const users: Array<User & { password: string }> = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
        return users.filter(u => u.role === 'student').map(u => {
            const { password, ...user } = u;
            return user;
        });
    }

    getAllSubmissionsForStudent(studentId: string): {
        problems: ProblemSubmission[];
        ideas: IdeaSubmission[];
        validations: ValidationResponse[];
        posters: IdeaPoster[];
    } {
        return {
            problems: this.getProblemSubmissions(studentId),
            ideas: this.getIdeaSubmissions(studentId),
            validations: this.getValidationResponses(studentId),
            posters: this.getIdeaPosters(studentId),
        };
    }
}

export const storageService = new StorageService();