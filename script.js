const body = document.body;
const loginInput = body.querySelector("#login-input");
const loginBtn = body.querySelector("#login-btn");

const inputsEmGeral = document.getElementsByTagName("input");

const card = document.getElementById("container"); // O cartão de visita
const nameInput = card.querySelector("#name-input");
const ageInput = card.querySelector("#age-input");
const emailInput = card.querySelector("#email-input");
const themeSelect = card.querySelector("#theme-select");
const fontSelect = card.querySelector("#font-select");
const logoutBtn = card.querySelector("#logout-btn");
const img = card.querySelector("#img");


// Conta teste
admin = {
    admin_nome: "Admin Rodrigues",
    admin_idade: 27,
    admin_email: "admin@gmail.com",
    admin_tema: "dark",
    admin_fonte: "white",
    admin_img: "./pictures/exemplo1.png"
}

userDadosString = JSON.stringify(admin)
localStorage.setItem("admin", userDadosString)

if (loginBtn) {

    loginBtn.addEventListener('click', (e) => {

        if (loginInput.value != "") {
            localStorage.setItem("currentUserId", loginInput.value);
            window.location.href = "perfil.html";
        } else {
            alert("Digite algum id")
        }
    })

}





function iniciarPerfil() {
    let currentUser = localStorage.getItem("currentUserId");

    // Capturando o título da header(h1) e personalizando com o nome do id
    const headerTitle = document.getElementsByTagName('h1');
    headerTitle[0].innerText = `Perfil de ${currentUser}`

    // Verificando se existe esse ID
    if (currentUser in localStorage) {

        // Recuperando dados e já convertendo pra objeto javascript
        const user = JSON.parse(localStorage.getItem(currentUser))
        // Retirando os valores(sem as chaves) desse objeto pra popular os inputs
        const userValues = Object.values(user) // obs: estou retornando um array pra variável 'userValues' com os valores salvos

        // A lista contém por exemplo ['José da Manga Rodrigues', 27...] então vou populando na ordem
        nameInput.value = userValues[0];
        ageInput.value = userValues[1];
        emailInput.value = userValues[2];
        themeSelect.value = userValues[3];
        fontSelect.value = userValues[4];
        img.setAttribute("src", userValues[5]);

        // Colocando tema dark
        if (themeSelect.value == "dark") {
            body.classList.add("dark-theme");
            card.classList.add("dark-card")
            for (input of inputsEmGeral) {
                input.classList.add("dark-theme");
            }
        }
        // Colocando cor da fonte
        card.style.color = fontSelect.value;

        logoutBtn.addEventListener('click', () => {
            alert("Volte Sempre!");
            window.location.href = "index.html";
            localStorage.removeItem("currentUserId");
        })

        notificacao(`Bem-vindo de volta ${currentUser}!`, "coral")

    } else {
        // Se não existir o ID
        notificacao("Essa conta não existe, cadastre agora!", "pink", "darkred")
        logoutBtn.remove();
        cadastrar(currentUser);
    }
}




function cadastrar(currentUser) {

    // Criando o botão que confirma cadastro
    const saveBtn = document.createElement("button");
    saveBtn.classList.add("perfil-btn")
    saveBtn.innerText = "Cadastrar"
    card.appendChild(saveBtn)


    saveBtn.addEventListener('click', async () => {

        if (verificaInputs(nameInput, ageInput, emailInput)) {

            let dadosCadastro = {}
            dadosCadastro[`${currentUser}_nome`] = nameInput.value;
            dadosCadastro[`${currentUser}_idade`] = ageInput.value;
            dadosCadastro[`${currentUser}_email`] = emailInput.value;
            dadosCadastro[`${currentUser}_tema`] = themeSelect.value;
            dadosCadastro[`${currentUser}_fonte`] = fontSelect.value;
            dadosCadastro[`${currentUser}_foto`] = sorteiaFoto();

            const dadosCadastroString = JSON.stringify(dadosCadastro);
            localStorage.setItem(currentUser, dadosCadastroString);

            const delay = (milesimos) => new Promise(res => setTimeout(res, milesimos));
            alert(`ID ${currentUser} cadastrado com sucesso!`)
            notificacao("Conta cadastrada!", "darkgreen", "lightgreen");
            await delay(2000);
            notificacao("Redirecionando pra página inicial...", "darkgreen", "lightgreen");
            await delay(2000);

            localStorage.removeItem("currentUserId");
            window.location.href = "index.html";
        } else {
            alert("Por favor, preencha todos os campos.");
        }

    })

}


function verificaInputs(nameInput, ageInput, emailInput) {

    // Função que verifica se os inputs estão preenchidos
    return nameInput.value != "" && ageInput.value != "" && emailInput.value != "";
}




function sorteiaFoto() {
    /*
    Cria uma lista de imagens e sorteia um numero de 0 a 2
    retorna apenas uma string da lista com o índice baseado no sorteio
    depois essa string será usada como atributo no src="..." do <img> no cartão de visita
    */
    const imagens = ["./pictures/exemplo1.png", "./pictures/exemplo2.png", "./pictures/exemplo3.png"];
    let numeroSorteado = undefined;

    do { numeroSorteado = Math.floor(Math.random() * 10) }
    while (numeroSorteado > 2)


    return imagens[numeroSorteado]
}




async function notificacao(mensagem, corFundo = "white", corTexto = "black") {
    // Cria uma div de notificação na tela (está estilizada no css do perfil.html)
    let notificacao = document.createElement('div');
    notificacao.classList.add('notificacao');
    notificacao.style.backgroundColor = corFundo;
    notificacao.style.color = corTexto;

    // Colocando um ícone do Bootstrap Icons e a mensagem
    notificacao.innerHTML = `<i class="bi bi-info-circle"></i> ${mensagem}`;

    body.appendChild(notificacao);

    // Aqui irei colocar a opacidade em 100% depois de meio segundo e em 0% depois de 4 segundos
    // Com o "transition" no css(.notificacao) acontece uma animação suave dessa troca de opacidade

    // Função que faz o programa esperar um tempo em milésimos para continuar rodando
    const delay = (milesimos) => new Promise(res => setTimeout(res, milesimos));

    await delay(500);
    notificacao.style.opacity = 1;
    notificacao.style.transform = "translateY(0px)" // Deslocando a notificação pra cima (animação pra ficar bonito)
    await delay(4000);
    notificacao.style.opacity = 0;
    notificacao.style.transform = "translateY(20px)" // Deslocando a notificação pra baixo de novo
    await delay(100);
    notificacao.remove();
}




function mudarTema() {
    if (themeSelect.value == "dark") {
        body.classList.add("dark-theme")
        card.classList.add("dark-card")
        for (input of inputsEmGeral) {
            input.classList.add("dark-theme")
        }
    } else {
        body.classList.remove("dark-theme")
        card.classList.remove("dark-card")
        for (input of inputsEmGeral) {
            input.classList.remove("dark-theme")
        }
    }

    card.style.color = fontSelect.value;
    card.style.outline = `1px solid ${fontSelect.value}`
}









/*
No localStorage será armazenado:
    currentUserId -> digitado no loginInput

    userDados = {
        user_nome: nameInput.value,
        user_idade: agelInput.value,
        user_email: emailInput.value,
        user_tema: themeSelect.value,
        user_fonte: fontSelect.value
    }

    OBS: Tem que ser convertido PRA JSON


*/