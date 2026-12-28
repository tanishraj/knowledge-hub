import * as userService from "./user.service.js";

async function getUsers(req, res) {
    const users = await userService.getUsers();

    return res.status(200).json({
        data: { users }
    });
}

export { getUsers };
