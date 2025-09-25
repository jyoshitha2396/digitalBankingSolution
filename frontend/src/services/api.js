
import axios from "axios";

// Sends a question to your backend AI route
export const askAI = async (prompt, token) => {
  // token is optional if your backend doesn't require auth
  return axios.post(
    "http://localhost:5000/api/ai/chat",
    { prompt },
    {
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})

      },
    }
  );
};