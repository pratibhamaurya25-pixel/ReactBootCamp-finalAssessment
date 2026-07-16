import { useLoaderData } from "react-router-dom";
import { useInfiniteQuery } from "@tanstack/react-query";

import { createPost } from "../api/api";
import { getPosts } from "../api/postApi";
import Post from "../components/Post";
import { Form } from "react-router-dom";

function FeedPage() {
  const user = useLoaderData();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery({
    queryKey: ["posts"],

    queryFn: getPosts,

    initialPageParam: 0,

    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.limit;

      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });

  if (isLoading) {
    return <h2>Loading posts...</h2>;
  }

  if (error) {
    return <h2>Error loading posts.</h2>;
  }

  return (
    <div className="feed-page">
      <h1>Welcome!</h1>

      <Form method="post">
        <textarea name="post" rows={4} placeholder="What's on your mind?" />

        <br />

        <button type="submit">Post</button>
      </Form>

      <h2>Posts</h2>

      {data.pages.map((page) =>
        page.posts.map((post) => <Post key={post.id} post={post} />),
      )}

      {hasNextPage && (
        <button className="load-more" onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? "Loading..." : "Load More"}
        </button>
      )}
    </div>
  );
}

export default FeedPage;
