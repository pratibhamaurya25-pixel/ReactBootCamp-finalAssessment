export default async function fetchFeedLoader() {
  const res = await fetch("https://dummyjson.com/posts");
  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }
  const posts = await res.json();

  return posts;
}

export async function getPosts({ pageParam = 0 }) {
  const limit = 5;

  const res = await fetch(
    `https://dummyjson.com/posts?limit=${limit}&skip=${pageParam}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}