import prisma from "../../config/prisma.js";

const adminRepository = {
  getUsers() {
    return prisma.user.findMany({
      include: {
        patient: true,
      },
    });
  },

  getDoctors() {
    return prisma.user.findMany({
      where: {
        role: "DOCTOR",
      },
      include: {
        doctor: true,
      },
    });
  },

  deleteUser(id) {
    return prisma.user.delete({
      where: {
        id,
      },
    });
  },

  updateUserRole(id, role) {
    return prisma.user.update({
      where: {
        id,
      },

      data: {
        role,
      },
    });
  },
};

export default adminRepository;
