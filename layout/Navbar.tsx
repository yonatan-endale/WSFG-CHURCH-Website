import Link from "next/link";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";

export function Navbar() {
  return (
    <nav className="w-full border-b bg-background fixed top-0 left-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-bold">ChurchName</Link>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <Link href="/" className="px-4 py-2 hover:underline">Home</Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/blog" className="px-4 py-2 hover:underline">Blog</Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/services" className="px-4 py-2 hover:underline">Services</Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/donate" className="px-4 py-2 hover:underline">Donate</Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/get-involved" className="px-4 py-2 hover:underline">Get Involved</Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/sermons" className="px-4 py-2 hover:underline">Sermons</Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </nav>
  );
}
