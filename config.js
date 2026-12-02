/* ============================================================
   CONFIGURAÇÃO — Boca Gelada
   ============================================================ */
window.APP_CONFIG = {
  empresa: { nome: 'Boca Gelada', subtitulo: 'Produção · Estoque · Vendas' },

  /* URL do App da Web do Apps Script (backend/Code.gs), termina em /exec */
  api: 'https://script.google.com/macros/s/AKfycbxw5BGpwwRp_Nq3M6mb74qx_UB1jLoRbYj9HSFtit8u3wNbLVwjTh2MY71w1208BV5sfw/exec',

  /* Prefixo das chaves guardadas no celular. Não mude depois de começar a usar. */
  storagePrefix: 'bocagelada',

  /* Máquina */
  formasPorCiclo: 19,
  unPorForma: 16,
  unPorCaixa: 30,
  tempoCicloMin: 30,          // cai gelo a cada 30 min

  /* Capacidade total de estocagem (caixas de 30 un) — freezers + câmara */
  capacidadeCaixas: 510,

  /* Estoque OK por sabor (o valor da planilha VENDAS!F3 manda; este é só reserva) */
  estoqueOk: 30,

  /* Gelo de 200 mL — usado para converter a jarra de quebrados em unidades */
  gramasPorUnidade: 200,

  turnos: ['1º turno', '2º turno'],

  /* Operadores (lista do campo Operador na Produção) */
  operadores: ['Gabriel', 'Igor', 'Matheus', 'Danilo', 'Warley', 'Gladistone', 'Lenice'],

  /* Símbolo de cada sabor (pode ser trocado na planilha: aba Cadastros, coluna C) */
  icones: {
    'Água de coco': '🥥', 'Morango': '🍓', 'Maracujá': '💛', 'Maçã Verde': '🍏',
    'Bob': '💚', 'Melancia': '🍉', 'Limão': '🍋‍🟩', 'Laranja': '🍊',
    'Limão com sal': '🧂', 'Frutas cítricas': '🍋', 'Frutas vermelhas': '🍒',
    'Abacaxi': '🍍', 'Brasil': '🇧🇷'
  },

  /* Bolinha do símbolo: borda e fundo próprios (se não tiver aqui, usa a cor do sabor) */
  estilos: {
    'Bob': { borda: '#E53935', fundo: '#FFD60A' },
    'Maracujá': { borda: '#111111', fundo: '#FDF1C2' }
  },

  /* Cores dos sabores (o nome da esquerda é o da aba Cadastros, sem o "S.01 - ") */
  cores: {
    'Água de coco': '#E8DCC4', 'Morango': '#E74C3C', 'Maracujá': '#F4C724', 'Maçã Verde': '#8BC34A',
    'Bob': '#9B59B6', 'Melancia': '#EC7B93', 'Limão': '#B8D95A', 'Laranja': '#F39C12',
    'Limão com sal': '#A8C88F', 'Frutas cítricas': '#F1C40F', 'Frutas vermelhas': '#8E1E3B',
    'Abacaxi': '#F5D547', 'Brasil': '#1E9E4A'
  }
};
