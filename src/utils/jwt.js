import jwt from "jsonwebtoken";

export async function sign(payload) {
    return new Promise((resolve, reject) => {
        jwt.sign(
            payload,
            process.env.JWT_KEY,
            { algorithm: "HS256", expiresIn: "5h" },
            (err, token) => {
                if (err) reject(err);
                else resolve(token);
            },
        );
    });
}

export async function verifyToken(token) {
    return new Promise((resolve, reject) => {
        jwt.verify(token, process.env.JWT_KEY, (err, decoded) => {
            if (err) reject(err);
            else resolve(decoded);
        });
    });
}
