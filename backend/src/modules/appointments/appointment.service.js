import appointmentRepository from "./appointment.repository.js";
import prisma from "../../config/prisma.js";

const appointmentService = {
  async createAppointment(userId, data) {
    const patient = await prisma.patient.findUnique({
      where: {
        userId,
      },
    });

    if (!patient) {
      throw new Error("Patient profile not found");
    }
 
    const doctor = await prisma.doctor.findUnique({
      where: {
        id: data.doctorId,
      },
    });

    if (!doctor) {
      throw new Error("Doctor not found");
    }

    const exists = await prisma.appointment.findFirst({
      where: {
        doctorId: data.doctorId,

        date: new Date(data.date),
      },
    });

    if (exists) {
      throw new Error("This time is already reserved");
    }

    return appointmentRepository.create({
      patientId: patient.id,

      doctorId: data.doctorId,

      date: new Date(data.date),
    });
  },

  getPatientAppointments(userId) {
    return prisma.patient.findUnique({
      where: {
        userId,
      },

      include: {
        appointments: {
          include: {
            doctor: {
              include: {
                user: true,
              },
            },
          },
        },
      },
    });
  },

  getDoctorAppointments(doctorId) {
    return appointmentRepository.findDoctorAppointments(doctorId);
  },

  updateAppointment(id, data) {
    return appointmentRepository.update(id, data);
  },
};

export default appointmentService;
