/* ==========================================================
   Auto Peças Ferreira — dados do catálogo
   Trocar preço/estoque aqui. NUNCA colocar custo neste arquivo:
   ele é público (vai para o site).

   FOTO DA PEÇA (campo opcional `foto`):
   - valor: caminho relativo a partir da raiz do site, ex. "assets/pecas/F000TE159A.jpg"
   - formato: JPG ou WebP, fundo branco liso, peça centralizada, sem texto
   - proporção: 4:3 deitada (ex. 1600x1200 ou 800x600)
   - tamanho: até 150 KB por foto
   - nome do arquivo: a referência do produto (F000TE159A.jpg) ou o id (bomba-bosch-flex.jpg)
   - sem o campo (ou vazio), o card mostra o ícone de categoria atual
   ========================================================== */
window.WHATSAPP = "5514981473778";
window.LOJA = {
  nome: "Auto Peças Ferreira",
  cidade: "Salto · Itu · Pardinho",
  entrega: "Entrega no mesmo dia para pedidos confirmados até 15h",
  garantia: "3 meses de garantia em todas as peças",
  pix: "Pix na entrega ou retirada no balcão"
};

window.PRODUTOS = [
  {id:"bomba-bosch-flex", nome:"Bomba de combustível Bosch flex", marca:"Bosch", ref:"F000TE159A",
   cat:"Combustível", aplicacao:["Gol G5/G6 1.0 2008–2013","Fox 1.0/1.6 2004–2014","Voyage 1.0 2009–2014","Saveiro 1.6 2010–2014"],
   preco:370, de:0, estoque:2, destaque:true, tag:"Oferta", foto:"",
   foto:"assets/pecas/bomba-bosch-flex.webp", fotoCred:" (CC BY-SA 2.0; autor não indicado na página), Wikimedia Commons", refMercado:{preco:264.51, modelo:"Bomba combustível elétrica interna Bosch F000TE189Y", link:"https://www.autoz.com.br/bomba%20combustivel%20bosch%20gol", data:"2026-11-30", fonte:"AutoZ"}, desc:"Bomba elétrica interna original Bosch para sistema flex. Substitui a peça original sem adaptação. Acompanha anel de vedação."},

  {id:"bomba-bosch-3bar", nome:"Bomba de combustível elétrica 3 bar 12V", marca:"Bosch", ref:"F000TE181A",
   cat:"Combustível", aplicacao:["HB20 1.0/1.6 2012–2019","C3 Picasso 1.6 2010–2015","Aircross 1.6 2010–2016"],
   preco:529, de:0, estoque:1, destaque:true, tag:"",
   desc:"Bomba interna 3 bar para motores flex. Peça de reposição original Bosch, com conector e filtro de sucção."},

  {id:"refil-bosch", nome:"Refil de bomba de combustível Bosch", marca:"Bosch", ref:"F000TE159A-R",
   cat:"Combustível", aplicacao:["Gol","Fox","Polo","Saveiro — sistema Bosch"],
   preco:189, de:0, estoque:3, destaque:false, tag:"",
   foto:"assets/pecas/refil-bosch.webp", fotoCred:"Raimond Spekking (CC BY-SA 4.0), Wikimedia Commons", refMercado:{preco:373.90, modelo:"Refil bomba elétrica interna Bosch F000TE11B2", link:"https://www.autoz.com.br/refil%20bomba%20combustivel%20bosch", data:"2026-11-30", fonte:"AutoZ"}, desc:"Refil (somente a bomba) para quem já tem o copo e a boia em bom estado. Mesma vazão da bomba completa."},

  {id:"filtro-oleo-bosch", nome:"Filtro de óleo Bosch", marca:"Bosch", ref:"F026407084",
   cat:"Filtros", aplicacao:["Gol","Fox","Polo","Voyage 1.0/1.6"],
   preco:39, de:0, estoque:12, destaque:false, tag:"",
   foto:"assets/pecas/filtro-oleo-bosch.webp", fotoCred:"Schumi4ever (CC BY-SA 4.0), Wikimedia Commons", refMercado:{preco:45.79, modelo:"Filtro blindado oleo lubrificante Bosch 0986B00024", link:"https://www.mercadolivre.com.br/filtro-blindado-oleo-lubrificante-bosch-0986b00024/up/MLBU1735678939", data:"2026-11-30", fonte:"Mercado Livre"}, desc:"Filtro de óleo com válvula antidreno. Troca a cada 10 mil km ou junto com o óleo."},

  {id:"filtro-ar-bosch", nome:"Filtro de ar Bosch", marca:"Bosch", ref:"F026400208",
   cat:"Filtros", aplicacao:["Gol G5/G6","Fox","Voyage 1.0–1.6"],
   preco:69, de:0, estoque:8, destaque:false, tag:"",
   refMercado:{preco:30.79, modelo:"Filtro de ar Mann-Filter C2969 Gol G4/G5/G6 Fox Voyage", link:"https://www.mercadolivre.com.br/filtro-ar-gol-g4-g5-g6-fox-voyage-mannfilter-c2969/up/MLBU2746519335", data:"2026-11-30", fonte:"Mercado Livre"}, foto:"assets/pecas/filtro-ar-bosch.webp", fotoCred:"UnifiedFunctionality (CC BY-SA 4.0), Wikimedia Commons", desc:"Elemento filtrante de papel plissado. Melhora consumo e protege o motor de poeira."},

  {id:"filtro-comb-bosch", nome:"Filtro de combustível Bosch", marca:"Bosch", ref:"F026402047",
   cat:"Filtros", aplicacao:["Gol","Fox","Polo","Saveiro flex"],
   preco:59, de:0, estoque:6, destaque:false, tag:"",
   foto:"assets/pecas/filtro-comb-bosch.webp", fotoCred:"Shixart1985 (CC BY 2.0), Wikimedia Commons", desc:"Filtro de linha para sistema flex. Troca recomendada a cada 20 mil km."},

  {id:"pastilha-bosch", nome:"Pastilha de freio dianteira Bosch", marca:"Bosch", ref:"0986494745",
   cat:"Freios", aplicacao:["Gol G5/G6","Fox","Voyage","Saveiro"],
   preco:179, de:0, estoque:4, destaque:true, tag:"Mais vendido",
   foto:"assets/pecas/pastilha-bosch.webp", fotoCred:"A7N8X (CC BY-SA 3.0), Wikimedia Commons", refMercado:{preco:119.49, modelo:"Jogo pastilha freio Cobreq N235 Gol G2/G3/G4 Parati Saveiro", link:"https://produto.mercadolivre.com.br/MLB-1017624849-jogo-pastilha-freio-cobreq-gol-g2-g3-g4-parati-saveiro-n235-_JM", data:"2026-11-30", fonte:"Mercado Livre"}, desc:"Jogo com 4 pastilhas, composto semi-metálico de baixo ruído. Não acompanha sensor."},

  {id:"disco-freio", nome:"Disco de freio ventilado dianteiro", marca:"Fremax", ref:"BD-1204",
   cat:"Freios", aplicacao:["Gol G5/G6 1.0","Fox 1.0 2004–2010"],
   preco:259, de:0, estoque:2, destaque:false, tag:"",
   foto:"assets/pecas/disco-freio.webp", fotoCred:"4300streetcar (CC BY 4.0), Wikimedia Commons", desc:"Par de discos ventilados, diâmetro 256 mm. Recomenda-se trocar em par com as pastilhas."},

  {id:"lona-freio", nome:"Lona de freio traseira (jogo)", marca:"Nakata", ref:"LN-3320",
   cat:"Freios", aplicacao:["Gol","Parati","Saveiro — tambor traseiro"],
   preco:149, de:0, estoque:3, destaque:false, tag:"",
   foto:"assets/pecas/lona-freio.webp", fotoCred:"Mirzoulugʻbek (CC0), Wikimedia Commons", refMercado:{preco:62.38, modelo:"Jogo lona de sapata freio Gol 1.6/1.8 G2 G3 G4 (LMKT FR0017)", link:"https://www.mercadolivre.com.br/jogo-lona-da-sapata-freio-gol-16-18-bola-g2-g3-g4-9514/up/MLBU1422079455", data:"2026-11-30", fonte:"Mercado Livre"}, desc:"Jogo para os dois lados, com rebite. Para veículos com freio a tambor na traseira."},

  {id:"correia-dentada", nome:"Kit correia dentada + tensor", marca:"Gates", ref:"CT-1088-K",
   cat:"Motor", aplicacao:["Gol 1.0 8v","Fox 1.0 8v","Voyage 1.0 8v"],
   preco:289, de:0, estoque:2, destaque:true, tag:"",
   foto:"assets/pecas/correia-dentada.webp", fotoCred:"Grant.C (CC BY 2.0), Wikimedia Commons", refMercado:{preco:65.90, modelo:"Correia dentada Contitech CT907 149 dentes VW Gol/Parati", link:"https://www.autoz.com.br/kit%20correia%20dentada%20gates%20gol", data:"2026-11-30", fonte:"AutoZ"}, desc:"Correia dentada e tensor originais. Troca a cada 60 mil km. Recomendado trocar junto com a bomba d'água."},

  {id:"bomba-agua", nome:"Bomba d'água", marca:"Urba", ref:"BA-2210",
   cat:"Motor", aplicacao:["Gol 1.0/1.6 8v","Fox 1.0","Saveiro 1.6"],
   preco:315, de:0, estoque:1, destaque:false, tag:"",
   foto:"assets/pecas/bomba-agua.webp", fotoCred:"Bijay Chaurasia (CC BY-SA 4.0), Wikimedia Commons", desc:"Bomba d'água com polia, para motor 8v. Evita superaquecimento; troque junto com a correia."},

  {id:"vela-iridium", nome:"Vela de ignição iridium (jogo 4)", marca:"NGK", ref:"FR7DC+",
   cat:"Motor", aplicacao:["Gol","Fox","Polo","Voyage 1.0/1.6"],
   preco:195, de:0, estoque:5, destaque:false, tag:"",
   foto:"assets/pecas/vela-iridium.webp", fotoCred:"Renamed user 7955f0faa32aec0bb6a0e21d2d293348 (CC BY-SA 4.0), Wikimedia Commons", refMercado:{preco:137.59, modelo:"Jogo vela de ignicao NGK para VW Gol Parati Saveiro", link:"https://www.mercadolivre.com.br/shorts/clips/5KelQ7/jogo-vela-ignicao-ngk-vw-gol-parati-saveiro-g1-g2-g3", data:"2026-11-30", fonte:"Mercado Livre"}, desc:"Jogo com 4 velas de irídio, vida útil de até 60 mil km. Melhora partida a frio."},

  {id:"amortecedor", nome:"Amortecedor dianteiro Monroe", marca:"Monroe", ref:"M-7412",
   cat:"Suspensão", aplicacao:["Gol G5/G6","Fox 2004–2014","Voyage"],
   preco:399, de:0, estoque:2, destaque:false, tag:"",
   foto:"assets/pecas/amortecedor.webp", fotoCred:"Akela NDE (CC BY-SA 2.0 fr), Wikimedia Commons", refMercado:{preco:1050.00, modelo:"Kit amortecedor traseiro e dianteiro Gol/Voyage G5 e G6 (Monroe)", link:"https://www.mercadolivre.com.br/kit-amortecedor-traseiro-e-dianteiro-gol-voyage-g5-e-g6/up/MLBU3378687368", data:"2026-11-30", fonte:"Mercado Livre"}, desc:"Amortecedor a gás, unidade. Recomendado trocar em par e revisar batentes e coxins."},

  {id:"pivo", nome:"Pivô de suspensão", marca:"Nakata", ref:"PV-1140",
   cat:"Suspensão", aplicacao:["Gol","Fox","Voyage","Saveiro"],
   preco:89, de:0, estoque:6, destaque:false, tag:"",
   foto:"assets/pecas/pivo.webp", fotoCred:"Elfix (CC0), Wikimedia Commons", refMercado:{preco:58.90, modelo:"Pivô de suspensão Gol G2 dianteiro inferior Nakata N1006", link:"https://www.autoz.com.br/pivo%20suspensao%20nakata%20gol", data:"2026-11-30", fonte:"AutoZ"}, desc:"Pivô de suspensão dianteiro com pino e porca. Sintoma de folga: estalo em lombada."},

  {id:"terminal-direcao", nome:"Terminal de direção", marca:"Nakata", ref:"TD-2218",
   cat:"Suspensão", aplicacao:["Gol G5/G6","Fox","Voyage"],
   preco:82, de:0, estoque:4, destaque:false, tag:"",
   foto:"assets/pecas/terminal-direcao.webp", fotoCred:"Craig Howell (CC BY 2.0), Wikimedia Commons", refMercado:{preco:51.90, modelo:"Terminal de direção dianteiro Nakata N99080", link:"https://www.autoz.com.br/terminal%20direcao%20nakata%20gol", data:"2026-11-30", fonte:"AutoZ"}, desc:"Terminal de direção externo. Folga no volante e pneu com desgaste irregular indicam troca."},

  {id:"bateria-60", nome:"Bateria 60Ah 18 meses", marca:"Moura", ref:"B60-18M",
   cat:"Elétrica", aplicacao:["Carros de passeio em geral","Utilitários leves"],
   preco:489, de:0, estoque:3, destaque:true, tag:"Entrega hoje",
   foto:"assets/pecas/bateria-60.webp", fotoCred:"Harrison Keely (CC BY 4.0), Wikimedia Commons", desc:"Bateria selada 60Ah, garantia de 18 meses. Levamos e instalamos na sua oficina."},

  {id:"sensor-rotacao", nome:"Sensor de rotação (fase/rotação)", marca:"Bosch", ref:"SR-1042",
   cat:"Elétrica", aplicacao:["Gol","Fox","Polo 1.6"],
   preco:139, de:0, estoque:2, destaque:false, tag:"",
   refMercado:{preco:368.01, modelo:"Sensor de rotação Bosch 0281002819", link:"https://www.autoz.com.br/sensor%20rotacao%20bosch%20gol", data:"2026-11-30", fonte:"AutoZ"}, desc:"Sensor indutivo do virabrequim. Sintoma de falha: motor morre quente e não pega."},

  {id:"bobina", nome:"Bobina de ignição", marca:"Bosch", ref:"BI-3310",
   cat:"Elétrica", aplicacao:["Gol 1.0 8v","Fox 1.0","Voyage 1.0"],
   preco:219, de:0, estoque:2, destaque:false, tag:"",
   foto:"assets/pecas/bobina.webp", fotoCred:"Aceonhost (CC BY-SA 4.0), Wikimedia Commons", refMercado:{preco:197.90, modelo:"Bobina de ignição 4 pinos Bosch F000ZS0213 VW Gol G3/Saveiro", link:"https://www.autoz.com.br/bobina%20ignicao%20bosch%20gol", data:"2026-11-30", fonte:"AutoZ"}, desc:"Bobina de ignição com módulo. Falha causa perda de potência e luz de injeção acesa."},

  {id:"oleo-5w30", nome:"Óleo 5W30 sintético 1L", marca:"Mobil", ref:"5W30-S1",
   cat:"Óleo e fluidos", aplicacao:["Motores flex e gasolina","Recomendado para uso urbano"],
   preco:49, de:0, estoque:24, destaque:false, tag:"",
   foto:"assets/pecas/oleo-5w30.webp", fotoCred:"Frankieleon (CC BY 2.0), Wikimedia Commons", refMercado:{preco:30.51, modelo:"Óleo motor 5W30 SP Premium 1L BProauto 1BP31602AA", link:"https://www.autoz.com.br/oleo%20mobil%205w30%20sintetico%201l", data:"2026-11-30", fonte:"AutoZ"}, desc:"Óleo sintético API SP. Para motor 1.0 a 2.0. Embalagem de 1 litro."},

  {id:"fluido-dot4", nome:"Fluido de freio DOT 4 500ml", marca:"Bosch", ref:"DOT4-500",
   cat:"Óleo e fluidos", aplicacao:["Todos os veículos com freio hidráulico"],
   preco:33, de:0, estoque:10, destaque:false, tag:"",
   foto:"assets/pecas/fluido-dot4.webp", fotoCred:"Alf van Beem (CC0), Wikimedia Commons", desc:"Fluido DOT 4, ponto de ebulição alto. Troca a cada 2 anos."}
];
