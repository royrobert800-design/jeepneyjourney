import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertArtifactSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all destinations
  app.get("/api/destinations", async (req, res) => {
    try {
      const destinations = await storage.getAllDestinations();
      res.json(destinations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch destinations" });
    }
  });

  // Get destination by ID
  app.get("/api/destinations/:id", async (req, res) => {
    try {
      const destination = await storage.getDestination(req.params.id);
      if (!destination) {
        return res.status(404).json({ message: "Destination not found" });
      }
      res.json(destination);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch destination" });
    }
  });

  // Get all artifacts
  app.get("/api/artifacts", async (req, res) => {
    try {
      const artifacts = await storage.getAllArtifacts();
      res.json(artifacts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch artifacts" });
    }
  });

  // Get artifact by ID
  app.get("/api/artifacts/:id", async (req, res) => {
    try {
      const artifact = await storage.getArtifact(req.params.id);
      if (!artifact) {
        return res.status(404).json({ message: "Artifact not found" });
      }
      res.json(artifact);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch artifact" });
    }
  });

  // Create new artifact
  app.post("/api/artifacts", async (req, res) => {
    try {
      const validatedData = insertArtifactSchema.parse(req.body);
      const artifact = await storage.createArtifact(validatedData);
      res.status(201).json(artifact);
    } catch (error) {
      res.status(400).json({ message: "Invalid artifact data", error });
    }
  });

  // Delete artifact
  app.delete("/api/artifacts/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteArtifact(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Artifact not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete artifact" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
