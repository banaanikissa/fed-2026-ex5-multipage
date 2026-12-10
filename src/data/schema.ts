import { z } from "zod";

export const postSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
});
export const postsSchema = z.array(postSchema);

export type Post = z.infer<typeof postSchema>;
