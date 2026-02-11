import { Router } from "express";
import { authenticate, requireRole } from "../../middlewares";
import { Role } from "../../generated/prisma/enums";
import { getScheduleController } from "./provider.controller";

const providerRouter = Router();

providerRouter.use(authenticate, requireRole(Role.SERVICE_PROVIDER));
providerRouter.get("/", (req, res) => res.send("Provider"));
providerRouter.get("/me/schedule", getScheduleController);

export default providerRouter;
