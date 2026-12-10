import Link from "next/link";
import { getAllPosts, getFilteredPosts } from "@/data/queries";

export async function PostList({ criteria }: { criteria: string | undefined }) {
  const posts = criteria
    ? await getFilteredPosts(criteria)
    : await getAllPosts();

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          <Link href={`/posts/${post.id}`}>{post.title}</Link>
          <p>{post.description}</p>
        </li>
      ))}
    </ul>
  );
}
