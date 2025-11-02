
export default function Footer(){
  return (
    <footer className="border-t border-white/10 mt-16">
      <div className="container flex items-center justify-between py-8">
        <p>© {new Date().getFullYear()} Enerjettix • Get.Fit</p>
        <nav className="flex gap-4">
          <a href="#top">Back to top</a>
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
        </nav>
      </div>
    </footer>
  );
}
