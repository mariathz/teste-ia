import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Heart, Shield, ArrowLeft, ExternalLink, AlertTriangle, Clock, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { helpResources } from '../mock';
import { useSafety } from '../contexts/SafetyContext';

const HelpPage = () => {
  const [activeTab, setActiveTab] = useState('tips');
  const { quickExit, isHelpMode } = useSafety();

  const handleEmergencyCall = (number) => {
    // In a real implementation, this would make the call
    window.open(`tel:${number}`, '_self');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Quick Exit */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="inline-flex items-center text-orange-600 hover:text-orange-700 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar às Receitas
          </Link>
          
          <Button 
            onClick={quickExit}
            variant="outline"
            className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
          >
            Sair Rapidamente (ESC)
          </Button>
        </div>

        {/* Warning Banner */}
        {isHelpMode && (
          <div className="bg-red-100 border border-red-300 rounded-lg p-4 mb-8">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-600 mr-3" />
              <div>
                <h3 className="font-semibold text-red-800">Importante para sua Segurança</h3>
                <p className="text-red-700 text-sm mt-1">
                  Se alguém está monitorando seu acesso à internet, use um computador público ou do trabalho. 
                  Pressione ESC para sair rapidamente se necessário.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Dicas Culinárias Especiais
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Recursos especializados para uma experiência culinária mais segura e prazerosa. 
              Aqui você encontra tudo que precisa para cozinhar com confiança.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="tips">Dicas de Segurança</TabsTrigger>
              <TabsTrigger value="emergency">Ajuda 24h</TabsTrigger>
              <TabsTrigger value="resources">Recursos Especiais</TabsTrigger>
            </TabsList>

            {/* Safety Tips Tab */}
            <TabsContent value="tips" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center">
                    <Shield className="h-6 w-6 text-green-600 mr-3" />
                    <h2 className="text-xl font-semibold text-gray-800">
                      {helpResources.safetyTips.title}
                    </h2>
                  </div>
                  <p className="text-gray-600">{helpResources.safetyTips.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {helpResources.safetyTips.content.map((tip, index) => (
                      <div key={index} className="flex items-start p-4 bg-green-50 rounded-lg border border-green-200">
                        <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-4 mt-0.5 flex-shrink-0">
                          {index + 1}
                        </div>
                        <p className="text-gray-700">{tip}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Additional Safety Information */}
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-semibold text-gray-800">Navegação Segura</h3>
                </CardHeader>
                <CardContent>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-medium text-yellow-800 mb-2">⚠️ Dicas Importantes:</h4>
                    <ul className="text-yellow-700 text-sm space-y-1">
                      <li>• Use modo privado/incógnito no navegador</li>
                      <li>• Limpe o histórico após usar</li>
                      <li>• Use computadores públicos quando possível</li>
                      <li>• Mantenha este site salvo como "receitas" nos favoritos</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Emergency Tab */}
            <TabsContent value="emergency" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center">
                    <Phone className="h-6 w-6 text-red-600 mr-3" />
                    <h2 className="text-xl font-semibold text-gray-800">
                      {helpResources.emergencyNumbers.title}
                    </h2>
                  </div>
                  <p className="text-gray-600">{helpResources.emergencyNumbers.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {helpResources.emergencyNumbers.content.map((contact, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800 mb-1">{contact.name}</h3>
                            <p className="text-gray-600 text-sm mb-2">{contact.description}</p>
                            <div className="flex items-center">
                              <Phone className="h-4 w-4 text-red-600 mr-2" />
                              <span className="text-lg font-bold text-red-600">{contact.number}</span>
                            </div>
                          </div>
                          <Button
                            onClick={() => handleEmergencyCall(contact.number)}
                            variant="outline"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                          >
                            <Phone className="h-4 w-4 mr-2" />
                            Ligar
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Additional Emergency Info */}
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-semibold text-gray-800">Outras Formas de Pedir Ajuda</h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-blue-800 mb-2">💬 WhatsApp (Ligue Disque 180)</h4>
                      <p className="text-blue-700 text-sm">
                        Envie uma mensagem para (61) 99656-5008 - Atendimento especializado 24h
                      </p>
                    </div>
                    
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h4 className="font-medium text-purple-800 mb-2">🌐 Chat Online</h4>
                      <p className="text-purple-700 text-sm">
                        Acesse: ligue180.gov.br - Chat disponível das 7h às 19h
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Resources Tab */}
            <TabsContent value="resources" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center">
                    <Heart className="h-6 w-6 text-pink-600 mr-3" />
                    <h2 className="text-xl font-semibold text-gray-800">
                      {helpResources.resources.title}
                    </h2>
                  </div>
                  <p className="text-gray-600">{helpResources.resources.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {helpResources.resources.content.map((resource, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800 mb-2">{resource.name}</h3>
                            <p className="text-gray-600 text-sm mb-3">{resource.description}</p>
                            <Badge variant="outline" className="text-xs">
                              <MapPin className="h-3 w-3 mr-1" />
                              Recurso Nacional
                            </Badge>
                          </div>
                          <Button
                            onClick={() => window.open(resource.link, '_blank')}
                            variant="outline"
                            className="text-pink-600 hover:text-pink-700 hover:bg-pink-50 border-pink-200"
                          >
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Acessar
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Local Resources */}
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-semibold text-gray-800">Como Encontrar Ajuda na Sua Cidade</h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-medium text-green-800 mb-2">🏥 Centros de Referência</h4>
                      <p className="text-green-700 text-sm">
                        Procure por "Centro de Referência da Mulher" + nome da sua cidade no Google
                      </p>
                    </div>
                    
                    <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                      <h4 className="font-medium text-indigo-800 mb-2">🏛️ Delegacias Especializadas</h4>
                      <p className="text-indigo-700 text-sm">
                        Busque por "Delegacia da Mulher" + sua cidade. Funcionam 24h em muitas cidades
                      </p>
                    </div>

                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <h4 className="font-medium text-orange-800 mb-2">🏠 Casas de Acolhimento</h4>
                      <p className="text-orange-700 text-sm">
                        Entre em contato com a assistência social da sua cidade para informações sobre abrigos
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Footer Note */}
          <div className="mt-12 text-center">
            <div className="bg-gray-100 rounded-lg p-6">
              <p className="text-gray-600 text-sm mb-4">
                <strong>Lembre-se:</strong> Você não está sozinha. Pedir ajuda é um ato de coragem, não de fraqueza.
              </p>
              <div className="flex items-center justify-center space-x-4">
                <Badge variant="outline" className="bg-white">
                  <Clock className="h-3 w-3 mr-1" />
                  Atendimento 24h disponível
                </Badge>
                <Badge variant="outline" className="bg-white">
                  <Shield className="h-3 w-3 mr-1" />
                  Serviços gratuitos e sigilosos
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;