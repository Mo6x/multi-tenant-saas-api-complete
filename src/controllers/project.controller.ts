import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import * as service from "../services/project.service";

export const create = async (req: AuthRequest, res: Response) => {
  const project = await service.createProjectTx(req.body.name, req.user!.orgId);
  res.status(201).json(project);
};

export const list = async (req: AuthRequest, res: Response) => {
  const limit = Number(req.query.limit || 10);
  const page = Number(req.query.page || 1);
  const offset = (page - 1) * limit;
  const data = await service.listProjects(req.user!.orgId, limit, offset);
  res.json({ page, limit, data });
};

export const remove = async (req: AuthRequest, res: Response) => {
  await service.deleteProject(Number(req.params.id), req.user!.orgId);
  res.status(204).send();
};
