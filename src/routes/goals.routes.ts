import { Router } from "express";
import * as ctrl from "../controllers/goals.controller";
import { createGoalSchema, updateGoalSchema } from "../validators/goals.schema";
import Joi from "joi";

const router = Router();

function validate(schema: Joi.ObjectSchema) {
  return (req: any, _res: any, next: any) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) return next({ status: 400, message: error.message });
    req.body = value;
    next();
  };
}

router.post("/", validate(createGoalSchema), ctrl.createGoal);
router.get("/", ctrl.listGoals);
router.put("/:id", validate(updateGoalSchema), ctrl.updateGoal);
router.delete("/:id", ctrl.deleteGoal);

export default router;
