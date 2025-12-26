import User from "../models/User.js";

// ✅ Get all users in same organization (ADMIN only)
export const getUsers = async (req, res) => {
  const users = await User.find({
    organizationId: req.user.organizationId,
  }).select("-password");

  res.json(users);
};

// ✅ Change user role (ADMIN only)
export const updateUserRole = async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!["admin", "editor", "viewer"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.role = role;
  await user.save();

  res.json({ message: "Role updated", user });
};

// ✅ Remove user (ADMIN only)
export const deleteUser = async (req, res) => {
  const { id } = req.params;

  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  await user.deleteOne();

  res.json({ message: "User removed" });
};
