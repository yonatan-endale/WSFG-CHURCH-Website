export function SermonVideo({ title, url }: { title: string; url: string }) {
  return (
    <div className="mb-8">
      <div className="aspect-video mb-2">
        <iframe
          width="100%"
          height="315"
          src={url}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
  );
}
