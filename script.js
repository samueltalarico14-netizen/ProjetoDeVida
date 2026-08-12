// ==========================================
// 1. NAVEGAÇÃO ENTRE TELAS
// ==========================================
function navegar(idTela) {
    // Oculta todas as telas
    const telas = document.querySelectorAll('.tela');
    telas.forEach(tela => tela.classList.remove('ativa'));

    // Exibe a tela selecionada
    const telaAlvo = document.getElementById(`tela-${idTela}`);
    if (telaAlvo) {
        telaAlvo.classList.add('ativa');
    }

    // Carrega os dados salvos correspondentes à tela aberta
    if (idTela === 'conversar') carregarReflexoesGuiadas();
    if (idTela === 'autoestima') carregarAutoestima();
    if (idTela === 'reflexoes') carregarReflexoes();
    if (idTela === 'metas') carregarMetas();
    if (idTela === 'diario') carregarDiario();
}

// ==========================================
// 2. REFLEXÃO GUIADA (COM ABAS E EXEMPLOS)
// ==========================================
function mudarAbaReflexao(idPilar, event) {
    // Atualiza os botões das abas
    const botoes = document.querySelectorAll('.aba-btn');
    botoes.forEach(btn => btn.classList.remove('ativa'));
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('ativa');
    }

    // Alterna a exibição do pilar correspondente
    const pilares = document.querySelectorAll('.conteudo-pilar');
    pilares.forEach(p => p.classList.remove('pilar-ativo'));

    const pilarAlvo = document.getElementById(idPilar);
    if (pilarAlvo) pilarAlvo.classList.add('pilar-ativo');
}

function usarExemplo(idCampo, textoExemplo) {
    const campo = document.getElementById(idCampo);
    if (campo) {
        campo.value = textoExemplo;
        campo.focus();
    }
}

function salvarReflexaoGuiadaCompleta() {
    const respostas = {
        id: Date.now(),
        data: new Date().toLocaleDateString('pt-BR'),
        pilar1_valores: document.getElementById('ref-pilar1-1')?.value || '',
        pilar1_forcas: document.getElementById('ref-pilar1-2')?.value || '',
        pilar2_energia: document.getElementById('ref-pilar2-1')?.value || '',
        pilar3_visao: document.getElementById('ref-pilar3-1')?.value || '',
        pilar4_passo: document.getElementById('ref-pilar4-1')?.value || ''
    };

    if (!respostas.pilar1_valores && !respostas.pilar2_energia && !respostas.pilar3_visao) {
        alert("Preencha ao menos alguns campos antes de salvar seu mapeamento.");
        return;
    }

    const historico = JSON.parse(localStorage.getItem('reflexoes_guiadas') || '[]');
    historico.push(respostas);
    localStorage.setItem('reflexoes_guiadas', JSON.stringify(historico));

    const status = document.getElementById('status-salvamento');
    if (status) {
        status.innerText = "✓ Mapeamento salvo!";
        setTimeout(() => { status.innerText = ""; }, 3000);
    }

    carregarReflexoesGuiadas();
}

function carregarReflexoesGuiadas() {
    const lista = document.getElementById('historico-reflexoes-guiadas');
    if (!lista) return;

    const historico = JSON.parse(localStorage.getItem('reflexoes_guiadas') || '[]');

    if (historico.length === 0) {
        lista.innerHTML = '<p class="vazio">Nenhum mapeamento completo realizado ainda.</p>';
        return;
    }

    lista.innerHTML = historico.slice().reverse().map(h => `
        <div class="item-salvo">
            <div class="item-header">
                <strong>🗺️ Mapeamento de Vida - ${h.data}</strong>
                <button class="btn-excluir" onclick="excluirReflexaoGuiada(${h.id})" title="Excluir">🗑️</button>
            </div>
            <p><strong>Visão de Futuro:</strong> ${h.pilar3_visao || 'Não preenchido'}</p>
            <p><strong>Próximo Passo:</strong> ${h.pilar4_passo || 'Não preenchido'}</p>
        </div>
    `).join('');
}

function excluirReflexaoGuiada(id) {
    let historico = JSON.parse(localStorage.getItem('reflexoes_guiadas') || '[]');
    historico = historico.filter(h => h.id !== id);
    localStorage.setItem('reflexoes_guiadas', JSON.stringify(historico));
    carregarReflexoesGuiadas();
}

// ==========================================
// 3. ESPAÇO AUTOESTIMA & ACOLHIMENTO
// ==========================================
function adicionarQualidade() {
    const input = document.getElementById('nova-qualidade');
    const texto = input ? input.value.trim() : '';
    if (!texto) return;

    const qualidades = JSON.parse(localStorage.getItem('qualidades') || '[]');
    qualidades.push({ id: Date.now(), texto: texto });
    localStorage.setItem('qualidades', JSON.stringify(qualidades));

    input.value = '';
    carregarAutoestima();
}

function excluirQualidade(id) {
    let qualidades = JSON.parse(localStorage.getItem('qualidades') || '[]');
    qualidades = qualidades.filter(q => q.id !== id);
    localStorage.setItem('qualidades', JSON.stringify(qualidades));
    carregarAutoestima();
}

function preencherExemploAutoestima() {
    const duro = document.getElementById('pensamento-duro');
    const gentil = document.getElementById('pensamento-gentil');
    if (duro && gentil) {
        duro.value = "Eu deveria estar mais avançado na vida e não cometer erros.";
        gentil.value = "Cada pessoa tem seu próprio ritmo. Errar faz parte do aprendizado e não define o meu valor.";
    }
}

function salvarReenquadramento() {
    const duro = document.getElementById('pensamento-duro')?.value;
    const gentil = document.getElementById('pensamento-gentil')?.value;

    if (!duro || !gentil) {
        alert("Preencha ambos os campos para registrar seu acolhimento.");
        return;
    }

    const acolhimentos = JSON.parse(localStorage.getItem('acolhimentos') || '[]');
    acolhimentos.push({ id: Date.now(), duro: duro, gentil: gentil, data: new Date().toLocaleDateString('pt-BR') });
    localStorage.setItem('acolhimentos', JSON.stringify(acolhimentos));

    document.getElementById('pensamento-duro').value = '';
    document.getElementById('pensamento-gentil').value = '';
    carregarAutoestima();
}

function excluirAcolhimento(id) {
    let acolhimentos = JSON.parse(localStorage.getItem('acolhimentos') || '[]');
    acolhimentos = acolhimentos.filter(a => a.id !== id);
    localStorage.setItem('acolhimentos', JSON.stringify(acolhimentos));
    carregarAutoestima();
}

function carregarAutoestima() {
    // Qualidades / Pontos Fortes
    const listaQualidades = document.getElementById('lista-qualidades');
    const qualidades = JSON.parse(localStorage.getItem('qualidades') || '[]');
    if (listaQualidades) {
        listaQualidades.innerHTML = qualidades.map(q => `
            <li>
                ✨ ${q.texto}
                <button class="btn-excluir" onclick="excluirQualidade(${q.id})">✕</button>
            </li>
        `).join('');
    }

    // Acolhimentos / Autocompaixão
    const historico = document.getElementById('historico-autocompaixao');
    const acolhimentos = JSON.parse(localStorage.getItem('acolhimentos') || '[]');
    if (historico) {
        historico.innerHTML = acolhimentos.slice().reverse().map(a => `
            <div class="card-acolhimento">
                <div class="item-header">
                    <span class="duro">💭 "${a.duro}"</span>
                    <button class="btn-excluir" onclick="excluirAcolhimento(${a.id})" title="Excluir">🗑️</button>
                </div>
                <div class="gentil">💚 ${a.gentil}</div>
            </div>
        `).join('');
    }
}

// ==========================================
// 4. REFLEXÕES LIVRES
// ==========================================
function salvarReflexaoLivre() {
    const titulo = document.getElementById('titulo-reflexao').value;
    const texto = document.getElementById('texto-reflexao').value;

    if (!titulo || !texto) {
        alert("Preencha o título e o conteúdo antes de salvar.");
        return;
    }

    const reflexoes = JSON.parse(localStorage.getItem('reflexoes') || '[]');
    reflexoes.push({
        id: Date.now(),
        titulo: titulo,
        texto: texto,
        data: new Date().toLocaleDateString('pt-BR')
    });

    localStorage.setItem('reflexoes', JSON.stringify(reflexoes));
    document.getElementById('titulo-reflexao').value = '';
    document.getElementById('texto-reflexao').value = '';
    carregarReflexoes();
}

function excluirReflexao(id) {
    let reflexoes = JSON.parse(localStorage.getItem('reflexoes') || '[]');
    reflexoes = reflexoes.filter(r => r.id !== id);
    localStorage.setItem('reflexoes', JSON.stringify(reflexoes));
    carregarReflexoes();
}

function carregarReflexoes() {
    const lista = document.getElementById('lista-reflexoes');
    if (!lista) return;

    const reflexoes = JSON.parse(localStorage.getItem('reflexoes') || '[]');

    lista.innerHTML = reflexoes.map(r => `
        <div class="item-salvo">
            <div class="item-header">
                <h3>${r.titulo}</h3>
                <button class="btn-excluir" onclick="excluirReflexao(${r.id})" title="Excluir">🗑️</button>
            </div>
            <p>${r.texto}</p>
            <small>Registrado em: ${r.data}</small>
        </div>
    `).join('');
}

// ==========================================
// 5. METAS (CHECKLIST)
// ==========================================
function adicionarMeta() {
    const inputMeta = document.getElementById('nova-meta');
    const textoMeta = inputMeta ? inputMeta.value.trim() : '';

    if (!textoMeta) return;

    const metas = JSON.parse(localStorage.getItem('metas') || '[]');
    metas.push({ id: Date.now(), texto: textoMeta, concluida: false });

    localStorage.setItem('metas', JSON.stringify(metas));
    inputMeta.value = '';
    carregarMetas();
}

function alternarMeta(id) {
    const metas = JSON.parse(localStorage.getItem('metas') || '[]');
    const meta = metas.find(m => m.id === id);
    if (meta) {
        meta.concluida = !meta.concluida;
        localStorage.setItem('metas', JSON.stringify(metas));
        carregarMetas();
    }
}

function excluirMeta(id) {
    let metas = JSON.parse(localStorage.getItem('metas') || '[]');
    metas = metas.filter(m => m.id !== id);
    localStorage.setItem('metas', JSON.stringify(metas));
    carregarMetas();
}

function carregarMetas() {
    const lista = document.getElementById('lista-metas');
    if (!lista) return;

    const metas = JSON.parse(localStorage.getItem('metas') || '[]');

    lista.innerHTML = metas.map(m => `
        <li>
            <input type="checkbox" ${m.concluida ? 'checked' : ''} onchange="alternarMeta(${m.id})">
            <span class="${m.concluida ? 'meta-concluida' : ''}">${m.texto}</span>
            <button class="btn-excluir" onclick="excluirMeta(${m.id})" title="Excluir">🗑️</button>
        </li>
    `).join('');
}

// ==========================================
// 6. DIÁRIO (FORMATO CADERNO/LIVRO)
// ==========================================
function salvarDiario() {
    const texto = document.getElementById('entrada-diario').value;
    if (!texto) return;

    const diario = JSON.parse(localStorage.getItem('diario') || '[]');
    diario.push({
        id: Date.now(),
        texto: texto,
        data: new Date().toLocaleDateString('pt-BR'),
        hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    });

    localStorage.setItem('diario', JSON.stringify(diario));
    document.getElementById('entrada-diario').value = '';
    carregarDiario();
}

function alternarLivro(id) {
    const elementoConteudo = document.getElementById(`livro-conteudo-${id}`);
    const elementoLivro = document.getElementById(`livro-${id}`);
    
    if (elementoConteudo && elementoLivro) {
        elementoConteudo.classList.toggle('aberto');
        elementoLivro.classList.toggle('livro-aberto');
    }
}

function excluirDiario(id, event) {
    if (event) event.stopPropagation(); // Evita expandir o livro ao clicar na lixeira
    let diario = JSON.parse(localStorage.getItem('diario') || '[]');
    diario = diario.filter(d => d.id !== id);
    localStorage.setItem('diario', JSON.stringify(diario));
    carregarDiario();
}

function carregarDiario() {
    const historico = document.getElementById('historico-diario');
    if (!historico) return;

    const diario = JSON.parse(localStorage.getItem('diario') || '[]');

    if (diario.length === 0) {
        historico.innerHTML = '<p class="vazio">Nenhuma página de diário escrita ainda.</p>';
        return;
    }

    historico.innerHTML = diario.slice().reverse().map(d => `
        <div class="livro-card" id="livro-${d.id}" onclick="alternarLivro(${d.id})">
            <div class="livro-capa">
                <div class="livro-titulo">
                    <span class="icone-livro">📖</span>
                    <strong>Página do dia ${d.data}</strong>
                </div>
                <div class="livro-acoes">
                    <small>${d.hora}</small>
                    <button class="btn-excluir" onclick="excluirDiario(${d.id}, event)" title="Apagar página">🗑️</button>
                </div>
            </div>
            <div class="livro-conteudo" id="livro-conteudo-${d.id}">
                <p>${d.texto}</p>
            </div>
        </div>
    `).join('');
}

// ==========================================
// INICIALIZAÇÃO DA APLICAÇÃO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    navegar('inicio');
});