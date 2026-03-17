import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';

const API_BASE = 'http://localhost:5000/api/planner';

export function useDashboardData(date) {
  const { user } = useAuth();
  const [data, setData] = useState({
    morning_gratitude: '',
    morning_intention: '',
    daily_3: [{ task: '', done: false }, { task: '', done: false }, { task: '', done: false }],
    time_blocks: [],
    evening_reflection: '',
    brain_dump: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch data
  useEffect(() => {
    if (!user) return;
    
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/log?userId=${user.id}&date=${date}`);
        const result = await res.json();
        if (result) {
          setData({
            ...result,
            daily_3: result.daily_3?.length ? result.daily_3 : [{ task: '', done: false }, { task: '', done: false }, { task: '', done: false }]
          });
        }
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, date]);

  // Debounced Save
  useEffect(() => {
    if (loading || !user) return;

    const timeoutId = setTimeout(async () => {
      setSaving(true);
      try {
        await fetch(`${API_BASE}/upsert`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, userId: user.id, date })
        });
      } catch (err) {
        console.error('Error saving data:', err);
      } finally {
        setSaving(false);
      }
    }, 1000); // 1s debounce

    return () => clearTimeout(timeoutId);
  }, [data, user, date, loading]);

  const updateData = useCallback((updates) => {
    setData(prev => ({ ...prev, ...updates }));
  }, []);

  return { data, updateData, loading, saving };
}
