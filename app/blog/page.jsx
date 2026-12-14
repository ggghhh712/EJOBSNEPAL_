import PageHero from "../../components/PageHero";
import { S, posts } from "../../data/content";

export const metadata = { title: "Blog - E-Jobs Nepal" };
export const revalidate = 3600;

const PLACEHOLDER = "/images/blog-placeholder.svg";

// Posts without a featured image used to render with no picture. Try, in order:
// featured image -> SEO (og) image -> first image in the post body -> the post page's og:image -> placeholder.
async function imageFor(p) {
  const featured = p._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  if (featured) return featured;
  const og = p.yoast_head_json?.og_image?.[0]?.url || p.rank_math_og_image;
  if (og) return og;
  const inBody = p.content?.rendered?.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
  if (inBody) return inBody;
  try {
    const html = await (await fetch(p.link, { next: { revalidate: 3600 } })).text();
    const m = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    if (m) return m[1];
  } catch {}
  return PLACEHOLDER;
}

async function getPosts() {
  try {
    const res = await fetch(`${S}/wp-json/wp/v2/posts?per_page=100&_embed`);
    if (res.ok) {
      const data = await res.json();
      return await Promise.all(data.map(async (p) => ({ title: p.title.rendered, url: p.link, image: await imageFor(p) })));
    }
  } catch {}
  return posts.map(([title, path], i) => ({ title, url: S + path, image: `/images/blog-${i + 1}.png` }));
}

export default async function Blog() {
  const list = await getPosts();
  return (
    <>
      <PageHero image="why.jpg" title="Recent News Articles" text="Career guides, salary insights, hiring advice, and industry updates from our team." />
      <section className="tint">
        <div className="grid">
          {list.map((post) => (
            <a key={post.url} href={post.url} className="card">
              <img src={post.image} alt="" loading="lazy" />
              <h3 dangerouslySetInnerHTML={{ __html: post.title }} />
              Read More
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
