// script.js

let carrinho = [];

// Função para adicionar itens ao carrinho
function adicionarAoCarrinho(nome, preco) {
    const itemExistente = carrinho.find(item => item.nome === nome);
    
    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({ nome, preco, quantidade: 1 });
    }
    
    atualizarContador();
    
    // Feedback visual rápido
    const btnCart = document.querySelector('.cart-btn');
    btnCart.style.transform = 'scale(1.1)';
    setTimeout(() => btnCart.style.transform = 'scale(1)', 200);
}

// Atualiza o número de itens na bolinha do cabeçalho
function atualizarContador() {
    const contador = document.getElementById('cart-count');
    const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
    contador.innerText = totalItens;
}

// Remove item do carrinho
function removerItem(index) {
    carrinho[index].quantidade -= 1;
    if (carrinho[index].quantidade === 0) {
        carrinho.splice(index, 1);
    }
    renderizarCarrinho();
    atualizarContador();
}

// Abre o modal
function abrirCarrinho() {
    document.getElementById('cart-modal').style.display = 'flex';
    renderizarCarrinho();
}

// Fecha o modal
function fecharCarrinho() {
    document.getElementById('cart-modal').style.display = 'none';
}

// Constrói o HTML de dentro do carrinho
function renderizarCarrinho() {
    const containerItens = document.getElementById('cart-items');
    const containerTotal = document.getElementById('cart-total');
    
    containerItens.innerHTML = '';
    
    if (carrinho.length === 0) {
        containerItens.innerHTML = '<div class="empty-cart"><p>🛒 Seu carrinho está vazio no momento.</p></div>';
        containerTotal.innerText = 'Total: R$ 0,00';
        return;
    }

    let valorTotal = 0;

    carrinho.forEach((item, index) => {
        const subtotal = item.preco * item.quantidade;
        valorTotal += subtotal;
        
        containerItens.innerHTML += `
            <div class="cart-item">
                <div class="item-details">
                    <h4>${item.quantidade}x ${item.nome}</h4>
                    <small>R$ ${item.preco.toFixed(2).replace('.', ',')} un.</small>
                </div>
                <div class="item-actions">
                    <span>R$ ${subtotal.toFixed(2).replace('.', ',')}</span>
                    <button class="remove-btn" onclick="removerItem(${index})" title="Remover">-</button>
                </div>
            </div>
        `;
    });

    containerTotal.innerText = `Total: R$ ${valorTotal.toFixed(2).replace('.', ',')}`;
}

// Finaliza o pedido e manda pro zap
function enviarPedidoWhatsApp() {
    if (carrinho.length === 0) {
        alert("Adicione alguns doces maravilhosos ao carrinho primeiro! 🧁");
        return;
    }

    const nome = document.getElementById('nome').value;
    const endereco = document.getElementById('endereco').value;
    const pagamento = document.getElementById('pagamento').value;

    if (!nome || !endereco || !pagamento) {
        alert("Por favor, preencha todos os campos para finalizarmos seu pedido.");
        return;
    }

    // ==========================================
    // SEU NÚMERO DE WHATSAPP AQUI
    // ==========================================
    const telefoneWhatsApp = "5511900000000"; 
    
    let mensagem = `*🧁 NOVO PEDIDO - DOCERIA DELÍCIA 🧁*\n\n`;
    mensagem += `*Cliente:* ${nome}\n\n`;
    mensagem += `*Pedido:*\n`;
    
    let valorTotal = 0;

    carrinho.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        valorTotal += subtotal;
        mensagem += `▫️ ${item.quantidade}x ${item.nome} (R$ ${subtotal.toFixed(2)})\n`;
    });

    mensagem += `\n💰 *Valor Total: R$ ${valorTotal.toFixed(2)}*\n\n`;
    mensagem += `*Entrega e Pagamento:*\n`;
    mensagem += `📍 Endereço: ${endereco}\n`;
    mensagem += `💳 Forma de Pagamento: ${pagamento}\n\n`;
    mensagem += `_Agradecemos a preferência!_`;

    const urlWhatsApp = `https://wa.me/${telefoneWhatsApp}?text=${encodeURIComponent(mensagem)}`;
    
    window.open(urlWhatsApp, '_blank');
}

// Fechar modal se clicar fora do card branco
window.onclick = function(event) {
    const modal = document.getElementById('cart-modal');
    if (event.target == modal) {
        fecharCarrinho();
    }
}