export const loginUser = async (req, res) => {
  const { email } = req.body;
  res.json({ message: "Login successful", email });
};
