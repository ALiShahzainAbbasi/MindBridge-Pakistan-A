const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground/95 text-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-3">MindBridge Pakistan</h3>
            <p className="text-background/80 max-w-md">
              Supporting student mental health across Pakistan with free, confidential counselling and community programs.
            </p>
          </div>
          
          <div className="flex flex-col md:items-end space-y-4">
            <nav className="flex flex-wrap gap-6">
              <button 
                onClick={() => scrollToSection("what-we-do")}
                className="text-background/80 hover:text-background transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("how-we-help")}
                className="text-background/80 hover:text-background transition-colors"
              >
                Programs
              </button>
              <button 
                onClick={() => scrollToSection("support-cta")}
                className="text-background/80 hover:text-background transition-colors"
              >
                Get Help
              </button>
              <button 
                onClick={() => scrollToSection("support-cta")}
                className="text-background/80 hover:text-background transition-colors"
              >
                Donate
              </button>
            </nav>
            <a 
              href="mailto:support@mindbridge.pk" 
              className="text-background/80 hover:text-background transition-colors"
            >
              support@mindbridge.pk
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-background/20 text-center text-background/60 text-sm">
          © {new Date().getFullYear()} MindBridge Pakistan. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
