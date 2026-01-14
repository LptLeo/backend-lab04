import { readSensorFile, writeSensorFile } from "../utils/sensorFile.js"

class SensorService {
    async getAllSensor() {
        const sensores = await readSensorFile();

        return sensores;
    }

    // Create
    async newSensor(data) {
        const sensores = await this.getAllSensor();
        try {
            const { id, localizacao, temp } = data;

            // Criar validações

            if (!id || !localizacao || !temp) {
                throw new Error("Todos os campos são obrigatórios!");
            }

            // Não pode ser repetido

            if (sensores.includes(data)) {
                throw new Error("Este sensor já existe.");
            }

            // Não pode ter dados em branco
            // Todos devem possuir mais de 4 caractéres
            console.log(typeof (id))
            if (JSON.stringify(id).replaceAll(' ', '').length < 4
                || JSON.stringify(localizacao).replaceAll(' ', '').length < 4
                || JSON.stringify(temp).replaceAll(' ', '').length < 1) {
                throw new Error("Nenhum campo pode estar em branco!");
            }

            const sensor = { id, localizacao, temp };

            sensores.push(sensor);

            await writeSensorFile(sensores);

            return sensor;
        } catch (error) {
            console.log(error.message);
            throw new Error("O sensor precisar ter as propriedades id, localizacao e temp");
        }
    }

    async updateSensor(id, data) {
        const sensores = await this.getAllSensor();
        const index = sensores.findIndex(sensor => sensor.id == id);

        console.log(index, typeof (index));

        sensores[index] = { ...sensores[index], ...data };

        await writeSensorFile(sensores);
    }

    async deleteSensor(id) {
        const sensores = await this.getAllSensor();
        const index = sensores.findIndex(sensor => sensor.id == id);

        sensores.splice(index, 1); // .splice recebe o index (indice) e quantos deletar a partir dele

        await writeSensorFile(sensores);
    }
}

export const sensorService = new SensorService();