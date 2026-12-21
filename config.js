/* ============================================================
   CONFIGURAÇÃO DA MYROSTYLES
   Tudo que muda no dia a dia fica aqui (depois vai pro painel).
   ⚠️ CONFIRMAR COM O MYRO: preços, durações, dias, horários,
      endereço e número do WhatsApp. Os valores abaixo são base.
   ============================================================ */
window.MYRO_CONFIG = {
  nome: "MyroStyles",
  instagram: "myrostyles",

  // Número do WhatsApp da barbearia, só dígitos com DDI + DDD (ex.: "5595900000000").
  // Fica vazio até o Myro passar o número oficial da barbearia.
  whatsapp: "",

  // Endereço que aparece no site. Vazio = a seção de localização some.
  endereco: "",
  mapsLink: "",

  // Serviços: duração em minutos. destaque: true mostra o selo de promoção.
  servicos: [
    { nome: "Corte", preco: 35, duracao: 40 },
    { nome: "Barba", preco: 25, duracao: 30 },
    { nome: "Corte + Barba", preco: 55, duracao: 60 },
    { nome: "Corte + Luzes", preco: 120, duracao: 120, destaque: "Promoção de Natal" },
    { nome: "Sobrancelha", preco: 10, duracao: 10 }
  ],

  // Dias da semana: 0 = domingo ... 6 = sábado. null = fechado.
  horarios: {
    0: null,
    1: null,
    2: { abre: "09:00", fecha: "19:00", pausa: ["12:00", "14:00"] },
    3: { abre: "09:00", fecha: "19:00", pausa: ["12:00", "14:00"] },
    4: { abre: "09:00", fecha: "19:00", pausa: ["12:00", "14:00"] },
    5: { abre: "09:00", fecha: "19:00", pausa: ["12:00", "14:00"] },
    6: { abre: "08:00", fecha: "18:00", pausa: ["12:00", "13:00"] }
  },

  // Dias fechados (folga, feriado), formato "AAAA-MM-DD".
  folgas: ["2026-12-25", "2027-01-01"],

  intervaloMinutos: 30, // de quanto em quanto tempo aparecem os horários
  diasAFrente: 14        // quantos dias o cliente consegue ver pra agendar
};
