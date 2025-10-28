import { Request, Response, NextFunction } from "express";
import HealthGoal from "../models/healthGoal.model";

export async function createGoal(req: Request, res: Response, next: NextFunction) {
  try {
    const goal = await HealthGoal.create(req.body);
    res.status(201).json(goal);
  } catch (e) { next(e); }
}

export async function listGoals(_req: Request, res: Response, next: NextFunction) {
  try {
    const goals = await HealthGoal.find().lean();
    res.json(goals);
  } catch (e) { next(e); }
}

export async function updateGoal(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const goal = await HealthGoal.findByIdAndUpdate(id, req.body, { new: true, runValidators: true }).lean();
    if (!goal) return next({ status: 404, message: "Goal not found" });
    res.json(goal);
  } catch (e) { next(e); }
}

export async function deleteGoal(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const deleted = await HealthGoal.findByIdAndDelete(id).lean();
    if (!deleted) return next({ status: 404, message: "Goal not found" });
    res.status(204).send();
  } catch (e) { next(e); }
}
