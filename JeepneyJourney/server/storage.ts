import { type Destination, type InsertDestination, type Artifact, type InsertArtifact } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getDestination(id: string): Promise<Destination | undefined>;
  getAllDestinations(): Promise<Destination[]>;
  createDestination(destination: InsertDestination): Promise<Destination>;
  getArtifact(id: string): Promise<Artifact | undefined>;
  getAllArtifacts(): Promise<Artifact[]>;
  createArtifact(artifact: InsertArtifact): Promise<Artifact>;
  deleteArtifact(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private destinations: Map<string, Destination>;
  private artifacts: Map<string, Artifact>;

  constructor() {
    this.destinations = new Map();
    this.artifacts = new Map();
    this.initializeDestinations();
  }

  private initializeDestinations() {
    const defaultDestinations: InsertDestination[] = [
      {
        name: "Manila",
        description: "National Capital Region",
        travelTime: 45,
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
        coordinates: JSON.stringify({ x: 320, y: 150 }),
        category: "capital"
      },
      {
        name: "Cebu City", 
        description: "Queen City of the South",
        travelTime: 90,
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
        coordinates: JSON.stringify({ x: 420, y: 280 }),
        category: "city"
      },
      {
        name: "Palawan",
        description: "Last Frontier", 
        travelTime: 75,
        imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
        coordinates: JSON.stringify({ x: 210, y: 350 }),
        category: "island"
      },
      {
        name: "Davao",
        description: "City of Eagles",
        travelTime: 110,
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
        coordinates: JSON.stringify({ x: 450, y: 400 }),
        category: "city"
      },
      {
        name: "Bohol",
        description: "Chocolate Hills",
        travelTime: 85,
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
        coordinates: JSON.stringify({ x: 360, y: 260 }),
        category: "island"
      },
      {
        name: "Boracay",
        description: "White Beach Paradise",
        travelTime: 65,
        imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
        coordinates: JSON.stringify({ x: 310, y: 250 }),
        category: "beach"
      }
    ];

    defaultDestinations.forEach(dest => {
      const id = randomUUID();
      const destination: Destination = { ...dest, id };
      this.destinations.set(id, destination);
    });
  }

  async getDestination(id: string): Promise<Destination | undefined> {
    return this.destinations.get(id);
  }

  async getAllDestinations(): Promise<Destination[]> {
    return Array.from(this.destinations.values());
  }

  async createDestination(insertDestination: InsertDestination): Promise<Destination> {
    const id = randomUUID();
    const destination: Destination = { ...insertDestination, id };
    this.destinations.set(id, destination);
    return destination;
  }

  async getArtifact(id: string): Promise<Artifact | undefined> {
    return this.artifacts.get(id);
  }

  async getAllArtifacts(): Promise<Artifact[]> {
    return Array.from(this.artifacts.values());
  }

  async createArtifact(insertArtifact: InsertArtifact): Promise<Artifact> {
    const id = randomUUID();
    const artifact: Artifact = { 
      ...insertArtifact, 
      id,
      category: insertArtifact.category || "artifact"
    };
    this.artifacts.set(id, artifact);
    return artifact;
  }

  async deleteArtifact(id: string): Promise<boolean> {
    return this.artifacts.delete(id);
  }
}

export const storage = new MemStorage();
