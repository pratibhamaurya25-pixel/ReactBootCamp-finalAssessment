import { createPost } from "./api/api";
import { redirect } from "react-router-dom";
import { queryClient } from "./queryClient";

export async function createPostAction({ request }) {
  const formData = await request.formData();
  const text = formData.get("post");

  if (typeof text !== "string" || !text.trim()) {
    throw new Error("Post cannot be empty");
  }

  const createdPost = await createPost(text);
  const normalizedText = text.trim();
  const newPost = {
    id: createdPost.id,
    title: normalizedText.slice(0, 40) || "New Post",
    body: normalizedText,
    userId: createdPost.userId ?? 1,
  };

  await queryClient.cancelQueries({ queryKey: ["posts"] });

  queryClient.setQueryData(["posts"], (oldData) => {
    if (!oldData?.pages?.length) {
      return {
        pages: [{ posts: [newPost], total: 1, skip: 0, limit: 5 }],
        pageParams: [0],
      };
    }

    return {
      ...oldData,
      pages: oldData.pages.map((page, index) =>
        index === 0 ? { ...page, posts: [newPost, ...page.posts] } : page
      ),
    };
  });

  return redirect("/");
}
