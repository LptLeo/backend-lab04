import express from 'express';
import indexRouter from './routes/IndexRouter.js';

const app = express();
app.use(express.json());
const PORT = 3000;

// Chamar as rotas http://localhost:${PORT}/api/v1/${ROTA}
app.use("/api/v1", indexRouter);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})