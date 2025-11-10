import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 md:px-6 py-6 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-sm text-muted-foreground text-center sm:text-left">
          © {new Date().getFullYear()} Persistent Word Counter. All rights reserved.
        </p>
        <nav className="flex gap-4 sm:gap-6 mt-4 sm:mt-0">
          <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-foreground">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="text-sm text-muted-foreground hover:text-foreground">
            Terms & Conditions
          </Link>
          <Link href="/cookie-policy" className="text-sm text-muted-foreground hover:text-foreground">
            Cookie Policy
          </Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
