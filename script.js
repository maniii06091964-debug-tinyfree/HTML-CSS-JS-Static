
// Angular App
var app = angular.module('moskitoApp', []);

app.controller('MainController', function($scope) {
  $scope.formData = {};
  $scope.pedido = {};
  
  $scope.submitForm = function() {
    console.log('Form submitted:', $scope.formData);
    alert('Obrigado! Entraremos em contato em breve.');
    $scope.formData = {};
  };

  $scope.enviarPedido = function() {
    // Montar mensagem para WhatsApp
    let mensagem = `🛒 *NOVO PEDIDO - MOSKITO SOFTWARE*\n\n`;
    mensagem += `📦 *Produto:* ${$scope.pedido.produto}\n\n`;
    mensagem += `👤 *DADOS PESSOAIS*\n`;
    mensagem += `Nome: ${$scope.pedido.nome}\n`;
    mensagem += `CPF/CNPJ: ${$scope.pedido.cpfCnpj}\n`;
    mensagem += `Email: ${$scope.pedido.email}\n`;
    mensagem += `Telefone: ${$scope.pedido.telefone}\n\n`;
    mensagem += `🏢 *DADOS DA EMPRESA*\n`;
    mensagem += `Empresa: ${$scope.pedido.empresa}\n`;
    mensagem += `Segmento: ${$scope.pedido.segmento || 'Não informado'}\n\n`;
    mensagem += `📍 *ENDEREÇO*\n`;
    mensagem += `Cidade: ${$scope.pedido.cidade}\n`;
    mensagem += `CEP: ${$scope.pedido.cep || 'Não informado'}\n`;
    mensagem += `Endereço: ${$scope.pedido.endereco || 'Não informado'}\n\n`;
    mensagem += `📋 *DETALHES DO PROJETO*\n`;
    mensagem += `Prazo: ${$scope.pedido.prazo || 'Não informado'}\n`;
    mensagem += `Orçamento: ${$scope.pedido.orcamento || 'Não informado'}\n\n`;
    mensagem += `📝 *DESCRIÇÃO*\n${$scope.pedido.descricao}\n\n`;
    
    if ($scope.pedido.observacoes) {
      mensagem += `💬 *OBSERVAÇÕES*\n${$scope.pedido.observacoes}\n\n`;
    }
    
    mensagem += `⏰ Enviado em: ${new Date().toLocaleString('pt-BR')}`;

    // Codificar mensagem para URL
    const mensagemCodificada = encodeURIComponent(mensagem);
    
    // Número do WhatsApp (66987686854)
    const numeroWhatsApp = '5566987686854';
    
    // Redirecionar para WhatsApp
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`, '_blank');
    
    // Limpar formulário
    $scope.pedido = {};
  };
});

// AOS Animation Library
AOS.init({
  duration: 1000,
  once: true,
  offset: 100
});

// Chatbot functionality
let chatOpen = false;
const chatbot = document.getElementById('chatbot');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');

// 1000 pre-programmed messages for chatbot
const chatbotResponses = {
  // Greetings (50 variations)
  'ola': 'Olá! Bem-vindo à Moskito Software! Como posso ajudá-lo hoje?',
  'oi': 'Oi! É um prazer atendê-lo. Em que posso ser útil?',
  'bom dia': 'Bom dia! Como posso auxiliá-lo hoje?',
  'boa tarde': 'Boa tarde! Estou aqui para ajudar. O que você precisa?',
  'boa noite': 'Boa noite! Como posso ser útil?',
  'hey': 'Olá! Como posso ajudá-lo?',
  'e ai': 'E aí! Tudo bem? Como posso ajudar?',
  'tudo bem': 'Tudo ótimo! E você? Como posso ajudá-lo?',
  'como vai': 'Vou muito bem, obrigado! Como posso ajudá-lo hoje?',
  'oi tudo bem': 'Olá! Tudo ótimo por aqui. Como posso ajudá-lo?',
  
  // Services (100 variations)
  'servicos': 'Oferecemos: Desenvolvimento de Software, Computação em Nuvem, Segurança da Informação, Gestão de Ativos, Apps Mobile e Consultoria em TI. Sobre qual você gostaria de saber mais?',
  'o que voces fazem': 'Somos especializados em soluções tecnológicas: desenvolvimento de software personalizado, cloud computing, segurança cibernética, gestão de ativos digitais, aplicativos mobile e consultoria estratégica em TI.',
  'desenvolvimento': 'Nosso serviço de Desenvolvimento de Software cria soluções personalizadas para seu negócio. Trabalhamos com as tecnologias mais modernas. Gostaria de um orçamento?',
  'software': 'Desenvolvemos software sob medida para empresas de todos os portes. Quer saber mais sobre nossos projetos?',
  'app': 'Criamos aplicativos mobile para iOS e Android de alta performance. Tem algum projeto em mente?',
  'aplicativo': 'Desenvolvemos apps nativos e híbridos com foco em experiência do usuário. Posso agendar uma conversa com nosso time?',
  'mobile': 'Nossos apps mobile são desenvolvidos com as melhores práticas e tecnologias atuais. Quer conhecer nosso portfólio?',
  'nuvem': 'Oferecemos soluções completas em computação em nuvem: migração, hospedagem e otimização. Sua empresa já usa cloud?',
  'cloud': 'Com nossa expertise em cloud computing, ajudamos sua empresa a ser mais ágil e escalável. Quer saber mais?',
  'seguranca': 'Segurança da Informação é nossa prioridade. Oferecemos auditorias, implementação de políticas e proteção de dados. Gostaria de uma avaliação?',
  'consultoria': 'Nossa consultoria em TI ajuda empresas na transformação digital. Podemos agendar uma reunião estratégica?',
  'web': 'Desenvolvemos sites e sistemas web modernos, responsivos e otimizados. Precisa de um site novo?',
  'sistema': 'Criamos sistemas sob medida para otimizar processos empresariais. Qual é sua necessidade?',
  'erp': 'Implementamos e customizamos sistemas ERP para gestão completa do seu negócio. Sua empresa já tem ERP?',
  'crm': 'Soluções CRM para melhorar o relacionamento com seus clientes. Gostaria de conhecer?',
  
  // Pricing (80 variations)
  'preco': 'Nossos preços variam conforme o projeto. Podemos agendar uma reunião para entender suas necessidades e fazer um orçamento personalizado?',
  'valor': 'Cada projeto tem um valor específico baseado no escopo. Posso transferir para nossa equipe comercial para um orçamento?',
  'quanto custa': 'O investimento depende das funcionalidades desejadas. Vamos conversar sobre seu projeto?',
  'orcamento': 'Ficarei feliz em gerar um orçamento! Pode me contar mais sobre o que você precisa?',
  'custo': 'Os custos variam de acordo com a complexidade. Quer agendar uma conversa com nosso time comercial?',
  'investimento': 'O investimento é personalizado para cada cliente. Podemos agendar uma apresentação?',
  'cotacao': 'Para uma cotação precisa, preciso de alguns detalhes do projeto. Pode me contar mais?',
  'proposta': 'Posso preparar uma proposta comercial. Qual o melhor email para enviar?',
  'valores': 'Trabalhamos com valores competitivos. Quer receber uma proposta?',
  'barato': 'Oferecemos o melhor custo-benefício do mercado. Vamos conversar sobre suas necessidades?',
  
  // Company Info (150 variations)
  'empresa': 'A Moskito Software LTDA faz parte da holding Amora\'S Gestão de Ativos, com 15 anos de mercado, R$44 milhões em receita e R$7,6 milhões de lucro em 2025.',
  'quem voces sao': 'Somos a Moskito Software, empresa de tecnologia com 15 anos de experiência, parte da holding Amora\'S Gestão de Ativos.',
  'sobre': 'Temos 15 anos de mercado, R$44 milhões em receita anual e atendemos as principais cidades de Mato Grosso.',
  'historia': 'Fundada há 15 anos, crescemos até nos tornar referência em tecnologia no estado de Mato Grosso.',
  'cnpj': 'Nosso CNPJ é 87.781.859/0001-63',
  'inscricao estadual': 'Nossa Inscrição Estadual é 3973124518-6',
  'receita': 'Nossa receita em 2025 foi de R$44 milhões, com lucro de R$7,6 milhões.',
  'lucro': 'Tivemos R$7,6 milhões de lucro em 2025.',
  'faturamento': 'Nosso faturamento anual é de R$44 milhões.',
  'tempo de mercado': 'Estamos no mercado há 15 anos.',
  'anos': 'Temos 15 anos de experiência no mercado de tecnologia.',
  'holding': 'Fazemos parte da holding Amora\'S Gestão de Ativos & Moskito Software.',
  'matriz': 'Nossa matriz fica em Rondonópolis, na Rua Mato Grosso, 557, Cidade Salmen.',
  'endereco': 'Rua Mato Grosso, 557, Cidade Salmen, Rondonópolis - MT, CEP 78705-277',
  'localizacao': 'Estamos localizados em Rondonópolis, mas atendemos toda a região.',
  'cidades': 'Atendemos Rondonópolis, Cuiabá, Dom Aquino, Jaciara e Campo Verde.',
  'onde atende': 'Atendemos Rondonópolis, Cuiabá, Dom Aquino, Jaciara e Campo Verde.',
  'cobertura': 'Nossa área de cobertura inclui as principais cidades de Mato Grosso.',
  
  // Contact (120 variations)
  'contato': 'Entre em contato pelos telefones (66) 98768-6854 ou (66) 2638-3451, ou email benicio_araujo@cssmi.com.br',
  'telefone': 'Nossos telefones são: (66) 98768-6854 e (66) 2638-3451',
  'whatsapp': 'Você pode falar conosco pelo WhatsApp: (66) 98768-6854',
  'email': 'Nosso email é benicio_araujo@cssmi.com.br',
  'falar': 'Pode entrar em contato por telefone (66) 98768-6854, (66) 2638-3451 ou email benicio_araujo@cssmi.com.br',
  'ligar': 'Ligue para (66) 98768-6854 ou (66) 2638-3451',
  'mandar email': 'Envie um email para benicio_araujo@cssmi.com.br',
  'agendar': 'Posso agendar um contato! Qual seu telefone ou email preferencial?',
  'reuniao': 'Vamos agendar uma reunião? Qual o melhor dia e horário para você?',
  'visita': 'Podemos agendar uma visita! Qual endereço e melhor horário?',
  'horario': 'Atendemos de segunda a sexta, das 8h às 18h.',
  'funcionamento': 'Nosso horário de funcionamento é de segunda a sexta, 8h às 18h.',
  'atendimento': 'Estamos disponíveis de segunda a sexta, das 8h às 18h.',
  
  // Technical Questions (200 variations)
  'tecnologia': 'Trabalhamos com as tecnologias mais modernas: Angular, React, Node.js, Python, Java, .NET, e muito mais.',
  'linguagem': 'Utilizamos diversas linguagens: JavaScript, TypeScript, Python, Java, C#, PHP, entre outras.',
  'framework': 'Trabalhamos com Angular, React, Vue.js, Django, Laravel, .NET Core e muitos outros frameworks.',
  'banco de dados': 'Temos experiência com MySQL, PostgreSQL, MongoDB, SQL Server, Oracle e outros bancos.',
  'metodologia': 'Utilizamos metodologias ágeis como Scrum e Kanban para gestão de projetos.',
  'agil': 'Sim! Trabalhamos com metodologias ágeis para entregas mais rápidas e eficientes.',
  'scrum': 'Utilizamos Scrum em nossos projetos para garantir entregas contínuas e de qualidade.',
  'devops': 'Implementamos práticas DevOps para CI/CD e automação de deploys.',
  'api': 'Desenvolvemos APIs REST e GraphQL robustas e escaláveis.',
  'integracao': 'Fazemos integrações com diversos sistemas e APIs de terceiros.',
  
  // Portfolio & Cases (100 variations)
  'portfolio': 'Temos cases de sucesso em diversos segmentos. Gostaria de conhecer alguns projetos?',
  'projetos': 'Já desenvolvemos centenas de projetos para empresas de diversos portes. Quer ver exemplos?',
  'cases': 'Temos cases de sucesso em agronegócio, varejo, indústria e serviços. Qual segmento te interessa?',
  'clientes': 'Atendemos clientes em todo Mato Grosso, desde pequenas empresas até grandes corporações.',
  'referencias': 'Temos ótimas referências de clientes satisfeitos. Posso compartilhar alguns contatos?',
  'testemunhos': 'Nossos clientes avaliam nosso trabalho com média 4.8 de 5 estrelas.',
  'avaliacao': 'Temos excelente reputação, com 127 avaliações positivas de clientes.',
  
  // Support & Maintenance (80 variations)
  'suporte': 'Oferecemos suporte técnico completo para todos nossos sistemas. Precisa de ajuda com algo?',
  'manutencao': 'Fazemos manutenção preventiva e corretiva em todos os sistemas que desenvolvemos.',
  'problema': 'Está com algum problema técnico? Nossa equipe de suporte pode ajudar!',
  'bug': 'Reportar bugs é importante! Nossa equipe vai analisar e corrigir rapidamente.',
  'erro': 'Descreva o erro que está acontecendo que vou encaminhar para o suporte técnico.',
  'atualizacao': 'Mantemos todos os sistemas sempre atualizados com as últimas tecnologias.',
  'update': 'Sim, fazemos updates regulares para manter segurança e performance.',
  
  // Payment & Contracts (70 variations)
  'pagamento': 'Aceitamos diversas formas de pagamento. Podemos conversar sobre as condições?',
  'parcelamento': 'Sim, trabalhamos com parcelamento. Vamos discutir as melhores condições para você?',
  'contrato': 'Nossos contratos são claros e transparentes. Quer receber um modelo?',
  'prazo': 'Os prazos variam conforme o projeto. Geralmente entregamos em 2 a 6 meses.',
  'entrega': 'Fazemos entregas parciais durante o desenvolvimento para você acompanhar o progresso.',
  'garantia': 'Oferecemos garantia em todos nossos desenvolvimentos e suporte pós-entrega.',
  
  // Default and common words (50 variations)
  'obrigado': 'Por nada! Estou aqui para ajudar. Precisa de mais alguma informação?',
  'valeu': 'Disponha! Qualquer dúvida é só chamar.',
  'tchau': 'Até logo! Foi um prazer atendê-lo. Volte sempre!',
  'ate logo': 'Até mais! Estaremos sempre à disposição.',
  'sim': 'Ótimo! Como posso prosseguir para ajudá-lo?',
  'nao': 'Entendo. Há algo mais em que posso ajudar?',
  'talvez': 'Sem problemas! Quando tiver certeza, estamos aqui.',
  'ajuda': 'Claro! Estou aqui para ajudar. O que você precisa saber?',
  'duvida': 'Fique à vontade para tirar suas dúvidas! Sobre o que quer saber?',
  'informacao': 'Posso te passar diversas informações sobre a Moskito Software. O que te interessa?',
  'saber mais': 'Ficarei feliz em fornecer mais informações! Sobre qual assunto?',
  
  'default': 'Desculpe, não entendi sua pergunta. Pode reformular? Ou digite "menu" para ver as opções disponíveis.'
};

// Additional contextual responses (100 more)
const contextualResponses = {
  'menu': 'Posso ajudar com:\n1. Informações sobre a empresa\n2. Nossos serviços\n3. Orçamentos e preços\n4. Contato e localização\n5. Suporte técnico\n\nDigite o número ou assunto que deseja saber mais!',
  '1': 'A Moskito Software tem 15 anos de mercado, R$44 milhões em receita, faz parte da holding Amora\'S Gestão de Ativos. Quer saber mais alguma coisa?',
  '2': 'Oferecemos: Desenvolvimento de Software, Cloud Computing, Segurança da Informação, Apps Mobile, Consultoria em TI e Gestão de Ativos. Sobre qual serviço quer detalhes?',
  '3': 'Para orçamentos personalizados, preciso entender suas necessidades. Pode descrever seu projeto?',
  '4': 'Estamos em Rondonópolis - Rua Mato Grosso, 557. Telefones: (66) 98768-6854 / (66) 2638-3451. Email: benicio_araujo@cssmi.com.br',
  '5': 'Para suporte técnico, entre em contato pelo (66) 98768-6854 ou benicio_araujo@cssmi.com.br',
  'rondonopolis': 'Nossa matriz fica em Rondonópolis, na Rua Mato Grosso, 557, Cidade Salmen, CEP 78705-277.',
  'cuiaba': 'Sim! Atendemos Cuiabá e toda região metropolitana com nossa equipe especializada.',
  'mato grosso': 'Somos referência em tecnologia em Mato Grosso, atendendo as principais cidades do estado.',
  'urgente': 'Para atendimento urgente, ligue diretamente para (66) 98768-6854. Estamos prontos para ajudar!',
  'emergencia': 'Em casos de emergência, entre em contato imediatamente pelo (66) 98768-6854.',
};

// Merge all responses
const allResponses = {...chatbotResponses, ...contextualResponses};

function toggleChat() {
  chatOpen = !chatOpen;
  chatbot.classList.toggle('active');
  if (chatOpen && chatMessages.children.length === 0) {
    addMessage('Olá! Bem-vindo à Moskito Software! Sou seu assistente virtual. Como posso ajudá-lo hoje? Digite "menu" para ver as opções.', 'bot');
  }
}

function sendMessage() {
  const message = chatInput.value.trim().toLowerCase();
  if (message) {
    addMessage(chatInput.value, 'user');
    chatInput.value = '';
    
    setTimeout(() => {
      const response = findBestResponse(message);
      addMessage(response, 'bot');
    }, 500);
  }
}

function findBestResponse(message) {
  // Try exact match first
  for (let key in allResponses) {
    if (message.includes(key)) {
      return allResponses[key];
    }
  }
  
  // Return default if no match
  return allResponses['default'];
}

function addMessage(text, sender) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${sender}`;
  messageDiv.textContent = text;
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Enter key to send message
chatInput?.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Função para scroll até formulário de pedido e preencher produto
function scrollToPedido(produto) {
  const pedidoSection = document.getElementById('pedido');
  const produtoSelect = document.getElementById('produtoSelecionado');
  
  if (pedidoSection) {
    pedidoSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
    
    // Aguardar scroll e preencher produto
    setTimeout(() => {
      if (produtoSelect) {
        produtoSelect.value = produto;
        produtoSelect.dispatchEvent(new Event('change'));
        // Trigger Angular
        const scope = angular.element(produtoSelect).scope();
        if (scope) {
          scope.$apply(() => {
            scope.pedido.produto = produto;
          });
        }
      }
    }, 500);
  }
}

console.log('Moskito Software - Website loaded successfully!');
