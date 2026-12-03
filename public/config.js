/* ==========================================================================
   CONFIGURAÇÃO DO SITE — L.S Cabeleireiro
   Tudo que o Leonardo pode querer mudar fica aqui: e-mail, horários,
   serviços, preços e redes sociais. Não precisa mexer nos outros arquivos.
   ========================================================================== */

window.LS_CONFIG = {
  // E-mail que recebe os agendamentos (enviado via FormSubmit.co).
  // Deixe vazio ("") para o site rodar em MODO DE TESTE (nada é enviado).
  // Obs.: no 1º agendamento o FormSubmit manda um e-mail de ativação
  // para esse endereço — é só clicar em "Activate" uma única vez.
  emailDestino: "leonardopedrosobrinho@hotmail.com",

  // WhatsApp do salão, só números com DDI+DDD (ex.: "5511999998888").
  // Se preenchido, aparece o botão "Falar no WhatsApp" na confirmação.
  whatsapp: "5511957455442",

  // Endereço do salão, igual ao do perfil no Google (aparece em "Onde estamos",
  // no mapa e nos e-mails). Ex.: "Rua Tal, 123 - Centro, Mauá - SP, 09310-000".
  endereco: "R. Maria Marcolina de Jesus, 177 - Jardim Zaira, Mauá - SP, 09321-445",
  cidade: "Mauá",

  // Perfil do salão no Google (Google Meu Negócio).
  google: {
    // Link do perfil no Google Maps (botão "Como chegar" e "Ver avaliações").
    perfil: "https://www.google.com/maps?cid=4331522419672295005",
    // Link para deixar avaliação (no perfil: "Pedir avaliações" → copiar link).
    avaliar: "https://g.page/r/CV0mNfmwqBw8ECE/review",
  },

  // Atalho do app Atalhos (iPhone) que abre o painel. Usado no link escondido /instalar.
  atalhoIphone: "https://www.icloud.com/shortcuts/8479a940117342adbe65fe85cf87c371",

  redes: {
    instagramPessoal: "sobrinho.leonardo",
    instagramSalao: "ls.cabeleireiro",
    youtube: "https://www.youtube.com/@LeonardoSobrinho",
  },

  // Antes e depois. Coloque as fotos em public/assets/galeria/ e liste aqui.
  // cat: "alisamentos", "coloracao", "tratamentos" ou "cortes" (as mesmas categorias do catálogo).
  // Ex.: { cat: "alisamentos", antes: "assets/galeria/prog-1-antes.jpg", depois: "assets/galeria/prog-1-depois.jpg", legenda: "Progressiva sem formol" },
  galeria: [],

  // Funcionamento. Dias: 0=domingo, 1=segunda ... 6=sábado.
  // null = fechado. Horários no formato "HH:MM".
  // abre: primeiro horário. ultimoHorario: último horário em que a cliente
  // pode começar (opcional). fecha: até quando o Léo trabalha; o serviço
  // precisa terminar até lá. Ex.: às 18:00 cabe um serviço de até 3 horas.
  horarios: {
    0: null,
    1: { abre: "09:00", ultimoHorario: "18:00", fecha: "21:00" },
    2: { abre: "09:00", ultimoHorario: "18:00", fecha: "21:00" },
    3: { abre: "09:00", ultimoHorario: "18:00", fecha: "21:00" },
    4: { abre: "09:00", ultimoHorario: "18:00", fecha: "21:00" },
    5: { abre: "09:00", ultimoHorario: "18:00", fecha: "21:00" },
    6: { abre: "09:00", ultimoHorario: "18:00", fecha: "21:00" },
  },
  intervaloMinutos: 30,          // de quanto em quanto tempo aparecem os horários
  diasParaFrente: 450,           // até quantos dias à frente dá para agendar (~15 meses: sempre passa de dezembro do ano que vem)
  antecedenciaMinimaHoras: 2,    // não deixa marcar "daqui a 10 minutos"
  // Quantas clientes o Léo atende por dia. Quando o dia chega nesse número, ele
  // fecha no site (mesmo que ainda sobre horário). O Léo ainda consegue encaixar
  // alguém pelo painel ("+ Agendar para cliente"), se quiser.
  maxClientesPorDia: 2,
  pausas: [{ inicio: "12:00", fim: "13:00" }], // almoço etc.

  // Catálogo. "duracao" (minutos) é uma ESTIMATIVA usada para calcular
  // quais horários cabem no dia — ajuste conforme a realidade do salão.
  categorias: [
    { id: "tratamentos", nome: "Tratamentos" },
    { id: "alisamentos", nome: "Alisamentos" },
    { id: "coloracao", nome: "Coloração" },
    { id: "cortes", nome: "Cortes" },
  ],
  servicos: [
    { id: "hidratacao", cat: "tratamentos", nome: "Hidratação ou Nutrição", preco: 80, duracao: 120,
      desc: "Repõe água e nutrientes, devolvendo maciez, brilho e movimento aos fios." },
    { id: "reconstrucao", cat: "tratamentos", nome: "Reconstrução ou Cauterização", preco: 100, duracao: 120,
      desc: "Repõe a massa capilar e sela as cutículas de fios enfraquecidos por química, calor ou descoloração." },
    // etapas: em quantas sessões o serviço é feito. Ao agendar, a cliente escolhe dia e horário
    // de todas de uma vez. intervaloDias: [mínimo, máximo] de dias entre uma etapa e a seguinte.
    // "duracao" é o tempo de CADA etapa; "preco" é o do pacote inteiro.
    { id: "cronograma", cat: "tratamentos", nome: "Cronograma Capilar", nota: "3 etapas", preco: 250, duracao: 120,
      etapas: 3, intervaloDias: [7, 21],
      desc: "Hidratação, nutrição e reconstrução em 3 etapas. Você já agenda as 3 de uma vez, com uma semana ou mais entre elas." },
    { id: "nano", cat: "tratamentos", nome: "Nanotecnologia Capilar", preco: 80, duracao: 75,
      desc: "Ativos de alta penetração que tratam a fibra por dentro e alinham os fios." },
    { id: "ozonio", cat: "tratamentos", nome: "Ozonioterapia", preco: 100, duracao: 120,
      desc: "Tratamento com ozônio para o couro cabeludo: equilibra a oleosidade e fortalece a raiz." },

    { id: "prog-com", cat: "alisamentos", nome: "Progressiva", nota: "com formol", preco: 180, precoMasc: 100, duracao: 240,
      desc: "Alisamento de longa duração, liso marcado e brilho intenso." },
    { id: "prog-sem", cat: "alisamentos", nome: "Progressiva", nota: "sem formol", preco: 180, precoMasc: 100, duracao: 240,
      desc: "Redução de volume e frizz com fórmula livre de formol." },
    { id: "selagem", cat: "alisamentos", nome: "Selagem", nota: "com ou sem formol", preco: 180, duracao: 240,
      desc: "Alinha a fibra e controla o frizz mantendo o movimento natural." },
    { id: "botox", cat: "alisamentos", nome: "Botox Capilar", preco: 150, precoMasc: 80, duracao: 180,
      desc: "Preenche a fibra, reduz o volume e deixa os fios disciplinados." },

    { id: "cor-tinta", cat: "coloracao", nome: "Coloração com sua tinta", preco: 100, duracao: 90,
      desc: "Aplicação profissional com a coloração que você trouxer." },
    { id: "mudanca-cor", cat: "coloracao", nome: "Mudança de cor", preco: 250, duracao: 240,
      desc: "Transformação completa de cor, com diagnóstico e cuidado da fibra." },

    { id: "corte-fem", cat: "cortes", nome: "Corte", nota: "sem finalização", preco: 60, duracao: 60,
      desc: "Lavagem + corte, pensado para o seu rosto, textura de fio e rotina." },
    { id: "corte-escova", cat: "cortes", nome: "Corte com finalização", preco: 100, duracao: 120,
      desc: "Corte + escova modelada para você sair pronta do salão." },
  ],
};
