import prisma from "../../config/prisma.js";

const patientRepository = {
  create(data) {
    return prisma.patient.create({
      data,
      include: {
        user: true,
      },
    });
  },
  findByUserId(userId) {
    return prisma.patient.findUnique({
      where: {
        userId,
      },
      include: {
        user: true,
      },
    });
  },
  findById(id) {
    return prisma.patient.findUnique({
      where: {
        id,
      },
      include: {
        user: true,
      },
    });
  },
  update(id, data) {
    return prisma.patient.update({
      where: {
        id: id,
      },
      data: {
        ...data,
        birthDate: data.birthDate ? new Date(data.birthDate) : undefined,
      },
    });
  },
  delete(id) {
    return prisma.patient.delete({
      where: {
        id,
      },
    });
  },
};
export default patientRepository;
