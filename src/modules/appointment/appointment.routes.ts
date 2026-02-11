import { Router } from "express";
import {
  createAppointmentController,
  getAppointmentController,
} from "./appointment.controller";
import { authenticate } from "../../middlewares";

const appointmentRouter = Router();

appointmentRouter.use(authenticate);

appointmentRouter.get("/me", getAppointmentController);
appointmentRouter.post("/", createAppointmentController);

export default appointmentRouter;
