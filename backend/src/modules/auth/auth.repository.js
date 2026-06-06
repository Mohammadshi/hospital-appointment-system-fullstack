import prisma from "../../config/prisma.js";

export const authRepository = {
  findByEmail(email) {
    return prisma.user.findUnique({
      where: { email },
    });
  },

  findByNationalId(nationalId) {
    return prisma.user.findUnique({
      where: { nationalId },
    });
  },

  create(data) {
    return prisma.user.create({
      data,
    });
  },

  updateById(id, data) {
    return prisma.user.update({
      where: { id },
      data,
    });
  },
  
  findById(id) {
    return prisma.user.findUnique({
      where: { id },
    });
  }
  
};