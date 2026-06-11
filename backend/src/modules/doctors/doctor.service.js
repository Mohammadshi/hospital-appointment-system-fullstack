import { doctorRepository } from "./doctor.repository.js";

export const doctorService = {
  async createDoctor(data) {
    const exists = await doctorRepository.findByUserId(data.userId);

    if (exists) {
      throw new Error("Doctor already exists for this user");
    }

    return doctorRepository.create(data);
  },

  async getDoctorById(id) {
    const doctor = await doctorRepository.findById(id);

    if (!doctor) {
      throw new Error("Doctor not found");
    }

    return doctor;
  },

  async getAllDoctors() {
    return doctorRepository.findAll();
  },

  async updateDoctor(id, data) {
    const doctor = await doctorRepository.findById(id);

    if (!doctor) {
      throw new Error("Doctor not found");
    }

    return doctorRepository.update(id, data);
  },

  async deleteDoctor(id) {
    const doctor = await doctorRepository.findById(id);

    if (!doctor) {
      throw new Error("Doctor not found");
    }

    return doctorRepository.delete(id);
  },
};