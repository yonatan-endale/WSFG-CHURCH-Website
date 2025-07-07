import { SermonVideo } from "@/components/sermons";

const categorizedSermons = {
  "Sunday Sermons": [
    { title: "Sunday Worship - July 6, 2025", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { title: "Sunday Worship - June 30, 2025", url: "https://www.youtube.com/embed/example1" },
  ],
  "Youth Night": [
    { title: "Youth Night - June 29, 2025", url: "https://www.youtube.com/embed/9bZkp7q19f0" },
    { title: "Youth Night - June 22, 2025", url: "https://www.youtube.com/embed/example2" },
  ],
};

export default function SermonsPage() {
  return (
    <main className="container mx-auto py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Sermons</h1>
      <div className="space-y-8">
        {Object.entries(categorizedSermons).map(([category, sermons]) => (
          <section key={category}>
            <h2 className="text-2xl font-semibold mb-4">{category}</h2>
            <div className="flex space-x-4 overflow-x-auto scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-muted">
              {sermons.map((sermon) => (
                <SermonVideo key={sermon.title} title={sermon.title} url={sermon.url} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
