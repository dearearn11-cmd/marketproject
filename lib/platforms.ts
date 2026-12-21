export type Platform = {
  name: string;
  slug: string;
  accent: string;
  categories: string[];
};

export const platforms: Platform[] = [
  {
    name: "Minecraft",
    slug: "minecraft",
    accent: "#72a84a",
    categories: ["Plugins", "Server Setups", "Builds", "Configurations", "Skripts", "Mods", "Modpacks", "Graphics", "Textures", "Models", "Resource Packs", "Server Software", "Other"],
  },
  { name: "Roblox", slug: "roblox", accent: "#e14b4b", categories: ["Scripts", "Game Templates", "Game Setups", "Maps", "Models", "Vehicles", "Clothing", "Graphics and UI", "Animations", "VFX", "Audio", "Other"] },
  { name: "Fortnite", slug: "fortnite", accent: "#4b84e1", categories: ["Game Templates", "Verse Scripts", "Prefabs", "Builds", "Models", "Materials", "Textures", "VFX", "Animations", "UI", "Audio", "Other"] },
  { name: "Discord", slug: "discord", accent: "#5865f2", categories: ["Bots", "Bot Source Code", "Templates", "Server Setups", "Graphics", "Automation", "Other"] },
  { name: "Garry's Mod", slug: "garrys-mod", accent: "#d99b38", categories: ["Scripts", "Gamemodes", "Maps", "Models", "Graphics", "Other"] },
  { name: "Hytale", slug: "hytale", accent: "#b57a50", categories: ["Plugins", "Server Setups", "Builds", "Configurations", "Data Assets", "Models", "Graphics", "Textures", "Audio", "Other"] },
  { name: "Gaming Websites and Tools", slug: "gaming-websites-and-tools", accent: "#8b5cf6", categories: ["Website Templates", "Storefront Templates", "Server Panels", "Dashboards", "Hosting Tools", "Game Server Integrations", "Themes", "Plugins", "Other"] },
  { name: "Other", slug: "other", accent: "#64748b", categories: ["Miscellaneous"] },
];

export function slugify(value: string) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function getPlatform(slug: string) {
  return platforms.find((platform) => platform.slug === slug);
}
