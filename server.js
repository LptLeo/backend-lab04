const http = require("http");

const PORT = 5050;

const lista_sensores = [
    {
        id: "SSN-001",
        localizacao: "Norte Inferior"
    },
    {
        id: "SSN-002",
        localizacao: "Norte Superior"
    },
    {
        id: "SSN-003",
        localizacao: "Sul Quadrante 2"
    }
];

const server = http.createServer((req, res) => {
    const { method, url } = req;

    console.log(`METODO: ${method} : URL ${url}`);

    // method --> Informa o método utilizado na requisição
    // URL --> Informa a rota acessada
    // GET --> PARA A ROTA /STATUS --> Servidor Operacional

    res.setHeader("Content-Type", "application/json");

    if (method === "GET" && url === "/status") {
        console.log("Servidor Operacional.");
        res.writeHead(200, { "content-type": "text/plain" });
        res.end("Servidor Operacional.");
    }

    else if (method === "GET" && url === "/sensores") {
        console.log(`Lista de sensores: ${JSON.stringify(lista_sensores)}.`); // JSON.stringify transforma um dado json em string
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify(lista_sensores));
    }

    else if (method === "POST" && url === "/data") {
        let body = ""; // variável para iniciar concatenação
        req.on('data', chunk => body += chunk.toString());
        // req.on --> quando acontecer "evento"
        // data --> evento
        // chunk --> representa o pedaço da totalidade dos dados
        // body += chunk.toString() --> concatena o conteúdo (string) até completa-lo
        req.on('end', () => {
            // end --> evento
            const novo = { id: Date.now(), ...JSON.parse(body) }; // Date.now() data atual atribuida a propriedade id
            lista_sensores.push(novo);
            res.writeHead(201, { "content-type": "application/json" });
            res.end(JSON.stringify({ status: "success", data: "novo" }));
        })
    }

    else {
        console.log("Rota não encontrada.");
        res.writeHead(404);
        res.end("404 Not Found.");
    }
});

server.listen(PORT, () => {
    console.log(`Servidor rodando em: http://localhost:${PORT}`);
});