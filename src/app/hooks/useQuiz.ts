import { questions } from '../data/questions';
import { MBTI_TO_ID } from '../data/constants';

export function calculateMBTI(answers: Record<number, number>) {
  // Helper to sum scores for specific question IDs
  const getScore = (ids: number[]) => {
    return ids.reduce((sum, id) => sum + (answers[id] || 0), 0);
  };

  // E/I: 1, 5, 9
  const eScore = getScore([1, 5, 9]);
  const eDimension = eScore >= 5 ? 'E' : 'I';

  // S/N: 2, 6, 10
  const sScore = getScore([2, 6, 10]);
  const sDimension = sScore >= 5 ? 'S' : 'N';

  // T/F: 3, 7, 11
  const tScore = getScore([3, 7, 11]);
  const tDimension = tScore >= 5 ? 'T' : 'F';

  // J/P: 4, 8, 12
  const jScore = getScore([4, 8, 12]);
  const jDimension = jScore >= 5 ? 'J' : 'P';

  const mbti = `${eDimension}${sDimension}${tDimension}${jDimension}`;
  const resultId = MBTI_TO_ID[mbti];

  return { mbti, resultId };
}

export function useQuiz() {
  // Keeping this for compatibility if needed, but App.tsx will likely manage flow
  return {
    questions,
    calculateMBTI
  };
}
