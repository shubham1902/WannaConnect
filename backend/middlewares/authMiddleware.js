const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>
 // console.log("Token received:", token); // Debugging line to check the token value
  if (!token) {
    return res.status(401).json({ message: "No token provided" });
    }
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded; // Attach the decoded user info to the request object
        next(); // Proceed to the next middleware or route handler
      } catch (error) {
        return res.status(401).json({ message: "Invalid token" });
      }
    }
}
module.exports = authMiddleware;