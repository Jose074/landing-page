// JavaScript simples para iniciantes

// Espera a página carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    
    // Função para rolar suavemente quando clicar nos links do menu
    const links = document.querySelectorAll('nav a');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Adiciona efeito nos botões quando passar o mouse
    const botoes = document.querySelectorAll('.botao-principal');
    
    botoes.forEach(botao => {
        botao.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        botao.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Alerta simples quando clicar no botão
    botoes.forEach(botao => {
        botao.addEventListener('click', function() {
            alert('Obrigado pelo interesse! Em breve você será redirecionado para o pagamento.');
        });
    });
    
    console.log('JavaScript carregado!');
});