import fs from "node:fs/promises";
import path from "node:path";

import { compileMDX } from "next-mdx-remote/rsc";

import {
  ArchitectureDiagram,
  Callout,
  CodeBlock,
  ProjectGallery,
  ProjectImage,
} from "@/components/mdx";

const contentDirectory = path.join(
  process.cwd(),
  "src/content/project",
);

export async function getProjectContent(slug: string) {
  const filePath = path.join(
    contentDirectory,
    `${slug}.mdx`,
  );

  try {
    const source = await fs.readFile(filePath, "utf8");

    const { content } = await compileMDX({
      source,
      options: {
        parseFrontmatter: false,
      },
      components: {
        ArchitectureDiagram,
        ProjectImage,
        ProjectGallery,
        Callout,
        CodeBlock,
      },
    });

    return content;
  } catch {
    return null;
  }
}