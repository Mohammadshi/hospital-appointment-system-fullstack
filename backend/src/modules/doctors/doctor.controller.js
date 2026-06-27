import { doctorService } from "./doctor.service.js";

export const doctorController = {
  async create(req, res, next) {
    try {
      const doctor = await doctorService.createDoctor({
        ...req.body,
        userId: req.user.userId
      });
      res.status(201).json(doctor);
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const doctor = await doctorService.getDoctorById(req.params.id);
      res.json(doctor);
    } catch (err) {
      next(err);
    }
  },

  async getAll(req, res, next) {
    try {
      const doctors = await doctorService.getAllDoctors();
      res.json(doctors);
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const doctor = await doctorService.updateDoctor(
        req.params.id,
        req.body
      );
      res.json(doctor);
    } catch (err) {
      next(err);
    }
  },

  async delete(req, res, next) {
    try {
      const doctor = await doctorService.deleteDoctor(req.params.id);
      res.json({
        success: true,
        message: "Doctor deleted",
        data: doctor,
      });
    } catch (err) {
      next(err);
    }
  },
};