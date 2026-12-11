import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Morocco Flawless Travel | Luxury Private Morocco Tours" },
      {
        name: "description",
        content:
          "Luxury private Morocco tours from Casablanca for travelers from the USA and Canada. Tailor-made Sahara desert, imperial city, and Atlas Mountain journeys by a locally owned Morocco tour operator.",
      },
      {
        name: "keywords",
        content:
          "Morocco private tours, Morocco private tours from USA, luxury Morocco tours, tours in Morocco, Morocco tailor-made tours, Morocco tour operator, Morocco travel agency, Morocco private tours from Casablanca, tours from Casablanca, luxury private tours in Morocco, Morocco luxury private tours, Morocco B2B tour operator, private group travel Morocco, Flawless Travel Morocco, Flawless Travel",
      },
      { property: "og:title", content: "Morocco Flawless Travel | Luxury Private Morocco Tours" },
      {
        property: "og:description",
        content:
          "Private tailor-made Morocco tours from Casablanca — Sahara desert, imperial cities, and Atlas Mountains designed around you.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content:
          "https://vibe.filesafe.space/1789009789805819909/attachments/637574b9-e1a3-4faa-98fe-021227fdaff0.png",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content:
          "https://vibe.filesafe.space/1789009789805819909/attachments/637574b9-e1a3-4faa-98fe-021227fdaff0.png",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <HomePage />;
}
