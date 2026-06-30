import prisma from "../../config/prisma.js";

const appointmentRepository = {
  create(data) {
    return prisma.appointment.create({
      data,
      include: {
        doctor: {
          include: {
            user: true,
          },
        },
        patient: {
          include: {
            user: true,
          },
        },
      },
    });
  },

  findById(id) {
    return prisma.appointment.findUnique({
      where: {
        id,
      },

      include: {
        doctor: true,
        patient: true,
      },
    });
  },

  findDoctorAppointments(doctorId) {
    return prisma.appointment.findMany({
      where: {
        doctorId,
      },

      include: {
        patient: {
          include: {
            user: true,
          },
        },
      },
    });
  },

  findPatientAppointments(patientId) {
    return prisma.appointment.findMany({
      where: {
        patientId,
      },

      include: {
        doctor: {
          include: {
            user: true,
          },
        },
      },
    });
  },

  update(id, data) {
    return prisma.appointment.update({
      where: {
        id,
      },

      data,
    });
  },
};

export default appointmentRepository;
