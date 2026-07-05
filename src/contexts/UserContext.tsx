import { createContext, useContext, useCallback, useMemo } from 'react';
import { useUser, UserState, Task, Notification, Achievement, UserSkill } from '../hooks/useUser';

interface UserContextType {
  state: UserState;
  toasts: Array<{ id: string; message: string; xp?: number; type?: 'success' | 'xp' | 'info' }>;
  toggleTask: (taskId: string) => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  incrementStreak: () => void;
  solveProblem: (difficulty: 'easy' | 'medium' | 'hard') => void;
  updateSkillMastery: (skillId: string, newMastery: number) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'time' | 'read'>) => void;
  completeInterview: (score: number, company: string) => void;
  showToast: (message: string, xp?: number, type?: 'success' | 'xp' | 'info') => void;
  removeToast: (id: string) => void;
  applyToJob: (jobId: number, jobTitle: string, company: string) => void;
  applications: Application[];
  startInterview: (company: string, role: string) => string;
  interviews: MockInterview[];
  updateCareerGoal: (newGoal: string) => void;
  loginUser: (email: string, role: 'student' | 'recruiter' | 'admin') => void;
  signupUser: (email: string, firstName: string, lastName: string, authMethod: string, role: 'student' | 'recruiter' | 'admin') => void;
  logoutUser: () => void;
  updateUserRole: (role: 'student' | 'recruiter' | 'admin') => void;
  resetStateToRole: (role: 'student' | 'recruiter' | 'admin') => void;
  toggleDsaProblem: (slug: string, difficulty: 'easy' | 'medium' | 'hard') => void;
  completeOnboarding: (careerGoal: string, onboardingPath: 'fresh' | 'existing', studyMonths: number, dailyHours: number, gender: 'male' | 'female' | 'other') => void;
  updateCodingProfile: (platform: string, profileUrl: string, username: string, stats: any, error?: string | null) => void;
  updateUserProfile: (details: { name?: string; college?: string; branch?: string; graduationYear?: string; photo?: string }) => void;
}

interface Application {
  jobId: number;
  status: string;
  appliedAt: string;
  jobTitle: string;
  company: string;
}

interface MockInterview {
  id: string;
  company: string;
  role: string;
  status: 'pending' | 'in_progress' | 'completed';
  startedAt: string;
  completedAt?: string;
  score?: number;
  feedback?: {
    overall: string;
    technical: number;
    communication: number;
    strengths: string[];
    improvements: string[];
  };
}

const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const userHook = useUser();
  const { state, addNotification } = userHook;

  const toasts = useMemo(() => {
    return state.notifications
      .filter(n => !n.read && n.time === 'Just now')
      .map(n => ({
        id: n.id,
        message: n.title,
        xp: n.desc.includes('+') ? parseInt(n.desc.match(/\+(\d+)/)?.[1] || '0') : undefined,
        type: n.type === 'coding' ? 'xp' : 'success' as const,
      }));
  }, [state.notifications]);

  const showToast = useCallback((message: string, xp?: number, type?: 'success' | 'xp' | 'info') => {
    addNotification({
      type: type === 'xp' ? 'coding' : type || 'achievement',
      title: message,
      desc: xp ? `+${xp} XP` : '',
    });
  }, [addNotification]);

  const removeToast = useCallback((id: string) => {
    userHook.markNotificationRead(id);
  }, [userHook]);

  // Applications state stored locally
  const getApplications = useCallback((): Application[] => {
    try {
      const stored = localStorage.getItem('talentsphere_applications');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }, []);

  const setApplications = useCallback((apps: Application[]) => {
    localStorage.setItem('talentsphere_applications', JSON.stringify(apps));
  }, []);

  const applications = useMemo(() => getApplications(), [getApplications]);

  const applyToJob = useCallback((jobId: number, jobTitle: string, company: string) => {
    const apps = getApplications();
    if (!apps.some(a => a.jobId === jobId)) {
      const newApp: Application = {
        jobId,
        status: 'applied',
        appliedAt: new Date().toISOString(),
        jobTitle,
        company,
      };
      setApplications([...apps, newApp]);
      showToast(`Application submitted to ${company}!`, 25, 'success');
    }
  }, [getApplications, setApplications, showToast]);

  // Interviews state
  const getInterviews = useCallback((): MockInterview[] => {
    try {
      const stored = localStorage.getItem('talentsphere_interviews');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }, []);

  const setInterviews = useCallback((interviews: MockInterview[]) => {
    localStorage.setItem('talentsphere_interviews', JSON.stringify(interviews));
  }, []);

  const interviews = useMemo(() => getInterviews(), [getInterviews]);

  const startInterview = useCallback((company: string, role: string): string => {
    const id = Date.now().toString();
    const interview: MockInterview = {
      id,
      company,
      role,
      status: 'in_progress',
      startedAt: new Date().toISOString(),
    };
    setInterviews([...getInterviews(), interview]);
    return id;
  }, [getInterviews, setInterviews]);

  const completeInterview = useCallback((score: number, company: string) => {
    userHook.completeInterview(score, company);
  }, [userHook]);

  const value: UserContextType = {
    state,
    toasts,
    toggleTask: userHook.toggleTask,
    markNotificationRead: userHook.markNotificationRead,
    markAllNotificationsRead: userHook.markAllNotificationsRead,
    incrementStreak: userHook.incrementStreak,
    solveProblem: userHook.solveProblem,
    updateSkillMastery: userHook.updateSkillMastery,
    addNotification: userHook.addNotification,
    completeInterview,
    showToast,
    removeToast,
    applyToJob,
    applications,
    startInterview,
    interviews,
    updateCareerGoal: userHook.updateCareerGoal,
    loginUser: userHook.loginUser,
    signupUser: userHook.signupUser,
    logoutUser: userHook.logoutUser,
    updateUserRole: userHook.updateUserRole,
    resetStateToRole: userHook.resetStateToRole,
    toggleDsaProblem: userHook.toggleDsaProblem,
    completeOnboarding: userHook.completeOnboarding,
    updateCodingProfile: userHook.updateCodingProfile,
    updateUserProfile: userHook.updateUserProfile,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUserContext() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUserContext must be used within UserProvider');
  }
  return context;
}

export type { UserState, Task, Notification, Achievement, UserSkill, Application, MockInterview };
