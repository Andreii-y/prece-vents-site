import { Router, type IRouter } from "express";
import healthRouter from "./health";
import preregister2027Router from "./preregister2027";
import registrationsRouter from "./registrations";

const router: IRouter = Router();

router.use(healthRouter);
router.use(preregister2027Router);
router.use(registrationsRouter);

export default router;
