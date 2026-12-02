// ─── POLÍTICA DE AGENDAMENTO, CANCELAMENTO E REMARCAÇÃO ────
// Edite os textos aqui. A página fica em /politica.

export const POLITICA = {
  eyebrow: "Política institucional",
  title: "Agendamento, cancelamento",
  titleAccent: "e remarcação",
  subtitle:
    "Regras claras para reserva de horário, cancelamento, remarcação e devolução de valores das consultas e avaliações da MedFit.",
  cta: { label: "Tirar dúvidas no WhatsApp", href: "https://wa.me/5531995995428" },

  resumo: {
    eyebrow: "Prazos de cancelamento",
    title: "O que acontece com o sinal",
    body: "O horário é confirmado com o pagamento de 50% do valor. O prazo do aviso define o destino desse sinal.",
  },

  regras: {
    eyebrow: "Política completa",
    title: "Todas as regras",
  },

  final: {
    title: "Ficou com alguma dúvida?",
    body: "Fale com a gente pelo WhatsApp antes de confirmar o seu horário.",
    button: { label: "Falar no WhatsApp", href: "https://wa.me/5531995995428" },
  },
  vigencia: "Vigente a partir de dezembro de 2026",
  pdf: "https://drive.google.com/file/d/1G587JW09CAYEsyR7_D4H5LekcAC8HOQX/view", // ← PDF da política no Drive

  // Prazos de cancelamento (cards coloridos)
  prazos: [
    {
      icon: "check",
      prazo: "48 horas ou mais",
      detalhe: "de antecedência",
      regra: "Devolução integral do sinal ou remarcação, à escolha do paciente.",
    },
    {
      icon: "clock",
      prazo: "Entre 48 e 24 horas",
      detalhe: "de antecedência",
      regra:
        "Não há devolução. O sinal é convertido em crédito para uma (1) remarcação, a ser realizada em até 30 dias.",
    },
    {
      icon: "x",
      prazo: "Menos de 24 horas",
      detalhe: "ou não comparecimento sem aviso",
      regra: "O sinal não é devolvido nem convertido em crédito.",
    },
  ],

  secoes: [
    {
      titulo: "Abrangência",
      itens: [
        "Esta política se aplica a todas as consultas médicas, avaliações físicas, testes de VO2máx com ventilometria esportiva e demais atendimentos particulares agendados na MedFit.",
      ],
    },
    {
      titulo: "Confirmação do agendamento",
      itens: [
        "2.1. O horário é reservado com exclusividade para o paciente. Por isso, o agendamento só é confirmado após o pagamento antecipado de 50% (cinquenta por cento) do valor do atendimento, a título de sinal (arras), nos termos dos arts. 417 a 420 do Código Civil.",
        "2.2. O valor do sinal é integralmente abatido do total do atendimento. O saldo restante é pago no dia do atendimento.",
        "2.3. Antes do pagamento, o paciente recebe esta política e confirma sua leitura e concordância por escrito (por exemplo, respondendo “Li e concordo” pelo canal oficial de atendimento). Sem essa confirmação, o horário não é reservado.",
      ],
    },
    {
      titulo: "Cancelamento e remarcação pelo paciente",
      itens: [
        "Os prazos são contados em horas corridas, a partir do horário agendado: aviso com 48 horas ou mais dá direito à devolução integral do sinal ou à remarcação; aviso entre 48 e 24 horas converte o sinal em crédito para uma remarcação em até 30 dias; aviso com menos de 24 horas ou não comparecimento não gera devolução nem crédito.",
        "3.1. Nos casos de aviso com menos de 24 horas e de não comparecimento, o valor do sinal é retido exclusivamente como compensação pela reserva do horário, que não pôde ser oferecido a outro paciente. Não se trata de cobrança de honorários por atendimento não realizado. Nenhum valor adicional é cobrado além do sinal já pago.",
        "3.2. Atrasos: há tolerância de 15 minutos. Após esse prazo, a MedFit pode remarcar o atendimento caso o tempo restante não permita realizá-lo com a qualidade e a segurança necessárias, aplicando-se a regra de aviso com menos de 24 horas.",
      ],
    },
    {
      titulo: "Regras da remarcação",
      itens: [
        "4.1. Cada agendamento admite uma única remarcação com aproveitamento do sinal.",
        "4.2. O crédito para remarcação deve ser utilizado em até 30 dias, a contar da data originalmente agendada, conforme disponibilidade de agenda. Se a MedFit não puder oferecer horário nesse prazo, o prazo é prorrogado automaticamente.",
        "4.3. Cancelamento ou falta no atendimento remarcado segue as regras do item 3, sem direito a nova remarcação com o mesmo sinal.",
      ],
    },
    {
      titulo: "Situações excepcionais",
      itens: [
        "Em casos de força maior ou caso fortuito devidamente comprovados — como internação, doença aguda com atestado médico, falecimento de familiar próximo ou outro impedimento grave e imprevisível —, a MedFit analisará o caso individualmente e poderá permitir a remarcação sem perda do sinal, independentemente do prazo do aviso.",
      ],
    },
    {
      titulo: "Cancelamento ou remarcação pela MedFit",
      itens: [
        "Se a MedFit precisar cancelar ou alterar o atendimento por qualquer motivo, o paciente será avisado com a maior antecedência possível e poderá escolher entre a remarcação com prioridade de agenda ou a devolução integral de todos os valores pagos.",
      ],
    },
    {
      titulo: "Devoluções",
      itens: [
        "Quando houver devolução, ela será feita em até 7 (sete) dias úteis após a solicitação, pelo mesmo meio utilizado no pagamento (PIX para a conta de origem ou estorno no cartão).",
      ],
    },
    {
      titulo: "Comunicação",
      itens: [
        "8.1. Cancelamentos e remarcações devem ser solicitados pelo canal oficial de atendimento da MedFit: WhatsApp (31) 99599-5428.",
        "8.2. Para contagem dos prazos, vale a data e o horário de envio da mensagem pelo paciente. Ligações não atendidas e mensagens enviadas a outros números não são consideradas.",
        "8.3. A MedFit envia lembrete de confirmação antes do atendimento. O lembrete é uma cortesia e sua ausência não altera os prazos desta política.",
      ],
    },
    {
      titulo: "Disposições gerais",
      itens: [
        "9.1. Esta política observa o Código de Defesa do Consumidor (Lei nº 8.078/1990) e o Código Civil (Lei nº 10.406/2002), e não afasta nenhum direito previsto nessas leis.",
        "9.2. Dúvidas sobre esta política podem ser esclarecidas pelo canal oficial de atendimento antes do pagamento do sinal.",
      ],
    },
  ],
};
