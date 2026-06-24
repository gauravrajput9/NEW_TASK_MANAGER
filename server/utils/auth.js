import crypto from "crypto";

const COOKIE_NAME = "taskflow_session";
const ONE_WEEK_SECONDS = 60 * 60 * 24 * 7;

const getSecret = () =>
  process.env.JWT_SECRET ||
  process.env.SESSION_SECRET ||
  "development-only-change-this-session-secret";

const toBase64Url = (value) => Buffer.from(value).toString("base64url");

const sign = (value) =>
  crypto.createHmac("sha256", getSecret()).update(value).digest("base64url");

export const createSessionToken = (user) => {
  const header = toBase64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = toBase64Url(
    JSON.stringify({
      sub: user._id.toString(),
      email: user.email,
      name: user.name,
      exp: Math.floor(Date.now() / 1000) + ONE_WEEK_SECONDS,
    })
  );
  const unsignedToken = `${header}.${payload}`;

  return `${unsignedToken}.${sign(unsignedToken)}`;
};

export const verifySessionToken = (token) => {
  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const unsignedToken = `${parts[0]}.${parts[1]}`;
  const expectedSignature = sign(unsignedToken);
  const receivedSignature = parts[2];

  if (
    expectedSignature.length !== receivedSignature.length ||
    !crypto.timingSafeEqual(
      Buffer.from(expectedSignature),
      Buffer.from(receivedSignature)
    )
  ) {
    return null;
  }

  const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));

  if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;

  return payload;
};

export const getCookieValue = (req, name) => {
  const cookieHeader = req.headers.cookie;
  if (!cookieHeader) return null;

  const cookies = cookieHeader.split(";").map((cookie) => cookie.trim());
  const cookie = cookies.find((item) => item.startsWith(`${name}=`));

  return cookie ? decodeURIComponent(cookie.split("=").slice(1).join("=")) : null;
};

export const setSessionCookie = (res, token) => {
  const isProduction = process.env.NODE_ENV === "production";

  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: ONE_WEEK_SECONDS * 1000,
    path: "/",
  });
};

export const clearSessionCookie = (res) => {
  const isProduction = process.env.NODE_ENV === "production";

  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
  });
};

export { COOKIE_NAME };
