import { kitOrder, kitPresets } from "@/lib/kit-presets";

export const worktreeManifest = kitOrder.map((slug, index) => ({
  slug,
  title: kitPresets[slug].title,
  topic: kitPresets[slug].topic,
  styleLabel: kitPresets[slug].styleLabel,
  track: kitPresets[slug].track,
  branch: `codex/${slug}`,
  worktreePath: `.worktrees/${slug}`,
  port: 4100 + index,
}));
