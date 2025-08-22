// src/controllers/websiteController.js
import { WebsiteModel } from "../models/websiteModel.js";
import { scrapeWebsite } from "../services/scraper.js";
import { GeminiService } from "../services/gemini.js";
import { validateUrl } from "../utils/validators.js";

export const WebsiteController = {
  // Create website
  async createWebsite(req, res) {
    try {
      const { url } = req.body;

      if (!validateUrl(url)) {
        return res.status(400).json({ error: "Invalid URL" });
      }

      // Scrape website
      const scrapedData = await scrapeWebsite(url);

      // Refine description using Gemini
      const refinedContent = await GeminiService.refineText(
        scrapedData.content
      );

      const website = await WebsiteModel.create({
        url,
        title: scrapedData.title,
        description: scrapedData.description,
        content: refinedContent,
      });

      res.status(201).json(website);
    } catch (err) {
      console.error("Error creating website:", err.message);
      res.status(500).json({ error: "Internal Server Error" });
    }
  },

  // Get all websites
  async getAllWebsites(req, res) {
    try {
      const websites = await WebsiteModel.getAll();
      res.json(websites);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Get by ID
  async getWebsiteById(req, res) {
    try {
      const website = await WebsiteModel.getById(req.params.id);
      res.json(website);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Update website
  async updateWebsite(req, res) {
    try {
      const updated = await WebsiteModel.update(req.params.id, req.body);
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Delete website
  async deleteWebsite(req, res) {
    try {
      const result = await WebsiteModel.delete(req.params.id);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
