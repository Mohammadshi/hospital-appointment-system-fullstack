import adminRepository from "./admin.repository.js";

const adminService = {
  async getUsers() {
    return adminRepository.getUsers();
  },

  async getDoctors() {
    return adminRepository.getDoctors();
  },

  async deleteUser(id) {
    return adminRepository.deleteUser(id);
  },

  async updateRole(id, role) {
    return adminRepository.updateUserRole(id, role);
  },
};

export default adminService;
