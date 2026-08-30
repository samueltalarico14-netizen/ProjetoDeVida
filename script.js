// ==========================================
// BASE DE PROFISSÕES
// ==========================================
const baseCarreiras = [
    {
        titulo: "Desenvolvedor(a) de Software",
        categoria: "tecnologia",
        tags: ["programacao", "logica", "tecnologia", "computador", "resolucao", "criar"],
        piso: "R$ 4.500 - R$ 12.000",
        empregabilidade: "Alta",
        empClasse: "emp-alta",
        pros: "Trabalho remoto, alta demanda global, excelentes salários.",
        contras: "Necessidade de estudo contínuo e rotina sentada."
    },
    {
        titulo: "Engenheiro(a) de Dados & IA",
        categoria: "tecnologia",
        tags: ["dados", "matematica", "tecnologia", "analise", "logica", "ia"],
        piso: "R$ 6.000 - R$ 15.000",
        empregabilidade: "Alta",
        empClasse: "emp-alta",
        pros: "Área de maior crescimento no mundo, alto valor no mercado.",
        contras: "Exige alto raciocínio matemático e alta responsabilidade."
    },
    {
        titulo: "Designer de Experiência (UX/UI)",
        categoria: "arte",
        tags: ["criatividade", "design", "arte", "empatia", "tecnologia", "desenhar"],
        piso: "R$ 3.800 - R$ 9.500",
        empregabilidade: "Alta",
        empClasse: "emp-alta",
        pros: "Une criatividade, tecnologia e comportamento humano.",
        contras: "Constante necessidade de ajustes com base no cliente."
    },
    {
        titulo: "Psicólogo(a) / Terapeuta",
        categoria: "saude",
        tags: ["pessoas", "ajudar", "escuta", "saude", "empatia", "conversar"],
        piso: "R$ 3.000 - R$ 8.000",
        empregabilidade: "Média-Alta",
        empClasse: "emp-alta",
        pros: "Forte impacto positivo na vida de pessoas; agenda flexível.",
        contras: "Exige inteligência emocional para lidar com traumas alheios."
    },
    {
        titulo: "Gestor(a) de Projetos",
        categoria: "negocios",
        tags: ["lideranca", "organizacao", "comunicacao", "negocios", "planejamento", "organizar"],
        piso: "R$ 5.500 - R$ 14.000",
        empregabilidade: "Alta",
        empClasse: "emp-alta",
        pros: "Papel estratégico de liderança em empresas modernas.",
        contras: "Cobrança frequente por prazos e metas."
    },
    {
        titulo: "Professor(a) / Educador(a)",
        categoria: "humanas",
        tags: ["pessoas", "ajudar", "ensinar", "educacao", "comunicacao"],
        piso: "R$ 3.000 - R$ 7.000",
        empregabilidade: "Alta",
        empClasse: "emp-alta",
        pros: "Profissão muito gratificante, impacto real na sociedade.",
        contras: "Pode ser desgastante e exige muita paciência."
    }
];

// ==========================================
// RECOMENDADOR E CARREIRAS
// ==========================================
function calcularRecomendados() {
    const qualidades = JSON.parse(localStorage.getItem('qualidades') || '[]');
    const textoBusca = qualidades.map(q => q.texto.toLowerCase()).join(' ');

    return baseCarreiras.map(carreira => {
        let pontos = 0;
        carreira.tags.forEach(tag => {
            if (textoBusca.includes(tag)) pontos++;
        });
        return { ...carreira, afinidade: pontos };
    });
}

function carregarCarreiras(filtro = 'todos') {
    const grid = document.getElementById('grid-carreiras');
    if (!grid) return;

    let lista = calcularRecomendados();

    if (filtro === 'recomendados') {
        lista = lista.filter(c => c.afinidade > 0).sort((a,b) => b.afinidade - a.afinidade);
    } else if (filtro !== 'todos') {
        lista = lista.filter(c => c.categoria === filtro);
    }

    if (lista.length === 0) {
        grid.innerHTML = `<p style="color:var(--text-muted); grid-column:1/-1;">Nenhuma profissão encontrada para este filtro. Tente bater um papo no nosso Chat ou adicione manualmente na aba Autoestima!</p>`;
        return;
    }

    grid.innerHTML = lista.map(c => `
        <div class="card-carreira ${c.afinidade > 0 ? 'recomendado' : ''}">
            ${c.afinidade > 0 ? '<span class="badge-recomendado">✨ Combina com você</span>' : ''}
            <div>
                <h3>${c.titulo}</h3>
                <div class="piso-salarial" style="font-weight:600; color:var(--primary); margin:8px 0;">${c.piso}</div>
                <span class="tag-empregabilidade ${c.empClasse}" style="font-size:12px; background:var(--bg-app); padding:4px 8px; border-radius:4px;">Empregabilidade: ${c.empregabilidade}</span>
                <div class="pros-contras" style="margin-top:12px; font-size:13px; color:var(--text-muted);">
                    <p><strong>Prós:</strong> ${c.pros}</p>
                    <p style="margin-top:4px;"><strong>Contras:</strong> ${c.contras}</p>
                </div>
            </div>
        </div>
    `).join('');
}

function filtrarCarreiras(valor) { carregarCarreiras(valor); }

// ==========================================
// TEMAS, NAVEGAÇÃO E MODAIS
// ==========================================
function mudarTema(nomeTema) {
    document.body.className = nomeTema;
    localStorage.setItem('tema_preferido', nomeTema);
}

function carregarTemaSalvo() {
    const temaSalvo = localStorage.getItem('tema_preferido') || 'tema-lilas';
    document.body.className = temaSalvo;
    const select = document.getElementById('select-tema');
    if (select) select.value = temaSalvo;
}

function navegar(idTela) {
    // Esconde todas e exibe a tela alvo
    document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
    document.getElementById(`tela-${idTela}`)?.classList.add('ativa');

    // Sincroniza aba da Sidebar (Desktop)
    document.querySelectorAll('.sidebar li').forEach(li => li.classList.remove('ativo'));
    document.getElementById(`side-${idTela}`)?.classList.add('ativo');

    // Sincroniza aba do Header Superior (Desktop)
    document.querySelectorAll('.nav-principal a').forEach(a => a.classList.remove('ativo'));
    document.getElementById(`nav-${idTela}`)?.classList.add('ativo');

    // Sincroniza aba do Menu Inferior (Mobile)
    document.querySelectorAll('.mobile-nav a').forEach(a => a.classList.remove('ativo'));
    document.getElementById(`mob-${idTela}`)?.classList.add('ativo');

    // Inicializa funções específicas de cada tela
    if (idTela === 'conversar') iniciarChat();
    if (idTela === 'carreiras') carregarCarreiras();
    if (idTela === 'autoestima') carregarAutoestima();
    if (idTela === 'reflexoes') carregarReflexoes();
    if (idTela === 'metas') carregarMetas();
    if (idTela === 'diario') carregarDiario();
    if (idTela === 'perfil') {
        carregarFotoPerfil();
        atualizarEstatisticasPerfil();
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function abrirModal(tipo) {
    document.getElementById('modal-auth').classList.add('ativo');
    alternarFormAuth(tipo);
}
function fecharModal() { document.getElementById('modal-auth').classList.remove('ativo'); }
function alternarFormAuth(tipo) {
    document.getElementById('form-login').style.display = tipo === 'login' ? 'block' : 'none';
    document.getElementById('form-registro').style.display = tipo === 'registro' ? 'block' : 'none';
}
function efetuarLogin() { fecharModal(); }
function efetuarRegistro() { fecharModal(); }

// ==========================================
// CHAT INTERATIVO (ASSISTENTE VIRTUAL)
// ==========================================
const perguntasChat = [
    {
        id: 1,
        pergunta: "Olá! Sou seu assistente vocacional. Vamos descobrir suas melhores opções de carreira? Para começar: **o que você mais gosta de fazer no seu tempo livre?** (Ex: jogar, desenhar, organizar coisas, conversar com pessoas, programar...)"
    },
    {
        id: 2,
        pergunta: "Legal! E quando o assunto é resolver problemas: **você prefere matemática/lógica, criar algo do zero ou ajudar outras pessoas diretamente?**"
    },
    {
        id: 3,
        pergunta: "Perfeito. **Como você imagina o seu ambiente de trabalho ideal?** (Ex: Home Office / Remoto, em um escritório com equipe, ou atendendo pessoas?)"
    },
    {
        id: 4,
        pergunta: "Ótimo! Por fim: **o que é mais importante para você no seu primeiro emprego?** (Ex: Salário alto, flexibilidade de horários ou fazer algo com propósito?)"
    }
];

let passoAtualChat = 0;
let respostasUsuarioChat = [];

function iniciarChat() {
    const chatBox = document.getElementById('chat-box');
    if (!chatBox) return;

    if (chatBox.children.length === 0) {
        passoAtualChat = 0;
        respostasUsuarioChat = [];
        adicionarMensagemBot(perguntasChat[0].pergunta);
    }
}

function adicionarMensagemBot(texto) {
    const chatBox = document.getElementById('chat-box');
    
    const typingElement = document.createElement('div');
    typingElement.className = 'typing-indicator';
    typingElement.id = 'typing-indicator';
    typingElement.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    chatBox.appendChild(typingElement);
    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {
        document.getElementById('typing-indicator')?.remove();
        
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-mensagem bot';
        
        const hora = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const textoFormatado = texto.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        
        msgDiv.innerHTML = `${textoFormatado}<span class="tempo">${hora}</span>`;
        chatBox.appendChild(msgDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 800);
}

function enviarMensagemUsuario() {
    const input = document.getElementById('chat-input');
    const texto = input.value.trim();
    if (!texto) return;

    const chatBox = document.getElementById('chat-box');
    const hora = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-mensagem user';
    msgDiv.innerHTML = `${texto}<span class="tempo">${hora}</span>`;
    chatBox.appendChild(msgDiv);

    input.value = '';
    chatBox.scrollTop = chatBox.scrollHeight;

    respostasUsuarioChat.push(texto);
    extrairEGuardarQualidades(texto);
    passoAtualChat++;

    if (passoAtualChat < perguntasChat.length) {
        adicionarMensagemBot(perguntasChat[passoAtualChat].pergunta);
    } else {
        setTimeout(() => {
            adicionarMensagemBot("✨ **Mapeamento concluído com sucesso!** Já identifiquei seus principais interesses e adicionei na sua aba **Autoestima**.");
            setTimeout(() => {
                adicionarMensagemBot("Vá para a aba **Carreiras** para ver as profissões recomendadas especialmente para o seu perfil! 💼");
                // Atualiza o filtro automaticamente para o usuário
                document.getElementById('filtro-perfil').value = 'recomendados';
            }, 1000);
        }, 300);
    }
}

function tratarTeclaEnter(event) {
    if (event.key === 'Enter') enviarMensagemUsuario();
}

function reiniciarChat() {
    const chatBox = document.getElementById('chat-box');
    if (chatBox) {
        chatBox.innerHTML = '';
        iniciarChat();
    }
}

function extrairEGuardarQualidades(texto) {
    const palavrasIgnoradas = ["de", "para", "com", "que", "uma", "uns", "gosto", "prefiro", "muito", "mais", "sobre", "quero"];
    const palavras = texto.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").split(/\s+/);
    
    const qualidadesGuardadas = JSON.parse(localStorage.getItem('qualidades') || '[]');
    let novasQualidades = 0;

    palavras.forEach(p => {
        if (p.length > 3 && !palavrasIgnoradas.includes(p)) {
            const jaExiste = qualidadesGuardadas.some(q => q.texto.toLowerCase() === p);
            if (!jaExiste) {
                qualidadesGuardadas.push({ id: Date.now() + Math.random(), texto: p });
                novasQualidades++;
            }
        }
    });

    if (novasQualidades > 0) {
        localStorage.setItem('qualidades', JSON.stringify(qualidadesGuardadas));
        carregarCarreiras(); // Atualiza o grid de carreiras em tempo real em background
    }
}

// ==========================================
// ARMAZENAMENTO: QUALIDADES, METAS E DIÁRIO
// ==========================================
function adicionarQualidade() {
    const input = document.getElementById('nova-qualidade');
    const texto = input?.value.trim();
    if (!texto) return;
    const q = JSON.parse(localStorage.getItem('qualidades') || '[]');
    q.push({ id: Date.now(), texto });
    localStorage.setItem('qualidades', JSON.stringify(q));
    input.value = '';
    carregarAutoestima();
    carregarCarreiras();
}

function carregarAutoestima() {
    const lista = document.getElementById('lista-qualidades');
    const q = JSON.parse(localStorage.getItem('qualidades') || '[]');
    if (lista) lista.innerHTML = q.map(item => `<li>✨ ${item.texto}</li>`).join('');
}

function salvarReflexaoLivre() {
    const titulo = document.getElementById('titulo-reflexao').value;
    const texto = document.getElementById('texto-reflexao').value;
    if (!titulo || !texto) return;
    const r = JSON.parse(localStorage.getItem('reflexoes') || '[]');
    r.push({ id: Date.now(), titulo, texto });
    localStorage.setItem('reflexoes', JSON.stringify(r));
    document.getElementById('titulo-reflexao').value = '';
    document.getElementById('texto-reflexao').value = '';
    carregarReflexoes();
}

function carregarReflexoes() {
    const lista = document.getElementById('lista-reflexoes');
    const r = JSON.parse(localStorage.getItem('reflexoes') || '[]');
    if (lista) lista.innerHTML = r.map(i => `<div class="item-salvo"><strong>${i.titulo}</strong><p style="margin-top:6px; color:var(--text-muted); font-size:14px;">${i.texto}</p></div>`).join('');
}

function adicionarMeta() {
    const input = document.getElementById('nova-meta');
    const texto = input?.value.trim();
    if (!texto) return;
    const m = JSON.parse(localStorage.getItem('metas') || '[]');
    m.push({ id: Date.now(), texto });
    localStorage.setItem('metas', JSON.stringify(m));
    input.value = '';
    carregarMetas();
}

function carregarMetas() {
    const lista = document.getElementById('lista-metas');
    const m = JSON.parse(localStorage.getItem('metas') || '[]');
    if (lista) lista.innerHTML = m.map(i => `<li>🎯 ${i.texto}</li>`).join('');
}

function salvarDiario() {
    const texto = document.getElementById('entrada-diario').value;
    if (!texto) return;
    const d = JSON.parse(localStorage.getItem('diario') || '[]');
    d.push({ id: Date.now(), texto, data: new Date().toLocaleDateString('pt-BR') });
    localStorage.setItem('diario', JSON.stringify(d));
    document.getElementById('entrada-diario').value = '';
    carregarDiario();
}

function carregarDiario() {
    const hist = document.getElementById('historico-diario');
    const d = JSON.parse(localStorage.getItem('diario') || '[]');
    if (hist) hist.innerHTML = d.map(i => `<div class="livro-card"><strong>${i.data}</strong><p style="margin-top:6px; color:var(--text-muted); font-size:14px;">${i.texto}</p></div>`).join('');
}

// ==========================================
// PERFIL & CONQUISTAS (FOTOS)
// ==========================================
function atualizarFotoPerfil(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('img-perfil').src = e.target.result;
        localStorage.setItem('foto_perfil', e.target.result);
    };
    reader.readAsDataURL(file);
}

function carregarFotoPerfil() {
    const fotoSalva = localStorage.getItem('foto_perfil');
    if (fotoSalva && document.getElementById('img-perfil')) {
        document.getElementById('img-perfil').src = fotoSalva;
    }
}

function adicionarFotoConquista(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const lembrancas = JSON.parse(localStorage.getItem('lembrancas_fotos') || '[]');
        lembrancas.push({ id: Date.now(), img: e.target.result });
        localStorage.setItem('lembrancas_fotos', JSON.stringify(lembrancas));
        carregarGaleriaConquistas();
    };
    reader.readAsDataURL(file);
}

function excluirFotoConquista(id) {
    let lembrancas = JSON.parse(localStorage.getItem('lembrancas_fotos') || '[]');
    lembrancas = lembrancas.filter(l => l.id !== id);
    localStorage.setItem('lembrancas_fotos', JSON.stringify(lembrancas));
    carregarGaleriaConquistas();
}

function carregarGaleriaConquistas() {
    const galeria = document.getElementById('galeria-conquistas');
    if (!galeria) return;
    const lembrancas = JSON.parse(localStorage.getItem('lembrancas_fotos') || '[]');
    
    const statFotos = document.getElementById('stat-fotos');
    if(statFotos) statFotos.innerText = lembrancas.length;

    if (lembrancas.length === 0) {
        galeria.innerHTML = `<p style="color:var(--text-muted); font-size:12px; grid-column: 1/-1;">Nenhuma foto adicionada ainda.</p>`;
        return;
    }
    galeria.innerHTML = lembrancas.map(l => `
        <div class="card-foto-conquista">
            <img src="${l.img}" alt="Conquista">
            <button class="btn-excluir" onclick="excluirFotoConquista(${l.id})">✕</button>
        </div>
    `).join('');
}

function atualizarEstatisticasPerfil() {
    const reflexoes = JSON.parse(localStorage.getItem('reflexoes') || '[]');
    const metas = JSON.parse(localStorage.getItem('metas') || '[]');
    const qualidades = JSON.parse(localStorage.getItem('qualidades') || '[]');

    if (document.getElementById('stat-reflexoes')) document.getElementById('stat-reflexoes').innerText = reflexoes.length;
    if (document.getElementById('stat-metas')) document.getElementById('stat-metas').innerText = metas.length;
    if (document.getElementById('stat-qualidades')) document.getElementById('stat-qualidades').innerText = qualidades.length;
    carregarGaleriaConquistas();
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    carregarTemaSalvo();
    carregarFotoPerfil();
    carregarCarreiras();
    navegar('inicio');
});