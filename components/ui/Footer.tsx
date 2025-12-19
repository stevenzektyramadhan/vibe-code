export function Footer() {
  return (
    <footer className="glass-panel border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-gradient mb-4">Edukasi Saham</h3>
            <p className="text-gray-400 max-w-sm">
              Platform pembelajaran investasi saham #1 di Indonesia dengan simulasi berbasis AI dan kurikulum terstruktur.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Kurikulum</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Simulasi AI</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Kamus Saham</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Berita Terkini</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/10 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Edukasi Saham. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
