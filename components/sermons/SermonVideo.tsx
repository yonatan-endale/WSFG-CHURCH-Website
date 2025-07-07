export function SermonVideo({ title, url }: { title: string; url: string }) {
  return (
    <div className="min-w-[400px] flex-shrink-0 rounded-lg shadow-md bg-white p-4 hover:shadow-lg transition-shadow">
      <div className="aspect-video w-full mb-2">
        <iframe
          width="100%"
          height="100%"
          src={url}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <h3 className="text-lg font-semibold mb-2 text-center">{title}</h3>
    </div>
  );
}
