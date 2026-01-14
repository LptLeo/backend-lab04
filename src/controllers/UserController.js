import { userService } from "../services/UserService.js";

class UserController {
    constructor(userService) {
        this.service = userService;
    }

    getUsers = async (req, res) => {
        const usuarios = await this.service.getAllUsers();

        try {
            res.status(200).json({ status: "success", data: usuarios });
        } catch (error) {
            res.status(500).json({ status: "fail", message: "Erro interno." })
        }

    }

    createUser = async (req, res) => {
        try {
            const body = req.body;
            const novoUsuario = await this.service.createUser(body);

            res.status(201).json({ status: "success", data: novoUsuario });
        } catch (error) {
            res.status(500).json({ status: "fail", message: "Erro interno." });
        }
    }

    updateUser = async (req, res) => {
        try {
            const id = req.params.id;
            const body = req.body;

            this.service.updateUser(id, body);

            res.status(200).json({ status: "success", data: body });
        } catch (error) {
            res.status(500).json({ status: "fail", message: "Erro interno." });
        }
    };

    deleteUser = async (req, res) => {
        try {
            const id = req.params.id;

            this.service.deleteUser(id);

            res.status(200).json({ status: "success", message: "Usuário deletado com sucesso." });
        } catch (error) {
            res.status(500).json({ status: "fail", message: "Erro interno." });
        }
    }
}

export const userController = new UserController(userService);