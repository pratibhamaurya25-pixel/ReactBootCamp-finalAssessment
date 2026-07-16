export async function createPost(text) {
  const response = await fetch("https://dummyjson.com/posts/add", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      body: text,
      userId: 1,
    }),
  });

  if (!response.ok) {
    throw new Error("Unable to create post");
  }

  return response.json();
}