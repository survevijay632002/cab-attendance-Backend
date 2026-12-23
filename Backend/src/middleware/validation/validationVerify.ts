import { string, z, ZodIssueCode } from "zod";

export const validationVerify = async <T extends z.ZodTypeAny>(
  schema: T,
  data: unknown,
): Promise<
  { success: true; data: z.infer<T> } | { success: false; error: string[] }
> => {
  const result = schema.safeParse(data);

  if (!result.success) {
    const error: string[] = [];

    result.error.issues.forEach((issue) => {
      if (issue.code === ZodIssueCode.unrecognized_keys) {
        issue.keys.forEach((key) => {
          error.push(`${key} is not allowed`);
        });
        return;
      }
      // 🔹 normal validation errors
      const path = issue.path.join(".") || "value";
      error.push(`${path} ${issue.message}`);
    });

    return {
      success: false,
      error,
    };
  }

  return {
    success: true,
    data: result.data,
  };
};
