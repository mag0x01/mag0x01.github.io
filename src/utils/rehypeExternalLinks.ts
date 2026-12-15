// Minimal rehype plugin: open external links (http/https) in a new tab with
// safe rel attributes. Internal/relative links are left untouched.
export function rehypeExternalLinks() {
  return (tree: unknown) => {
    const walk = (node: any) => {
      if (
        node?.type === "element" &&
        node.tagName === "a" &&
        typeof node.properties?.href === "string" &&
        /^https?:\/\//i.test(node.properties.href)
      ) {
        node.properties.target = "_blank";
        node.properties.rel = "noopener noreferrer";
      }
      if (Array.isArray(node?.children)) node.children.forEach(walk);
    };
    walk(tree);
  };
}
