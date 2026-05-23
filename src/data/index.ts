import type { Course, KnowledgePoint, TestPaper } from '../types';
import { course0 } from './course0';
import { course1 } from './course1';
import { course2 } from './course2';
import { course3 } from './course3';
import { course4 } from './course4';
import { knowledgePoints } from './knowledge';
import { testPapers } from './tests';

export const courses: Course[] = [course0, course1, course2, course3, course4];

export function getCourse(id: number): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function getKnowledgePoints(): KnowledgePoint[] {
  return knowledgePoints;
}

export function getTestPapers(): TestPaper[] {
  return testPapers;
}

export function getTestPaper(id: string): TestPaper | undefined {
  return testPapers.find((t) => t.id === id);
}

/** 获取某课解锁的知识点列表 */
export function getUnlockableKnowledge(courseId: number): KnowledgePoint[] {
  return knowledgePoints.filter((k) => k.unlockCourseId === courseId);
}
