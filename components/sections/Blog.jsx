import Reveal from "../Reveal";
import { S, posts } from "../../data/content";

export default function Blog() {
  return (
        <section>
          <h2>Recent News Articles</h2>
          <p>Career guides, salary insights, hiring advice, and industry updates from our team.</p>
          <div className="grid">
            {posts.map(([t, path], i) => (
              <Reveal key={path} delay={i * 80} className="card">
                <a href={S + path}><img src={`/images/blog-${i + 1}.png`} alt="" /><h3>{t}</h3>Read More</a>
              </Reveal>
            ))}
          </div>
        </section>
  );
}
