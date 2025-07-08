import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import Link from "next/link";

const components = [
  { title: "Mission", href: "/mission", description: "Explore our worship Mission and community events." },
  { title: "Donate", href: "/donate", description: "Support our mission through donations." },
  { title: "Get Involved", href: "/get-involved", description: "Join our volunteer programs and small groups." },
];

export function Navbar() {
  return (
    <nav className="w-full border-b bg-background fixed top-0 left-0 z-50">
      <div className="container mx-auto flex items-center py-4 gap-5">
        <Link href="/" className="text-xl font-bold">ChurchName</Link>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Explore</NavigationMenuTrigger>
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
                  {components.map((component) => (
                    <ListItem key={component.title} href={component.href} title={component.title}>
                      {component.description}
                    </ListItem>
                  ))}

                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/sermons">Sermons</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuLink asChild>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/contact">Contact</Link>
              </NavigationMenuLink>
            </NavigationMenuLink>

          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </nav>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href} className="block p-4 hover:bg-muted rounded-md">
          <div className="text-sm font-medium">{title}</div>
          <p className="text-muted-foreground text-sm leading-snug">{children}</p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
