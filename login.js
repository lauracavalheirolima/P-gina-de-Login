const formularioLogin = document.getElementById('formLogin');

const validarLogin = () => {
    // Pega os dados digitados nos campos de login.
    const emailDigitado = document.getElementById('inputLogin').value.trim();
    const senhaDigitada = document.getElementById('inputSenha').value;

    // 1. Recupera a lista de usuários salva no localStorage.
    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios') || '[]');

    // 2. Procura um usuário com o mesmo e-mail e senha.
    const usuarioEncontrado = usuariosSalvos.find(
        (user) => user.email === emailDigitado && user.senha === senhaDigitada
    );

    // 3. Se encontrar, salva o usuário conectado e redireciona.
    if (usuarioEncontrado) {
        localStorage.setItem('usuarioLogado', JSON.stringify({
            nome: usuarioEncontrado.nome,
            sobrenome: usuarioEncontrado.sobrenome,
            email: usuarioEncontrado.email
        }));

        alert('Login realizado com sucesso! Bem-vindo(a), ' + usuarioEncontrado.nome);
        window.location.href = 'principal.html';
    } else {
        alert('E-mail ou senha incorretos.');
    }
};

formularioLogin.addEventListener('submit', (event) => {
    event.preventDefault();
    validarLogin();
});
