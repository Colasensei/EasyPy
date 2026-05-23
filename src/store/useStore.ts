import { create } from 'zustand';
import type { AppProgress, CourseProgress, SectionProgress } from '../types';

const STORAGE_KEY = 'easypy_progress';

function loadProgress(): AppProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p.completedTests && Array.isArray(p.completedTests) && p.completedTests.length > 0 && typeof p.completedTests[0] === 'string') {
        p.completedTests = p.completedTests.map((id: string) => ({ testId: id, score: 100 }));
      }
      if (p.freeRunUnlocked === undefined) p.freeRunUnlocked = false;
      if (p.devPanelUnlocked === undefined) p.devPanelUnlocked = false;
      return p;
    }
  } catch { /* ignore */ }
  return { courses: [], unlockedKnowledge: [], testUnlocked: false, completedTests: [], freeRunUnlocked: false, devPanelUnlocked: false };
}

function saveProgress(progress: AppProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

interface AppStore {
  progress: AppProgress;

  /** 标记某一节的某个步骤完成 */
  completeSectionStep: (courseId: number, sectionId: string, step: 'knowledge' | 'choice' | 'task') => void;
  /** 标记某课OJ完成 */
  completeOJ: (courseId: number) => void;
  /** 检查某节某个步骤是否完成 */
  isStepCompleted: (courseId: number, sectionId: string, step: 'knowledge' | 'choice' | 'task') => boolean;
  /** 检查某课OJ是否完成 */
  isOJCompleted: (courseId: number) => boolean;
  /** 获取某课的完成节数 */
  getCompletedSections: (courseId: number) => number;
  /** 获取某课总节数 */
  getTotalSections: (courseId: number) => number;
  /** 课程是否全部完成 */
  isCourseFullyCompleted: (courseId: number) => boolean;
  /** 所有课程是否全部完成 */
  areAllCoursesCompleted: () => boolean;
  /** 解锁知识点 */
  unlockKnowledge: (knowledgeId: string) => void;
  /** 知识点是否解锁 */
  isKnowledgeUnlocked: (knowledgeId: string) => boolean;
  /** 解锁模拟测试 */
  unlockTest: () => void;
  /** 完成测试 */
  completeTest: (testId: string, score: number) => void;
  /** 自由运行是否解锁 */
  isFreeRunUnlocked: () => boolean;
  /** 解锁或锁定开发者面板 */
  setDevPanelUnlocked: (v: boolean) => void;
  /** 开发者面板是否解锁 */
  isDevPanelUnlocked: () => boolean;
  /** 重置全部进度 */
  resetProgress: () => void;
}

export const useStore = create<AppStore>((set, get) => ({
  progress: loadProgress(),

  completeSectionStep: (courseId, sectionId, step) => {
    set((state) => {
      const progress = { ...state.progress };
      let courseProg = progress.courses.find((c) => c.courseId === courseId);
      if (!courseProg) {
        courseProg = { courseId, sections: [], ojCompleted: false };
        progress.courses = [...progress.courses, courseProg];
      }
      let secProg = courseProg.sections.find((s) => s.sectionId === sectionId);
      if (!secProg) {
        secProg = { sectionId, knowledgeCompleted: false, choiceCompleted: false, taskCompleted: false };
        courseProg.sections = [...courseProg.sections, secProg];
      }
      if (step === 'knowledge') secProg = { ...secProg, knowledgeCompleted: true };
      if (step === 'choice') secProg = { ...secProg, choiceCompleted: true };
      if (step === 'task') secProg = { ...secProg, taskCompleted: true };
      courseProg.sections = courseProg.sections.map((s) =>
        s.sectionId === sectionId ? secProg : s
      );
      progress.courses = progress.courses.map((c) =>
        c.courseId === courseId ? courseProg! : c
      );
      saveProgress(progress);
      return { progress };
    });
  },

  completeOJ: (courseId) => {
    set((state) => {
      const progress = { ...state.progress };
      let courseProg = progress.courses.find((c) => c.courseId === courseId);
      if (!courseProg) {
        courseProg = { courseId, sections: [], ojCompleted: true };
        progress.courses = [...progress.courses, courseProg];
      } else {
        courseProg = { ...courseProg, ojCompleted: true };
        progress.courses = progress.courses.map((c) =>
          c.courseId === courseId ? courseProg : c
        );
      }
      saveProgress(progress);
      return { progress };
    });
  },

  isStepCompleted: (courseId, sectionId, step) => {
    const state = get();
    const cp = state.progress.courses.find((c) => c.courseId === courseId);
    if (!cp) return false;
    const sp = cp.sections.find((s) => s.sectionId === sectionId);
    if (!sp) return false;
    if (step === 'knowledge') return sp.knowledgeCompleted;
    if (step === 'choice') return sp.choiceCompleted;
    if (step === 'task') return sp.taskCompleted;
    return false;
  },

  isOJCompleted: (courseId) => {
    const state = get();
    const cp = state.progress.courses.find((c) => c.courseId === courseId);
    return cp?.ojCompleted ?? false;
  },

  getCompletedSections: (courseId) => {
    const state = get();
    const cp = state.progress.courses.find((c) => c.courseId === courseId);
    if (!cp) return 0;
    return cp.sections.filter(
      (s) => s.knowledgeCompleted && s.choiceCompleted && s.taskCompleted
    ).length;
  },

  getTotalSections: (courseId) => {
    // Will be set from course data
    return 3; // default, overridden in UI
  },

  isCourseFullyCompleted: (courseId) => {
    const state = get();
    const cp = state.progress.courses.find((c) => c.courseId === courseId);
    if (!cp) return false;
    return cp.sections.every(
      (s) => s.knowledgeCompleted && s.choiceCompleted && s.taskCompleted
    ) && cp.ojCompleted;
  },

  areAllCoursesCompleted: () => {
    const state = get();
    // Check all 5 courses (0-4)
    for (let i = 0; i < 5; i++) {
      if (!state.isCourseFullyCompleted(i)) return false;
    }
    return true;
  },

  unlockKnowledge: (knowledgeId) => {
    set((state) => {
      const progress = { ...state.progress };
      if (!progress.unlockedKnowledge.includes(knowledgeId)) {
        progress.unlockedKnowledge = [...progress.unlockedKnowledge, knowledgeId];
      }
      saveProgress(progress);
      return { progress };
    });
  },

  isKnowledgeUnlocked: (knowledgeId) => {
    return get().progress.unlockedKnowledge.includes(knowledgeId);
  },

  unlockTest: () => {
    set((state) => {
      const progress = { ...state.progress, testUnlocked: true };
      saveProgress(progress);
      return { progress };
    });
  },

  completeTest: (testId, score) => {
    set((state) => {
      const progress = { ...state.progress };
      if (!progress.completedTests.find((t) => t.testId === testId)) {
        progress.completedTests = [...progress.completedTests, { testId, score }];
      }
      const allPassed = ['test-1', 'test-2', 'test-3'].every((id) => {
        const t = progress.completedTests.find((x) => x.testId === id);
        return t && t.score >= 60;
      });
      if (allPassed) progress.freeRunUnlocked = true;
      saveProgress(progress);
      return { progress };
    });
  },

  isFreeRunUnlocked: () => {
    return get().progress.freeRunUnlocked;
  },

  setDevPanelUnlocked: (v) => {
    set((state) => {
      const progress = { ...state.progress, devPanelUnlocked: v };
      saveProgress(progress);
      return { progress };
    });
  },

  isDevPanelUnlocked: () => {
    return get().progress.devPanelUnlocked;
  },

  resetProgress: () => {
    const empty: AppProgress = { courses: [], unlockedKnowledge: [], testUnlocked: false, completedTests: [], freeRunUnlocked: false, devPanelUnlocked: false };
    saveProgress(empty);
    set({ progress: empty });
  },
}));
