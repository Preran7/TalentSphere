import { useState, useEffect, useCallback } from 'react';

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
  name: 'Rahul',
  careerGoal: 'Full Stack Developer',
  streak: 7,
  xp: 2450,
  level: 12,
  careerReadiness: 82,
  skillsMastered: 18,
  totalSkills: 24,
  problemsSolved: 89,
  problemsByDifficulty: { easy: 45, medium: 32, hard: 12 },
  weeklyProgress: {
    coding: { current: 45, target: 50 },
    learning: { current: 12, target: 15 },
    projects: { current: 2, target: 3 },
    interviews: { current: 1, target: 2 },
  },
  tasks: [
    { id: '1', title: 'Complete React Hooks lesson', type: 'learning', time: '30 min', completed: true },
    { id: '2', title: 'Solve 2 DSA problems', type: 'coding', time: '45 min', completed: true },
    { id: '3', title: 'Update resume skills section', type: 'resume', time: '15 min', completed: false },
    { id: '4', title: 'Practice mock interview', type: 'interview', time: '30 min', completed: false },
    { id: '5', title: 'Work on E-commerce project', type: 'project', time: '60 min', completed: false },
    { id: '6', title: 'Watch System Design video', type: 'video', time: '20 min', completed: false },
  ],
  notifications: [
    { id: '1', type: 'learning', title: 'New React course available', desc: 'Advanced Hooks patterns unlocked', time: '5 min ago', read: false },
    { id: '2', type: 'coding', title: 'Daily coding goal completed!', desc: 'You solved 5 problems today', time: '1 hour ago', read: false },
    { id: '3', type: 'job', title: 'New job match: React Developer at Flipkart', desc: '92% match with your skills', time: '2 hours ago', read: false },
    { id: '4', type: 'interview', title: 'Mock interview scheduled', desc: 'Google Technical Interview in 2 days', time: '3 hours ago', read: true },
    { id: '5', type: 'achievement', title: 'Badge earned: Code Master', desc: 'Solved 100 coding problems', time: '1 day ago', read: true },
    { id: '6', type: 'streak', title: '7 day streak achieved!', desc: 'Keep the momentum going', time: '1 day ago', read: true },
  ],
  achievements: [
    { id: '1', icon: 'Trophy', title: 'Problem Solver', desc: 'Solved 50 problems', xp: 500, earned: true, earnedAt: '2024-01-15' },
    { id: '2', icon: 'Flame', title: 'On Fire!', desc: '7 day streak', xp: 200, earned: true, earnedAt: '2024-01-20' },
    { id: '3', icon: 'Star', title: 'First Project', desc: 'Completed 1st project', xp: 300, earned: true, earnedAt: '2024-01-10' },
    { id: '4', icon: 'Award', title: 'Quiz Champion', desc: 'Score 100% in 5 quizzes', xp: 350, earned: false },
    { id: '5', icon: 'Code2', title: 'Code Ninja', desc: 'Solve 100 coding problems', xp: 1000, earned: false },
  ],
  skills: [
    { id: 'python', name: 'Python', category: 'Programming', mastery: 85, demand: 'very_high' },
    { id: 'javascript', name: 'JavaScript', category: 'Programming', mastery: 78, demand: 'very_high' },
    { id: 'react', name: 'React', category: 'Frontend', mastery: 72, demand: 'high' },
    { id: 'nodejs', name: 'Node.js', category: 'Backend', mastery: 65, demand: 'high' },
    { id: 'sql', name: 'SQL', category: 'Database', mastery: 80, demand: 'very_high' },
    { id: 'git', name: 'Git', category: 'Tools', mastery: 70, demand: 'high' },
    { id: 'docker', name: 'Docker', category: 'DevOps', mastery: 45, demand: 'high' },
    { id: 'aws', name: 'AWS', category: 'Cloud', mastery: 30, demand: 'very_high' },
    { id: 'tensorflow', name: 'TensorFlow', category: 'ML', mastery: 55, demand: 'high' },
    { id: 'typescript', name: 'TypeScript', category: 'Programming', mastery: 60, demand: 'very_high' },
    { id: 'mongodb', name: 'MongoDB', category: 'Database', mastery: 50, demand: 'medium' },
    { id: 'linux', name: 'Linux', category: 'OS', mastery: 40, demand: 'high' },
    { id: 'kubernetes', name: 'Kubernetes', category: 'DevOps', mastery: 25, demand: 'very_high' },
    { id: 'java', name: 'Java', category: 'Programming', mastery: 68, demand: 'very_high' },
    { id: 'nextjs', name: 'Next.js', category: 'Frontend', mastery: 55, demand: 'high' },
  ],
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
  };
}

export type { UserState, Task, Notification, Achievement, UserSkill };
