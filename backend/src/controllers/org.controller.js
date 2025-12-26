import Organization from "../models/Organization.js";


// GET organization details (ADMIN)
export const getOrganizations = async (req, res) => {

  console.log(req.user.organizationId);
  
  const org = await Organization.findById(req.user.organizationId);

  if (!org) {
    return res.status(404).json({ message: "Organization not found" });
  }

  res.json({
    _id: org._id,
    name: org.name,
  });
};

// UPDATE organization name (ADMIN)
export const updateOrganization = async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Organization name required" });
  }

  const org = await Organization.findById(req.user.organizationId);

  if (!org) {
    return res.status(404).json({ message: "Organization not found" });
  }

  org.name = name;
  await org.save();

  res.json({
    message: "Organization updated",
    organization: {
      _id: org._id,
      name: org.name,
    },
  });
};
