import type { Metadata } from "next";
import { DIVISIONS, LEADERS, PROJECTS } from "../data/mockData";
import type { PageView } from "../types";
import { viewToPath } from "../utils/router";


export const siteUrl = "https://www.aasceend.com";
export const siteName = "Aasceend Group";
export const siteDescription =
  "Explore Aasceend Group’s projects in Bangladesh, including Purbachal Aasceend Town, Aasceend Green Town, AG Dhaka Town and SOA Resort.";

export function canonicalPath(view: PageView): string {
  const path = viewToPath(view);
  return path === "/" ? path : path + "/";
}

function pageDetails(view: PageView): [string, string] {
  switch (view.type) {
    case "home":
      return [siteName, siteDescription];
    case "about":
      return [
        "About Us",
        "Learn about Aasceend Group, its leadership, mission, vision and values.",
      ];
    case "leader": {
      const leader = LEADERS.find(({ id }) => id === view.leaderId);
      return [leader?.name ?? "Leadership", leader?.title ?? siteDescription];
    }
    case "project": {
      const project = PROJECTS.find(({ id }) => id === view.projectId);
      return [
        project?.name ?? "Projects",
        project?.description || siteDescription,
      ];
    }
    case "division": {
      const division = DIVISIONS.find(({ id }) => id === view.divisionId);
      return [
        division?.name ?? "Sister Concerns",
        division?.subtitle || siteDescription,
      ];
    }
    case "sector":
      return view.sectorId === "hotels-resorts"
        ? [
            "Hotels & Resorts",
            "Explore Aasceend Group’s hotel and resort projects.",
          ]
        : [
            "Real Estate",
            "Explore Aasceend Group’s property and township developments.",
          ];
    case "media":
      if (view.tab === "photos")
        return ["Photo Gallery", "Browse photos from Aasceend Group."];
      if (view.tab === "videos")
        return ["Video Gallery", "Watch videos from Aasceend Group."];
      return [
        "News & Events",
        "Read the latest news and event updates from Aasceend Group.",
      ];
    case "sustainability":
      return view.tab === "csr"
        ? [
            "Corporate Social Responsibility",
            "Learn about Aasceend Group’s community initiatives.",
          ]
        : [
            "Environmental Sustainability",
            "Learn about Aasceend Group’s environmental approach and initiatives.",
          ];
    case "investor":
      return [
        "Investor Information",
        "Find investor information and enquiry options for Aasceend Group.",
      ];
    case "privacy":
      return [
        "Privacy Policy",
        "Read the privacy policy for the Aasceend Group website.",
      ];
    case "accreditations":
      return [
        "Accreditations & Awards",
        "Explore Aasceend Group’s accreditations and awards.",
      ];
    case "contact":
      return [
        "Contact Us",
        "Find contact details for Aasceend Group and get in touch with the team.",
      ];
  }
}

export function metadataForView(view: PageView): Metadata {
  const [name, description] = pageDetails(view);
  const title = view.type === "home" ? siteName : `${name} | ${siteName}`;
  const url = canonicalPath(view);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName, type: "website" },
  };
}
