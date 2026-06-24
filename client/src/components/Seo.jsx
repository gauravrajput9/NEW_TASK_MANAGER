import { useEffect } from "react";

const ensureMeta = (attr, name) => {
  const selector = `meta[${attr}="${name}"]`;
  let tag = document.head.querySelector(selector);

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }

  return tag;
};

export default function Seo({
  title,
  description,
  path = "/",
  image = "/logo.svg",
}) {
  useEffect(() => {
    if (title) {
      document.title = `${title} | TaskFlow`;
    }

    if (description) {
      ensureMeta("name", "description").setAttribute("content", description);
      ensureMeta("property", "og:description").setAttribute("content", description);
      ensureMeta("name", "twitter:description").setAttribute("content", description);
    }

    if (title) {
      ensureMeta("property", "og:title").setAttribute("content", title);
      ensureMeta("name", "twitter:title").setAttribute("content", title);
    }

    ensureMeta("property", "og:image").setAttribute("content", image);
    ensureMeta("name", "twitter:image").setAttribute("content", image);
    ensureMeta("property", "og:url").setAttribute("content", path);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = new URL(path, window.location.origin).toString();
  }, [title, description, path, image]);

  return null;
}
