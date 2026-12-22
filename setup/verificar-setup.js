// Confere se as ferramentas do treinamento estão instaladas e configuradas.
// Como usar: node setup/verificar-setup.js

const { execSync } = require("node:child_process");

function rodar(comando) {
  try {
    return execSync(comando, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return null;
  }
}

function versaoMinima(atual, minima) {
  const a = atual.split(".").map(Number);
  const m = minima.split(".").map(Number);
  for (let i = 0; i < m.length; i++) {
    if ((a[i] ?? 0) > m[i]) return true;
    if ((a[i] ?? 0) < m[i]) return false;
  }
  return true;
}

const checagens = [
  {
    nome: "Node 22.12 ou mais novo",
    ok: () => versaoMinima(process.versions.node, "22.12.0"),
    detalhe: () => `versão atual: ${process.versions.node}`,
    dica: "Instale o Node LTS (veja setup/README.md, parte do seu sistema)",
  },
  {
    nome: "Git instalado",
    ok: () => rodar("git --version") !== null,
    detalhe: () => rodar("git --version"),
    dica: "Instale o Git (veja setup/README.md)",
  },
  {
    nome: "Nome configurado no git",
    ok: () => Boolean(rodar("git config --global user.name")),
    detalhe: () => rodar("git config --global user.name"),
    dica: 'Rode: git config --global user.name "Seu Nome"',
  },
  {
    nome: "E-mail configurado no git",
    ok: () => Boolean(rodar("git config --global user.email")),
    detalhe: () => rodar("git config --global user.email"),
    dica: 'Rode: git config --global user.email "seu-email-pessoal@exemplo.com"',
  },
  {
    nome: "VS Code no terminal (comando code)",
    ok: () => rodar("code --version") !== null,
    detalhe: () => (rodar("code --version") || "").split("\n")[0],
    dica: "Instale o VS Code e reabra o terminal (veja setup/README.md)",
  },
  {
    nome: "Docker funcionando sem sudo",
    ok: () => rodar("docker info") !== null,
    detalhe: () => rodar("docker --version"),
    dica: "Só necessário na semana 3. Instale o Docker (veja setup/README.md) e confira se ele está aberto/rodando",
  },
  {
    nome: "Docker Compose",
    ok: () => rodar("docker compose version") !== null,
    detalhe: () => rodar("docker compose version"),
    dica: "Só necessário na semana 3 (veja setup/README.md)",
  },
  {
    nome: "GitHub CLI logado",
    ok: () => rodar("gh auth status") !== null,
    detalhe: () => "ok",
    dica: "Instale o GitHub CLI (veja setup/README.md) e rode: gh auth login",
  },
];

let falhas = 0;
for (const c of checagens) {
  if (c.ok()) {
    console.log(`✅ ${c.nome} (${c.detalhe()})`);
  } else {
    falhas++;
    console.log(`❌ ${c.nome}\n   → ${c.dica}`);
  }
}

console.log(falhas === 0 ? "\nSetup pronto!" : `\nFaltam ${falhas} item(ns). Ajuste e rode de novo.`);
process.exitCode = falhas === 0 ? 0 : 1;
