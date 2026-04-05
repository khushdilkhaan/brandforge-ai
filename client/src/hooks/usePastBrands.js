import { useEffect, useState } from "react";
import {
  getPastBrands,
  deleteBrand as deleteBrandRequest
} from "../services/api";

export function usePastBrands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchBrands = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getPastBrands();
      setBrands(data);
      return data;
    } catch (apiError) {
      setError(apiError.message || "Unable to load saved brands.");
      return [];
    } finally {
      setLoading(false);
    }
  };

  const deleteBrand = async (id) => {
    try {
      setError("");
      setDeletingId(id);
      await deleteBrandRequest(id);
      setBrands((currentBrands) =>
        currentBrands.filter((brand) => brand.id !== id)
      );
      return true;
    } catch (apiError) {
      setError(apiError.message || "Unable to delete the selected brand.");
      return false;
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  return {
    brands,
    loading,
    error,
    deletingId,
    fetchBrands,
    deleteBrand,
    refreshBrands: fetchBrands
  };
}
