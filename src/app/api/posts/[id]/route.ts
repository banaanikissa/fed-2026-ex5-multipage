import { getPost } from "@/data/queries";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) {
    return Response.json({ message: "Post not found" }, { status: 404 });
  }
  const post = await getPost(id);
  if (!post) {
    return Response.json({ message: "Post not found" }, { status: 404 });
  }
  return Response.json(post);
}
