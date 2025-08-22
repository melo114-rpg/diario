document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');

    // Mapeamento de palavras-chave e respostas
    const responses = {
        'cachorro': {
            message: 'Cachorro... cachorro morde... cachorro mente? Meu irmão não gostava de cachorros...',
            character: 'S' // Sophie
        },
        'mike': {
            message: 'MIKE NÃO ESTÁ AQUI. ELE ESTÁ COM FOME. ELE SEMPRE ESTÁ COM FOME.',
            character: 'M' // Mike
        },
        'morte': {
            message: 'A-h... não digite essa palavra. O diário fecha quando eu penso nela.',
            character: 'S', // Sophie
            glitch: true // Adicionamos uma propriedade para fazer algo especial depois
        },
        'ella': {
            message: '... Ella está assistindo. Ela está em todos os lugares, em todas as casas, em todos os multiversos...',
            character: 'E' // Ella
        },
        'olá': {
            message: 'Olá. Quem é você? Você gosta de desenhar?',
            character: 'S' // Sophie
        },
        // Adicione mais palavras-chave e respostas aqui!
    };

    // Função para adicionar uma nova mensagem ao chat
    function addMessage(message, type, character) {
        const messageElement = document.createElement('p');
        messageElement.classList.add('message', type);
        messageElement.innerHTML = `<span class="initials">${character}:</span> ${message}`;
        chatBox.appendChild(messageElement);
        chatBox.scrollTop = chatBox.scrollHeight; // Rola para a mensagem mais recente
    }

    // Função que processa a entrada do jogador
    function processInput() {
        let userText = userInput.value.trim().toLowerCase();
        
        if (userText === '') return;

        // Adiciona a mensagem do jogador
        addMessage(userText, 'user-message', 'Você');

        // Limpa o campo de entrada
        userInput.value = '';

        // Procura por palavras-chave
        let foundMatch = false;
        for (const keyword in responses) {
            if (userText.includes(keyword)) {
                foundMatch = true;
                const responseData = responses[keyword];
                
                // Simula um "delay" na resposta para parecer mais humano/realista
                setTimeout(() => {
                    if (responseData.glitch) {
                        // Se a resposta for um glitch, podemos fazer algo especial
                        chatBox.style.filter = 'blur(2px)';
                        setTimeout(() => {
                            addMessage(responseData.message, 'bot-message', responseData.character);
                            chatBox.style.filter = 'none';
                        }, 1000); // Glitch de 1 segundo
                    } else {
                        addMessage(responseData.message, 'bot-message', responseData.character);
                    }
                }, 1500); // Resposta em 1.5 segundos
                
                break; // Sai do loop após encontrar a primeira correspondência
            }
        }

        // Resposta padrão se nenhuma palavra-chave for encontrada
        if (!foundMatch) {
            setTimeout(() => {
                addMessage("Não entendi o que você disse. O diário fica confuso às vezes...", 'bot-message', 'S');
            }, 1500);
        }
    }

    // Adiciona um "ouvinte" para a tecla Enter
    userInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            processInput();
        }
    });
});