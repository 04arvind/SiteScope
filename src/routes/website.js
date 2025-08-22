import express from "express";
import { WebsiteController } from "../controllers/websiteController.js";

const router = express.Router();

//  Create & analyze website
router.post("/", WebsiteController.createWebsite);

//  Get all websites
router.get("/", WebsiteController.getAllWebsites);

//  Get website by ID
router.get("/:id", WebsiteController.getWebsiteById);

//  Update website
router.put("/:id", WebsiteController.updateWebsite);

//  Delete website
router.delete("/:id", WebsiteController.deleteWebsite);

export default router;
