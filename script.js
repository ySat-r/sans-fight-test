// --- 1. CONFIGURAÇÃO INICIAL ---

// Encontra o elemento <canvas> que criamos no HTML
const canvas = document.getElementById('gameCanvas');
// Define o "contexto" de desenho como 2D. É o que nos deixa desenhar.
const ctx = canvas.getContext('2d');

// Ajusta o tamanho real do canvas (importante para o desenho)
// (Note que é diferente do tamanho no CSS)
canvas.width = 640;
canvas.height = 480;

// --- 2. O JOGADOR (A ALMA) ---

// Usamos um objeto para guardar as informações do jogador
let player = {
    x: canvas.width / 2,     // Posição X (começa no meio)
    y: canvas.height / 2,    // Posição Y (começa no meio)
    size: 16,                // Tamanho (16x16 pixels)
    color: 'red',            // Cor
    speed: 4                 // Velocidade de movimento
};

// --- 3. CONTROLES (TECLADO) ---

// Um objeto para guardar quais teclas estão sendo pressionadas
let keysPressed = {};

// Quando uma tecla é pressionada, guarda a informação
document.addEventListener('keydown', (event) => {
    keysPressed[event.key] = true;
});

// Quando uma tecla é solta, apaga a informação
document.addEventListener('keyup', (event) => {
    keysPressed[event.key] = false;
});

// --- 4. FUNÇÕES PRINCIPAIS ---

// Função para ATUALIZAR a lógica (ex: movimento)
function update() {
    // Verifica as teclas e move o jogador
    if (keysPressed['ArrowUp'] || keysPressed['w']) {
        player.y -= player.speed;
    }
    if (keysPressed['ArrowDown'] || keysPressed['s']) {
        player.y += player.speed;
    }
    if (keysPressed['ArrowLeft'] || keysPressed['a']) {
        player.x -= player.speed;
    }
    if (keysPressed['ArrowRight'] || keysPressed['d']) {
        player.x += player.speed;
    }

    // Limites da "caixa" (para o jogador não fugir)
    if (player.y < player.size / 2) player.y = player.size / 2;
    if (player.y > canvas.height - player.size / 2) player.y = canvas.height - player.size / 2;
    if (player.x < player.size / 2) player.x = player.size / 2;
    if (player.x > canvas.width - player.size / 2) player.x = canvas.width - player.size / 2;
}

// Função para DESENHAR tudo na tela
function draw() {
    // Define a cor do jogador
    ctx.fillStyle = player.color;
    
    // Desenha um retângulo na posição do jogador
    // (Mais tarde, você pode trocar isso por uma imagem de coração)
    ctx.fillRect(player.x - player.max / 2, player.y - player.size / 2, player.size, player.size);
}

// --- 5. O "GAME LOOP" (O CORAÇÃO DO JOGO) ---

// Esta é a função que roda o jogo. Ela se chama repetidamente.
function gameLoop() {
    // 1. Limpa a tela (apaga o frame anterior)
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 2. Atualiza a lógica (ex: calcula a nova posição do jogador)
    update();

    // 3. Desenha tudo de novo (na nova posição)
    draw();

    // 4. Pede ao navegador para chamar o gameLoop de novo (cria a animação)
    requestAnimationFrame(gameLoop);
}

// --- 6. INICIAR O JOGO ---
// Chama o loop pela primeira vez para o jogo começar!
gameLoop();