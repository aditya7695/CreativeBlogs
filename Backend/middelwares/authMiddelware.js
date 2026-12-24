import jwt from "jsonwebtoken";

export const myCustomMiddelware = (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                status: false,
                message: "Access denied. No Bearer token provided."
            });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                status: false,
                message: "Access denied. Token is empty."
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;

        return next();
    } catch (error) {
        return res.status(401).json({
            status: false,
            message: "Invalid or expired token",
            error: error.message
        });
    }
};