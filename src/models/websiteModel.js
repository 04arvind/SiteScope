import { supabase } from '../services/supabase.js';

export const WebsiteModel = {
  // Create a new website entry
  async create(website) {
    try {
      // Set defaults for missing fields
      const websiteData = {
        url: website.url,
        title: website.title || "Untitled",
        content: website.content || "",
      };

      // Use upsert to avoid duplicate URL errors
      const { data, error } = await supabase
        .from('websites')
        .upsert([websiteData], { onConflict: 'url' }) // insert or update if URL exists
        .select();

      if (error) throw error;

      return { success: true, data: data[0] };
    } catch (err) {
      console.error("Error creating website:", err.message);
      return { success: false, error: err.message };
    }
  },

  // Fetch all websites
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
