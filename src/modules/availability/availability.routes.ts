import { Router } from "express";

const availabilityRouter = Router();

availabilityRouter.get("/", (req, res) => res.send("Availability"));

export default availabilityRouter;
