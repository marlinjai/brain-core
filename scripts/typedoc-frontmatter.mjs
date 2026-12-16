// @ts-check
/**
 * Gives every generated SDK reference page the front matter the hand-written
 * docs pages carry, so the docs site titles, orders and tags them alike.
 */
import { posix } from "node:path";
import { MarkdownPageEvent } from "typedoc-plugin-markdown";

const BASE = "/brain-core/sdk/reference";

/**
 * TypeDoc links pages relatively (`brain-core.md#apierror`); the docs site
 * serves them under BASE without the .md suffix, so make every link absolute.
 * @param {string} body
 * @param {string} pageUrl
 */
function absoluteLinks(body, pageUrl) {
  return body.replace(
    /\]\((?!https?:|\/|#)([^)\s]+?)\.md(#[^)\s]*)?\)/g,
    (_, target, hash = "") => {
      const resolved = posix.normalize(
        posix.join(posix.dirname(pageUrl), target),
      );
      const path =
        resolved === "index"
          ? BASE
          : `${BASE}/${resolved.replace(/\/index$/, "")}`;
      return `](${path}${hash})`;
    },
  );
}

/** The import path of a module: brain-core-sdk is the package's /sdk entry. */
const importPath = (moduleName) =>
  moduleName === "brain-core-sdk" ? "@marlinjai/brain-core/sdk" : `@marlinjai/${moduleName}`;

/** @param {import('typedoc-plugin-markdown').MarkdownApplication} app */
export function load(app) {
  app.renderer.on(MarkdownPageEvent.END, (page) => {
    const body = page.contents ?? "";
    const isIndex = page.url === "index.md";
    // Module names are plain (brain-core, brain-core-sdk) so page addresses
    // carry no "@" or "/"; titles and headings show the import path.
    const moduleName = (body.match(/^# (.*)$/m)?.[1] ?? page.model.name).trim();
    const title = isIndex ? "SDK reference" : importPath(moduleName);
    const description = isIndex
      ? "Every export of both Brain Core entry points, generated from the source with TypeDoc"
      : `Every export of ${title}, generated from its source with TypeDoc`;
    const frontMatter = [
      "---",
      `title: ${JSON.stringify(title)}`,
      `description: ${JSON.stringify(description)}`,
      `order: ${isIndex ? 1 : 2}`,
      "type: documentation",
      "tags: [brain-core, sdk, reference, generated]",
      "projects: [brain-core]",
      "---",
      "",
      "",
    ].join("\n");
    page.contents =
      frontMatter +
      absoluteLinks(
        isIndex
          ? body
              .replace(/^# .*\n/, "# SDK reference\n")
              .replace(/^- \[(brain-core[^\]]*)\]/gm, (_, name) => `- [${importPath(name)}]`)
          : body.replace(/^# .*\n/, `# ${title}\n`),
        page.url,
      );
  });
}
