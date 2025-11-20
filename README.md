# Gerenciador de Perfil

Aplicação web simples feito em grupo que simula um fluxo de login e gerenciamento de perfil com persistência em `localStorage`. O usuário é redirecionado para uma tela de cartão de visita onde pode editar seus dados, alternar tema, escolher cor da fonte e receber notificações visuais.

![Captura da interface](pictures/print.png)

## Funcionalidades

- **Login fictício**: basta informar um identificador (ex.: `admin` já pré-cadastrado) para carregar um perfil.
- **Persistência local**: dados do perfil são salvos em `localStorage`, incluindo preferências de tema, cor da fonte e foto.
- **Cadastro dinâmico**: se o ID digitado não existir, a página gera um formulário para criar um novo registro e sorteia automaticamente um avatar.
- **Personalização visual**: alterna entre temas claro/escuro e diversas cores de tipografia, atualizando estilos em tempo real.
- **Feedback ao usuário**: notificações animadas informam sucesso, erros e etapas importantes (login, cadastro, logout).

## Estrutura do Projeto

- `index.html`: tela inicial com o campo de ID e botão de entrada.
- `perfil.html`: cartão de perfil com campos editáveis, controles de estilo e botão de logout.
- `script.js`: lógica de login, cadastro, persistência, sorteio de imagens, notificações e troca de tema.
- `pictures/`: imagens usadas como avatares (`exemplo1.png`, `exemplo2.png`, `exemplo3.png`, `unknown.png`) e a captura `print.png`.

## Como Executar

1. Faça o download ou clone os arquivos para o computador.
2. Abra `index.html` em qualquer navegador moderno (duplo clique ou utilizando uma extensão como Live Server).
3. Digite um ID:
   - Use `admin` para carregar o perfil de demonstração.
   - Informe qualquer outro identificador para criar um novo perfil.
4. Na tela de perfil, edite os campos desejados, escolha tema/cor e clique em **Sair** para retornar.

> Os dados permanecem salvos no `localStorage` do navegador até que sejam removidos manualmente ou que o cache seja limpo.

## Tecnologias

- HTML5 + CSS3 (inline nos arquivos)
- JavaScript puro (DOM API e `localStorage`)
- Bootstrap Icons (para ícones na tela de perfil)


Projeto acadêmico para demonstrar manipulação de DOM e armazenamento local sem backend.

