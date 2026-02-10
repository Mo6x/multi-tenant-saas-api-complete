import { pool } from "../db";

export const createOrg = async (name: string) => {
  const { rows } = await pool.query(
    "INSERT INTO organizations(name) VALUES($1) RETURNING *",
    [name]
  );
  return rows[0];
};

export const getOrgById = async (id: number) => {
  const { rows } = await pool.query(
    "SELECT * FROM organizations WHERE id=$1",
    [id]
  );
  return rows[0];
};
