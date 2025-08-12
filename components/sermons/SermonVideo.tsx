export function SermonVideo({ title, url }: { title: string; url: string }) {
  // Extract YouTube video ID from embed URL
  const getYouTubeWatchUrl = (embedUrl: string) => {
    const videoIdMatch = embedUrl.match(/\/embed\/([^?]+)/);
    if (videoIdMatch) {
      return `https://www.youtube.com/watch?v=${videoIdMatch[1]}`;
    }
    return embedUrl; // fallback to original URL
  };

  const watchUrl = getYouTubeWatchUrl(url);

  return (
    <a 
      href={watchUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group min-w-[350px] flex-shrink-0 bg-gradient-to-br from-primary/10 to-primary/20 backdrop-blur-sm border-2 border-primary/30 rounded-xl hover:shadow-xl transition-all duration-300 cursor-pointer block"
    >
      <div className="relative overflow-hidden">
        <div className="aspect-video w-full">
          <iframe
            width="100%"
            height="100%"
            src={url}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-t-xl"
          ></iframe>
        </div>
        
        {/* Overlay gradient for better text readability */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
        
        {/* Sliding hover effect overlay */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-primary/80 via-primary/60 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out flex items-end justify-center pb-4">
          <div className="flex items-center gap-2 text-white">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">Play Video</span>
          </div>
        </div>
      </div>
      
      <div className="p-4 space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span className="text-xs text-muted-foreground font-medium">SERMON</span>
        </div>
        
        <h3 className="text-lg font-bold text-foreground group-hover:text-foreground transition-colors line-clamp-2">
          {title}
        </h3>
        
        {/* Sliding underline animation */}
        <div className="relative overflow-hidden">
          <div className="h-0.5 w-full bg-gray-200"></div>
          <div className="absolute top-0 h-0.5 w-full bg-gradient-to-r from-primary to-primary/70 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>
        </div>
        
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Watch Now</span>
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>
    </a>
  );
}
