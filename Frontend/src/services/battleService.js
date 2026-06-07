import { MOCK_RESPONSE } from '../domain/constants';

/**
 * Simulates fetching a battle evaluation from the AI backend.
 * 
 * @param {string} prompt - The user's query or prompt.
 * @returns {Promise<Object>} - The simulated API response containing the two solutions and the judge's recommendation.
 */
export const fetchBattleEvaluation = async (prompt) => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      resolve(MOCK_RESPONSE);
    }, 1800);
  });
};
