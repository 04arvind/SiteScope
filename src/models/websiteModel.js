import { supabase } from '../services/supabase.js';

export const WebsiteModel = {
  async create(website) {
    try {
      const { data, error } = await supabase
        .from('websites')
        .insert([website])
        .select();

      if (error) throw error;

      return { success: true, data: data[0] };
    } catch (err) {
      console.error("Error creating website:", err.message);
      return { success: false, error: err.message };
    }
  },

  async getAll() {
    try {
      const { data, error } = await supabase
        .from('websites')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return { success: true, data };
    } catch (err) {
      console.error("Error fetching websites:", err.message);
      return { success: false, error: err.message };
    }
  },
};
