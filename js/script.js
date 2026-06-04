document.addEventListener('DOMContentLoaded', () => {
    const chartDefaults = {
        plugins: {
            legend: {
                labels: {
                    color: '#172033',
                    font: {
                        family: 'Manrope'
                    }
                }
            }
        }
    };

    const marketGrowthCanvas = document.getElementById('marketGrowthChart');
    if (marketGrowthCanvas) {
        const marketGrowthCtx = marketGrowthCanvas.getContext('2d');
        new Chart(marketGrowthCtx, {
            type: 'line',
            data: {
                labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
                datasets: [{
                    label: 'Tamanho do Mercado (em bilhões)',
                    data: [20, 27, 35, 46, 62, 86],
                    backgroundColor: 'rgba(15, 108, 189, 0.16)',
                    borderColor: '#0f6cbd',
                    pointBackgroundColor: '#0b4f8a',
                    pointRadius: 4,
                    borderWidth: 3,
                    tension: 0.36,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    ...chartDefaults.plugins,
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    x: {
                        ticks: { color: '#52607a' },
                        grid: { color: 'rgba(82, 96, 122, 0.08)' }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: { color: '#52607a' },
                        grid: { color: 'rgba(82, 96, 122, 0.08)' }
                    }
                }
            }
        });
    }

    const applicationsCanvas = document.getElementById('applicationsChart');
    if (applicationsCanvas) {
        const applicationsCtx = applicationsCanvas.getContext('2d');
        new Chart(applicationsCtx, {
            type: 'doughnut',
            data: {
                labels: ['Saúde', 'Finanças', 'Varejo', 'Manufatura', 'Transporte', 'Outros'],
                datasets: [{
                    data: [25, 20, 18, 15, 12, 10],
                    backgroundColor: [
                        '#0f6cbd',
                        '#58a6dc',
                        '#8cc3e8',
                        '#ffb581',
                        '#ff8a3d',
                        '#bfdcf4'
                    ],
                    borderWidth: 0,
                    hoverOffset: 12
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    ...chartDefaults.plugins,
                    legend: {
                        position: 'right'
                    }
                }
            }
        });
    }

    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const sendMessageBtn = document.getElementById('sendMessageBtn');

    const chatbotResponses = {
        ola: 'Olá! Como posso ajudar você com informações sobre Inteligência Artificial?',
        oi: 'Oi! Sobre qual tópico de IA você gostaria de saber mais?',
        ia: 'A Inteligência Artificial é um campo da ciência da computação focado em sistemas capazes de perceber, decidir e aprender a partir de dados.',
        'machine learning': 'Machine Learning é o subcampo da IA que treina algoritmos para reconhecer padrões e melhorar resultados com a experiência.',
        'deep learning': 'Deep Learning aplica redes neurais com várias camadas para interpretar sinais complexos como imagens, texto e voz.',
        obrigado: 'De nada. Se quiser, também posso resumir diferenças entre IA, machine learning e deep learning.',
        default: 'Posso ajudar com conceitos de IA, machine learning, deep learning, automação e impacto de mercado. Reformule a pergunta e sigo a partir daí.'
    };

    const appendChatMessage = (message, type) => {
        if (!chatbotMessages) {
            return;
        }

        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chatbot-message', `${type}-message`);
        messageDiv.innerHTML = `<p>${message}</p>`;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    };

    if (sendMessageBtn && chatbotInput) {
        const respondToChat = () => {
            const rawMessage = chatbotInput.value.trim();
            const message = rawMessage.toLowerCase();

            if (!message) {
                return;
            }

            appendChatMessage(rawMessage, 'user');
            chatbotInput.value = '';

            window.setTimeout(() => {
                let response = chatbotResponses.default;

                Object.keys(chatbotResponses).some((key) => {
                    if (key !== 'default' && message.includes(key)) {
                        response = chatbotResponses[key];
                        return true;
                    }

                    return false;
                });

                appendChatMessage(response, 'bot');
            }, 700);
        };

        sendMessageBtn.addEventListener('click', respondToChat);
        chatbotInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                respondToChat();
            }
        });
    }

    const contactForm = document.getElementById('contactForm');
    const submitButton = document.getElementById('contactSubmitBtn');
    const formStatus = document.getElementById('formStatus');

    const setFormStatus = (message, type) => {
        if (!formStatus) {
            return;
        }

        formStatus.textContent = message;
        formStatus.className = `form-status is-visible ${type}`;
    };

    if (contactForm instanceof HTMLFormElement) {
        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const payload = {
                name: document.getElementById('name')?.value.trim() || '',
                email: document.getElementById('email')?.value.trim() || '',
                subject: document.getElementById('subject')?.value || '',
                message: document.getElementById('message')?.value.trim() || ''
            };

            if (!payload.name || !payload.email || !payload.message) {
                setFormStatus('Preencha todos os campos obrigatórios antes de enviar.', 'is-error');
                return;
            }

            if (submitButton instanceof HTMLButtonElement) {
                submitButton.disabled = true;
                submitButton.textContent = 'A enviar...';
            }

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || 'Não foi possível guardar a mensagem.');
                }

                setFormStatus('Mensagem enviada com sucesso. Os dados foram guardados na base de dados local.', 'is-success');
                contactForm.reset();
            } catch (error) {
                setFormStatus(error.message || 'Ocorreu um erro ao enviar a mensagem.', 'is-error');
            } finally {
                if (submitButton instanceof HTMLButtonElement) {
                    submitButton.disabled = false;
                    submitButton.textContent = 'Enviar Mensagem';
                }
            }
        });
    }

    if (window.gsap) {
        if (window.ScrollTrigger) {
            window.gsap.registerPlugin(window.ScrollTrigger);
        }

        const heroTimeline = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTimeline
            .from('.site-navbar', { y: -60, opacity: 0, duration: 0.7 })
            .from('.hero-panel', { y: 42, opacity: 0, duration: 0.9 }, '-=0.35')
            .from('.hero-panel .section-tag, .hero-panel h1, .hero-panel .hero-copy, .hero-panel .hero-actions .btn', {
                y: 18,
                opacity: 0,
                duration: 0.55,
                stagger: 0.09
            }, '-=0.5')
            .from('.metric-card', {
                y: 16,
                opacity: 0,
                duration: 0.45,
                stagger: 0.08
            }, '-=0.3');

        document.querySelectorAll('[data-animate="fade-up"]').forEach((element) => {
            window.gsap.from(element, {
                y: 36,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 82%'
                }
            });
        });

        window.gsap.from('[data-animate="stagger-card"]', {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            stagger: 0.08,
            scrollTrigger: {
                trigger: '[data-animate="stagger-card"]',
                start: 'top 84%'
            }
        });
    }
});