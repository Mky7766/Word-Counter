import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CircleUser, Menu, Feather } from 'lucide-react';
import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';

const Header = () => {
  return (
    <header className="sticky top-0 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 md:px-6 z-50">
      <div className="flex items-center gap-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shrink-0 md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>
                  <Link
                    href="/"
                    className="flex items-center gap-2 text-lg font-semibold"
                  >
                    <Feather className="h-6 w-6 text-accent" />
                    <span>Word Counter</span>
                  </Link>
              </SheetTitle>
            </SheetHeader>
            <nav className="grid gap-6 text-lg font-medium mt-4">
              <Link href="/" className="hover:text-foreground">
                Word Counter
              </Link>
              <Link href="/hindi-word-counter" className="text-muted-foreground hover:text-foreground">
                Hindi Word Counter
              </Link>
              <Link href="/about" className="text-muted-foreground hover:text-foreground">
                About Us
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
        <div className="flex items-center gap-2">
            <Link
                href="/"
                className="flex items-center gap-2 text-lg font-semibold"
            >
                <Feather className="h-6 w-6 text-accent" />
                <span className="sr-only">Word Counter</span>
            </Link>
        </div>
        <nav className="hidden md:flex md:items-center md:gap-5 ml-4">
            <Link
                href="/"
                className="text-foreground transition-colors hover:text-foreground"
            >
            Word Counter
            </Link>
            <Link
                href="/hindi-word-counter"
                className="text-muted-foreground transition-colors hover:text-foreground"
            >
            Hindi Word Counter
            </Link>
            <Link
                href="/about"
                className="text-muted-foreground transition-colors hover:text-foreground"
            >
            About Us
            </Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="icon" className="rounded-full">
              <CircleUser className="h-5 w-5" />
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;
