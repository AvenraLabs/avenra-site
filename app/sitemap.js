const siteUrl = "https://avenra.org";

export default function sitemap() {
  return [...["", "/about", "/contact", "/product", "/services", "/privacy", "/terms"].map(
    (path) => ({
      url: `${siteUrl}${path}`,
      lastModified: new Date(),
    })
  ), { url: "https://www.avenra.org/blog/excel-whatsapp-custom-app", lastModified: new Date("2026-12-30") }];
}
