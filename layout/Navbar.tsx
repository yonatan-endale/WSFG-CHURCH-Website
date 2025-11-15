"use client";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const components = [
  {
    title: "Mission",
    href: "/mission",
    description: "Explore our worship Mission and community events.",
  },
  {
    title: "Donate",
    href: "/donate",
    description: "Support our mission through donations.",
  },
  {
    title: "Get Involved",
    href: "/get-involved",
    description: "Join our volunteer programs and small groups.",
  },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 px-4 transition-all duration-300 ${
        scrolled
          ? "bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/40 shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between relative py-2">
        {/* Logo - Left side */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.webp"
            alt="በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ"
            width={500}
            height={100}
            className="h-12 w-auto transition-all duration-300"
          />
          <div
            className={`text-md font-semibold transition-all duration-300 pt-1 ${
              scrolled ? "text-foreground" : "text-white"
            }`}
          >
            <div>በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ</div>
            <div>ወጂ ሰሚት አጥቢያ</div>
          </div>
        </Link>

        {/* Desktop Navigation - Centered */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={
                    scrolled
                      ? ""
                      : "bg-transparent text-white hover:bg-white/10 data-[state=open]:bg-white/10"
                  }
                >
                  Explore
                </NavigationMenuTrigger>
                <NavigationMenuContent className="overflow-hidden">
                  <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-6 no-underline outline-hidden select-none focus:shadow-md"
                          href="/services"
                        >
                          <div className="mt-4 mb-2 text-lg font-medium">
                            Services
                          </div>
                          <p className="text-muted-foreground text-sm leading-tight">
                            Explore our worship services and community events.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    {components.map((c) => (
                      <ListItem key={c.title} href={c.href} title={c.title}>
                        {c.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={`${navigationMenuTriggerStyle()} ${
                    scrolled
                      ? ""
                      : "bg-transparent text-white hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Link href="/sermons">Sermons</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={`${navigationMenuTriggerStyle()} ${
                    scrolled
                      ? ""
                      : "bg-transparent text-white hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Link href="/gallery">Gallery</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={`${navigationMenuTriggerStyle()} ${
                    scrolled
                      ? ""
                      : "bg-transparent text-white hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Link href="/donate">Donate</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={`${navigationMenuTriggerStyle()} ${
                    scrolled
                      ? ""
                      : "bg-transparent text-white hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Link href="/contact">Contact</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Donate Button - Right side */}
        <Link
          href="/donate"
          className="hidden md:flex items-center cursor-pointer"
        >
          <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-6 py-3 cursor-pointer">
            Donate
          </Button>
        </Link>

        {/* Mobile Sheet Trigger */}
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button
              aria-label="Open menu"
              className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md transition-all duration-300 ${
                scrolled
                  ? "border border-border bg-background hover:bg-muted text-foreground"
                  : "border border-white bg-transparent hover:bg-white/20 text-white"
              }`}
            >
              <svg
                className="h-5 w-5"
                stroke="currentColor"
                fill="none"
                strokeWidth={2}
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M3 12h18" />
                <path d="M3 18h18" />
              </svg>
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:fade-in" />
            <Dialog.Content className="fixed right-0 top-0 z-50 h-full w-80 max-w-[85%] bg-background border-l shadow-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right flex flex-col">
              <div className="flex items-center justify-between px-5 py-4 border-b">
                <Dialog.Title className="font-semibold text-lg">
                  Menu
                </Dialog.Title>
                <Dialog.Close asChild>
                  <button
                    aria-label="Close"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted"
                  >
                    <svg
                      className="h-5 w-5"
                      stroke="currentColor"
                      fill="none"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </Dialog.Close>
              </div>
              <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
                <MobileLink href="/" onClick={() => setOpen(false)}>
                  Home
                </MobileLink>
                <div className="px-4 pt-4 pb-1 text-xs font-semibold uppercase text-muted-foreground tracking-wide">
                  Explore
                </div>
                <MobileLink href="/services" onClick={() => setOpen(false)}>
                  Services
                </MobileLink>
                {components.map((c) => (
                  <MobileLink
                    key={c.href}
                    href={c.href}
                    onClick={() => setOpen(false)}
                  >
                    {c.title}
                  </MobileLink>
                ))}
                <div className="h-px bg-border my-3" />
                <MobileLink href="/sermons" onClick={() => setOpen(false)}>
                  Sermons
                </MobileLink>
                <MobileLink href="/gallery" onClick={() => setOpen(false)}>
                  Gallery
                </MobileLink>
                <MobileLink href="/donate" onClick={() => setOpen(false)}>
                  Donate
                </MobileLink>
                <MobileLink href="/contact" onClick={() => setOpen(false)}>
                  Contact
                </MobileLink>
              </nav>
              <div className="p-4 border-t text-xs text-muted-foreground">
                © {new Date().getFullYear()} MAAMKC
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </nav>
  );
}

function MobileLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block rounded-md px-4 py-2 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 transition"
    >
      {children}
    </Link>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string; title: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href} className="block p-4 hover:bg-muted rounded-md">
          <div className="text-sm font-medium">{title}</div>
          <p className="text-muted-foreground text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
