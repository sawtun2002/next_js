


export default async function PostDetail({ params }) {
  const posts = await fetch("http://localhost:3000/api/posts").then((res) =>
    res.json()
  );

  const post = posts.find((item) => item.slug == params.slug);

  if (!post) {
    return (
      <section className="max-w-3xl mx-auto border rounded mt-6 p-4">
        <h3>Post not found</h3>
      </section>
    );
  }

  return (
    <section>
      <article className="max-w-3xl mx-auto border rounded mt-6 p-4">
        <h3>{post.title}</h3>
        <p>{post.body}</p>
      </article>
    </section>
  );
}
