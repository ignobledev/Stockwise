const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../middleware/asyncHandler");

const respond = (res, user, status = 200) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.status(status).json({ token, user: { name: user.name, email: user.email, role: user.role } });
};

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  // The first account created becomes the admin; everyone after is staff
  const role = (await User.countDocuments()) === 0 ? "admin" : "staff";
  const user = await User.create({ name, email, password, role });
  respond(res, user, 201);
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email || "").toLowerCase() });
  if (!user || !(await user.matchPassword(password || ""))) {
    return res.status(401).json({ message: "Wrong email or password." });
  }
  respond(res, user);
});
