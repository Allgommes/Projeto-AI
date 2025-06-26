// Inicialização dos gráficos
document.addEventListener('DOMContentLoaded', function() {
    // Gráfico de crescimento do mercado
    const marketGrowthCtx = document.getElementById('marketGrowthChart').getContext('2d');
    const marketGrowthChart = new Chart(marketGrowthCtx, {
        type: 'line',
        data: {
            labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [{
                label: 'Tamanho do Mercado (em bilhões)',
                data: [20, 27, 35, 46, 62, 86],
                backgroundColor: 'rgba(13, 110, 253, 0.2)',
                borderColor: 'rgba(13, 110, 253, 1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    // Gráfico de aplicações por setor
    const applicationsCtx = document.getElementById('applicationsChart').getContext('2d');
    const applicationsChart = new Chart(applicationsCtx, {
        type: 'doughnut',
        data: {
            labels: ['Saúde', 'Finanças', 'Varejo', 'Manufatura', 'Transporte', 'Outros'],
            datasets: [{
                data: [25, 20, 18, 15, 12, 10],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(153, 102, 255, 0.7)',
                    'rgba(255, 159, 64, 0.7)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'right',
                }
            }
        }
    });

    // Chatbot simples
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const sendMessageBtn = document.getElementById('sendMessageBtn');

    // Respostas do chatbot
    const chatbotResponses = {
        'ola': 'Olá! Como posso ajudar você com informações sobre Inteligência Artificial?',
        'oi': 'Oi! Sobre qual tópico de IA você gostaria de saber mais?',
        'ia': 'A Inteligência Artificial é um campo da ciência da computação que se dedica a criar sistemas capazes de realizar tarefas que normalmente exigiriam inteligência humana.',
        'machine learning': 'Machine Learning é um subcampo da IA que se concentra no desenvolvimento de algoritmos que permitem aos computadores aprenderem e melhorarem com a experiência.',
        'deep learning': 'Deep Learning é um tipo de Machine Learning que usa redes neurais artificiais com várias camadas para modelar abstrações complexas em dados.',
        'obrigado': 'De nada! Estou aqui para ajudar. Tem mais alguma dúvida sobre IA?',
        'default': 'Desculpe, não entendi. Poderia reformular a pergunta? Estou aqui para falar sobre Inteligência Artificial e tecnologias relacionadas.'
    };

    // Função para adicionar mensagem do usuário
    function addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chatbot-message', 'user-message');
        messageDiv.innerHTML = `<p>${message}</p>`;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Função para adicionar resposta do bot
    function addBotMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chatbot-message', 'bot-message');
        messageDiv.innerHTML = `<p>${message}</p>`;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Enviar mensagem ao clicar no botão
    sendMessageBtn.addEventListener('click', function() {
        const message = chatbotInput.value.trim().toLowerCase();
        if (message) {
            addUserMessage(message);
            chatbotInput.value = '';
            
            // Simular digitação
            setTimeout(() => {
                let response = chatbotResponses.default;
                
                // Verificar se há resposta específica
                for (const key in chatbotResponses) {
                    if (message.includes(key)) {
                        response = chatbotResponses[key];
                        break;
                    }
                }
                
                addBotMessage(response);
            }, 1000);
        }
    });

    // Enviar mensagem ao pressionar Enter
    chatbotInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessageBtn.click();
        }
    });

    // Formulário de contato
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            contactForm.reset();
        });
    }
});