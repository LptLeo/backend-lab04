import { sensorService } from "../services/SensorService.js";

class SensorController {
    constructor(sensorService) {
        this.service = sensorService;
    }
    // Read - GET
    getListagemSensor = async (req, res) => {
        try {
            const sensores = await this.service.getAllSensor();
            res.status(200).json({ status: "success", data: sensores });
        } catch (error) {
            res.status(204).json({ status: "fail", message: "Sensor não encontrado." });
        }
    }

    // Create - POST
    create = async (req, res) => {
        try {
            const body = req.body;

            const sensor = await this.service.newSensor(body);

            res.status(201).json({ status: "success", data: sensor });
        } catch (error) {
            console.log(error.message);
            res.status(500).json({ status: "fail", message: "Erro interno" });
        }
    }

    // Update - PUT
    update = async (req, res) => {
        const id = req.params.id;
        const data = req.body;

        try {
            await this.service.updateSensor(id, data);

            res.status(200).json({ status: "success", modified: data });
        } catch (error) {
            res.status(500).json({ status: "fail", message: "Erro interno" });
        }
    }

    // Delete - DELETE
    delete = async (req, res) => {
        const id = req.params.id;

        try {
            await this.service.deleteSensor(id);
            res.status(200).json({ status: "success", message: "Sensor excluído com sucesso!" })
        } catch (error) {
            res.status(500).json({ status: "fail", message: "Erro interno" });
        }
    }

}

export const sensorController = new SensorController(sensorService);