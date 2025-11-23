exports.getAllUser = (req, res) => {
  res.send("List of all users");
};

exports.registerUser = (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ Error: "Allfields required" });
  }

  res.status(201).json({
    message: "User registered successfully",
    data: { username, email, password },
  });
};
