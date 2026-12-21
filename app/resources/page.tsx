import { ResourceCard, type ResourceCardData } from "@/components/resource-card";

const resources: ResourceCardData[] = [
  { id: 1, title: "Nova Permissions", creator: "CipherStudios", platform: "Minecraft", category: "Plugins", rating: 4.9, downloads: "28.4K", price: 12.99, accent: "from-violet-600 to-fuchsia-500" },
  { id: 2, title: "Prism Lobby Config", creator: "Northstar", platform: "Minecraft", category: "Configurations", rating: 4.8, downloads: "16.2K", price: 8.49, accent: "from-cyan-500 to-blue-700" },
  { id: 3, title: "Astra Storefront", creator: "PixelFoundry", platform: "Gaming Websites", category: "Storefront Templates", rating: 5, downloads: "9.8K", price: 49, accent: "from-orange-500 to-pink-600" },
  { id: 4, title: "Queue Optimizer", creator: "Bytecraft", platform: "Roblox", category: "Scripts", rating: 4.7, downloads: "21.1K", price: null, accent: "from-emerald-400 to-teal-700" },
];

export default function ResourcesPage() {
  return (
    <main className="mx-auto min-h-[70vh] max-w-[1440px] px-5 py-12 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">Marketplace</p>
      <h1 className="mt-2 text-4xl font-bold">Resources</h1>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => <ResourceCard key={resource.id} resource={resource} />)}
      </div>
    </main>
  );
}
