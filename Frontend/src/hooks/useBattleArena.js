import { useState, useCallback } from 'react';
import { fetchBattleEvaluation } from '../services/battleService';

export const useBattleArena = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const handleInputChange = useCallback((e) => {
    setInput(e.target.value);
  }, []);

  const submitQuery = useCallback(async (queryText) => {
    const query = (queryText || input).trim();
    if (!query || loading) return;

    setHasStarted(true);
    setMessages(prev => [...prev, { type: 'user', text: query }]);
    setInput('');
    setLoading(true);

    try {
      const result = await fetchBattleEvaluation(query);
      setMessages(prev => [...prev, { type: 'result', data: result }]);
    } catch (error) {
      console.error("Failed to fetch battle evaluation", error);
      // Optional: Add error message to state
    } finally {
      setLoading(false);
    }
  }, [input, loading]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitQuery();
    }
  }, [submitQuery]);

  return {
    messages,
    input,
    loading,
    hasStarted,
    handleInputChange,
    handleKeyDown,
    submitQuery,
  };
};
