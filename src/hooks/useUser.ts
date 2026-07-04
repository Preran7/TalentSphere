import { useState, useEffect, useCallback } from 'react';
import { allRoles } from '../data/allRoles';

interface Task {
  id: string;
  title: string;
  type: 'learning' | 'coding' | 'resume' | 'interview' | 'project' | 'video';
  time: string;
  completed: boolean;
}

interface WeeklyGoal {
  current: number;
  target: number;
}

interface UserState {
  name: string;
  careerGoal: string;
  streak: number;
  xp: number;
  level: number;
  careerReadiness: number;
  skillsMastered: number;
  totalSkills: number;
  problemsSolved: number;
  problemsByDifficulty: { easy: number; medium: number; hard: number };
  weeklyProgress: {
    coding: WeeklyGoal;
    learning: WeeklyGoal;
    projects: WeeklyGoal;
    interviews: WeeklyGoal;
  };
  tasks: Task[];
  notifications: Notification[];
  achievements: Achievement[];
  skills: UserSkill[];
  isAuthenticated: boolean;
  role: 'student' | 'recruiter' | 'admin';
  userEmail: string;
  userName: string;
  solvedDsaSlugs: string[];
  isOnboarded: boolean;
  firstName: string;
  lastName: string;
  authMethod: string;
  studyMonths: number;
  dailyHours: number;
  onboardingPath: 'fresh' | 'existing' | null;
  gender?: 'male' | 'female' | 'other';
}

interface Notification {
  id: string;
  type: 'learning' | 'coding' | 'job' | 'interview' | 'achievement' | 'streak';
  title: string;
  desc: string;
  time: string;
  read: boolean;
}

interface Achievement {
  id: string;
  icon: string;
  title: string;
  desc: string;
  xp: number;
  earned: boolean;
  earnedAt?: string;
}

interface UserSkill {
  id: string;
  name: string;
  category: string;
  mastery: number;
  demand: 'very_high' | 'high' | 'medium' | 'low';
}

const STORAGE_KEY = 'talentsphere_user_state';

const defaultState: UserState = {
  name: '',
  careerGoal: 'AI Engineer',
  streak: 0,
  xp: 0,
  gender: undefined,
  isAuthenticated: false,
  role: 'student',
  userEmail: '',
  userName: '',
  level: 1,
  careerReadiness: 0,
  skillsMastered: 0,
  totalSkills: 10,
  isOnboarded: false, // forces onboarding on load
  firstName: '',
  lastName: '',
  authMethod: '',
  studyMonths: 0,
  dailyHours: 0,
  onboardingPath: null,
  problemsSolved: 0,
  solvedDsaSlugs: [],
  problemsByDifficulty: { easy: 0, medium: 0, hard: 0 },
  weeklyProgress: {
    coding: { current: 0, target: 50 },
    learning: { current: 0, target: 15 },
    projects: { current: 0, target: 3 },
    interviews: { current: 0, target: 2 },
  },
  tasks: [],
  notifications: [],
  achievements: [
    { id: '1', icon: 'Trophy', title: 'Problem Solver', desc: 'Solved 50 problems', xp: 500, earned: false },
    { id: '2', icon: 'Flame', title: 'On Fire!', desc: '7 day streak', xp: 200, earned: false },
    { id: '3', icon: 'Star', title: 'First Project', desc: 'Completed 1st project', xp: 300, earned: false },
    { id: '4', icon: 'Award', title: 'Quiz Champion', desc: 'Score 100% in 5 quizzes', xp: 350, earned: false },
    { id: '5', icon: 'Code2', title: 'Code Ninja', desc: 'Solve 100 coding problems', xp: 1000, earned: false },
  ],
  skills: [],
};

const getInitialStateForGoal = (goalName: string) => {
  const goalClean = goalName.toLowerCase().replace(/[^a-z0-9]+/g, '');
  const matchedRole = allRoles.find(r => r.title.toLowerCase().replace(/[^a-z0-9]+/g, '') === goalClean) || allRoles[0];

  const skills = (matchedRole.techStack || []).map(ts => ({
    id: ts.name.toLowerCase().replace(/[^a-z0-9]+/g, ''),
    name: ts.name,
    category: 'Core Technologies',
    mastery: 0,
    demand: 'high' as const
  }));

  const tasks = [
    { id: 't-1', title: `Setup local environment & workspace for ${matchedRole.title}`, type: 'learning' as const, time: 'Day 1 - 09:00 AM', completed: false },
    { id: 't-2', title: `Learn ${matchedRole.techStack[0]?.name || 'Python'} syntax basics & setup compiler`, type: 'learning' as const, time: 'Day 1 - 11:30 AM', completed: false },
    { id: 't-3', title: `Solve first beginner coding challenge on playground`, type: 'coding' as const, time: 'Day 1 - 02:00 PM', completed: false },
    { id: 't-4', title: `Review portfolio project: "${matchedRole.projects[0] || 'Starter Project'}" details`, type: 'project' as const, time: 'Day 2 - 10:00 AM', completed: false },
    { id: 't-5', title: `Practice socratic Q&A for first learning milestones`, type: 'interview' as const, time: 'Day 2 - 04:00 PM', completed: false }
  ];

  return {
    skills,
    tasks,
    totalSkills: skills.length || 10,
    skillsMastered: 0,
    careerReadiness: 0,
    xp: 0,
    level: 1,
    problemsSolved: 0,
    problemsByDifficulty: { easy: 0, medium: 0, hard: 0 },
    solvedDsaSlugs: [],
    weeklyProgress: {
      coding: { current: 0, target: 50 },
      learning: { current: 0, target: 15 },
      projects: { current: 0, target: 3 },
      interviews: { current: 0, target: 2 }
    }
  };
};

export function useUser() {
  const [state, setState] = useState<UserState>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return { ...defaultState, ...JSON.parse(stored) };
      } catch {
        return defaultState;
      }
    }
    return defaultState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const completeTask = useCallback((taskId: string) => {
    setState(prev => {
      const task = prev.tasks.find(t => t.id === taskId);
      if (!task || task.completed) return prev;

      const updatedTasks = prev.tasks.map(t =>
        t.id === taskId ? { ...t, completed: true } : t
      );

      let xpGain = 50;
      let newWeeklyProgress = { ...prev.weeklyProgress };

      switch (task.type) {
        case 'coding':
          newWeeklyProgress.coding = {
            ...prev.weeklyProgress.coding,
            current: prev.weeklyProgress.coding.current + 1,
          };
          xpGain = 100;
          break;
        case 'learning':
          newWeeklyProgress.learning = {
            ...prev.weeklyProgress.learning,
            current: prev.weeklyProgress.learning.current + 1,
          };
          xpGain = 75;
          break;
        case 'project':
          newWeeklyProgress.projects = {
            ...prev.weeklyProgress.projects,
            current: prev.weeklyProgress.projects.current + 1,
          };
          xpGain = 150;
          break;
        case 'interview':
          newWeeklyProgress.interviews = {
            ...prev.weeklyProgress.interviews,
            current: prev.weeklyProgress.interviews.current + 1,
          };
          xpGain = 200;
          break;
      }

      const newXp = prev.xp + xpGain;
      const newLevel = Math.floor(newXp / 200) + 1;

      const notification: Notification = {
        id: Date.now().toString(),
        type: task.type === 'coding' ? 'coding' : task.type === 'interview' ? 'interview' : 'learning',
        title: `Task completed: ${task.title}`,
        desc: `+${xpGain} XP earned`,
        time: 'Just now',
        read: false,
      };

      return {
        ...prev,
        tasks: updatedTasks,
        xp: newXp,
        level: newLevel,
        weeklyProgress: newWeeklyProgress,
        notifications: [notification, ...prev.notifications],
        careerReadiness: Math.min(100, prev.careerReadiness + 1),
      };
    });
  }, []);

  const uncompleteTask = useCallback((taskId: string) => {
    setState(prev => {
      const task = prev.tasks.find(t => t.id === taskId);
      if (!task || !task.completed) return prev;

      return {
        ...prev,
        tasks: prev.tasks.map(t =>
          t.id === taskId ? { ...t, completed: false } : t
        ),
      };
    });
  }, []);

  const toggleTask = useCallback((taskId: string) => {
    setState(prev => {
      const task = prev.tasks.find(t => t.id === taskId);
      if (!task) return prev;
      if (task.completed) {
        return {
          ...prev,
          tasks: prev.tasks.map(t =>
            t.id === taskId ? { ...t, completed: false } : t
          ),
        };
      }

      const updatedTasks = prev.tasks.map(t =>
        t.id === taskId ? { ...t, completed: true } : t
      );

      let xpGain = 50;
      let newWeeklyProgress = { ...prev.weeklyProgress };

      switch (task.type) {
        case 'coding':
          newWeeklyProgress.coding = {
            ...prev.weeklyProgress.coding,
            current: prev.weeklyProgress.coding.current + 1,
          };
          xpGain = 100;
          break;
        case 'learning':
          newWeeklyProgress.learning = {
            ...prev.weeklyProgress.learning,
            current: prev.weeklyProgress.learning.current + 1,
          };
          xpGain = 75;
          break;
        case 'project':
          newWeeklyProgress.projects = {
            ...prev.weeklyProgress.projects,
            current: prev.weeklyProgress.projects.current + 1,
          };
          xpGain = 150;
          break;
        case 'interview':
          newWeeklyProgress.interviews = {
            ...prev.weeklyProgress.interviews,
            current: prev.weeklyProgress.interviews.current + 1,
          };
          xpGain = 200;
          break;
      }

      const newXp = prev.xp + xpGain;
      const newLevel = Math.floor(newXp / 200) + 1;

      const notification: Notification = {
        id: Date.now().toString(),
        type: task.type === 'coding' ? 'coding' : task.type === 'interview' ? 'interview' : 'learning',
        title: `Task completed: ${task.title}`,
        desc: `+${xpGain} XP earned`,
        time: 'Just now',
        read: false,
      };

      return {
        ...prev,
        tasks: updatedTasks,
        xp: newXp,
        level: newLevel,
        weeklyProgress: newWeeklyProgress,
        notifications: [notification, ...prev.notifications],
        careerReadiness: Math.min(100, prev.careerReadiness + 1),
      };
    });
  }, []);

  const markNotificationRead = useCallback((notificationId: string) => {
    setState(prev => ({
      ...prev,
      notifications: prev.notifications.map(n =>
        n.id === notificationId ? { ...n, read: true } : n
      ),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => ({ ...n, read: true })),
    }));
  }, []);

  const incrementStreak = useCallback(() => {
    setState(prev => {
      const newStreak = prev.streak + 1;
      let newAchievements = prev.achievements;

      if (newStreak === 7) {
        const achievement: Achievement = {
          id: Date.now().toString(),
          icon: 'Flame',
          title: 'On Fire!',
          desc: '7 day streak',
          xp: 200,
          earned: true,
          earnedAt: new Date().toISOString(),
        };
        newAchievements = [...prev.achievements.map(a =>
          a.title === 'On Fire!' ? { ...a, earned: true, earnedAt: new Date().toISOString() } : a
        )];
      }

      const notification: Notification = {
        id: Date.now().toString(),
        type: 'streak',
        title: `${newStreak} day streak!`,
        desc: 'Keep the momentum going',
        time: 'Just now',
        read: false,
      };

      return {
        ...prev,
        streak: newStreak,
        xp: prev.xp + 25,
        achievements: newAchievements,
        notifications: [notification, ...prev.notifications],
      };
    });
  }, []);

  const solveProblem = useCallback((difficulty: 'easy' | 'medium' | 'hard') => {
    setState(prev => {
      const xpGain = difficulty === 'easy' ? 50 : difficulty === 'medium' ? 100 : 200;
      const newXp = prev.xp + xpGain;
      const newLevel = Math.floor(newXp / 200) + 1;

      const newProblemsByDifficulty = { ...prev.problemsByDifficulty };
      newProblemsByDifficulty[difficulty]++;

      const notification: Notification = {
        id: Date.now().toString(),
        type: 'coding',
        title: 'Problem solved!',
        desc: `+${xpGain} XP earned`,
        time: 'Just now',
        read: false,
      };

      let newAchievements = prev.achievements;
      const totalSolved = prev.problemsSolved + 1;

      if (totalSolved === 50) {
        newAchievements = prev.achievements.map(a =>
          a.title === 'Problem Solver' ? { ...a, earned: true, earnedAt: new Date().toISOString() } : a
        );
      }
      if (totalSolved === 100) {
        newAchievements = prev.achievements.map(a =>
          a.title === 'Code Ninja' ? { ...a, earned: true, earnedAt: new Date().toISOString() } : a
        );
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        problemsSolved: totalSolved,
        problemsByDifficulty: newProblemsByDifficulty,
        achievements: newAchievements,
        weeklyProgress: {
          ...prev.weeklyProgress,
          coding: {
            ...prev.weeklyProgress.coding,
            current: prev.weeklyProgress.coding.current + 1,
          },
        },
        notifications: [notification, ...prev.notifications],
      };
    });
  }, []);

  const updateSkillMastery = useCallback((skillId: string, newMastery: number) => {
    setState(prev => {
      const oldMastery = prev.skills.find(s => s.id === skillId)?.mastery || 0;
      const masteryGain = newMastery - oldMastery;

      const updatedSkills = prev.skills.map(s =>
        s.id === skillId ? { ...s, mastery: Math.min(100, Math.max(0, newMastery)) } : s
      );

      const newSkillsMastered = updatedSkills.filter(s => s.mastery >= 80).length;

      return {
        ...prev,
        skills: updatedSkills,
        skillsMastered: newSkillsMastered,
        xp: prev.xp + (masteryGain > 0 ? Math.floor(masteryGain * 2) : 0),
      };
    });
  }, []);

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'time' | 'read'>) => {
    setState(prev => ({
      ...prev,
      notifications: [
        {
          ...notification,
          id: Date.now().toString(),
          time: 'Just now',
          read: false,
        },
        ...prev.notifications,
      ],
    }));
  }, []);

  const resetDailyTasks = useCallback(() => {
    setState(prev => {
      const unreadCount = prev.notifications.filter(n => !n.read).length;
      return {
        ...prev,
        tasks: prev.tasks.map(t => ({ ...t, completed: false })),
        weeklyProgress: {
          coding: { ...prev.weeklyProgress.coding, current: 0 },
          learning: { ...prev.weeklyProgress.learning, current: 0 },
          projects: { ...prev.weeklyProgress.projects, current: 0 },
          interviews: { ...prev.weeklyProgress.interviews, current: 0 },
        },
      };
    });
  }, []);

  const completeInterview = useCallback((score: number, company: string) => {
    setState(prev => {
      const xpGain = Math.floor(score * 2);
      const newXp = prev.xp + xpGain;

      const notification: Notification = {
        id: Date.now().toString(),
        type: 'interview',
        title: `Mock interview completed!`,
        desc: `Scored ${score}% with ${company} - +${xpGain} XP`,
        time: 'Just now',
        read: false,
      };

      return {
        ...prev,
        xp: newXp,
        level: Math.floor(newXp / 200) + 1,
        weeklyProgress: {
          ...prev.weeklyProgress,
          interviews: {
            ...prev.weeklyProgress.interviews,
            current: prev.weeklyProgress.interviews.current + 1,
          },
        },
        notifications: [notification, ...prev.notifications],
      };
    });
  }, []);

  const toggleDsaProblem = useCallback((slug: string, difficulty: 'easy' | 'medium' | 'hard') => {
    setState(prev => {
      const solvedSlugs = prev.solvedDsaSlugs || [];
      const isSolved = solvedSlugs.includes(slug);
      let newSolvedSlugs;
      let xpChange = 0;
      let problemDiff = 0;
      let diffKey = difficulty;

      if (isSolved) {
        newSolvedSlugs = solvedSlugs.filter(s => s !== slug);
        xpChange = -50;
        problemDiff = -1;
      } else {
        newSolvedSlugs = [...solvedSlugs, slug];
        xpChange = 50;
        problemDiff = 1;
      }

      const newProblemsSolved = Math.max(0, prev.problemsSolved + problemDiff);
      const prevDiffCount = prev.problemsByDifficulty[diffKey] || 0;
      const newProblemsByDifficulty = {
        ...prev.problemsByDifficulty,
        [diffKey]: Math.max(0, prevDiffCount + problemDiff)
      };

      const newReadiness = Math.min(100, Math.max(0, prev.careerReadiness + (problemDiff > 0 ? 1 : -1)));

      return {
        ...prev,
        solvedDsaSlugs: newSolvedSlugs,
        problemsSolved: newProblemsSolved,
        problemsByDifficulty: newProblemsByDifficulty,
        xp: Math.max(0, prev.xp + xpChange),
        careerReadiness: newReadiness
      };
    });
  }, []);

  const updateCareerGoal = useCallback((newGoal: string) => {
    setState(prev => {
      const initialGoalData = getInitialStateForGoal(newGoal);
      return {
        ...prev,
        careerGoal: newGoal,
        ...initialGoalData
      };
    });
  }, []);

  const completeOnboarding = useCallback((careerGoal: string, onboardingPath: 'fresh' | 'existing', studyMonths: number, dailyHours: number, gender: 'male' | 'female' | 'other' = 'male') => {
    setState(prev => {
      const initialGoalData = getInitialStateForGoal(careerGoal);
      return {
        ...prev,
        careerGoal,
        onboardingPath,
        studyMonths,
        dailyHours,
        gender,
        isOnboarded: true,
        name: `${prev.firstName} ${prev.lastName}`.trim() || prev.name,
        userName: `${prev.firstName} ${prev.lastName}`.trim() || prev.userName,
        ...initialGoalData
      };
    });
  }, []);

  const loginUser = useCallback((email: string, role: 'student' | 'recruiter' | 'admin') => {
    setState(prev => ({
      ...prev,
      isAuthenticated: true,
      role,
      userEmail: email,
      name: role === 'student' ? 'Rahul' : role === 'recruiter' ? 'Recruiter HR' : 'Admin User',
      userName: role === 'student' ? 'Rahul' : role === 'recruiter' ? 'Recruiter HR' : 'Admin User',
    }));
  }, []);

  const signupUser = useCallback((email: string, firstName: string, lastName: string, authMethod: string, role: 'student' | 'recruiter' | 'admin') => {
    setState(prev => ({
      ...prev,
      isAuthenticated: true,
      role,
      userEmail: email,
      name: `${firstName} ${lastName}`.trim(),
      userName: `${firstName} ${lastName}`.trim(),
      firstName,
      lastName,
      authMethod,
      isOnboarded: role === 'student' ? false : true,
    }));
  }, []);

  const logoutUser = useCallback(() => {
    setState(prev => ({
      ...prev,
      isAuthenticated: false,
      userEmail: '',
    }));
  }, []);

  const resetStateToRole = useCallback((role: 'student' | 'recruiter' | 'admin') => {
    localStorage.removeItem('talentsphere_interview_results');
    localStorage.removeItem('talentsphere_applications');
    const initialGoalData = getInitialStateForGoal('AI Engineer');
    setState({
      ...defaultState,
      isAuthenticated: true,
      role,
      name: role === 'student' ? 'Rahul' : role === 'recruiter' ? 'Recruiter HR' : 'Admin User',
      userName: role === 'student' ? 'Rahul' : role === 'recruiter' ? 'Recruiter HR' : 'Admin User',
      isOnboarded: role === 'student' ? false : true,
      ...initialGoalData
    });
  }, []);

  const updateUserRole = useCallback((role: 'student' | 'recruiter' | 'admin') => {
    setState(prev => ({
      ...prev,
      role,
    }));
  }, []);

  return {
    state,
    completeTask,
    uncompleteTask,
    toggleTask,
    markNotificationRead,
    markAllNotificationsRead,
    incrementStreak,
    solveProblem,
    updateSkillMastery,
    addNotification,
    resetDailyTasks,
    completeInterview,
    updateCareerGoal,
    loginUser,
    signupUser,
    logoutUser,
    resetStateToRole,
    updateUserRole,
    toggleDsaProblem,
    completeOnboarding,
  };
}

export type { UserState, Task, Notification, Achievement, UserSkill };
