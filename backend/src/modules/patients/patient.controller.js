import patientService from "./patient.service.js";

const patientController = {
  async create(req, res, next) {
    try {
      const patient = await patientService.createPatient({
        ...req.body,

        userId: req.user.userId,
      });

      res.status(201).json(patient);
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const patient = await patientService.getPatientById(req.params.id);

      res.json(patient);
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const patient = await patientService.updatePatient(
        req.params.id,

        req.body
      );

      res.json(patient);
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      await patientService.deletePatient(req.params.id);
      res.json({
        message: "Patient deleted",
      });
    } catch (err) {
      next(err);
    }
  },
};
export default patientController;
