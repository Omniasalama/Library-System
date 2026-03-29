/** @format */

import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  try {
    const { authorization } = req.headers;
    if (!authorization)
      return res.status(401).json({ message: "Authorization header missing" });
    const [roleType, token] = authorization.split(" ");
    if (!roleType || !token)
      return res.status(401).json({ message: "Invalid authorization format" });
    let signature = "";
    switch (roleType.toLowerCase()) {
      case "member":
        signature = "nti2026";
        break;
      case "admin":
        signature = "nti2027";
        break;
      default:
        return res.status(401).json({ message: "Invalid role type" });
    }
    const decoded = jwt.verify(token, signature);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }
};

export const generateToken = (user) => {
  let signature = "";
  switch (user.role) {
    case "member":
      signature = "nti2026";
      break;
    case "admin":
      signature = "nti2027";
      break;
    default:
      throw new Error("Invalid user role");
  }
  return jwt.sign({ id: user._id, role: user.role }, signature, {
    expiresIn: "1d",
  });
};

