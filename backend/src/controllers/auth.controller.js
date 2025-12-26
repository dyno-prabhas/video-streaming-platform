import User from "../models/User.js";
import Organization from "../models/Organization.js";
import generateToken from "../utils/generateToken.js";
import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/AppError.js";

export const register = catchAsync(async (req, res, next) => {
  const { name, email, password, organizationName } = req.body;

  if (!organizationName) {
    return next(new AppError("Organization name required", 400));
  }

  // 🔍 1. Check if organization already exists
  let org = await Organization.findOne({ name: organizationName });

  // 🆕 2. Create only if it does NOT exist
  if (!org) {
    org = await Organization.create({ name: organizationName });
  }

  // 3. Create user under the organization
  const user = await User.create({
    name,
    email,
    password,
    organizationId: org._id,
  });

  res.status(201).json({
    token: generateToken(user),
    user: {
      id: user._id,
      role: user.role,
      organizationId: user.organizationId,
    },
  });
});

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError("Invalid credentials", 401));
  }

  res.json({
    token: generateToken(user),
    user: {
      id: user._id,
      role: user.role,
      organizationId: user.organizationId,
    },
  });
});
