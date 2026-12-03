const { supabase } = require('../config/supabase');

/**
 * Verifies the Bearer JWT with Supabase and attaches the matching profile row to req.user.
 */
async function auth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or invalid authorization token' });
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      return res.status(401).json({ error: 'Missing or invalid authorization token' });
    }

    const { data: authData, error: authError } = await supabase.auth.getUser(token);
    if (authError || !authData?.user) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authData.user.id)
      .maybeSingle();

    if (profileError) {
      return next(profileError);
    }

    if (!profile) {
      return res.status(403).json({ error: 'User profile not found' });
    }

    req.user = profile;
    return next();
  } catch (err) {
    return next(err);
  }
}

module.exports = auth;
