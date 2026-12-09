import crypto from 'crypto';

const secret = () => process.env.ADMIN_PASSWORD || '';

const sign = (exp) =>
  crypto.createHmac('sha256', secret()).update(String(exp)).digest('hex');

export function checkPassword(p) {
  const a = Buffer.from(String(p || ''));
  const b = Buffer.from(secret());
  return b.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function makeToken() {
  const exp = Date.now() + 6 * 60 * 60 * 1000; // 6 ঘণ্টা
  return `${exp}.${sign(exp)}`;
}

export function checkToken(token) {
  if (!token || !secret()) return false;
  const [exp, sig] = String(token).split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig);
  const b = Buffer.from(sign(exp));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
