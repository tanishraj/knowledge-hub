export function createUserController(userService) {
  return {
    async listUsers(req, res) {
      const data = await userService.list(req.query);
      return res.status(200).json({ data });
    },

    async createUser(req, res) {
      const avatar = req.file ? {
        body: req.file.buffer,
        contentType: req.file.mimetype,
        extension: req.file.extension,
      } : undefined;
      const user = await userService.create(req.body, avatar);
      return res.status(201).json(user);
    },
  };
}
