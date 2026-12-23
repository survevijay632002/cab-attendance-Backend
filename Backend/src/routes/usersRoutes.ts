import { Router } from "express";
import {
  createUser,
  getAllListview,
  login,
} from "../controllers/userController";

const router = Router();

router.post("/create/user", createUser);
router.get("/getlistview", getAllListview);
router.post("/login", login);

export const UserRoute = router;
export default UserRoute;
