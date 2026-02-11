import express from "express";
import authRouter from "./modules/auth/auth.routes";
import serviceRouter from "./modules/service/service.routes";
import availabilityRouter from "./modules/availability/availability.routes";
import appointmentRouter from "./modules/appointment/appointment.routes";
import providerRouter from "./modules/provider/provider.routes";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => res.send("Hello World!"));
app.use("/api/auth", authRouter);
app.use("/api/services", serviceRouter);
app.use("/api/availabilities", availabilityRouter);
app.use("/api/appointments", appointmentRouter);
app.use("/api/providers", providerRouter);

export default app;
