import { SermonVideo } from "@/components/sermons";

const sermons = [
  { title: "Sunday Worship - July 6, 2025", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { title: "Youth Night - June 29, 2025", url: "https://www.youtube.com/embed/9bZkp7q19f0" },
];

export default function SermonsPage() {
  return (
    <main className="container mx-auto py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Sermons</h1>
      {sermons.map((sermon) => (
        <SermonVideo key={sermon.title} title={sermon.title} url={sermon.url} />
      ))}
    </main>
  );
}
