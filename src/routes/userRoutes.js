import { Router } from "express";
import { userController } from "../controllers/UserController.js";

const userRouter = Router();

userRouter.get('/user', userController.getUsers);
userRouter.post('/user', userController.createUser);
userRouter.put('/user/:id', userController.updateUser);
userRouter.delete('/user/:id', userController.deleteUser);
// userRouter.get(userController.getUsers);
// userRouter.post(userController.createuser);

export default userRouter;