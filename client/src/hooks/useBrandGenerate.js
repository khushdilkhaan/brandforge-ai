import { useState } from "react";
import { generateBrand as generateBrandRequest } from "../services/api";

export function useBrandGenerate() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async (formData) => {
    const sanitizedKeywords = Array.isArray(formData.keywords)
      ? formData.keywords.map((keyword) => String(keyword || "").trim()).filter(Boolean)
      : [];

    if (
      !formData.businessName?.trim() ||
      !formData.industry?.trim() ||
      !formData.targetAudience?.trim() ||
      sanitizedKeywords.length !== 3
    ) {
      setError("Please complete every field and provide exactly 3 keywords.");
      setResult(null);
      return null;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await generateBrandRequest({
        ...formData,
        businessName: formData.businessName.trim(),
        industry: formData.industry.trim(),
        targetAudience: formData.targetAudience.trim(),
        keywords: sanitizedKeywords
      });
      const normalizedResult = {
        id: data.id,
        businessName: data.inputs.businessName,
        industry: data.inputs.industry,
        targetAudience: data.inputs.targetAudience,
        keywords: data.inputs.keywords,
        meta: data.meta || null,
        result: data.result,
        createdAt: data.createdAt || new Date().toISOString()
      };

      setResult(normalizedResult);
      return normalizedResult;
    } catch (apiError) {
      setError(apiError.message || "Unable to generate your brand right now.");
      setResult(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setLoading(false);
    setError("");
  };

  return {
    result,
    loading,
    error,
    generate,
    reset,
    generateBrand: generate
  };
}
