import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://mag0x01.github.io/",
    title: "mag0x01",
    description:
      "Offensive security & AI research — notes from the offensive side.",
    author: "mag0x01",
    profile: "https://securired.com",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "Europe/Bucharest",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 5,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/mag0x01/mag0x01.github.io/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  // TODO: fill in a real contact email / add linkedin, x, etc. Icon names must
  // exist in src/assets/icons/socials (github, linkedin, mail, x, ...).
  socials: [
    { name: "github", url: "https://github.com/mag0x01" },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/vasile-fetcu-80b313185/",
    },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/sharing/share-offsite/?url=",
    },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
