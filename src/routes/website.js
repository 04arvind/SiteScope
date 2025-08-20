import { supabase } from "../services/supabase";

export const createWebsite = async (req, res) => {
    try {
        const website = await WebsiteModel.create(req.body);
        res.status(201).json(website);
    }
    catch(error){
        console.log(error);
        res.status(500).json({error:error.message});
    }
};

export const getAllWebsites = async (req, res) => {
  try {
    const websites = await WebsiteModel.getAll();
    res.status(200).json(websites);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};