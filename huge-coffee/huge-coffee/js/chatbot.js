    const btnAbrir = document.getElementById('btn-abrir-chatbot');
    const btnFechar = document.getElementById('btn-fechar-chatbot');
    const janelaChat = document.getElementById('janela-chatbot');
    const chatMensagens = document.getElementById('chat-mensagens');
    const chatOpcoes = document.getElementById('chat-opcoes');
    const formChat = document.getElementById('form-chatbot');
    const inputChat = document.getElementById('input-chatbot');
    const btnReiniciar = document.getElementById('btn-reiniciar-chat');

    if (btnAbrir && janelaChat) {
        btnAbrir.addEventListener('click', () => {
            janelaChat.classList.toggle('d-none');
            if (!janelaChat.classList.contains('d-none') && chatMensagens.children.length === 0) {
                iniciarChat();
            }
        });

        if (btnFechar) btnFechar.addEventListener('click', () => janelaChat.classList.add('d-none'));
        if (btnReiniciar) btnReiniciar.addEventListener('click', () => iniciarChat());
    }

    // NÍVEL 1: Menu Principal
    function iniciarChat() {
        chatMensagens.innerHTML = '';
        adicionarBot("Olá! Bem-vindo(a) à Huge Coffee. Escolha um assunto (Nível 1):");
        mostrarOpcoes([
            { texto: "1. Horários e localização", acao: "menu_horarios" },
            { texto: "2. Conhecer cardápio", acao: "menu_cardapio" },
            { texto: "3. Atendimento e pedidos", acao: "menu_atendente" }
        ]);
    }

    function adicionarBot(texto) {
        const div = document.createElement('div');
        div.className = 'chat-msg bot-msg';
        div.innerHTML = `<strong>Barista:</strong> ${texto}`;
        chatMensagens.appendChild(div);
        chatMensagens.scrollTop = chatMensagens.scrollHeight;
    }

    function adicionarUsuario(texto) {
        const div = document.createElement('div');
        div.className = 'chat-msg user-msg';
        div.innerHTML = `<strong>Você:</strong> ${texto}`;
        chatMensagens.appendChild(div);
        chatMensagens.scrollTop = chatMensagens.scrollHeight;
    }

    function mostrarOpcoes(opcoes) {
        chatOpcoes.innerHTML = '';
        opcoes.forEach(op => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn btn-sm m-1';
            btn.textContent = op.texto;
            btn.addEventListener('click', () => processarEscolha(op.acao, op.texto));
            chatOpcoes.appendChild(btn);
        });
    }

    // NÍVEL 2 (Subtemas) -> NÍVEL 3 (Resposta Específica)
    function processarEscolha(acao, textoExibido) {
        adicionarUsuario(textoExibido);
        chatOpcoes.innerHTML = '';

        setTimeout(() => {
            if (acao === "inicio") {
                iniciarChat();
                return;
            }

            // NÍVEL 2: Subtemas
            if (acao === "menu_horarios") {
                adicionarBot("Sobre nossa loja física, o que deseja saber? (Nível 2)");
                mostrarOpcoes([
                    { texto: "1.1 Dias e horários", acao: "detalhe_horario" },
                    { texto: "1.2 Endereço completo", acao: "detalhe_endereco" },
                    { texto: "Voltar ao início", acao: "inicio" }
                ]);
            } else if (acao === "menu_cardapio") {
                adicionarBot("Qual categoria do cardápio você procura? (Nível 2)");
                mostrarOpcoes([
                    { texto: "2.1 Cafés e pacotes 500g", acao: "detalhe_cafes" },
                    { texto: "2.2 Bebidas geladas e doces", acao: "detalhe_doces" },
                    { texto: "Voltar ao início", acao: "inicio" }
                ]);
            } else if (acao === "menu_atendente") {
                adicionarBot("Como prefere ser atendido(a)? (Nível 2)");
                mostrarOpcoes([
                    { texto: "3.1 Telefone e WhatsApp", acao: "detalhe_telefone" },
                    { texto: "3.2 Cadastro de cliente", acao: "detalhe_conta" },
                    { texto: "Voltar ao início", acao: "inicio" }
                ]);
            }
            // NÍVEL 3: Respostas específicas
            else if (acao === "detalhe_horario") {
                adicionarBot("Funcionamos de segunda a sábado, das 8h às 18h.");
                mostrarOpcoes([{ texto: "Voltar ao início", acao: "inicio" }]);
            } else if (acao === "detalhe_endereco") {
                adicionarBot("Estamos na Rua Alegre, 123 — espaço tranquilo inspirado nas cafeterias do Japão.");
                mostrarOpcoes([{ texto: "Voltar ao início", acao: "inicio" }]);
            } else if (acao === "detalhe_cafes") {
                adicionarBot("Temos Coado Hario V60, Espresso Duplo, Cappuccino e pacotes de 500g 100% arábica torrados toda segunda-feira.");
                mostrarOpcoes([{ texto: "Voltar ao início", acao: "inicio" }]);
            } else if (acao === "detalhe_doces") {
                adicionarBot("Servimos Iced Matcha Latte, Choux Cream de Baunilha e Croissant Artesanal na Chapa.");
                mostrarOpcoes([{ texto: "Voltar ao início", acao: "inicio" }]);
            } else if (acao === "detalhe_telefone") {
                adicionarBot("Ligue ou chame no WhatsApp pelo número (12) 3456-7890.");
                mostrarOpcoes([{ texto: "Voltar ao início", acao: "inicio" }]);
            } else if (acao === "detalhe_conta") {
                adicionarBot("Clique em 'entrar' no menu superior da página para criar sua conta de cliente gratuitamente.");
                mostrarOpcoes([{ texto: "Voltar ao início", acao: "inicio" }]);
            }
        }, 400);
    }

    // Entrada por texto digitado (normalização + palavras-chave)
    if (formChat && inputChat) {
        formChat.addEventListener('submit', (e) => {
            e.preventDefault();
            const textoDigitado = inputChat.value.trim();
            if (!textoDigitado) return;
            inputChat.value = '';

            const termo = textoDigitado.toLowerCase();
            if (termo.includes('horario') || termo.includes('endereco') || termo === '1') {
                processarEscolha('menu_horarios', textoDigitado);
            } else if (termo.includes('cardapio') || termo.includes('cafe') || termo === '2') {
                processarEscolha('menu_cardapio', textoDigitado);
            } else if (termo.includes('atendente') || termo.includes('telefone') || termo === '3') {
                processarEscolha('menu_atendente', textoDigitado);
            } else if (termo.includes('inicio') || termo.includes('voltar')) {
                processarEscolha('inicio', textoDigitado);
            } else {
                adicionarUsuario(textoDigitado);
                adicionarBot("Não encontrei essa palavra. Digite 1 (Horários), 2 (Cardápio) ou 3 (Atendimento), ou clique nos botões abaixo.");
            }
        });
    }