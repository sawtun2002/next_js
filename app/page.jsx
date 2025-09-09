import Link from "next/link"

export default async function Home () {
const posts = await fetch('http://localhost:3000/api/posts').then(res => 
  res.json())
  console.log({posts})
 return (
    <main> 
      <section >

        <div className="container mx-auto">
          <h2 className="text-center">User Posts</h2>
          <ul className="max-w-3xl gap-2">
            {posts.map((post) => (
              <article className="text-center" key={post.slug}>
                <Link href={`/posts/${post.slug}`}>
                  <h3>{post.title}</h3>
                </Link>
                
              </article>
            ))}
          </ul>
          
        </div>
        
      </section>
    </main>
 )
};