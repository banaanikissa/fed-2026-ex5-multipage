"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getAllPosts, getFilteredPosts } from "@/data/queries";
import { Loading } from "./Loading";
import { ErrorAlert } from "./ErrorAlert";

export function PostList({ criteria }: { criteria: string | undefined }) {
  const {
    data: posts,
    isPending,
    error,
  } = useQuery({
    queryKey: ["posts", criteria],
    queryFn: () => (criteria ? getFilteredPosts(criteria) : getAllPosts()),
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
