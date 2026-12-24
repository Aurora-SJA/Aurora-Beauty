const launchISO='2027-12-15T10:00:00+01:00'
const catalogue=[
 [
  {
   "id": "gel-small",
   "size": "236 mL",
   "ca": 39,
   "ao": 20000
  },
  {
   "id": "gel-large",
   "size": "476 mL",
   "ca": 65,
   "ao": 35000
  }
 ],
 [
  {
   "id": "lotion-small",
   "size": "236 mL",
   "ca": 39,
   "ao": 20000
  },
  {
   "id": "lotion-large",
   "size": "476 mL",
   "ca": 65,
   "ao": 35000
  }
 ],
 [
  {
   "id": "butter",
   "size": "250 g",
   "ca": 49,
   "ao": 25000
  }
 ],
 [
  {
   "id": "scrub",
   "size": "230 g",
   "ca": 49,
   "ao": 25000
  }
 ],
 [
  {
   "id": "oil",
   "size": "130 mL",
   "ca": 35,
   "ao": 15000
  }
 ],
 [
  {
   "id": "soap-small",
   "size": "75 g",
   "ca": 8,
   "ao": 2500
  },
  {
   "id": "soap-large",
   "size": "100 g",
   "ca": 10,
   "ao": 3500
  }
 ]
]
const scents=[
 {
  "name": "Vanilla Affair",
  "id": "vanilla-affair",
  "color": "#ead4b5",
  "notes": "Creamy vanilla, cashmere woods, tonka bean, amber and soft coconut",
  "notesPt": "Baunilha cremosa, madeiras de caxemira, fava-tonca, âmbar e coco suave"
 },
 {
  "name": "Mussulo Summer",
  "id": "mussulo-summer",
  "color": "#eab34c",
  "notes": "Mango, papaya, pineapple, tropical citrus and coconut",
  "notesPt": "Manga, papaia, ananás, frutas cítricas e coco"
 },
 {
  "name": "Midnight in Luanda",
  "id": "midnight-in-luanda",
  "color": "#662538",
  "notes": "Fruity florals, cherry blossom, jasmine, cashmere woods, musk and subtle chocolate",
  "notesPt": "Florais frutados, flor de cerejeira, jasmim, madeiras de caxemira, almíscar e um toque de chocolate"
 },
 {
  "name": "Birthday Cake",
  "id": "birthday-cake",
  "color": "#edbacc",
  "notes": "Sweet vanilla frosting, cotton candy, strawberry and creamy coconut",
  "notesPt": "Cobertura de baunilha, algodão-doce, morango e coco cremoso"
 },
 {
  "name": "Autumn Sunset",
  "id": "autumn-sunset",
  "color": "#c27742",
  "notes": "Warm cinnamon, buttery pastry, vanilla icing and soft cashmere",
  "notesPt": "Canela quente, massa amanteigada, cobertura de baunilha e caxemira suave"
 },
 {
  "name": "Peach Please",
  "id": "peach-please",
  "color": "#edb096",
  "notes": "Juicy peaches, whipped cream and vanilla",
  "notesPt": "Pêssego suculento, chantilly e baunilha"
 },
 {
  "name": "Snow Angel",
  "id": "snow-angel",
  "color": "#ece4de",
  "notes": "Coconut cream, creamy vanilla and soft cashmere",
  "notesPt": "Creme de coco, baunilha cremosa e caxemira suave"
 },
 {
  "name": "Chocolate Obsession",
  "id": "chocolate-obsession",
  "color": "#623d32",
  "notes": "Rich chocolate, whipped cream and warm vanilla",
  "notesPt": "Chocolate intenso, chantilly e baunilha quente"
 },
 {
  "name": "Canadian Crush",
  "id": "canadian-crush",
  "color": "#B91D36",
  "notes": "Grapefruit, clementine, strawberry, peach, cherry blossom, lilac, jasmine, white musk and cashmere woods",
  "notesPt": "Toranja, clementina, morango, pêssego, flor de cerejeira, lilás, jasmim, almíscar branco e madeiras de caxemira"
 }
]
catalogue.push([{id:'mist',size:'150 mL',ca:35,ao:15000}])
const notesFr=['Vanille crémeuse, bois de cachemire, fève tonka, ambre et noix de coco','Mangue, papaye, ananas, agrumes et noix de coco','Fleurs fruitées, fleur de cerisier, jasmin, bois de cachemire, musc et chocolat','Glaçage à la vanille, barbe à papa, fraise et noix de coco','Cannelle, pâtisserie au beurre, glaçage à la vanille et cachemire','Pêche juteuse, crème fouettée et vanille','Crème de coco, vanille et cachemire','Chocolat intense, crème fouettée et vanille chaude','Pamplemousse, clémentine, fraise, pêche, fleur de cerisier, lilas, jasmin, musc blanc et bois de cachemire']
const categoryCopy=[
['Gel de banho|Shower Gel|Gel douche','Gel de banho hidratante com brilho|Hydrating Shimmer Shower Gel|Gel douche hydratant nacré','O brilho fica à vista no frasco. No duche, o gel transforma-se numa espuma delicada e deixa a fragrância abrir com o vapor da água.|Light catches the shimmer in the bottle. In the shower the gel lathers up, letting the scent unfold in the steam.|Les reflets se révèlent dans le flacon. Sous la douche, le gel se fait mousse et le parfum se dévoile au contact de la vapeur.',1,8],
['Loção corporal|Body Lotion|Lait corporel','Loção corporal sedosa|Silky Body Lotion|Lait soyeux pour le corps','Para as manhãs em que tens pouco tempo e queres sair perfumada. Uma loção fluida para espalhar pelo corpo depois do banho.|A light, silky layer for mornings when you want your favourite scent on before you get dressed. Smooth over your body after a shower.|Une texture fluide à étaler après la douche, pour les matins où chaque minute compte et où on tient à son parfum préféré.',4,0],
['Manteiga corporal|Body Butter|Beurre corporel','Manteiga corporal cremosa|Whipped Body Butter|Beurre corporel fouetté','Uma textura batida, mais rica do que a loção. Tira um pouco do boião e massaja devagar, sobretudo nos cotovelos e nos joelhos.|A whipped texture with more body than our lotion. Scoop out a little and take your time massaging it over elbows and knees.|Une texture fouettée, plus riche que le lait. Prélever une petite quantité et masser doucement les coudes et les genoux.',0,3],
['Esfoliante corporal|Body Scrub|Exfoliant corporel','Esfoliante corporal de açúcar|Exfoliating Sugar Scrub|Exfoliant au sucre','Cristais de açúcar numa pasta macia. Massaja levemente sobre a pele húmida do corpo e passa por água antes da loção.|Sugar crystals in a soft, rich base. Massage gently over damp skin and rinse before reaching for your lotion.|Des cristaux de sucre dans une texture fondante. Masser doucement sur la peau humide et rincer avant le lait corporel.',1,5],
['Óleo corporal|Body Oil|Huile corporelle','Óleo corporal iluminador|Shimmer Body Oil|Huile scintillante pour le corps','Pérolas douradas suspensas num óleo acetinado. Para um toque de luz, espalha umas gotas nos ombros e nas pernas.|Golden flecks suspended in a silky oil. Sweep a few drops over shoulders and legs for a touch of light.|Des nacres dorées dans une huile satinée. Quelques gouttes sur les épaules et les jambes pour une touche de lumière.',2,1],
['Sabonete artesanal|Artisan Soap|Savon artisanal','Sabonete artesanal|Handcrafted Body Soap|Savon marbré artisanal','O desenho marmoreado é o detalhe que apetece oferecer. Faz espuma entre as mãos molhadas e enxagua bem.|The marbled finish makes this bar a lovely small gift. Work up a lather between wet hands and rinse well.|Un savon à offrir pour ses jolies marbrures. Faire mousser entre les mains mouillées et bien rincer.',2,2]]
categoryCopy.push(['Perfume corporal|Body Mist|Brume corporelle','Perfume corporal|Fine Fragrance Body Mist|Brume parfumée pour le corps','O último toque antes de saíres de casa. Um perfume leve em spray para usares sozinho ou por cima da loção da mesma fragrância.|The finishing touch before you head out. A fine, airy mist to wear on its own or over a matching body lotion.|La touche finale avant de sortir. Une brume légère à porter seule ou sur le lait corporel du même parfum.',1,7])
const mood=[
'Baunilha e âmbar, com aquele aconchego de uma camisola de caxemira.|Vanilla and amber with the comfort of a favourite cashmere sweater.|Vanille et ambre, doux comme un pull en cachemire.',
'Manga e papaia maduras, ananás e citrinos sobre um fundo de coco. Uma tarde à beira do mar no Mussulo.|Ripe mango and papaya, bright pineapple and citrus over soft coconut. An afternoon on the shores of Mussulo.|Mangue et papaye mûres, ananas et agrumes sur un fond de noix de coco. Un après-midi au bord de la mer à Mussulo.',
'Luanda depois do pôr do sol. Primeiro o jasmim, depois um fundo de almíscar com um toque de chocolate.|Luanda after sunset. Jasmine gives way to soft musk with a trace of chocolate.|Luanda après le coucher du soleil. Le jasmin fait place au musc et à une touche de chocolat.',
'A primeira fatia é tua. Morango e baunilha sobre uma nuvem de algodão-doce.|The first slice is yours. Strawberries and vanilla on a cloud of cotton candy.|La première part est à toi. Fraise et vanille sur un nuage de barbe à papa.',
'O cheiro dos rolinhos de canela ainda quentes numa manhã de Outono no Canadá.|Warm cinnamon rolls on a crisp Canadian fall morning.|Le parfum des brioches à la cannelle un matin d’automne au Canada.',
'Pêssego maduro e uma colher de chantilly. Um aroma de Verão, leve e divertido.|Ripe peaches and a spoonful of whipped cream. Summer at its most playful.|Pêche mûre et crème fouettée. Un parfum d’été léger et enjoué.',
'A suavidade do coco e da baunilha numa manhã em que a neve cobre as janelas.|Soft coconut and vanilla on a morning when snow settles on the windowsill.|La douceur de la noix de coco et de la vanille quand la neige se pose aux fenêtres.',
'Chocolate intenso com um coração de creme. Para quem prefere a sobremesa com pouca pressa.|Deep chocolate with a soft cream centre, for those who linger over dessert.|Un chocolat intense au cœur de crème, pour savourer le dessert sans se presser.',
'A frescura da toranja encontra o morango e a flor de cerejeira. Um romance entre fruta e flores.|Grapefruit meets strawberry and cherry blossom in a bright, fruity floral.|Pamplemousse, fraise et fleur de cerisier composent un bouquet fruité et lumineux.']
const quiz=[
 ['Que aroma te faz parar para sentir outra vez?|Which scent makes you pause for a second breath?|Quel parfum te donne envie de le sentir à nouveau?',[
 ['Baunilha e creme|Vanilla and cream|Vanille et crème',[0,6,3]],['Fruta acabada de cortar|Fresh cut fruit|Fruits frais',[1,5,8]],['Flores ao anoitecer|Flowers at dusk|Fleurs au crépuscule',[2,8,6]],['Chocolate e especiarias|Chocolate and spice|Chocolat et épices',[7,4,0]]]],
 ['Qual é o teu plano ideal para Domingo?|Your favourite way to spend Sunday?|Ton dimanche idéal ?',[['Praia no Mussulo|Beach day in Mussulo|Plage à Mussulo',[1,5,6]],['Um bolo entre amigas|Cake with friends|Gâteau entre amies',[3,5,7]],['Manta e um bom livro|A blanket and a good book|Couverture et lecture',[4,0,6]],['Jantar à luz das velas|Dinner by candlelight|Souper aux chandelles',[2,8,7]]]],
 ['Como gostas de te sentir depois do banho?|How do you want to feel after a shower?|Comment veux-tu te sentir après la douche ?',[['Fresca e leve|Fresh and light|Fraîche et légère',[6,1,5]],['Elegante e confiante|Elegant and confident|Élégante et confiante',[2,0,7]],['Aconchegada|Warm and cosy|Bien au chaud',[4,7,0]],['Alegre e romântica|Playful and romantic|Joyeuse et romantique',[8,3,5]]]]]

