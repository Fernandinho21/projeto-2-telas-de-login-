// Simulação de banco de dados local
let bancoDados = {
    email: "",
    cpf: "",
    senha: ""
};

// Função para formatar o CPF automaticamente
function mascaraCPF(i) {
    let v = i.value;
    
    // Remove tudo o que não for dígito
    v = v.replace(/\D/g, ""); 
    // Coloca um ponto entre o terceiro e o quarto dígitos
    v = v.replace(/(\d{3})(\d)/, "$1.$2"); 
    // Coloca um ponto entre o sexto e o sétimo dígitos
    v = v.replace(/(\d{3})(\d)/, "$1.$2"); 
    // Coloca um hífen entre o nono e o décimo dígitos
    v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2"); 
    
    i.value = v;
}

function alternarTelas() {
    document.getElementById('tela-cadastro').classList.toggle('hidden');
    document.getElementById('tela-login').classList.toggle('hidden');
}

function salvarECadastrar() {
    const email = document.getElementById('cad-email').value;
    const cpf = document.getElementById('cad-cpf').value;
    const senha = document.getElementById('cad-senha').value;

    if (email && cpf.length === 14 && senha) {
        bancoDados.email = email;
        bancoDados.cpf = cpf;
        bancoDados.senha = senha;

        alert("Cadastro realizado com sucesso!");
        alternarTelas();
    } else {
        alert("Por favor, preencha todos os campos corretamente (CPF completo).");
    }
}

function autenticar() {
    const idDigitado = document.getElementById('login-id').value;
    const senhaDigitada = document.getElementById('login-senha').value;

    // Verifica se o login coincide com Email OU CPF e se a senha está correta
    if ((idDigitado === bancoDados.email || idDigitado === bancoDados.cpf) && 
         senhaDigitada === bancoDados.senha && bancoDados.senha !== "") {
        alert("✅ Acesso Permitido! Bem-vindo ao sistema.");
    } else {
        alert("❌ Acesso Negado! Usuário ou senha incorretos.");
    }
}