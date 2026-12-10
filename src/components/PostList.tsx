"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { postsSchema } from "@/data/schema";
import { Loading } from "./Loading";
import { ErrorAlert } from "./ErrorAlert";

export function PostList({ criteria }: { criteria: string | undefined }) {
  const {
    data: posts,
    isPending,
    error,
  } = useQuery({
    queryKey: ["posts", criteria],
    queryFn: async () => {
      const path = criteria
        ? `/api/posts?criteria=${encodeURIComponent(criteria)}`
        : "/api/posts";
      const response = await fetch(path);
      if (!response.ok) {
        throw new Error("Problem fetching data");
      }
      return postsSchema.parse(await response.json());
    },
  });

  if (isPending) {
    return <Loading />;
  }
  if (error) {
    return <ErrorAlert error={error} />;
  }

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
