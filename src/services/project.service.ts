import { pool } from "../db";

export const createProjectTx = async (name: string, orgId: number) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query(
      "INSERT INTO projects(name, org_id) VALUES($1,$2) RETURNING *",
      [name, orgId]
    );
    await client.query("COMMIT");
    return rows[0];
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
};

export const listProjects = async (
  orgId: number,
  limit: number,
  offset: number
) => {
  const { rows } = await pool.query(
    "SELECT * FROM projects WHERE org_id=$1 ORDER BY id DESC LIMIT $2 OFFSET $3",
    [orgId, limit, offset]
  );
  return rows;
};

export const deleteProject = async (id: number, orgId: number) => {
  await pool.query(
    "DELETE FROM projects WHERE id=$1 AND org_id=$2",
    [id, orgId]
  );
};
