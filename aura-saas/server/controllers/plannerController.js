const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

exports.upsertDailyLog = async (req, res) => {
  try {
    const { userId, date, morning_gratitude, morning_intention, daily_3, time_blocks, evening_reflection, brain_dump } = req.body;

    const { data, error } = await supabase
      .from('planner_daily_logs')
      .upsert({
        user_id: userId,
        date: date,
        morning_gratitude,
        morning_intention,
        daily_3,
        time_blocks,
        evening_reflection,
        brain_dump,
        updated_at: new Date()
      }, { onConflict: 'user_id, date' })
      .select();

    if (error) throw error;
    res.status(200).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getDailyLog = async (req, res) => {
  try {
    const { userId, date } = req.query;
    const { data, error } = await supabase
      .from('planner_daily_logs')
      .select('*')
      .eq('user_id', userId)
      .eq('date', date)
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 is "no rows found"
    res.status(200).json(data || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
