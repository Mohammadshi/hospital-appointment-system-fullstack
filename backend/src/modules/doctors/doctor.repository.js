import prisma from "../../config/prisma.js";

export const doctorRepository = {
  create(data) {
    console.log(data);
    return prisma.doctor.create({
      data,
      include: { user: true },
    });
  },

  findById(id) {
    return prisma.doctor.findUnique({
      where: { id },
      include: { user: true },
    });
  },

  findByUserId(userId) {
    return prisma.doctor.findUnique({
      where: { userId },
      include: { user: true },
    });
  },

  findAll() {
    return prisma.doctor.findMany({
      include: { user: true },
    });
  },

  update(id, data) {
    return prisma.doctor.update({
      where: { id },
      data,
      include: { user: true },
    });
  },

  delete(id) {
    return prisma.doctor.delete({
      where: { id },
    });
  },
};
