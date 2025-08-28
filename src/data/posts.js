export const getPosts = async () => {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=20"
  );
  if (!res.ok) throw new Error("Failed to fetch posts");
  const posts = await res.json();
  return posts;
};
