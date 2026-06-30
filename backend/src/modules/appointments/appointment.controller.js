import appointmentService from "./appointment.service.js";

const appointmentController = {
  async create(req, res, next) {
    try {
      const appointment = await appointmentService.createAppointment(
        req.user.userId,
        req.body
      );

      res.status(201).json({"created appointment ":appointment});
    } catch (err) {
      next(err);
    }
  },

  async myAppointments(req, res, next) {
    try {
      const data = await appointmentService.getPatientAppointments(
        req.user.userId
      );

      res.json({"profile appointment": data});
    } catch (err) {
      next(err);
    }
  },

  async doctorAppointments(req, res, next) {
    try {
      const data = await appointmentService.getDoctorAppointments(
        req.params.id
      );

      res.json({"doctor appointment": data});
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const data = await appointmentService.updateAppointment(
        req.params.id,
        req.body
      );

      res.json({"update appointment": data});
    } catch (err) {
      next(err);
    }
  },
};

export default appointmentController;
