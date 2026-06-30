import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Gemini Chat proxy for AI Compliance Assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        res.status(400).json({ error: "Invalid messages format. Expected array of message objects." });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      
      // If there is no API Key, run in demo mode with highly customized mock compliance replies
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        console.warn("GEMINI_API_KEY is not configured or placeholder. Running in Demo Mode.");
        
        // Extract latest user question to formulate a highly realistic compliance response
        const userMessage = messages[messages.length - 1]?.content || "";
        let mockReply = "";
        
        const textLower = userMessage.toLowerCase();
        if (textLower.includes("haccp") || textLower.includes("hazard")) {
          mockReply = "**[DEMO MODE - AHDO AI Compliance Assistant]**\n\nTo establish an effective HACCP (Hazard Analysis Critical Control Point) system for your food premises, AHDO recommends following these 7 principles:\n\n1. **Conduct a Hazard Analysis**: Identify biological, chemical, or physical hazards.\n2. **Identify Critical Control Points (CCPs)**: Determine steps where control is essential to prevent hazards.\n3. **Establish Critical Limits**: Set maximum or minimum values for CCPs (e.g., cooking temperature > 75°C).\n4. **Establish Monitoring Procedures**: Design scheduled measurements to observe CCPs.\n5. **Establish Corrective Actions**: Define actions to take when critical limits are breached.\n6. **Establish Verification Procedures**: Audit and verify that the HACCP plan is working effectively.\n7. **Establish Record-Keeping Procedures**: Document all logs, hazards, and corrective steps.\n\n*AHDO's Food Safety and Hygiene (FS&H) sector offers complete on-site gap analysis, audits, and custom HACCP formulation. In production mode, this AI assistant provides deeper, context-aware regulatory advice.*";
        } else if (textLower.includes("iso 22000") || textLower.includes("iso")) {
          mockReply = "**[DEMO MODE - AHDO AI Compliance Assistant]**\n\nISO 22000:2018 is the international standard for Food Safety Management Systems (FSMS). It integrates principles of HACCP with interactive communication, system management, and prerequisite programs (PRPs).\n\nAHDO's CSS, MSS, and certification solutions assist you through three core phases:\n- **Establishment Phase**: PRPs development & staff awareness.\n- **Implementation Phase**: On-the-spot inspections & coaching.\n- **Verification Phase**: Internal audits and certification preparation.\n\n*Would you like us to schedule an official AHDO ISO 22000 pre-audit for your facility? Contact our Cairo main office at info@ahdo.co.*";
        } else if (textLower.includes("pest") || textLower.includes("ipm")) {
          mockReply = "**[DEMO MODE - AHDO AI Compliance Assistant]**\n\nIntegrated Pest Management (IPM) focuses on safe, sustainable pest prevention rather than pure chemical eradication.\n\nAHDO's IPM methodology consists of:\n- **Monitoring & Record-Keeping**: Keeping logs of pest activities and environmental conditions.\n- **Action Levels**: Setting thresholds where pest activity necessitates intervention.\n- **Prevention**: Structural exclusion, sealing access points, and meticulous sanitation (using CSS products).\n- **Tactics Criteria**: Using non-toxic/least-toxic pesticides first to protect human health and food safety.\n\n*Let us know if you require an official IPM assessment. Our certified teams use HACCP-aligned protocols to secure premium hotel and manufacturing facilities.*";
        } else {
          mockReply = `**[DEMO MODE - AHDO AI Compliance Assistant]**\n\nThank you for asking about AHDO compliance and international safety standards. \n\nAs the Advanced Health Development Organization, we provide sustainable solutions in Public Health, Food & Water Safety, Environmental Management, and ISO Certification.\n\nTo better serve you, could you specify if your inquiry relates to:\n- **HACCP & Food Hygiene** (FS&H / ISO 22000)\n- **Integrated Pest Management** (IPM Procedures)\n- **Environmental & Climate Change Compliance** (Carbon Footprint, ISO 14001, GRI Standards)\n- **Corporate Training & Academy** (ADA Programs)\n- **Third-Party Lab Testing & Inspection** (Tankoil ISO 17025 accredited labs)\n\n*Demo note: Set a valid GEMINI_API_KEY in the Secrets panel to activate live generative compliance intelligence.*`;
        }

        res.json({ text: mockReply, demoMode: true });
        return;
      }

      // Initialize GoogleGenAI client lazily to prevent crashing if key is bad
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      // Format messages into system instructions + conversation
      const systemInstruction = `You are the AHDO AI Compliance Assistant, an expert AI advisor for the Advanced Health Development Organization (AHDO).
AHDO is a premier international certification, public health, food safety, and consulting corporation presented in 6 countries around the Middle East and Africa (with Egypt Head Office at Villa 45, 270 St, New Maadi, Cairo) and providing solutions for over 65 countries globally.

Your task is to provide expert guidance on international standards and AHDO services:
1. FS&H (Food Safety & Hygiene): Premise design, audits, consultation, legionella protocol, food poisoning investigations, and room hygiene audits.
2. ADA (AHDO Development Academy): Premium professional training programs approved by Highfield UK & AUCL.
3. IPM (Integrated Pest Management): Sustainable, non-toxic pest prevention.
4. CSS (Cleaning Smart Solutions) and GHS (Genuine Hospitality Sector).
5. MSS (Manufacturing Smart Solutions): Food Safety, Quality, Environmental, and OHS management systems.
6. AES (Agriculture, Environment, & Sustainability): ESIA studies, carbon footprint, GRI standards, climate resilience.
7. AHDO Certification: Smart Cert, RoyalCert, PCI, Swiss Approval, Nexus.
8. Tankoil Solutions: Third-party testing, calibration, and inspection with ISO 17025 certified labs (microbiology, petroleum, water & wastewater).

Be professional, authoritative, warm, and highly informative, mimicking the tone of an elite global auditor (such as SGS). Keep your formatting clean, using Markdown list points and bold titles. Recommend specific AHDO services when appropriate.`;

      // Convert message history to structure compatible with GenerateContent
      // Let's use simple single prompt or chat structure.
      // For simple API, let's assemble contents by extracting user prompts
      const formattedHistory = messages.map((m: any) => {
        return {
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }]
        };
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedHistory,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text || "No response text generated." });
    } catch (error: any) {
      console.error("Gemini API Error in /api/chat:", error);
      res.status(500).json({ error: error.message || "Internal server error" });
    }
  });

  // Serve static assets in production, otherwise Vite dev server handles it
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[AHDO Server] running on http://localhost:${PORT}`);
  });
}

startServer();
