import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json"
  }
});

function extractErrorMessage(error, fallbackMessage) {
  if (error?.code === "ECONNABORTED") {
    return "The request took too long. The server will usually fall back automatically, so please try again.";
  }

  return (
    error?.response?.data?.message ||
    error?.message ||
    fallbackMessage
  );
}

export async function generateBrand(data) {
  try {
    const response = await api.post("/generate", data);
    return response.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error, "Failed to generate brand identity."));
  }
}

export async function getPastBrands() {
  try {
    const response = await api.get("/brands");
    return response.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error, "Failed to fetch saved brands."));
  }
}

export async function deleteBrand(id) {
  try {
    const response = await api.delete(`/brands/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error, "Failed to delete brand."));
  }
}
