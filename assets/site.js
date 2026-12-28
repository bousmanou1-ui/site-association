/* Site de l'association : langue, taille du texte, galerie et formulaire */
(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);

/* ---------- Textes anglais (le français est dans le HTML) ---------- */
const EN={
 nv1:'About us',nv2:'Workshops',nv3:'News',nv4:'Gallery',nv5:'Get involved',nv6:'Contact',mn:'Menu',mnx:'Close',mnl:'Site menu',fsz:'Text size',mng1:'About us',mng2:'News',mng3:'Gallery',mng4:'Get involved',mng5:'Questions and contact',lgl:'Language',
 n21:'Blog',bl_h:'The blog',bl_l:'Personal stories, advice, trades and perspectives on the inclusion of people with disabilities in Cameroon: take the time to read.',bl_fl:'Filter by category',bl_e:'The first blog posts are coming soon.',bl_rl:'Article',bl_x:'Close ✕',
 bl_a:'Write a post',bl_ap:'Separate paragraphs with a blank line. A line starting with "##" becomes a subheading, a line starting with "-" a bullet point. Ask the consent of the people quoted or photographed.',bl_c:'Category',bl_au:'Author (optional)',bl_ph:'Illustration photo (optional)',bl_cf:'Standfirst in French (2 or 3 sentences)',bl_ce:'Standfirst in English',bl_xf:'Text in French',bl_xe:'Text in English',bl_pub:'Publish',
 n20:'Shop',bt_h:'Our learners\' shop',bt_l:'Handmade products by our learners. Every purchase values their work and supports their training.',bt_e:'The shop will open with our learners\' first products.',
 bt_ch:'Your basket',bt_tt:'Estimated total',bt_cu:'Your name',bt_cl:'Town and district',bt_go:'Order on WhatsApp',bt_nt:'Nothing is paid online. After your message, we will contact you to confirm availability, delivery or collection, and payment method.',bt_fab:'Basket',
 bt_a:'Add a product',bt_ap:'A square, sharp photo taken in daylight shows the product at its best. Leave the price blank to show "Price on request".',bt_nf:'Product name in French',bt_ne:'Name in English',bt_px:'Price in FCFA',bt_st:'Availability',bt_s1:'Available',bt_s2:'Made to order',bt_s3:'Sold out',bt_cw:'Orders',bt_cn:'WhatsApp number that receives orders',
 n19:'Learners\' work',rz_h:'Our learners\' work',rz_l:'Clothes, furniture, crafts, hairstyles, IT projects: our learners\' skills, in pictures.',rz_fl:'Filter by trade',rz_e:'Our learners\' first pieces of work will be shown here as soon as training starts.',
 rz_a:'Add a piece of work',rz_ap:'A sharp photo, taken in daylight against a plain background, shows the piece at its best. Ask the learner\'s consent before publishing their work and first name.',rz_p:'Photo *',rz_t:'Trade',rz_b:'Learner\'s first name (optional)',rz_o:'Available to order?',rz_no:'No',rz_yes:'Yes',rz_df:'Description in French (optional)',rz_de:'Description in English (optional)',
 n18:'Companies',bz_h:'Companies: become partners for inclusion',bz_l:'AFIPH, which is being set up, is preparing its first training workshops: sessions where people with disabilities learn at their own pace. Your company can help launch them with a venue, equipment, skills or funding.',
 bz_ap:'Lend a room',bz_apd:'Host a workshop in an accessible room on your premises, or lend us a space for a few sessions.',
 bz_re:'Sponsor a workshop',bz_red:'Cover the costs of a workshop: sign language interpreter, braille materials, participants\' transport.',
 bz_fi:'Provide financial support',bz_fid:'Contribute to the budget of the first workshop session and, later on, to the training school.',
 bz_ma:'Donate equipment',bz_mad:'Computers, phones, tables, chairs, notebooks, supplies: your equipment can fit out our workshops.',
 bz_co:'Run a workshop',bz_cod:'Your staff share what they know in a session, or support the association\'s management.',
 bz_se:"Raise your teams' awareness",bz_sed:"Let's organise a session on disability and inclusion at work together.",
 bz_gh:'What your company gains',bz_g1:'A project close to home, with results you can see: people learning and gaining independence.',bz_g2:'A concrete social responsibility commitment, visible to your customers and teams.',bz_g3:'Your name associated with AFIPH\'s first steps, mentioned on our website and in our newsletters if you wish.',
 bz_fh:'Propose a partnership',bz_fe:'Company *',bz_fs:'Business sector',bz_fn:'Your name and position *',bz_ft:'Phone or WhatsApp *',bz_fv:'Town',bz_fk:'What interests you',bz_fm:'Your message (optional)',bz_pv:'Your information is only used to follow up on your proposal.',
 bz_ad:'Partnership settings',bz_aw:'WhatsApp number that receives proposals',bz_an:'Blank: the website uses the membership, newsletter or donation number.',
 n17:'Join',ad_h:'Become a member',ad_l:'AFIPH is being set up: now is the time to join its first members and launch the first training workshops with us.',
 ad_w1:'Take real action',ad_w1d:'Take part in the association\'s decisions and projects.',ad_w2:'Join a network',ad_w2d:'Meet families, professionals and people committed to inclusion.',ad_w3:'Be the first to know',ad_w3d:'Follow the workshops and the training school\'s progress closely.',
 ad_sh:'How to join',ad_s1:'Send your request using the form.',ad_s2:'We get back to you to introduce the association and its statutes.',ad_s3:'Your membership is recorded according to the rules set out in the statutes.',
 ad_fh:'Membership request',ad_fn:'Full name *',ad_ft:'Phone or WhatsApp *',ad_fv:'Town',ad_fp:'You are',ad_p1:'A person with a disability',ad_p2:'A parent or relative',ad_p3:'A professional (health, education, training…)',ad_p4:'A volunteer or supporter',ad_p5:'Other',ad_fm:'A few words on your motivation (optional)',ad_pv:'Your information is only used to process your membership request.',
 ad_a:'Membership settings',ad_ap:'Leave the fee blank until it is set: the website will say it will be given when people apply.',ad_cf:'Fee, in French (e.g. "5 000 FCFA par an")',ad_ce:'Fee, in English',ad_cw:'WhatsApp number that receives requests',
 n16:'Newsletter',nl_h:'Newsletter',nl_l:'Regular news from AFIPH: training, events, needs and thanks. Get it on WhatsApp or read it here.',
 nl_sh:'Get the newsletter',nl_sn:'Your name (optional)',nl_sl:'Newsletter language',nl_fr:'French',nl_en:'English',nl_pv:'Your number is only used to send you the newsletter. To unsubscribe, reply "STOP".',
 nl_ah:'Past issues',nl_e:'The first newsletter will be published soon.',
 nl_a:'Publish a newsletter',nl_ap:'A newsletter published here stays readable by everyone. To send it, tap "Copy text" under it and paste it into your WhatsApp channel or groups, or into an email.',nl_n:'Issue number',nl_ia:'Sign-ups',nl_iw:'WhatsApp number that receives sign-ups',
 n15:'Follow us',so_h:'Follow us',so_l:'Find AFIPH on social media to follow our training sessions, workshops and meetings day by day.',so_e:'AFIPH\'s social media pages will be listed here soon.',
 so_sh:'Spread the word about AFIPH:',so_sw:'Share on WhatsApp',so_sf:'Share on Facebook',so_sc:'Copy the website address',
 so_a:'Your page addresses',so_ap:'Paste the full address of each AFIPH page (copied from the app: "Share", then "Copy link"). Leave a network blank if you are not on it: it will not be shown.',
 n14:'Videos',vd_h:'Our videos',vd_l:'Training sessions, workshops and highlights from AFIPH, on video.',vd_e:'Our first videos will be published here soon.',vd_n:'Videos use mobile data: they only load when you press play.',
 vd_a:'Add a video',vd_ap:'Two options: upload a short video (MP4, under 32 MB, about 1 to 3 minutes), or paste the link of a video already published on YouTube or Facebook, which takes up no space. Ask for the consent of the people filmed.',vd_f:'Video file',vd_u:'… or YouTube / Facebook link',vd_df:'Caption in French (optional)',vd_de:'Caption in English (optional)',
 n13:'Events',ev_hd:'Upcoming events',ev_ld:'Training sessions, workshops, meetings and awareness days: come and meet us.',ev_e:'No events have been announced yet. Check back soon, or follow our news.',
 ev_a:'Announce an event',ev_ap:'Past events disappear automatically for visitors. You still see them here, greyed out, so you can delete them or turn them into a news item.',ev_h1:'Time (optional)',ev_l1:'Place',
 n12:'FAQ',fq_h:'Frequently asked questions',fq_l:'Answers to the questions we are asked most often.',fq_e:'Frequently asked questions will be published here soon.',fq_m:'Can\'t find your answer? <a href="#contact">Write to us</a>.',
 fq_a:'Add a question',fq_qf:'Question in French',fq_qe:'Question in English',fq_rf:'Answer in French',fq_re:'Answer in English',
 n11:'Testimonials',tm_h:'In their own words',tm_l:'Trainees, families, trainers and employers tell what AFIPH has changed for them.',tm_e:'The first testimonials from our trainees and their families will be published here.',
 tm_a:'Add a testimonial',tm_ap:'Only add a testimonial with the person\'s consent for their words, name and photo. A first name alone is enough if they prefer.',tm_n:'Name or first name',tm_rf:'Who are they? (French)',tm_re:'Who are they? (English)',tm_p:'Photo (optional)',tm_qf:'Their words in French',tm_qe:'Their words in English',
 d_btn:'Donate',d_h:'Make a donation',d_l:'Your donation, however small, helps equip the workshops and train the first learners. It takes just a moment with Orange Money or MTN Mobile Money, from any phone.',
 d_ah:'After your donation',d_a:'Send us the confirmation message for the transaction: we will thank you and send you an AFIPH receipt.',d_wa:'Send on WhatsApp',
 d_sh:'Safe and secure',d_s:'Before confirming, check that the name displayed matches the one shown here. AFIPH will never ask for your PIN.',d_o:'For a bank transfer or a donation of equipment, <a href="#contact">contact us</a>.',
 d_ad:'Donation numbers',d_ap:'Preferably use numbers registered in the association\'s name. The "displayed name" is what donors see before confirming.',d_om:'Orange Money number',d_omn:'Displayed name (Orange Money)',d_mt:'MTN Mobile Money number',d_mtn:'Displayed name (MTN)',d_wan:'WhatsApp for receipts',
 n10:'News',w_h:'News',w_l:'News from AFIPH: projects, training, meetings and partnerships.',w_e:'AFIPH\'s first news will be published here.',
 w_a:'Publish a news item',w_ft:'Title in French',w_et:'Title in English',w_d:'Date',w_p:'Photo (optional)',w_fx:'Text in French',w_ex:'Text in English',
 n8:'Team',n9:'Partners',
 t_h:'Our team',t_l:'The members of the board and the people who keep AFIPH going day to day.',t_e:'Our team will be introduced here soon.',
 t_a:'Add a person',t_n:'Full name',t_rf:'Role in French',t_re:'Role in English',t_o:'Display order',t_p:'Photo (optional)',
 r_h:'Our partners',r_l:'The organisations that support AFIPH, financially, technically or through their commitment.',r_e:'Your organisation can be among the first to support AFIPH.',r_cta:'Become a partner',
 r_a:'Add a partner',r_n:'Organisation name',r_w:'Website (optional)',r_t:'Type of partnership',r_lg:'Logo (optional)',o_fin:'Funding partner',o_tec:'Technical partner',o_ins:'Institutional partner',
 a_add:'Add',a_cancel:'Cancel',
 skip:'Skip to content',
 draft:'Working version: address and contacts are to be filled in before going live.',
 k_wa:'Message us on WhatsApp',q_h:'The message opens in your email app, ready to send.',
 name:'AFIPH',navl:'Main menu',langl:'Language',fsl:'Text size',fs1:'Normal text',fs2:'Large text',fs3:'Very large text',
 n1:'Mission',n2:'Who we serve',n3:'Programmes',n4:'Our workshops',n5:'Photos',n6:'Support us',n7:'Contact',
 tag:'Association being set up · Cameroon',
 h1:'Learning together, gaining independence',
 intro:'As soon as it is officially established, AFIPH will offer training workshops adapted to people who are deaf or hard of hearing, blind or visually impaired, and with reduced mobility. It also advocates for the inclusive education of children with disabilities or in vulnerable situations.',
 b1:'Support us',b2:'Discover our workshops',
 artl:'Illustration: a sunny training workshop where a wheelchair user, a person with a white cane and two people talking in sign language are learning.',
 sign:'AFIPH WORKSHOP',
 factsl:'The association at a glance',
 f1t:'Being set up',f1:'Association being registered under Cameroon\'s Law No. 90/053 on freedom of association.',
 f2t:'5 groups',f2:'Deaf, hard of hearing, blind, visually impaired people and people with reduced mobility.',
 f3t:'Training school',f3:'An adapted training school, in preparation, for which MINEFOP approval will be sought.',
 f4t:'Non-profit',f4:'All resources go to training and inclusion activities.',
 m_h:'Our mission: independence through training',
 m_l:'In Cameroon, many people with disabilities have no training and no income, for lack of suitable places. We want to change that, with them and with their families.',
 m_p:'AFIPH works for the vocational training, apprenticeship and socio-economic inclusion of people with disabilities. It will start with training workshops, then open a training school adapted to each disability, which will run alongside the workshops. It also promotes inclusive education for children with disabilities or in vulnerable situations.',
 p_h:'The people we support',
 s_h:'Our programmes: workshops and a training school',s_l:'In time, AFIPH will run two activities side by side: training workshops and a training school. The school has not yet been set up, so we are starting with the workshops.',
 c_h:'Workshops first, then the training school',
 c_p:'We are starting with training workshops, as soon as the association is established. We also want to open a training school, which will run alongside the workshops and will be subject to an approval application to the Ministry of Employment and Vocational Training (MINEFOP). Nothing has been committed for the school yet. Accessible premises, sign language interpreters, braille and large-print materials, small groups: everything is designed so that disability is no longer a barrier to learning.',
 c_f:'Workshop examples',c_n:'Example topics: the programme will be chosen with the participants, according to their needs and wishes.',c_r:'Where are we now?',
 g_h:'Our training and workshops in pictures',g_l:'Learners at work, workshops and training sessions of the association.',
 g_fl:'Filter photos',g_all:'All',g_for:'Training',g_ate:'Workshops',
 g_e:'The first photos of our training sessions and workshops are coming soon.',
 a_h:'Publish photos',a_p:'For people allowed to edit the site. Photos are resized automatically so they load fast, even on a phone.',
 a_f:'Photos (one or more)',a_c:'Type',o_for:'Training',o_ate:'Workshop',a_fr:'Caption in French',a_en:'Caption in English',a_go:'Publish',e_s:'Save',
 boxl:'Enlarged photo',prev:'Previous photo',next:'Next photo',close:'Close',
 h_h:'Support us',h_p:'AFIPH is young: every contribution helps launch the first training courses.',
 k_h:'Contact us',k_p:'A question, a partnership idea, someone to refer to us? Write to us.',
 k_a:'Address',k_t:'Phone and WhatsApp',k_m:'Email',k_r:'Registration receipt',k_rv:'Being obtained',todo:'To be filled in',
 q_n:'Your name',q_t:'Phone or email',q_o:'You are',q_o1:'A person with a disability or a relative',q_o2:'A donor or a partner',q_o3:'A company that is hiring',q_o4:'A volunteer',q_o5:'Other',q_m:'Your message',q_s:'Send message',
 ft:'Association for the Training and Inclusion of People with Disabilities. Non-profit association being set up under Law No. 90/053 of 19 December 1990 (Cameroon).'
};
/* Messages produits par le script, dans les deux langues */
const M={
 blCats:[['Témoignages','Personal stories'],['Conseils pratiques','Practical advice'],['Métiers et formation','Trades and training'],['Inclusion et droits','Inclusion and rights'],['Vie de l\'association','Association life']],
 blAll:['Tous','All'],blRead:['Lire l\'article','Read the post'],blBy:['Par ','By '],blMin:[' min de lecture',' min read'],blWa:['Partager sur WhatsApp','Share on WhatsApp'],blFb:['Partager sur Facebook','Share on Facebook'],blNeedTx:['Écrivez le texte de l\'article.','Please write the text of the post.'],
 btSt:{ok:['Disponible','Available'],oc:['Sur commande','Made to order'],so:['Épuisé','Sold out']},btAsk:['Prix sur demande','Price on request'],btAdd:['Ajouter au panier','Add to basket'],btIn:['Dans le panier ✓','In basket ✓'],btOut:['Épuisé','Sold out'],
 btLess:['Retirer un','Remove one'],btMore:['Ajouter un','Add one'],btOrder:['Bonjour AFIPH, je souhaite commander :','Hello AFIPH, I would like to order:'],btTotal:['Total indicatif : ','Estimated total: '],btAskP:['prix à confirmer','price to be confirmed'],btName:['Nom : ','Name: '],btPlace:['Ville et quartier : ','Town and district: '],
 btOpened:['WhatsApp s\'ouvre avec votre commande : il ne reste qu\'à l\'envoyer.','WhatsApp opens with your order: just send it.'],btSoon:['Les commandes en ligne ouvriront bientôt.','Online orders will open soon.'],btEmptyC:['Votre panier est vide.','Your basket is empty.'],btCfgOk:['Numéro enregistré.','Number saved.'],btNeedPh:['Ajoutez une photo du produit.','Please add a photo of the product.'],
 rzAll:['Toutes','All'],rzOther:['Autre','Other'],rzBy:['Réalisé par ','Made by '],rzOrder:['Commander sur WhatsApp','Order on WhatsApp'],rzOrderMsg:['Bonjour AFIPH, je suis intéressé(e) par cette réalisation de vos apprenants : ','Hello AFIPH, I am interested in this piece made by your learners: '],
 rzNeedPh:['Ajoutez une photo de la réalisation.','Please add a photo of the piece.'],rzZoom:['Voir la photo en grand : ','View the full-size photo: '],
 bzNeed:['Indiquez le nom de l\'entreprise, votre nom et votre téléphone.','Please give the company name, your name and your phone number.'],bzSoon:['Les propositions en ligne seront bientôt ouvertes. En attendant, utilisez la rubrique Contact.','Online proposals will open soon. In the meantime, please use the Contact section.'],
 bzHead:['Bonjour AFIPH, notre entreprise souhaite étudier un partenariat avec vous.','Hello AFIPH, our company would like to discuss a partnership with you.'],bzLbl:{e:['Entreprise : ','Company: '],s:['Secteur : ','Sector: '],n:['Contact : ','Contact: '],t:['Téléphone : ','Phone: '],v:['Ville : ','Town: '],k:['Intérêts : ','Interests: '],m:['Message : ','Message: ']},bzSubj:['Proposition de partenariat','Partnership proposal'],
 adFee:['Cotisation : ','Membership fee: '],adFeeNo:['Le montant de la cotisation vous sera communiqué lors de votre demande.','The membership fee will be given to you when you apply.'],
 adWa:['Envoyer par WhatsApp','Send on WhatsApp'],adMl:['Envoyer par courriel','Send by email'],adSoon:['Les demandes d\'adhésion seront bientôt ouvertes en ligne. En attendant, parlez-en à un membre de l\'AFIPH.','Online membership requests will open soon. In the meantime, talk to an AFIPH member.'],
 adNeed:['Indiquez votre nom et votre numéro de téléphone.','Please give your name and phone number.'],adOpened:['WhatsApp s\'ouvre avec votre demande : il ne reste qu\'à l\'envoyer.','WhatsApp opens with your request: just send it.'],adMlOpened:['Votre messagerie s\'ouvre avec votre demande : il ne reste qu\'à l\'envoyer.','Your email app opens with your request: just send it.'],
 adHead:['Bonjour AFIPH, je souhaite devenir membre de l\'association.','Hello AFIPH, I would like to become a member of the association.'],adLbl:{n:['Nom : ','Name: '],t:['Téléphone : ','Phone: '],v:['Ville : ','Town: '],p:['Profil : ','Profile: '],m:['Motivation : ','Motivation: ']},adSubj:['Demande d\'adhésion','Membership request'],adCfgOk:['Réglages enregistrés.','Settings saved.'],
 nlWa:['S\'inscrire par WhatsApp','Sign up on WhatsApp'],nlCh:['Rejoindre la chaîne WhatsApp','Join the WhatsApp channel'],nlMl:['S\'inscrire par courriel','Sign up by email'],
 nlSoon:['Les inscriptions ouvriront très bientôt. En attendant, suivez nos actualités sur ce site.','Sign-ups will open very soon. In the meantime, follow our news on this website.'],
 nlReq:['Bonjour AFIPH, je souhaite recevoir votre lettre d\'information','Hello AFIPH, I would like to receive your newsletter'],nlIn:[' en ',' in '],nlLangs:{fr:['français','French'],en:['anglais','English']},nlName:['Nom : ','Name: '],
 nlOpened:['WhatsApp s\'ouvre avec votre demande : il ne reste qu\'à l\'envoyer.','WhatsApp opens with your request: just send it.'],
 nlSubj:['Inscription à la lettre d\'information','Newsletter sign-up'],nlNo:['N° ','No. '],nlCopy:['Copier le texte','Copy text'],nlCopied:['Texte copié','Text copied'],nlShare:['Transférer sur WhatsApp','Forward on WhatsApp'],nlCfgOk:['Numéro enregistré.','Number saved.'],
 soFollow:['Suivre l\'AFIPH','Follow AFIPH'],soJoin:['Rejoindre la chaîne','Join the channel'],soWatch:['Voir nos vidéos','Watch our videos'],soSaved:['Adresses enregistrées.','Addresses saved.'],
 soCopied:['Adresse copiée','Address copied'],soMsg:['Découvrez l\'AFIPH, Association pour la formation et l\'insertion des personnes handicapées : ','Discover AFIPH, the Association for the Training and Inclusion of People with Disabilities: '],
 vWatch:['Regarder sur ','Watch on '],vPlay:['Lire la vidéo : ','Play video: '],vSite:['le site d\'origine','the original site'],
 vNeed:['Choisissez un fichier vidéo ou collez un lien.','Choose a video file or paste a link.'],vBig:['Cette vidéo dépasse 32 Mo. Raccourcissez-la, ou publiez-la sur YouTube et collez le lien.','This video is over 32 MB. Shorten it, or publish it on YouTube and paste the link.'],
 vType:['Ce fichier n\'est pas une vidéo.','This file is not a video.'],
 evPast:['Passé','Past'],evAt:['à ','at '],
 needQ:['Écrivez la question.','Please write the question.'],
 needQuote:['Écrivez le témoignage.','Please write the testimonial.'],
 dCopy:['Copier le numéro','Copy number'],dCopied:['Numéro copié','Number copied'],dSoon:['Numéro bientôt disponible.','Number coming soon.'],
 dName:['Nom affiché : ','Displayed name: '],
 dSteps:{om:[['Composez ','#150#',' sur votre téléphone Orange.'],['Choisissez le transfert d\'argent.'],['Entrez le numéro ci-dessus, puis le montant de votre don.'],['Vérifiez le nom affiché, puis validez avec votre code secret.']],
  mtn:[['Composez ','*126#',' sur votre téléphone MTN.'],['Choisissez le transfert d\'argent.'],['Entrez le numéro ci-dessus, puis le montant de votre don.'],['Vérifiez le nom affiché, puis validez avec votre code secret.']]},
 dStepsEn:{om:[['Dial ','#150#',' on your Orange phone.'],['Choose money transfer.'],['Enter the number above, then the amount of your donation.'],['Check the displayed name, then confirm with your PIN.']],
  mtn:[['Dial ','*126#',' on your MTN phone.'],['Choose money transfer.'],['Enter the number above, then the amount of your donation.'],['Check the displayed name, then confirm with your PIN.']]},
 dWaMsg:['Bonjour AFIPH, je viens de faire un don. Voici la confirmation :','Hello AFIPH, I have just made a donation. Here is the confirmation:'],
 dSaved:['Numéros enregistrés.','Numbers saved.'],
 more:['Lire la suite','Read more'],less:['Réduire','Show less'],needTitle:['Indiquez un titre.','Please enter a title.'],
 ptype:{financier:['Partenaire financier','Funding partner'],technique:['Partenaire technique','Technical partner'],institutionnel:['Partenaire institutionnel','Institutional partner']},
 visit:['Voir le site de ','Visit the website of '],
 add:['Ajouter','Add'],saveEdit:['Enregistrer les modifications','Save changes'],
 needName:['Indiquez le nom.','Please enter the name.'],saving:['Enregistrement…','Saving…'],savedOk:['Enregistré.','Saved.'],
 fill:['Merci de remplir ce champ : ','Please fill in this field: '],
 title:['AFIPH','AFIPH'],
 cat:{formation:['Formation','Training'],atelier:['Atelier','Workshop']},
 open:['Agrandir la photo','Enlarge photo'],
 none:['Aucune photo dans cette catégorie pour l\'instant.','No photos in this category yet.'],
 subj:['Message depuis le site','Message from the website'],
 mailOpen:['Votre messagerie s\'ouvre avec le message prêt : il ne reste qu\'à l\'envoyer. Si rien ne s\'ouvre, écrivez directement à ','Your email app opens with the message ready: just send it. If nothing opens, write directly to '],
 waOpen:['WhatsApp s\'ouvre avec votre message prêt : il ne reste qu\'à l\'envoyer.','WhatsApp opens with your message ready: just send it.'],
 noMail:['Le formulaire n\'est pas encore relié à une adresse. Merci de nous appeler en attendant.','The form is not yet linked to an address. Please call us in the meantime.']
};
let L='fr';
const redraws=[];
const t=v=>typeof v==='function'?v:v[L==='en'?1:0];
const FR=new Map();
document.querySelectorAll('[data-t]').forEach(e=>FR.set(e,e.innerHTML));
document.querySelectorAll('[data-tl]').forEach(e=>FR.set(e,e.getAttribute('aria-label')));

/* ---------- Contenus en listes ---------- */
const ico={
 ear:'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#e4ebff"/><path d="M24 40c0-10-6-12-6-20a14 14 0 0 1 28 0c0 8-8 10-8 18a6 6 0 0 1-10 4" fill="none" stroke="#1d2f7a" stroke-width="4" stroke-linecap="round"/><path d="M12 52 52 12" stroke="#f39a1e" stroke-width="5" stroke-linecap="round"/></svg>',
 eye:'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#e4ebff"/><path d="M10 32s8-12 22-12 22 12 22 12-8 12-22 12-22-12-22-12z" fill="#fff" stroke="#1d2f7a" stroke-width="3"/><circle cx="32" cy="32" r="7" fill="#1d2f7a"/><path d="M12 52 52 12" stroke="#f39a1e" stroke-width="5" stroke-linecap="round"/></svg>',
 dots:'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#e4ebff"/><rect x="18" y="12" width="28" height="40" rx="5" fill="#fff" stroke="#1d2f7a" stroke-width="3"/><g fill="#1d2f7a"><circle cx="27" cy="22" r="3"/><circle cx="37" cy="22" r="3"/><circle cx="27" cy="32" r="3"/><circle cx="37" cy="42" r="3"/><circle cx="27" cy="42" r="3"/></g></svg>',
 chair:'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#e4ebff"/><circle cx="30" cy="13" r="5" fill="#1d2f7a"/><path d="M28 21v16h14l5 11" fill="none" stroke="#1d2f7a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 30a12 12 0 1 0 18 12" fill="none" stroke="#1d2f7a" stroke-width="4" stroke-linecap="round"/></svg>',
 child:'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#e4ebff"/><path d="M12 44 32 34l20 10-20 10z" fill="#2c46b8"/><circle cx="32" cy="16" r="6" fill="#1d2f7a"/><path d="M24 34c0-6 4-10 8-10s8 4 8 10" fill="#f39a1e"/></svg>'
};
const publics=[
 ['ear',['Personnes sourdes et malentendantes','Deaf and hard of hearing people'],['Formation en langue des signes, avec interprètes et supports visuels.','Training in sign language, with interpreters and visual materials.']],
 ['dots',['Personnes aveugles','Blind people'],['Cours oraux, supports en braille et apprentissage des outils adaptés.','Spoken lessons, braille materials and training in assistive tools.']],
 ['eye',['Personnes malvoyantes','Visually impaired people'],['Gros caractères, contrastes forts, loupes et logiciels d\'agrandissement.','Large print, strong contrast, magnifiers and screen magnification software.']],
 ['chair',['Personnes à mobilité réduite','People with reduced mobility'],['Locaux de plain-pied, rampes, postes de travail réglables et sanitaires accessibles.','Step-free premises, ramps, adjustable workstations and accessible toilets.']],
 ['child',['Enfants handicapés ou vulnérables','Children with disabilities or in vulnerable situations'],['Accompagnement des familles et des écoles pour une scolarité inclusive.','Support for families and schools towards inclusive schooling.']]
];
const steps=[
 [['Accueil et écoute','Welcome and listening'],['Chaque personne est reçue pour parler de son handicap, de ses besoins et de ce qu\'elle aimerait apprendre.','Each person is welcomed to talk about their disability, their needs and what they would like to learn.']],
 [['Ateliers de formation : pour commencer','Training workshops: where we start'],['Dès la création de l\'association : des séances pour apprendre (braille, langue des signes, lecture et calcul, téléphone adapté…), adaptées à chaque handicap.','As soon as the association is established: learning sessions (braille, sign language, reading and numeracy, adapted phones…), adapted to each disability.']],
 [['École de formation : à créer','Training school: to be set up'],['Une école de formation adaptée, qui fonctionnera en même temps que les ateliers. Elle fera l\'objet d\'une demande d\'agrément auprès du MINEFOP, qui n\'est pas encore introduite.','An adapted training school, which will run alongside the workshops. It will require MINEFOP approval, which has not yet been applied for.']],
 [['Accompagnement vers l\'autonomie','Support towards independence'],['Un suivi de chaque participant après sa formation, et un appui pour trouver un emploi ou lancer une activité génératrice de revenus.','Follow-up for each participant after their training, and help to find a job or start an income-generating activity.']],
 [['Éducation inclusive','Inclusive education'],['Sensibilisation des familles et des enseignants, et soutien à la scolarisation des enfants handicapés ou vulnérables.','Awareness-raising for families and teachers, and support for the schooling of children with disabilities or in vulnerable situations.']]
];
const trades=[['Lire et écrire en braille','Reading and writing braille'],['Langue des signes, pour les personnes sourdes et leurs proches','Sign language, for deaf people and their families'],['Lecture, écriture et calcul','Reading, writing and numeracy'],['Utiliser un téléphone et un ordinateur adaptés','Using an adapted phone and computer'],['Se déplacer en autonomie avec une canne blanche','Getting around independently with a white cane'],['Gérer son argent et le mobile money','Managing money and mobile money'],['Connaître ses droits','Knowing your rights'],['Prendre confiance et prendre la parole','Building confidence and speaking up']];
const road=[
 ['now',['Création de l\'association','Setting up the association'],['Déclaration en préfecture selon la loi n° 90/053 : démarches en cours.','Registration at the prefecture under Law No. 90/053: in progress.']],
 ['',['Premiers ateliers de formation','First training workshops'],['Dès la création de l\'association : des ateliers adaptés à chaque handicap.','As soon as the association is established: workshops adapted to each disability.']],
 ['',['Recherche de partenaires et de financements','Looking for partners and funding'],['Réponse aux appels à projets, rencontres avec les bailleurs et les entreprises.','Answering calls for proposals, meeting donors and companies.']],
 ['',['Ensuite : l\'école de formation','Next: the training school'],['Demande d\'agrément MINEFOP, locaux accessibles et équipement adapté, en parallèle des ateliers.','MINEFOP approval application, accessible premises and adapted equipment, alongside the workshops.']]
];
const help=[
 [['Bailleurs de fonds','Donors and funders'],['Financez un programme, l\'équipement d\'un atelier ou les bourses des apprenants. Nous rendons compte de chaque franc reçu.','Fund a programme, a workshop\'s equipment or learners\' grants. We account for every franc received.']],
 [['Entreprises et artisans','Companies and craftspeople'],['Accueillez des apprentis, recrutez nos stagiaires ou donnez du matériel.','Host apprentices, hire our trainees or donate equipment.']],
 [['Bénévoles','Volunteers'],['Interprètes en langue des signes, formateurs, enseignants : partagez votre savoir-faire.','Sign language interpreters, trainers, teachers: share your skills.']],
 [['Dons','Donations'],['Chaque don, même modeste, aide à lancer les premières formations.','Every gift, however small, helps launch the first training courses.']]
];
const renderLists=()=>{
 $('publicsList').innerHTML=publics.map(([i,a,b])=>`<div class="card">${ico[i]}<h3>${esc(t(a))}</h3><p>${esc(t(b))}</p></div>`).join('');
 $('stepsList').innerHTML=steps.map(([a,b],k)=>`<li><span class="n" aria-hidden="true">${k+1}</span><div><h3>${esc(t(a))}</h3><p>${esc(t(b))}</p></div></li>`).join('');
 $('tradesList').innerHTML=trades.map(a=>`<li>${esc(t(a))}</li>`).join('');
 $('roadList').innerHTML=road.map(([c,a,b])=>`<li class="${c}"><b>${esc(t(a))}${c==='now'?(L==='en'?' (in progress)':' (en cours)'):''}</b><span>${esc(t(b))}</span></li>`).join('');
 $('helpList').innerHTML=help.map(([a,b])=>`<div class="card"><h3>${esc(t(a))}</h3><p>${esc(t(b))}</p></div>`).join('');
};

/* ---------- Langue ---------- */
const langBtns=[...document.querySelectorAll('[data-lang]')];
const setLang=l=>{
 L=l==='en'?'en':'fr';
 document.documentElement.lang=L;document.title=t(M.title);
 document.querySelectorAll('[data-t]').forEach(e=>{const v=L==='en'?EN[e.dataset.t]:FR.get(e);if(v!=null)e.innerHTML=v});
 document.querySelectorAll('[data-tl]').forEach(e=>{const v=L==='en'?EN[e.dataset.tl]:FR.get(e);if(v!=null)e.setAttribute('aria-label',v)});
 langBtns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===L)));
 renderLists();renderGal();redraws.forEach(f=>f());applyConfig();
 try{localStorage.setItem('lang',L)}catch(e){}
};
langBtns.forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));

/* ---------- Taille du texte ---------- */
const fsBtns=[...document.querySelectorAll('[data-fs]')];
const setFs=v=>{document.documentElement.style.setProperty('--fs',v);fsBtns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.fs===v)));try{localStorage.setItem('fs',v)}catch(e){}};
fsBtns.forEach(b=>b.addEventListener('click',()=>setFs(b.dataset.fs)));
try{const v=localStorage.getItem('fs');if(v&&fsBtns.some(b=>b.dataset.fs===v))setFs(v)}catch(e){}

/* ---------- Galerie : liste dans photos/galerie.js ---------- */
const photos=(Array.isArray(window.GALERIE)?window.GALERIE:[]).filter(p=>p&&p.fichier);
let filter='',cur=-1;
const src=p=>/^https:\/\//.test(p.fichier)?p.fichier:'photos/'+String(p.fichier).split('/').map(encodeURIComponent).join('/');
const cap=p=>(L==='en'?(p.en||p.fr):(p.fr||p.en))||'';
const shown=()=>photos.filter(p=>!filter||p.type===filter);
function renderGal(){
 const list=shown();
 $('grid').innerHTML=list.map((p,i)=>{
  const c=cap(p),k=M.cat[p.type]?t(M.cat[p.type]):'';
  return `<figure class="ph"><button type="button" class="open" data-i="${i}" aria-label="${esc(t(M.open)+(c?' : '+c:''))}"><img src="${esc(src(p))}" alt="${esc(c||k)}" loading="lazy"></button><figcaption><span class="cat">${esc(k)}</span>${c?`<span>${esc(c)}</span>`:''}</figcaption></figure>`;
 }).join('');
 $('empty').hidden=list.length>0;
 if(!list.length)$('emptyTxt').textContent=photos.length?t(M.none):(L==='en'?EN.g_e:FR.get($('emptyTxt')));
}
document.querySelectorAll('[data-f]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.f;document.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderGal()}));

const box=$('box');
const show=i=>{
 const list=shown();if(!list.length)return;
 cur=(i+list.length)%list.length;const p=list[cur],c=cap(p);
 $('boxImg').src=src(p);$('boxImg').alt=c;$('boxCap').textContent=c;
 if(!box.open){if(box.showModal)box.showModal();else box.setAttribute('open','')}
};
const closeBox=()=>box.close?box.close():box.removeAttribute('open');
$('grid').addEventListener('click',e=>{const o=e.target.closest('[data-i]');if(o)show(+o.dataset.i)});
$('boxPrev').addEventListener('click',()=>show(cur-1));
$('boxNext').addEventListener('click',()=>show(cur+1));
$('boxClose').addEventListener('click',closeBox);
box.addEventListener('click',e=>{if(e.target===box)closeBox()});
box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});

/* ---------- Coordonnées : config.js ---------- */
const C=window.SITE||{};
const has=v=>typeof v==='string'&&v.trim()!=='';
const digits=v=>String(v||'').replace(/[^\d]/g,'');
function applyConfig(){
 if(has(C.nom))document.querySelectorAll('.cfg-nom').forEach(e=>e.textContent=C.nom);
 if(has(C.adresse))$('cAdr').textContent=C.adresse;
 if(has(C.telephone))$('cTel').textContent=C.telephone;
 if(has(C.courriel))$('cMail').innerHTML=`<a href="mailto:${esc(C.courriel)}">${esc(C.courriel)}</a>`;
 if(has(C.recepisse))$('cRec').textContent=C.recepisse;
 if(digits(C.whatsapp)){$('cWa').hidden=false;$('cWa').href='https://wa.me/'+digits(C.whatsapp)}
 if(has(C.nom))document.title=C.nom;
}
$('draft').hidden=['nom','adresse','telephone','courriel'].every(k=>has(C[k]));

/* ---------- Formulaire : ouvre la messagerie du visiteur ---------- */
const form=$('form'),msg=$('msg');
form.addEventListener('submit',e=>{
 e.preventDefault();
 const bad=[...form.querySelectorAll('[required]')].find(f=>!f.value.trim());
 if(bad){msg.textContent=t(M.fill)+bad.closest('label').querySelector('span').textContent.trim()+'.';bad.focus();return}
 const sel=$('objet'),obj=sel.options[sel.selectedIndex].textContent.trim();
 const body=`${$('texte').value.trim()}\n\n— ${$('nom').value.trim()}\n${$('tel').value.trim()}\n(${obj})`;
 if(has(C.courriel)){
  location.href=`mailto:${encodeURIComponent(C.courriel.trim())}?subject=${encodeURIComponent(t(M.subj)+' : '+obj)}&body=${encodeURIComponent(body)}`;
  msg.textContent=t(M.mailOpen)+C.courriel.trim()+'.';
 }else if(digits(C.whatsapp)){
  window.open('https://wa.me/'+digits(C.whatsapp)+'?text='+encodeURIComponent(body),'_blank','noopener');
  msg.textContent=t(M.waOpen);
 }else msg.textContent=t(M.noMail);
});


/* ---------- Équipe et partenaires : affichage ---------- */
const initials=n=>String(n||'').trim().split(/\s+/).slice(0,2).map(w=>w.charAt(0)).join('').toUpperCase();
const memHTML=(p,i,img,ed)=>{
 const role=(L==='en'?(p.en||p.fr):(p.fr||p.en))||'';
 const av=img?`<img class="av" src="${esc(img)}" alt="">`:`<span class="av c${i%3}" aria-hidden="true">${esc(initials(p.nom))}</span>`;
 return `<div class="mem">${av}<b>${esc(p.nom)}</b>${role?`<span>${esc(role)}</span>`:''}${ed||''}</div>`;
};
const ptHTML=(p,img,ed)=>{
 const ty=M.ptype[p.type]?t(M.ptype[p.type]):'';
 const inner=`${img?`<img src="${esc(img)}" alt="">`:''}<span class="pn">${esc(p.nom)}</span>${ty?`<span class="ty">${esc(ty)}</span>`:''}`;
 const tile=/^https:\/\//i.test(p.url||'')?`<a class="pt" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc(t(M.visit)+p.nom)}">${inner}</a>`:`<div class="pt">${inner}</div>`;
 return ed?`<div>${tile}${ed}</div>`:tile;
};
const byOrder=a=>a.sort((x,y)=>((+x.ordre||99)-(+y.ordre||99))||((x.at||0)-(y.at||0)));

/* ---------- Équipe et partenaires : listes dans equipe/equipe.js et partenaires/partenaires.js ---------- */
const fileSrc=(dir,f)=>/^https:\/\//.test(f)?f:dir+'/'+String(f).split('/').map(encodeURIComponent).join('/');
const EQ=byOrder((Array.isArray(window.EQUIPE)?window.EQUIPE:[]).filter(p=>p&&p.nom));
const PA=(Array.isArray(window.PARTENAIRES)?window.PARTENAIRES:[]).filter(p=>p&&p.nom);
redraws.push(()=>{
 $('teamGrid').innerHTML=EQ.map((p,i)=>memHTML(p,i,p.photo?fileSrc('equipe',p.photo):'')).join('');$('teamEmpty').hidden=EQ.length>0;
 $('partGrid').innerHTML=PA.map(p=>ptHTML(p,p.logo?fileSrc('partenaires',p.logo):'')).join('');$('partEmpty').hidden=PA.length>0;
});

/* ---------- Actualités : affichage ---------- */
const fmtDate=d=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(d||'');if(!m)return '';try{return new Date(+m[1],+m[2]-1,+m[3]).toLocaleDateString(L==='en'?'en-GB':'fr-FR',{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}};
const newsHTML=(p,img,ed)=>{
 const ti=(L==='en'?(p.title||p.titre):(p.titre||p.title))||'',tx=(L==='en'?(p.text||p.texte):(p.texte||p.text))||'';
 const long=tx.length>280;
 return `<article class="art2">${img?`<img src="${esc(img)}" alt="" loading="lazy">`:''}<div class="in">${p.date?`<time datetime="${esc(p.date)}">${esc(fmtDate(p.date))}</time>`:''}<h3>${esc(ti)}</h3>${tx?`<p class="tx">${esc(tx)}</p>`:''}${long?`<button type="button" class="more" aria-expanded="false">${esc(t(M.more))}</button>`:''}${ed||''}</div></article>`;
};
const byDate=a=>a.sort((x,y)=>String(y.date||'').localeCompare(String(x.date||''))||((y.at||0)-(x.at||0)));
document.getElementById('newsGrid').addEventListener('click',e=>{const b=e.target.closest('.more');if(!b)return;const a=b.closest('.art2');const o=a.classList.toggle('open');b.textContent=t(o?M.less:M.more);b.setAttribute('aria-expanded',String(o))});

/* ---------- Actualités : liste dans actualites/actualites.js ---------- */
const NW=byDate((Array.isArray(window.ACTUALITES)?window.ACTUALITES:[]).filter(p=>p&&(p.titre||p.title)));
redraws.push(()=>{$('newsGrid').innerHTML=NW.map(p=>newsHTML(p,p.photo?fileSrc('actualites',p.photo):'')).join('');$('newsEmpty').hidden=NW.length>0});

/* ---------- Dons : Orange Money et MTN Mobile Money ---------- */
let DON={};
const waNum=v=>String(v||'').replace(/[^\d]/g,'');
function renderDons(){
 const card=(k,brand,num,nom)=>{
  if(!String(num||'').trim())return `<div class="pm ${k} off"><span class="brand">${brand}</span><div class="in"><p>${esc(t(M.dSoon))}</p></div></div>`;
  const steps=(L==='en'?M.dStepsEn:M.dSteps)[k].map(s=>s.length===3?`<li>${esc(s[0])}<a href="tel:${encodeURIComponent(s[1])}">${esc(s[1])}</a>${esc(s[2])}</li>`:`<li>${esc(s[0])}</li>`).join('');
  return `<div class="pm ${k}"><span class="brand">${brand}</span><div class="in"><b class="num">${esc(num)}</b>${nom?`<span class="who">${esc(t(M.dName)+nom)}</span>`:''}<button type="button" class="cp" data-num="${esc(num)}">${esc(t(M.dCopy))}</button><ol>${steps}</ol></div></div>`;
 };
 $('payGrid').innerHTML=card('om','Orange Money',DON.om,DON.omNom)+card('mtn','MTN Mobile Money',DON.mtn,DON.mtnNom);
 const w=waNum(DON.wa);$('dWa').hidden=!w;if(w)$('dWa').href='https://wa.me/'+w+'?text='+encodeURIComponent(t(M.dWaMsg));
}
redraws.push(renderDons);
$('payGrid').addEventListener('click',async e=>{
 const b=e.target.closest('.cp');if(!b)return;
 try{await navigator.clipboard.writeText(b.dataset.num.replace(/\s/g,''));b.textContent=t(M.dCopied);setTimeout(()=>{b.textContent=t(M.dCopy)},2500)}catch(_){b.textContent=b.dataset.num}
});

DON={om:C.dons_orange,omNom:C.dons_orange_nom,mtn:C.dons_mtn,mtnNom:C.dons_mtn_nom,wa:C.whatsapp};

/* ---------- Témoignages : affichage ---------- */
const temHTML=(p,i,img,ed)=>{
 const q=(L==='en'?(p.qen||p.qfr):(p.qfr||p.qen))||'',role=(L==='en'?(p.en||p.fr):(p.fr||p.en))||'';
 const av=img?`<img class="av" src="${esc(img)}" alt="">`:(p.nom?`<span class="av c${i%3}" aria-hidden="true">${esc(initials(p.nom))}</span>`:'');
 return `<figure class="tem"><blockquote>${esc(q)}</blockquote><figcaption>${av}<span>${p.nom?`<b>${esc(p.nom)}</b>`:''}${role?`<small>${esc(role)}</small>`:''}</span></figcaption>${ed||''}</figure>`;
};

/* ---------- Témoignages : liste dans temoignages/temoignages.js ---------- */
const TM=(Array.isArray(window.TEMOIGNAGES)?window.TEMOIGNAGES:[]).filter(p=>p&&(p.qfr||p.qen));
redraws.push(()=>{$('temGrid').innerHTML=TM.map((p,i)=>temHTML(p,i,p.photo?fileSrc('temoignages',p.photo):'')).join('');$('temEmpty').hidden=TM.length>0});

/* ---------- FAQ : affichage ---------- */
const faqHTML=(p,i,img,ed)=>{
 const q=(L==='en'?(p.qen||p.qfr):(p.qfr||p.qen))||'',r=(L==='en'?(p.ren||p.rfr):(p.rfr||p.ren))||'';
 return `<details class="fq"><summary>${esc(q)}</summary>${r?`<p class="ans">${esc(r)}</p>`:''}${ed||''}</details>`;
};

/* ---------- FAQ : liste dans faq/faq.js ---------- */
const FQ=byOrder((Array.isArray(window.FAQ)?window.FAQ:[]).filter(p=>p&&(p.qfr||p.qen)));
redraws.push(()=>{$('faqGrid').innerHTML=FQ.map((p,i)=>faqHTML(p,i)).join('');$('faqEmpty').hidden=FQ.length>0});

/* ---------- Événements à venir : affichage ---------- */
const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const evHTML=(p,i,img,ed)=>{
 const ti=(L==='en'?(p.title||p.titre):(p.titre||p.title))||'',tx=(L==='en'?(p.text||p.texte):(p.texte||p.text))||'';
 const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(p.date||'');let cal='';
 if(m){const d=new Date(+m[1],+m[2]-1,+m[3]),lc=L==='en'?'en-GB':'fr-FR';
  cal=`<div class="cal" aria-hidden="true"><b>${esc(d.toLocaleDateString(lc,{month:'short'}).replace('.',''))}</b><span>${+m[3]}</span><small>${esc(d.toLocaleDateString(lc,{weekday:'short'}).replace('.',''))} ${m[1]}</small></div>`}
 const past=(p.date||'')<todayStr();
 const meta=[p.date?`<li><time datetime="${esc(p.date+(p.heure?'T'+p.heure:''))}">${esc(fmtDate(p.date))}${p.heure?' '+esc(t(M.evAt)+(L==='en'?p.heure:p.heure.replace(/^0(\d)/,'$1').replace(':',' h ')))  :''}</time></li>`:'',p.lieu?`<li>${esc(p.lieu)}</li>`:''].join('');
 return `<article class="ev${past?' past':''}">${cal}<div>${past?`<span class="tag">${esc(t(M.evPast))}</span>`:''}<h3>${esc(ti)}</h3>${meta?`<ul>${meta}</ul>`:''}${tx?`<p class="tx">${esc(tx)}</p>`:''}${ed||''}</div></article>`;
};
const evSort=(a,all)=>{const td=todayStr();return (all?a:a.filter(p=>(p.date||'')>=td)).sort((x,y)=>String(x.date||'').localeCompare(String(y.date||''))||String(x.heure||'').localeCompare(String(y.heure||'')))};

/* ---------- Événements à venir : liste dans evenements/evenements.js ---------- */
const EVS=(Array.isArray(window.EVENEMENTS)?window.EVENEMENTS:[]).filter(p=>p&&(p.titre||p.title)&&p.date);
redraws.push(()=>{const l=evSort(EVS.slice(),false);$('evGrid').innerHTML=l.map((p,i)=>evHTML(p,i)).join('');$('evEmpty').hidden=l.length>0});

const CAN_EMBED=true;
/* ---------- Galerie vidéo : affichage ---------- */
const ytId=u=>{const m=/^https:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/i.exec(u||'');return m?m[1]:''};
const vHost=u=>{try{const h=new URL(u).hostname.replace(/^(www|m|web)\./,'');return /youtu/.test(h)?'YouTube':/facebook|fb\.watch/.test(h)?'Facebook':/tiktok/.test(h)?'TikTok':/instagram/.test(h)?'Instagram':''}catch(e){return ''}};
const vidHTML=(p,src,ed)=>{
 const ti=(L==='en'?(p.title||p.titre):(p.titre||p.title))||'',cap=(L==='en'?(p.en||p.fr):(p.fr||p.en))||'';
 let media='';
 if(src)media=`<video controls preload="none" playsinline src="${esc(src)}#t=0.1" aria-label="${esc(ti)}"></video>`;
 else if(/^https:\/\//i.test(p.lien||'')){
  const id=ytId(p.lien);
  if(id&&CAN_EMBED)media=`<button type="button" class="ply" data-yt="${esc(id)}" aria-label="${esc(t(M.vPlay)+ti)}"><img src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="" loading="lazy"><span class="pb"></span></button>`;
  else media=`<a class="ply" href="${esc(p.lien)}" target="_blank" rel="noopener"><span class="pb">${esc(t(M.vWatch)+(vHost(p.lien)||t(M.vSite)))}</span></a>`;
 }
 return `<figure class="vd">${media}<figcaption><b>${esc(ti)}</b>${cap?`<span>${esc(cap)}</span>`:''}${ed||''}</figcaption></figure>`;
};
document.getElementById('vidGrid').addEventListener('click',e=>{const b=e.target.closest('[data-yt]');if(!b)return;const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(b.dataset.yt)+'?autoplay=1&rel=0';f.title=b.getAttribute('aria-label')||'';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;b.replaceWith(f)});
const vidNote=n=>{$('vidNote').hidden=!n};

/* ---------- Galerie vidéo : liste dans videos/videos.js ---------- */
const VD=(Array.isArray(window.VIDEOS)?window.VIDEOS:[]).filter(p=>p&&(p.titre||p.title)&&(p.fichier||p.lien));
redraws.push(()=>{$('vidGrid').innerHTML=VD.map(p=>vidHTML(p,p.fichier?fileSrc('videos',p.fichier):'')).join('');$('vidEmpty').hidden=VD.length>0;vidNote(VD.length)});

/* ---------- Réseaux sociaux ---------- */
const NETS=[['facebook','Facebook','#1877f2'],['whatsapp','WhatsApp','#1f8f4e'],['youtube','YouTube','#e00000'],['tiktok','TikTok','#111111'],['instagram','Instagram','#c13584'],['linkedin','LinkedIn','#0a66c2'],['x','X','#111111']];
const NGLYPH={facebook:'f',whatsapp:'W',youtube:'\u25B6',tiktok:'T',instagram:'IG',linkedin:'in',x:'X'};
let SOC={};
const SITE_URL=(C.adresse_site||location.href.split('#')[0]);
function renderSoc(){
 const l=NETS.filter(([k])=>/^https:\/\//i.test(SOC[k]||''));
 $('socGrid').innerHTML=l.map(([k,n,c])=>`<a class="so" href="${esc(SOC[k])}" target="_blank" rel="noopener"><i style="background:${c}" aria-hidden="true">${NGLYPH[k]}</i><span><b>${n}</b><small>${esc(t(k==='whatsapp'?M.soJoin:k==='youtube'?M.soWatch:M.soFollow))}</small></span></a>`).join('');
 $('socEmpty').hidden=l.length>0;
 const f=$('footSoc');if(f)f.innerHTML=l.map(([k,n])=>`<a href="${esc(SOC[k])}" target="_blank" rel="noopener">${n}</a>`).join('');
 $('shWa').href='https://wa.me/?text='+encodeURIComponent(t(M.soMsg)+SITE_URL);
 $('shFb').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(SITE_URL);
}
redraws.push(renderSoc);
$('shCp').addEventListener('click',async()=>{const b=$('shCp');try{await navigator.clipboard.writeText(SITE_URL);b.textContent=t(M.soCopied);setTimeout(()=>{b.textContent=t(['Copier l\'adresse du site','Copy the website address'])},2500)}catch(_){b.textContent=SITE_URL}});

SOC=(C.reseaux&&typeof C.reseaux==='object')?C.reseaux:{};

/* ---------- Lettre d'information ---------- */
let NLCFG={};
const nlWa=()=>waNum(C.whatsapp),nlCh=()=>{const u=(C.reseaux||{}).whatsapp;return /^https:\/\//i.test(u||'')?u:''},nlMail=()=>(has(C.courriel)?C.courriel.trim():'');
function nlReqText(){const lg=$('nlLang').value==='en'?'en':'fr',n=$('nlNomS').value.trim();return t(M.nlReq)+t(M.nlIn)+t(M.nlLangs[lg])+'.'+(n?'\n'+t(M.nlName)+n:'')}
function renderNlSub(){
 const w=nlWa(),c=nlCh(),m=nlMail();let h='';
 if(w)h+=`<a class="wa3" id="nlWaBtn" href="#" target="_blank" rel="noopener">${esc(t(M.nlWa))}</a>`;
 if(c)h+=`<a class="ch" href="${esc(c)}" target="_blank" rel="noopener">${esc(t(M.nlCh))}</a>`;
 if(m)h+=`<a class="ml" id="nlMlBtn" href="#">${esc(t(M.nlMl))}</a>`;
 $('nlBtns').innerHTML=h;$('nlSubMsg').textContent=h?'':t(M.nlSoon);upNlLinks();
}
function upNlLinks(){const w=nlWa(),m=nlMail(),a=$('nlWaBtn'),b=$('nlMlBtn');if(a&&w)a.href='https://wa.me/'+w+'?text='+encodeURIComponent(nlReqText());if(b&&m)b.href='mailto:'+encodeURIComponent(m)+'?subject='+encodeURIComponent(t(M.nlSubj))+'&body='+encodeURIComponent(nlReqText())}
['nlNomS','nlLang'].forEach(id=>$(id).addEventListener('input',upNlLinks));
$('nlBtns').addEventListener('click',e=>{if(e.target.closest('#nlWaBtn'))$('nlSubMsg').textContent=t(M.nlOpened)});
redraws.push(renderNlSub);
const nlText=p=>{const ti=(L==='en'?(p.title||p.titre):(p.titre||p.title))||'',tx=(L==='en'?(p.text||p.texte):(p.texte||p.text))||'';return {ti,tx}};
const nlHTML=(p,i,img,ed)=>{const {ti,tx}=nlText(p);
 return `<details class="let" data-i="${i}"><summary><small>${p.numero?esc(t(M.nlNo)+p.numero)+' · ':''}${esc(fmtDate(p.date))}</small><b>${esc(ti)}</b></summary><div class="body">${esc(tx)}</div><div class="acts"><button type="button" data-cp="${i}">${esc(t(M.nlCopy))}</button><a href="https://wa.me/?text=${encodeURIComponent(('*'+ti+'*\n\n'+tx).slice(0,3500))}" target="_blank" rel="noopener">${esc(t(M.nlShare))}</a></div>${ed||''}</details>`};
const nlSort=a=>a.sort((x,y)=>String(y.date||'').localeCompare(String(x.date||''))||((+y.numero||0)-(+x.numero||0)));
let NLSHOWN=[];
$('nlList').addEventListener('click',async e=>{const b=e.target.closest('[data-cp]');if(!b)return;const p=NLSHOWN[+b.dataset.cp];if(!p)return;const {ti,tx}=nlText(p);try{await navigator.clipboard.writeText(ti+'\n\n'+tx);b.textContent=t(M.nlCopied);setTimeout(()=>{b.textContent=t(M.nlCopy)},2500)}catch(_){}});

/* ---------- Lettre d'information : lettres/lettres.js ---------- */
const NL=nlSort((Array.isArray(window.LETTRES)?window.LETTRES:[]).filter(p=>p&&(p.titre||p.title)));
redraws.push(()=>{NLSHOWN=NL;$('nlList').innerHTML=NL.map((p,i)=>nlHTML(p,i)).join('');$('nlEmpty').hidden=NL.length>0});

/* ---------- Adhésion ---------- */
let ADCFG={};
const adWa=()=>waNum(C.whatsapp),adMail=()=>(has(C.courriel)?C.courriel.trim():'');
function renderAdh(){
 const f=(L==='en'?(C.cotisation_en||C.cotisation):(C.cotisation||C.cotisation_en))||'';
 $('adFee').innerHTML=f?`<b>${esc(t(M.adFee))}</b>${esc(f)}`:esc(t(M.adFeeNo));
 const w=adWa(),m=adMail();let h='';
 if(w)h+=`<button type="submit" class="wa4" data-via="wa">${esc(t(M.adWa))}</button>`;
 if(m)h+=`<button type="submit" class="ml2" data-via="ml">${esc(t(M.adMl))}</button>`;
 $('adSend').innerHTML=h;if(!h)$('adOut').textContent=t(M.adSoon);else if($('adOut').textContent===t(['Les demandes d\'adhésion seront bientôt ouvertes en ligne. En attendant, parlez-en à un membre de l\'AFIPH.','Online membership requests will open soon. In the meantime, talk to an AFIPH member.']))$('adOut').textContent='';
}
redraws.push(renderAdh);
$('adForm').addEventListener('submit',e=>{
 e.preventDefault();
 const via=(e.submitter&&e.submitter.dataset.via)||(adWa()?'wa':'ml');
 const n=$('adNom').value.trim(),tel=$('adTel').value.trim();
 if(!n||!tel){$('adOut').textContent=t(M.adNeed);$(n?'adTel':'adNom').focus();return}
 const sel=$('adProfil'),pr=sel.options[sel.selectedIndex].textContent.trim(),v=$('adVille').value.trim(),mo=$('adMsg').value.trim();
 const body=[t(M.adHead),'',t(M.adLbl.n)+n,t(M.adLbl.t)+tel,v?t(M.adLbl.v)+v:'',t(M.adLbl.p)+pr,mo?t(M.adLbl.m)+mo:''].filter((x,i)=>x||i===1).join('\n');
 if(via==='wa'&&adWa()){window.open('https://wa.me/'+adWa()+'?text='+encodeURIComponent(body),'_blank','noopener');$('adOut').textContent=t(M.adOpened)}
 else if(adMail()){location.href='mailto:'+encodeURIComponent(adMail())+'?subject='+encodeURIComponent(t(M.adSubj)+' – '+n)+'&body='+encodeURIComponent(body);$('adOut').textContent=t(M.adMlOpened)}
});

/* ---------- Partenariats entreprises ---------- */
let BZCFG={};
const bzWa=()=>waNum(C.whatsapp),bzMail=()=>(has(C.courriel)?C.courriel.trim():'');
function renderBz(){
 const w=bzWa(),m=bzMail();let h='';
 if(w)h+=`<button type="submit" class="wa4" data-via="wa">${esc(t(M.adWa))}</button>`;
 if(m)h+=`<button type="submit" class="ml2" data-via="ml">${esc(t(M.adMl))}</button>`;
 $('bzSend').innerHTML=h;const o=$('bzOut');if(!h)o.textContent=t(M.bzSoon);else if(o.textContent===M.bzSoon[0]||o.textContent===M.bzSoon[1])o.textContent='';
}
redraws.push(renderBz);
$('bzForm').addEventListener('submit',e=>{
 e.preventDefault();
 const via=(e.submitter&&e.submitter.dataset.via)||(bzWa()?'wa':'ml');
 const g=id=>$(id).value.trim(),en=g('bzEnt'),n=g('bzNom'),tel=g('bzTel');
 if(!en||!n||!tel){$('bzOut').textContent=t(M.bzNeed);$(!en?'bzEnt':!n?'bzNom':'bzTel').focus();return}
 const ks=[...document.querySelectorAll('#bzForm .chk input:checked')].map(c=>c.nextElementSibling.textContent.trim()).join(', ');
 const L2=M.bzLbl,body=[t(M.bzHead),'',t(L2.e)+en,g('bzSect')?t(L2.s)+g('bzSect'):'',t(L2.n)+n,t(L2.t)+tel,g('bzVille')?t(L2.v)+g('bzVille'):'',ks?t(L2.k)+ks:'',g('bzMsg')?t(L2.m)+g('bzMsg'):''].filter((x,i)=>x||i===1).join('\n');
 if(via==='wa'&&bzWa()){window.open('https://wa.me/'+bzWa()+'?text='+encodeURIComponent(body),'_blank','noopener');$('bzOut').textContent=t(M.adOpened)}
 else if(bzMail()){location.href='mailto:'+encodeURIComponent(bzMail())+'?subject='+encodeURIComponent(t(M.bzSubj)+' – '+en)+'&body='+encodeURIComponent(body);$('bzOut').textContent=t(M.adMlOpened)}
});

/* ---------- Réalisations des apprenants ---------- */
let RZF='all',RZLIST=[];
const rzWa=()=>waNum(C.whatsapp);
const rzTrade=k=>trades[+k]?t(trades[+k]):t(M.rzOther);
function rzFillSel(){const s=document.getElementById('rzTr');if(!s)return;const v=s.value;s.innerHTML=trades.map((x,i)=>`<option value="${i}">${esc(t(x))}</option>`).join('')+`<option value="x">${esc(t(M.rzOther))}</option>`;if(v)s.value=v}
const rzHTML=(p,i,img,ed)=>{
 const ti=(L==='en'?(p.title||p.titre):(p.titre||p.title))||'',ds=(L==='en'?(p.en||p.fr):(p.fr||p.en))||'',w=rzWa();
 const ord=p.commande&&w?`<a class="ord" href="https://wa.me/${w}?text=${encodeURIComponent(t(M.rzOrderMsg)+ti)}" target="_blank" rel="noopener">${esc(t(M.rzOrder))}</a>`:'';
 return `<figure class="rz">${img?`<a class="ph" href="${esc(img)}" target="_blank" rel="noopener" aria-label="${esc(t(M.rzZoom)+ti)}"><img src="${esc(img)}" alt="${esc(ti)}" loading="lazy"></a>`:''}<figcaption><span class="tr">${esc(rzTrade(p.filiere))}</span><b>${esc(ti)}</b>${p.auteur?`<span class="by">${esc(t(M.rzBy)+p.auteur)}</span>`:''}${ds?`<p>${esc(ds)}</p>`:''}${ord}${ed||''}</figcaption></figure>`;
};
function rzFilters(all){
 const ks=[...new Set(all.map(p=>String(p.filiere)))].sort((a,b)=>(trades[+a]?+a:99)-(trades[+b]?+b:99));
 if(RZF!=='all'&&!ks.includes(RZF))RZF='all';
 $('rzFilt').innerHTML=ks.length>1?[['all',t(M.rzAll)],...ks.map(k=>[k,rzTrade(k)])].map(([k,n])=>`<button type="button" data-f="${esc(k)}" aria-pressed="${RZF===k}">${esc(n)}</button>`).join(''):'';
}
const rzSort=a=>{RZLIST=a;rzFilters(a);return a.filter(p=>RZF==='all'||String(p.filiere)===RZF).sort((x,y)=>(y.at||0)-(x.at||0))};
redraws.push(rzFillSel);

/* ---------- Réalisations : liste dans realisations/realisations.js ---------- */
const RZ=(Array.isArray(window.REALISATIONS)?window.REALISATIONS:[]).filter(p=>p&&(p.titre||p.title)&&p.photo).map((p,i)=>({...p,filiere:p.filiere??'x',at:-i}));
redraws.push(()=>{const l=rzSort(RZ.slice());$('rzGrid').innerHTML=l.map((p,i)=>rzHTML(p,i,fileSrc('realisations',p.photo))).join('');$('rzEmpty').hidden=RZ.length>0});
$('rzFilt').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;RZF=b.dataset.f;redraws.forEach(f=>f())});

/* ---------- Boutique ---------- */
let BTCFG={},BTALL=[],CART={},CARTVIS=false;
if('IntersectionObserver' in window)new IntersectionObserver(es=>{CARTVIS=es[0].isIntersecting;$('cartFab').hidden=CARTVIS||$('panier').hidden}).observe($('panier'));
try{CART=JSON.parse(localStorage.getItem('afiph_panier')||'{}')||{}}catch(e){CART={}}
const saveCart=()=>{try{localStorage.setItem('afiph_panier',JSON.stringify(CART))}catch(e){}};
const btWa=()=>waNum(C.whatsapp);
const fcfa=n=>{try{return new Intl.NumberFormat(L==='en'?'en-GB':'fr-FR').format(n)+' FCFA'}catch(e){return n+' FCFA'}};
const btName=p=>(L==='en'?(p.name||p.nom):(p.nom||p.name))||'';
function btFillSel(){const s=document.getElementById('btTr');if(!s)return;const v=s.value;s.innerHTML=trades.map((x,i)=>`<option value="${i}">${esc(t(x))}</option>`).join('')+`<option value="x">${esc(t(M.rzOther))}</option>`;if(v)s.value=v}
const btHTML=(p,i,img,ed)=>{
 const nm=btName(p),ds=(L==='en'?(p.en||p.fr):(p.fr||p.en))||'',st=M.btSt[p.statut]?p.statut:'ok',px=+p.prix>0;
 const inc=CART[p.id];
 return `<article class="pr"><div class="ph">${img?`<img src="${esc(img)}" alt="${esc(nm)}" loading="lazy">`:''}<span class="st s-${st}">${esc(t(M.btSt[st]))}</span></div><div class="in"><span class="tr">${esc(rzTrade(p.filiere))}</span><b>${esc(nm)}</b><span class="pz${px?'':' ask'}">${px?esc(fcfa(+p.prix)):esc(t(M.btAsk))}</span>${ds?`<p>${esc(ds)}</p>`:''}<button type="button" class="add${inc?' in-cart':''}" data-add="${esc(p.id)}"${st==='so'?' disabled':''}>${esc(st==='so'?t(M.btOut):inc?t(M.btIn):t(M.btAdd))}</button>${ed||''}</div></article>`;
};
function renderCart(){
 const ids=Object.keys(CART).filter(id=>CART[id]>0&&BTALL.some(p=>p.id===id));
 const n=ids.reduce((a,id)=>a+CART[id],0);
 $('panier').hidden=!ids.length;$('cartFab').hidden=!ids.length||CARTVIS;$('cartN').textContent=n;
 let tot=0,ask=false;
 $('cartList').innerHTML=ids.map(id=>{const p=BTALL.find(x=>x.id===id),q=CART[id],px=+p.prix>0;if(px)tot+=q*p.prix;else ask=true;
  return `<li><span>${esc(btName(p))}<small>${px?esc(fcfa(+p.prix)):esc(t(M.btAsk))}</small></span><span class="qty"><button type="button" data-q="${esc(id)}" data-d="-1" aria-label="${esc(t(M.btLess)+' – '+btName(p))}">−</button><span>${q}</span><button type="button" data-q="${esc(id)}" data-d="1" aria-label="${esc(t(M.btMore)+' – '+btName(p))}">+</button></span><b>${px?esc(fcfa(q*p.prix)):'—'}</b></li>`}).join('');
 $('cartTot').textContent=tot?fcfa(tot)+(ask?' + '+t(M.btAskP):''):t(M.btAskP);
 $('ctGo').disabled=!btWa();if(!btWa()&&ids.length)$('ctMsg').textContent=t(M.btSoon);
}
function btClick(e){
 const a=e.target.closest('[data-add]');if(a&&!a.disabled){const id=a.dataset.add;CART[id]=(CART[id]||0)+1;saveCart();redraws.forEach(f=>f());return}
 const q=e.target.closest('[data-q]');if(q){const id=q.dataset.q;CART[id]=Math.max(0,(CART[id]||0)+(+q.dataset.d));if(!CART[id])delete CART[id];saveCart();redraws.forEach(f=>f());const b=document.querySelector(`[data-q="${CSS.escape(id)}"][data-d="${q.dataset.d}"]`);if(b)b.focus();else $('ctNom').focus()}
}
$('btGrid').addEventListener('click',btClick);$('cartList').addEventListener('click',btClick);
$('ctGo').addEventListener('click',()=>{
 const ids=Object.keys(CART).filter(id=>CART[id]>0&&BTALL.some(p=>p.id===id));if(!ids.length){$('ctMsg').textContent=t(M.btEmptyC);return}
 const w=btWa();if(!w){$('ctMsg').textContent=t(M.btSoon);return}
 let tot=0,ask=false;
 const lines=ids.map(id=>{const p=BTALL.find(x=>x.id===id),q=CART[id],px=+p.prix>0;if(px)tot+=q*p.prix;else ask=true;return `• ${q} × ${btName(p)}${px?' – '+fcfa(q*p.prix):' ('+t(M.btAskP)+')'}`});
 const nm=$('ctNom').value.trim(),lc=$('ctLieu').value.trim();
 const body=[t(M.btOrder),...lines,'',t(M.btTotal)+(tot?fcfa(tot)+(ask?' + '+t(M.btAskP):''):t(M.btAskP)),nm?t(M.btName)+nm:'',lc?t(M.btPlace)+lc:''].filter(Boolean).join('\n');
 window.open('https://wa.me/'+w+'?text='+encodeURIComponent(body),'_blank','noopener');$('ctMsg').textContent=t(M.btOpened);
});
redraws.push(btFillSel,renderCart);

/* ---------- Boutique : liste dans boutique/boutique.js ---------- */
BTALL=(Array.isArray(window.BOUTIQUE)?window.BOUTIQUE:[]).filter(p=>p&&(p.nom||p.name)&&p.photo).map((p,i)=>({...p,id:p.id||('p'+i+'-'+String(p.nom||p.name).replace(/\W+/g,'').slice(0,20)),filiere:p.filiere??'x',statut:p.statut||'ok'}));
redraws.unshift(()=>{const o={ok:0,oc:1,so:2};const l=BTALL.slice().sort((x,y)=>(o[x.statut]||0)-(o[y.statut]||0));$('btGrid').innerHTML=l.map((p,i)=>btHTML(p,i,fileSrc('boutique',p.photo))).join('');$('btEmpty').hidden=BTALL.length>0});

/* ---------- Blog ---------- */
let BLF='all',BLALL=[];
const blCat=k=>M.blCats[+k]?t(M.blCats[+k]):t(M.blCats[0]);
const blF=(p,fr,en)=>(L==='en'?(p[en]||p[fr]):(p[fr]||p[en]))||'';
const blMin=p=>Math.max(1,Math.round((blF(p,'texte','text').split(/\s+/).length)/200));
const blMeta=p=>[p.auteur?t(M.blBy)+p.auteur:'',p.date?fmtDate(p.date):'',blMin(p)+t(M.blMin)].filter(Boolean).join(' · ');
function blFillSel(){const s=document.getElementById('blCat');if(!s)return;const v=s.value;s.innerHTML=M.blCats.map((x,i)=>`<option value="${i}">${esc(t(x))}</option>`).join('');if(v)s.value=v}
function blRich(tx){
 return tx.replace(/\r/g,'').split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean).map(b=>{
  if(/^##\s*/.test(b))return `<h3>${esc(b.replace(/^##\s*/,''))}</h3>`;
  const out=[];let txt=[],li=[];
  const fl=()=>{if(txt.length){out.push(`<p>${txt.map(esc).join('<br>')}</p>`);txt=[]}if(li.length){out.push('<ul>'+li.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>');li=[]}};
  b.split('\n').forEach(l=>{const m=l.match(/^\s*[-•]\s+(.*)$/);if(m){if(txt.length){const t0=li;li=[];fl();li=t0}li.push(m[1])}else{if(li.length)fl();txt.push(l)}});
  fl();return out.join('')}).join('');
}
const blImg={};
const blHTML=(p,i,img,ed)=>{const ti=blF(p,'titre','title'),ch=blF(p,'chapeau','standfirst');blImg[p.id]=img||'';
 return `<article class="bp">${img?`<img src="${esc(img)}" alt="" loading="lazy">`:''}<div class="in"><span class="cat">${esc(blCat(p.categorie))}</span><h3>${esc(ti)}</h3><span class="mt">${esc(blMeta(p))}</span>${ch?`<p>${esc(ch)}</p>`:''}<button type="button" class="rdb" data-rd="${esc(p.id)}">${esc(t(M.blRead))}</button>${ed||''}</div></article>`};
function blFilters(all){
 const ks=[...new Set(all.map(p=>String(M.blCats[+p.categorie]?+p.categorie:0)))].sort();
 if(BLF!=='all'&&!ks.includes(BLF))BLF='all';
 $('blFilt').innerHTML=ks.length>1?[['all',t(M.blAll)],...ks.map(k=>[k,blCat(k)])].map(([k,n])=>`<button type="button" data-f="${k}" aria-pressed="${BLF===k}">${esc(n)}</button>`).join(''):'';
}
const blSort=a=>{BLALL=a.slice();blFilters(a);return a.filter(p=>BLF==='all'||String(M.blCats[+p.categorie]?+p.categorie:0)===BLF).sort((x,y)=>String(y.date||'').localeCompare(String(x.date||''))||((y.at||0)-(x.at||0)))};
let blOpen='',blFrom=null;
function blShow(){
 const p=BLALL.find(x=>x.id===blOpen);if(!p){if($('blRead').open)$('blRead').close();return}
 const ti=blF(p,'titre','title'),ch=blF(p,'chapeau','standfirst'),img=blImg[p.id],site=(C.adresse_site||'').trim();
 const msg=ti+(site?' – '+site:'');
 $('blBody').innerHTML=`<article lang="${L}">${img?`<img src="${esc(img)}" alt="">`:''}<div class="bd"><span class="cat">${esc(blCat(p.categorie))}</span><h2 id="blTi">${esc(ti)}</h2><span class="mt">${esc(blMeta(p))}</span>${ch?`<p class="ch">${esc(ch)}</p>`:''}<div class="ct">${blRich(blF(p,'texte','text'))}</div><div class="sh"><a class="w" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${esc(t(M.blWa))}</a>${site?`<a class="f" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(site)}" target="_blank" rel="noopener">${esc(t(M.blFb))}</a>`:''}</div></div></article>`;
 $('blRead').setAttribute('aria-labelledby','blTi');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rd]');if(!b)return;blOpen=b.dataset.rd;blFrom=b;blShow();const d=$('blRead');if(!d.open){d.showModal();d.scrollTop=0;$('blClose').focus()}});
$('blClose').addEventListener('click',()=>$('blRead').close());
$('blRead').addEventListener('click',e=>{if(e.target===$('blRead'))$('blRead').close()});
$('blRead').addEventListener('close',()=>{blOpen='';const b=blFrom&&document.querySelector(`[data-rd="${CSS.escape(blFrom.dataset.rd)}"]`);if(b)b.focus()});
$('blFilt').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;BLF=b.dataset.f;redraws.forEach(f=>f())});
redraws.push(blFillSel,()=>{if(blOpen)blShow()});

/* ---------- Blog : articles dans blog/blog.js ---------- */
const BL=(Array.isArray(window.BLOG)?window.BLOG:[]).filter(p=>p&&(p.titre||p.title)&&(p.texte||p.text)).map((p,i)=>({...p,id:'a'+i,categorie:p.categorie??0}));
redraws.unshift(()=>{const l=blSort(BL.slice());$('blGrid').innerHTML=l.map((p,i)=>blHTML(p,i,p.photo?fileSrc('blog',p.photo):'')).join('');$('blEmpty').hidden=BL.length>0});

/* Langue de départ */
let start='fr';
try{start=localStorage.getItem('lang')||((navigator.language||'').startsWith('en')?'en':'fr')}catch(e){}
setLang(start);
})();
