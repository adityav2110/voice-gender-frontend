export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-20 border-t border-border/50 bg-background/95 backdrop-blur-md">
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-muted-foreground">
        <span>Built by</span>
        <a
          href="https://adityxrai.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-accent transition-colors font-medium"
        >
          adityxrai
        </a>
        <span>and</span>
        <a
          href="https://www.linkedin.com/in/rohan-vashisth-063318223/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-accent transition-colors font-medium"
        >
          rohanvashishth
        </a>
      </div>
    </footer>
  )
}
