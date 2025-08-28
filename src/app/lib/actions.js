"use server";

export async function createPost(formData) {
  const title = formData.get("title");
  const content = formData.get("content");

  // Save to database
  // Optionally: revalidate cache or route
}
