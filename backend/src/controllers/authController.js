const authService = require('../services/authService');

async function register(req, res, next) {
  try {
    const profile = await authService.register(req.body);
    return res.status(201).json({ profile });
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const result = await authService.login(req.body);
    return res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
}

function me(req, res) {
  return res.status(200).json(req.user);
}

module.exports = {
  register,
  login,
  me,
};
