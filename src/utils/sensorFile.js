import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __fileName = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__fileName);

const pathFile = path.join(__dirname, "..", "database", "sensores.json");

export const readSensorFile = async () => {
    try {
        const data = await fs.readFile(pathFile, 'utf-8');
        const dataJson = JSON.parse(data);
        return dataJson;
    } catch (error) {
        console.log(error)
        throw new Error("Erro ao ler json de sensores.")
    }
};

export const writeSensorFile = async (sensor) => {
    try {
        const data = JSON.stringify(sensor);
        await fs.writeFile(pathFile, data);
    } catch (error) {
        console.log(error)
        throw new Error("Erro ao escrever json de sensores.")
    }
}