import { Suspense } from "react";
import { PostList } from "@/components/PostList";
import { Loading } from "@/components/Loading";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { NewPost } from "@/components/NewPost";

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
      <Suspense fallback={<Loading />}>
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
      <NewPost />
      <Suspense fallback={<Loading />}>
        <ErrorBoundary>
          <PostList criteria={trimmedCriteria} />
        </ErrorBoundary>
      </Suspense>
    </>
  );
}
