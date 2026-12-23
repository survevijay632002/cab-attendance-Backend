import z from "zod";

export const createRolevalidate = z.object({
  roleId: z.string(),
  roleName: z.string(),
  roleType: z.string(),
});
