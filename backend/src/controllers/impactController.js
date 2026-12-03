const impactService = require('../services/impactService');

async function getImpact(req, res, next) {
  try {
    const metrics = await impactService.getImpactMetrics(req.user);
    return res.status(200).json(metrics);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getImpact,
};
