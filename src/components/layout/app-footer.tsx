export function AppFooter() {
  return (
    <footer className="mt-8 border-t-2 border-border bg-bg-soft px-4 py-5 text-sm md:px-8">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display font-bold">IBOY TIKTOK INTELLIGENCE</p>
          <p className="text-ink-muted">Understand Public Trends. Powered by Gemini.</p>
        </div>
        <div className="text-ink-muted">
          <p>
            Developed by <span className="font-semibold text-ink">Bayu</span> · TikTok{" "}
            <span className="font-semibold text-ink">@xiao_bayu</span>
          </p>
          <a
            href="https://whatsapp.com/channel/0029VbDBvM5DOQIeIJOUIz2a"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline decoration-2 underline-offset-2"
          >
            WhatsApp Channel
          </a>
        </div>
      </div>
    </footer>
  );
}
