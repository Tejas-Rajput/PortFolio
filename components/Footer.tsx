export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-6 text-center text-sm text-mute-dim">
        <p>© {new Date().getFullYear()} Tejas Rajput. All rights reserved.</p>
      </div>
    </footer>
  );
}
