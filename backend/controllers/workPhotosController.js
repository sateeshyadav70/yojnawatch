export const getFunds = async () => {
  const res = await fetch("http://localhost:5000/api/public-funds");
  return res.json();
};
