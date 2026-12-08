import { getAllPosts } from "lib/blog";

function generateSiteMap() {
  const posts = getAllPosts();
  const blogUrls = posts
    .map(
      (post) => `
     <url>
       <loc>https://charleskasasira.com/blog/${post.slug}</loc>
       <lastmod>${new Date(post.updated).toISOString().split("T")[0]}</lastmod>
     </url>`,
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>https://charleskasasira.com</loc>
     </url>
     <url>
       <loc>https://charleskasasira.com/about</loc>
     </url>
     <url>
       <loc>https://charleskasasira.com/projects</loc>
     </url>
     <url>
       <loc>https://charleskasasira.com/blog</loc>
     </url>
     <url>
       <loc>https://charleskasasira.com/youtube</loc>
     </url>
     ${blogUrls}
   </urlset>
 `;
}

function SiteMap() {
  return null;
}

export async function getServerSideProps({ res }) {
  const sitemap = generateSiteMap();

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}

export default SiteMap;
