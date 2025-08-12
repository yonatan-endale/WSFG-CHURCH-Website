import { SermonVideo } from "@/components/sermons";

const categorizedSermons = {
  "Sunday Sermons": [
    { title: "Sunday Worship - July 6, 2025", url: "https://www.youtube.com/embed/hMAC7soSFKo?si=Y6hfJkYwgsXDhM4U" },
    { title: "Sunday Worship - July 7, 2025", url: "https://www.youtube.com/embed/HSOS5pVNHrQ?si=QJL7IFYSgxpvvqPj" },
    { title: "Sunday Worship - July 8, 2025", url: "https://www.youtube.com/embed/BLwGzH60ikw?si=ADMqSWkAUV_I3_Jg" },
    { title: "Sunday Worship - July 9, 2025", url: "https://www.youtube.com/embed/GiqPdIiYSlg?si=qR8z6LTxlm3YgLJn" },
    { title: "Sunday Worship - June 30, 2025", url: "https://www.youtube.com/embed/ERF2Lr1EK98?si=BBM8hvnd7kGjrI6A" },
  ],
  "Youth Night": [
    { title: "Youth Night - July 1, 2025", url: "https://www.youtube.com/embed/hMAC7soSFKo?si=Y6hfJkYwgsXDhM4U" },
    { title: "Youth Night - July 3, 2025", url: "https://www.youtube.com/embed/HSOS5pVNHrQ?si=QJL7IFYSgxpvvqPj" },
    { title: "Youth Night - July 7, 2025", url: "https://www.youtube.com/embed/BLwGzH60ikw?si=ADMqSWkAUV_I3_Jg" },
    { title: "Youth Night - July 6, 2025", url: "https://www.youtube.com/embed/GiqPdIiYSlg?si=qR8z6LTxlm3YgLJn" },
    { title: "Youth Night - June 30, 2025", url: "https://www.youtube.com/embed/ERF2Lr1EK98?si=BBM8hvnd7kGjrI6A" },
  ],
};

export default function SermonsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white py-16">
        <div className="container mx-auto text-center px-4">
          <div className="inline-flex items-center gap-2 bg-primary/20 rounded-full px-4 py-2 mb-4">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium">WATCH & LEARN</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Sermons & Messages
          </h1>

          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Watch our latest sermons and be inspired by God&apos;s word. Join us on our spiritual journey of faith and growth.
          </p>
        </div>
      </div>

      {/* Sermons Content */}
      <div className="container mx-auto py-12 px-4 max-w-7xl">
        <div className="space-y-12">
          {Object.entries(categorizedSermons).map(([category, sermons]) => (
            <section key={category} className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 px-6 py-2 bg-white rounded-full shadow-md border-2 border-blue-200">
                  {category}
                </h2>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
              </div>

              <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-track-blue-100 scrollbar-thumb-blue-300 scrollbar-thumb-rounded-full">
                {sermons.map((sermon) => (
                  <SermonVideo key={sermon.title} title={sermon.title} url={sermon.url} />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-200 max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Join Us for Live Services
            </h3>

            <p className="text-gray-600 mb-6">
              Experience our worship services in person every Sunday at 10:00 AM and Wednesday at 7:00 PM.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-primary/90 text-white rounded-lg hover:bg-primary transition-colors font-medium">
                Visit Us
              </button>
              <button className="px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium">
                Subscribe for Updates
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
