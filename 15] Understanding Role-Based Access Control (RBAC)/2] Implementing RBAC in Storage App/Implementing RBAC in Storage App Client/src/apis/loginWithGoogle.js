const BASE_URL = import.meta.env.VITE_BASE_URL;

export const loginWithGoogle = async (idToken) => {
  const response = await fetch(`${BASE_URL}/auth/google`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ idToken }),
  });

  const data = await response.json();
  return data
};
