const BASE_URL = "http://localhost:4000/api";

// LOGIN
export const loginUser = async (email, password) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  return res.json();
};

// GET SWEETS
export const getSweets = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/sweets`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};

// ADD SWEET (ADMIN)
export const addSweet = async (sweetData) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/sweets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(sweetData),
  });

  return res.json();
};
