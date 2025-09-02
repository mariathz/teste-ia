import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Users, ArrowLeft, Heart, MessageCircle, Share2, AlertTriangle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Textarea } from '../components/ui/textarea';
import { toast } from '../hooks/use-toast';
import { recipes, userFavorites, recipeComments } from '../mock';
import { useSafety } from '../contexts/SafetyContext';

const RecipeDetailPage = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([]);
  const [showHelpAlert, setShowHelpAlert] = useState(false);
  const { isHelpMode, handleTripleClick } = useSafety();

  useEffect(() => {
    const foundRecipe = recipes.find(r => r.id === parseInt(id));
    setRecipe(foundRecipe);
    setIsFavorite(userFavorites.includes(parseInt(id)));
    setComments(recipeComments[id] || []);

    // Check for help requests in comments
    const hasHelpRequest = (recipeComments[id] || []).some(comment => comment.isHelpRequest);
    if (hasHelpRequest) {
      setShowHelpAlert(true);
    }
  }, [id]);

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast({
      title: isFavorite ? "Removido dos favoritos" : "Adicionado aos favoritos",
      description: `${recipe.title} foi ${isFavorite ? 'removido dos' : 'adicionado aos'} seus favoritos.`
    });
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    // Check for help keywords
    const helpKeywords = ['ajuda', 'help', 'socorro', 'tempero especial', 'ingrediente especial', 'não consigo', 'problema'];
    const isHelpRequest = helpKeywords.some(keyword => 
      newComment.toLowerCase().includes(keyword)
    );

    const comment = {
      id: Date.now(),
      user: "Usuário Anônimo",
      comment: newComment,
      date: new Date().toISOString().split('T')[0],
      isHelpRequest
    };

    setComments([comment, ...comments]);
    setNewComment('');

    if (isHelpRequest) {
      setShowHelpAlert(true);
      toast({
        title: "Comentário enviado",
        description: "Se você precisa de ajuda com 'temperos especiais', veja nossa seção de Dicas Culinárias.",
        variant: "default"
      });
    } else {
      toast({
        title: "Comentário enviado",
        description: "Obrigado por compartilhar sua experiência!"
      });
    }
  };

  if (!recipe) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-500">Receita não encontrada</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center text-orange-600 hover:text-orange-700 mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar às Receitas
        </Link>

        {/* Help Alert */}
        {showHelpAlert && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <p className="text-yellow-800 text-sm">
                  <strong>Dica Especial:</strong> Se você está tendo dificuldades com "temperos especiais" ou "ingredientes únicos", 
                  nossa seção de <Link to="/cooking-tips" className="underline font-medium">Dicas Culinárias</Link> pode ter 
                  recursos úteis para você.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recipe Content */}
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <div className="relative">
                <img 
                  src={recipe.image} 
                  alt={recipe.title}
                  className="w-full h-64 md:h-80 object-cover rounded-t-lg"
                />
                <div className="absolute top-4 right-4 flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleFavorite}
                    className={`bg-white/80 hover:bg-white ${
                      isFavorite 
                        ? 'text-red-600 hover:text-red-700' 
                        : 'text-gray-600 hover:text-red-600'
                    }`}
                  >
                    <Heart 
                      className="h-4 w-4" 
                      fill={isFavorite ? 'currentColor' : 'none'}
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="bg-white/80 hover:bg-white text-gray-600 hover:text-gray-700"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{recipe.category}</Badge>
                  <Badge variant="outline">{recipe.difficulty}</Badge>
                </div>
                <h1 
                  className="text-3xl font-bold text-gray-800 mt-4"
                  onClick={handleTripleClick}
                >
                  {recipe.title}
                </h1>
                <p className="text-gray-600 text-lg">{recipe.description}</p>
                
                <div className="flex items-center space-x-6 mt-4 text-gray-600">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    <span>{recipe.prepTime}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    <span>{recipe.servings}</span>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Ingredients */}
            <Card className="mb-8">
              <CardHeader>
                <h2 className="text-2xl font-semibold text-gray-800">Ingredientes</h2>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li 
                      key={index} 
                      className={`flex items-center p-3 rounded-lg transition-colors ${
                        ingredient.includes('tempero especial') || ingredient.includes('receita secreta') || ingredient.includes('pitada de esperança')
                          ? 'bg-orange-50 border border-orange-200'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card className="mb-8">
              <CardHeader>
                <h2 className="text-2xl font-semibold text-gray-800">Modo de Preparo</h2>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4">
                  {recipe.instructions.map((instruction, index) => (
                    <li key={index} className="flex">
                      <div className="flex-shrink-0 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-4 mt-1">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className={`text-gray-700 leading-relaxed ${
                          instruction.includes('Central de Ajuda') || instruction.includes('Linha Direta') || instruction.includes('ajuda com qualquer')
                            ? 'bg-orange-50 p-3 rounded-lg border-l-4 border-orange-400'
                            : ''
                        }`}>
                          {instruction}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Tags */}
            <Card className="mb-6">
              <CardHeader>
                <h3 className="text-lg font-semibold text-gray-800">Tags</h3>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {recipe.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="hover:bg-orange-50">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Comments Section */}
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Comentários ({comments.length})
                </h3>
              </CardHeader>
              <CardContent>
                {/* Add Comment Form */}
                <form onSubmit={handleCommentSubmit} className="mb-6">
                  <Textarea
                    placeholder="Compartilhe sua experiência com esta receita ou peça ajuda com ingredientes especiais..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="mb-3 min-h-[100px]"
                  />
                  <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700">
                    Enviar Comentário
                  </Button>
                </form>

                {/* Comments List */}
                <div className="space-y-4">
                  {comments.map(comment => (
                    <div 
                      key={comment.id} 
                      className={`p-4 rounded-lg border ${
                        comment.isHelpRequest 
                          ? 'bg-red-50 border-red-200' 
                          : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-800">{comment.user}</span>
                        <span className="text-sm text-gray-500">{comment.date}</span>
                      </div>
                      <p className="text-gray-700">{comment.comment}</p>
                      {comment.isHelpRequest && (
                        <div className="mt-3 p-2 bg-red-100 rounded text-sm text-red-800">
                          💡 Para ajuda com "temperos especiais", visite nossa seção de 
                          <Link to="/cooking-tips" className="font-medium underline ml-1">
                            Dicas Culinárias
                          </Link>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {comments.length === 0 && (
                  <p className="text-gray-500 text-center py-4">
                    Seja o primeiro a comentar esta receita!
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetailPage;