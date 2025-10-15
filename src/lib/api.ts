const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Something went wrong');
  }
  return response.json();
};

export const api = {
  getListings: async () => {
    const response = await fetch(`${API_BASE_URL}/api/listings`);
    return handleResponse(response);
  },
  // Add other API calls here
};