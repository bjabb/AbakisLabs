export function Footer() {
  const currentDate = new Date().toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p data-testid="text-copyright">
            © {new Date().getFullYear()} Data Science Portfolio. All rights reserved.
          </p>
          <p data-testid="text-last-updated">
            Last updated: {currentDate} • More features in development
          </p>
        </div>
      </div>
    </footer>
  );
}
