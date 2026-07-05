import { useState, useEffect, useCallback } from 'react';
import { allRoles } from '../data/allRoles';
import { supabase } from '../lib/supabase';

const getUsersDatabase = (): any[] => {
  try {
    const db = localStorage.getItem('talentsphere_users_database');
    return db ? JSON.parse(db) : [];
  } catch (e) {
    return [];
  }
};

const saveUsersDatabase = (users: any[]) => {
  try {
    localStorage.setItem('talentsphere_users_database', JSON.stringify(users));
  } catch (e) {}
};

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

interface CodingProfile {
  profileUrl: string;
  username: string;
  stats: Record<string, any>;
  lastUpdated?: string;
  error?: string | null;
}

interface UserState {
  uid: string;
  name: string;
  email: string;
  photo: string;
  college: string;
  branch: string;
  graduationYear: string;
  leaderboardScore: number;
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
  codingProfiles: {
    leetcode: CodingProfile;
    geeksforgeeks: CodingProfile;
    interviewbit: CodingProfile;
    hackerrank: CodingProfile;
    codeforces: CodingProfile;
    codechef: CodingProfile;
    github: CodingProfile;
  };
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
  uid: '',
  name: '',
  email: '',
  photo: '',
  college: '',
  branch: '',
  graduationYear: '',
  leaderboardScore: 0,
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
  codingProfiles: {
    leetcode: { profileUrl: '', username: '', stats: {} },
    geeksforgeeks: { profileUrl: '', username: '', stats: {} },
    interviewbit: { profileUrl: '', username: '', stats: {} },
    hackerrank: { profileUrl: '', username: '', stats: {} },
    codeforces: { profileUrl: '', username: '', stats: {} },
    codechef: { profileUrl: '', username: '', stats: {} },
    github: { profileUrl: '', username: '', stats: {} },
  },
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

  useEffect(() => {
    const checkSession = () => {
      const storedLocal = localStorage.getItem('ts_remember_session');
      const storedSession = sessionStorage.getItem('ts_remember_session');
      const sessionStr = storedLocal || storedSession;
      
      if (sessionStr) {
        try {
          const { email, role } = JSON.parse(sessionStr);
          const db = getUsersDatabase();
          const user = db.find(u => u.email.toLowerCase() === email.toLowerCase());
          if (user) {
            setState(prev => {
              if (prev.isAuthenticated && prev.userEmail === email) return prev;
              const initialGoalData = getInitialStateForGoal(role === 'student' ? 'AI Engineer' : '');
              return {
                ...prev,
                uid: user.uid,
                name: user.name,
                email: user.email,
                photo: user.photo || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user.name}`,
                college: user.college || '',
                branch: user.branch || '',
                graduationYear: user.graduationYear || '',
                isAuthenticated: true,
                role,
                userEmail: email,
                userName: user.name,
                firstName: user.name.split(' ')[0] || '',
                lastName: user.name.split(' ').slice(1).join(' ') || '',
                isOnboarded: role === 'student' ? (user.college ? true : false) : true,
                ...initialGoalData
              };
            });
          }
        } catch (e) {}
      }
    };
    checkSession();
  }, []);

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

  const loginUser = useCallback((email: string, role: 'student' | 'recruiter' | 'admin', password?: string, rememberMe: boolean = true) => {
    const db = getUsersDatabase();
    let user = db.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!user) {
      const uid = 'usr_demo_' + role + '_' + Math.random().toString(36).substring(2, 6);
      user = {
        uid,
        name: role === 'student' ? 'Rahul Kumar' : role === 'recruiter' ? 'Recruiter HR' : 'Admin User',
        email,
        photo: `https://api.dicebear.com/7.x/adventurer/svg?seed=${role}`,
        college: role === 'student' ? 'IIT Bangalore' : '',
        branch: role === 'student' ? 'Computer Science' : '',
        graduationYear: role === 'student' ? '2027' : '',
        role,
        password: 'password123'
      };
      db.push(user);
      saveUsersDatabase(db);
    } else {
      if (password && user.password !== password) {
        throw new Error('Invalid password');
      }
    }

    const initialGoalData = getInitialStateForGoal(role === 'student' ? 'AI Engineer' : '');

    setState(prev => ({
      ...prev,
      uid: user.uid,
      name: user.name,
      email: user.email,
      photo: user.photo || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user.name}`,
      college: user.college || '',
      branch: user.branch || '',
      graduationYear: user.graduationYear || '',
      isAuthenticated: true,
      role,
      userEmail: email,
      userName: user.name,
      firstName: user.name.split(' ')[0] || '',
      lastName: user.name.split(' ').slice(1).join(' ') || '',
      isOnboarded: role === 'student' ? (user.college ? true : false) : true,
      ...initialGoalData
    }));

    if (rememberMe) {
      localStorage.setItem('ts_remember_session', JSON.stringify({ email, role }));
    } else {
      sessionStorage.setItem('ts_remember_session', JSON.stringify({ email, role }));
    }
  }, []);

  const signupUser = useCallback((email: string, firstName: string, lastName: string, authMethod: string, role: 'student' | 'recruiter' | 'admin', password?: string) => {
    const uid = 'usr_' + Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
    const fullName = `${firstName} ${lastName}`.trim();
    const newUser = {
      uid,
      name: fullName,
      email,
      photo: `https://api.dicebear.com/7.x/adventurer/svg?seed=${firstName}`,
      college: '',
      branch: '',
      graduationYear: '',
      role,
      password: password || 'password123',
      createdAt: new Date().toISOString()
    };
    
    const db = getUsersDatabase();
    if (db.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('Email already registered');
    }
    db.push(newUser);
    saveUsersDatabase(db);

    const initialGoalData = getInitialStateForGoal('AI Engineer');

    setState(prev => ({
      ...prev,
      uid,
      name: fullName,
      email,
      photo: newUser.photo,
      college: '',
      branch: '',
      graduationYear: '',
      isAuthenticated: true,
      role,
      userEmail: email,
      userName: fullName,
      firstName,
      lastName,
      authMethod,
      isOnboarded: role === 'student' ? false : true,
      ...initialGoalData
    }));

    return newUser;
  }, []);

  const logoutUser = useCallback(() => {
    localStorage.removeItem('ts_remember_session');
    sessionStorage.removeItem('ts_remember_session');
    setState(prev => ({
      ...defaultState,
      isAuthenticated: false,
      userEmail: '',
    }));
  }, []);

  const updateUserProfile = useCallback((details: { name?: string, college?: string, branch?: string, graduationYear?: string, photo?: string }) => {
    setState(prev => {
      const updated = {
        ...prev,
        ...details,
        name: details.name || prev.name,
        userName: details.name || prev.userName,
        isOnboarded: true
      };

      const db = getUsersDatabase();
      const userIdx = db.findIndex(u => u.email.toLowerCase() === prev.userEmail.toLowerCase());
      if (userIdx !== -1) {
        db[userIdx] = {
          ...db[userIdx],
          ...details,
          name: details.name || db[userIdx].name
        };
        saveUsersDatabase(db);
      }

      try {
        if (prev.isAuthenticated && prev.userEmail) {
          supabase.from('profiles')
            .update({
              first_name: (details.name || prev.name).split(' ')[0] || '',
              last_name: (details.name || prev.name).split(' ').slice(1).join(' ') || '',
              education_level: details.college || prev.college,
            })
            .eq('email', prev.userEmail)
            .then(({ error }) => {
              if (error) console.warn("Supabase profiles update failed:", error);
            });
        }
      } catch (e) {}

      return updated;
    });
  }, []);

  const resetStateToRole = useCallback((role: 'student' | 'recruiter' | 'admin') => {
    localStorage.removeItem('talentsphere_interview_results');
    localStorage.removeItem('talentsphere_applications');
    localStorage.removeItem('ts_remember_session');
    sessionStorage.removeItem('ts_remember_session');
    const initialGoalData = getInitialStateForGoal('AI Engineer');
    const uid = 'usr_demo_' + role + '_' + Math.random().toString(36).substring(2, 6);
    setState({
      ...defaultState,
      uid,
      isAuthenticated: true,
      role,
      name: role === 'student' ? 'Rahul Kumar' : role === 'recruiter' ? 'Recruiter HR' : 'Admin User',
      userName: role === 'student' ? 'Rahul Kumar' : role === 'recruiter' ? 'Recruiter HR' : 'Admin User',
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

  const updateCodingProfile = useCallback((platform: string, profileUrl: string, username: string, stats: any, error: string | null = null) => {
    setState(prev => {
      const updatedProfiles = {
        ...prev.codingProfiles,
        [platform]: {
          profileUrl,
          username,
          stats,
          lastUpdated: new Date().toISOString(),
          error
        }
      };

      // Scoring formulas:
      const getPointsForPlatform = (plat: string, s: any) => {
        if (!s) return 0;
        switch (plat) {
          case 'leetcode':
            return Math.round((s.solved || 0) * 10 + Math.pow(Math.max(0, (s.contestRating || 0) - 1300), 2) / 10 + (s.contests || 0) * 50);
          case 'codeforces':
            return Math.round((s.solved || 0) * 2 + Math.pow(Math.max(0, (s.rating || 0) - 800), 2) / 10 + (s.contests || 0) * 50);
          case 'codechef':
            return Math.round((s.solved || 0) * 2 + Math.pow(Math.max(0, (s.rating || 0) - 1200), 2) / 10 + (s.contests || 0) * 50);
          case 'hackerrank':
            return Math.round(s.score || 0);
          case 'geeksforgeeks':
            return Math.round((s.originalScore || 0) * 10 + (s.problemsSolved || 0) * 5);
          case 'interviewbit':
            return Math.round((s.score || 0) / 5);
          case 'github':
            return Math.round((s.publicRepos || 0) * 15 + (s.contributions || 0) * 5);
          default:
            return 0;
        }
      };

      const getSolvedForPlatform = (plat: string, s: any) => {
        if (!s) return 0;
        if (plat === 'github') return 0;
        if (plat === 'leetcode') return s.solved || 0;
        if (plat === 'interviewbit') return s.problemsSolved || 0;
        if (plat === 'geeksforgeeks') return s.problemsSolved || 0;
        if (plat === 'hackerrank') return s.problemsSolved || 0;
        return s.solved || 0;
      };

      let overallScore = 0;
      let totalSolved = 0;
      const allPlats = ['leetcode', 'geeksforgeeks', 'interviewbit', 'hackerrank', 'codeforces', 'codechef', 'github'];
      allPlats.forEach(p => {
        const pStats = updatedProfiles[p]?.stats;
        overallScore += getPointsForPlatform(p, pStats);
        totalSolved += getSolvedForPlatform(p, pStats);
      });

      // Synchronize in user db
      const db = getUsersDatabase();
      const userIdx = db.findIndex(u => u.email.toLowerCase() === prev.userEmail.toLowerCase());
      if (userIdx !== -1) {
        db[userIdx] = {
          ...db[userIdx],
          codingProfiles: updatedProfiles,
          leaderboardScore: overallScore,
          problemsSolved: totalSolved,
          lastUpdated: new Date().toISOString()
        };
        saveUsersDatabase(db);
      }

      try {
        if (prev.isAuthenticated && prev.userEmail) {
          // Sync profiles table
          supabase.from('profiles')
            .update({
              xp: overallScore,
              current_level: Math.floor(overallScore / 200) + 1
            })
            .eq('email', prev.userEmail)
            .then(({ error: dbErr }) => {
              if (dbErr) console.warn("Supabase update failed:", dbErr);
            });

          // Upsert coding_profiles table
          if (prev.uid) {
            const platScore = getPointsForPlatform(platform, stats);
            const solved = getSolvedForPlatform(platform, stats);
            const rating = stats.rating || stats.contestRating || stats.score || 0;
            const contests = stats.contests || 0;

            supabase.from('coding_profiles')
              .upsert({
                user_id: prev.uid,
                platform: platform,
                username: username,
                solved_problems: solved,
                rating: rating,
                contests_count: contests,
                platform_score: platScore,
                synced_at: new Date().toISOString()
              }, { onConflict: 'user_id,platform' })
              .then(({ error: cpErr }) => {
                if (cpErr) console.warn("Supabase coding_profiles upsert failed:", cpErr);
              });
          }
        }
      } catch (e) {
        console.warn("Supabase connection offline:", e);
      }

      return {
        ...prev,
        codingProfiles: updatedProfiles,
        leaderboardScore: overallScore,
        problemsSolved: totalSolved,
        xp: Math.max(prev.xp, overallScore),
        level: Math.max(prev.level, Math.floor(overallScore / 200) + 1)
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
    updateCareerGoal,
    loginUser,
    signupUser,
    logoutUser,
    resetStateToRole,
    updateUserRole,
    toggleDsaProblem,
    completeOnboarding,
    updateCodingProfile,
    updateUserProfile,
  };
}

export type { UserState, Task, Notification, Achievement, UserSkill };
