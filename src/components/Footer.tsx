function Footer() {
  return (
    <footer className="bg-zinc-950 py-12 text-center border-t border-yellow-400/10">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex justify-center gap-12 mb-6">
          <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors font-medium">
            Política de Privacidade
          </a>
          <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors font-medium">
            Termos de Uso
          </a>
          <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors font-medium">
            Contato
          </a>
        </div>
        <p className="text-gray-500">&copy; 2025 Cura do Sono - Todos os direitos reservados</p>
      </div>
    </footer>
  );
}

export default Footer;
