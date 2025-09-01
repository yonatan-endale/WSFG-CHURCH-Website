export function Footer() {
  return (
    <footer className="w-full relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground">
      {/* Decorative ambient shapes using brand tokens */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-foreground/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      <div className="relative z-10">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Church Info */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4 text-primary-foreground">
                Misrak Addis Ababa Meserete Krestos Church
              </h3>
              <p className="text-primary-foreground/80 mb-6 leading-relaxed">
                A welcoming community where faith, hope, and love come together.
                Join us in worship, fellowship, and service to our community.
              </p>
              <div className="space-y-2 text-primary-foreground/70">
                <div className="flex items-center gap-3">
                  <span className="text-secondary">📍</span>
                  <span>Addis Ababa, Ethiopia</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-secondary">📞</span>
                  <span>+251 11 123 4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-secondary">✉️</span>
                  <span>info@maamkc.org</span>
                </div>
              </div>
            </div>
            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-primary-foreground">Quick Links</h4>
              <ul className="space-y-2">
                {[
                  { href: "/services", label: "Services" },
                  { href: "/sermons", label: "Sermons" },
                  { href: "/mission", label: "Our Mission" },
                  { href: "/get-involved", label: "Get Involved" },
                  { href: "/donate", label: "Donate" },
                  { href: "/contact", label: "Contact" },
                ].map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-primary-foreground/70 hover:text-secondary transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {/* Service Times */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-primary-foreground">Service Times</h4>
              <div className="space-y-3 text-primary-foreground/70">
                <div>
                  <div className="font-medium text-primary-foreground">Sunday Worship</div>
                  <div className="text-sm">10:00 AM</div>
                </div>
                <div>
                  <div className="font-medium text-primary-foreground">Bible Study</div>
                  <div className="text-sm">Wednesday 7:00 PM</div>
                </div>
                <div>
                  <div className="font-medium text-primary-foreground">Youth Group</div>
                  <div className="text-sm">Friday 6:00 PM</div>
                </div>
              </div>
            </div>
          </div>
          {/* Social Media & Copyright */}
          <div className="border-t border-primary-foreground/20 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-primary-foreground/70 text-sm">
                © {new Date().getFullYear()} Misrak Addis Ababa Meserete Krestos Church. All rights reserved.
              </div>
              <div className="flex gap-4">
                {[
                  {
                    href: "https://facebook.com",
                    label: "Facebook",
                    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
                  },
                  {
                    href: "https://twitter.com",
                    label: "Twitter",
                    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                  },
                  {
                    href: "https://instagram.com",
                    label: "Instagram",
                    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
                  },
                  {
                    href: "https://youtube.com",
                    label: "YouTube",
                    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-12 h-12 bg-primary-foreground/10 hover:bg-secondary rounded-xl flex items-center justify-center transition-all duration-300 group border border-primary-foreground/20 hover:border-secondary hover:shadow-lg hover:shadow-secondary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <svg
                      width="24"
                      height="24"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      className="text-primary-foreground/70 group-hover:text-primary-foreground transition-colors"
                    >
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
