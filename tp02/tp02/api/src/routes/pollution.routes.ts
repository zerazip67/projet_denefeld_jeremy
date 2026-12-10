import { Application, Router } from "express";
import signalementsController from "../controllers/signalements.controllers";
import { authenticateToken } from "../middleware/auth.middleware";

export default (app: Application): void => {
  const router = Router();

  router.use(authenticateToken);
  router.get("/", signalementsController.getAll);
  router.get("/:id", signalementsController.getById);
  router.post("/", signalementsController.create);
  router.put("/:id", signalementsController.update);
  router.delete("/:id", signalementsController.remove);

  app.use("/api/pollutions", router);
};
