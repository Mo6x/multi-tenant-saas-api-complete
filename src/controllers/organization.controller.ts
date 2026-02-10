import { Request, Response } from "express";
import * as service from "../services/organization.service";

export const create = async (req: Request, res: Response) => {
  const org = await service.createOrg(req.body.name);
  res.status(201).json(org);
};

export const getById = async (req: Request, res: Response) => {
  const org = await service.getOrgById(Number(req.params.id));
  if (!org) return res.status(404).json({ message: "Not found" });
  res.json(org);
};
