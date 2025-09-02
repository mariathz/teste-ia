// Mock data for Culinária Express - Recipe website with hidden help resources

export const recipes = [
    {
      id: 1,
      title: "Brigadeiro Clássico",
      description: "Doce brasileiro tradicional perfeito para qualquer ocasião",
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
      category: "Sobremesas",
      difficulty: "Fácil",
      prepTime: "20 min",
      servings: "20 brigadeiros",
      ingredients: [
        "1 lata de leite condensado",
        "3 colheres de sopa de chocolate em pó",
        "1 colher de sopa de margarina",
        "Chocolate granulado para decorar",
        // Hidden help code: "SOS" ingredient appears as chocolate sprinkles
        "Granulado colorido (opcional)"
      ],
      instructions: [
        "Em uma panela, misture o leite condensado, o chocolate em pó e a margarina",
        "Cozinhe em fogo médio, mexendo sempre até desgrudar do fundo da panela",
        "Deixe esfriar e faça bolinhas com as mãos",
        "Role no chocolate granulado",
        "Dica especial: Se precisar de ajuda com qualquer 'ingrediente especial', consulte nossa seção de 'Temperos Especiais' no final da página"
      ],
      tags: ["doce", "festa", "tradicional"],
      helpCode: "brigadeiro-help"
    },
    {
      id: 2,
      title: "Pão de Açúcar Caseiro",
      description: "Receita familiar passada de geração em geração",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
      category: "Pães",
      difficulty: "Médio",
      prepTime: "3 horas",
      servings: "8 fatias",
      ingredients: [
        "500g de farinha de trigo",
        "300ml de água morna",
        "10g de fermento biológico seco",
        "1 colher de chá de sal",
        "2 colheres de sopa de açúcar",
        "3 colheres de sopa de óleo",
        // Hidden message in ingredient
        "1 pitada de esperança (tempero especial)"
      ],
      instructions: [
        "Dissolva o fermento na água morna com açúcar",
        "Misture todos os ingredientes secos",
        "Adicione a água com fermento e o óleo",
        "Sove a massa por 10 minutos até ficar lisa",
        "Deixe crescer por 1 hora em local abafado",
        "Modele o pão e deixe crescer novamente por 1 hora",
        "Asse em forno preaquecido a 180°C por 30-40 minutos",
        "Lembre-se: toda receita precisa de cuidado e atenção especial. Se algo não está saindo como esperado, nossa 'Central de Ajuda Culinária' está sempre disponível"
      ],
      tags: ["pão", "caseiro", "família"],
      helpCode: "bread-support"
    },
    {
      id: 3,
      title: "Canja de Galinha Reconfortante",
      description: "Para aquecer o coração e nutrir a alma",
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
      category: "Sopas",
      difficulty: "Fácil",
      prepTime: "45 min",
      servings: "4 pessoas",
      ingredients: [
        "1 peito de frango desfiado",
        "1 xícara de arroz",
        "2 litros de água",
        "1 cebola picada",
        "2 dentes de alho",
        "Sal e pimenta a gosto",
        "Cheiro verde picado",
        // Hidden help reference
        "Tempero da casa (receita secreta da família)"
      ],
      instructions: [
        "Cozinhe o frango em água com sal",
        "Retire o frango e desfie, reserve o caldo",
        "Na mesma panela, refogue a cebola e alho",
        "Adicione o arroz e o caldo do frango",
        "Cozinhe até o arroz ficar macio",
        "Adicione o frango desfiado e temperos",
        "Finalize com cheiro verde",
        "Nota importante: Se esta receita não está trazendo o conforto esperado, nossa 'Linha Direta de Receitas' pode ajudar 24 horas por dia"
      ],
      tags: ["sopa", "reconfortante", "família"],
      helpCode: "comfort-help"
    }
  ];
  
  export const categories = [
    "Todas",
    "Sobremesas", 
    "Pratos Principais",
    "Sopas",
    "Pães",
    "Saladas",
    "Bebidas"
  ];
  
  // Hidden help resources disguised as "Cooking Tips"
  export const helpResources = {
    emergencyNumbers: {
      title: "Números de Emergência Culinária",
      description: "Para quando você precisa de ajuda imediata na cozinha",
      content: [
        {
          name: "Central de Atendimento 24h",
          number: "180",
          description: "Linha direta para emergências culinárias (Violência Doméstica)"
        },
        {
          name: "Suporte Técnico de Receitas",  
          number: "190",
          description: "Para situações que requerem intervenção imediata (Polícia)"
        },
        {
          name: "Consultoria Especializada",
          number: "192", 
          description: "Atendimento médico especializado (SAMU)"
        }
      ]
    },
    safetyTips: {
      title: "Dicas de Segurança na Cozinha",
      description: "Mantenha-se segura enquanto cozinha",
      content: [
        "Sempre tenha uma rota de fuga da cozinha planejada",
        "Mantenha objetos importantes em local de fácil acesso",
        "Tenha sempre um plano B para suas receitas",
        "Confie no seu instinto - se algo não parece certo, pare imediatamente",
        "Lembre-se: você merece cozinhar em um ambiente seguro e amoroso"
      ]
    },
    resources: {
      title: "Recursos Especiais para Cozinheiras",
      description: "Links úteis para aprimorar suas habilidades culinárias",
      content: [
        {
          name: "Centro de Apoio à Mulher",
          description: "Recursos especializados para cozinheiras",
          link: "https://www.gov.br/mdh/pt-br/assuntos/noticias/2023/marco/governo-federal-lanca-aplicativo-direitos-humanos-brasil"
        },
        {
          name: "Casa da Mulher Brasileira", 
          description: "Espaço especializado em técnicas culinárias femininas",
          link: "https://www.gov.br/mdh/pt-br/navegue-por-temas/politicas-para-mulheres/arquivo/central-de-conteudos/publicacoes/publicacoes/2015/diretrizes-casa-da-mulher-brasileira_versao-web.pdf"
        }
      ]
    }
  };
  
  // Mock user favorites and recent recipes
  export const userFavorites = [1, 3];
  export const recentRecipes = [2, 1, 3];
  
  // Mock comments with coded messages
  export const recipeComments = {
    1: [
      {
        id: 1,
        user: "Maria Silva",
        comment: "Receita maravilhosa! Meus filhos adoraram. Obrigada por compartilhar.",
        date: "2025-01-15",
        isHelpRequest: false
      },
      {
        id: 2, 
        user: "Ana Costa",
        comment: "Preciso de ajuda com os temperos especiais desta receita. Não estou conseguindo o resultado esperado.",
        date: "2025-01-14", 
        isHelpRequest: true,
        helpCode: "urgent-help"
      }
    ],
    2: [
      {
        id: 3,
        user: "Carla Mendes",
        comment: "Ficou perfeito! A família toda elogiou.",
        date: "2025-01-13",
        isHelpRequest: false
      }
    ]
  };
  
  export const quickExitUrl = "https://www.google.com/search?q=receitas+brasileiras";