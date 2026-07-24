// Secret key fallback untuk JWT.
// Di production, SELALU gunakan environment variable (lihat .env -> JWT_SECRET)
export const jwtConstants = {
  secret: process.env.JWT_SECRET || 'YOUR_SECRET_KEY_HERE_CHANGE_ME',
};
