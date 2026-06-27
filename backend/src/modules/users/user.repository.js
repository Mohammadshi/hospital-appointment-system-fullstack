import prisma from "../../config/prisma.js";

export const userRepository = {
  findById(id) {
    return prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });
  },

  updateById(id, data) {
    return prisma.user.update({
      where: { id },
      data,
    });
  },

  deleteById(id) {
    return prisma.user.delete({
      where: { id },
    });
  },
};
