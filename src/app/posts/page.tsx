import { Suspense } from "react";
import { PostList } from "@/components/PostList";

type SearchParams = Promise<{
  criteria?: string | string[];
}>;

export default function Posts({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main>
      <Suspense fallback={<p>Loading posts...</p>}>
        <PostsContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function PostsContent({ searchParams }: { searchParams: SearchParams }) {
  const criteria = (await searchParams).criteria;
  if (Array.isArray(criteria)) {
    return (
      <>
        <h2>Invalid search</h2>
        <p>Please provide only one search criterion.</p>
      </>
    );
  }
  const trimmedCriteria = criteria?.trim();
  const heading = trimmedCriteria ? `Posts for ${trimmedCriteria}` : "Posts";

  return (
    <>
      <h2>{heading}</h2>
      <PostList criteria={trimmedCriteria} />
    </>
  );
}
