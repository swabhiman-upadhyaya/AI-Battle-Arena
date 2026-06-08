import { MOCK_RESPONSE } from '../domain/constants';

/**
 * Fetches a battle evaluation from the AI backend.
 * 
 * @param {string} prompt - The user's query or prompt.
 * @returns {Promise<Object>} - The API response containing the two solutions and the judge's recommendation.
 */
export const fetchBattleEvaluation = async (prompt) => {
  try {
    const response = await fetch("http://localhost:3000/invoke", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ input: prompt })
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const result = await response.json();
    return result.data; // Assuming the backend returns { message, success, data } based on app.ts
  } catch (error) {
    console.error("Error fetching battle evaluation:", error);
    throw error;
  }
};