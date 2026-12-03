const { supabase, supabaseAuth } = require('../config/supabase');
const { createHttpError } = require('../utils/httpError');

/**
 * Registers a new KITCHEN or NGO user in Supabase Auth and creates their profile row.
 * Rolls back the auth user if profile creation fails.
 */
async function register({ email, password, name, role, address, lat, lng, capacity }) {
  const { data: authData, error: createError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (createError || !authData?.user) {
    throw createHttpError(
      createError?.status || 400,
      createError?.message || 'Failed to create user'
    );
  }

  const userId = authData.user.id;

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .insert({
      id: userId,
      name,
      role,
      address: address ?? null,
      lat: lat ?? null,
      lng: lng ?? null,
      capacity: role === 'NGO' ? (capacity ?? 0) : 0,
    })
    .select('*')
    .single();

  if (profileError) {
    const { error: deleteError } = await supabase.auth.admin.deleteUser(userId);
    if (deleteError) {
      console.error('Failed to rollback auth user after profile insert error:', deleteError.message);
    }
    throw createHttpError(500, profileError.message || 'Failed to create user profile');
  }

  return profile;
}

/**
 * Authenticates a user with email/password and returns their access token and profile.
 */
async function login({ email, password }) {
  const { data, error } = await supabaseAuth.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data?.session || !data?.user) {
    throw createHttpError(401, error?.message || 'Invalid email or password');
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', data.user.id)
    .maybeSingle();

  if (profileError) {
    throw createHttpError(500, profileError.message || 'Failed to load user profile');
  }

  if (!profile) {
    throw createHttpError(403, 'User profile not found');
  }

  return {
    access_token: data.session.access_token,
    profile,
  };
}

module.exports = {
  register,
  login,
};
