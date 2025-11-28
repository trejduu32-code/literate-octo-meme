import { Menu, QrCode } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-[#121212] border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3 flex justify-between items-center h-16">
        {/* Logo */}
        <div className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">
          <QrCode className="text-orange-500" />
          <span>QR Master</span>
        </div>

        {/* Navigation menu - hidden on mobile, shown on larger screens */}
        <div className="hidden sm:flex space-x-4 lg:space-x-8 items-center">
          <button className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
            Generator
          </button>
          <button className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
            Features
          </button>
          <button className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
            FAQ
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 sm:hidden">
          <button className="p-1 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
