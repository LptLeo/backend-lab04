import { Router } from "express";
import { sensorController } from "../controllers/SensorController.js";

const sensorRouter = Router();

sensorRouter.get('/sensor', sensorController.getListagemSensor);
sensorRouter.post('/sensor', sensorController.create);
sensorRouter.put('/sensor/:id', sensorController.update);
sensorRouter.delete('/sensor/:id', sensorController.delete);
// sensorRouter.get(sensorController.getListagemSensor);
// sensorRouter.post(sensorController.create);
// sensorRouter.put('/:id', sensorController.update);
// sensorRouter.delete('/:id', sensorController.delete);

export default sensorRouter;