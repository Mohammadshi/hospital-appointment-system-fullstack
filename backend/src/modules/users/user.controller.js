import { userService } from "./user.service.js";

export const userController = {
  async getProfile(req, res) {
    try {
      const userId = req.user.userId;
      const user = await userService.getProfile(userId);

      return res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  },

  async updateProfile(req, res) {
    try {
      const user = await userService.updateProfile(req.user.id, req.body);

      return res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },

  async deleteAccount(req, res) {
    try {
      await userService.deleteAccount(req.user.id);

      return res.status(200).json({
        success: true,
        message: "Account deleted successfully",
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },
};
