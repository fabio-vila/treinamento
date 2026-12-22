# Setup do primeiro dia

Feito junto com o mentor, no seu notebook. Meta: sair do dia com git, VS Code e Node instalados,
uma conta pessoal no GitHub e o seu repositório de treino criado.

## 0. Contas pessoais

- [ ] **GitHub:** crie em <https://github.com/signup> com o seu e-mail pessoal e ative a verificação
      em duas etapas (Settings → Password and authentication).
- [ ] **Claude:** conta pessoal em <https://claude.ai>, para usar como professor (veja os [combinados](../COMBINADOS.md)).

## 1. Instalar as ferramentas

Você vai precisar de: **git**, **GitHub CLI** (`gh`), **Node 22.12 ou mais novo**, **VS Code** e,
na semana 3, **Docker**. Siga só a parte do seu sistema.

### Linux (Ubuntu, Mint e parecidos)

Abra o Terminal (`Ctrl+Alt+T`). Quando pedir senha (`sudo`), é a senha do seu usuário; ela não
aparece enquanto você digita, e isso é normal.

```bash
sudo apt update
sudo apt install -y git gh curl
```

Node pelo `nvm` (a versão do `apt install nodejs` costuma ser antiga demais):

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
# feche e abra o terminal
nvm install --lts
```

VS Code: baixe o `.deb` em <https://code.visualstudio.com/download> e instale com
`sudo apt install -y ./code_*.deb` (na pasta Downloads). Evite a versão Flatpak: o terminal dela
não enxerga o Node e o git.

Docker (pode deixar para a semana 3):

```bash
sudo apt install -y docker.io docker-compose-v2
sudo usermod -aG docker $USER
# saia da sessão e entre de novo
```

### Windows

Abra o **PowerShell** e rode uma linha de cada vez:

```powershell
winget install --id Git.Git -e
winget install --id GitHub.cli -e
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Microsoft.VisualStudioCode -e
```

Feche e abra o terminal depois de instalar. Durante o treinamento, use o **Git Bash** (veio com o Git):
os comandos são os mesmos do Linux. No VS Code: `Ctrl+Shift+P` → "Terminal: Select Default Profile" → Git Bash.

Docker (semana 3): instale o **Docker Desktop** (<https://www.docker.com/products/docker-desktop/>).
Ele pede para ativar o WSL 2; siga o instalador e reinicie.

### macOS

Instale o Homebrew (<https://brew.sh>) e depois:

```bash
brew install git gh node
brew install --cask visual-studio-code
brew install --cask docker     # semana 3
```

## 2. Configurar o git

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email-pessoal@exemplo.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
```

## 3. Entrar no GitHub pelo terminal

```bash
gh auth login
```

Escolha: GitHub.com → HTTPS → "Login with a web browser". Copie o código que aparecer e confirme no navegador.

## 4. Criar o seu repositório de treino

Este roteiro é um **modelo**. Você cria uma cópia sua, na sua conta:

```bash
mkdir -p ~/projetos && cd ~/projetos
gh repo create treinamento --public --clone \
  --template anderson-henriqq/treinamento-aprendiz
cd treinamento
code .
```

Depois, no GitHub, abra o repositório → **Settings** → **Collaborators** → **Add people** e adicione o
mentor (`anderson-henriqq`). É assim que ele revisa os seus PRs.

## 5. Conferir se está tudo certo

Dentro da pasta do repositório:

```bash
node setup/verificar-setup.js
```

Tudo com ✅? Setup pronto. O Docker só precisa estar ✅ a partir da semana 3.

## 6. Extensões do VS Code (opcional, mas ajuda)

- **Live Server** (Ritwick Dey): abre o HTML no navegador e recarrega quando você salva.
- **Prettier**: arruma a formatação do código.
- **Vue (Official)**: para a semana 3.
- **Portuguese (Brazil) Language Pack**: se preferir o VS Code em português.
