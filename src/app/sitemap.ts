import type { MetadataRoute } from "next";
import { getStaticPaths, pathToView } from "../utils/router";
import { canonicalPath, siteUrl } from "./siteMetadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = getStaticPaths().map((slug) => "/" + slug.join("/") + "/");
  const canonicalPaths = paths.filter(
    (path) => path === canonicalPath(pathToView(path)),
  );
  return ["/", ...canonicalPaths].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
