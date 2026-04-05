const express = require("express");
const pool = require("../db");

const router = express.Router();

function parseJsonField(value, fallback) {
  try {
    if (typeof value === "string") {
      return JSON.parse(value);
    }

    return value ?? fallback;
  } catch (error) {
    return fallback;
  }
}

function mapBrandRow(row) {
  return {
    id: row.id,
    businessName: row.business_name,
    industry: row.industry,
    targetAudience: row.target_audience,
    keywords: parseJsonField(row.keywords, []),
    result: parseJsonField(row.result, {}),
    createdAt: row.created_at
  };
}

function validateIdParam(id) {
  return /^\d+$/.test(String(id || ""));
}

router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `
        SELECT id, business_name, industry, target_audience, keywords, result, created_at
        FROM brands
        ORDER BY created_at DESC
      `
    );

    res.json(rows.map(mapBrandRow));
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!validateIdParam(req.params.id)) {
      return res.status(400).json({
        message: "Invalid brand id."
      });
    }

    const [rows] = await pool.query(
      `
        SELECT id, business_name, industry, target_audience, keywords, result, created_at
        FROM brands
        WHERE id = ?
        LIMIT 1
      `,
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({
        message: "Brand not found."
      });
    }

    res.json(mapBrandRow(rows[0]));
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!validateIdParam(req.params.id)) {
      return res.status(400).json({
        message: "Invalid brand id."
      });
    }

    const [result] = await pool.query(
      `
        DELETE FROM brands
        WHERE id = ?
      `,
      [req.params.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        message: "Brand not found."
      });
    }

    res.json({
      message: "Brand deleted successfully."
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
