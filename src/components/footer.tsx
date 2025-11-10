const Footer = () => {
  return (
    <footer className="flex items-center justify-center h-16 border-t bg-background px-4 md:px-6">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Persistent Word Counter. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
