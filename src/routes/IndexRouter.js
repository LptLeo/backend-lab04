import { Router } from "express";
import sensorRouter from "./SensorRouter.js";
import userRouter from "./userRoutes.js";

const indexRouter = Router();

// Usando as rotas que estão dentro de sensorRouter;
indexRouter.use(sensorRouter);
indexRouter.use(userRouter);
// indexRouter.use("/sensor", sensorRouter);
// indexRouter.use("/user", userRouter);

export default indexRouter;