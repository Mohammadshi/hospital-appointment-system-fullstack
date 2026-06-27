import patientRepository from "./patient.repository.js";

const patientService = {
  async createPatient(data) {
    const exists = await patientRepository.findByUserId(data.userId);
    if (exists) {
      throw new Error("Patient already exists");
    }
    return patientRepository.create({
      ...data,
      birthDate: data.birthDate ? new Date(data.birthDate) : null,
    });
  },

  async getPatientById(id) {
    const patient = await patientRepository.findById(id);
    if (!patient) {
      throw new Error("Patient not found");
    }
    return patient;
  },

  async updatePatient(id, data) {
    return patientRepository.update(id, data);
  },

  async deletePatient(id) {
    return patientRepository.delete(id);
  },
};
export default patientService;
