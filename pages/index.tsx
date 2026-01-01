import Link from "next/link";
import styles from "../styles/Home.module.css";

interface Post {
  id: number;
  title: string;
  body: string;
}

interface HomeProps {
  posts: Post[];
}

export async function getStaticProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data: Post[] = await res.json();

  return {
    props: { posts: data.slice(0, 5) },
  };
}

export default function Home({ posts }: HomeProps) {
  return (
    <main className={styles.container}>
      <h1>Simple Blog</h1>

      {posts.map((post) => (
        <div key={post.id} className={styles.post}>
          <Link href={`/posts/${post.id}`} className={styles.postTitle}>
            {post.title}
          </Link>
          <p className={styles.postBody}>{post.body.substring(0, 100)}...</p>
        </div>
      ))}
    </main>
  );
}
