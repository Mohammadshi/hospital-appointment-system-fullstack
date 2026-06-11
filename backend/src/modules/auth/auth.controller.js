import { authService } from "./auth.service.js";

export const authController = {
  async register(req, res) {
    try {
      const user = await authService.register(req.body);

      res.status(201).json({
        success: true,
        data: user,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },

  async login(req, res) {
    try {
      const result = await authService.login(req.body);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message,
      });
    }
  },
  async logout(req, res) {
    try {
      await authService.logout(req.user.id);
      res.status(200).json({
        success: true,
        message: "Logged out successfully",
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message,
      });
    }
  },
  async update(req, res) {
    try {
      const userId = req.user.userId;
      const updatedUser = await authService.updateUser(userId, req.body);
      return res.status(200).json({
        success: true,
        data: updatedUser,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },
  async getProfile(req, res) {
    try {
      const userId = req.user.userId;

      const user = await authService.getProfile(userId);

      res.status(200).json({
        success: true,
        data: user,
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },
};
