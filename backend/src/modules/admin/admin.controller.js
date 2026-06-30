import adminService from "./admin.service.js";

const adminController = {
  async users(req, res, next) {
    try {
      const users = await adminService.getUsers();

      res.json({ "adminPage, get all users except doctors": users });
    } catch (err) {
      next(err);
    }
  },

  async doctors(req, res, next) {
    try {
      const doctors = await adminService.getDoctors();

      res.json({ "adminPage,get doctors": doctors });
    } catch (err) {
      next(err);
    }
  },

  async deleteUser(req, res, next) {
    try {
      await adminService.deleteUser(req.params.id);

      res.json({
        message: "adminPage, User deleted",
      });
    } catch (err) {
      next(err);
    }
  },

  async updateRole(req, res, next) {
    try {
      const user = await adminService.updateRole(
        req.params.id,

        req.body.role
      );
      res.json({ "adminPage, update user": user });
    } catch (err) {
      next(err);
    }
  },
};

export default adminController;
