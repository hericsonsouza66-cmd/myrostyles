/* ============================================================
   CONFIGURAÇÃO DA MS BARBEARIA
   Preços, dias e horários passados pelo Myro em 29/12/2026.
   Falta ele confirmar: tempo de luzes, botox, limpeza e sobrancelha.
   ============================================================ */
window.MYRO_CONFIG = {
  nome: "MS Barbearia",
  instagram: "myrostyles",

  // WhatsApp da barbearia, só dígitos com DDI + DDD.
  whatsapp: "5595991364693",

  // Endereço que aparece no site. Vazio = a parte de localização some.
  endereco: "Av. Olímpica, 881 · Jardim Tropical",
  cidade: "Boa Vista, RR",
  referencia: "Ao lado do Super Macuxi",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Av.+Ol%C3%ADmpica%2C+881+-+Jardim+Tropical%2C+Boa+Vista+-+RR",

  // Agenda ao vivo (banco). Chave pública, feita para ficar no site: não abre dado de cliente.
  agenda: { url: "https://ocqcceydkyxhtexajlqt.supabase.co", chave: "sb_publishable_9Pg7B6aQGFLcKbLb3AWiXg_BOYY_TM2" },

  // Serviços (cópia de reserva; com a agenda ao vivo, vale o que está no banco).
  // "duracao" em minutos, só para montar a agenda.
  servicos: [
    { id: "degrade", nome: "Degradê", preco: 40, duracao: 30 },
    { id: "social", nome: "Corte social", preco: 35, duracao: 30 },
    { id: "militar", nome: "Corte militar", preco: 30, duracao: 30 },
    { id: "tesoura", nome: "Corte na tesoura", preco: 40, duracao: 30 },
    { id: "barba", nome: "Barba", preco: 25, duracao: 30 },
    { id: "corte-barba", nome: "Corte + Barba", preco: 65, duracao: 60 },
    { id: "sobrancelha", nome: "Sobrancelha", preco: 10, duracao: 30 },
    { id: "limpeza", nome: "Limpeza de pele", preco: 35, duracao: 30 },
    { id: "corte-luzes", nome: "Corte + Luzes", preco: 120, duracao: 120, destaque: "Promoção de Natal", validoAte: "2026-12-31" },
    { id: "luzes", nome: "Luzes", preco: 120, duracao: 120, validoDe: "2027-01-01" },
    { id: "botox", nome: "Botox capilar", preco: 120, duracao: 60 }
  ],

  // Pomadas à venda na barbearia (catálogo). 
  // forca: 1 suave, 2 média, 3 forte, 4 extra forte. Descrições baseadas nas informações do fabricante.
  produtos: [
    { nome: "Pasta Orange", tipo: "Pasta modeladora", detalhe: "Fixação forte · Incolor", peso: "80 g", preco: 30, img: "img/produtos/pasta-orange.webp",
      forca: 3, fixacao: "Forte", acabamento: "Brilho natural", formula: "Com D-pantenol",
      descricao: "Para quem quer o penteado no lugar com cara natural. Segura firme, é incolor e não deixa resíduo no cabelo. Feita à base de água, vai bem em todos os tipos de cabelo." },
    { nome: "Cera Caramelo", tipo: "Cera modeladora", detalhe: "Fixação extra forte · Com queratina", peso: "80 g", preco: 30, img: "img/produtos/cera-caramelo.webp",
      forca: 4, fixacao: "Extra forte", acabamento: "Brilho natural", formula: "Com queratina",
      descricao: "Cera à base de água com queratina na fórmula. Segura bastante e deixa um brilho natural, sem resíduo. Boa escolha para um penteado casual e bem firme, em qualquer tipo de cabelo." },
    { nome: "Creme Pistache", tipo: "Creme modelador", detalhe: "Fixação suave · Textura cremosa", peso: "80 g", preco: 30, img: "img/produtos/creme-pistache.webp",
      forca: 1, fixacao: "Suave", acabamento: "Seco, sem brilho", formula: "Com pistache e vitamina E",
      descricao: "Para quem gosta do cabelo leve, sem aquela cara de produto. A textura é cremosa, o acabamento é seco e o fio não fica rígido. Também ajuda a controlar o frizz.",
      uso: "Esfregue um pouco nas mãos e passe no cabelo seco ou úmido. Para um visual mais alinhado, finalize com o pente." },
    { nome: "Pasta Premium", tipo: "Pasta modeladora", detalhe: "Fixação extra forte · Brilho natural", peso: "80 g", preco: 30, img: "img/produtos/pasta-premium.webp",
      forca: 4, fixacao: "Extra forte", acabamento: "Brilho natural", formula: "Com manteiga de karité",
      descricao: "Fixação extra forte para modelar e finalizar o penteado, com brilho natural. É feita à base de água, serve para todos os tipos de cabelo e sai fácil na lavagem." },
    { nome: "Pasta Coffee", tipo: "Pasta modeladora", detalhe: "Fixação média · Extrato de café", peso: "80 g", preco: 30, img: "img/produtos/pasta-coffee.webp",
      forca: 2, fixacao: "Média", acabamento: "Brilho natural", formula: "Com extrato de café",
      descricao: "O meio-termo da linha: segura o penteado sem prender demais. Leva extrato de café, tem brilho natural e não deixa resíduo. Combina com um visual mais casual, do dia a dia." },
    { nome: "Pasta Black", tipo: "Pasta modeladora", detalhe: "Extra forte · Pigmento preto", peso: "80 g", preco: 30, img: "img/produtos/pasta-black.webp",
      forca: 4, fixacao: "Extra forte", acabamento: "Efeito molhado", formula: "Com pigmento preto",
      descricao: "Deixa o cabelo com aspecto molhado e segura o penteado com fixação extra forte. O pigmento preto ajuda a disfarçar os fios brancos e sai com água.",
      cuidado: "Tem pigmento preto: lave bem as mãos depois de aplicar." }
  ],
  // Valem para todas as pomadas (aparecem na área de descrição).
  produtosUso: "Espalhe um pouco nas mãos, passe no cabelo úmido ou seco e penteie do seu jeito. Para tirar, é só lavar com água.",
  produtosCuidados: "Uso externo. Não use em tranças. Enxágue em até 24 horas. Evite cílios e sobrancelhas; se cair nos olhos, lave com bastante água. Se irritar, pare de usar. Mantenha fora do alcance de crianças.",
  marcaProdutos: "Fox For Men",

  // Dias da semana: 0 = domingo ... 6 = sábado. null = fechado.
  horarios: {
    0: null,
    1: null,
    2: { abre: "10:00", fecha: "19:00" },
    3: { abre: "10:00", fecha: "19:00" },
    4: { abre: "10:00", fecha: "19:00" },
    5: { abre: "10:00", fecha: "19:00" },
    6: { abre: "10:00", fecha: "19:00" }
  },

  // Dias fechados (folga, feriado), formato "AAAA-MM-DD".
  folgas: ["2027-01-01"],

  intervaloMinutos: 30, // de quanto em quanto tempo aparecem os horários
  diasAFrente: 14        // quantos dias o cliente consegue ver pra agendar
};
