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
                  <a
                    href="#"
                    className="flex items-center gap-2 text-lg font-semibold"
                  >
                    <Feather className="h-6 w-6 text-accent" />
                    <span>Word Counter</span>
                  </a>
              </SheetTitle>
            </SheetHeader>
            <nav className="grid gap-6 text-lg font-medium mt-4">
              <a href="#" className="hover:text-foreground">
                Word Counter
              </a>
            </nav>
          </SheetContent>
        </Sheet>
        <nav className="hidden md:flex md:items-center md:gap-5">
            <a
            href="#"
            className="flex items-center gap-2 text-lg font-semibold md:text-base"
            >
            <Feather className="h-6 w-6 text-accent" />
            <span className="sr-only">Word Counter</span>
            </a>
            <a
            href="#"
            className="text-foreground transition-colors hover:text-foreground"
            >
            Word Counter
            </a>
        </nav>
        <a
            href="#"
            className="flex items-center gap-2 text-lg font-semibold md:hidden"
        >
            <Feather className="h-6 w-6 text-accent" />
            <span className="sr-only">Word Counter</span>
        </a>
      </div>

      <div className="flex items-center gap-4">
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
