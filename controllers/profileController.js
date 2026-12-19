// Controller: processes requests and prepares HTTP responses
const Profile = require('../models/profileModel');

const notFound = (next) => {
  const err = new Error('Profile not found');
  err.status = 404;
  next(err);
};

const getAllProfiles = (req, res) => {
  res.status(200).json(Profile.getAll());
};

const getProfileById = (req, res, next) => {
  const profile = Profile.getById(Number(req.params.id));
  if (!profile) return notFound(next);
  res.status(200).json(profile);
};

const createProfile = (req, res) => {
  const profile = Profile.create(req.body);
  res.status(201).json(profile);
};

const updateProfile = (req, res, next) => {
  const profile = Profile.update(Number(req.params.id), req.body);
  if (!profile) return notFound(next);
  res.status(200).json(profile);
};

const deleteProfile = (req, res, next) => {
  const profile = Profile.remove(Number(req.params.id));
  if (!profile) return notFound(next);
  res.status(200).json({ message: 'Profile deleted successfully', profile });
};

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};
