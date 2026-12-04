// CADASTRO DE ALUNOS — notas transcritas das planilhas de 2026.
// O acesso é feito pelo primeiro nome e último sobrenome do aluno.
// Quando houve recuperação, foi utilizada a "Média Final C/REAV".
// Bimestres não utilizados ficam como null e aparecem como "-".

const alunos = [
  {
    cpf: "",
    nome: "Anna Clara de Souza Andrade",
    acesso: "Anna Andrade",
    notas: {
      operador: [7.0, 6.0, null, null],
      redes: [7.1, 6.0, null, null],
      agente: [9.0, 9.2, null, null],
      montador: [6.0, 6.0, null, null],
      web: [null, null, 8.0, 6.6],
      mobile: [null, null, 8.0, 6.6]
    }
  },
  {
    cpf: "",
    nome: "Douglas da Silva de Andrade Santos",
    acesso: "Douglas Santos",
    notas: {
      operador: [8.0, 5.9, null, null],
      redes: [8.8, 5.9, null, null],
      agente: [8.8, 9.2, null, null],
      montador: [8.8, 5.9, null, null],
      web: [null, null, 8.0, 6.1],
      mobile: [null, null, 8.0, 6.1]
    }
  },
  {
    cpf: "",
    nome: "João Natan Motta da Silva",
    acesso: "João Silva",
    notas: {
      operador: [8.0, 10.0, null, null],
      redes: [8.2, 10.0, null, null],
      agente: [8.3, 9.1, null, null],
      montador: [10.0, 10.0, null, null],
      web: [null, null, 8.0, 6.0],
      mobile: [null, null, 8.0, 6.0]
    }
  },
  {
    cpf: "",
    nome: "Kauã Amaral Alves",
    acesso: "Kauã Alves",
    notas: {
      operador: [10.0, 9.1, null, null],
      redes: [9.1, 9.1, null, null],
      agente: [6.7, 6.6, null, null],
      montador: [10.0, 9.1, null, null],
      web: [null, null, 6.0, 2.3],
      mobile: [null, null, 6.0, 2.3]
    }
  },
  {
    cpf: "",
    nome: "kauan Nascimento",
    acesso: "kauan Nascimento",
    notas: {
      operador: [9.0, 10.0, null, null],
      redes: [9.7, 10.0, null, null],
      agente: [9.5, 9.6, null, null],
      montador: [10.0, 10.0, null, null],
      web: [null, null, 9.0, 7.0],
      mobile: [null, null, 9.0, 7.0]
    }
  },
  {
    cpf: "",
    nome: "Layla Gomes de Oliveira",
    acesso: "Layla Oliveira",
    notas: {
      operador: [6.5, 7.0, null, null],
      redes: [7.0, 6.0, null, null],
      agente: [7.7, 9.2, null, null],
      montador: [7.0, 6.0, null, null],
      web: [null, null, 7.0, 6.0],
      mobile: [null, null, 7.0, 6.0]
    }
  },
  {
    cpf: "",
    nome: "Lucas Brito do Nascimento Alves",
    acesso: "Lucas Alves",
    notas: {
      operador: [9.0, 7.2, null, null],
      redes: [7.0, 7.2, null, null],
      agente: [8.9, 9.3, null, null],
      montador: [9.1, 7.2, null, null],
      web: [null, null, 7.0, 6.1],
      mobile: [null, null, 7.0, 6.1]
    }
  },
  {
    cpf: "",
    nome: "Miguel Guimarães dos Reis",
    acesso: "Miguel Reis",
    notas: {
      operador: [9.0, 10.0, null, null],
      redes: [9.9, 10.0, null, null],
      agente: [9.3, 9.3, null, null],
      montador: [10.0, 10.0, null, null],
      web: [null, null, 9.0, 10.0],
      mobile: [null, null, 9.0, 10.0]
    }
  },
  {
    cpf: "",
    nome: "Regynaldoh Rosa Teles",
    acesso: "Regynaldoh Teles",
    notas: {
      operador: [9.0, 8.5, null, null],
      redes: [9.4, 8.5, null, null],
      agente: [9.8, 8.4, null, null],
      montador: [10.0, 8.5, null, null],
      web: [null, null, 7.0, 8.0],
      mobile: [null, null, 7.0, 8.0]
    }
  },
  {
    cpf: "",
    nome: "Renatho Rosa Teles",
    acesso: "Renatho Teles",
    notas: {
      operador: [9.0, 10.0, null, null],
      redes: [9.7, 10.0, null, null],
      agente: [9.2, 9.4, null, null],
      montador: [9.4, 10.0, null, null],
      web: [null, null, 8.0, 9.5],
      mobile: [null, null, 8.0, 9.5]
    }
  },
  {
    cpf: "",
    nome: "Samuel Santos da Silva",
    acesso: "Samuel Silva",
    notas: {
      operador: [8.0, 9.55, null, null],
      redes: [9.7, 9.55, null, null],
      agente: [8.1, 9.2, null, null],
      montador: [8.2, 9.55, null, null],
      web: [null, null, 9.5, 9.5],
      mobile: [null, null, 9.5, 9.5]
    }
  },
  {
    cpf: "",
    nome: "Sarah Alberice de Abreu",
    acesso: "Sarah Abreu",
    notas: {
      operador: [7.0, 6.55, null, null],
      redes: [7.0, 6.55, null, null],
      agente: [6.9, 6.0, null, null],
      montador: [6.3, 6.55, null, null],
      web: [null, null, 7.0, 1.8],
      mobile: [null, null, 7.0, 1.8]
    }
  },
  {
    cpf: "",
    nome: "Sarah Elisa da Silva Cardoso",
    acesso: "Sarah Cardoso",
    notas: {
      operador: [8.1, 7.8, null, null],
      redes: [7.7, 7.8, null, null],
      agente: [8.7, 9.4, null, null],
      montador: [8.1, 7.8, null, null],
      web: [null, null, 8.0, 7.0],
      mobile: [null, null, 8.0, 7.0]
    }
  },
  {
    cpf: "",
    nome: "Vitor de Mendonça Mota",
    acesso: "Vitor Mota",
    notas: {
      operador: [9.0, 10.0, null, null],
      redes: [9.7, 10.0, null, null],
      agente: [8.6, 9.4, null, null],
      montador: [9.3, 10.0, null, null],
      web: [null, null, 9.5, 10.0],
      mobile: [null, null, 9.5, 10.0]
    }
  },
  {
    cpf: "",
    nome: "Yasmin Vieira Lourenço",
    acesso: "Yasmin Lourenço",
    notas: {
      operador: [7.8, 7.8, null, null],
      redes: [7.8, 7.8, null, null],
      agente: [6.0, 8.9, null, null],
      montador: [7.8, 7.8, null, null],
      web: [null, null, 7.0, 7.0],
      mobile: [null, null, 7.0, 7.0]
    }
  },
  {
    cpf: "",
    nome: "Miguel Ribeiro Gonçalves de Mello",
    acesso: "Miguel Mello",
    inativo: true,
    notas: {
      operador: [null, null, null, null],
      redes: [null, null, null, null],
      agente: [null, null, null, null],
      montador: [null, null, null, null],
      web: [null, null, 0.0, 0.0],
      mobile: [null, null, 0.0, 0.0]
    }
  },
  {
    cpf: "",
    nome: "Sophya Vitorino Class",
    acesso: "Sophya Class",
    notas: {
      operador: [8.0, 9.2, null, null],
      redes: [7.0, 9.2, null, null],
      agente: [9.3, 6.8, null, null],
      montador: [7.3, 9.2, null, null],
      web: [null, null, 7.0, 6.1],
      mobile: [null, null, 7.0, 6.1]
    }
  },
  {
    cpf: "",
    nome: "Miguel Neemias de Almeida Chagas",
    acesso: "Miguel Chagas",
    inativo: true,
    notas: {
      operador: [null, null, null, null],
      redes: [null, null, null, null],
      agente: [null, null, null, null],
      montador: [null, null, null, null],
      web: [null, null, 0.0, 0.0],
      mobile: [null, null, 0.0, 0.0]
    }
  },
  {
    cpf: "",
    nome: "Maryah Vyctóryah Torres Rosa",
    acesso: "Maryah Rosa",
    notas: {
      operador: [8.0, 8.9, null, null],
      redes: [6.0, 8.9, null, null],
      agente: [7.2, 9.1, null, null],
      montador: [7.0, 8.9, null, null],
      web: [null, null, 8.0, 8.7],
      mobile: [null, null, 8.0, 8.7]
    }
  }
];

const disciplinas = [
  { chave: "operador", nome: "Operador de computador" },
  { chave: "redes", nome: "Instalador e Reparador de Redes" },
  { chave: "agente", nome: "Agente de desenvolvimento" },
  { chave: "montador", nome: "Montador e reparador de computador" },
  { chave: "web", nome: "Desenvolvimento Web" },
  { chave: "mobile", nome: "Desenvolvimento Mobile (Java)" }
];

const loginForm = document.getElementById("loginForm");
const nomeAlunoInput = document.getElementById("nomeAlunoInput");
const loginErro = document.getElementById("loginErro");
const loginCard = document.getElementById("loginCard");
const boletim = document.getElementById("boletim");
const corpoTabela = document.getElementById("corpoTabela");

function normalizarNome(valor) {
  return valor
    .normalize("NFD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim()
    .replace(/\\s+/g, " ");
}

function formatarNota(nota) {
  return nota.toFixed(2).replace(".", ",");
}

function calcularMedia(notas) {
  const validas = notas.filter((nota) => nota !== null && nota !== undefined);
  if (validas.length === 0) return null;
  return validas.reduce((soma, nota) => soma + nota, 0) / validas.length;
}

function mostrarBoletim(aluno) {
  document.getElementById("nomeAluno").textContent = aluno.nome;
  document.getElementById("resumoNome").textContent = aluno.nome;
  document.getElementById("resumoCpf").textContent = aluno.nome;
  document.getElementById("totalMaterias").textContent = disciplinas.length;
  corpoTabela.innerHTML = "";

  disciplinas.forEach((disciplina) => {
    const notas = aluno.notas[disciplina.chave];
    const media = calcularMedia(notas);
    const aprovado = media !== null && media >= 6;
    const linha = document.createElement("tr");

    const nome = document.createElement("td");
    nome.textContent = disciplina.nome + (aluno.inativo ? " (Inativo)" : "");
    linha.appendChild(nome);

    notas.forEach((nota) => {
      const celula = document.createElement("td");
      celula.textContent = nota === null || nota === undefined ? "-" : formatarNota(nota);
      linha.appendChild(celula);
    });

    const mediaCelula = document.createElement("td");
    mediaCelula.className = "media";
    mediaCelula.textContent = media === null ? "-" : formatarNota(media);
    linha.appendChild(mediaCelula);

    const situacaoCelula = document.createElement("td");
    const etiqueta = document.createElement("span");
    etiqueta.className = `situacao ${aprovado ? "aprovado" : "reprovado"}`;
    etiqueta.textContent = media === null ? "SEM NOTAS" : (aprovado ? "APROVADO" : "REPROVADO");
    situacaoCelula.appendChild(etiqueta);
    linha.appendChild(situacaoCelula);

    corpoTabela.appendChild(linha);
  });

  document.getElementById("dataConsulta").textContent =
    "Consulta realizada em " + new Date().toLocaleDateString("pt-BR");

  loginCard.hidden = true;
  boletim.hidden = false;
}

loginForm.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nomeDigitado = normalizarNome(nomeAlunoInput.value);

  if (nomeDigitado.split(" ").filter(Boolean).length < 2) {
    loginErro.textContent = "Digite pelo menos o nome e o sobrenome.";
    return;
  }

  const partesDigitadas = nomeDigitado.split(" ");
  const primeiroNome = partesDigitadas[0];
  const ultimoSobrenome = partesDigitadas[partesDigitadas.length - 1];

  const aluno = alunos.find((item) => {
    const chaveAcesso = normalizarNome(item.acesso || (
      normalizarNome(item.nome).split(" ").filter(Boolean).length >= 2
        ? normalizarNome(item.nome).split(" ").filter(Boolean)[0] + " " +
          normalizarNome(item.nome).split(" ").filter(Boolean).slice(-1)[0]
        : item.nome
    ));
    return chaveAcesso === `${primeiroNome} ${ultimoSobrenome}`;
  });
  if (!aluno) {
    loginErro.textContent = "Nome não encontrado. Confira a grafia conforme o cadastro escolar.";
    return;
  }

  loginErro.textContent = "";
  mostrarBoletim(aluno);
});

document.getElementById("sairBtn").addEventListener("click", () => {
  boletim.hidden = true;
  loginCard.hidden = false;
  nomeAlunoInput.value = "";
  loginErro.textContent = "";
});
