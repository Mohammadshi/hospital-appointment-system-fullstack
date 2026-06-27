import { userRepository } from "./user.repository.js";

export const userService = {
  async getProfile(userId) {
    const user = await userRepository.findById(userId);

    
    if (!user) {
      throw new Error("User not found");
    }

    return user;
  },

  async updateProfile(userId, data) {
    return userRepository.updateById(userId, data);
  },

  async deleteAccount(userId) {
    return userRepository.deleteById(userId);
  },
};