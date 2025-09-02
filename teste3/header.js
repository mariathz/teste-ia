import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ChefHat, Menu, X, AlertTriangle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useSafety } from '../contexts/SafetyContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const { quickExit, isHelpMode, handleTripleClick } = useSafety();

  const handleSearch = (e) => {
    e.preventDefault();
    // Mock search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <header className="bg-white shadow-sm border-b border-orange-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2 group"
            onClick={handleTripleClick}
          >
            <ChefHat className="h-8 w-8 text-orange-600 group-hover:text-orange-700 transition-colors" />
            <span className="text-xl font-bold text-gray-800 group-hover:text-orange-700 transition-colors">
              Culinária Express
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`transition-colors hover:text-orange-600 ${
                location.pathname === '/' ? 'text-orange-600 font-medium' : 'text-gray-600'
              }`}
            >
              Receitas
            </Link>
            <Link 
              to="/cooking-tips" 
              className={`transition-colors hover:text-orange-600 ${
                location.pathname === '/cooking-tips' ? 'text-orange-600 font-medium' : 'text-gray-600'
              }`}
            >
              Dicas Culinárias
            </Link>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Buscar receitas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 w-full border-gray-200 focus:border-orange-300 focus:ring-orange-200"
              />
            </div>
          </form>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-600 hover:text-orange-600 hover:bg-orange-50"
            >
              <Heart className="h-4 w-4 mr-2" />
              Favoritos
            </Button>
            
            {/* Hidden Quick Exit Button - looks like normal cooking button */}
            <Button 
              onClick={quickExit}
              variant="outline"
              size="sm"
              className="text-gray-600 hover:text-red-600 hover:bg-red-50 border-gray-200"
              title="Fechar Receita (ESC)"
            >
              <X className="h-4 w-4 mr-1" />
              Fechar
            </Button>

            {isHelpMode && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-red-600 hover:text-red-700 hover:bg-red-50 animate-pulse"
              >
                <AlertTriangle className="h-4 w-4 mr-2" />
                Ajuda
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="space-y-3">
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Buscar receitas..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 w-full"
                  />
                </div>
              </form>
              
              <Link 
                to="/" 
                className="block py-2 text-gray-600 hover:text-orange-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Receitas
              </Link>
              <Link 
                to="/cooking-tips" 
                className="block py-2 text-gray-600 hover:text-orange-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Dicas Culinárias
              </Link>
              
              <div className="flex items-center space-x-3 pt-3 border-t border-gray-100">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-gray-600 hover:text-orange-600"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Favoritos
                </Button>
                
                <Button 
                  onClick={quickExit}
                  variant="outline"
                  size="sm"
                  className="text-gray-600 hover:text-red-600 border-gray-200"
                >
                  <X className="h-4 w-4 mr-1" />
                  Fechar
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Safety Notice for Help Mode */}
      {isHelpMode && (
        <div className="bg-red-50 border-b border-red-200 px-4 py-2">
          <div className="container mx-auto">
            <p className="text-sm text-red-700">
              <AlertTriangle className="inline h-4 w-4 mr-1" />
              Modo de ajuda ativado. Pressione ESC para sair rapidamente.
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;