import { User } from "../../db/models";

export async function getUserByUsername(username) {
    try {
        await User.findOne();
    } catch (error) {}
}
