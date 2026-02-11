import { Router } from "express";
import {
  createServiceController,
  getServicesController,
} from "./service.controller";
import { authenticate, requireRole } from "../../middlewares";
import { Role } from "../../generated/prisma/enums";
import {
  createAvailabilityController,
  getAvailabilityController,
} from "../availability/availability.controller";

const serviceRouter = Router();

serviceRouter.use(authenticate);
serviceRouter.get("/:serviceId/slots", getAvailabilityController);

serviceRouter.use(requireRole(Role.SERVICE_PROVIDER));
serviceRouter.get("/", getServicesController);
serviceRouter.post("/", createServiceController);
serviceRouter.post("/:serviceId/availability", createAvailabilityController);
export default serviceRouter;
