// NAVEGAÇÃO ENTRE TELAS
function navegar(idTela) {
    const telas = document.querySelectorAll('.tela');
    telas.forEach(tela => tela.classList.remove('ativa'));

    const telaAlvo = document.getElementById(`tela-${idTela}`);
    if (telaAlvo) {
        telaAlvo.classList.add('ativa');
    }

    if (idTela === 'reflexoes') carregarReflexoes();
    if (idTela === 'metas') carregarMetas();
    if (idTela === 'diario') carregarDiario();
}

// 1. REFLEXÕES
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

// 2. METAS
function adicionarMeta() {
    const inputMeta = document.getElementById('nova-meta');
    const textoMeta = inputMeta.value.trim();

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
    const metas = JSON.parse(localStorage.getItem('metas') || '[]');

    lista.innerHTML = metas.map(m => `
        <li>
            <input type="checkbox" ${m.concluida ? 'checked' : ''} onchange="alternarMeta(${m.id})">
            <span class="${m.concluida ? 'meta-concluida' : ''}">${m.texto}</span>
            <button class="btn-excluir" onclick="excluirMeta(${m.id})" title="Excluir">🗑️</button>
        </li>
    `).join('');
}

// 3. DIÁRIO (FORMATO CADERNO/LIVRO DE MEMÓRIAS)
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
    event.stopPropagation(); // Evita que ao clicar no botão de excluir o livro abra/feche
    let diario = JSON.parse(localStorage.getItem('diario') || '[]');
    diario = diario.filter(d => d.id !== id);
    localStorage.setItem('diario', JSON.stringify(diario));
    carregarDiario();
}

function carregarDiario() {
    const historico = document.getElementById('historico-diario');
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

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    navegar('inicio');
});