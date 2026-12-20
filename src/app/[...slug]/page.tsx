import type { Metadata } from "next";
import App from "../../App";
import { getStaticPaths, pathToView } from "../../utils/router";
import { metadataForView } from "../siteMetadata";

type RouteProps = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getStaticPaths().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  return metadataForView(pathToView("/" + slug.join("/")));
}

export default async function SitePage({ params }: RouteProps) {
  const { slug } = await params;
  return <App currentView={pathToView("/" + slug.join("/"))} />;
}
