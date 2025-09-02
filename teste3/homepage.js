import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, Star, Heart, Search } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { recipes, categories, userFavorites } from '../mock';
import { useSafety } from '../contexts/SafetyContext';

const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const { handleTripleClick } = useSafety();

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const matchesCategory = selectedCategory === 'Todas' || recipe.category === selectedCategory;
      const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleFavorite = (recipeId) => {
    // Mock favorite functionality
    console.log('Toggled favorite for recipe:', recipeId);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-100 to-red-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 
            className="text-4xl md:text-6xl font-bold text-gray-800 mb-6"
            onClick={handleTripleClick}
          >
            Culinária Express
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Descubra receitas deliciosas e aprenda dicas especiais para uma cozinha segura e acolhedora
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Buscar receitas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 h-12 text-lg border-gray-300 focus:border-orange-400 focus:ring-orange-300"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`transition-all ${
                  selectedCategory === category 
                    ? 'bg-orange-600 hover:bg-orange-700' 
                    : 'hover:bg-orange-50 hover:border-orange-300'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Recipes Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              {selectedCategory === 'Todas' 
                ? `Todas as Receitas (${filteredRecipes.length})`
                : `${selectedCategory} (${filteredRecipes.length})`
              }
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map(recipe => (
              <Card 
                key={recipe.id} 
                className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-gray-200"
              >
                <div className="relative">
                  <img 
                    src={recipe.image} 
                    alt={recipe.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault();
                      handleFavorite(recipe.id);
                    }}
                    className={`absolute top-3 right-3 bg-white/80 hover:bg-white ${
                      userFavorites.includes(recipe.id) 
                        ? 'text-red-600 hover:text-red-700' 
                        : 'text-gray-600 hover:text-red-600'
                    }`}
                  >
                    <Heart 
                      className="h-4 w-4" 
                      fill={userFavorites.includes(recipe.id) ? 'currentColor' : 'none'}
                    />
                  </Button>
                  
                  <Badge 
                    variant="secondary" 
                    className="absolute top-3 left-3 bg-white/90"
                  >
                    {recipe.category}
                  </Badge>
                </div>

                <CardHeader className="pb-3">
                  <h3 className="text-lg font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">
                    {recipe.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {recipe.description}
                  </p>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {recipe.prepTime}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {recipe.servings}
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {recipe.difficulty}
                    </Badge>
                  </div>

                  <Link to={`/recipe/${recipe.id}`}>
                    <Button className="w-full bg-orange-600 hover:bg-orange-700 transition-colors">
                      Ver Receita Completa
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredRecipes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg mb-4">
                Nenhuma receita encontrada para "{searchQuery}" em {selectedCategory}
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Todas');
                }}
              >
                Ver Todas as Receitas
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Hidden Help Section - appears subtle */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Precisa de Ajuda na Cozinha?
          </h3>
          <p className="text-gray-600 mb-6">
            Confira nossas dicas especiais e recursos para uma experiência culinária mais segura
          </p>
          <Link to="/cooking-tips">
            <Button variant="outline" className="hover:bg-orange-50 hover:border-orange-300">
              Ver Dicas Culinárias Especiais
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;