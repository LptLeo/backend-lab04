import { readUserFile, writeUserFile } from "../utils/userFile.js";

class UserService {
    async getAllUsers() {
        const usuarios = await readUserFile();

        return usuarios;
    }

    async createUser(data) {
        try {
            const usuarios = await this.getAllUsers();

            const { email, senha } = data;

            if (!usuarios.find(usuario => usuario.email == email)) {
                if (senha.length >= 6) {
                    const novoUsuario = {
                        id: crypto.randomUUID(),
                        email: email,
                        senha: senha
                    }

                    usuarios.push(novoUsuario);
                    writeUserFile(usuarios);

                    return novoUsuario;
                } else {
                    throw new Error("A senha deve ter ao menos seis caracteres.");
                }
            } else {
                throw new Error("Este email já existe.");
            }

        } catch (error) {
            console.log(error.message);
            throw new Error("Não foi possível acessar o serviço de criação de usuários.");
        }
    }

    async updateUser(id, data) {
        const usuarios = await this.getAllUsers();
        const index = usuarios.findIndex(usuario => usuario.id == id);
        const { email, senha } = data;

        const newData = {};

        if (email) newData.email = email;
        if (senha) newData.senha = senha;

        usuarios[index] = { ...usuarios[index], ...newData };

        writeUserFile(usuarios);
    }

    async deleteUser(id) {
        const usuarios = await this.getAllUsers();
        const index = usuarios.findIndex(usuario => usuario.id == id);

        usuarios.splice(index, 1);

        await writeUserFile(usuarios);
    }
}

export const userService = new UserService();