const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const pool = require("../db");

const router = express.Router();

function parseAiResponse(text) {
  const clean = text.replace(/```json|```/g, "").trim();

  try {
    return JSON.parse(clean);
  } catch (error) {
    const startIndex = clean.indexOf("{");
    const endIndex = clean.lastIndexOf("}");

    if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
      return JSON.parse(clean.slice(startIndex, endIndex + 1));
    }

    throw error;
  }
}

function getPreferredProvider() {
  return String(process.env.AI_PROVIDER || "auto").trim().toLowerCase();
}

function demoFallbackEnabled() {
  return String(process.env.ENABLE_DEMO_FALLBACK || "true").trim().toLowerCase() !== "false";
}

function toTitleCase(value) {
  return String(value || "")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function getGeminiModel() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Missing GEMINI_API_KEY in server environment.");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  return genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-2.0-flash"
  });
}

function withTimeout(promise, timeoutMs, label) {
  let timeoutId;

  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error(`${label} timed out after ${timeoutMs}ms.`));
    }, timeoutMs);
  });

  return Promise.race([promise, timeoutPromise]).finally(() => {
    clearTimeout(timeoutId);
  });
}

async function generateWithGemini(prompt) {
  const model = getGeminiModel();
  const result = await withTimeout(
    model.generateContent(prompt),
    Number(process.env.GEMINI_TIMEOUT_MS) || 12000,
    "Gemini request"
  );

  return {
    provider: process.env.GEMINI_MODEL || "gemini-2.0-flash",
    text: result.response.text()
  };
}

async function generateWithOpenRouter(prompt) {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error("Missing OPENROUTER_API_KEY in server environment.");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, Number(process.env.OPENROUTER_TIMEOUT_MS) || 18000);

  let response;
  let data;

  try {
    response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.OPENROUTER_SITE_URL || process.env.CLIENT_URL || "http://localhost:5173",
      "X-Title": process.env.OPENROUTER_APP_NAME || "BrandForge AI"
    },
    signal: controller.signal,
    body: JSON.stringify({
      model: process.env.OPENROUTER_MODEL || "openrouter/free",
      temperature: 0.8,
      messages: [
        {
          role: "system",
          content:
            "You are a senior brand strategist. Return valid JSON only with no markdown or commentary."
        },
        {
          role: "user",
          content: prompt
        }
      ]
    })
    });

    data = await response.json().catch(() => ({}));
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("OpenRouter request timed out.");
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
        data?.message ||
        `OpenRouter request failed with status ${response.status}.`
    );
  }

  const text = data?.choices?.[0]?.message?.content;

  if (!text) {
    throw new Error("OpenRouter did not return any content.");
  }

  return {
    provider: data?.model || process.env.OPENROUTER_MODEL || "openrouter/free",
    text
  };
}

function providerConfigured(provider) {
  if (provider === "gemini") {
    return Boolean(process.env.GEMINI_API_KEY);
  }

  if (provider === "openrouter") {
    return Boolean(process.env.OPENROUTER_API_KEY);
  }

  return false;
}

function buildProviderSequence() {
  const preferredProvider = getPreferredProvider();
  const sequence = [];

  const addProvider = (provider) => {
    if (providerConfigured(provider) && !sequence.includes(provider)) {
      sequence.push(provider);
    }
  };

  if (preferredProvider === "gemini") {
    addProvider("gemini");
    addProvider("openrouter");
  } else if (preferredProvider === "openrouter") {
    addProvider("openrouter");
    addProvider("gemini");
  } else {
    addProvider("gemini");
    addProvider("openrouter");
  }

  return sequence;
}

function detectArchetype({ industry, keywords }) {
  const joined = `${industry} ${keywords.join(" ")}`.toLowerCase();

  if (/(trust|legal|finance|expert|clear|reliable|professional|advisory)/.test(joined)) {
    return "Sage";
  }

  if (/(bold|strong|energy|fitness|performance|fearless|power)/.test(joined)) {
    return "Hero";
  }

  if (/(creative|design|studio|craft|art|innovative|brand)/.test(joined)) {
    return "Creator";
  }

  if (/(disrupt|rebel|edgy|provocative|radical)/.test(joined)) {
    return "Rebel";
  }

  if (/(playful|fun|joy|friendly|social)/.test(joined)) {
    return "Jester";
  }

  if (/(luxury|premium|elite|executive|authority)/.test(joined)) {
    return "Ruler";
  }

  if (/(care|wellness|support|nurture|health)/.test(joined)) {
    return "Caregiver";
  }

  if (/(travel|discover|outdoor|adventure|freedom)/.test(joined)) {
    return "Explorer";
  }

  return "Magician";
}

function pickPalette({ industry, keywords }) {
  const joined = `${industry} ${keywords.join(" ")}`.toLowerCase();

  if (/(coffee|food|cafe|restaurant|bakery)/.test(joined)) {
    return [
      { name: "Espresso Core", hex: "#4B2E2A" },
      { name: "Oat Milk", hex: "#E8D8C3" },
      { name: "Clay Roast", hex: "#C9744F" },
      { name: "Olive Steam", hex: "#69734D" },
      { name: "Cream Foam", hex: "#F8F1E8" }
    ];
  }

  if (/(legal|finance|advisory|consulting|b2b)/.test(joined)) {
    return [
      { name: "Navy Ledger", hex: "#183153" },
      { name: "Slate Brief", hex: "#5C6B7A" },
      { name: "Gold Standard", hex: "#D7A84D" },
      { name: "Ivory Paper", hex: "#F5F1E8" },
      { name: "Charcoal Seal", hex: "#202124" }
    ];
  }

  if (/(fitness|sport|performance|energy)/.test(joined)) {
    return [
      { name: "Voltage Red", hex: "#FF4D4D" },
      { name: "Sprint Blue", hex: "#155EEF" },
      { name: "Core Black", hex: "#111111" },
      { name: "Pulse Lime", hex: "#A3E635" },
      { name: "Steel Mist", hex: "#D7DEE8" }
    ];
  }

  if (/(beauty|fashion|cosmetic|lifestyle|luxury)/.test(joined)) {
    return [
      { name: "Velvet Plum", hex: "#6E3B7C" },
      { name: "Rose Dust", hex: "#D8A7B1" },
      { name: "Champagne Sand", hex: "#E9DCCB" },
      { name: "Midnight Ink", hex: "#151515" },
      { name: "Pearl Light", hex: "#F8F5F2" }
    ];
  }

  return [
    { name: "Signal Red", hex: "#FF3B30" },
    { name: "Electric Blue", hex: "#007AFF" },
    { name: "Amber Pulse", hex: "#FF9500" },
    { name: "Mint Drive", hex: "#34C759" },
    { name: "Graphite Base", hex: "#232323" }
  ];
}

function pickTypography({ industry, keywords }) {
  const joined = `${industry} ${keywords.join(" ")}`.toLowerCase();

  if (/(legal|finance|advisory|premium|luxury)/.test(joined)) {
    return {
      headingFont: "Sora",
      bodyFont: "Inter",
      reasoning:
        "Sora gives the brand a calm premium edge, while Inter keeps long-form messaging sharp, practical, and highly readable."
    };
  }

  if (/(creative|studio|design|brand|playful)/.test(joined)) {
    return {
      headingFont: "Space Grotesk",
      bodyFont: "DM Sans",
      reasoning:
        "Space Grotesk feels expressive and modern for standout brand moments, while DM Sans keeps the system flexible across decks, websites, and social."
    };
  }

  return {
    headingFont: "Space Grotesk",
    bodyFont: "Inter",
    reasoning:
      "Space Grotesk adds personality and momentum to headlines, and Inter keeps the body copy clean enough for product pages, bios, and pitch materials."
  };
}

function buildDemoBrand({ businessName, industry, targetAudience, keywords }) {
  const adjectives = keywords.slice(0, 3).map(toTitleCase);
  const archetype = detectArchetype({ industry, keywords });
  const palette = pickPalette({ industry, keywords });
  const typography = pickTypography({ industry, keywords });
  const brandName = toTitleCase(businessName);
  const audience = targetAudience.trim();
  const keywordPhrase = keywords.map((keyword) => keyword.toLowerCase()).join(", ");

  return {
    colorPalette: palette,
    typography,
    brandVoice: {
      adjectives,
      explanation: `${brandName} should sound ${adjectives.join(", ").toLowerCase()}, with language that feels focused on outcomes for ${audience.toLowerCase()} while staying easy to trust and easy to repeat.`
    },
    taglines: [
      `${brandName} makes ${industry.toLowerCase()} feel ${keywords[0].toLowerCase()}.`,
      `Built to help ${audience.toLowerCase()} move with ${keywords[1].toLowerCase()} confidence.`,
      `${brandName}: ${keywords[2].toLowerCase()} branding for the next step forward.`
    ],
    socialBio: {
      instagram: `${brandName} helps ${audience.toLowerCase()} build a ${keywordPhrase} brand identity that actually stands out.`,
      linkedin: `${brandName} creates ${keywordPhrase} brand systems for ${audience.toLowerCase()} in ${industry.toLowerCase()}.`
    },
    elevatorPitch: `${brandName} is a ${industry.toLowerCase()} brand built for ${audience.toLowerCase()}. It combines a ${keywordPhrase} presence with clear positioning so the business looks distinctive, sounds consistent, and feels ready to grow.`,
    archetype: {
      name: archetype,
      explanation: `${brandName} aligns with the ${archetype} archetype because the brand needs a recognizable personality that turns ${keywordPhrase} into a clear and repeatable market signal.`
    }
  };
}

function normalizeBrandResult(parsed) {
  const colors = Array.isArray(parsed.colorPalette) ? parsed.colorPalette : [];
  const taglines = Array.isArray(parsed.taglines) ? parsed.taglines : [];
  const adjectives = Array.isArray(parsed.brandVoice?.adjectives)
    ? parsed.brandVoice.adjectives
    : [];
  const normalizedColors = colors.map((color) => {
    const name = String(color.name || "").trim();
    const rawHex = String(color.hex || "").trim().toUpperCase();
    const hex = rawHex.startsWith("#") ? rawHex : `#${rawHex}`;

    return { name, hex };
  });

  if (colors.length !== 5) {
    throw new Error("AI response did not include exactly 5 brand colors.");
  }

  if (taglines.length !== 3) {
    throw new Error("AI response did not include exactly 3 tagline options.");
  }

  if (adjectives.length !== 3) {
    throw new Error("AI response did not include exactly 3 brand voice adjectives.");
  }

  if (normalizedColors.some((color) => !/^#[0-9A-F]{6}$/.test(color.hex) || !color.name)) {
    throw new Error("AI response included an invalid color palette.");
  }

  if (!parsed.typography?.headingFont || !parsed.typography?.bodyFont || !parsed.typography?.reasoning) {
    throw new Error("AI response did not include a complete typography section.");
  }

  if (!parsed.brandVoice?.explanation || !parsed.socialBio?.instagram || !parsed.socialBio?.linkedin) {
    throw new Error("AI response did not include complete brand voice or social bio details.");
  }

  if (!parsed.elevatorPitch || !parsed.archetype?.name || !parsed.archetype?.explanation) {
    throw new Error("AI response did not include a complete pitch or archetype section.");
  }

  return {
    colorPalette: normalizedColors,
    typography: {
      headingFont: String(parsed.typography?.headingFont || "").trim(),
      bodyFont: String(parsed.typography?.bodyFont || "").trim(),
      reasoning: String(parsed.typography?.reasoning || "").trim()
    },
    brandVoice: {
      adjectives: adjectives.map((word) => String(word).trim()),
      explanation: String(parsed.brandVoice?.explanation || "").trim()
    },
    taglines: taglines.map((tagline) => String(tagline).trim()),
    socialBio: {
      instagram: String(parsed.socialBio?.instagram || "").trim(),
      linkedin: String(parsed.socialBio?.linkedin || "").trim()
    },
    elevatorPitch: String(parsed.elevatorPitch || "").trim(),
    archetype: {
      name: String(parsed.archetype?.name || "").trim(),
      explanation: String(parsed.archetype?.explanation || "").trim()
    }
  };
}

function buildPrompt({ businessName, industry, targetAudience, keywords }) {
  return `
You are BrandForge AI, an elite branding strategist and identity designer.
Create a cohesive, modern brand identity package for the business below.

Business name: ${businessName}
Industry: ${industry}
Target audience: ${targetAudience}
Keywords: ${keywords.join(", ")}

Return valid JSON only. Do not include markdown, commentary, or code fences.
Use this exact shape:
{
  "colorPalette": [
    { "name": "Color name", "hex": "#000000" },
    { "name": "Color name", "hex": "#000000" },
    { "name": "Color name", "hex": "#000000" },
    { "name": "Color name", "hex": "#000000" },
    { "name": "Color name", "hex": "#000000" }
  ],
  "typography": {
    "headingFont": "Font name",
    "bodyFont": "Font name",
    "reasoning": "Why this pairing works for the brand"
  },
  "brandVoice": {
    "adjectives": ["Adjective 1", "Adjective 2", "Adjective 3"],
    "explanation": "Short explanation of the voice"
  },
  "taglines": [
    "Tagline option 1",
    "Tagline option 2",
    "Tagline option 3"
  ],
  "socialBio": {
    "instagram": "Instagram-ready bio",
    "linkedin": "LinkedIn-ready bio"
  },
  "elevatorPitch": "A 30-second elevator pitch in 2 to 4 sentences",
  "archetype": {
    "name": "One archetype such as Hero, Sage, Creator, Magician, Explorer, Caregiver, Ruler, Rebel, Lover, Jester, Everyman, Innocent",
    "explanation": "Why this archetype fits the brand"
  }
}

Requirements:
- Make the palette strategic and varied with realistic color names.
- Typography should feel premium and practical for a modern brand.
- Keep language specific, vivid, and professional.
- Taglines must feel distinct from one another.
- Social bios must be concise and platform-appropriate.
- Do not repeat the same phrase excessively across sections.
`.trim();
}

router.post("/", async (req, res, next) => {
  try {
    const { businessName, industry, targetAudience, keywords } = req.body;

    const safeKeywords = Array.isArray(keywords)
      ? keywords.map((keyword) => String(keyword || "").trim()).filter(Boolean)
      : [];

    if (!businessName || !industry || !targetAudience || safeKeywords.length !== 3) {
      return res.status(400).json({
        message:
          "Please provide a business name, industry, target audience, and exactly 3 keywords."
      });
    }

    const prompt = buildPrompt({
      businessName: String(businessName).trim(),
      industry: String(industry).trim(),
      targetAudience: String(targetAudience).trim(),
      keywords: safeKeywords
    });

    let normalized;
    let meta;
    const providerSequence = buildProviderSequence();
    const providerErrors = [];

    for (const provider of providerSequence) {
      try {
        const generation =
          provider === "openrouter"
            ? await generateWithOpenRouter(prompt)
            : await generateWithGemini(prompt);

        const parsed = parseAiResponse(generation.text);
        normalized = normalizeBrandResult(parsed);
        meta = {
          provider: generation.provider,
          fallback: false
        };
        break;
      } catch (providerError) {
        providerErrors.push(`${provider}: ${providerError.message}`);
      }
    }

    if (!normalized) {
      if (!demoFallbackEnabled()) {
        throw new Error(providerErrors.join(" | ") || "No AI provider succeeded.");
      }

      normalized = buildDemoBrand({
        businessName: businessName.trim(),
        industry: industry.trim(),
        targetAudience: targetAudience.trim(),
        keywords: safeKeywords
      });
      meta = {
        provider: "demo-fallback",
        fallback: true,
        fallbackReason:
          providerErrors.join(" | ") || "No live provider was configured."
      };
    }

    const [insertResult] = await pool.query(
      `
        INSERT INTO brands (business_name, industry, target_audience, keywords, result)
        VALUES (?, ?, ?, ?, ?)
      `,
      [
        businessName.trim(),
        industry.trim(),
        targetAudience.trim(),
        JSON.stringify(safeKeywords),
        JSON.stringify(normalized)
      ]
    );

    const [createdRows] = await pool.query(
      `
        SELECT created_at
        FROM brands
        WHERE id = ?
        LIMIT 1
      `,
      [insertResult.insertId]
    );

    res.json({
      id: insertResult.insertId,
      inputs: {
        businessName: businessName.trim(),
        industry: industry.trim(),
        targetAudience: targetAudience.trim(),
        keywords: safeKeywords
      },
      createdAt: createdRows[0]?.created_at || new Date().toISOString(),
      meta,
      result: normalized
    });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return res.status(502).json({
        message: "The AI returned an invalid response. Please try again."
      });
    }

    if (error.message?.startsWith("AI response")) {
      return res.status(502).json({
        message: error.message
      });
    }

    next(error);
  }
});

module.exports = router;
