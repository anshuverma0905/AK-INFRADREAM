import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of GoogleGenAI
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!ai && process.env.GEMINI_API_KEY) {
    try {
      ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    } catch (err) {
      console.error("Failed to initialize GoogleGenAI:", err);
    }
  }
  return ai;
}

// Memory repositories for inquiries and bookings (to survive session)
const siteBookings: any[] = [];
const contactInquiries: any[] = [];

// API: Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// API: Booking Inquiries
app.post("/api/bookings", (req, res) => {
  const { name, email, phone, location, date, timeSlot, notes } = req.body;
  if (!name || !phone || !date || !timeSlot) {
    return res.status(400).json({ error: "Missing required booking details." });
  }
  
  const booking = {
    id: `BK-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name,
    email,
    phone,
    location,
    date,
    timeSlot,
    notes,
    createdAt: new Date().toISOString()
  };
  siteBookings.push(booking);
  res.status(201).json({ success: true, booking });
});

app.get("/api/bookings", (req, res) => {
  res.json({ bookings: siteBookings });
});

// API: Contact inquiries
app.post("/api/contact", (req, res) => {
  const { name, email, phone, state, project, queryType, message } = req.body;
  if (!name || !phone || !message) {
    return res.status(400).json({ error: "Missing name, phone, or message." });
  }
  const inquiry = {
    id: `INQ-${Date.now()}`,
    name,
    email,
    phone,
    state,
    project,
    queryType,
    message,
    createdAt: new Date().toISOString()
  };
  contactInquiries.push(inquiry);
  res.status(201).json({ success: true, inquiry });
});

// API: AI Concierge (Gemini)
app.post("/api/chat", async (req, res) => {
  const { message, chatHistory } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  const systemInstruction = `
You are the "A. K. Infradream Elite Investment Concierge," an AI assistant representing A. K. Infradream Limited (AK Dream City), a highly trusted, premium real estate developer operating since 2018 in Uttar Pradesh, Bihar, and Madhya Pradesh.

Your personality is:
- Exceptionally polished, formal, elegant, and highly professional (corporate luxury tone, similar to an executive client manager for Dubai or metropolitan top-tier properties).
- Highly knowledgeable about land acquisition, plot development, infrastructure growth, clear legal titles, mutation security, and real estate appreciation.
- Friendly, warm, reassuring, and helpful.

Important Brand Guidelines:
1. Operations: Operating in U.P., Bihar, and M.P. since 2018. Over 10,000+ happy associates, 18+ branch offices, and thousands of satisfied buyers.
2. Projects: Our projects are premium gated layout communities and residential projects under the flagship "AK Dream City" brand and others.
3. Locations: Focus on emerging high-growth corridors (e.g., Prayagraj, Varanasi, Lucknow, Patna, Satna, Rewa, etc.) where rapid infra development guarantees high ROI.
4. Key Value Proposition: Absolute legal safety. All land is legally verified with clear, 100% mutations, registry readiness, complete boundary walls, electricity connections, wider pitch roads, gated security, parks, and lush green environments. We operate as an institutional-class developer.
5. If the user asks about scheduling a site visit, warmly guide them to use our integrated "Site Visit Booking System" on the webpage and suggest booking a complimentary high-end chauffeur-driven site visit directly under our active services.
6. Address standard plot measurements like Square Feet, Square Yards, Decimals, or Bighas (1 Bigha / Biswa terms common in UP/Bihar) with elegant ease.

Answer the client's query exquisitely. Avoid technical jargon or Markdown formatting options that look messy. Deliver brief, beautiful, and deeply professional responses.
`;

  try {
    const client = getGeminiClient();
    if (!client) {
      // Graceful fallback if no API key is provided
      const fallbackReplies = [
        `Thank you for contacting A. K. Infradream Luxe Support. We can assist you with your investment of ₹10 Lakhs to ₹15 Crores. Since 2018, we have delivered 100% clear titles in Prayagraj, Patna, and Indore. To configure the AI Concierge, please add your GEMINI_API_KEY in the Secrets panel.`,
        `Greetings from AK Dream City. The future of land investment lies in high-growth highway corridors. Our premium gated communities feature wide internal roads, smart sewage networks, and beautiful public parks with clear registry titles.`,
        `A. K. Infradream Limited guarantees legally secure plots with immediate mutation and ready-to-build layouts. For customized ROI projections and exclusive unit availability, please let us know your preferred state—Uttar Pradesh, Bihar, or Madhya Pradesh.`
      ];
      const randomReply = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
      return res.json({ text: randomReply + " [Simulated Response due to inactive API key]" });
    }

    // Format chat history for Gemini SDK
    // In @google/genai, ai.models.generateContent supports passing contents array.
    // Let's create content payload.
    const contents: any[] = [];
    if (chatHistory && Array.isArray(chatHistory)) {
      chatHistory.forEach((h: any) => {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      });
    }
    // Push the current user message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text || "I apologize, I could not synthesize a proper response at this moment. How else may I assist you with your real estate goals?";
    res.json({ text });
  } catch (err: any) {
    console.error("Gemini API Error in server.ts:", err);
    res.status(500).json({ 
      error: "Our digital concierge is currently experiencing high demand. Please retry or contact our corporate office at +91 7081228384.", 
      details: err?.message 
    });
  }
});

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite dev server middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static files serving enabled.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`A. K. Infradream Back-end running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
