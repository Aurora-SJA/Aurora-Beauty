const clubLetter={
 "title": {
  "pt": "Uma Irmandade Que Sempre Sonhei Criar",
  "en": "The Sisterhood I Always Wanted to Create",
  "fr": "La sororité que j’ai toujours rêvé de créer"
 },
 "paragraphs": [
  {
   "pt": "Sempre gostei da ideia de reunir mulheres à volta de uma mesa, partilhar histórias, descobrir novos interesses e criar momentos que ficam na memória. O Aurora Girls Club nasceu desse desejo.",
   "en": "I’ve always loved the idea of bringing women together around a table to share stories, discover interests and make memories. Aurora Girls Club grew from that wish.",
   "fr": "J’ai toujours aimé l’idée de réunir des femmes autour d’une table pour partager des histoires, découvrir de nouveaux intérêts et créer des souvenirs. Aurora Girls Club est né de ce désir."
  },
  {
   "pt": "Quero criar um espaço onde possamos conversar, aprender, viajar, rir, criar e celebrar as pequenas e grandes conquistas umas das outras. Um lugar onde uma tarde de chá pode transformar-se numa nova amizade e onde uma simples conversa pode ser o começo de uma grande ideia.",
   "en": "I want to make room for us to talk, learn, travel, laugh, create and celebrate each other’s small and big wins. A place where afternoon tea can turn into a friendship and a conversation can start a great idea.",
   "fr": "Je veux créer un espace où l’on peut discuter, apprendre, voyager, rire, créer et célébrer les petites et grandes réussites de chacune. Un lieu où un thé peut donner naissance à une amitié et une conversation à une belle idée."
  },
  {
   "pt": "O AGC representa também uma forma muito pessoal de agradecer às mulheres que acompanham a minha caminhada e que, através da sua presença e do seu carinho, fazem parte desta comunidade. Cada convite é especial porque cada mulher traz consigo uma história diferente.",
   "en": "AGC is also my personal way of thanking the women who have followed my journey and made this community their own through their presence and kindness. Every invitation is special because every woman brings a different story.",
   "fr": "AGC est aussi ma façon personnelle de remercier les femmes qui suivent mon parcours et font vivre cette communauté par leur présence et leur bienveillance. Chaque invitation est unique, comme l’histoire de chaque femme."
  },
  {
   "pt": "Espero que esta irmandade seja feita de momentos verdadeiros, experiências bonitas e amizades que crescem naturalmente.",
   "en": "I hope this sisterhood is filled with honest moments, lovely experiences and friendships that grow naturally.",
   "fr": "J’espère que cette sororité sera faite de moments sincères, de belles expériences et d’amitiés qui grandissent naturellement."
  }
 ]
}
const clubCTA=()=>t('Apresentar candidatura|Apply to the club|Présenter ma candidature')
const invitation=()=>t('Só por convite|By invitation only|Sur invitation seulement')
function clubTeaser(){
 return `<section class="clubTeaser"><div>${pic('agc-afternoon-tea',t('Amigas à conversa ao chá|Friends chatting over tea|Des amies autour du thé'))}</div><div><div class="label">${invitation()}</div><h2>Aurora <em>Girls Club</em></h2><p>${t('Há amizades que começam com um convite. Conhece o clube privado de Aurora Solange e as mulheres que dão vida a esta comunidade.|Some friendships begin with an invitation. Discover Aurora Solange’s private club and the women who inspire it.|Certaines amitiés commencent par une invitation. Découvre le club privé d’Aurora Solange et les femmes qui l’inspirent.')}</p>${btn('club',t('Descobrir o clube|Explore the club|Découvrir le club'),'btn')}</div></section>`
}
function personalLetter(){
 return `<div class="clubLetter"><p class="label">Aurora Girls Club</p>${title(clubLetter.title[lang])}${clubLetter.paragraphs.map(p=>'<p>'+p[lang]+'</p>').join('')}<p>${t('Com carinho,|With love,|Avec affection,')}<br><em>Aurora</em></p></div>`
}
function clubPage(){
 const gallery=[
 ['agc-afternoon-tea','Encontros entre amigas|Time with friends|Entre amies','Às vezes basta uma mesa posta, chá quente e alguém que nos apresente à amiga que ainda não conhecemos.|Sometimes it takes just a pot of tea and someone to introduce you to a friend you haven’t met yet.|Parfois, il suffit d’une théière et de quelqu’un pour te présenter une future amie.'],
 ['agc-fragrance-table','Beleza e descoberta|Beauty and discovery|Beauté et découverte','Experimentar uma combinação de aromas, descobrir uma novidade em primeira mão ou partilhar com a Aurora o que mudarias num produto.|Explore scent pairings, preview a collection or tell Aurora what you would change about a product.|Découvrir des accords parfumés, explorer une collection en avant-première ou donner son avis à Aurora.'],
 ['agc-ceramics','Tardes criativas|Creative afternoons|Après-midi créatifs','Dar forma ao barro, decorar um bolo ou trocar ideias sobre o próximo livro do clube. Cada uma traz um pouco do que gosta de fazer.|Shape a piece of clay, decorate a cake or choose the next book together. Everyone brings a little of what she loves.|Modeler de l’argile, décorer un gâteau ou choisir le prochain livre ensemble. Chacune apporte un peu de sa passion.'],
 ['agc-coast','Um dia no Mussulo|A day in Mussulo|Une journée à Mussulo','Um passeio à beira do mar e tempo para conversar sobre os projectos de cada uma, longe das mensagens no telemóvel.|A walk by the water and time to talk about each other’s plans, away from the group chat.|Une promenade au bord de l’eau et le temps de parler de ses projets, loin des écrans.']
 ]
 return `<div class="club">
 <section class="clubCover"><div><p class="label">${invitation()}</p><h1>Aurora<br><em>Girls Club</em></h1>
 <h2>${t('Há amizades que começam com um convite.|Some friendships begin with an invitation.|Certaines amitiés commencent par une invitation.')}</h2>
 <p>${t('O clube privado de Aurora Solange reúne mulheres que acompanham a Aurora Beauty de perto. É um lugar para se conhecerem, criarem juntas e celebrarem as conquistas umas das outras.|Aurora Solange’s private club brings together women who have been part of Aurora Beauty’s journey. A place to meet, create together and celebrate each other’s wins.|Le club privé d’Aurora Solange réunit des femmes qui accompagnent Aurora Beauty. Un lieu pour faire connaissance, créer ensemble et célébrer les réussites de chacune.')}</p>
 <div class="clubActions">${btn('apply',clubCTA(),'btn')+btn('letter',t('Uma carta da Aurora|A letter from Aurora|Une lettre d’Aurora'),'textlink')}</div></div>
 ${pic('agc-table',t('Quatro mulheres à mesa no jardim|Four women around a garden table|Quatre femmes à table dans le jardin'))}</section>
 <section class="invites"><div>${pic('editorial-agc','','envelope')}</div><div><p class="label">AGC</p>
 <h2>${t('Como nasce um convite?|How does an invitation begin?|Comment naît une invitation ?')}</h2>
 <p>${t('A Aurora escolhe pessoalmente quem convida. Repara em quem está presente ao longo do tempo. Pode ser a rapariga que apresenta a colecção às amigas, a que cria um vídeo com uma ideia original ou a que faz outras mulheres sentirem-se bem recebidas.|Aurora personally chooses whom to invite. She notices the women who keep showing up, whether they introduce the collection to friends, make an original video or make someone new feel welcome.|Aurora choisit personnellement ses invitées. Elle remarque celles qui sont là au fil du temps, qui font découvrir la collection à leurs amies, créent une vidéo originale ou accueillent les nouvelles venues.')}</p>
 <p>${t('O apoio também se vê numa opinião sincera ou numa sugestão que nos faz repensar um detalhe. A participação é gratuita para mulheres adultas. Podes ser convidada mesmo sem nunca teres feito uma compra.|Honest feedback or a suggestion that makes us rethink a detail matters too. Participation is free for adult women. You can be invited without ever making a purchase.|Un avis sincère ou une suggestion qui nous fait réfléchir compte aussi. La participation est gratuite et réservée aux femmes adultes. On peut être invitée sans avoir fait le moindre achat.')}</p>
 </div></section>
 <section class="clubGallery block"><h2>${t('O que podemos viver juntas|What we could do together|Des moments à partager')}</h2>
 <p>${t('Estas imagens ilustram ideias para o clube. Cada encontro confirmado tem o seu próprio convite e programa.|These images illustrate ideas for the club. Each confirmed gathering has its own invitation and programme.|Ces images illustrent des idées pour le club. Chaque rencontre confirmée a son invitation et son programme.')}</p>
 <div>${gallery.map(([img,name,caption])=>`<article>${pic(img,t(name))}<h3>${t(name)}</h3><p>${t(caption)}</p></article>`).join('')}</div></section>
 <section class="clubFAQ block"><h2>${t('O teu convite|Your invitation|Ton invitation')}</h2><div>
 ${[
 ['Um Dia com a Aurora|A Day With Aurora|Une journée avec Aurora','A Aurora prepara um dia à volta de algo que têm em comum. Pode começar por um pequeno-almoço e acabar entre receitas, perfumes e conversas sobre como pôr uma ideia em prática.|Aurora plans a day around a shared interest. Breakfast might lead to baking, fragrance discovery or a conversation about bringing an idea to life.|Aurora prépare une journée autour d’une passion commune. Après le petit-déjeuner, place à la pâtisserie, aux parfums ou à une conversation sur les projets de chacune.'],
 ['AGC Guest','Um convite para um encontro específico. A data, o local e a forma de confirmar presença chegam em privado.|An invitation to a particular gathering. Timing, location and RSVP details are shared privately.|Une invitation à une rencontre précise. La date, le lieu et les modalités de réponse sont communiqués en privé.'],
 ['AGC Sister','Uma ligação contínua ao clube, com a possibilidade de participar em conversas privadas, colaborar em projectos e receber convites para novos encontros.|An ongoing place in the club with opportunities to join private conversations, collaborate on projects and receive invitations to future gatherings.|Une place durable au sein du club avec des occasions de participer à des échanges privés, de collaborer à des projets et de recevoir de nouvelles invitations.'],
 ['Recebi um convite. E agora?|I received an invitation. What next?|J’ai reçu une invitation. Et maintenant ?','Responde pelo canal indicado no teu convite. Participar, aparecer em fotografias ou publicar nas redes sociais é sempre uma escolha tua.|Reply using the contact details in your invitation. Attending, being photographed and posting on social media are always optional.|Réponds selon les indications de ton invitation. Participer, être photographiée et publier sur les réseaux sociaux restent tes choix.']
 ].map(([q,a])=>`<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('')}
 </div></section>
 <section class="clubBottom"><h2>${t('Conta à Aurora a tua história|Tell Aurora your story|Raconte ton histoire à Aurora')}</h2><p>${t('A candidatura dá à Aurora a oportunidade de te conhecer. Só o convite pessoal dá acesso ao clube.|An application helps Aurora get to know you. Entry is by personal invitation only.|La candidature permet à Aurora de te connaître. L’accès au club se fait sur invitation personnelle.')}</p>${btn('apply',clubCTA(),'btn')}</section></div>`
}
function clubApplication(){
 if(location.protocol==='file:')return title(clubName)+`<a class="btn" href="https://aurora-signature-nine.justkiwi16386.chatgpt.site/#/club">${clubCTA()}</a>`
 const fields=(k,label,kind='text',req=false,max=180)=>`<label>${label}<input type="${kind}" name="${k}" maxlength="${max}" ${req?'required minlength="2"':''}></label>`
 const checks=(key,items)=>items.map(([v,s])=>`<label class="check"><input type="checkbox" value="${v}" name="${key}"><span>${t(s)}</span></label>`).join('')
 return `<p class="label">Aurora Girls Club</p>${title(clubCTA())}
 <p>${t('Para mulheres com 18 anos ou mais. A candidatura é privada e não garante um convite.|For women aged 18 and over. Applications are private and do not guarantee an invitation.|Pour les femmes de 18 ans et plus. Une candidature est privée et ne garantit pas une invitation.')}</p>
 <form id="clubForm">
 ${fields('name',t('Nome completo|Full name|Nom complet'),'text',true,90)+fields('email',t('Email|Email|Courriel'),'email',true,254)+fields('city',t('Cidade|City|Ville'),'text',true,100)+fields('country',t('País|Country|Pays'),'text',true,80)}
 <h3>${t('O teu apoio|Your support|Ton soutien')}</h3>
 <p class="fine">${t('Como tens acompanhado a Aurora? Escolhe as opções que fazem sentido para ti.|How do you support Aurora? Choose any that fit.|Comment soutiens-tu Aurora ? Coche les options qui te correspondent.')}</p>
 ${checks('support',[['share','Partilho com as amigas|Sharing with friends|Partage entre amies'],['create','Crio conteúdos|Creating content|Création de contenu'],['feedback','Dou opiniões e ideias|Sharing feedback|Avis et idées'],['friends','Participo nas conversas da comunidade|Joining community discussions|Participation aux discussions'],['shop','Compro produtos|Shopping|Achats'],['other','De outra forma|In another way|Autrement']])}
 <details class="social"><summary>${t('Redes sociais (opcional)|Social profiles (optional)|Réseaux sociaux (facultatif)')}</summary>
 ${fields('instagram','Instagram')+fields('tiktok','TikTok')+fields('youtube','YouTube')+fields('other',t('Outro perfil público|Another public profile|Autre profil public'))}</details>
 <h3>${t('Interesses|Interests|Centres d’intérêt')}</h3>
 ${checks('interests',[['beauty','Beleza|Beauty|Beauté'],['friends','Encontros|Gatherings|Rencontres'],['art','Arte e criatividade|Arts and crafts|Arts et créativité'],['culture','Livros e cultura|Books and culture|Livres et culture'],['travel','Viagens|Travel|Voyages'],['aurora','Conversas com a Aurora|Conversations with Aurora|Discussions avec Aurora']])}
 <label>${t('Porque queres fazer parte do clube?|Why do you want to join?|Pourquoi veux-tu faire partie du club ?')}<textarea name="motivation" required minlength="20" maxlength="1500" rows="5"></textarea><small>${t('Mínimo de 20 caracteres|At least 20 characters|Au moins 20 caractères')}</small></label>
 <label>${t('O que gostarias de partilhar com as outras mulheres? (opcional)|What would you share with other women? (optional)|Que souhaites-tu partager avec les autres femmes ? (facultatif)')}<textarea name="contribution" maxlength="1000" rows="3"></textarea></label>
 <label class="check"><input type="checkbox" name="adult" required><span>${t('Tenho 18 anos ou mais.|I am at least 18 years old.|J’ai au moins 18 ans.')}</span></label>
 <label class="check"><input type="checkbox" name="consent" required><span>${t('Autorizo a Aurora Beauty a guardar estes dados para avaliar a minha candidatura e contactar-me sobre o clube.|I consent to Aurora Beauty storing these details to review my application and contact me about the club.|J’accepte que mes renseignements soient conservés pour étudier ma candidature et me contacter au sujet du club.')}</span></label>
 <div role="alert" class="error"></div><button class="btn stretch">${t('Enviar candidatura|Submit application|Envoyer la candidature')}</button>
 </form>`
}
function clubThanks(){
 return `<div class="empty">${pic('editorial-agc','','smallInvite')+title(t('Candidatura recebida|Application received|Candidature reçue'))}<p>${t('Obrigada por partilhares a tua história. Se fores seleccionada, receberás um convite pessoal por email.|Thank you for sharing your story. If selected, you’ll receive a personal invitation by email.|Merci pour ton histoire. Si tu es sélectionnée, tu recevras une invitation personnelle par courriel.')}</p>${btn('close',t('Voltar ao clube|Back to the club|Retour au club'),'btn')}</div>`
}
async function submitClub(form){
 const data=new FormData(form),submit=form.querySelector('button'),error=form.querySelector('.error')
 submit.disabled=true;error.textContent=''
 const payload={...Object.fromEntries(data),market,language:lang,adult:data.has('adult'),consent:data.has('consent'),support:data.getAll('support'),interests:data.getAll('interests')}
 try{
  const r=await fetch('/api/club',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(12000)})
  if(!r.ok||!(await r.json()).ok)throw Error()
  if(form.isConnected){stack=[];draw('applied','replace')}
 }catch{
 submit.disabled=false;error.textContent=t('Não foi possível enviar. Confirma os campos e tenta novamente.|Could not submit. Check your entries and try again.|Envoi impossible. Vérifie les champs et réessaie.')
 }
}
