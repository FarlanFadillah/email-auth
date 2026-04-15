import bcrypt from "bcrypt";

export async function genHash(data) {
    try {
        return await bcrypt.hash(data, 10);
    } catch (error) {
        throw error;
    }
}

export async function compareHash(data, hash) {
    try {
        return await bcrypt.compare(data, hash);
    } catch (error) {
        throw error;
    }
}
