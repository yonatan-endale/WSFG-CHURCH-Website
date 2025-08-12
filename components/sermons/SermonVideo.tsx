export function SermonVideo({ title, url }: { title: string; url: string }) {
  return (
    <div className="group min-w-[350px] flex-shrink-0 bg-gradient-to-br from-primary/10 to-primary/20 backdrop-blur-sm border-2 border-primary/30 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
      <div className="relative">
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
      </div>
      
      <div className="p-4 space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span className="text-xs text-muted-foreground font-medium">SERMON</span>
        </div>
        
        <h3 className="text-lg font-bold text-foreground group-hover:text-foreground transition-colors line-clamp-2">
          {title}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Watch Now</span>
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
