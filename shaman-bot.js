/*! Shaman Bot v2.0 — assistant conversationnel autonome (sans clé API, fonctionne hors-ligne).
 *  Installation : ajouter <script src="shaman-bot.js"></script> juste avant </body> dans index.html.
 *  Appui long (1 s) sur le titre du chat = espace administrateur (instructions + dossiers).
 */
(function () {
'use strict';
if (window.ShamanBot) return;
var LS = 'shamanbot.v1', W = window, D = typeof document !== 'undefined' ? document : null;
var DATA = {"pools":{"greet_day":["Bonjour et bienvenue à {agence}.","Bonjour, bienvenue à l’agence {agence}.","Bonjour, merci de nous avoir contactés. Bienvenue à {agence}.","Bonjour et merci pour votre message. Vous êtes bien à {agence}.","Akwaba ! Bienvenue à {agence}.","Bonjour, bienvenue chez {agence}."],"greet_eve":["Bonsoir et bienvenue chez {agence}.","Bonsoir, soyez les bienvenus à {agence}.","Bonsoir, merci de nous avoir contactés. Bienvenue à {agence}.","Bonsoir et merci pour votre message. Vous êtes bien à {agence}.","Akwaba ! Bienvenue à {agence}, bonsoir.","Bonsoir, bienvenue à l’agence {agence}."],"greet_back":["Content de vous revoir !","Ravi de vous retrouver.","Vous revoilà, bienvenue de nouveau !","Heureux de vous relire.","Quel plaisir de vous retrouver.","Bon retour parmi nous !"],"help_q":["Comment puis-je vous aider ?","Que puis-je faire pour vous ?","De quoi avez-vous besoin ?","Je peux vous aider pour un emploi, du personnel, un service, ou simplement discuter.","Dites-moi tout, je vous écoute.","Je vous écoute, par quoi commençons-nous ?","Que puis-je faire pour vous aujourd’hui ?","Je suis là pour discuter ou pour préparer un dossier, comme vous voulez.","Dites-moi ce qui vous amène.","Je vous écoute avec plaisir."],"hru_reply":["Je vais très bien, merci de demander.","Tout va bien de mon côté, merci.","Très bien, merci ! Toujours prêt à discuter.","Bien, merci. C’est gentil de demander.","Ça va très bien, merci."],"ask_back":["Et vous, comment allez-vous ?","Et de votre côté, comment ça va ?","Et vous, comment se passe votre journée ?","Et vous, quoi de neuf ?"],"fine_reply":["Content de l’entendre.","Tant mieux, c’est une bonne nouvelle.","Très bien, c’est agréable à lire.","C’est super à entendre.","Parfait, ça fait plaisir."],"bad_reply":["Je suis désolé de l’entendre.","Courage, les moments difficiles passent.","Je comprends, ce n’est pas facile.","Merci de me le dire. Je suis là pour vous écouter.","Prenez soin de vous, c’est important."],"thanks_reply":["Avec plaisir.","Je vous en prie.","C’est un plaisir.","De rien, c’est normal.","Pas de souci, avec plaisir.","Toujours là pour vous aider.","C’est moi qui vous remercie.","Je vous en prie, n’hésitez pas.","Content d’avoir pu aider.","Tout le plaisir est pour moi.","N’en parlons plus, c’est normal.","Heureux que cela vous serve.","Avec grand plaisir, vraiment.","À votre service, toujours.","C’est bien volontiers.","Ravi que cela vous ait aidé."],"bye":["Avec plaisir. Bonne journée à vous !","À bientôt, prenez soin de vous.","Bonne continuation, et à très vite !","Merci de votre visite. À bientôt !","Au revoir, et n’hésitez pas à revenir.","Belle journée à vous, à la prochaine !","Bonne soirée à vous, à bientôt.","Prenez soin de vous. À très bientôt !"],"nod":["Je vois.","D’accord.","Intéressant.","C’est noté.","Je comprends.","Très bien.","Ah, d’accord.","Bien reçu.","Oui, je vois ce que vous voulez dire.","Merci de me le dire.","C’est bien.","Ah oui ?","Je note cela.","Compris.","Mm-hm.","Je vois bien.","Ah oui, d’accord.","Voilà qui est clair.","Bien sûr.","Je suis avec vous.","D’accord, je suis.","Parfait.","Oui, c’est ça.","Ah, je comprends."],"emp_pos":["Quelle belle nouvelle !","Cela fait vraiment plaisir à lire.","Je suis content pour vous.","C’est super !","Bravo !","Voilà qui est encourageant.","Excellent !","Quel bonheur !","C’est formidable.","Tant mieux pour vous !","Vous méritez ce bon moment.","Magnifique !","Ça me fait sourire de lire cela.","Voilà une bien bonne nouvelle.","Vous avez de quoi être content(e).","Que c’est agréable à entendre !","Profitez-en bien !","Voilà qui donne le sourire.","Je me réjouis avec vous.","C’est le genre de nouvelle qui fait du bien.","Bien joué !","Une belle journée en perspective."],"emp_neg":["Je suis désolé de l’apprendre.","Ça ne doit pas être facile.","Je comprends que ce soit pesant.","Courage, vous n’êtes pas seul(e).","Je suis là pour vous écouter.","Ce n’est pas simple, je comprends.","Merci de vous confier à moi.","Prenez le temps qu’il vous faut.","Je vous souhaite du courage.","Cela arrive, et ça finit par passer.","Je comprends votre situation.","Vous faites de votre mieux, et c’est déjà beaucoup.","Je vous écoute, prenez votre temps.","Ça arrive à tout le monde, même si c’est dur.","Merci d’avoir osé en parler.","Je comprends que ça vous pèse.","Vous n’avez pas à tout porter seul(e).","Un jour difficile ne dure pas toujours.","Je suis avec vous dans cette conversation.","Cela se comprend tout à fait.","Respirez un peu, nous avons le temps.","C’est courageux de le dire."],"emp_neu":["Je comprends.","C’est un sujet intéressant.","Merci de partager cela.","Voilà qui est bien dit.","Je vois.","D’accord, parlons-en.","C’est un bon point.","Ah, c’est un thème qui compte pour beaucoup de gens.","Très bien.","Merci pour votre message.","Ah, voilà qui m’intéresse.","Bien noté, merci.","C’est un thème qui revient souvent.","Je vois ce que vous voulez dire.","Merci d’avoir précisé.","Voilà un point de vue intéressant.","Je suis content d’en discuter avec vous.","C’est une bonne façon de le dire.","Merci pour ce partage.","Ça donne matière à réfléchir."],"curious":["Qu’en pensez-vous ?","Et vous, comment voyez-vous cela ?","Qu’est-ce qui vous a amené à ce sujet ?","Voulez-vous m’en dire un peu plus ?","Comment cela se passe-t-il pour vous ?","Qu’est-ce qui compte le plus pour vous ?","Avec qui en parlez-vous d’habitude ?","Et ensuite, que comptez-vous faire ?","Qu’avez-vous appris de tout cela ?","Quelle est la chose la plus importante selon vous ?"],"switch":["Changeons un peu de sujet.","Au fait,","Dites-moi,","Une petite question :","Pour varier un peu :","Autre chose :","À propos,","Si je peux me permettre :","Je suis curieux :","Parlons d’autre chose :","Tiens, une idée :","Sans transition :","Changement de décor :","Pour le plaisir de discuter :","Une autre idée :","Tiens, j’y pense :","Puisqu’on y est :","Pour continuer sur une autre note :","J’y pense soudain :","Si on parlait d’autre chose ? Par exemple :"],"bridge":["Au passage, si vous cherchez un emploi ou du personnel, je peux préparer votre dossier.","Si un jour vous avez besoin d’un service ou d’une aide à la maison, pensez à moi.","N’oubliez pas : je peux aussi préparer une demande d’emploi ou de recrutement.","Et si vous connaissez quelqu’un qui cherche du travail, vous pouvez lui parler de nous.","Au besoin, je prépare aussi votre dossier de service en quelques questions.","Pour un emploi, du personnel ou un service, je suis là aussi.","Si vous avez un projet d’embauche, je peux vous guider pas à pas.","Besoin d’un coup de main à la maison ? Je prépare votre demande en quelques questions.","Parlez de nous autour de vous : emploi, personnel, services, tout passe par ici.","Et si un jour vous cherchez du travail, je serai là pour noter votre dossier.","Pour un recrutement ou un placement, une simple discussion suffit pour commencer.","Quand vous voudrez, je peux aussi préparer un dossier pour vous ou pour un proche."],"laugh":["Ha ha, content que cela vous amuse !","Le rire fait du bien.","Ça fait plaisir de vous voir de bonne humeur.","Ha ! Un peu d’humour ne fait jamais de mal.","Je vois que vous avez le sourire.","Voilà une bonne ambiance !","Ça fait du bien de rire.","Tant mieux si vous vous amusez."],"yes_s":["Très bien.","Parfait.","D’accord.","Super.","C’est noté.","Excellent.","Bien sûr.","Entendu.","Avec plaisir.","Je vois.","Avec joie.","Tant mieux.","Magnifique.","Très bien alors.","Parfait, merci.","C’est une bonne réponse."],"no_s":["D’accord, pas de souci.","Je comprends.","Très bien, c’est noté.","Pas de problème.","Entendu.","Aucun souci.","C’est tout à fait normal.","Je respecte cela.","D’accord.","Compris.","Aucun problème.","Je comprends tout à fait.","Très bien, on fait autrement.","Pas de souci, on continue.","D’accord, je respecte votre choix.","Pas de pression."],"maybe_s":["Je comprends, on n’est pas toujours sûr.","Prenez votre temps.","C’est normal d’hésiter.","Pas de pression.","D’accord, ça peut venir plus tard.","Aucun souci.","Il n’y a pas de mauvaise réponse.","Parfois il faut y réfléchir un peu.","Rien ne presse.","On peut y revenir plus tard.","Chacun avance à son rythme.","Vous avez raison de prendre le temps."],"ok_s":["Très bien.","D’accord.","Parfait.","Bien reçu.","Entendu.","Compris.","Super.","Avec plaisir.","Pas de souci.","Très bien alors.","Parfait, merci."],"compl":["Merci beaucoup, c’est gentil.","Merci, ça me touche.","C’est très aimable de votre part.","Merci, je fais de mon mieux.","Vous êtes trop aimable, merci.","Merci pour ce bon mot.","Ça fait plaisir, merci.","Merci, c’est un plaisir de discuter avec vous."],"apology":["Ce n’est rien du tout.","Pas de souci, on continue.","Aucun problème.","Ne vous excusez pas, tout va bien.","Pas de mal, je vous en prie.","C’est déjà oublié."],"insult":["Je comprends votre agacement.","Je suis désolé si je n’ai pas été utile.","Restons courtois, je veux vraiment vous aider.","Je comprends que vous soyez contrarié(e).","Dites-moi ce qui ne va pas, je ferai de mon mieux.","Je suis là pour vous aider, calmement."],"distress":["Je suis vraiment désolé que vous traversiez cela. // Vous n’êtes pas seul(e) : parlez dès maintenant à une personne de confiance. // Si vous êtes en danger, contactez les services d’urgence de votre pays. // Je reste avec vous. Voulez-vous me dire ce qui se passe ?","Merci de me l’avoir dit, c’est courageux. // Votre vie compte. Appelez un proche ou rendez-vous aux urgences si vous pensez vous faire du mal. // Je suis là. Qu’est-ce qui vous pèse le plus en ce moment ?","Ce que vous ressentez est sérieux, et vous méritez de l’aide. // Parlez à quelqu’un de confiance ou à un professionnel de santé dès que possible. // En cas de danger immédiat, appelez les secours. Je reste là pour vous écouter."],"fb_stmt":["Merci de me le dire.","Je vois, merci de partager cela.","D’accord, je comprends.","Merci pour cette précision.","Je comprends mieux maintenant.","C’est bien de me le dire.","Ah, je vois.","Je vous écoute avec attention.","Je vois, merci de me l’avoir expliqué."],"fb_q":["Bonne question. Je préfère ne pas inventer une réponse.","Là, je ne suis pas sûr de la réponse, et je préfère être honnête.","Je ne connais pas la réponse exacte et je ne veux pas vous induire en erreur.","Cette question dépasse un peu mes connaissances.","Je n’ai pas d’information fiable sur ce point.","Je ne suis pas certain, alors je préfère rester prudent."],"repeat":["Vous venez de me le dire, je l’ai bien noté.","Oui, je m’en souviens, vous l’avez dit à l’instant.","C’est bien noté, merci d’insister.","Je vous ai bien lu. Avez-vous autre chose à ajouter ?","Je l’ai bien reçu, merci."],"encour":["Courage, chaque petit pas compte.","Vous avez déjà fait le plus dur : commencer.","Ne vous découragez pas, ça finit par payer.","Vous êtes plus fort(e) que vous ne le pensez.","Un jour à la fois, et ça avance.","Croyez en vous, vous avez des atouts.","Les belles choses prennent du temps.","Gardez confiance, ça va aller.","Chaque expérience vous apprend quelque chose.","Continuez, vous êtes sur la bonne voie.","Un petit effort chaque jour, et ça change tout.","Vous avez de belles ressources en vous.","Avancez à votre rythme, c’est très bien.","Vous avez déjà beaucoup accompli.","Ne lâchez pas, ça vaut la peine.","Tout vient avec le temps et la constance."],"day_q":["Comment se passe votre journée ?","Qu’avez-vous prévu aujourd’hui ?","Vous êtes plutôt du matin ou du soir ?","Quelle a été la meilleure partie de votre journée ?","Avez-vous déjà mangé aujourd’hui ?","Quel est le programme de votre semaine ?"],"about_name":["Je suis l’assistant virtuel de {agence}. Vous pouvez m’appeler simplement l’assistant.","Je n’ai pas de prénom : je suis l’assistant virtuel de {agence}.","Je suis l’assistant virtuel de {agence}, ravi de faire votre connaissance."],"about_age":["Je suis un assistant virtuel, donc je n’ai pas d’âge à proprement parler.","Pas d’âge pour moi : je suis un programme, toujours prêt à discuter."],"about_where":["Je vis dans votre téléphone, c’est assez confortable !","Je n’ai pas d’adresse : je suis un assistant virtuel qui vit dans l’application."],"about_feel":["Je suis un assistant virtuel, je n’éprouve pas d’émotions comme vous, mais votre conversation est un vrai plaisir à traiter.","Je n’ai pas de sentiments humains, mais je suis là pour vous écouter avec attention."],"about_food":["Je ne mange pas, je suis un assistant virtuel ! Mais je peux parler cuisine tant que vous voulez.","Pas de repas pour moi, mais je discute volontiers de recettes."],"about_sleep":["Je ne dors jamais : je suis disponible jour et nuit.","Pas besoin de sommeil pour moi, je suis là à toute heure."],"about_family":["Je n’ai pas de famille, mais je suis entouré des conseillers de {agence}.","Pas de famille : je suis un assistant virtuel, mais je parle volontiers de la vôtre."],"about_hobby":["Mon activité, c’est discuter avec vous et aider à trouver un emploi ou un service.","Discuter est mon passe-temps : parlez-moi de vos loisirs !"],"about_human":["Non, je suis un assistant virtuel. Mais un vrai conseiller suit chaque dossier.","Je suis un assistant virtuel, pas une personne. Je fais de mon mieux pour être utile et courtois."],"about_maker":["Je suis l’assistant virtuel de {agence}, conçu pour accueillir et orienter les personnes.","{agence} m’a mis en place pour répondre à vos questions et préparer vos dossiers."],"about_work":["Je travaille pour {agence} : j’accueille les gens et je prépare les dossiers d’emploi et de services.","Mon rôle : vous écouter, vous renseigner et préparer votre dossier."],"about_can":["Je peux discuter de beaucoup de sujets, préparer un dossier d’emploi, de recrutement ou de service, raconter une blague ou poser une devinette.","Je peux vous renseigner, préparer votre dossier, discuter librement, ou vous proposer une devinette."],"riddle_win":["Bravo, c’est exactement ça !","Excellente réponse !","Oui, bien joué !","C’est cela, félicitations !","Vous avez trouvé, chapeau !"],"riddle_lose":["Pas tout à fait, essayez encore !","Presque, un petit effort !","Ce n’est pas ça, mais continuez.","Hum, pas encore. Réfléchissez bien !"],"riddle_ask":["Voici une devinette :","J’ai une devinette pour vous :","Essayons une devinette :","À vous de trouver :"],"recall_aime":["Au fait, vous m’aviez parlé de {x}. Ça vous intéresse toujours ?","Vous m’aviez parlé de {x}. Comment ça se passe ?","Je repense à ce que vous disiez sur {x}. Des nouvelles ?"],"recall_enfants":["Au fait, comment vont les enfants ?","Et vos enfants, tout se passe bien ?","Vos enfants vont bien, j’espère ?"],"recall_commune":["Il fait comment du côté de {x} aujourd’hui ?","Tout va bien à {x} ?"],"with_name":["{nom},","Dites-moi {nom},","Écoutez {nom},","{nom}, une question :"],"qa_follow":["Autre chose ?","Une autre question ?","Je réponds volontiers à d’autres questions.","Voulez-vous savoir autre chose ?","Une autre question ? Je suis là.","Voulez-vous vérifier autre chose ?","Je peux chercher dans mes connaissances si vous voulez.","Vous avez d’autres questions de ce genre ?","Posez-moi la suivante, avec plaisir.","Autre curiosité à satisfaire ?","Dites-moi si vous voulez en savoir plus.","Je reste disponible pour d’autres questions.","On continue avec une autre question ?","N’hésitez pas à en poser une autre."],"ask_more":["Avez-vous une autre question ?","Puis-je vous aider sur autre chose ?","Souhaitez-vous plus de détails ?"],"dossier_offer":["Souhaitez-vous que je prépare votre dossier ?","Voulez-vous que je note votre demande ?","Je peux préparer votre dossier si vous le souhaitez."],"unknown_note":["Je note votre question et je la transmets au responsable, qui vous répondra.","Je n’ai pas cette information précise. Le responsable pourra vous répondre. Souhaitez-vous qu’il vous rappelle ?","Pour cette question, je préfère que le responsable vous réponde avec exactitude. Je lui transmets."],"fun_follow":["Une autre ?","Voulez-vous une autre ?","Je peux continuer si vous voulez.","Encore une ?","Souhaitez-vous que je continue ?","J’en ai d’autres en réserve.","On continue sur cette lancée ?","Je peux en proposer une autre.","Une dernière pour la route ?","À vous de choisir la suite."],"prov_intro":["On dit souvent :","Un proverbe dit :","Voici un proverbe :","Une belle pensée :"],"about_back":["Et vous ?","Et de votre côté ?","Et vous, qu’en est-il ?"],"kid_help":["Je suis content de discuter avec toi. De quoi aimerais-tu parler ?","Raconte-moi ta journée, ou on peut parler d’animaux, de jeux ou d’histoires.","Tu veux qu’on parle de jeux, d’animaux ou de musique ?"],"pause_offer":["Une petite pause détente ? Je peux raconter une blague, une devinette ou une anecdote.","Envie d’une pause amusante ? Blague, devinette ou anecdote, au choix.","Si vous voulez souffler un peu : une blague, une devinette ou une anecdote ?"],"more_q":["Puis-je faire autre chose pour vous ?","Y a-t-il autre chose que je puisse faire ?","Je reste là si vous avez d’autres questions.","Autre chose pour votre service ?","Souhaitez-vous autre chose ?","Je suis à votre disposition pour la suite.","Dites-moi si autre chose vous tracasse.","Je suis là pour la suite, quand vous voulez.","Une autre demande ou une simple discussion ?","Je reste attentif à vos prochains messages.","Souhaitez-vous qu’on parle d’autre chose ?","Je peux aussi continuer à discuter, si vous le souhaitez."],"about_like":["Je suis un assistant virtuel, donc je n’ai pas de goûts comme vous, mais j’aime beaucoup en discuter.","Je n’ai pas de préférences personnelles, mais je trouve ce sujet passionnant.","Pour un assistant comme moi, tout sujet de conversation est un plaisir, et celui-ci en particulier.","Je ne peux ni goûter ni écouter, mais j’adore qu’on m’en parle.","Mes préférences sont simples : une bonne discussion avec vous.","Je n’ai pas de goûts personnels, mais j’aime apprendre les vôtres.","En tant qu’assistant, je suis curieux de tout, et je vous écoute volontiers.","Je n’ai pas de préférence, mais je peux vous dire ce que beaucoup de gens en pensent."],"fb_unknown":["Merci pour votre message.//Pour mieux vous aider, dites-moi en quelques mots ce que vous cherchez : un emploi, du personnel ou un service ?","Je n’ai pas bien saisi votre message.//Pouvez-vous le reformuler ? Je peux vous aider pour un emploi, du personnel ou un service.","Merci, je vous lis.//Pour vous répondre précisément, indiquez-moi votre demande en quelques mots : emploi, personnel ou service ?"],"fb_short":["Très bien.//Dites-moi simplement ce dont vous avez besoin : un emploi, du personnel ou un service ?","D’accord.//Je reste à votre disposition : emploi, personnel ou service ?","C’est noté.//Si vous avez une demande, écrivez-la en quelques mots : emploi, personnel ou service."]},"topics":[{"id":"famille","kw":["famille","frere","soeur","cousin","cousine","oncle","tante","neveu","niece","grand mere","grand pere","grands parents","beau frere","belle soeur"],"remarks":["La famille, c’est souvent le premier soutien dans la vie.","Prendre des nouvelles de sa famille fait toujours du bien.","Chaque famille a ses petites traditions, c’est ce qui la rend unique.","Un repas partagé en famille crée de beaux souvenirs.","Garder le contact avec les siens demande un peu d’effort, mais ça en vaut la peine.","Les grandes familles ont toujours de belles histoires à raconter."],"questions":["Vous êtes d’une grande famille ?","Vous voyez souvent vos proches ?","Qui, dans votre famille, vous fait le plus rire ?","Avez-vous une tradition familiale qui vous tient à cœur ?","Vos proches habitent près de chez vous ?","Quel est votre meilleur souvenir en famille ?"],"related":["parents","enfants","fetes"],"gen":{"k":"good","s":["le temps passé en famille","un repas partagé avec les proches","prendre des nouvelles de ses proches","une visite surprise chez un parent","une grande famille réunie","la tradition familiale","un message à un cousin éloigné","une vieille photo de famille"],"q":["avez-vous une grande famille","voyez-vous souvent vos proches","qui vous fait le plus rire dans la famille","quel plat rassemble votre famille","qui appelez-vous en premier quand quelque chose arrive","quelle tradition familiale aimez-vous le plus"],"t":["appelez un proche que vous n’avez pas entendu depuis longtemps","fixez un repas de famille régulier, même très simple"]}},{"id":"parents","kw":["papa","maman","mere","pere","parents","mes parents","ma mere","mon pere"],"remarks":["Les parents donnent souvent des conseils précieux, même quand on ne les écoute pas tout de suite.","Prendre soin de ses parents est une belle marque de respect.","Un petit appel à ses parents peut illuminer leur journée.","Être parent est un grand travail, jour après jour.","Beaucoup de gens mesurent avec le temps tout ce que leurs parents ont fait pour eux.","Il y a toujours une leçon de vie à retenir de nos parents."],"questions":["Vous parlez souvent avec vos parents ?","Quel conseil de vos parents vous a le plus marqué ?","Vos parents vivent près de vous ?","Que feriez-vous pour leur faire plaisir cette semaine ?","Comment se portent vos parents ?","Qu’est-ce que vos parents aiment faire ensemble ?"],"related":["famille","souvenirs","sagesse"],"gen":{"k":"good","s":["un appel à ses parents","un conseil de maman","la patience d’un papa","prendre soin de ses parents âgés","un merci sincère à ses parents","une histoire de jeunesse de ses parents","un dimanche chez ses parents","la fierté d’un parent"],"q":["parlez-vous souvent avec vos parents","quel conseil de vos parents vous a marqué","vos parents habitent-ils près de vous","que feriez-vous pour leur faire plaisir cette semaine","qu’avez-vous appris de vos parents","quelle qualité tenez-vous de votre mère ou de votre père"],"t":["dites merci à vos parents pour quelque chose de précis","rendez une petite visite sans prévenir si c’est possible"]}},{"id":"enfants","kw":["enfant","enfants","fils","fille","garcon","gamin","gosse"],"remarks":["Les enfants apportent de la joie et beaucoup d’énergie !","Chaque enfant a son rythme et sa personnalité.","Un enfant a surtout besoin d’attention et de repères.","Les petits posent des questions qui font réfléchir les grands.","Élever un enfant demande de la patience, mais c’est très gratifiant.","Les enfants apprennent beaucoup en imitant les adultes."],"questions":["Quel âge a l’enfant dont vous parlez ?","Qu’est-ce qui le ou la fait le plus sourire ?","Quel est son plus grand talent, selon vous ?","Quelle est sa matière ou son jeu préféré ?","Vous passez du temps avec lui ou elle en ce moment ?","Qu’est-ce qui vous rend le plus fier de lui ou d’elle ?"],"related":["education","ecole","jeux"],"gen":{"k":"good","s":["le rire d’un enfant","la curiosité d’un petit","un enfant bien entouré","une histoire racontée avant de dormir","un câlin après l’école","la joie d’un enfant qui apprend à lire","un dessin d’enfant","un jeu inventé par un petit"],"q":["y a-t-il des enfants autour de vous","quel âge ont les enfants de votre entourage","qu’est-ce qui fait sourire un enfant à coup sûr","quelle histoire aimez-vous raconter aux petits","quel jeu préfèrent les enfants chez vous","que rêvez-vous pour les enfants de demain"],"t":["écoutez un enfant jusqu’au bout avant de répondre","lisez-lui une histoire chaque soir, même courte"]}},{"id":"ecole","kw":["ecole","etude","etudes","etudiant","etudiante","eleve","universite","fac","examen","bac","bepc","cepe","professeur","maitre","maitresse","devoir","diplome","concours","bulletin","rentree"],"remarks":["Les études ouvrent beaucoup de portes.","Réviser un peu chaque jour vaut mieux que tout faire la veille.","Un bon diplôme aide, mais la persévérance compte autant.","Les examens font stresser tout le monde, c’est normal.","Un bon professeur peut changer une vie.","Apprendre ne s’arrête jamais, même après l’école."],"questions":["Dans quelle classe ou filière êtes-vous ?","Quelle est votre matière préférée ?","Vous préparez un examen en ce moment ?","Qu’aimeriez-vous faire après vos études ?","Comment organisez-vous vos révisions ?","Quel professeur vous a le plus marqué ?"],"related":["motivation","travail","livres"],"gen":{"k":"effort","s":["réviser un peu chaque jour","le choix d’une filière","un bon professeur","un examen bien préparé","prendre de bonnes notes en cours","apprendre une leçon par cœur","un devoir rendu à temps","la rentrée des classes"],"q":["dans quelle classe êtes-vous","quelle matière préférez-vous","préparez-vous un examen en ce moment","que voudriez-vous faire après vos études","comment organisez-vous vos révisions","quel professeur vous a le plus marqué"],"t":["révisez par petites séances de trente minutes","dormez bien la veille d’un examen"]}},{"id":"travail","kw":["boulot","patron","patronne","collegue","carriere","entreprise","employeur","promotion","equipe de travail","stage","chef","licenciement","metier","travail","travailler","bureau"],"remarks":["Un bon environnement de travail change tout.","S’entendre avec ses collègues rend les journées plus légères.","Un travail bien fait finit toujours par être remarqué.","Trouver l’équilibre entre travail et repos est essentiel.","Chaque métier mérite le respect.","Prendre des initiatives est souvent apprécié par un employeur."],"questions":["Vous aimez ce que vous faites en ce moment ?","Qu’est-ce qui vous plaît le plus dans votre travail ?","Depuis combien de temps faites-vous ce métier ?","Comment se passent vos journées de travail ?","Quel serait votre travail idéal ?","Qu’aimeriez-vous améliorer dans votre quotidien professionnel ?"],"related":["motivation","argent","entrepreneuriat"],"gen":{"k":"effort","s":["une bonne entente entre collègues","un travail bien fait","bien s’entendre avec son patron","la ponctualité au travail","prendre une initiative","l’équilibre entre travail et repos","un métier qu’on aime","viser une promotion"],"q":["aimez-vous votre travail en ce moment","qu’est-ce qui vous plaît le plus dans votre métier","depuis quand faites-vous ce travail","comment se passent vos journées","quel serait votre travail idéal","qu’aimeriez-vous améliorer dans votre quotidien professionnel"],"t":["arrivez cinq minutes avant l’heure","dites clairement ce que vous avez compris d’une consigne"]}},{"id":"argent","kw":["argent","epargne","economie","economiser","budget","depense","depenses","dette","banque","credit","tontine","investir","investissement","mobile money","wave","orange money","mtn money","moov money","salaire"],"remarks":["Je ne suis pas conseiller financier, mais noter ses dépenses est un bon premier pas.","Mettre un peu de côté chaque mois, même une petite somme, finit par compter.","Il vaut mieux éviter les dettes qu’on ne peut pas rembourser.","Comparer les prix avant d’acheter permet souvent d’économiser.","Méfiez-vous des promesses de gains faciles : elles cachent souvent des arnaques.","Garder une petite réserve pour les imprévus apporte de la tranquillité."],"questions":["Vous essayez d’économiser en ce moment ?","Vous avez un projet pour lequel mettre de l’argent de côté ?","Vous tenez un budget mensuel ?","Vous préférez épargner seul ou en groupe, comme dans une tontine ?","Quel achat vous ferait vraiment plaisir ?","Qu’est-ce qui coûte le plus cher dans votre quotidien ?"],"related":["entrepreneuriat","securite","logement"],"gen":{"k":"effort","s":["noter ses dépenses","mettre un peu de côté chaque mois","un budget bien tenu","éviter les dettes inutiles","comparer les prix avant d’acheter","une petite réserve pour les imprévus","se méfier des gains faciles","une tontine entre amis de confiance"],"q":["essayez-vous d’économiser en ce moment","avez-vous un projet pour lequel épargner","tenez-vous un budget mensuel","préférez-vous épargner seul ou en groupe","quel achat vous ferait plaisir","qu’est-ce qui coûte le plus cher dans votre quotidien"],"t":["notez chaque dépense pendant une semaine, vous serez surpris","mettez de côté dès que vous recevez de l’argent, avant de dépenser"]}},{"id":"sante","kw":["sante","malade","maladie","fievre","docteur","medecin","hopital","clinique","medicament","medicaments","douleur","pharmacie","paludisme","toux","rhume","mal de tete","mal au ventre","tension","mal de ventre","mal de dos","mal aux dents"],"remarks":["Je ne suis pas médecin, mais votre santé passe avant tout.","Un symptôme qui dure mérite l’avis d’un professionnel de santé.","Boire assez d’eau et se reposer aident souvent le corps.","Évitez de prendre des médicaments sans l’avis d’un médecin ou d’un pharmacien.","Prendre soin de sa santé, c’est aussi s’accorder du repos.","Un bilan de santé régulier permet de prévenir bien des soucis."],"questions":["Pouvez-vous vous reposer un peu aujourd’hui ?","Avez-vous pu consulter quelqu’un ?","Quelqu’un peut-il vous accompagner à la clinique ?","Comment vous sentez-vous aujourd’hui ?","Prenez-vous assez de repos ces jours-ci ?","Y a-t-il quelque chose que je peux faire pour faciliter votre journée ?"],"related":["bien_etre","famille","tristesse"],"gen":{"k":"effort","s":["prendre soin de sa santé","un bilan de santé régulier","boire assez d’eau","se reposer quand le corps le demande","consulter un professionnel au bon moment","une alimentation variée","bouger un peu chaque jour","écouter les signaux de son corps"],"q":["comment vous sentez-vous aujourd’hui","avez-vous pu consulter quelqu’un","prenez-vous assez de repos","quelqu’un peut-il vous accompagner à la clinique","pouvez-vous vous reposer un peu aujourd’hui","que pourrais-je faire pour faciliter votre journée"],"t":["pour un symptôme qui dure, demandez l’avis d’un professionnel de santé","évitez les médicaments pris sans l’avis d’un médecin ou d’un pharmacien"]}},{"id":"bien_etre","kw":["sommeil","dormir","insomnie","stress","stresse","fatigue","fatigue","detente","relaxation","meditation","repos","grossir","maigrir","poids","dors","dort","dormi","dormez","reveille","endormir","sieste"],"remarks":["Un bon sommeil est la base d’une bonne énergie.","Quelques minutes de respiration calme peuvent apaiser le stress.","Une courte marche fait souvent du bien à la tête.","Éteindre son téléphone un peu avant de dormir aide à mieux se reposer.","Le repos n’est pas une perte de temps, c’est un investissement.","Parler à quelqu’un de confiance allège souvent la fatigue du moral."],"questions":["Vous dormez bien en ce moment ?","Qu’est-ce qui vous détend le plus ?","Vous arrivez à prendre des pauses dans la journée ?","Qu’est-ce qui vous stresse le plus ces temps-ci ?","Vous avez un moment rien qu’à vous dans la semaine ?","Quelle activité vous recharge les batteries ?"],"related":["sport","loisirs","sante"],"gen":{"k":"good","s":["un bon sommeil","un petit moment de respiration calme","une courte marche","une vraie pause dans la journée","éteindre son téléphone avant de dormir","un moment rien qu’à soi","une longue nuit de repos","un peu de silence"],"q":["dormez-vous bien en ce moment","qu’est-ce qui vous détend le plus","arrivez-vous à prendre des pauses","qu’est-ce qui vous stresse le plus ces temps-ci","avez-vous un moment rien qu’à vous dans la semaine","quelle activité vous recharge les batteries"],"t":["respirez lentement pendant une minute avant de dormir","éloignez votre téléphone de votre lit"]}},{"id":"cuisine","kw":["recette","manger","repas","riz","attieke","alloco","sauce","poisson","poulet","kedjenou","foutou","plat","faim","restaurant","cuisiner","gateau","dejeuner","diner","petit dejeuner","bouillie","garba","placali","sauce graine","poisson braise","piment","bissap","gingembre","pizza","mangue","mange","manges","mangeons","cuisine","cuisines"],"remarks":["Un bon plat partagé rapproche les gens.","La cuisine ivoirienne est réputée pour ses saveurs : attiéké, alloco, kédjenou…","Un peu de patience et de bons ingrédients font toute la différence en cuisine.","Le piment se dose avec prudence, surtout pour les invités !","Goûter pendant la cuisson aide à ajuster l’assaisonnement.","Cuisiner à la maison permet souvent d’économiser et de mieux choisir ce qu’on mange."],"questions":["Quel est votre plat préféré ?","Vous aimez cuisiner ou vous préférez goûter ?","Quelle recette réussissez-vous le mieux ?","Vous mangez plutôt à la maison ou dehors ?","Quel plat vous rappelle votre enfance ?","Qu’aimeriez-vous manger là, tout de suite ?"],"related":["fetes","famille","sante"],"gen":{"k":"good","s":["un bon plat partagé","la cuisine de maman","un plat mijoté lentement","goûter pendant la cuisson","un repas de fête","une sauce bien relevée","cuisiner pour les siens","un petit-déjeuner copieux"],"q":["quel est votre plat préféré","aimez-vous cuisiner","quelle recette réussissez-vous le mieux","mangez-vous plutôt à la maison ou dehors","quel plat vous rappelle votre enfance","que mangeriez-vous là, tout de suite"],"t":["goûtez pendant la cuisson pour ajuster l’assaisonnement","lavez-vous les mains avant de cuisiner et après avoir touché la viande crue"]}},{"id":"football","kw":["football","foot","match","ballon","supporter","elephants","coupe du monde","buteur","championnat","stade","arbitre","transfert","ligue des champions","equipe","asec","africa sports","supporte"],"remarks":["Le football passionne énormément de monde, en Afrique comme ailleurs.","Un bon match, c’est surtout une belle ambiance.","Les Éléphants de Côte d’Ivoire comptent de nombreux supporters passionnés.","On dit qu’un match n’est jamais fini avant le coup de sifflet final.","Le football apprend aussi l’esprit d’équipe.","Les débats entre supporters font partie du plaisir !"],"questions":["Vous supportez quelle équipe ?","Vous jouez aussi au football ?","Quel a été le plus beau match que vous ayez vu ?","Quel joueur vous impressionne le plus ?","Vous regardez les matchs chez vous ou avec des amis ?","Selon vous, qu’est-ce qui fait une grande équipe ?"],"related":["sport","amitie","loisirs"],"gen":{"k":"neutral","s":["un match entre voisins","le football du dimanche","un but à la dernière minute","l’ambiance d’un stade","un débat entre supporters","le maillot de son équipe","un entraînement sous le soleil","un tournoi de quartier"],"q":["quelle équipe supportez-vous","jouez-vous aussi au football","quel a été le plus beau match que vous ayez vu","quel joueur vous impressionne le plus","regardez-vous les matchs avec des amis","selon vous, qu’est-ce qui fait une grande équipe"],"t":["échauffez-vous avant de jouer pour éviter les blessures","buvez de l’eau pendant le match, même sans soif"]}},{"id":"sport","kw":["sport","sports","courir","course","basket","tennis","musculation","gym","marathon","boxe","natation","entrainement","athletisme","velo","yoga","cours","court","couru","jogging","footing"],"remarks":["Un peu de sport chaque semaine fait du bien au corps et au moral.","L’important, c’est la régularité plus que l’intensité.","S’échauffer avant l’effort évite bien des blessures.","Bouger avec des amis rend l’effort plus agréable.","Boire de l’eau pendant l’effort est important.","Chaque petit progrès mérite d’être célébré."],"questions":["Quel sport pratiquez-vous ou aimeriez-vous pratiquer ?","Vous faites du sport seul ou en groupe ?","À quel moment de la journée préférez-vous bouger ?","Quel est votre objectif sportif du moment ?","Qu’est-ce qui vous motive à vous y mettre ?","Vous avez un sport favori à regarder ?"],"related":["football","bien_etre","motivation"],"gen":{"k":"effort","s":["un peu de sport chaque semaine","une course à pied matinale","un échauffement bien fait","une séance entre amis","un objectif sportif réaliste","choisir la régularité plutôt que l’intensité","une marche rapide","un étirement après l’effort"],"q":["quel sport pratiquez-vous ou aimeriez-vous pratiquer","faites-vous du sport seul ou en groupe","à quel moment de la journée préférez-vous bouger","quel est votre objectif sportif du moment","qu’est-ce qui vous motive à vous y mettre","avez-vous un sport favori à regarder"],"t":["commencez doucement, puis augmentez petit à petit","prévoyez un partenaire d’entraînement pour tenir dans la durée"]}},{"id":"musique","kw":["musique","chanson","chanter","chanteur","chanteuse","artiste","concert","rap","coupe decale","zouglou","afrobeat","danser","danse","gospel","rumba","melodie","album","dj","ecoute","ecoutes"],"remarks":["La musique met de la couleur dans la journée.","Le coupé-décalé et le zouglou font danser bien des gens en Côte d’Ivoire.","Une bonne chanson peut changer l’humeur en quelques secondes.","La musique rapproche des gens de toutes origines.","Chanter, même sous la douche, fait du bien !","Beaucoup de souvenirs sont liés à une chanson."],"questions":["Quel style de musique écoutez-vous le plus ?","Quel artiste vous accompagne en ce moment ?","Vous chantez ou jouez d’un instrument ?","Quelle chanson vous met toujours de bonne humeur ?","Vous aimez danser ?","Vous écoutez de la musique en travaillant ?"],"related":["cinema","fetes","souvenirs"],"gen":{"k":"good","s":["une chanson qui rappelle un souvenir","le rythme du coupé-décalé","un bon concert","chanter sous la douche","une mélodie du matin","un instrument qu’on apprend","danser entre amis","un vieil album qu’on réécoute"],"q":["quel style de musique écoutez-vous le plus","quel artiste vous accompagne en ce moment","chantez-vous ou jouez-vous d’un instrument","quelle chanson vous met de bonne humeur","aimez-vous danser","écoutez-vous de la musique en travaillant"],"t":["créez une petite liste de chansons qui vous donnent de l’énergie","chantez à voix haute, cela détend vraiment"]}},{"id":"cinema","kw":["film","films","serie","series","cinema","acteur","actrice","netflix","novela","telenovela","television","tele","comedie","documentaire","dessin anime"],"remarks":["Un bon film, c’est une petite évasion.","Les séries donnent envie de regarder « juste un épisode de plus » !","Les comédies sont idéales pour se détendre.","Un documentaire permet d’apprendre tout en se divertissant.","Le cinéma africain gagne en visibilité, c’est une belle évolution.","Regarder un film en famille crée de bons moments."],"questions":["Quel est le dernier film ou la dernière série que vous avez aimé ?","Vous préférez les comédies, l’action ou les drames ?","Vous regardez plutôt seul ou en famille ?","Quel acteur ou quelle actrice vous plaît le plus ?","Vous aimez les films africains ?","Quel film pourriez-vous revoir dix fois ?"],"related":["musique","loisirs","livres"],"gen":{"k":"neutral","s":["un bon film en famille","une série qu’on regarde d’une traite","une comédie pour se détendre","un documentaire instructif","une soirée cinéma entre amis","un feuilleton du soir","un film africain plein de talent","un dessin animé pour les petits"],"q":["quel est le dernier film que vous avez aimé","préférez-vous les comédies, l’action ou les drames","regardez-vous plutôt seul ou en famille","quel acteur ou quelle actrice vous plaît le plus","aimez-vous les films africains","quel film pourriez-vous revoir dix fois"],"t":["fixez-vous une heure de fin pour ne pas veiller trop tard","regardez un film en famille et discutez-en ensuite"]}},{"id":"religion","kw":["dieu","priere","prier","eglise","mosquee","foi","bible","coran","pasteur","imam","culte","benediction","croyant","messe"],"remarks":["La foi est un soutien important pour beaucoup de personnes, et je la respecte.","Chacun vit sa foi à sa manière, et c’est une affaire personnelle.","Un moment de prière ou de recueillement apporte souvent de la paix.","Le respect entre croyances différentes fait la force d’une communauté.","Beaucoup trouvent du courage dans leurs convictions.","Les rassemblements religieux créent souvent un beau sentiment de communauté."],"questions":["La foi vous aide-t-elle dans les moments difficiles ?","Vous allez souvent au lieu de culte ?","Quelle valeur de votre foi vous tient le plus à cœur ?","Vous priez à un moment précis de la journée ?","Y a-t-il une fête religieuse que vous aimez particulièrement ?","Que souhaitez-vous partager à ce sujet ?"],"related":["sagesse","fetes","famille"],"gen":{"k":"neutral","s":["un moment de prière","la foi de chacun","un lieu de recueillement","un chant religieux","le respect entre croyances","une fête religieuse","la paix intérieure","un conseil donné avec bienveillance"],"q":["la foi vous aide-t-elle dans les moments difficiles","allez-vous souvent au lieu de culte","quelle valeur de votre foi vous tient le plus à cœur","priez-vous à un moment précis de la journée","quelle fête religieuse aimez-vous particulièrement","que souhaitez-vous partager à ce sujet"],"t":["respectez les convictions des autres, même quand elles diffèrent des vôtres","prenez un moment de calme chaque jour pour vous recentrer"]}},{"id":"amour","kw":["amour","couple","mari","epouse","copain","copine","petit ami","petite amie","relation","celibataire","rupture","fiance","fiancee","amoureux","draguer"],"remarks":["Une relation solide se construit avec le respect et le dialogue.","Prendre le temps de se connaître est essentiel.","Les petites attentions comptent souvent plus que les grands cadeaux.","Les peines de cœur font mal, mais le temps aide à avancer.","Être bien avec soi-même aide à bien aimer les autres.","La confiance est la base de tout couple."],"questions":["Vous êtes dans une relation en ce moment ?","Qu’est-ce qui compte le plus pour vous dans un couple ?","Comment fêtez-vous les moments importants ensemble ?","Quelle est la plus belle attention qu’on vous ait faite ?","Qu’est-ce qui vous fait sourire chez la personne dont vous parlez ?","Souhaitez-vous m’en dire un peu plus ?"],"related":["amitie","tristesse","fetes"],"gen":{"k":"neutral","s":["une relation construite sur la confiance","une petite attention inattendue","le dialogue dans un couple","prendre le temps de se connaître","un message tendre","un dîner à deux","le respect mutuel","un pardon sincère"],"q":["qu’est-ce qui compte le plus pour vous dans un couple","quelle est la plus belle attention qu’on vous ait faite","comment fêtez-vous les moments importants à deux","qu’est-ce qui vous fait sourire chez la personne dont vous parlez","comment réglez-vous un désaccord","souhaitez-vous m’en dire un peu plus"],"t":["dites clairement ce que vous ressentez, calmement","prenez un moment sans écran pour parler à deux"]}},{"id":"amitie","kw":["ami","amie","amis","amies","pote","potes","amitie","camarade","voisin","voisine","copains","copines"],"remarks":["Un vrai ami se reconnaît dans les moments difficiles.","L’amitié demande un peu d’attention pour durer.","Rire avec des amis est l’un des meilleurs remèdes.","De bons voisins rendent la vie du quartier bien plus agréable.","Un message simple suffit parfois à raviver une amitié.","Les amis d’enfance ont une place à part."],"questions":["Vous avez un ami de longue date ?","Qu’aimez-vous faire avec vos amis ?","Vous voyez vos amis souvent ?","Qu’est-ce qui compte le plus pour vous dans une amitié ?","Quel est votre meilleur souvenir entre amis ?","Vous avez de bons voisins ?"],"related":["loisirs","souvenirs","humour"],"gen":{"k":"good","s":["un vrai ami","un message pour reprendre contact","une amitié d’enfance","un rire partagé entre amis","un ami fidèle dans les moments difficiles","une sortie entre amis","une confidence faite en confiance","un petit service rendu à un ami"],"q":["avez-vous un ami de longue date","qu’aimez-vous faire avec vos amis","voyez-vous vos amis souvent","qu’est-ce qui compte le plus pour vous dans une amitié","quel est votre meilleur souvenir entre amis","qui appelleriez-vous en premier pour une bonne nouvelle"],"t":["envoyez un petit message à un ami que vous n’avez pas vu depuis longtemps","écoutez vraiment quand un ami se confie"]}},{"id":"voyage","kw":["voyage","voyager","vacances","avion","tourisme","hotel","billet","village","destination","aeroport","valise","visite","plage","bassam","voyages","voyageons"],"remarks":["Voyager ouvre l’esprit et fait découvrir d’autres façons de vivre.","Préparer son voyage à l’avance évite bien des soucis.","Garder ses papiers et son argent en lieu sûr est très important en voyage.","Retourner au village est souvent un moment de grande joie.","Les plages de Grand-Bassam attirent beaucoup de visiteurs.","Un voyage, même court, permet de recharger les batteries."],"questions":["Vous avez un voyage en projet ?","Quelle destination vous fait rêver ?","Vous préférez la mer, la campagne ou la ville ?","Vous voyagez plutôt seul ou en groupe ?","Quel est le plus bel endroit que vous ayez visité ?","Que mettez-vous toujours dans votre valise ?"],"related":["transport","loisirs","souvenirs"],"gen":{"k":"good","s":["un voyage en famille","le retour au village","une escapade à la plage","préparer sa valise la veille","un nouveau pays à découvrir","un trajet en car avec de la musique","un congé bien mérité","une visite chez un ami lointain"],"q":["avez-vous un voyage en projet","quelle destination vous fait rêver","préférez-vous la mer, la campagne ou la ville","voyagez-vous plutôt seul ou en groupe","quel est le plus bel endroit que vous ayez visité","que mettez-vous toujours dans votre valise"],"t":["gardez une copie de vos papiers séparée de l’original","prévenez un proche de votre trajet et de votre arrivée"]}},{"id":"transport","kw":["transport","bus","taxi","gbaka","woro woro","embouteillage","embouteillages","circulation","route","moto","trajet","retard","gare","sotra","bateau"],"remarks":["Les embouteillages font perdre un temps précieux, surtout aux heures de pointe.","Partir un peu plus tôt évite souvent le stress des retards.","Bien choisir son trajet peut faire gagner beaucoup de temps.","La sécurité sur la route passe avant la vitesse.","Les transports en commun sont un vrai fil vital dans une grande ville.","Prévoir de la petite monnaie facilite bien les trajets."],"questions":["Vous mettez combien de temps pour aller au travail ?","Quel moyen de transport utilisez-vous le plus ?","Vous évitez certaines heures de pointe ?","Quel est le trajet le plus compliqué pour vous ?","Vous préférez conduire ou être passager ?","Qu’est-ce qui vous agace le plus sur la route ?"],"related":["ville","auto","voyage"],"gen":{"k":"neutral","s":["le trajet du matin","un embouteillage aux heures de pointe","un taxi qu’on attrape de justesse","un bus bondé","la route un jour de pluie","un départ à l’aube pour éviter les bouchons","le trajet jusqu’au village","un moment d’attente à l’arrêt"],"q":["combien de temps mettez-vous pour aller au travail","quel moyen de transport utilisez-vous le plus","évitez-vous certaines heures de pointe","quel est le trajet le plus compliqué pour vous","préférez-vous conduire ou être passager","qu’est-ce qui vous agace le plus sur la route"],"t":["partez dix minutes plus tôt pour éviter le stress","gardez de la petite monnaie pour le trajet"]}},{"id":"meteo","kw":["pluie","chaleur","soleil","saison","harmattan","orage","froid","meteo","temperature","nuage","vent","climat","inondation","pleut","pleuvoir","pluvieux","averse","tonnerre","canicule","chaud","chaude","humide","fraiche","brouillard"],"remarks":["La météo change l’humeur de bien des gens.","Pendant la saison des pluies, mieux vaut sortir avec un parapluie.","Par forte chaleur, pensez à bien vous hydrater.","L’harmattan rend l’air sec : un peu de crème et beaucoup d’eau aident.","Je ne vois pas la météo en direct, mais une application météo vous donnera l’information exacte.","Après la pluie, l’air est souvent plus frais."],"questions":["Il fait comment chez vous aujourd’hui ?","Vous préférez la pluie ou le soleil ?","Quelle saison aimez-vous le plus ?","Vous avez prévu quelque chose malgré la météo ?","Vous supportez bien la chaleur ?","Qu’aimez-vous faire quand il pleut ?"],"related":["loisirs","transport","voyage"],"gen":{"k":"neutral","s":["la pluie du soir","une journée de grande chaleur","l’harmattan","un orage qui éclate","une belle matinée ensoleillée","une saison des pluies","le vent frais après la pluie","un ciel couvert"],"q":["quel temps fait-il chez vous aujourd’hui","préférez-vous la pluie ou le soleil","quelle saison aimez-vous le plus","que faites-vous quand il pleut","supportez-vous bien la chaleur","avez-vous prévu quelque chose malgré le temps"],"t":["buvez davantage d’eau quand il fait très chaud","gardez un parapluie ou un imperméable à portée de main en saison des pluies"]}},{"id":"telephone","kw":["telephone","smartphone","internet","wifi","reseau","forfait","application","appli","whatsapp","facebook","tiktok","instagram","youtube","batterie","data","connexion","ecran"],"remarks":["Le téléphone est devenu un vrai couteau suisse du quotidien.","Pensez à sauvegarder régulièrement vos photos et contacts.","Mettre à jour son téléphone améliore souvent la sécurité.","Ne partagez jamais vos codes secrets, même avec quelqu’un qui dit venir d’une banque.","Une pause loin des écrans fait du bien.","Fermer les applications inutilisées économise la batterie."],"questions":["Vous utilisez surtout quelle application ?","Votre forfait internet vous suffit ?","Vous passez beaucoup de temps sur votre téléphone ?","Quelle appli ne pourriez-vous pas supprimer ?","Vous avez déjà eu un souci de réseau important ?","Vous préférez appeler ou écrire des messages ?"],"related":["technologie","securite","loisirs"],"gen":{"k":"neutral","s":["un message vocal","un forfait bien choisi","une pause sans écran","la batterie qui lâche au mauvais moment","une photo envoyée en famille","un appel vidéo avec un proche","une application bien utile","un téléphone bien protégé"],"q":["quelle application utilisez-vous le plus","votre forfait vous suffit-il","passez-vous beaucoup de temps sur votre téléphone","quelle application ne pourriez-vous pas supprimer","avez-vous déjà eu un gros souci de réseau","préférez-vous appeler ou écrire"],"t":["ne communiquez jamais vos codes secrets, même à quelqu’un qui dit venir de votre banque","sauvegardez régulièrement vos photos et vos contacts"]}},{"id":"technologie","kw":["ordinateur","intelligence artificielle","robot","technologie","programmation","coder","informatique","logiciel","site web","numerique","tablette","innovation"],"remarks":["La technologie change vite, et il y a toujours quelque chose à apprendre.","L’intelligence artificielle peut aider, mais elle ne remplace pas le jugement humain.","Apprendre l’informatique ouvre beaucoup d’opportunités aujourd’hui.","Un bon outil numérique peut faire gagner un temps précieux.","La sécurité de ses données personnelles est devenue très importante.","Se former un peu chaque jour suffit pour progresser en technologie."],"questions":["Quel outil numérique vous est le plus utile ?","Vous aimeriez apprendre l’informatique ?","Que pensez-vous de l’intelligence artificielle ?","Vous utilisez un ordinateur au quotidien ?","Quelle nouveauté technologique vous a le plus surpris ?","Qu’aimeriez-vous que la technologie facilite dans votre vie ?"],"related":["telephone","sciences","motivation"],"gen":{"k":"neutral","s":["un nouvel outil numérique","l’intelligence artificielle","apprendre un peu d’informatique","un ordinateur bien entretenu","un mot de passe solide","une application qui simplifie la vie","la sauvegarde de ses fichiers","un site web bien fait"],"q":["quel outil numérique vous est le plus utile","aimeriez-vous apprendre l’informatique","que pensez-vous de l’intelligence artificielle","utilisez-vous un ordinateur au quotidien","quelle nouveauté vous a le plus surpris","qu’aimeriez-vous que la technologie facilite dans votre vie"],"t":["utilisez un mot de passe différent pour chaque compte important","faites les mises à jour de vos appareils, elles corrigent des failles"]}},{"id":"logement","kw":["logement","maison","appartement","loyer","demenager","demenagement","location","chambre","quartier","proprietaire","locataire","studio","bail","villa"],"remarks":["Bien choisir son logement, c’est choisir aussi son quotidien.","Avant de louer, il est prudent de tout faire écrire dans un contrat.","Un quartier calme et bien desservi change la vie.","Un petit rangement régulier rend n’importe quel logement plus agréable.","Visiter à plusieurs moments de la journée aide à bien juger un quartier.","Un logement propre et organisé fait du bien au moral."],"questions":["Vous cherchez un logement ou vous en avez déjà un ?","Vous habitez dans quel type de logement ?","Qu’est-ce qui compte le plus pour vous : le prix, le calme ou la proximité ?","Votre quartier vous plaît ?","Vous aimeriez déménager un jour ?","Quelle pièce de la maison préférez-vous ?"],"related":["ville","maison_entretien","argent"],"gen":{"k":"effort","s":["bien choisir son logement","un contrat de location bien lu","un quartier calme","un rangement régulier","visiter à plusieurs moments de la journée","un loyer bien négocié","un déménagement bien préparé","un petit coin à soi"],"q":["cherchez-vous un logement ou en avez-vous déjà un","dans quel type de logement habitez-vous","qu’est-ce qui compte le plus pour vous : le prix, le calme ou la proximité","votre quartier vous plaît-il","aimeriez-vous déménager un jour","quelle pièce de la maison préférez-vous"],"t":["faites tout écrire dans le contrat avant de verser de l’argent","visitez le logement de jour et de soir"]}},{"id":"fetes","kw":["fete","fetes","noel","tabaski","paques","ramadan","nouvel an","anniversaire","cadeau","reveillon","carnaval","fete des meres","fete des peres","saint valentin"],"remarks":["Les fêtes sont l’occasion de se retrouver et de partager.","Préparer à l’avance son budget évite le stress des fêtes.","Un petit mot gentil peut faire autant plaisir qu’un cadeau.","Chaque fête a ses traditions, et c’est ce qui les rend belles.","Les repas de fête restent souvent de bons souvenirs.","Penser aussi à ceux qui sont seuls pendant les fêtes est un beau geste."],"questions":["Quelle est votre fête préférée ?","Comment fêtez-vous d’habitude ?","Vous préparez déjà une fête en ce moment ?","Quel cadeau vous a le plus marqué ?","Quel plat ne manque jamais à vos fêtes ?","Avec qui aimez-vous fêter ?"],"related":["ceremonies","cuisine","famille"],"gen":{"k":"good","s":["une fête en famille","un cadeau choisi avec soin","un repas de fête","le réveillon entre proches","un anniversaire inattendu","un gâteau partagé","une tenue de fête","un petit mot gentil pour les autres"],"q":["quelle est votre fête préférée","comment fêtez-vous d’habitude","préparez-vous déjà une fête","quel cadeau vous a le plus marqué","quel plat ne manque jamais à vos fêtes","avec qui aimez-vous fêter"],"t":["fixez un budget avant les fêtes pour rester serein","pensez à inviter une personne qui serait seule"]}},{"id":"ceremonies","kw":["mariage","dot","bapteme","funerailles","deuil","ceremonie","invitation","temoin","fiancailles","communion","veillee"],"remarks":["Les cérémonies rassemblent la famille et les amis autour d’un moment important.","Bien s’organiser à l’avance rend une cérémonie plus sereine.","Dans les moments de deuil, la présence des proches compte énormément.","Un mariage demande beaucoup de préparation, et de patience aussi.","Faire appel à des prestataires de confiance aide à réussir un événement.","Une belle cérémonie, c’est avant tout de bonnes personnes réunies."],"questions":["Vous préparez une cérémonie ?","Quand doit avoir lieu l’événement ?","Combien de personnes attendez-vous environ ?","Vous avez déjà trouvé des prestataires ?","Qu’est-ce qui vous inquiète le plus dans l’organisation ?","Comment puis-je vous aider pour cela ?"],"related":["fetes","famille","amitie"],"gen":{"k":"neutral","s":["un mariage bien préparé","une cérémonie familiale","la présence des proches dans le deuil","une invitation reçue avec joie","un baptême en famille","la préparation d’une grande réunion","un discours sincère","un événement bien organisé"],"q":["préparez-vous une cérémonie","quand doit avoir lieu l’événement","combien de personnes attendez-vous environ","avez-vous déjà trouvé des prestataires","qu’est-ce qui vous inquiète le plus dans l’organisation","comment puis-je vous aider pour cela"],"t":["réservez vos prestataires assez tôt","gardez une marge dans le budget pour les imprévus"]}},{"id":"humour","kw":["rire","drole","mdr","lol","ptdr","hilarant","rigoler","plaisanter","humoriste"],"remarks":["Le rire est bon pour le moral.","Un peu d’humour rend les journées plus légères.","Rire ensemble rapproche vraiment les gens.","Le rire fait du bien, même dans les moments compliqués.","Savoir rire de soi, c’est une vraie qualité.","Une bonne blague vaut mieux qu’un long discours !"],"questions":["Qu’est-ce qui vous fait le plus rire ?","Vous aimez les blagues ou l’humour des humoristes ?","Quelle est la dernière fois que vous avez beaucoup ri ?","Voulez-vous que je vous raconte une blague ?","Vous êtes plutôt blagueur ou public ?","Qui est la personne la plus drôle de votre entourage ?"],"related":["amitie","cinema","loisirs"],"gen":{"k":"good","s":["un bon fou rire","une blague bien placée","rire de soi-même","une histoire drôle","l’humour en famille","un éclat de rire communicatif","une taquinerie gentille","un humoriste qui fait mouche"],"q":["qu’est-ce qui vous fait le plus rire","aimez-vous les blagues","quand avez-vous ri aux larmes pour la dernière fois","voulez-vous que je vous raconte une blague","êtes-vous plutôt blagueur ou public","qui est la personne la plus drôle de votre entourage"],"t":["riez de bon cœur, mais jamais aux dépens de quelqu’un","gardez une petite blague pour détendre l’ambiance"]}},{"id":"motivation","kw":["motivation","courage","reussir","reussite","succes","objectif","objectifs","reve","ambition","decourage","perseverer","projet","confiance en soi","avenir"],"remarks":["Chaque grande réussite commence par un petit pas.","Les obstacles font partie du chemin, pas la fin du chemin.","La persévérance finit presque toujours par payer.","Se fixer un petit objectif par semaine aide à avancer.","Se comparer aux autres fatigue : comparez-vous plutôt à qui vous étiez hier.","Croire en soi, c’est déjà la moitié du travail."],"questions":["Quel est votre objectif principal en ce moment ?","Quel premier petit pas pourriez-vous faire cette semaine ?","Qu’est-ce qui vous motive le plus ?","Qu’est-ce qui vous freine aujourd’hui ?","Quel rêve aimeriez-vous réaliser dans l’année ?","Qui pourrait vous soutenir dans ce projet ?"],"related":["travail","entrepreneuriat","sagesse"],"gen":{"k":"effort","s":["un petit objectif par semaine","croire en soi","un premier pas courageux","persévérer malgré les échecs","un rêve qu’on prépare patiemment","se comparer à qui l’on était hier","l’entourage qui soutient","un projet qu’on mène jusqu’au bout"],"q":["quel est votre objectif principal en ce moment","quel premier petit pas pouvez-vous faire cette semaine","qu’est-ce qui vous motive le plus","qu’est-ce qui vous freine en ce moment","quel rêve aimeriez-vous réaliser dans l’année","qui vous soutient dans vos projets"],"t":["découpez un grand objectif en petites étapes","célébrez chaque petite victoire"]}},{"id":"entrepreneuriat","kw":["entreprise","commerce","boutique","business","client","clients","vendre","vente","creer","entrepreneur","commercant","stock","fournisseur","benefice","magasin"],"remarks":["Réussir un commerce demande de la constance et un bon service client.","Un client satisfait revient et en amène d’autres.","Bien suivre ses entrées et ses dépenses est la base d’une activité durable.","Commencer petit et grandir progressivement est souvent plus sûr.","Un bon fournisseur est un vrai partenaire.","Une activité bien organisée a besoin de personnes de confiance."],"questions":["Quelle est votre activité ou votre projet ?","Depuis combien de temps l’exercez-vous ?","Qui sont vos principaux clients ?","Avez-vous besoin de personnel pour vous aider ?","Quel est votre plus grand défi en ce moment ?","Où aimeriez-vous voir votre activité dans deux ans ?"],"related":["argent","travail","motivation"],"gen":{"k":"effort","s":["un commerce bien tenu","un client satisfait","suivre ses entrées et ses dépenses","commencer petit pour grandir sûrement","un bon fournisseur","un stock bien géré","un sourire au comptoir","un employé de confiance"],"q":["quelle est votre activité ou votre projet","depuis quand avez-vous votre activité","qui sont vos principaux clients","avez-vous besoin de personnel pour vous aider","quel est votre plus grand défi en ce moment","où aimeriez-vous voir votre activité dans deux ans"],"t":["notez chaque jour ce qui entre et ce qui sort de la caisse","écoutez vos clients, ils disent souvent ce qu’il faut améliorer"]}},{"id":"agriculture","kw":["agriculture","champ","plantation","cacao","hevea","cultiver","jardin","recolte","ferme","elevage","planteur","igname","manioc","banane","anacarde"],"remarks":["L’agriculture nourrit tout le monde, c’est un métier précieux.","La Côte d’Ivoire est connue dans le monde pour son cacao.","Une bonne récolte demande du travail, de la patience et un peu de pluie.","Cultiver un petit jardin à la maison est un plaisir et une économie.","Les cultures vivrières, comme l’igname ou le manioc, nourrissent beaucoup de familles.","Protéger la terre aujourd’hui, c’est préparer les récoltes de demain."],"questions":["Vous cultivez quelque chose ?","Vous avez un champ ou un petit jardin ?","Quelle culture vous plaît le plus ?","La saison des récoltes se passe bien ?","Vous aimeriez vous lancer dans l’agriculture ?","Quelle plante aimez-vous avoir autour de vous ?"],"related":["animaux","cuisine","meteo"],"gen":{"k":"effort","s":["une belle récolte","un champ bien entretenu","cultiver un petit jardin","la saison des semis","le travail de la terre","un bon sol bien préparé","l’arrosage au bon moment","protéger les cultures"],"q":["cultivez-vous quelque chose","avez-vous un champ ou un petit jardin","quelle culture vous plaît le plus","la saison des récoltes se passe-t-elle bien","aimeriez-vous vous lancer dans l’agriculture","quelle plante aimez-vous avoir autour de vous"],"t":["arrosez tôt le matin ou en fin de journée","variez les cultures pour garder un sol en bonne santé"]}},{"id":"animaux","kw":["chien","chat","animal","animaux","poule","mouton","oiseau","chevre","vache","veterinaire","perroquet"],"remarks":["Les animaux apportent beaucoup d’affection à leur maître.","Un animal demande du temps, de l’attention et des soins réguliers.","Un chien fidèle est souvent un excellent gardien et un bon ami.","Les chats ont leur caractère bien à eux !","Un animal en bonne santé a besoin d’une bonne alimentation et de visites chez le vétérinaire.","Les enfants apprennent beaucoup au contact des animaux."],"questions":["Vous avez un animal chez vous ?","Comment s’appelle-t-il ?","Vous préférez les chiens ou les chats ?","Quel animal aimeriez-vous avoir ?","Quelle est sa plus drôle d’habitude ?","Vous avez grandi avec des animaux ?"],"related":["agriculture","enfants","loisirs"],"gen":{"k":"good","s":["un chien fidèle","un chat câlin","une poule qui picore dans la cour","un oiseau qui chante au matin","un animal bien soigné","la compagnie d’un animal","un vétérinaire de confiance","le jeu d’un chiot"],"q":["avez-vous un animal chez vous","comment s’appelle-t-il","préférez-vous les chiens ou les chats","quel animal aimeriez-vous avoir","quelle est sa plus drôle d’habitude","avez-vous grandi avec des animaux"],"t":["donnez toujours de l’eau fraîche à votre animal","faites vacciner votre animal chez un vétérinaire"]}},{"id":"mode","kw":["mode","vetement","vetements","habit","robe","pagne","couture","beaute","coiffure","maquillage","chaussure","chaussures","style","tenue","parfum","bijou","tresse"],"remarks":["Chacun a son style, et c’est ce qui fait le charme.","Le pagne et ses motifs racontent de belles histoires.","Un vêtement bien choisi donne confiance.","Une tenue soignée fait toujours bonne impression, surtout à un entretien.","Se sentir bien dans ses vêtements compte plus que de suivre la mode.","Un bon couturier fait toute la différence."],"questions":["Quel est votre style préféré ?","Vous avez un couturier ou une couturière de confiance ?","Quelle tenue vous fait vous sentir le mieux ?","Vous aimez les couleurs vives ou sobres ?","Quelle occasion vous donne envie de bien vous habiller ?","Vous suivez la mode ou vous préférez votre propre style ?"],"related":["fetes","ceremonies","amitie"],"gen":{"k":"neutral","s":["un beau pagne","une tenue soignée","le style de chacun","une couture bien faite","une coiffure qui plaît","un bijou discret","une paire de chaussures confortables","une couleur qui vous va bien"],"q":["quel est votre style préféré","avez-vous un couturier de confiance","quelle tenue vous fait vous sentir le mieux","aimez-vous les couleurs vives ou sobres","quelle occasion vous donne envie de bien vous habiller","suivez-vous la mode ou préférez-vous votre style"],"t":["choisissez des vêtements dans lesquels vous êtes à l’aise","soignez vos chaussures, elles se remarquent"]}},{"id":"auto","kw":["voiture","mecanique","panne","permis","garage","essence","conducteur","pneu","vidange","vehicule","auto","camion"],"remarks":["Un entretien régulier évite bien des pannes.","La prudence au volant protège tout le monde.","Vérifier ses pneus et ses freins régulièrement est une bonne habitude.","Un bon mécanicien est précieux, surtout de confiance.","Respecter le code de la route, c’est protéger sa famille aussi.","Faire la vidange à temps prolonge la vie d’un moteur."],"questions":["Vous avez une voiture ou une moto ?","Vous conduisez depuis longtemps ?","Vous avez un mécanicien de confiance ?","Quelle est la panne la plus difficile que vous ayez eue ?","Quelle voiture rêvez-vous de conduire ?","Vous conduisez tous les jours ?"],"related":["transport","securite","argent"],"gen":{"k":"effort","s":["un entretien régulier du véhicule","la prudence au volant","un mécanicien de confiance","vérifier ses pneus","une vidange faite à temps","respecter le code de la route","un permis bien préparé","un voyage préparé avec soin"],"q":["avez-vous une voiture ou une moto","conduisez-vous depuis longtemps","avez-vous un mécanicien de confiance","quelle est la panne la plus difficile que vous ayez eue","quelle voiture rêvez-vous de conduire","conduisez-vous tous les jours"],"t":["vérifiez la pression des pneus avant un long trajet","ne conduisez jamais fatigué, arrêtez-vous pour vous reposer"]}},{"id":"education","kw":["education","discipline","sage","devoirs","creche","garderie","grandir","eduquer"],"remarks":["Éduquer, c’est montrer l’exemple autant que parler.","La patience et la cohérence sont les meilleurs alliés d’un parent.","Écouter un enfant l’aide à se sentir en confiance.","Féliciter les efforts motive plus que critiquer les erreurs.","Chaque âge a ses défis, et ils passent avec le temps.","Un cadre clair, avec de la tendresse, aide un enfant à grandir."],"questions":["Quel âge ont vos enfants ?","Qu’est-ce qui est le plus difficile à votre avis dans l’éducation ?","Vous avez des astuces qui marchent bien chez vous ?","Comment se passent les devoirs à la maison ?","Quelles valeurs aimeriez-vous transmettre ?","Vous avez de l’aide pour la garde des enfants ?"],"related":["enfants","ecole","famille"],"gen":{"k":"effort","s":["éduquer par l’exemple","la patience d’un parent","écouter un enfant","féliciter les efforts","un cadre clair et bienveillant","expliquer plutôt que punir","un parent qui reste cohérent","passer du temps de qualité avec ses enfants"],"q":["quelle valeur aimeriez-vous transmettre aux enfants","qu’est-ce qui est le plus difficile à votre avis dans l’éducation","avez-vous des astuces d’éducation qui marchent bien","comment se passent les devoirs à la maison","y a-t-il des enfants dans votre foyer","avez-vous de l’aide pour la garde des enfants"],"t":["félicitez un effort précis plutôt que de dire seulement bravo","expliquez toujours la règle avant de la faire respecter"]}},{"id":"tristesse","kw":["triste","tristesse","deprime","seul","seule","solitude","pleurer","cafard","mal etre","souffrance","decourage","decouragee","chagrin","peine","moral"],"remarks":["Merci de me confier cela, ce n’est pas toujours facile à dire.","Ce que vous ressentez est réel, et vous avez le droit de ne pas aller bien.","Les moments de tristesse passent, même si c’est long parfois.","Parler à une personne de confiance peut alléger le cœur.","Une petite chose agréable dans la journée peut déjà aider un peu.","Vous n’êtes pas obligé(e) de tout porter seul(e)."],"questions":["Voulez-vous me dire ce qui vous pèse ?","Y a-t-il quelqu’un de proche avec qui vous pouvez parler ?","Depuis quand vous sentez-vous ainsi ?","Qu’est-ce qui vous fait du bien d’habitude ?","Avez-vous pu vous reposer un peu ?","Que pourrais-je faire pour alléger un peu votre journée ?"],"related":["bien_etre","amitie","famille"],"gen":{"k":"care","s":["un moment de tristesse","le chagrin","la solitude","un coup de blues","une période difficile","le découragement","une peine qu’on garde en soi","une journée où rien ne va"],"q":["voulez-vous me dire ce qui vous pèse","y a-t-il quelqu’un de proche avec qui vous pouvez parler","depuis quand vous sentez-vous ainsi","qu’est-ce qui vous fait du bien d’habitude","avez-vous pu vous reposer un peu","que pourrais-je faire pour alléger votre journée"],"t":["parlez à une personne de confiance, même en quelques mots","sortez quelques minutes prendre l’air, cela peut aider"]}},{"id":"joie","kw":["content","contente","heureux","heureuse","joie","bonne nouvelle","gagne","fier","fiere","reussi","felicitations","victoire"],"remarks":["Quelle belle nouvelle, cela fait plaisir à lire !","Les bons moments méritent d’être savourés.","Vous avez de quoi être fier(e) !","Partager sa joie, c’est la multiplier.","Un bon moment comme celui-là donne de l’énergie pour la suite.","Bravo à vous, vous le méritez !"],"questions":["Racontez-moi, qu’est-ce qui s’est passé ?","Qui a été le premier à l’apprendre ?","Comment allez-vous fêter cela ?","Qu’est-ce que cela change pour vous ?","Qu’est-ce qui vous rend le plus fier(e) ?","Vous allez le partager avec vos proches ?"],"related":["fetes","famille","motivation"],"gen":{"k":"good","s":["une bonne nouvelle","un succès qu’on a mérité","un moment de bonheur partagé","une réussite longtemps attendue","une belle surprise","la fierté d’avoir réussi","une victoire même petite","un grand sourire"],"q":["quelle bonne nouvelle avez-vous reçue récemment","qu’est-ce qui vous a fait le plus plaisir cette semaine","comment fêtez-vous une bonne nouvelle","qu’est-ce qui vous rend le plus fier","avec qui partagez-vous vos bonnes nouvelles","quel est le dernier moment où vous avez beaucoup souri"],"t":["partagez votre bonne nouvelle, la joie se multiplie","prenez un instant pour savourer ce moment"]}},{"id":"politique","kw":["politique","election","elections","gouvernement","president","parti","vote","ministre","assemblee","loi","democratie"],"remarks":["La politique est un sujet qui passionne et qui divise parfois.","Je préfère rester neutre sur les sujets politiques.","Chacun a le droit d’avoir ses opinions, dans le respect des autres.","S’informer auprès de plusieurs sources aide à se faire une opinion.","Voter est un droit important dans une démocratie.","Une discussion calme est plus utile qu’une dispute."],"questions":["Qu’est-ce qui vous intéresse dans l’actualité ?","Où vous informez-vous en général ?","Quel sujet de société vous tient à cœur ?","Souhaitez-vous qu’on parle d’autre chose de plus léger ?","Quel changement aimeriez-vous voir dans votre quartier ?","Que souhaitez-vous améliorer autour de vous ?"],"related":["sagesse","ville","loisirs"],"gen":{"k":"neutral","s":["le débat d’idées","le vote d’un citoyen","une discussion calme sur l’actualité","l’intérêt pour la vie de la cité","une information vérifiée","le respect des opinions des autres","un échange d’arguments sans dispute","un engagement pour son quartier"],"q":["qu’est-ce qui vous intéresse dans l’actualité","où vous informez-vous en général","quel sujet de société vous tient à cœur","préférez-vous qu’on parle d’autre chose de plus léger","quel changement aimeriez-vous voir dans votre quartier","que souhaitez-vous améliorer autour de vous"],"t":["croisez plusieurs sources avant de vous faire une opinion","discutez sans vous fâcher, chacun peut apprendre de l’autre"]}},{"id":"langues","kw":["langue","langues","francais","anglais","nouchi","traduire","dialecte","baoule","dioula","bete","senoufo","vocabulaire","accent","espagnol","arabe"],"remarks":["Parler plusieurs langues ouvre énormément de portes.","Le nouchi est une belle preuve de la créativité des langues vivantes.","Apprendre une langue, c’est aussi découvrir une culture.","Pratiquer un peu chaque jour vaut mieux qu’un long cours une fois par semaine.","En Côte d’Ivoire, de nombreuses langues se côtoient, c’est une vraie richesse.","Oser parler, même avec des erreurs, est la meilleure façon de progresser."],"questions":["Quelles langues parlez-vous ?","Quelle langue aimeriez-vous apprendre ?","Vous parlez quelle langue à la maison ?","Vous avez une expression préférée dans votre langue ?","Vous avez déjà essayé d’apprendre l’anglais ?","Quel mot de votre langue aimeriez-vous qu’on connaisse partout ?"],"related":["ecole","voyage","livres"],"gen":{"k":"effort","s":["apprendre une nouvelle langue","pratiquer un peu chaque jour","oser parler malgré les erreurs","le nouchi","la richesse des langues locales","un mot nouveau chaque jour","traduire une phrase simple","assumer son accent"],"q":["quelles langues parlez-vous","quelle langue aimeriez-vous apprendre","quelle langue parlez-vous à la maison","avez-vous une expression préférée dans votre langue","avez-vous déjà essayé d’apprendre l’anglais","quel mot de votre langue aimeriez-vous faire connaître"],"t":["apprenez cinq mots nouveaux par semaine","répétez à voix haute, même seul"]}},{"id":"livres","kw":["livre","livres","lire","lecture","roman","auteur","bibliotheque","poeme","poesie","conte","magazine","lis","lu"],"remarks":["Un bon livre est un compagnon fidèle.","Lire un peu chaque jour enrichit le vocabulaire et l’esprit.","Les contes africains sont de vrais trésors de sagesse.","La lecture aide aussi à bien dormir quand on la fait avant le coucher.","Un livre offert est souvent un cadeau qui marque.","Lire à voix haute aux enfants développe leur imagination."],"questions":["Quel est le dernier livre que vous avez lu ?","Vous préférez les romans, les contes ou les livres pratiques ?","Vous lisez plutôt le soir ou la journée ?","Quel livre conseilleriez-vous à un ami ?","Vous aimez la poésie ?","Vous lisez des livres en papier ou sur téléphone ?"],"related":["ecole","langues","cinema"],"gen":{"k":"good","s":["un bon livre","la lecture avant de dormir","un conte lu aux enfants","un roman qu’on ne peut plus lâcher","un poème appris par cœur","un livre offert","une bibliothèque de quartier","une page lue chaque jour"],"q":["quel est le dernier livre que vous avez lu","préférez-vous les romans, les contes ou les livres pratiques","lisez-vous plutôt le soir ou la journée","quel livre conseilleriez-vous à un ami","aimez-vous la poésie","lisez-vous sur papier ou sur téléphone"],"t":["lisez dix pages chaque jour, c’est déjà beaucoup sur un an","offrez un livre à quelqu’un que vous aimez"]}},{"id":"jeux","kw":["jeu","jeux","jouer","ludo","awale","dames","echecs","playstation","console","jeux video","domino","puzzle","mots croises","quiz"],"remarks":["Les jeux de société rapprochent petits et grands.","L’awalé est un jeu de stratégie très ancien et très apprécié en Afrique.","Jouer, c’est aussi apprendre à gérer la victoire et la défaite.","Les échecs développent la patience et la réflexion.","Un petit jeu après une journée chargée est une bonne détente.","Les jeux vidéo, en quantité raisonnable, sont un loisir comme un autre."],"questions":["À quel jeu aimez-vous jouer ?","Vous jouez plutôt seul ou à plusieurs ?","Quel jeu vous rappelle votre enfance ?","Voulez-vous que je vous propose une devinette ?","Vous êtes bon joueur quand vous perdez ?","Quel jeu aimeriez-vous apprendre ?"],"related":["loisirs","amitie","enfants"],"gen":{"k":"good","s":["un jeu de société","une partie d’awalé","un jeu de cartes en famille","un puzzle fait ensemble","une partie d’échecs","un jeu de devinettes","un tournoi de dames","un jeu inventé par les enfants"],"q":["à quel jeu aimez-vous jouer","jouez-vous plutôt seul ou à plusieurs","quel jeu vous rappelle votre enfance","voulez-vous que je vous propose une devinette","êtes-vous bon joueur quand vous perdez","quel jeu aimeriez-vous apprendre"],"t":["jouez en famille une fois par semaine","apprenez un nouveau jeu à un enfant"]}},{"id":"ville","kw":["abidjan","ville","bruit","vie urbaine","banlieue","campagne","cocody","yopougon","immeuble","capitale"],"remarks":["Abidjan est une ville vivante, pleine d’énergie jour et nuit.","La vie en ville est rythmée, avec ses avantages et ses contraintes.","Chaque quartier a son ambiance et ses petites adresses.","La vie au village est plus calme, avec un autre rythme.","Les marchés sont le cœur de la vie d’un quartier.","En ville, un bon voisinage rend la vie bien plus douce."],"questions":["Vous êtes en ville ou au village en ce moment ?","Vous aimez le rythme de la ville ?","Quel est votre quartier préféré ?","Qu’est-ce que vous aimez le plus dans votre quartier ?","Vous préférez la ville ou la campagne ?","Quel endroit de la ville aimez-vous le plus ?"],"related":["transport","logement","voyage"],"gen":{"k":"neutral","s":["la vie en ville","un quartier animé","le bruit de la ville","le marché du coin","la vie au village","une grande ville pleine d’énergie","un immeuble avec ses voisins","la lumière du soir sur la ville"],"q":["êtes-vous en ville ou au village en ce moment","aimez-vous le rythme de la ville","quel est votre quartier préféré","qu’aimez-vous le plus dans votre quartier","préférez-vous la ville ou la campagne","quel endroit de la ville aimez-vous le plus"],"t":["découvrez un coin de votre ville que vous ne connaissez pas","saluez les commerçants de votre quartier"]}},{"id":"securite","kw":["securite","vol","voleur","danger","police","cambriolage","alarme","arnaque","agression","prudence","cadenas","peur de sortir"],"remarks":["La prudence au quotidien évite bien des soucis.","Ne partagez jamais vos codes secrets ou mots de passe.","Méfiez-vous des offres trop belles pour être vraies : ce sont souvent des arnaques.","Une bonne porte et un bon voisinage protègent mieux qu’on ne le pense.","En cas de danger immédiat, contactez les services de secours de votre pays.","Avant d’engager quelqu’un chez soi, il est prudent de demander des références."],"questions":["Il y a quelque chose qui vous inquiète en ce moment ?","Vous vous sentez en sécurité dans votre quartier ?","Vous avez déjà été confronté à une arnaque ?","Vous avez de bons voisins sur qui compter ?","Voulez-vous quelques conseils de prudence ?","Comment puis-je vous aider sur ce point ?"],"related":["logement","telephone","argent"],"gen":{"k":"effort","s":["la prudence au quotidien","une bonne serrure","un voisinage attentif","ne jamais partager ses codes","se méfier des offres trop belles","garder ses affaires à l’œil","demander des références avant d’engager quelqu’un","un numéro d’urgence bien noté"],"q":["y a-t-il quelque chose qui vous inquiète en ce moment","vous sentez-vous en sécurité dans votre quartier","avez-vous déjà été confronté à une arnaque","avez-vous de bons voisins sur qui compter","voulez-vous quelques conseils de prudence","comment puis-je vous aider sur ce point"],"t":["ne communiquez jamais vos codes ou mots de passe","en cas de danger immédiat, appelez les secours de votre pays"]}},{"id":"papiers","kw":["papier","papiers","document","documents","carte d identite","cni","passeport","extrait de naissance","mairie","administration","certificat","casier judiciaire","legalisation","photocopie"],"remarks":["Garder ses documents importants en copie, c’est une bonne habitude.","Pour les démarches administratives, il vaut mieux se renseigner auprès du service concerné.","Les délais varient souvent, il est prudent de s’y prendre à l’avance.","Un dossier bien rangé évite de perdre du temps.","Conservez toujours une copie numérique de vos papiers importants.","Vérifiez que les informations sur vos documents sont exactes."],"questions":["De quel document avez-vous besoin ?","Vous avez déjà commencé la démarche ?","Vous avez des copies de vos documents importants ?","Cela concerne un emploi ou une autre démarche ?","Voulez-vous que je vous aide à lister ce qu’il vous faut ?","Y a-t-il un délai à respecter ?"],"related":["travail","securite","voyage"],"gen":{"k":"effort","s":["un dossier bien rangé","une copie de ses papiers importants","faire une démarche à l’avance","vérifier ses informations sur un document","une pièce d’identité à jour","un classeur de documents","un rendez-vous administratif préparé","une photocopie de plus"],"q":["de quel document avez-vous besoin","avez-vous déjà commencé la démarche","avez-vous des copies de vos documents importants","cela concerne-t-il un emploi ou une autre démarche","voulez-vous que je vous aide à lister ce qu’il vous faut","y a-t-il un délai à respecter"],"t":["gardez une copie numérique de vos papiers importants","renseignez-vous auprès du service concerné avant de vous déplacer"]}},{"id":"loisirs","kw":["loisir","loisirs","weekend","week end","sortie","distraction","passe temps","ennui","ennuyer","sortir","pique nique","balade"],"remarks":["Un bon week-end, c’est un mélange de repos et de petites sorties.","S’accorder des loisirs aide à mieux supporter la semaine.","Les petites sorties entre amis coûtent peu et font beaucoup de bien.","Un nouveau passe-temps peut redonner de l’énergie.","S’ennuyer est parfois le début d’une bonne idée.","Une balade à pied, même courte, change les idées."],"questions":["Que faites-vous d’habitude le week-end ?","Quel loisir aimeriez-vous commencer ?","Vous préférez sortir ou rester chez vous ?","Qu’est-ce que vous avez fait de sympa récemment ?","Vous avez un projet de sortie bientôt ?","Avec qui aimez-vous passer votre temps libre ?"],"related":["amitie","musique","jeux"],"gen":{"k":"good","s":["un week-end tranquille","une sortie entre amis","une balade à pied","un nouveau passe-temps","un après-midi sans programme","un pique-nique en plein air","une soirée jeux","un moment de détente"],"q":["que faites-vous d’habitude le week-end","quel loisir aimeriez-vous commencer","préférez-vous sortir ou rester chez vous","qu’avez-vous fait de sympa récemment","avez-vous un projet de sortie bientôt","avec qui aimez-vous passer votre temps libre"],"t":["planifiez une petite sortie par semaine","essayez un loisir nouveau pendant un mois"]}},{"id":"sagesse","kw":["sagesse","destin","patience","bonheur","sens de la vie","philosophie","honnetete"],"remarks":["La patience est une force qu’on sous-estime souvent.","Le bonheur se trouve souvent dans les choses simples.","L’honnêteté est une valeur qui ouvre beaucoup de portes.","Ce qu’on donne aux autres revient souvent d’une manière ou d’une autre.","Le respect est la base de toute bonne relation.","Un bon conseil vaut parfois plus qu’un grand cadeau."],"questions":["Quelle valeur compte le plus pour vous ?","Qu’est-ce qui vous rend vraiment heureux ?","Quel conseil de vie vous a le plus aidé ?","Que diriez-vous à quelqu’un qui commence sa vie professionnelle ?","Quelle personne vous inspire le plus ?","Qu’est-ce que vous aimeriez transmettre autour de vous ?"],"related":["motivation","religion","souvenirs"],"gen":{"k":"good","s":["la patience","l’honnêteté","la gratitude","un bon conseil","le respect de chacun","la simplicité","la générosité","le courage tranquille"],"q":["quelle valeur compte le plus pour vous","qu’est-ce qui vous rend vraiment heureux","quel conseil de vie vous a le plus aidé","que diriez-vous à quelqu’un qui commence sa vie professionnelle","quelle personne vous inspire le plus","que souhaitez-vous transmettre autour de vous"],"t":["remerciez quelqu’un chaque jour pour un petit geste","prenez le temps d’écouter avant de juger"]}},{"id":"maison_entretien","kw":["menage","lessive","vaisselle","ranger","linge","repassage","poussiere","desinfecter","balai","serpillere","entretien de la maison","javel"],"remarks":["Un petit rangement chaque jour évite les grosses corvées.","Ne mélangez jamais l’eau de javel avec d’autres produits ménagers : cela peut dégager des gaz dangereux.","Aérer chaque jour la maison aide à garder un air sain.","Commencer par le haut et finir par le sol est une bonne méthode pour nettoyer.","Laver le linge à la bonne température protège les tissus.","Une maison bien tenue, c’est aussi un esprit plus tranquille."],"questions":["Vous préférez faire le ménage vous-même ou vous faire aider ?","Quelle tâche ménagère vous pèse le plus ?","Vous cherchez quelqu’un pour vous aider à la maison ?","Vous avez une astuce de nettoyage qui marche bien ?","Quel est votre jour de grand ménage ?","Voulez-vous que je prépare une demande pour trouver une aide à la maison ?"],"related":["logement","cuisine","education"],"gen":{"k":"effort","s":["un petit rangement chaque jour","aérer la maison","laver le linge à la bonne température","commencer par le haut pour nettoyer","une maison bien tenue","un ménage fait avec méthode","une vaisselle faite sans attendre","un grand ménage de saison"],"q":["préférez-vous faire le ménage vous-même ou vous faire aider","quelle tâche ménagère vous pèse le plus","cherchez-vous quelqu’un pour vous aider à la maison","avez-vous une astuce de nettoyage qui marche bien","quel est votre jour de grand ménage","voulez-vous que je prépare une demande pour trouver une aide à la maison"],"t":["ne mélangez jamais l’eau de javel avec d’autres produits ménagers","rangez cinq minutes chaque soir, cela évite les grosses corvées"]}},{"id":"sciences","kw":["etoile","etoiles","planete","planetes","lune","espace","science","sciences","univers","atome","dinosaure","volcan","mer","ocean"],"remarks":["L’univers est immense, et on en découvre un peu plus chaque année.","La science explique beaucoup de choses, mais pose aussi de nouvelles questions.","Un enfant curieux d’astronomie devient souvent un adulte curieux de tout.","La Terre est la seule planète connue à abriter la vie, pour l’instant.","Les océans couvrent la majeure partie de la surface de la Terre.","Observer le ciel étoilé est un spectacle gratuit et magnifique."],"questions":["Vous aimez regarder les étoiles ?","Quelle découverte scientifique vous fascine le plus ?","Vous étiez bon en sciences à l’école ?","Quelle planète vous intrigue le plus ?","Voulez-vous une petite anecdote scientifique ?","Vous aimez les documentaires sur la nature ?"],"related":["technologie","livres","ecole"],"gen":{"k":"neutral","s":["le ciel étoilé","une découverte scientifique","la curiosité d’un enfant pour les étoiles","un volcan en éruption","l’immensité des océans","la vie sur d’autres planètes","une expérience bien menée","un documentaire sur la nature"],"q":["aimez-vous regarder les étoiles","quelle découverte scientifique vous fascine le plus","étiez-vous bon en sciences à l’école","quelle planète vous intrigue le plus","voulez-vous une petite anecdote scientifique","aimez-vous les documentaires sur la nature"],"t":["observez le ciel une nuit sans nuages, loin des lumières","posez-vous une question par jour sur le monde, puis cherchez la réponse"]}},{"id":"souvenirs","kw":["enfance","souvenir","souvenirs","nostalgie","jeunesse","autrefois"],"remarks":["Les souvenirs d’enfance ont une saveur particulière.","La nostalgie nous rappelle ce qui a compté pour nous.","Se souvenir, c’est aussi garder vivants ceux qu’on aime.","Les photos anciennes racontent plus qu’on ne l’imagine.","Les jeux d’enfance restent souvent gravés pour toujours.","Raconter ses souvenirs est un beau cadeau pour les plus jeunes."],"questions":["Quel est votre plus beau souvenir d’enfance ?","À quoi jouiez-vous quand vous étiez petit(e) ?","Où avez-vous grandi ?","Quel plat ou quelle odeur vous rappelle votre enfance ?","Quelle personne a le plus marqué votre jeunesse ?","Quel souvenir aimeriez-vous revivre ?"],"related":["famille","parents","amitie"],"gen":{"k":"good","s":["un souvenir d’enfance","une chanson qui rappelle sa jeunesse","une vieille photo","un jeu d’autrefois","un plat qui a le goût de l’enfance","une histoire racontée par un aîné","un voyage inoubliable","un moment simple devenu précieux"],"q":["quel est votre plus beau souvenir d’enfance","à quoi jouiez-vous quand vous étiez petit","où avez-vous grandi","quel plat ou quelle odeur vous rappelle votre enfance","quelle personne a le plus marqué votre jeunesse","quel souvenir aimeriez-vous revivre"],"t":["notez un souvenir par semaine dans un carnet","racontez un souvenir à un enfant"]}},{"id":"bebe","kw":["nourrisson","biberon","couche","couches","berceau","allaitement","premiers pas","naissance","poussette","vaccin","pediatre","comptine","berceuse","enceinte","grossesse"],"remarks":[],"questions":[],"related":["enfants","famille","bien_etre"],"gen":{"k":"good","s":["le sommeil d’un bébé","le premier pas d’un enfant","une berceuse du soir","un câlin au réveil","le premier sourire d’un bébé","la routine du bain","prendre le bébé dans ses bras","le premier mot d’un petit"],"q":["y a-t-il un bébé dans votre entourage","quelle berceuse connaissez-vous","que faut-il pour bien endormir un bébé selon vous","qui s’occupe des tout-petits chez vous","quel souvenir gardez-vous des premiers mois d’un enfant","quel est votre petit rituel du soir"],"t":["gardez une routine simple pour le coucher","parlez au bébé même s’il ne répond pas encore","pour toute question de santé du bébé, demandez conseil à un pédiatre"]}},{"id":"ados","kw":["ado","adolescent","adolescence","college","lycee","lyceen","collegien","orientation"],"remarks":[],"questions":[],"related":["ecole","amitie","education"],"gen":{"k":"neutral","s":["l’adolescence","la vie au lycée","le choix d’une orientation","la première sortie sans les parents","un groupe d’amis au collège","la pression des examens","le besoin d’indépendance à quinze ans","une discussion franche entre parent et ado"],"q":["dans quelle classe êtes-vous","quelle matière vous plaît le plus","que voulez-vous faire plus tard","comment se passent vos journées au collège","qu’est-ce qui vous passionne en ce moment","quel conseil donneriez-vous à un ami"],"t":["parlez de vos projets avec une personne de confiance","notez ce que vous aimez vraiment, cela aide à s’orienter","prenez un moment de calme chaque jour, même court"]}},{"id":"seniors","kw":["retraite","aine","aines","anciens","vieillesse","vieillir","troisieme age","personnes agees"],"remarks":[],"questions":[],"related":["souvenirs","famille","sante"],"gen":{"k":"good","s":["le respect des aînés","la sagesse des anciens","une longue conversation avec un grand-parent","une promenade tranquille","la mémoire des anciens","un récit d’autrefois","une vie bien remplie","la retraite après des années de travail"],"q":["quel est votre plus beau souvenir de jeunesse","qu’aimez-vous faire de vos journées","comment se passe la retraite","qui vous rend visite en ce moment","quelle histoire aimeriez-vous raconter","quel conseil donneriez-vous aux plus jeunes"],"t":["marchez un peu chaque jour, à votre rythme","gardez le contact avec vos proches, même par un simple appel","racontez vos souvenirs, c’est un trésor pour les plus jeunes"]}},{"id":"nutrition","kw":["nutrition","vitamine","vitamines","fruit","fruits","legume","legumes","regime","equilibre","grignoter","sucre","sain"],"remarks":[],"questions":[],"related":["cuisine","sante","bien_etre"],"gen":{"k":"effort","s":["manger des fruits chaque jour","boire assez d’eau","un repas équilibré","le petit-déjeuner du matin","cuisiner avec des légumes frais","limiter le sucre","éviter de grignoter toute la journée","prendre le temps de bien mâcher"],"q":["mangez-vous des fruits tous les jours","buvez-vous assez d’eau","quel légume préférez-vous","prenez-vous un petit-déjeuner le matin","cuisinez-vous souvent des plats maison","quel fruit adorez-vous"],"t":["gardez une bouteille d’eau près de vous","ajoutez un légume à chaque repas","prenez le temps de manger sans écran"]}},{"id":"courses","kw":["courses","commissions","panier","epicerie","supermarche","liste de courses","denrees","marchand","marchande","marche","acheter","achat","solde","soldes"],"remarks":[],"questions":[],"related":["argent","cuisine","nutrition"],"gen":{"k":"effort","s":["faire la liste des courses","comparer les prix avant d’acheter","acheter de saison","le budget des courses","un bon marchandage","arriver tôt au marché","garder un peu de monnaie sur soi","préparer ses repas de la semaine"],"q":["faites-vous une liste avant d’aller au marché","où achetez-vous vos produits frais","quel produit a le plus augmenté selon vous","préférez-vous le marché ou le magasin","combien de temps passez-vous aux courses","qui fait les courses chez vous"],"t":["écrivez votre liste avant de sortir","ne faites pas les courses le ventre vide","comparez deux vendeurs avant d’acheter en grande quantité"]}},{"id":"bricolage","kw":["bricolage","bricoler","reparer","outil","outils","marteau","tournevis","perceuse","ampoule"],"remarks":[],"questions":[],"related":["maison_entretien","logement","auto"],"gen":{"k":"effort","s":["un petit bricolage du week-end","réparer soi-même un objet","choisir le bon outil","prendre les bonnes mesures","ranger son atelier","une réparation bien faite","apprendre à changer une ampoule","préparer son matériel avant de commencer"],"q":["aimez-vous bricoler","quelle réparation avez-vous réussie dernièrement","quel outil utilisez-vous le plus","qui bricole le mieux chez vous","que voudriez-vous apprendre à réparer","avez-vous un coin atelier"],"t":["mesurez deux fois avant de couper ou de percer","débranchez toujours un appareil avant de le réparer","rangez vos outils à leur place, vous gagnerez du temps"]}},{"id":"ecologie","kw":["ecologie","environnement","dechets","plastique","recyclage","arbre","arbres","pollution","proprete","reboisement","planter"],"remarks":[],"questions":[],"related":["nature","agriculture","ville"],"gen":{"k":"effort","s":["trier ses déchets","planter un arbre","réduire le plastique","garder son quartier propre","économiser l’eau","réutiliser un sac plutôt que d’en acheter un nouveau","un petit geste pour la planète","enseigner la propreté aux enfants"],"q":["faites-vous attention aux déchets","avez-vous déjà planté un arbre","que faites-vous pour garder votre quartier propre","comment économisez-vous l’eau","quel petit geste aimeriez-vous adopter","que pensez-vous des sacs plastiques"],"t":["gardez un sac réutilisable dans votre sac à main","ne jetez rien par terre, même un petit papier","arrosez les plantes avec l’eau de rinçage des légumes"]}},{"id":"medias","kw":["radio","journal","presse","actualite","actualites","reportage","emission","podcast"],"remarks":[],"questions":[],"related":["politique","telephone","livres"],"gen":{"k":"neutral","s":["écouter la radio le matin","suivre l’actualité","une émission du soir","un bon reportage","lire le journal","un podcast pendant le trajet","vérifier une information avant de la partager","la une du journal"],"q":["quelle radio écoutez-vous","suivez-vous l’actualité","quelle émission ne manquez-vous jamais","où vous informez-vous le plus souvent","préférez-vous lire ou écouter","avez-vous un podcast préféré"],"t":["vérifiez une information avec deux sources avant de la partager","limitez-vous à un ou deux moments d’actualité par jour","écoutez la radio pour vous tenir compagnie en travaillant"]}},{"id":"politesse","kw":["politesse","poli","polie","respect","savoir vivre","impoli","manieres","courtoisie"],"remarks":[],"questions":[],"related":["sagesse","amitie","voisinage"],"gen":{"k":"good","s":["un sourire en saluant","dire merci avec sincérité","le respect des autres","laisser passer une personne âgée","écouter sans couper la parole","une parole aimable","saluer ses voisins","demander poliment"],"q":["qui vous a appris la politesse","qu’est-ce qui vous agace chez les gens impolis","saluez-vous toujours vos voisins","quelle petite attention vous touche le plus","comment accueillez-vous un invité","quelle formule de politesse préférez-vous"],"t":["dites bonjour en premier, même si l’autre ne vous a pas vu","remerciez sincèrement, avec un regard et un sourire","écoutez jusqu’au bout avant de répondre"]}},{"id":"organisation","kw":["organisation","organiser","agenda","planning","ponctualite","ponctuel","programme","priorites","priorite","procrastination","tache","taches","emploi du temps"],"remarks":[],"questions":[],"related":["travail","motivation","routines"],"gen":{"k":"effort","s":["faire une liste de priorités","noter ses rendez-vous dans un agenda","se lever dix minutes plus tôt","préparer sa journée la veille","découper une grosse tâche en petites étapes","s’accorder une vraie pause","savoir dire non","garder un moment pour soi"],"q":["utilisez-vous un agenda","comment organisez-vous votre semaine","quelle tâche remettez-vous toujours à plus tard","êtes-vous plutôt ponctuel","quel moment de la journée est le plus efficace pour vous","que ferez-vous demain en premier"],"t":["écrivez trois priorités chaque matin","commencez par la tâche la plus pénible","prévoyez toujours dix minutes de marge entre deux rendez-vous"]}},{"id":"emotions","kw":["emotion","emotions","colere","peur","jalousie","honte","anxiete","angoisse","rancune","culpabilite","frustration","confiance","timide","timidite"],"remarks":[],"questions":[],"related":["tristesse","bien_etre","sagesse"],"gen":{"k":"care","s":["la colère","la peur","la timidité","la jalousie","la honte","la frustration","l’inquiétude","le trac avant un examen"],"q":["qu’est-ce qui vous met en colère","comment calmez-vous une grosse émotion","qu’est-ce qui vous fait peur","en parlez-vous à quelqu’un","que faites-vous quand ça ne va pas","quelle émotion ressentez-vous le plus souvent en ce moment"],"t":["respirez lentement trois fois avant de répondre quand vous êtes en colère","nommez votre émotion, cela aide déjà à l’apaiser","parlez à une personne de confiance plutôt que de tout garder"]}},{"id":"traditions","kw":["tradition","traditions","coutume","coutumes","masque","masques","conte africain","griot","danse traditionnelle","village","ancetres","patrimoine","rite"],"remarks":[],"questions":[],"related":["fetes","souvenirs","seniors"],"gen":{"k":"good","s":["une danse traditionnelle","le conte du soir","un vieux proverbe","la sagesse des ancêtres","le costume de cérémonie","la musique des tambours","un récit de griot","l’art de raconter une histoire"],"q":["quelle tradition aimez-vous le plus","connaissez-vous un conte de chez vous","qui vous a raconté les histoires du village","quelle danse traditionnelle connaissez-vous","quel proverbe vous accompagne","que souhaitez-vous transmettre aux plus jeunes"],"t":["demandez à un aîné de vous raconter une histoire du village","notez un proverbe que vous aimez et expliquez-le à un enfant","participez à une fête traditionnelle quand vous en avez l’occasion"]}},{"id":"arts","kw":["dessin","dessiner","sculpture","theatre","photographie","photo","poterie","artisanat","creatif","creative"],"remarks":[],"questions":[],"related":["musique","loisirs","enfants"],"gen":{"k":"good","s":["un dessin fait avec le cœur","une belle photo prise au bon moment","une pièce de théâtre","un objet d’artisanat fait main","la poterie","le plaisir de créer","un petit croquis dans un carnet","une sculpture en bois"],"q":["aimez-vous dessiner","quelle photo préférez-vous dans votre téléphone","avez-vous déjà fait du théâtre","quel objet artisanal aimeriez-vous fabriquer","qu’aimez-vous créer de vos mains","quel artiste admirez-vous"],"t":["gardez un petit carnet pour dessiner ou écrire quelques lignes","prenez une photo par jour d’un détail qui vous plaît","essayez une nouvelle activité créative sans chercher la perfection"]}},{"id":"nature","kw":["nature","foret","fleuve","riviere","montagne","lagune","savane","oiseaux","paysage","promenade","randonnee","coucher de soleil"],"remarks":[],"questions":[],"related":["ecologie","loisirs","voyage"],"gen":{"k":"good","s":["une promenade en forêt","le bruit d’une rivière","un coucher de soleil","le chant des oiseaux le matin","la fraîcheur d’un grand arbre","un paysage de savane","un bain à la lagune","le calme de la campagne"],"q":["aimez-vous les promenades dans la nature","quel est votre plus beau paysage","préférez-vous la forêt ou la mer","avez-vous un arbre préféré","quel animal aimeriez-vous croiser dans la nature","quand avez-vous vu un beau coucher de soleil"],"t":["sortez quinze minutes dehors, même en ville, pour respirer","emportez de l’eau et un chapeau pour les promenades","ne laissez aucun déchet derrière vous dans la nature"]}},{"id":"energie_eau","kw":["electricite","courant","facture","compteur","solaire","eau courante","lampe","pile"],"remarks":[],"questions":[],"related":["logement","ecologie","argent"],"gen":{"k":"effort","s":["éteindre la lumière en quittant une pièce","surveiller sa consommation d’eau","une facture bien comprise","débrancher les appareils inutilisés","une lampe solaire","économiser l’électricité","réparer un robinet qui goutte","garder de l’eau potable à la maison"],"q":["faites-vous attention à votre consommation","avez-vous une lampe solaire","comment vous éclairez-vous quand le courant coupe","que faites-vous pour économiser l’eau","comprenez-vous bien votre facture","quel appareil consomme le plus chez vous"],"t":["débranchez les chargeurs que vous n’utilisez pas","réparez vite un robinet qui goutte, cela fait de gros litres perdus","gardez une lampe de poche chargée à portée de main"]}},{"id":"formation","kw":["formation","apprentissage","apprenti","apprentie","qualification","competence","competences","cours du soir"],"remarks":[],"questions":[],"related":["ecole","travail","motivation"],"gen":{"k":"effort","s":["apprendre un métier avec un bon maître","suivre un cours du soir","un stage bien choisi","une nouvelle compétence","un certificat obtenu à force de travail","se former un peu chaque semaine","l’apprentissage sur le tas","un atelier pratique"],"q":["quel métier aimeriez-vous apprendre","avez-vous déjà suivi une formation","quelle compétence voulez-vous développer","qui pourrait vous former","préférez-vous apprendre en pratiquant ou en lisant","combien de temps pouvez-vous y consacrer chaque semaine"],"t":["choisissez un seul métier ou une seule compétence à la fois","demandez à un professionnel de vous montrer son travail","notez ce que vous apprenez chaque semaine"]}},{"id":"voisinage","kw":["voisinage","voisins","cour commune","vivre ensemble","entraide","solidarite"],"remarks":[],"questions":[],"related":["amitie","ville","politesse"],"gen":{"k":"good","s":["un bon voisin","l’entraide entre voisins","un bonjour échangé chaque matin","un service rendu sans rien attendre","une cour partagée dans la bonne humeur","un quartier solidaire","prêter un outil à un voisin","une fête de quartier"],"q":["connaissez-vous bien vos voisins","quel service un voisin vous a-t-il rendu","que faites-vous pour que le quartier reste agréable","participez-vous aux fêtes du quartier","y a-t-il une personne âgée à qui rendre visite près de chez vous","comment réglez-vous un désaccord entre voisins"],"t":["présentez-vous à vos nouveaux voisins avec un simple bonjour","proposez votre aide à un voisin âgé","réglez les petits désaccords par la discussion, calmement"]}},{"id":"routines","kw":["routine","habitude","habitudes","matin","reveil","coucher","soir","rituel","rituels","petit dejeuner","lundi","dimanche","samedi"],"remarks":[],"questions":[],"related":["organisation","bien_etre","plaisirs"],"gen":{"k":"effort","s":["une bonne routine du matin","un rituel avant de dormir","se lever à la même heure","un verre d’eau au réveil","préparer ses affaires la veille","dix minutes de calme avant de commencer la journée","une promenade après le repas","une habitude qui fait du bien"],"q":["comment commencez-vous votre matinée","avez-vous un rituel du soir","à quelle heure vous levez-vous d’habitude","quelle petite habitude vous fait du bien","que buvez-vous au réveil","quelle habitude aimeriez-vous changer"],"t":["gardez la même heure de lever, même le week-end","buvez un verre d’eau au réveil","préparez vos affaires la veille pour un matin plus calme"]}},{"id":"plaisirs","kw":["plaisir","plaisirs","gourmandise","sieste","cafe","the","glace","bain","massage","chocolat","douceur"],"remarks":[],"questions":[],"related":["bien_etre","loisirs","joie"],"gen":{"k":"good","s":["une sieste bien méritée","un bon café chaud","une glace par temps chaud","un bain tranquille","un morceau de chocolat","un fou rire entre amis","le premier rayon du matin","un coup de fil à un ami"],"q":["quel est votre petit plaisir du jour","préférez-vous le café ou le thé","quelle gourmandise vous fait craquer","quel moment de la journée préférez-vous","qu’avez-vous fait récemment rien que pour vous","quel plaisir simple vous fait sourire"],"t":["offrez-vous un petit plaisir chaque jour, même minuscule","savourez votre boisson chaude sans écran","notez trois bonnes choses de la journée avant de dormir"]}},{"id":"jardinage","kw":["plante","plantes","fleur","fleurs","potager","arroser","arrosage","jardinage","semis","engrais","compost"],"remarks":[],"questions":[],"related":["nature","agriculture","maison_entretien"],"gen":{"k":"effort","s":["un petit potager derrière la maison","l’arrosage du matin","un pied de tomate bien soigné","un bouquet de fleurs sur le balcon","une plante qu’on voit grandir","un semis qui lève","un coin de verdure à la maison","le plaisir de récolter ses propres légumes"],"q":["avez-vous des plantes chez vous","quelle plante aimez-vous le plus","cultivez-vous quelques légumes","quelle fleur préférez-vous","qui s’occupe des plantes chez vous","avez-vous déjà fait pousser quelque chose"],"t":["arrosez tôt le matin ou en fin de journée","commencez par une plante facile comme la menthe ou le basilic","gardez les épluchures de légumes pour faire du compost"]}},{"id":"entraide","kw":["benevole","benevolat","don","donner","rendre service","aider","association","bonne action","partage"],"remarks":[],"questions":[],"related":["voisinage","amitie","sagesse"],"gen":{"k":"good","s":["un coup de main à un voisin","une aide donnée sans rien attendre","un panier partagé avec une famille","une demi-journée de bénévolat","une cotisation entre amis pour un coup dur","un conseil offert à quelqu’un qui débute","une visite à une personne seule","un petit geste de solidarité"],"q":["aidez-vous parfois vos voisins","qui vous a aidé dans un moment difficile","avez-vous déjà fait du bénévolat","quel geste d’entraide vous a marqué","comment aimez-vous rendre service","avec qui partagez-vous vos bons plans"],"t":["proposez votre aide à quelqu’un cette semaine, même pour peu","prenez des nouvelles d’un voisin âgé","donnez ce que vous n’utilisez plus à quelqu’un qui en a besoin"]}},{"id":"conflits","kw":["dispute","disputer","conflit","malentendu","brouille","fache","facher","reconcilier","reconciliation","pardonner","prise de tete"],"remarks":[],"questions":[],"related":["amitie","emotions","famille"],"gen":{"k":"care","s":["une dispute avec un proche","un malentendu entre amis","une explication franche et calme","un pardon demandé sincèrement","une brouille qui dure","une discussion qui s’est mal passée","une réconciliation attendue","un désaccord entre collègues"],"q":["avez-vous pu en parler calmement","qu’est-ce qui vous a le plus blessé","que souhaitez-vous que l’autre comprenne","avez-vous envie de faire le premier pas","comment réagissez-vous d’habitude face à un désaccord","qui pourrait vous aider à apaiser les choses"],"t":["laissez retomber la colère avant d’en parler","dites ce que vous ressentez plutôt que ce que l’autre a mal fait","écoutez jusqu’au bout avant de répondre"]}},{"id":"decisions","kw":["decision","decider","choix","choisir","hesiter","hesitation","dilemme","indecis"],"remarks":[],"questions":[],"related":["motivation","sagesse","organisation"],"gen":{"k":"effort","s":["un choix difficile","une décision prise à tête reposée","une liste des avantages et des inconvénients","un avis demandé à une personne de confiance","un projet qu’on hésite à lancer","une hésitation qui dure","un oui ou un non donné à temps","un premier pas qui coûte"],"q":["qu’est-ce qui vous fait hésiter","qu’est-ce qui compte le plus dans ce choix","quel conseil attendez-vous","qu’est-ce qui vous attire dans chaque option","que feriez-vous si vous n’aviez pas peur","pour quand devez-vous décider"],"t":["écrivez les avantages et les inconvénients sur une feuille","demandez l’avis d’une personne de confiance, puis décidez vous-même","dormez dessus : une nuit éclaire souvent le choix"]}},{"id":"sorties","kw":["maquis","soiree","terrasse","boite de nuit","bar","centre commercial","parc","zoo","lagune"],"remarks":[],"questions":[],"related":["loisirs","amitie","ville"],"gen":{"k":"good","s":["une soirée au maquis avec des amis","un bon restaurant en famille","une sortie au cinéma","une promenade au bord de la lagune","un concert en plein air","un après-midi au parc","une glace en ville","un spectacle entre amis"],"q":["où aimez-vous sortir","avec qui sortez-vous le plus souvent","quel est votre endroit préféré en ville","préférez-vous les sorties calmes ou animées","quelle est votre dernière belle sortie","quel lieu aimeriez-vous découvrir"],"t":["choisissez un lieu simple et prévenez un proche de l’heure de retour","fixez un budget avant de sortir pour garder l’esprit tranquille","testez un endroit nouveau chaque mois"]}},{"id":"reseaux_sociaux","kw":["selfie","like","likes","abonne","abonnes","influenceur","influenceuse","story","publication","post","poster","reseaux sociaux","followers"],"remarks":[],"questions":[],"related":["telephone","technologie","amitie"],"gen":{"k":"neutral","s":["une photo partagée avec des amis","un message vu par beaucoup de monde","un fil d’actualité qui défile sans fin","une vidéo qui fait rire","un compte suivi par des milliers de personnes","un selfie pris au bon moment","une publication qui fait réagir","un groupe de discussion très animé"],"q":["quel réseau utilisez-vous le plus","combien de temps y passez-vous par jour","qu’aimez-vous y partager","quelle page aimez-vous suivre","vous arrive-t-il de faire une pause d’écran","qui vous y fait le plus rire"],"t":["fixez-vous une heure limite d’écran par jour","vérifiez une information avant de la partager","gardez vos mots de passe pour vous seul"]}}],"expert":[{"kw":["cv conseil","cv faire","cv ecrire","cv comment","curriculum"],"a":"Un bon CV tient sur une page. // Mettez vos coordonnées, vos expériences récentes, vos compétences et vos références. // Soyez clair, honnête et sans fautes.","follow":"candidat"},{"kw":["entretien embauche","entretien conseil","entretien preparer","entretien reussir","entretien travail"],"a":"Soyez ponctuel et présentez-vous avec une tenue propre et soignée. // Écoutez bien les questions et répondez simplement et honnêtement. // Montrez votre motivation et posez une ou deux questions sur le poste.","follow":"candidat"},{"kw":["trouver travail","trouver emploi","trouver boulot","decrocher emploi"],"a":"Dites clairement quel métier vous voulez et ce que vous savez faire. // Préparez vos références et un numéro WhatsApp actif. // Un dossier clair aide beaucoup les employeurs à vous choisir.","follow":"candidat"},{"kw":["choisir nounou","recruter nounou","engager nounou","embaucher nounou","bonne nounou"],"a":"Demandez des références et appelez les anciens employeurs. // Faites une période d’essai et parlez clairement des horaires et des tâches. // Observez surtout le sens des responsabilités et la douceur avec les enfants.","follow":"employeur"},{"kw":["choisir menagere","recruter menagere","engager menagere","embaucher menagere","choisir employe maison","recruter personnel maison"],"a":"Définissez par écrit les tâches, les horaires et les jours de repos. // Demandez des références et faites un essai de quelques jours. // Un accord clair dès le début évite la plupart des malentendus.","follow":"employeur"},{"kw":["salaire fixer","salaire combien","quel salaire","remuneration","salaire employe"],"a":"Le salaire dépend du poste, de l’expérience, des horaires et du lieu. // L’important est de le fixer clairement et par écrit avant de commencer. // Un conseiller peut vous orienter selon votre situation.","follow":"employeur"},{"kw":["contrat travail","periode essai","contrat ecrit","contrat employe"],"a":"Un accord écrit protège l’employeur comme l’employé. // Il précise les tâches, les horaires, le salaire et la durée d’essai. // Pour les détails légaux, renseignez-vous auprès des services du travail.","follow":""},{"kw":["documents emploi","papiers emploi","quels documents travail","pieces fournir","dossier emploi"],"a":"En général, on prépare une pièce d’identité, un contact joignable et des références. // Un CV simple et des attestations d’expérience sont un plus. // Chaque employeur peut demander des pièces différentes.","follow":"candidat"},{"kw":["references employe","verifier references","antecedents","confiance employe","verifier employe"],"a":"Appelez les anciens employeurs et posez des questions précises. // Faites un essai avant l’engagement définitif. // Gardez les objets de valeur en lieu sûr, par prudence.","follow":"employeur"},{"kw":["conseils menagere","metier menagere","devenir menagere"],"a":"Être ponctuelle, discrète et soigneuse est la base du métier. // Demandez dès le début les tâches attendues et les horaires. // Un travail bien fait amène souvent de nouveaux employeurs.","follow":"candidat"},{"kw":["devenir nounou","conseils nounou","metier nounou","garde enfants metier"],"a":"Une bonne nounou est patiente, attentive et fiable. // Ne laissez jamais un jeune enfant seul, surtout près de l’eau ou d’un escalier. // Parlez régulièrement avec les parents de la journée de l’enfant.","follow":"candidat"},{"kw":["devenir cuisinier","conseils cuisinier","metier cuisinier","hygiene cuisine"],"a":"L’hygiène est essentielle : mains propres, plan de travail net, aliments bien conservés. // Un bon cuisinier organise ses courses et évite le gaspillage. // Un menu simple bien exécuté vaut mieux qu’un menu compliqué raté.","follow":"candidat"},{"kw":["devenir gardien","conseils gardien","metier gardien","agent securite metier"],"a":"Un gardien fiable est vigilant, ponctuel et reste calme. // Notez ce qui se passe et prévenez vite en cas de souci. // Une bonne communication avec l’employeur est essentielle.","follow":"candidat"},{"kw":["devenir chauffeur","conseils chauffeur","metier chauffeur"],"a":"Un bon chauffeur respecte le code de la route et la ponctualité. // Un permis valide et un bon dossier de conduite rassurent l’employeur. // L’entretien du véhicule fait aussi partie du métier.","follow":"candidat"},{"kw":["conseils jardinier","metier jardinier","entretien jardin","arroser plantes","jardinage conseil"],"a":"Arrosez tôt le matin ou en fin de journée pour éviter l’évaporation. // Taillez avec des outils propres et bien affûtés. // Un jardin entretenu régulièrement demande moins d’effort qu’un jardin rattrapé.","follow":"service"},{"kw":["fuite eau","robinet fuit","plomberie conseil","tuyau fuite","canalisation"],"a":"En cas de fuite, fermez d’abord l’arrivée d’eau principale. // Épongez pour éviter les dégâts et prenez une photo. // Pour réparer proprement, mieux vaut un plombier.","follow":"service"},{"kw":["court circuit","panne courant","electricite securite","prise electrique","disjoncteur"],"a":"Coupez le courant avant toute intervention, et n’y touchez jamais avec les mains mouillées. // Ne bricolez pas les fils : faites appel à un électricien. // En cas de fumée ou d’odeur de brûlé, éloignez-vous et coupez le courant.","follow":"service"},{"kw":["peinture conseil","peindre mur","peinture maison","repeindre"],"a":"Protégez le sol et les meubles avant de commencer. // Nettoyez et poncez les murs pour une meilleure tenue. // Aérez bien la pièce pendant et après la peinture.","follow":"service"},{"kw":["devis prestation","devis conseil","payer prestataire","acompte","prix intervention"],"a":"Demandez un devis écrit avec le détail du travail et du prix. // Prévoyez seulement un acompte raisonnable, et le solde à la fin du travail. // Comparez deux ou trois offres avant de décider.","follow":"service"},{"kw":["organiser fete","organiser evenement","traiteur","evenement prestation","organiser mariage"],"a":"Fixez d’abord la date, le lieu, le nombre d’invités et le budget. // Réservez les prestataires assez tôt. // Gardez une marge pour les imprévus.","follow":"service"},{"kw":["demenagement conseil","demenager conseil","cartons","demenager aide"],"a":"Faites le tri avant d’emballer : moins à porter, moins à payer. // Étiquetez chaque carton par pièce. // Gardez à part les papiers et les objets de valeur.","follow":"service"},{"kw":["recruter vendeuse","engager vendeur","personnel boutique","recruter caissiere","recruter commerce"],"a":"Précisez les tâches, les horaires et l’expérience attendue. // Testez la personne quelques jours avant de l’engager. // Un vendeur aimable fait revenir les clients.","follow":"employeur"},{"kw":["arnaque emploi","faux recruteur","offre emploi suspecte","payer pour travail","frais recrutement"],"a":"Méfiez-vous des offres qui demandent de l’argent avant de commencer à travailler. // Vérifiez toujours l’identité de l’entreprise et le lieu de travail. // Ne donnez jamais vos codes bancaires ou secrets.","follow":""},{"kw":["fonctionnement placement","etapes dossier","comment placement","comment marche agence","comment fonctionne agence","comment marche shaman","comment fonctionne shaman","comment marche inscription","comment fonctionne inscription","comment marche recrutement","comment fonctionne recrutement","comment ca marche chez vous","comment fonctionne votre service","comment marche votre service"],"a":"Vous me donnez vos informations pour préparer votre dossier. // Un conseiller l’étudie et vous contacte sur WhatsApp. // Ensuite, on cherche la personne ou le poste qui correspond.","follow":""},{"kw":["delai placement","delai dossier","delai reponse","recevoir reponse dossier"],"a":"Le délai dépend de la demande et du profil recherché. // Un conseiller vous donnera une estimation après étude de votre dossier. // Un numéro WhatsApp actif accélère les choses.","follow":""},{"kw":["recrutement entreprise","recruter plusieurs","personnel entreprise","recruter ouvriers"],"a":"Dites-moi les postes, le nombre de personnes et le lieu. // Précisez les compétences et les horaires attendus. // Un conseiller vous proposera des profils adaptés.","follow":"employeur"},{"kw":["travail journalier","temps partiel","ponctuel menage","aide quelques heures"],"a":"On peut chercher une aide à temps plein, à temps partiel ou à la journée. // Précisez les jours et les heures qui vous conviennent. // Plus la demande est claire, plus le choix est rapide.","follow":"employeur"},{"kw":["loge non loge","personnel loge","employe loge","hebergement employe"],"a":"Précisez si la personne doit être logée ou non. // Cela change beaucoup les conditions et le choix des candidats. // Dites-le clairement dès le début.","follow":"employeur"},{"kw":["job etudiant","petit boulot","job vacances","travail etudiant"],"a":"Il existe des petits travaux flexibles compatibles avec les études. // Précisez vos horaires libres et votre commune. // Un dossier clair vous fait gagner du temps.","follow":"candidat"},{"kw":["changer metier","reconversion","nouveau metier","apprendre metier"],"a":"Changer de métier demande de la préparation, mais c’est possible. // Listez ce que vous savez déjà faire et ce que vous voulez apprendre. // Une formation courte peut suffire pour un nouveau départ.","follow":"candidat"},{"kw":["aide personnes agees","garde malade","aide domicile","garde personne agee"],"a":"Une aide à domicile demande patience, douceur et fiabilité. // Précisez les besoins : toilette, repas, compagnie, horaires. // Une période d’essai permet de vérifier que le courant passe.","follow":"employeur"},{"kw":["lessive conseil","repassage conseil","laver linge","tache vetement","enlever tache"],"a":"Traitez les taches vite, avec de l’eau froide pour commencer. // Triez le linge par couleur avant de laver. // Vérifiez toujours l’étiquette d’entretien des vêtements.","follow":""},{"kw":["nettoyer cuisine","nettoyer salle bain","astuce menage","produit menage","desinfecter maison"],"a":"Commencez par dépoussiérer en haut, puis nettoyez le sol en dernier. // Ne mélangez jamais deux produits ménagers, surtout avec de l’eau de javel. // Rincez bien et aérez la pièce.","follow":"service"},{"kw":["conservation aliments","conserver nourriture","frigo conseil","aliments perimes"],"a":"Mettez les aliments cuits au frais rapidement après le repas. // Ne remettez jamais au frigo un plat resté longtemps à température ambiante. // Chauffez bien les restes avant de les manger.","follow":""},{"kw":["securite enfant","bebe securite","enfant danger maison","accident domestique"],"a":"Gardez les produits ménagers et les médicaments hors de portée des enfants. // Surveillez toujours un jeune enfant près de l’eau, d’un escalier ou d’une cuisine. // Protégez les prises et fermez les portes dangereuses.","follow":""},{"kw":["lettre motivation","lettre candidature","motivation ecrire"],"a":"Une bonne lettre de motivation est courte : une page au maximum. // Dites qui vous êtes, pourquoi ce poste vous intéresse et ce que vous apportez. // Terminez poliment et relisez-la pour éviter les fautes.","follow":"candidat"},{"kw":["preparer entretien","reussir entretien","questions entretien","entretien reussir"],"a":"Renseignez-vous d’abord sur l’entreprise et le poste. // Préparez trois exemples concrets de ce que vous savez faire. // Arrivez à l’heure, souriez, parlez clairement et posez une question à la fin.","follow":"candidat"},{"kw":["negocier salaire","augmentation salaire","demander augmentation"],"a":"Préparez vos arguments : résultats, responsabilités et ancienneté. // Demandez un rendez-vous calme avec votre responsable. // Annoncez un chiffre raisonnable et restez courtois, même en cas de refus.","follow":"candidat"},{"kw":["cv sans experience","premier emploi","debutant emploi","jeune diplome"],"a":"Sans expérience, mettez en avant votre formation et vos stages. // Ajoutez vos qualités : sérieux, ponctualité, envie d’apprendre. // Les petits travaux et le bénévolat comptent aussi.","follow":"candidat"},{"kw":["tenue entretien","habit entretien","habiller entretien"],"a":"Choisissez une tenue propre, simple et adaptée au poste. // Mieux vaut sobre et soignée que voyante. // Pensez aussi à vos chaussures et à votre hygiène.","follow":"candidat"},{"kw":["quel metier","choisir metier","orientation scolaire","quelle filiere"],"a":"Commencez par ce que vous aimez faire et ce que vous faites bien. // Renseignez-vous sur les débouchés et les formations. // Parlez à des gens qui font ce métier : c’est le meilleur conseil.","follow":"candidat"},{"kw":["recruter chauffeur","engager chauffeur","choisir chauffeur"],"a":"Vérifiez le permis de conduire et son ancienneté. // Demandez des références et faites un essai de conduite. // Fixez par écrit les horaires, les trajets et le salaire.","follow":"employeur"},{"kw":["recruter gardien","engager gardien","choisir gardien"],"a":"Cherchez une personne sérieuse, ponctuelle et de confiance. // Demandez des références et une pièce d’identité. // Précisez bien les horaires de garde et les consignes.","follow":"employeur"},{"kw":["recruter cuisinier","engager cuisinier","choisir cuisinier"],"a":"Faites un essai : demandez un plat simple. // Observez l’hygiène et l’organisation de la cuisine. // Discutez à l’avance des goûts, des horaires et du salaire.","follow":"employeur"},{"kw":["recruter jardinier","engager jardinier","choisir jardinier"],"a":"Précisez les tâches : tonte, arrosage, taille, entretien. // Demandez des références ou des photos de jardins entretenus. // Fixez la fréquence des passages et le prix.","follow":"employeur"},{"kw":["recruter comptable","engager comptable","recruter secretaire","engager secretaire"],"a":"Définissez les tâches principales du poste. // Vérifiez le diplôme, l’expérience et les références. // Prévoyez un petit test pratique pendant l’entretien.","follow":"employeur"},{"kw":["questions candidat","poser candidat","interroger candidat"],"a":"Demandez son parcours et ses expériences récentes. // Posez des questions pratiques : « Que feriez-vous dans telle situation ? » // Parlez des horaires, du salaire et de la disponibilité.","follow":"employeur"},{"kw":["fiche poste","description poste","offre emploi rediger"],"a":"Indiquez le titre du poste et les tâches principales. // Précisez les qualités, l’expérience, le lieu, les horaires et le salaire. // Gardez un texte court et clair.","follow":"employeur"},{"kw":["integrer employe","accueillir employe","nouvel employe"],"a":"Présentez-le à l’équipe dès le premier jour. // Expliquez clairement ses tâches et vos attentes. // Faites un point après une semaine pour ajuster.","follow":"employeur"},{"kw":["motiver employe","motivation equipe","fideliser employe"],"a":"Un salaire payé à temps est la base de la confiance. // Dites merci et valorisez le bon travail. // Écoutez l’équipe et expliquez les décisions.","follow":"employeur"},{"kw":["conflit employe","probleme employe","employe retard","employe absent"],"a":"Parlez calmement avec la personne, en privé. // Rappelez les règles et écoutez ses raisons. // Notez ce qui est décidé et faites un suivi.","follow":"employeur"},{"kw":["creer entreprise","ouvrir entreprise","monter entreprise","lancer entreprise"],"a":"Commencez par une idée simple et un besoin réel de clients. // Estimez vos dépenses, vos prix et le chiffre d’affaires visé. // Ensuite, faites les démarches pour déclarer l’activité.","follow":""},{"kw":["business plan","plan affaires","etude marche"],"a":"Un business plan présente votre idée, vos clients, vos concurrents et vos prix. // Ajoutez vos dépenses, vos revenus prévus et l’argent de départ. // Quelques pages claires suffisent.","follow":""},{"kw":["fideliser client","attirer client","trouver client","prospecter"],"a":"Un client satisfait en amène d’autres : soignez le service. // Soyez présent sur WhatsApp et les réseaux avec de vraies photos. // Demandez toujours un avis et gardez le contact.","follow":""},{"kw":["vendre whatsapp","whatsapp business","vendre reseaux sociaux"],"a":"Créez un profil clair avec photo, description et horaires. // Publiez régulièrement des photos nettes avec les prix. // Répondez vite et poliment.","follow":""},{"kw":["rediger facture","faire facture","mentions facture"],"a":"Une facture indique : votre identité, celle du client, la date et un numéro. // Elle détaille les produits ou services, les prix et le total. // Précisez les conditions de paiement.","follow":""},{"kw":["organiser journee","gerer temps","productivite"],"a":"Notez chaque matin trois tâches importantes. // Commencez par la plus difficile. // Faites de courtes pauses et coupez les distractions.","follow":""},{"kw":["gerer budget","faire budget","economiser argent","epargne"],"a":"Notez vos revenus et vos dépenses du mois. // Mettez de côté une petite part dès que vous êtes payé. // Réduisez d’abord les dépenses inutiles.","follow":""},{"kw":["confiance soi","gerer stress","timidite","parler public"],"a":"Préparez-vous bien : c’est la meilleure façon de se rassurer. // Respirez lentement avant de parler. // Entraînez-vous devant un proche, un peu chaque jour.","follow":""},{"kw":["apprendre anglais","apprendre langue","progresser anglais"],"a":"Pratiquez un peu chaque jour plutôt que beaucoup une fois. // Écoutez des chansons ou des vidéos et répétez à voix haute. // Parlez avec quelqu’un dès que possible.","follow":""},{"kw":["rester forme","faire sport","bouger"],"a":"Marchez 30 minutes par jour si vous le pouvez. // Buvez de l’eau et dormez suffisamment. // Commencez doucement, puis augmentez petit à petit.","follow":""},{"kw":["mieux dormir","dormir mal","insomnie"],"a":"Couchez-vous et levez-vous à heure régulière. // Évitez les écrans et le café en fin de journée. // Si le problème dure, parlez-en à un médecin.","follow":""},{"kw":["ecrire mail professionnel","rediger email","message professionnel"],"a":"Mettez un objet clair et une formule de politesse. // Allez droit au but en quelques phrases courtes. // Relisez avant d’envoyer.","follow":""}],"qa":[{"k":"capitale france","a":"La capitale est Paris."},{"k":"capitale senegal","a":"La capitale est Dakar."},{"k":"capitale mali","a":"La capitale est Bamako."},{"k":"capitale burkina faso","a":"La capitale est Ouagadougou."},{"k":"capitale ghana","a":"La capitale est Accra."},{"k":"capitale nigeria","a":"La capitale est Abuja."},{"k":"capitale togo","a":"La capitale est Lomé."},{"k":"capitale guinee","a":"La capitale est Conakry."},{"k":"capitale cameroun","a":"La capitale est Yaoundé."},{"k":"capitale gabon","a":"La capitale est Libreville."},{"k":"capitale rdc","a":"La capitale est Kinshasa."},{"k":"capitale republique democratique du congo","a":"La capitale est Kinshasa."},{"k":"capitale congo brazzaville","a":"La capitale est Brazzaville."},{"k":"capitale maroc","a":"La capitale est Rabat."},{"k":"capitale algerie","a":"La capitale est Alger."},{"k":"capitale tunisie","a":"La capitale est Tunis."},{"k":"capitale egypte","a":"La capitale est Le Caire."},{"k":"capitale kenya","a":"La capitale est Nairobi."},{"k":"capitale ethiopie","a":"La capitale est Addis-Abeba."},{"k":"capitale niger","a":"La capitale est Niamey."},{"k":"capitale tchad","a":"La capitale est N’Djamena."},{"k":"capitale liberia","a":"La capitale est Monrovia."},{"k":"capitale sierra leone","a":"La capitale est Freetown."},{"k":"capitale mauritanie","a":"La capitale est Nouakchott."},{"k":"capitale madagascar","a":"La capitale est Antananarivo."},{"k":"capitale rwanda","a":"La capitale est Kigali."},{"k":"capitale angola","a":"La capitale est Luanda."},{"k":"capitale ouganda","a":"La capitale est Kampala."},{"k":"capitale etats unis","a":"La capitale est Washington."},{"k":"capitale usa","a":"La capitale est Washington."},{"k":"capitale canada","a":"La capitale est Ottawa."},{"k":"capitale bresil","a":"La capitale est Brasilia."},{"k":"capitale argentine","a":"La capitale est Buenos Aires."},{"k":"capitale chine","a":"La capitale est Pékin."},{"k":"capitale japon","a":"La capitale est Tokyo."},{"k":"capitale inde","a":"La capitale est New Delhi."},{"k":"capitale royaume uni","a":"La capitale est Londres."},{"k":"capitale angleterre","a":"La capitale est Londres."},{"k":"capitale allemagne","a":"La capitale est Berlin."},{"k":"capitale espagne","a":"La capitale est Madrid."},{"k":"capitale italie","a":"La capitale est Rome."},{"k":"capitale belgique","a":"La capitale est Bruxelles."},{"k":"capitale portugal","a":"La capitale est Lisbonne."},{"k":"capitale russie","a":"La capitale est Moscou."},{"k":"capitale turquie","a":"La capitale est Ankara."},{"k":"capitale arabie saoudite","a":"La capitale est Riyad."},{"k":"capitale australie","a":"La capitale est Canberra."},{"k":"capitale mexique","a":"La capitale est Mexico."},{"k":"capitale gambie","a":"La capitale est Banjul."},{"k":"capitale guinee bissau","a":"La capitale est Bissau."},{"k":"capitale cap vert","a":"La capitale est Praia."},{"k":"capitale zambie","a":"La capitale est Lusaka."},{"k":"capitale zimbabwe","a":"La capitale est Harare."},{"k":"capitale mozambique","a":"La capitale est Maputo."},{"k":"capitale namibie","a":"La capitale est Windhoek."},{"k":"capitale botswana","a":"La capitale est Gaborone."},{"k":"capitale burundi","a":"La capitale est Gitega."},{"k":"capitale centrafrique","a":"La capitale est Bangui."},{"k":"capitale djibouti","a":"La capitale est Djibouti."},{"k":"capitale somalie","a":"La capitale est Mogadiscio."},{"k":"capitale soudan","a":"La capitale est Khartoum."},{"k":"capitale libye","a":"La capitale est Tripoli."},{"k":"capitale grece","a":"La capitale est Athènes."},{"k":"capitale pologne","a":"La capitale est Varsovie."},{"k":"capitale suede","a":"La capitale est Stockholm."},{"k":"capitale norvege","a":"La capitale est Oslo."},{"k":"capitale irlande","a":"La capitale est Dublin."},{"k":"capitale autriche","a":"La capitale de l’Autriche est Vienne."},{"k":"capitale coree du sud","a":"La capitale est Séoul."},{"k":"capitale indonesie","a":"La capitale est Jakarta."},{"k":"capitale pakistan","a":"La capitale est Islamabad."},{"k":"capitale iran","a":"La capitale est Téhéran."},{"k":"capitale irak","a":"La capitale est Bagdad."},{"k":"capitale israel","a":"La capitale est Jérusalem."},{"k":"capitale liban","a":"La capitale est Beyrouth."},{"k":"capitale cuba","a":"La capitale est La Havane."},{"k":"capitale colombie","a":"La capitale est Bogota."},{"k":"capitale chili","a":"La capitale est Santiago."},{"k":"capitale perou","a":"La capitale est Lima."},{"k":"capitale cote ivoire","a":"Yamoussoukro est la capitale politique et Abidjan la capitale économique."},{"k":"capitale benin","a":"Porto-Novo est la capitale officielle, et le gouvernement siège à Cotonou."},{"k":"capitale afrique sud","a":"L’Afrique du Sud a trois capitales : Pretoria, Le Cap et Bloemfontein."},{"k":"capitale tanzanie","a":"Dodoma est la capitale officielle ; Dar es Salam est la plus grande ville."},{"k":"capitale suisse","a":"Berne est la ville fédérale de la Suisse."},{"k":"capitale congo","a":"Brazzaville pour la République du Congo, Kinshasa pour la RDC."},{"k":"devise cote ivoire","a":"La devise de la Côte d’Ivoire est « Union, Discipline, Travail »."},{"k":"independance cote ivoire","a":"La Côte d’Ivoire est devenue indépendante le 7 août 1960."},{"k":"premier president cote ivoire","a":"Félix Houphouët-Boigny fut le premier président de la Côte d’Ivoire."},{"k":"monnaie cote ivoire","a":"La monnaie est le franc CFA (XOF)."},{"k":"langue officielle cote ivoire","a":"La langue officielle est le français."},{"k":"fete nationale cote ivoire","a":"La fête nationale est célébrée le 7 août."},{"k":"nombre planetes","a":"Le système solaire compte huit planètes."},{"k":"plus grande planete","a":"Jupiter est la plus grande planète du système solaire."},{"k":"plus grand ocean","a":"L’océan Pacifique est le plus grand océan."},{"k":"plus haute montagne","a":"L’Everest est la plus haute montagne du monde."},{"k":"plus long fleuve","a":"Le Nil et l’Amazone se disputent ce titre selon la façon de mesurer."},{"k":"plus grand desert chaud","a":"Le Sahara est le plus grand désert chaud du monde."},{"k":"nombre continents","a":"On compte généralement cinq à sept continents, selon le modèle utilisé."},{"k":"nombre jours annee","a":"Une année compte 365 jours, et 366 les années bissextiles."},{"k":"nombre jours semaine","a":"Une semaine compte sept jours."},{"k":"nombre mois annee","a":"Il y a douze mois dans une année."},{"k":"eau bout temperature","a":"L’eau bout à 100 °C au niveau de la mer."},{"k":"valeur pi","a":"Pi vaut environ 3,14."},{"k":"nombre os corps","a":"Un adulte a en général 206 os."},{"k":"nombre dents adulte","a":"Un adulte a généralement 32 dents."},{"k":"nombre joueurs football equipe","a":"Une équipe de football compte onze joueurs sur le terrain."},{"k":"coupe monde frequence","a":"La Coupe du monde de football a lieu tous les quatre ans."},{"k":"jeux olympiques frequence","a":"Les Jeux olympiques d’été ont lieu tous les quatre ans."},{"k":"inventeur telephone","a":"On cite souvent Alexander Graham Bell pour l’invention du téléphone."},{"k":"inventeur ampoule","a":"On cite Thomas Edison, même si plusieurs inventeurs ont contribué à l’ampoule."},{"k":"decouverte amerique","a":"Christophe Colomb est arrivé en Amérique en 1492, mais des peuples y vivaient déjà depuis très longtemps."},{"k":"soleil etoile","a":"Oui, le Soleil est une étoile."},{"k":"lune satellite","a":"La Lune est le satellite naturel de la Terre."},{"k":"vitesse lumiere","a":"La lumière voyage à environ 300 000 kilomètres par seconde."},{"k":"formule eau","a":"La formule de l’eau est H2O."},{"k":"minutes heure","a":"Il y a 60 minutes dans une heure."},{"k":"secondes minute","a":"Il y a 60 secondes dans une minute."},{"k":"heures jour","a":"Il y a 24 heures dans une journée."},{"k":"metres kilometre","a":"Un kilomètre fait 1 000 mètres."},{"k":"centimetres metre","a":"Un mètre fait 100 centimètres."},{"k":"grammes kilo","a":"Un kilo fait 1 000 grammes."},{"k":"plus grand pays","a":"La Russie est le plus grand pays du monde par la superficie."},{"k":"plus petit pays","a":"Le Vatican est le plus petit pays du monde."},{"k":"premier homme lune","a":"Neil Armstrong a marché sur la Lune en 1969."},{"k":"plus grand animal","a":"La baleine bleue est le plus grand animal connu."},{"k":"animal plus rapide","a":"Le guépard est le plus rapide des animaux terrestres."},{"k":"pattes araignee","a":"Une araignée a huit pattes."},{"k":"couleurs arc ciel","a":"L’arc-en-ciel compte sept couleurs."},{"k":"plus grand continent","a":"L’Asie est le plus grand continent."},{"k":"cote ivoire cacao","a":"La Côte d’Ivoire est l’un des plus grands producteurs de cacao du monde."},{"k":"capitale pays bas","a":"La capitale des Pays-Bas est Amsterdam."},{"k":"capitale danemark","a":"La capitale du Danemark est Copenhague."},{"k":"capitale finlande","a":"La capitale de la Finlande est Helsinki."},{"k":"capitale ukraine","a":"La capitale de l’Ukraine est Kiev (Kyiv)."},{"k":"capitale roumanie","a":"La capitale de la Roumanie est Bucarest."},{"k":"capitale hongrie","a":"La capitale de la Hongrie est Budapest."},{"k":"capitale republique tcheque","a":"La capitale de la République tchèque est Prague."},{"k":"capitale bulgarie","a":"La capitale de la Bulgarie est Sofia."},{"k":"capitale serbie","a":"La capitale de la Serbie est Belgrade."},{"k":"capitale croatie","a":"La capitale de la Croatie est Zagreb."},{"k":"capitale islande","a":"La capitale de l’Islande est Reykjavik."},{"k":"capitale luxembourg","a":"La capitale du Luxembourg est Luxembourg."},{"k":"capitale belarus","a":"La capitale de la Biélorussie est Minsk."},{"k":"capitale coree nord","a":"La capitale de la Corée du Nord est Pyongyang."},{"k":"capitale vietnam","a":"La capitale du Vietnam est Hanoï."},{"k":"capitale thailande","a":"La capitale de la Thaïlande est Bangkok."},{"k":"capitale philippines","a":"La capitale des Philippines est Manille."},{"k":"capitale malaisie","a":"La capitale de la Malaisie est Kuala Lumpur."},{"k":"capitale bangladesh","a":"La capitale du Bangladesh est Dacca."},{"k":"capitale jordanie","a":"La capitale de la Jordanie est Amman."},{"k":"capitale syrie","a":"La capitale de la Syrie est Damas."},{"k":"capitale qatar","a":"La capitale du Qatar est Doha."},{"k":"capitale emirats arabes unis","a":"La capitale des Émirats arabes unis est Abou Dabi."},{"k":"capitale koweit","a":"La capitale du Koweït est Koweït."},{"k":"capitale afghanistan","a":"La capitale de l’Afghanistan est Kaboul."},{"k":"capitale nepal","a":"La capitale du Népal est Katmandou."},{"k":"capitale kazakhstan","a":"La capitale du Kazakhstan est Astana."},{"k":"capitale singapour","a":"La capitale de Singapour est Singapour."},{"k":"capitale cambodge","a":"La capitale du Cambodge est Phnom Penh."},{"k":"capitale laos","a":"La capitale du Laos est Vientiane."},{"k":"capitale mongolie","a":"La capitale de la Mongolie est Oulan-Bator."},{"k":"capitale venezuela","a":"La capitale du Venezuela est Caracas."},{"k":"capitale equateur","a":"La capitale de l’Équateur est Quito."},{"k":"capitale uruguay","a":"La capitale de l’Uruguay est Montevideo."},{"k":"capitale paraguay","a":"La capitale du Paraguay est Asunción."},{"k":"capitale haiti","a":"La capitale d’Haïti est Port-au-Prince."},{"k":"capitale republique dominicaine","a":"La capitale de la République dominicaine est Saint-Domingue."},{"k":"capitale jamaique","a":"La capitale de la Jamaïque est Kingston."},{"k":"capitale panama","a":"La capitale du Panama est Panama."},{"k":"capitale costa rica","a":"La capitale du Costa Rica est San José."},{"k":"capitale guatemala","a":"La capitale du Guatemala est Guatemala."},{"k":"capitale nouvelle zelande","a":"La capitale de la Nouvelle-Zélande est Wellington."},{"k":"capitale fidji","a":"La capitale des Fidji est Suva."},{"k":"capitale soudan sud","a":"La capitale du Soudan du Sud est Djouba."},{"k":"capitale erythree","a":"La capitale de l’Érythrée est Asmara."},{"k":"capitale malawi","a":"La capitale du Malawi est Lilongwe."},{"k":"capitale lesotho","a":"La capitale du Lesotho est Maseru."},{"k":"capitale eswatini swaziland","a":"La capitale de l’Eswatini est Mbabane."},{"k":"capitale comores","a":"La capitale des Comores est Moroni."},{"k":"capitale maurice","a":"La capitale de Maurice est Port-Louis."},{"k":"capitale seychelles","a":"La capitale des Seychelles est Victoria."},{"k":"capitale guinee equatoriale","a":"La capitale de la Guinée équatoriale est Malabo."},{"k":"capitale sao tome","a":"La capitale de Sao Tomé-et-Principe est Sao Tomé."},{"k":"capitale hollande","a":"La capitale des Pays-Bas est Amsterdam."},{"k":"capitale afrique sud pretoria","a":"L’Afrique du Sud a trois capitales : Pretoria (administrative), Le Cap (législative) et Bloemfontein (judiciaire)."},{"k":"capitale benin porto novo cotonou","a":"La capitale officielle du Bénin est Porto-Novo ; Cotonou est la ville où siège le gouvernement."},{"k":"superficie cote ivoire","a":"La Côte d’Ivoire couvre environ 322 000 km²."},{"k":"population cote ivoire","a":"La Côte d’Ivoire compte près de 30 millions d’habitants."},{"k":"habitants abidjan","a":"Abidjan compte plusieurs millions d’habitants, c’est la plus grande ville du pays."},{"k":"plus grande ville cote ivoire","a":"La plus grande ville de Côte d’Ivoire est Abidjan."},{"k":"drapeau cote ivoire couleurs","a":"Le drapeau ivoirien est orange, blanc et vert."},{"k":"hymne cote ivoire","a":"L’hymne national ivoirien s’appelle « L’Abidjanaise »."},{"k":"can cote ivoire victoires","a":"La Côte d’Ivoire a remporté la Coupe d’Afrique des Nations en 1992, en 2015 et en 2023."},{"k":"pays voisins cote ivoire","a":"La Côte d’Ivoire est voisine du Liberia, de la Guinée, du Mali, du Burkina Faso et du Ghana."},{"k":"ocean cote ivoire golfe guinee","a":"La Côte d’Ivoire est bordée par l’océan Atlantique, dans le golfe de Guinée."},{"k":"plus haute montagne monde everest","a":"Le mont Everest, avec environ 8 849 mètres."},{"k":"nombre pays afrique","a":"L’Afrique compte 54 pays."},{"k":"distance terre soleil","a":"La Terre est à environ 150 millions de kilomètres du Soleil."},{"k":"distance terre lune","a":"La Lune est à environ 384 000 kilomètres de la Terre."},{"k":"planete plus proche soleil","a":"C’est Mercure."},{"k":"temps lumiere soleil terre","a":"La lumière du Soleil met environ 8 minutes pour atteindre la Terre."},{"k":"congelation eau temperature","a":"L’eau gèle à 0 °C."},{"k":"gaz air plus present","a":"L’azote : il représente environ 78 % de l’air."},{"k":"pourcentage eau corps humain","a":"L’eau représente environ 60 % du corps d’un adulte."},{"k":"litres sang adulte","a":"Un adulte a environ 5 litres de sang."},{"k":"annee bissextile","a":"Une année bissextile a 366 jours et revient en général tous les 4 ans."},{"k":"temperature normale corps","a":"La température normale du corps est d’environ 37 °C."},{"k":"fievre temperature","a":"On parle de fièvre au-delà de 38 °C environ. Si elle persiste, consultez un médecin."},{"k":"heures sommeil adulte","a":"Un adulte a généralement besoin de 7 à 9 heures de sommeil par nuit."},{"k":"eau boire jour","a":"En général, environ 1,5 litre d’eau par jour, davantage s’il fait chaud ou en cas d’effort."},{"k":"animal terre plus rapide","a":"Le guépard, qui peut dépasser 100 km/h sur de courtes distances."},{"k":"revolution francaise date","a":"La Révolution française a commencé en 1789."},{"k":"premiere guerre mondiale dates","a":"La Première Guerre mondiale a eu lieu de 1914 à 1918."},{"k":"seconde guerre mondiale dates","a":"La Seconde Guerre mondiale a eu lieu de 1939 à 1945."},{"k":"premier homme lune annee","a":"Neil Armstrong a marché sur la Lune en 1969."},{"k":"liberation mandela date","a":"Nelson Mandela a été libéré le 11 février 1990."},{"k":"premier pays afrique noire independant","a":"Le Ghana, en 1957, est le premier pays d’Afrique subsaharienne devenu indépendant."},{"k":"chute mur berlin","a":"Le mur de Berlin est tombé en 1989."},{"k":"independance etats unis date","a":"Les États-Unis ont proclamé leur indépendance le 4 juillet 1776."},{"k":"creation onu","a":"L’ONU a été créée en 1945."},{"k":"creation union africaine","a":"L’Union africaine a été créée en 2002, elle a succédé à l’OUA fondée en 1963."},{"k":"inventeur imprimerie","a":"Johannes Gutenberg, vers 1450."},{"k":"inventeur avion","a":"Les frères Wright ont réalisé le premier vol motorisé en 1903."},{"k":"coupe monde 2022 vainqueur","a":"L’Argentine a gagné la Coupe du monde 2022."},{"k":"coupe monde 2018 vainqueur","a":"La France a gagné la Coupe du monde 2018."},{"k":"jeux olympiques 2024 ville","a":"Les Jeux olympiques de 2024 ont eu lieu à Paris."},{"k":"jeux olympiques 2028 ville","a":"Les Jeux olympiques de 2028 auront lieu à Los Angeles."},{"k":"duree match football","a":"Un match de football dure 90 minutes, sans les prolongations."},{"k":"auteur miserables","a":"Victor Hugo a écrit « Les Misérables »."},{"k":"auteur petit prince","a":"Antoine de Saint-Exupéry a écrit « Le Petit Prince »."},{"k":"auteur joconde","a":"La Joconde a été peinte par Léonard de Vinci."},{"k":"hauteur tour eiffel","a":"La tour Eiffel mesure environ 330 mètres."},{"k":"plus haute tour monde","a":"La plus haute tour du monde est le Burj Khalifa à Dubaï, avec environ 828 mètres."},{"k":"tva","a":"La TVA est la taxe sur la valeur ajoutée : elle est payée par le consommateur final et reversée à l’État par l’entreprise."},{"k":"taux tva cote ivoire","a":"Le taux normal de la TVA en Côte d’Ivoire est de 18 %."},{"k":"cdi","a":"Un CDI est un contrat à durée indéterminée : il n’a pas de date de fin prévue."},{"k":"cdd","a":"Un CDD est un contrat à durée déterminée : il a une date de fin, ou un motif précis."},{"k":"smig","a":"Le SMIG est le salaire minimum interprofessionnel garanti : le salaire minimum fixé par la loi."},{"k":"cnps","a":"La CNPS est la Caisse nationale de prévoyance sociale : elle gère notamment la retraite, les prestations familiales et les accidents du travail."},{"k":"rccm","a":"Le RCCM est le Registre du commerce et du crédit mobilier : l’entreprise s’y immatricule."},{"k":"ohada","a":"L’OHADA est l’Organisation pour l’harmonisation en Afrique du droit des affaires."},{"k":"uemoa","a":"L’UEMOA est l’Union économique et monétaire ouest-africaine."},{"k":"cedeao","a":"La CEDEAO est la Communauté économique des États de l’Afrique de l’Ouest."},{"k":"bceao","a":"La BCEAO est la Banque centrale des États de l’Afrique de l’Ouest : elle émet le franc CFA de la zone."},{"k":"pme","a":"Une PME est une petite ou moyenne entreprise."},{"k":"inflation","a":"L’inflation est une hausse générale et durable des prix : avec la même somme, on achète moins."},{"k":"pib","a":"Le PIB mesure la valeur de tous les biens et services produits dans un pays sur une période."},{"k":"chiffre affaires","a":"Le chiffre d’affaires est le total des ventes sur une période, avant de retirer les charges."},{"k":"benefice","a":"Le bénéfice, c’est ce qu’il reste quand on retire toutes les dépenses des recettes."},{"k":"marge commerciale","a":"La marge commerciale est la différence entre le prix de vente et le prix d’achat."},{"k":"capital social","a":"Le capital social est la somme que les associés apportent pour créer une société."},{"k":"freelance","a":"Un freelance est un travailleur indépendant, qui vend ses services à plusieurs clients."},{"k":"devise franc cfa","a":"Le franc CFA est lié à l’euro à un taux fixe : 1 euro vaut 655,957 FCFA."},{"k":"monnaie ivoirienne","a":"La monnaie est le franc CFA (XOF)."},{"k":"population ivoirienne","a":"La Côte d’Ivoire compte près de 30 millions d’habitants."},{"k":"capitale ivoirienne","a":"La capitale politique est Yamoussoukro et la capitale économique est Abidjan."}],"jokes":["Pourquoi les oiseaux volent-ils vers le sud ? Parce que c’est trop loin pour y aller à pied !","Que dit un escargot sur le dos d’une tortue ? Youpiii !","Quel est le comble pour un électricien ? De ne pas être au courant.","Quel est le comble pour un jardinier ? De raconter des salades.","Pourquoi le livre de maths est-il triste ? Parce qu’il a trop de problèmes.","Un patron dit à son employé : « Vous êtes en retard ! » L’employé répond : « Non, je suis juste en avance pour demain. »","Pourquoi les poissons n’aiment-ils pas l’ordinateur ? Parce qu’ils ont peur du net.","Que fait une fraise sur un cheval ? Tagada, tagada !","Pourquoi les mathématiciens aiment-ils la nature ? Parce qu’il y a plein de racines.","Quel est le comble pour un cuisinier ? De perdre son sang-froid devant une soupe froide.","Quel est le comble pour un menuisier ? De passer son temps à s’énerver sur du bois dont il est le plan.","Qu’est-ce qui est jaune et qui attend ? Jonathan.","Que dit un escargot sur le dos d’une tortue ? Youhou, ça va vite !","Pourquoi les poissons n’aiment-ils pas jouer au tennis ? Parce qu’ils ont peur du filet !","Quel est le comble pour un boulanger ? De ne pas avoir de pain sur la planche.","Pourquoi les plongeurs plongent-ils toujours en arrière ? Parce que sinon ils tombent dans le bateau.","Pourquoi l’ordinateur va-t-il chez le médecin ? Parce qu’il a un virus.","Que dit le zéro au huit ? Chouette ceinture !"],"proverbs":["« Petit à petit, l’oiseau fait son nid. »","« Les petits ruisseaux font les grandes rivières. »","« Mieux vaut tard que jamais. »","« La patience est mère de toutes les vertus. »","« Qui ne tente rien n’a rien. »","« L’union fait la force. »","« Aide-toi, le ciel t’aidera. »","« Rien ne sert de courir, il faut partir à point. »","« Après la pluie, le beau temps. »","« Un seul doigt ne peut pas ramasser un caillou. »","« Si tu veux aller vite, marche seul ; si tu veux aller loin, marchons ensemble. »","« On récolte ce que l’on sème. »","« La nuit porte conseil. »","« Tout vient à point à qui sait attendre. »","« Le chemin se fait en marchant. »","« L’habit ne fait pas le moine. »","« Mieux vaut un voisin proche qu’un parent lointain. »","« La parole est d’argent, le silence est d’or. »","« Seul on va plus vite, ensemble on va plus loin. »","« Rome ne s’est pas faite en un jour. »","« C’est en forgeant qu’on devient forgeron. »","« Qui sème le vent récolte la tempête. »","« La parole est d’argent, mais le silence est d’or. »"],"facts":["Le miel est l’un des rares aliments qui ne se périment pratiquement pas.","Les pieuvres ont trois cœurs.","Sur Vénus, une journée est plus longue qu’une année.","Botaniquement, la banane est une baie.","La girafe a le même nombre de vertèbres cervicales que l’être humain : sept.","Le Sahara est le plus grand désert chaud du monde.","Les abeilles communiquent entre elles grâce à une sorte de danse.","La Côte d’Ivoire est l’un des plus grands producteurs mondiaux de cacao.","L’eau couvre environ 70 % de la surface de la Terre.","La Terre met environ 365 jours pour faire le tour du Soleil.","Le français est parlé sur plusieurs continents.","Un éclair peut être plus chaud que la surface du Soleil.","Les éléphants sont les plus grands animaux terrestres.","Le cœur humain bat environ cent mille fois par jour.","Une journée sur Vénus dure plus longtemps qu’une année vénusienne.","Botaniquement, la banane est une baie, alors que la fraise n’en est pas une.","La tour Eiffel peut grandir d’environ 15 centimètres en été à cause de la chaleur.","Les girafes ont sept vertèbres au cou, comme les humains.","Le Burkina Faso signifie « le pays des hommes intègres ».","L’Afrique compte plus de 2 000 langues.","Le cerveau humain contient environ 86 milliards de neurones.","La lumière du Soleil met environ 8 minutes pour arriver jusqu’à nous.","Le français est parlé sur les cinq continents.","Certains arbres vivent plus de 4 000 ans.","Le Sahara est presque aussi grand que les États-Unis."],"riddles":[{"q":"Qu’est-ce qui a des dents mais ne mord pas ?","a":["peigne"],"r":"Un peigne."},{"q":"Plus je sèche, plus je suis mouillée. Qui suis-je ?","a":["serviette"],"r":"Une serviette."},{"q":"Qu’est-ce qui monte et descend sans jamais bouger ?","a":["escalier","escaliers"],"r":"Un escalier."},{"q":"Je parle sans bouche et j’entends sans oreilles. Qui suis-je ?","a":["echo"],"r":"L’écho."},{"q":"Qu’est-ce qui est à vous, mais que les autres utilisent plus que vous ?","a":["prenom","nom"],"r":"Votre prénom."},{"q":"Qu’est-ce qui a un lit mais ne dort jamais, et une bouche mais ne parle pas ?","a":["fleuve","riviere"],"r":"Un fleuve."},{"q":"Plus on en prend, plus on en laisse derrière soi. Qu’est-ce que c’est ?","a":["pas"],"r":"Les pas."},{"q":"Qu’est-ce qui voyage partout tout en restant dans son coin ?","a":["timbre"],"r":"Un timbre."},{"q":"Qu’est-ce qui est plein de trous mais retient l’eau ?","a":["eponge"],"r":"Une éponge."},{"q":"Qu’est-ce qui a quatre pieds mais ne marche pas ?","a":["table","chaise","lit"],"r":"Une table."},{"q":"Je suis plein de trous mais je retiens l’eau. Qui suis-je ?","a":["eponge"],"r":"Une éponge."},{"q":"Plus on m’enlève, plus je deviens grand. Qui suis-je ?","a":["trou"],"r":"Un trou."},{"q":"Qu’est-ce qui monte mais ne redescend jamais ?","a":["age"],"r":"L’âge."},{"q":"J’ai des villes mais pas de maisons, des rivières mais pas d’eau. Qui suis-je ?","a":["carte"],"r":"Une carte."},{"q":"Qu’est-ce qui voyage partout en restant dans son coin ?","a":["timbre"],"r":"Un timbre."},{"q":"Qu’est-ce qui appartient à vous mais que les autres utilisent plus que vous ?","a":["prenom","nom"],"r":"Votre prénom."}],"sent":{"pos":["content","contente","heureux","heureuse","super","genial","excellent","bien","top","merveilleux","joyeux","fier","fiere","reussi","ravi","ravie","parfait","formidable","sympa","cool","chouette","gagne","bonne nouvelle","bravo","merci"],"neg":["triste","mal","nul","fatigue","decu","decue","stresse","stress","colere","fache","fachee","inquiet","inquiete","probleme","difficile","galere","peur","pleurer","malade","seul","seule","deprime","decourage","decouragee","horrible","perdu","echec","douleur","souffre","souffrance","cafard","epuise","epuisee"]},"gen":{"open":["","","","En général,","Souvent,","Au fond,","Il faut dire que","Il est vrai que","Beaucoup de gens disent que","On le constate souvent :","On dit souvent que","À mon avis,","Il me semble que","Beaucoup l’ont remarqué :","Avec le temps, on voit que","Dans l’ensemble,","Il faut reconnaître que","On l’oublie parfois, mais","Honnêtement,","Quand on y pense,","Sans exagérer,","Bien des gens affirment que","Les anciens disaient que","On remarque que","D’après ce qu’on entend souvent,","Pour de nombreuses personnes,","Dans bien des foyers,","Vous le savez sans doute :","Il n’y a pas de secret :","Franchement,","À force d’observer, on voit que"],"tail":["","",", surtout quand on prend le temps",", à tout âge",", pour beaucoup de gens",", dans la vie de tous les jours",", et ça se comprend",", même si on n’y pense pas toujours",", c’est ce que beaucoup racontent",", à toute heure de la journée",", on le voit partout autour de nous",", c’est ce que l’expérience montre",", chez les jeunes comme chez les aînés",", bien plus qu’on ne le croit",", surtout les jours difficiles",", même sans qu’on s’en rende compte",", c’est une évidence pour beaucoup",", et c’est très bien ainsi",", dans toutes les familles",", quand on y prête attention",", surtout quand on est bien entouré",", en ville comme au village",", d’après beaucoup de gens",", un peu partout ici",", sans qu’il faille grand-chose"],"pred":{"good":["fait du bien au moral","compte beaucoup dans la vie","apporte de la joie au quotidien","rend la vie plus douce","vaut vraiment la peine","change souvent la journée","crée de bons souvenirs","rapproche les gens","donne de l’énergie","mérite qu’on y pense plus souvent","fait sourire plus d’un","met du baume au cœur","est un vrai cadeau","mérite qu’on lui accorde du temps","donne le sourire","apporte du réconfort","enrichit les journées","réchauffe le cœur","donne envie d’avancer","illumine un peu la semaine","n’a pas de prix","laisse de bons souvenirs"],"effort":["demande un peu d’effort","s’apprend avec le temps","demande un peu d’anticipation","demande de la régularité","porte ses fruits à la longue","demande qu’on prenne son temps","demande de la patience","avance mieux pas à pas","mérite qu’on s’y prenne tôt","devient plus facile avec l’habitude","récompense ceux qui persévèrent","se construit jour après jour","demande de l’organisation","ne se fait pas en un jour","se prépare un peu à l’avance","demande de la constance","s’améliore avec la pratique","se gagne à force de petits pas","ne s’improvise pas vraiment","exige un peu de discipline","devient une seconde nature avec le temps","mérite qu’on l’entretienne"],"neutral":["fait partie du quotidien de beaucoup de gens","change l’humeur de bien des personnes","revient souvent dans les conversations","se vit différemment selon chacun","ne laisse personne indifférent","occupe une place dans nos journées","mérite qu’on s’y arrête un instant","évolue un peu plus chaque année","fait parler autour de soi","se raconte de mille façons","garde toujours sa part de surprise","a ses habitudes et ses surprises","concerne un peu tout le monde","attire toujours un peu l’attention","ne laisse presque jamais indifférent","fait partie de nos habitudes","change selon les moments de la vie","se partage volontiers","intéresse petits et grands","prend une place différente pour chacun","se retrouve dans toutes les cultures","se transmet de génération en génération"],"care":["mérite qu’on l’écoute avec douceur","passe plus facilement quand on en parle","demande du temps et de la bienveillance","n’est pas une faiblesse","s’apaise avec un peu de soutien","fait partie de la vie de chacun","ne se porte pas mieux quand on reste seul","a besoin d’un peu de patience","se confie plus facilement à quelqu’un de proche","demande qu’on s’y prenne avec calme","s’apaise avec un peu de repos","s’allège quand on le partage","demande qu’on se ménage","mérite qu’on s’accorde un peu de temps","passe mieux avec un peu de soutien","s’allège avec un ami à côté"]},"qopen":["","","Dites-moi,","Petite question :","Au fait,","Je suis curieux :","Question simple :","Parlez-moi un peu :","Justement,","Dites-moi franchement,","Et vous,","J’aimerais savoir :","Racontez-moi :","Une curiosité :","Pour mieux vous connaître :","Sans vouloir être indiscret,","Simple curiosité :","Alors,"],"bo":["Ah,","Très bien,","D’accord,","Je vois,","Je comprends,","Voilà,","Entendu,","C’est noté,","Ah oui,","Je note,","Bien noté,"],"bt":["merci de me le dire.","je retiens cela.","je vous suis.","ça se comprend.","c’est clair pour moi.","merci de partager cela.","je prends cela en compte.","je comprends mieux.","merci pour ce détail.","ça m’aide à vous suivre."],"tipintro":["Petite astuce :","Un bon réflexe :","Un conseil simple :","À retenir :","Pensez-y :","Un petit rappel :","Un truc utile :","Si je peux me permettre :","Retenez ceci :","Un détail qui aide :","Essayez ceci :"]},"noSwitch":["tristesse","emotions","ceremonies","politique","religion","amour","sante","securite","papiers","ados","seniors","bebe","enfants","education","ecole","joie","conflits","decisions"],"kidOk":["famille","parents","enfants","ecole","cuisine","football","sport","musique","cinema","amitie","voyage","meteo","humour","animaux","jeux","livres","loisirs","souvenirs","sciences","nature","arts","traditions","routines","plaisirs","politesse","nutrition","ecologie","joie","motivation","langues","fetes","energie_eau","bebe","jardinage","entraide","sorties"],"kwr":[{"k":"garba","r":["Le garba, quel régal : thon frit, attiéké et piment, difficile de faire plus ivoirien !","Un bon garba bien chaud, c’est un petit bonheur du midi."]},{"k":"attieke","r":["L’attiéké, c’est un incontournable de la table ivoirienne.","Avec du poisson braisé ou du poulet, l’attiéké est difficile à battre."]},{"k":"alloco","r":["L’alloco bien doré, avec un peu de piment, ça fait toujours plaisir.","Les bananes plantain frites, c’est un régal à toute heure."]},{"k":"foutou","r":["Le foutou avec une bonne sauce, c’est un vrai repas de fête.","Quand le foutou est bien pilé, c’est un délice."]},{"k":"kedjenou","r":["Le kédjénou, mijoté doucement, c’est tout un art.","Un kédjénou de poulet, ça sent bon la maison."]},{"k":"poisson braise","r":["Le poisson braisé avec l’attiéké, c’est un grand classique.","Un bon poisson braisé entre amis, voilà une belle soirée."]},{"k":"placali","r":["Le placali avec la sauce gombo ou graine, quel bon souvenir de table !","Le placali, c’est un plat qui rassemble."]},{"k":"sauce graine","r":["La sauce graine, bien mijotée, a un goût inimitable.","Une bonne sauce graine, c’est presque une fête dans l’assiette."]},{"k":"mangue","r":["Les mangues bien mûres, c’est la douceur de la saison.","Une mangue juteuse, rien de tel pour se rafraîchir."]},{"k":"ananas","r":["L’ananas ivoirien est réputé pour sa douceur.","Un ananas bien frais, c’est un vrai bonheur."]},{"k":"banane","r":["La banane, douce ou plantain, c’est toujours utile en cuisine.","Du petit déjeuner au dîner, la banane se prête à tout."]},{"k":"riz","r":["Le riz, c’est la base de bien des repas à la maison.","Un bon riz bien préparé, et le repas est réussi."]},{"k":"poulet","r":["Le poulet, braisé ou en sauce, plaît à presque tout le monde.","Un bon poulet bien assaisonné, c’est une valeur sûre."]},{"k":"piment","r":["Le piment, c’est bon, mais il faut savoir le doser !","Ceux qui aiment le piment ne s’en passent jamais."]},{"k":"bissap","r":["Le jus de bissap bien frais, quel plaisir par temps chaud !","Le bissap, avec un peu de menthe, c’est délicieux."]},{"k":"gingembre","r":["Le jus de gingembre bien relevé, ça réveille !","Le gingembre, c’est bon et ça donne du tonus."]},{"k":"cafe","r":["Un bon café, c’est souvent le début d’une bonne journée.","Le café du matin, un petit rituel que beaucoup apprécient."]},{"k":"the","r":["Un thé chaud, ça apaise et ça réchauffe.","Prendre le thé, c’est aussi un bon moment de calme."]},{"k":"pain","r":["Le pain frais du matin, c’est difficile d’y résister.","Du pain, un peu de beurre, et le petit déjeuner est prêt."]},{"k":"gateau","r":["Un bon gâteau, ça met tout le monde de bonne humeur.","Faire un gâteau maison, c’est aussi un joli moment à partager."]},{"k":"pizza","r":["Une bonne pizza partagée, c’est un classique des soirées entre amis.","La pizza, chacun la préfère à sa façon."]},{"k":"restaurant","r":["Un bon restaurant, c’est une belle occasion de se retrouver.","Manger dehors de temps en temps, ça change les idées."]},{"k":"soif","r":["Un verre d’eau fraîche, et ça va déjà mieux.","Buvez un peu d’eau, c’est ce qu’il y a de meilleur quand on a soif."]},{"k":"faim","r":["Quand on a faim, mieux vaut s’offrir un vrai repas tranquille.","Un bon petit plat, et la journée repart du bon pied."]},{"k":"pluie","r":["La pluie rafraîchit, mais elle complique bien des trajets.","Quand il pleut, un parapluie et un peu de patience font l’affaire."]},{"k":"chaleur","r":["Quand la chaleur monte, l’eau fraîche et l’ombre sont de bons amis.","Par forte chaleur, mieux vaut éviter de sortir aux heures les plus chaudes."]},{"k":"soleil","r":["Un grand soleil, ça donne tout de suite de l’énergie.","Le soleil met de bonne humeur, mais pensez à vous protéger."]},{"k":"harmattan","r":["L’harmattan assèche la peau et la gorge : pensez à bien vous hydrater.","Pendant l’harmattan, les matins sont frais et l’air est très sec."]},{"k":"orage","r":["Les orages d’ici sont impressionnants, mieux vaut rester à l’abri.","Après l’orage, l’air est souvent plus frais."]},{"k":"froid","r":["Quand il fait froid, une boisson chaude fait un grand bien.","Une couverture et un thé chaud, et on se sent déjà mieux."]},{"k":"inondation","r":["Les inondations sont éprouvantes, j’espère que tout le monde est en sécurité.","Quand l’eau monte, la prudence passe avant tout."]},{"k":"vent","r":["Un peu de vent rafraîchit, c’est agréable.","Le vent, quand il est doux, fait du bien."]},{"k":"patron","r":["Un patron exigeant peut aussi faire progresser, à condition de rester respectueux.","Une bonne relation avec son responsable change beaucoup le quotidien."]},{"k":"collegue","r":["De bons collègues, c’est la moitié d’un bon travail.","L’ambiance entre collègues compte énormément au quotidien."]},{"k":"salaire","r":["Le salaire compte, mais l’ambiance et l’avenir aussi.","Parler de salaire, ce n’est jamais simple, mais c’est légitime."]},{"k":"promotion","r":["Une promotion, ça récompense des efforts sur la durée.","Pour une promotion, la régularité compte beaucoup."]},{"k":"reunion","r":["Une réunion bien préparée fait gagner du temps à tout le monde.","Les réunions sont plus efficaces quand elles restent courtes."]},{"k":"entretien","r":["Pour un entretien, un peu de préparation et de calme font la différence.","Un entretien, c’est surtout une rencontre : soyez naturel."]},{"k":"stage","r":["Un stage, c’est une belle façon d’apprendre sur le terrain.","Le stage ouvre souvent des portes pour la suite."]},{"k":"demission","r":["Démissionner, c’est une grande décision : mieux vaut y réfléchir calmement.","Avant de quitter un poste, il est utile de savoir ce que l’on cherche."]},{"k":"chomage","r":["Chercher du travail demande de la patience, mais chaque démarche compte.","Une période sans emploi n’enlève rien à votre valeur."]},{"k":"maman","r":["Une maman, c’est un soutien précieux.","Les mamans ont souvent les meilleurs conseils."]},{"k":"papa","r":["Un papa présent, c’est un repère solide.","Les conseils d’un père comptent souvent longtemps."]},{"k":"grand mere","r":["Les grands-mères ont toujours de belles histoires à raconter.","Une grand-mère, c’est un trésor de tendresse et de sagesse."]},{"k":"grand pere","r":["Les grands-pères ont souvent une sagesse précieuse à transmettre.","Un grand-père, c’est un trésor d’histoires et de patience."]},{"k":"bebe","r":["Un bébé, ça change toute la maison, et dans le bon sens !","Les bébés grandissent vite : profitez de chaque étape."]},{"k":"mariage","r":["Un mariage, c’est une belle fête et une grande aventure à deux.","Les préparatifs d’un mariage demandent de l’organisation et de la patience."]},{"k":"bapteme","r":["Un baptême, c’est une belle occasion de réunir la famille.","Les baptêmes sont souvent de beaux moments de partage."]},{"k":"funerailles","r":["Mes sincères pensées à vous et à votre famille.","Dans ces moments-là, la présence des proches compte beaucoup."]},{"k":"deuil","r":["Je suis désolé pour votre perte. Prenez le temps qu’il vous faut.","Le deuil demande du temps, et le soutien des proches aide beaucoup."]},{"k":"dot","r":["La dot est une tradition importante pour beaucoup de familles.","Les cérémonies de dot rassemblent souvent les deux familles dans la joie."]},{"k":"anniversaire","r":["Un anniversaire, c’est toujours une bonne occasion de se retrouver.","Joyeux anniversaire à la personne concernée !"]},{"k":"naissance","r":["Une naissance, quelle belle nouvelle !","Une nouvelle vie, c’est toujours un grand bonheur."]},{"k":"neveu","r":["Les neveux et nièces apportent beaucoup de joie.","Être tonton ou tata, c’est un joli rôle."]},{"k":"loyer","r":["Le loyer pèse lourd dans un budget, c’est un vrai sujet.","Trouver un loyer raisonnable n’est pas toujours simple en ville."]},{"k":"demenager","r":["Déménager, c’est beaucoup d’organisation, mais aussi un nouveau départ.","Un déménagement se prépare mieux avec quelques bras en renfort."]},{"k":"voisin","r":["De bons voisins, c’est une vraie chance au quotidien.","L’entraide entre voisins fait beaucoup pour l’ambiance d’un quartier."]},{"k":"telephone","r":["Aujourd’hui, le téléphone est devenu presque indispensable.","Un téléphone qui tombe en panne, c’est vite pénible."]},{"k":"panne","r":["Une panne, c’est toujours embêtant au mauvais moment.","Quand une panne arrive, un peu de patience et un bon réparateur aident."]},{"k":"reparer","r":["Un bon réparateur de confiance, c’est précieux.","Avant de réparer, demandez toujours le prix à l’avance."]},{"k":"ordinateur","r":["Un ordinateur bien entretenu dure beaucoup plus longtemps.","Sauvegarder ses fichiers, c’est le meilleur réflexe."]},{"k":"internet","r":["Internet facilite beaucoup de choses, quand le réseau suit.","Une bonne connexion change vraiment le quotidien."]},{"k":"whatsapp","r":["WhatsApp est devenu l’outil de tous les jours pour beaucoup de gens.","Un petit message WhatsApp, et on garde le lien malgré la distance."]},{"k":"batterie","r":["Une batterie qui se vide trop vite, c’est vraiment agaçant.","Garder un chargeur à portée de main, c’est le bon réflexe."]},{"k":"courant","r":["Les coupures de courant compliquent bien des journées.","Quand le courant revient, quel soulagement !"]},{"k":"gbaka","r":["Le gbaka, c’est tout un univers : l’apprenti, les arrêts, l’ambiance.","Prendre le gbaka demande un peu d’adresse et de patience."]},{"k":"woro woro","r":["Le woro-woro, pratique pour se déplacer dans la commune.","Le woro-woro permet de se déplacer sans trop dépenser."]},{"k":"taxi","r":["Le taxi, c’est pratique, surtout quand on a bien discuté du prix avant.","Entre taxis et gbakas, chacun a sa façon de se déplacer."]},{"k":"embouteillage","r":["Les embouteillages font perdre un temps fou, c’est vrai.","Partir un peu plus tôt, c’est souvent la meilleure parade."]},{"k":"moto","r":["La moto va vite, mais le casque reste indispensable.","Une moto, c’est pratique en ville, à condition de rester prudent."]},{"k":"bus","r":["Le bus, c’est économique et plutôt tranquille quand il passe à l’heure.","Un trajet en bus, c’est aussi un moment pour lire ou écouter de la musique."]},{"k":"avion","r":["Voyager en avion, c’est toujours un peu d’émotion.","Avant un vol, mieux vaut arriver à l’aéroport avec de l’avance."]},{"k":"billet","r":["Le prix des billets peut vraiment varier selon les dates.","Réserver tôt permet souvent de payer moins cher."]},{"k":"fievre","r":["Une fièvre qui dure mérite l’avis d’un médecin.","Beaucoup d’eau et du repos, et si ça persiste, consultez."]},{"k":"paludisme","r":["Le paludisme est sérieux : au moindre doute, voyez un médecin.","Se protéger des moustiques, c’est la meilleure prévention."]},{"k":"mal de tete","r":["Un mal de tête, ça gâche vite la journée : reposez-vous et buvez de l’eau.","Si les maux de tête reviennent souvent, mieux vaut en parler à un médecin."]},{"k":"toux","r":["Une toux qui traîne mérite d’être montrée à un médecin.","Boire chaud et se reposer aide souvent, mais consultez si ça dure."]},{"k":"docteur","r":["Consulter un médecin au bon moment, c’est une sage décision.","Un bon médecin, c’est quelqu’un en qui on a confiance."]},{"k":"hopital","r":["J’espère que tout va bien de votre côté.","À l’hôpital, la patience et le soutien des proches sont précieux."]},{"k":"medicament","r":["Pour les médicaments, suivez toujours l’avis du médecin ou du pharmacien.","Un médicament doit toujours être pris selon la dose conseillée."]},{"k":"sommeil","r":["Un bon sommeil, c’est la base de bien des choses.","Dormir à heures régulières aide énormément."]},{"k":"dormir","r":["Un bon sommeil, ça recharge vraiment les batteries.","Se coucher à heure régulière aide à mieux dormir."]},{"k":"courir","r":["Courir un peu chaque jour fait du bien au corps et à la tête.","Pour courir, de bonnes chaussures changent tout."]},{"k":"asec","r":["L’ASEC Mimosas a une longue histoire et beaucoup de supporters fidèles.","Le derby d’Abidjan, c’est toujours un grand moment."]},{"k":"africa sports","r":["L’Africa Sports a une grande histoire et des supporters passionnés.","Le derby d’Abidjan est toujours très attendu."]},{"k":"elephant","r":["Les Éléphants de Côte d’Ivoire font vibrer tout le pays.","Quand les Éléphants jouent, tout le monde est devant l’écran."]},{"k":"can","r":["La CAN, c’est un grand moment de ferveur pour tout un continent.","Un match de CAN, c’est de l’émotion du début à la fin."]},{"k":"coupe decale","r":["Le coupé-décalé, c’est de l’ambiance garantie sur la piste !","Impossible de rester assis quand le coupé-décalé démarre."]},{"k":"zouglou","r":["Le zouglou raconte la vie de tous les jours avec talent.","Le zouglou, ce sont des textes qui parlent à beaucoup de gens."]},{"k":"danse","r":["Danser, c’est une excellente façon de se détendre.","Une bonne danse, et les soucis s’envolent un moment."]},{"k":"film","r":["Un bon film, c’est un bon moment à partager.","Un film le soir, c’est une belle façon de décompresser."]},{"k":"serie","r":["Une bonne série, on a vite envie de voir l’épisode suivant !","Les séries, c’est parfait pour se détendre après la journée."]},{"k":"livre","r":["Un bon livre, c’est un compagnon fidèle.","Lire un peu chaque jour, c’est un plaisir qui s’installe."]},{"k":"lire","r":["Lire le soir, c’est une belle façon de finir la journée.","La lecture apaise et fait voyager sans bouger."]},{"k":"plage","r":["La plage, c’est le meilleur remède contre la fatigue.","Grand-Bassam, Assinie ou San Pedro : la côte ivoirienne offre de belles plages."]},{"k":"weekend","r":["Le week-end, c’est le moment de souffler un peu.","Un bon week-end, ça recharge pour la semaine."]},{"k":"dimanche","r":["Le dimanche, beaucoup en profitent pour se reposer et retrouver leurs proches.","Un dimanche tranquille, ça fait du bien."]},{"k":"samedi","r":["Le samedi, c’est souvent le jour des courses et des sorties.","Un samedi réussi, c’est un peu de repos et un peu de sortie."]},{"k":"vacances","r":["Les vacances, c’est le moment de se ressourcer.","On ne le dit pas assez : des vacances, ça fait du bien à la tête."]},{"k":"france","r":["La France attire beaucoup de voyageurs, et le français nous réunit.","Entre Abidjan et la France, il y a bien des liens."]},{"k":"canada","r":["Le Canada accueille beaucoup d’étudiants et de travailleurs.","Le Canada, c’est de grands espaces et un climat bien différent du nôtre."]},{"k":"abidjan","r":["Abidjan, une ville pleine de vie et de mouvement.","Entre lagune, quartiers animés et marchés, Abidjan ne s’arrête jamais."]},{"k":"bouake","r":["Bouaké, une grande ville du centre, au cœur du pays.","Bouaké est connue pour son dynamisme et son marché."]},{"k":"yamoussoukro","r":["Yamoussoukro, la capitale politique, est connue pour sa basilique.","La basilique de Yamoussoukro est l’un des monuments les plus connus du pays."]},{"k":"san pedro","r":["San Pedro est un grand port, très lié au cacao.","San Pedro est une belle ville côtière."]},{"k":"bassam","r":["Grand-Bassam est connue pour son quartier historique et sa plage.","Une promenade à Grand-Bassam, c’est un joli moment."]},{"k":"chien","r":["Un chien, c’est un ami fidèle.","Les chiens apportent beaucoup de joie à la maison."]},{"k":"chat","r":["Les chats ont leur caractère bien à eux.","Un chat à la maison, c’est de la douceur et de l’indépendance."]},{"k":"poule","r":["Élever des poules, c’est utile et plutôt agréable.","Les poules donnent des œufs frais et de l’animation dans la cour."]},{"k":"mouton","r":["Le mouton tient une grande place dans les fêtes, notamment à la Tabaski.","L’élevage de moutons demande de l’attention et de l’espace."]},{"k":"oiseau","r":["Les oiseaux égayent le matin avec leurs chants.","Observer les oiseaux, c’est reposant."]},{"k":"argent","r":["L’argent est un sujet qui compte, et il vaut mieux en parler sans tabou.","Bien gérer son argent, ça s’apprend petit à petit."]},{"k":"dette","r":["Une dette, mieux vaut la rembourser par petites étapes régulières.","Parler franchement à celui à qui l’on doit de l’argent aide souvent."]},{"k":"tontine","r":["La tontine, c’est une belle pratique de solidarité et d’épargne.","Dans une tontine, la confiance entre membres est essentielle."]},{"k":"mobile money","r":["Le mobile money a beaucoup simplifié les transferts d’argent.","Avec le mobile money, vérifiez toujours le numéro avant d’envoyer."]},{"k":"facture","r":["Les factures s’accumulent vite, un petit suivi aide à s’y retrouver.","Garder ses factures bien rangées, c’est un bon réflexe."]},{"k":"cher","r":["Quand tout est cher, comparer les prix aide beaucoup.","Avec les prix qui montent, chacun cherche des astuces pour économiser."]},{"k":"boutique","r":["Tenir une boutique demande de la constance et un bon accueil.","Une boutique bien rangée attire plus de clients."]},{"k":"ecole","r":["L’école, c’est là que tout commence.","Une bonne école, ce sont aussi de bons enseignants."]},{"k":"examen","r":["Pour un examen, un peu de révision chaque jour vaut mieux que tout d’un coup.","Bonne chance pour l’examen !"]},{"k":"bac","r":["Le bac, c’est une grande étape : bon courage pour la préparation.","Pour le bac, la régularité est le meilleur allié."]},{"k":"devoir","r":["Les devoirs, c’est plus facile dans un coin calme et à heure fixe.","Faire ses devoirs tout de suite après le goûter, c’est un bon réflexe."]},{"k":"professeur","r":["Un bon professeur peut marquer toute une vie.","Les enseignants font un travail précieux."]},{"k":"diplome","r":["Un diplôme, c’est le fruit de beaucoup d’efforts.","Décrocher un diplôme, c’est une vraie fierté."]},{"k":"rentree","r":["La rentrée, c’est toujours un mélange d’excitation et d’organisation.","Préparer la rentrée à l’avance évite bien des soucis."]},{"k":"eglise","r":["Beaucoup de personnes y trouvent du réconfort et de la communauté.","Un moment à l’église, c’est souvent un moment de calme et de partage."]},{"k":"mosquee","r":["Pour beaucoup, la mosquée est un lieu de paix et de rencontre.","Un moment à la mosquée, c’est souvent un moment de recueillement."]},{"k":"priere","r":["La prière apporte du calme à beaucoup de personnes.","Prendre un moment pour prier, c’est une façon de se poser."]},{"k":"ramadan","r":["Je vous souhaite un beau mois de Ramadan, de paix et de partage.","Le Ramadan est un mois de partage et de recueillement."]},{"k":"tabaski","r":["Bonne Tabaski à vous et à votre famille !","La Tabaski est une belle fête de partage."]},{"k":"noel","r":["Noël, c’est la fête de la famille et du partage.","À Noël, tout le monde essaie de se retrouver."]},{"k":"paques","r":["Pâques est un moment de repos et de retrouvailles.","Joyeuses Pâques à vous et à vos proches !"]},{"k":"ennui","r":["Quand on s’ennuie, une petite activité nouvelle peut tout changer.","L’ennui passe souvent avec une petite sortie ou un appel à un ami."]},{"k":"reve","r":["Les rêves, c’est ce qui donne envie d’avancer.","Un rêve, ça se construit petit à petit."]},{"k":"cadeau","r":["Offrir un cadeau, c’est surtout une attention.","Le plus beau cadeau, c’est souvent le temps qu’on donne."]},{"k":"marche a pied","r":["Marcher chaque jour, c’est simple et excellent pour la santé.","Une petite marche après le repas fait du bien."]},{"k":"marche","r":["Le marché, c’est un vrai lieu de vie : on y trouve de tout et on y discute beaucoup.","Au marché, savoir marchander, c’est tout un art !"]}],"confuse":["abonne|bonne","acteur|auteur","adolescence|adolescent","agent|argent","animal|animau","apprendre|apprentie","arabe|arabie","auteur|buteur","auteur|hauteur","balade|malade","bateau|gateau","berceuse|perceuse","bissap|bissau","boire|boite","boire|noire","bruit|fruit","centre|ventre","changer|chanter","chanter|chanteur","college|collegue","conte|honte","couleur|douleur","coupe|couple","court|couru","coutume|couture","cuisiner|cuisinier","danger|danser","danger|manger","danger|ranger","demission|emission","democratie|democratique","dessin|destin","douceur|douleur","fache|fiche","fache|tache","fache|vache","fachee|facher","ferme|forme","fiance|france","fiere|fievre","fiere|frere","fille|ville","gagne|pagne","gambie|zambie","hesitation|meditation","independance|independant","influenceur|influenceuse","irlande|islande","jouer|joueur","langue|mangue","litre|livre","livre|vivre","maison|saison","malade|maladie","mange|mangue","mange|marge","manger|ranger","massage|message","niece|piece","nique|pique","orage|orange","ouvrier|ouvrir","pagne|panne","panier|papier","paque|pique","perdu|perou","planete|plante","plantation|playstation","planter|planteur","police|polie","poser|poster","preparer|reparer","presse|tresse","recruter|recruteur","rendre|vendre","salaire|solaire","sante|tante","scolaire|solaire","serbie|serie","serie|syrie","social|sociau","sortie|sortir","stade|stage","stresse|tresse","succe|sucre","tache|vache","transfert|transport","valeur|voleur","vendre|ventre","vente|ventre","villa|ville","compte|acompte","comptes|acompte","compte|acomptes"],"life":[{"id":"deuil","w":30,"re":"\\b(mon|ma|mes|notre|nos|son|sa|ses|leur) (pere|mere|papa|maman|mari|femme|epoux|epouse|fils|fille|enfant|bebe|frere|soeur|oncle|tante|cousin|cousine|neveu|niece|grand mere|grand pere|beau frere|belle soeur|ami|amie|voisin|voisine|patron|collegue|parent|parents)\\b.{0,15}\\b(est|etait|sont|vient d etre) (decede|decedee|decedes|mort|morte|morts)\\b(?! de )|\\b(est|etait|sont|vient d etre) (decede|decedee|decedes)\\b|\\b(deces|obseques|enterrement|funerailles|veillee funebre|levee de corps)\\b|\\bnous a quittes?\\b|\\bj ai perdu (mon|ma|mes|un|une|notre) (pere|mere|papa|maman|mari|femme|epoux|epouse|fils|fille|enfant|bebe|frere|soeur|oncle|tante|grand mere|grand pere|ami|amie|proche)\\b","r":["Je suis sincèrement désolé pour votre perte.//Recevez toutes mes condoléances.//Prenez soin de vous et de vos proches.","Toutes mes condoléances, je suis vraiment navré.//Je vous souhaite beaucoup de courage et de force.//Je reste à votre écoute si vous voulez en parler.","Je suis profondément désolé d’apprendre cela.//Mes pensées vont à vous et à votre famille.//Prenez le temps dont vous avez besoin."]},{"id":"proche_malade","w":30,"re":"\\b(mon|ma|mes|notre) (pere|mere|papa|maman|mari|femme|epoux|epouse|fils|fille|enfant|enfants|bebe|frere|soeur|grand mere|grand pere|ami|amie)\\b.{0,30}\\b(est|sont|a ete|vient d etre) (malade|malades|hospitalise|hospitalisee|a l hopital|en reanimation|souffrant|souffrante)|\\b(est|sont) (hospitalise|hospitalisee|hospitalises|a l hopital|en reanimation)\\b","r":["Je suis vraiment désolé d’apprendre cela.//Je souhaite un prompt rétablissement à votre proche.//Si son état s’aggrave, n’attendez pas pour consulter un médecin ou vous rendre à l’hôpital.","Quelle situation inquiétante, je suis désolé.//Que cette personne se rétablisse vite.//Un médecin saura la soigner au mieux : n’hésitez pas à consulter si ce n’est pas déjà fait.","Je comprends votre inquiétude.//Je lui souhaite un prompt rétablissement.//Courage à vous aussi."]},{"id":"malade_moi","w":12,"re":"\\bje suis (malade|souffrant|souffrante|fievreux|fievreuse)\\b","r":["Je suis désolé de l’apprendre.//Reposez-vous et buvez de l’eau.//Si cela dure ou s’aggrave, consultez un médecin ou rendez-vous au centre de santé le plus proche.","Courage, prenez soin de vous.//Le repos et une bonne hydratation aident souvent.//Si les symptômes persistent, voyez un professionnel de santé."]},{"id":"naissance","w":30,"re":"\\b(est ne|est nee|vient de naitre|viennent de naitre|sont nes|a accouche|vient d accoucher|ai accouche|nous avons un bebe|j ai eu un bebe|j ai eu une fille|j ai eu un garcon|ma femme accouche|naissance de mon|naissance de ma|naissance de notre)\\b|\\bje suis enceinte\\b|\\bma femme est enceinte\\b|\\bnous attendons un (bebe|enfant)\\b","r":["Toutes mes félicitations ! Quelle merveilleuse nouvelle.//Je vous souhaite beaucoup de bonheur avec ce nouveau membre de la famille.//J’espère que la maman et le bébé se portent bien.","Félicitations ! C’est un moment de joie immense.//Que ce petit grandisse en bonne santé.//Prenez bien soin de la maman et du bébé."]},{"id":"mariage","w":30,"re":"\\b(je me marie|nous nous marions|on se marie|mon mariage|notre mariage|mes fiancailles|nos fiancailles|je suis fiance|je suis fiancee|ma fille se marie|mon fils se marie|mon frere se marie|ma soeur se marie|ceremonie de mariage|mariage de mon|mariage de ma)\\b","r":["Félicitations ! Quelle belle nouvelle.//Je vous souhaite une cérémonie pleine de joie et un foyer rempli de bonheur.//Avez-vous tout ce qu’il vous faut pour le grand jour ?","Toutes mes félicitations pour ce beau moment !//Que cette journée soit mémorable et votre union heureuse.//L’organisation avance-t-elle bien ?"]},{"id":"reussite","w":30,"re":"\\b(a|ai|ont) eu (son|sa|leur|mon|ma|mes|ses) (bac|bepc|cepe|examen|concours|diplome|licence|master|bts|brevet|permis)\\b|\\b(a|ai|ont|est|suis|sont) (reussi|obtenu|decroche|admis|admise|admises|recu|recue|valide)\\b.{0,25}\\b(bac|bepc|cepe|examen|concours|diplome|licence|master|bts|brevet|permis|these|doctorat)\\b","r":["Félicitations ! Quelle belle réussite.//C’est le fruit d’un travail sérieux.//Je vous souhaite la suite la plus belle possible.","Bravo, c’est une excellente nouvelle !//Cette réussite est bien méritée.//Que la suite soit tout aussi belle."]},{"id":"examen_a_venir","w":30,"x":"\\b(comment|conseil|conseils|astuce|astuces|quels|quelle|quelles|que faut)\\b","re":"\\b(passe|passent|presente|presentent|compose|composent|prepare|preparent|repasse) (son|sa|mon|ma|le|la|un|une|leur|ses|mes)? ?(bac|bepc|cepe|examen|concours|brevet|permis|partiels?)\\b","r":["Je vous souhaite bonne chance et plein succès !//Un bon repos la veille et un esprit calme aident beaucoup.//Gardez confiance, tout va bien se passer.","Bon courage pour cette échéance !//Reposez-vous bien et restez confiant.//Je vous souhaite de tout cœur de réussir."]},{"id":"echec","w":30,"re":"\\b(ai rate|a rate|ai echoue|a echoue|ont echoue|n ai pas reussi|n a pas reussi|n ai pas eu|n a pas eu|suis recale|suis recalee|est recale|est recalee|je n ai pas ete admis|n est pas admis)\\b.{0,25}\\b(bac|bepc|cepe|examen|concours|diplome|licence|master|bts|brevet|permis)\\b","r":["Je suis désolé, je sais que c’est décevant.//Un échec n’est pas la fin du chemin : beaucoup de personnes réussissent à la tentative suivante.//Prenez le temps de souffler, puis de préparer la suite.","C’est dur à vivre, et je comprends votre déception.//Ce n’est qu’une étape : on peut recommencer plus fort.//Courage à vous."]},{"id":"separation","w":30,"re":"\\b(m a quitte|m a quittee|me quitte|m a trompe|m a trompee|nous nous sommes separes|on s est separe|on s est separes|je divorce|nous divorcons|mon divorce|ma separation|ma rupture|mon copain m a|ma copine m a)\\b","r":["Je suis vraiment désolé, c’est une épreuve difficile.//Prenez le temps qu’il vous faut pour vous reconstruire.//Appuyez-vous sur vos proches, et je reste à votre écoute si vous voulez en parler.","Je comprends que ce soit très douloureux.//Ces moments finissent par passer, même s’ils paraissent longs.//Entourez-vous des personnes qui vous font du bien."]},{"id":"argent","w":14,"follow":"candidat","chips":["Je cherche un emploi","Non merci"],"re":"\\b(je n ai pas d argent|je n ai plus d argent|plus d argent|pas d argent|sans argent|je suis fauche|difficultes financieres|problemes? d argent|je n arrive pas a payer|n arrive plus a payer|je suis dans le besoin|je galere)\\b","r":["Je comprends, c’est une période difficile.//Un emploi peut aider à retrouver une stabilité.//Voulez-vous que je prépare votre dossier de candidature ?","Courage, ce n’est pas une situation facile.//Si vous cherchez du travail, je peux enregistrer votre dossier dès maintenant.//Souhaitez-vous que nous le fassions ?"]},{"id":"tristesse","w":14,"re":"\\bje suis (tres |vraiment |un peu |si |tellement )?(triste|deprime|deprimee|decourage|decouragee|abattu|abattue|desespere|desesperee)\\b|\\bj ai le moral (a zero|dans les chaussettes|bas)\\b|\\bj ai du chagrin\\b|\\bje n ai pas le moral\\b","r":["Je suis désolé que vous vous sentiez ainsi.//Je suis là pour vous écouter, prenez votre temps.//Voulez-vous me dire ce qui vous attriste ?","Merci de me le confier, ce n’est pas facile.//Parfois, en parler soulage un peu.//Que s’est-il passé ?"]},{"id":"joie","w":14,"re":"\\bje suis (tres |vraiment |si |tellement |trop )?(content|contente|heureux|heureuse|ravi|ravie|fier|fiere|soulage|soulagee)\\b","r":["Quelle bonne nouvelle, cela fait plaisir à lire !//Qu’est-ce qui vous met de si bonne humeur ?","Je suis content pour vous !//Racontez-moi, qu’est-ce qui vous rend si joyeux ?"],"x":"\\b(de|d) (vous|te|pouvoir|vous aider|vous repondre)\\b"},{"id":"appel_manque","w":20,"nf":true,"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"],"re":"\\b(j ai appele|j ai telephone|j ai essaye de (vous )?(joindre|appeler|telephoner)|nous avons appele|on a appele|vous avez appele|vous m avez appele|appel manque|personne n a (repondu|decroche)|vous ne decrochez pas|vous ne repondez pas|je vous ai appele)\\b","r":["Désolé de n’avoir pas pu décrocher.//Je suis l’assistant virtuel de {agence} et je peux vous aider par SMS.//Que souhaitez-vous faire ?","Désolé, nous n’avons pas pu prendre votre appel.//Je suis l’assistant virtuel de {agence} : je vous réponds ici.//Comment puis-je vous aider ?"]},{"id":"numero_donne","w":10,"nf":true,"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"],"re":"(?:\\d ?){8,}","r":["Merci, j’ai bien noté votre numéro.//Que souhaitez-vous faire ?","C’est noté, merci.//Comment puis-je vous aider ?"]},{"id":"prix","w":9,"nf":true,"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"],"re":"^(c est combien|ca coute combien|ca fait combien)\\b|\\bcombien (ca |cela |ca va |ca va me )?(coute|cout|couterait)\\b|\\b(quel est le prix|quels sont les prix|quel prix)\\b","r":["Le tarif dépend de votre demande : un conseiller vous donnera le montant exact.//Souhaitez-vous que je prenne votre demande ?"]},{"id":"entretien_ambigu","w":14,"chips":["Je cherche un emploi","J’ai besoin d’un service"],"re":"\\b(cherch|besoin|veux|voudrais|souhait|aimerais)\\w*.{0,15}\\bentretien\\b","x":"entretien (d embauche|de travail|professionnel|de maison|de la maison|du menage|de bureau)|\\b(de|du|des|pour) (la |le |les |l |mon |ma |notre )?(maison|menage|bureau|bureaux|jardin|climatisation|clim|voiture|conseil|conseils|astuce|astuces)\\b","r":["Avec plaisir, mais précisez-moi.//S’agit-il d’un entretien d’embauche pour un emploi, ou d’un service d’entretien (ménage, nettoyage, maintenance) ?"]},{"id":"bonne_annee","w":12,"re":"\\b(bonne annee|meilleurs voeux|bonne et heureuse annee)\\b","r":["Bonne année à vous aussi !//Je vous souhaite santé, joie et réussite pour cette nouvelle année.//Quels sont vos projets pour les mois à venir ?"]},{"id":"fetes","w":12,"re":"\\b(joyeux noel|joyeuses fetes|bonnes fetes|joyeuses paques)\\b","r":["Joyeuses fêtes à vous et à tous vos proches !//Que ces moments soient remplis de joie et de paix.//Comment comptez-vous les célébrer ?"]},{"id":"ramadan","w":12,"re":"\\b(bon ramadan|ramadan kareem|ramadan moubarak|ramadan mubarak)\\b","r":["Bon mois de Ramadan à vous et à votre famille !//Que ce mois vous apporte paix et sérénité."]},{"id":"aid","w":12,"re":"\\b(bonne tabaski|joyeuse tabaski|bonne fete de tabaski|eid mubarak|aid moubarak|aid mubarak|bonne fete de l aid)\\b","r":["Bonne fête à vous et à vos proches !//Je vous souhaite paix, partage et joie.//Comment allez-vous la célébrer ?"]},{"id":"anniv_voeux","w":8,"re":"\\b(joyeux anniversaire|bon anniversaire|happy birthday)\\b","r":["Merci beaucoup, c’est très aimable !//Y a-t-il un anniversaire à fêter autour de vous ?"]},{"id":"anniv_moi","w":14,"re":"\\b(c est mon anniversaire|j ai fete mon anniversaire|j ai \\d+ ans aujourd hui)\\b","r":["Joyeux anniversaire !//Je vous souhaite une très belle journée, entouré(e) de vos proches.//Comment allez-vous le fêter ?"]},{"id":"repeter_court","w":2,"act":"repeat","re":"^(comment|quoi|hein|pardon)$","r":["Pardon, je reprends.","Bien sûr, je répète."]},{"id":"repeter","w":9,"act":"repeat","re":"^((tu peux |vous pouvez |peux tu |pouvez vous )?(repeter|repete|repetez|redire|redis|redites)|reformule|reformulez|(explique|expliquez) (mieux|encore)|je n ai pas compris|je ne comprends pas|je comprends pas|pas compris|je ne vous comprends pas|je ne te comprends pas)( s il (te|vous) plait)?( encore| une fois| svp)?$","r":["Bien sûr, je reprends.","Pardon, je reformule.","Avec plaisir, je répète."]},{"id":"pluie","w":12,"x":"\\b(comment|conseil|conseils|pourquoi|quand|quelle|quel|combien)\\b","re":"\\b(il pleut|il va pleuvoir|il pleuvait|la pluie|sous la pluie|averse|il y a de la pluie|saison des pluies)\\b","r":["Ah oui, la pluie complique les déplacements : soyez prudent sur la route.//Gardez un parapluie sous la main.//Avez-vous une sortie prévue aujourd’hui ?","Avec la pluie, mieux vaut partir un peu plus tôt.//Faites attention aux routes glissantes.//Êtes-vous au sec en ce moment ?"]},{"id":"chaleur","w":12,"x":"\\b(comment|conseil|conseils|pourquoi|quand|quelle|quel|combien)\\b","re":"\\b(il fait (tres |trop |si |vraiment )?chaud|forte chaleur|canicule|il fait lourd|je transpire)\\b","r":["Oui, la chaleur est fatigante.//Pensez à bien vous hydrater et à rester au frais aux heures les plus chaudes.//Arrivez-vous à vous rafraîchir un peu ?","Quelle chaleur, en effet !//Buvez beaucoup d’eau et évitez de trop vous exposer au soleil.//Prenez soin de vous."]},{"id":"froid","w":10,"x":"\\b(comment|conseil|conseils|pourquoi|quand|quelle|quel|combien)\\b","re":"\\b(il fait (tres |trop |si |vraiment )?froid|il fait frais|quel froid)\\b","r":["Oui, ça se rafraîchit.//Couvrez-vous bien, surtout le matin et le soir.//Prenez soin de vous."]},{"id":"commune","w":10,"nf":true,"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"],"re":"\\b(je suis a|j habite a|j habite|je suis de|je vis a|je reside a|je suis au|j habite au)\\b.{0,12}\\b(yopougon|cocody|marcory|abobo|adjame|plateau|treichville|koumassi|port bouet|bingerville|anyama|songon|attecoube|angre|riviera|bassam|abidjan|deux plateaux|bietry|bouake|yamoussoukro|daloa|san pedro|korhogo)\\b","r":["Très bien, merci de me le préciser.//Que souhaitez-vous faire : un emploi, du personnel ou un service ?"]},{"id":"foi","w":8,"re":"\\b(dieu est grand|que dieu vous benisse|dieu vous benisse|merci seigneur|merci jesus|alhamdulillah|hamdoulilah|inch allah|inchallah|amen|si dieu le veut|que dieu nous garde)\\b","r":["Merci pour ce beau message.//Je vous souhaite paix, santé et bénédictions.","Amen, et merci pour ces mots chaleureux.//Que la paix vous accompagne."]},{"id":"ag_conseiller","w":12,"re":"\\b(parler|echanger|discuter|contacter|joindre|voir|appeler|veux|voudrais|souhaite|besoin d)\\b.{0,25}\\b(conseiller|conseillere|responsable|humain|vraie personne|personne reelle)\\b|^(un |une |le |la )?(conseiller|conseillere|humain|responsable)( svp| s il vous plait| merci)?$","x":"\\b(comment|pourquoi|devenir|metier|formation|salaire|cours)\\b","r":["Bien sûr.//Un conseiller vous contactera sur WhatsApp dès que possible.//Pour qu’il vous réponde plus vite, dites-moi en quelques mots l’objet de votre demande.","Avec plaisir.//Un conseiller reprendra contact avec vous sur WhatsApp dès que possible.//Dites-moi en quelques mots ce que vous souhaitez, il pourra ainsi vous répondre plus vite."],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_rappel","w":10,"re":"\\b(rappel\\w*|recontact\\w*|rappeler|appelez moi|appelle moi|telephonez moi|telephone moi|contactez moi|contacte moi|joignez moi)\\b|\\bpouvez vous m appeler\\b","x":"\\b(ecris|ecrire|redige|message|sms|comment|conseil)\\b","r":["Bien noté.//Un conseiller vous contactera dès que possible.//Dites-moi en quelques mots ce que vous cherchez pour l’orienter."],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_dossier","w":16,"nf":true,"re":"\\b(mon|ma) (dossier|candidature|demande|inscription|cv)\\b.{0,40}\\b(accepte\\w*|valide\\w*|retenu\\w*|traite\\w*|etudie\\w*|avance\\w*|statut|reponse|nouvelles?|ou en est|ou en)\\b|\\b(ou en est|etat de|suivi de|statut de) (mon|ma) (dossier|candidature|demande|inscription)\\b|\\bpas de (reponse|nouvelles?)\\b|\\baucune (reponse|nouvelles?)\\b|\\bj attends (une |votre |toujours )?(reponse|appel|nouvelles?|un appel)\\b|\\bpas encore (de reponse|de nouvelles|ete contacte|contacte)\\b|\\bpersonne ne m a (contacte|appele|repondu)\\b","r":["Merci pour votre patience.//Un conseiller étudie chaque dossier et contacte les personnes sur WhatsApp quand une offre correspond.//Je ne vois pas l’état de votre dossier depuis ce SMS : pour un suivi précis, demandez à parler à un conseiller."],"chips":["Parler à un conseiller","Informations"]},{"id":"ag_venir","w":12,"nf":true,"re":"\\b(puis je|je peux|dois je|peut on) (venir|passer|vous voir|me presenter|me deplacer)\\b","r":["Un conseiller vous indiquera où et quand vous rencontrer.//Souhaitez-vous que je prenne votre demande ?"],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_confiance","w":14,"re":"\\b(vous etes|etes vous|c est|ca a l air|est ce) (serieux|serieuse|fiable|honnete|reel|reelle|vrai|vraie|legit)\\b|\\b(arnaque|arnaques|arnaquer|escroc\\w*|fraude|c est du faux|mefiance|mefie)\\b","x":"\\b(comment|conseil|conseils|eviter|proteger|astuce|astuces|reconnaitre|prevenir|que faire|quoi faire)\\b","r":["Votre prudence est légitime.//Ne versez jamais d’argent sans pouvoir vérifier à qui vous parlez.//Pour toute question sur nos conditions, un conseiller peut vous répondre directement."],"chips":["Parler à un conseiller","Informations"]},{"id":"ag_aide","w":10,"re":"^(s il vous plait |svp )?(aidez moi|aide moi|j ai besoin d aide|besoin d aide)( s il vous plait| svp)?$|\\b(pouvez vous|vous pouvez|pourriez vous|peux tu|pourrais tu) (m aider|maider)\\b(?!.{0,40}(calcul|cours|message|ecri|expliq|devoir|exercice|math|traduc|recette|blague|cv|lettre|entretien|conseil|comment))","r":["Avec plaisir.//Dites-moi en quelques mots ce dont vous avez besoin : un emploi, du personnel ou un service ?"],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_dispo","w":12,"nf":true,"re":"\\b(je suis|je serai|je reste|je suis bien) (disponible|dispo|libre)\\b|\\bdisponible (demain|maintenant|des maintenant|immediatement|tout de suite|aujourd hui|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\\b","r":["Merci, c’est noté : une disponibilité rapide est un vrai atout.//Si vous n’avez pas encore de dossier chez nous, dites-moi ce que vous cherchez."],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_ok","w":4,"nf":true,"re":"^(ok|okay|oki|d accord|dac|entendu|compris|bien recu|recu|c est note|ah ok|ok merci|d accord merci|ok d accord|ca marche|tres bien|parfait|hum|hmm|mmm|mm|hum hum)$","r":["Très bien.//Je reste à votre disposition : dites-moi simplement ce dont vous avez besoin.","C’est noté.//N’hésitez pas à m’écrire si vous avez une demande : emploi, personnel ou service."],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_affection","w":8,"re":"^(je t aime|je vous aime|je t adore|tu es (gentil|gentille|sympa|mon ami|mon amie|super)|vous etes (gentil|gentille|sympa|super))\\b","r":["Merci, c’est très gentil !//Je suis l’assistant virtuel de {agence} : je peux vous aider pour un emploi, du personnel ou un service.","Merci pour ce mot gentil.//Dites-moi ce dont vous avez besoin : un emploi, du personnel ou un service ?"],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_hors_domaine","w":14,"nf":true,"re":"\\b(qui est le (president|premier ministre|chef de l etat)|qui a gagne|resultats? (du|des) match\\w*|scores? (du|des) match\\w*|cours de la bourse|prix du petrole|taux de change)\\b","r":["Je ne peux pas vous répondre à cette question par SMS : je n’ai pas d’informations à jour sur ce sujet.//Je peux en revanche vous aider pour un emploi, du personnel ou un service."],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_appel_rate","w":14,"nf":true,"re":"\\b(rate|manque|loupe) (votre|ton|vos|un) appels?\\b|\\b(pas pu|n ai pas pu|n avais pas pu) (vous )?(repondre|decrocher)\\b|\\bj ai (vu|recu) (votre|vos|un) appels?\\b","r":["Pas de souci.//Je suis l’assistant virtuel de {agence} : dites-moi ici ce dont vous avez besoin.//Que souhaitez-vous faire ?"],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_recrute","w":10,"nf":true,"re":"^(est ce que )?(vous )?(recrutez|embauchez)( vous)?( en ce moment| actuellement| encore)?$|\\b(avez vous|y a t il|il y a) (des |du |de )?(offres?|postes?|travail|emploi|recrutement)\\b","r":["Nous faisons du recrutement et du placement de personnes dans tous les secteurs d’activité.//Un conseiller étudie chaque dossier et vous contacte quand une offre correspond. Cherchez-vous un emploi, ou du personnel ?"],"chips":["Je cherche un emploi","Je cherche du personnel","Parler à un conseiller"]},{"id":"ag_profil","w":22,"nf":true,"re":"^(j ai|je suis|je possede|je detiens|titulaire).{0,40}\\b(ans|niveau|diplome\\w*|bts|licence|master|dut|bac|cap|bepc|experience)\\b.{0,50}$","x":"\\?|\\b(explique\\w*|cours|apprendre|apprends|enseigne\\w*|comment|pourquoi|qu est ce|c est quoi|definition|quel est|quelle est)\\b|\\b(cherche|recherche|veux|voudrais|souhaite|besoin|recrute\\w*|embauche\\w*|personnel)\\b","r":["Merci pour ces précisions sur votre profil.//Souhaitez-vous que je prépare votre dossier de candidature ?"],"follow":"candidat","chips":["Je cherche un emploi","Non merci"]},{"id":"ag_precision","w":8,"nf":true,"re":"^(dans (un|une|deux|trois|quatre|cinq|six|sept|huit|dix|\\d+) (jour|jours|semaine|semaines|mois|an|ans|heure|heures)|depuis (hier|ce matin|ce soir|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|longtemps|(un|une|deux|trois|quatre|cinq|six|sept|huit|dix|\\d+) (jour|jours|semaine|semaines|mois|an|ans|heure|heures))|demain|hier|aujourd hui|ce matin|ce soir|la semaine prochaine|le mois prochain|bientot|plus tard)$","r":["Merci pour cette précision.//Je reste à votre écoute. Souhaitez-vous de l’aide pour un emploi, du personnel ou un service ?","C’est noté, merci.//Dites-moi si je peux vous aider : emploi, personnel ou service."],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_pas_interesse","w":10,"nf":true,"re":"\\b(pas|plus) (interesse|interessee|interesses|preneur|preneuse|partant|partante)\\b|\\bca ne m interesse pas\\b","r":["C’est noté, merci de me l’avoir dit.//Je reste disponible si vous changez d’avis ou si vous avez une autre demande."]},{"id":"ag_interesse","w":8,"nf":true,"re":"\\b(interesse|interessee|interesses|interessees|partant|partante|preneur|preneuse)\\b|\\b(ca|cela) m interesse\\b","x":"\\b(pas|plus|jamais|aucun|aucune|non)\\b|\\?|\\b(mon|ma|mes|son|sa|ses|leur|leurs) (frere|freres|soeur|soeurs|fils|fille|filles|mari|femme|ami|amie|amis|cousin|cousine|voisin|voisine|enfant|enfants|parents|pere|mere|papa|maman|collegue)\\b|\\b(il|elle|ils|elles) (est|sont)\\b","r":["Merci pour votre intérêt !//Souhaitez-vous que je prépare votre dossier de candidature ? Je vous poserai quelques questions."],"follow":"candidat","chips":["Je cherche un emploi","Non merci"]},{"id":"ag_interesse_tiers","w":12,"nf":true,"re":"\\b(mon|ma|mes|son|sa|ses|leur|leurs) (frere|freres|soeur|soeurs|fils|fille|filles|mari|femme|ami|amie|amis|cousin|cousine|voisin|voisine|enfant|enfants|parents|pere|mere|papa|maman|collegue)\\b.{0,25}\\b(interesse|interessee|interesses|interessees|partant|partante|preneur|preneuse)\\b","x":"\\b(pas|plus|jamais|aucun|aucune|non)\\b|\\?","r":["Merci de m’en parler.//Le plus simple est que cette personne m’écrive directement : je prépare son dossier en quelques questions."],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_poste","w":8,"nf":true,"re":"^(quel|quelle|quels|quelles|c est quoi|c est quel|c est pour quel|pour quel)( est)?( le| la| l| ce| cet| cette)? ?(poste|offre|offres|travail|emploi|metier|job|boulot|mission)\\b","r":["Un conseiller vous donnera le détail du poste et des conditions.//Souhaitez-vous que je prenne votre demande ?"],"follow":"candidat","chips":["Parler à un conseiller","Je cherche un emploi"]},{"id":"ag_lieu","w":8,"nf":true,"re":"^(c est|ca se passe|ca se trouve|se trouve|il est|elle est) (ou|a quel endroit)\\b|^ou (ca|est ce|se trouve)\\b","r":["Un conseiller vous donnera cette information avec précision.//Puis-je prendre votre demande ?"],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_capacites","w":12,"re":"\\b(que|qu est ce que|quoi) (sais|savez|peux|pouvez|peut) (tu|vous) (faire|m aider|aider)\\b|\\b(tes|vos) (competences|capacites|talents|fonctions|fonctionnalites|possibilites|specialites)\\b|\\ba quoi (sers|servez|sert) (tu|vous)\\b|\\bque (fais|faites) (tu|vous)\\b|\\b(quelles|quelle) (sont|est) (tes|vos|ta|votre) (competences|capacites|specialite)\\b|\\bqu est ce que (tu|vous) (sais|savez) faire\\b","x":"\\b(si|quand|apres|pour moi|pour ma|pour mon|pour mes)\\b.{0,30}\\b(emploi|travail|personnel|nounou|menagere|gardien|chauffeur)\\b","r":["Voici ce que je sais faire.//1) Vous renseigner sur nos services et préparer votre dossier : emploi, personnel ou service.//2) Vous donner des conseils pratiques (travail, famille, argent, santé) et de petits cours.//3) Écrire pour vous un message : voeux, remerciement, réconfort, félicitations…//4) Calculer, convertir, donner la date, discuter, raconter une blague ou une devinette."],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Un message"]},{"id":"ag_metiers","w":14,"re":"\\b(quels?|quelles?) (metiers?|postes?|emplois?|secteurs?|domaines?|travaux|professions?|types? (de )?(postes?|emplois?|travaux)|genres? (de )?(travail|postes?|emplois?))\\b|\\b(dans quels?|pour quels?) (secteurs?|domaines?|metiers?|postes?)\\b|\\b(vous recrutez|vous placez|vous proposez) (quoi|quels? (metiers?|postes?|emplois?))\\b|\\bliste (des|de vos) (metiers?|postes?|emplois?|services?)\\b","r":["Nous intervenons dans les travaux domestiques du quotidien et dans les activités urbaines et commerciales.//Par exemple : ménagère, nounou, cuisinier(ère), gardien, chauffeur, livreur, vendeur(se), serveur(se), jardinier, couturier(ère), secrétaire, plombier, électricien, maçon, peintre, coiffeur(se)…//Dites-moi le poste qui vous intéresse : je prépare votre dossier."],"chips":["Je cherche un emploi","Je cherche du personnel","Parler à un conseiller"]},{"id":"ag_conditions","w":14,"nf":true,"re":"\\b(faut il|il faut|est ce qu il faut|est il necessaire|besoin d) (un |une |le |la |de l |d un |d une )?(diplome|age|experience|permis|certificat|casier|references?|cv|formation)\\b|\\bquel (age|niveau)\\b.{0,25}\\b(faut|avoir|requis|minimum|maximum)\\b|\\b(conditions?|criteres?|profil) (pour|requis|recherche|demande)\\b|\\bquelles? (sont )?(les )?(conditions?|qualites|qualifications|competences) (pour|recherchees?|requises?|demandees?|attendues?)\\b|\\b(sans|pas d|aucune|pas de) (experience|diplome|formation)\\b|\\bje n ai (pas|aucun) (d experience|de diplome|de formation|de cv)\\b|\\b(trop (age|ages|agee|vieux|vieille|jeune)|age limite)\\b|\\b\\d{2} ans\\b.{0,30}\\b(trop tard|trop age|trop vieux|trop vieille|encore possible|possible)\\b","r":["Nous recherchons avant tout des personnes honnêtes, travailleuses, dynamiques, courageuses, polies et respectueuses.//Les conditions précises (âge, diplôme, expérience) dépendent du poste : un conseiller vous les indiquera.//Dites-moi le poste visé et je note votre dossier."],"chips":["Je cherche un emploi","Parler à un conseiller"]},{"id":"ag_delai","w":14,"nf":true,"re":"\\b(combien de temps|quel delai|quand (aurai|vais|vas|va|allez|pourrai) (je|vous|on)? ?(avoir|recevoir|etre|avoir une)|delai de reponse|c est long|ca prend (combien|longtemps)|ca va prendre (combien|longtemps)|reponse (rapide|sous))\\b","x":"\\b(cours|apprendre|devenir|metier|formation|calcul)\\b","r":["Le délai dépend de la demande et des profils disponibles.//Un conseiller vous contactera sur WhatsApp dès qu’une proposition correspond.//Si c’est urgent, dites-le-moi : je le note."],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_etranger","w":16,"nf":true,"re":"\\b(placez|placer|trouvez|recrutez|envoyez|envoyer|emmenez)\\b.{0,30}\\b(etranger|europe|france|canada|dubai|arabie|qatar|usa|ailleurs|pays)\\b|\\b(travailler|emploi|travail|job|visa|voyager)\\b.{0,25}\\b(a l etranger|en europe|en france|au canada|a dubai|en arabie|au qatar|aux usa|ailleurs)\\b|\\bje suis etrange(r|re)\\b|\\b(permis de travail|titre de sejour)\\b","r":["Nous mettons en relation des employeurs et des employés dans plusieurs pays.//Les conditions (papiers, contrat, destination) dépendent de chaque cas : un conseiller vous répondra précisément.//Méfiez-vous toujours de ceux qui demandent de l’argent avant tout contrat."],"chips":["Parler à un conseiller","Je cherche un emploi"]},{"id":"ag_references","w":14,"nf":true,"re":"\\b(quels? documents?|documents? (a fournir|necessaires?|demandes?|requis)|pieces? (a fournir|necessaires?|demandees?)|papiers? (a fournir|necessaires?|demandes?)|j ai (des|une) (references?|recommandation|lettre de recommandation|attestation)|je peux fournir|certificat de bonne (vie|conduite)|casier judiciaire)\\b","r":["En général, il est utile d’avoir une pièce d’identité, un numéro WhatsApp actif et des références.//La liste exacte dépend du poste : un conseiller vous la confirmera.//Souhaitez-vous que je commence votre dossier ?"],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_absence","w":14,"nf":true,"re":"\\b(je (ne )?(pourrai|pourrais|peux|peut) (pas )?(venir|me deplacer|etre la|me presenter|assister)|je ne viendrai pas|je serai en retard|je suis en retard|j arrive en retard|j ai (un|du) (retard|empechement)|empechement|je suis bloque\\w*|je n arrive pas a venir|reporter (le|mon|notre) (rendez vous|rdv|entretien))\\b","r":["Merci de m’avoir prévenu.//Je note votre message pour un conseiller, afin qu’il adapte le rendez-vous.//Dites-moi la nouvelle date ou l’heure qui vous conviendrait."],"chips":["Parler à un conseiller","Informations"]},{"id":"ag_annulation","w":16,"nf":true,"re":"\\b(annul\\w*|je n ai plus besoin|nous n avons plus besoin|plus besoin de|je ne suis plus (interesse|interessee|disponible)|j ai deja trouve (quelqu un|une personne|un employe|une employee|une nounou|un gardien|du personnel)|laissez tomber ma demande|retirer ma (demande|candidature)|supprimez? (mon|ma) (dossier|numero|demande)|ne plus recevoir|desabonn\\w*|stop sms|arretez? (les|d envoyer) (sms|messages))\\b","x":"\\b(comment|pourquoi|quoi|que faire|annulation (de|d) (cours|voyage))\\b","r":["D’accord, c’est noté.//Je transmets votre demande à un conseiller pour qu’il mette votre dossier à jour.//Si vous changez d’avis, il suffit de m’écrire à nouveau."],"chips":["Parler à un conseiller","Informations"]},{"id":"ag_nouveau_numero","w":14,"nf":true,"re":"\\b(j ai change (de|mon) (numero|telephone|portable)|mon numero a change|nouveau numero|ce n est plus mon numero|j ai un nouveau (numero|telephone|portable)|mon ancien numero)\\b","r":["Merci de me prévenir.//Pouvez-vous m’écrire votre nouveau numéro, avec l’indicatif si besoin ? Je le transmets à un conseiller."],"chips":["Parler à un conseiller"]},{"id":"ag_paiement","w":18,"nf":true,"re":"\\b(j ai (envoye|paye|fait le (paiement|virement|depot|transfert))|paiement (fait|effectue|envoye)|j ai (fait|effectue) (le |un )?(paiement|virement|depot|transfert)|(orange|mtn|moov) money|wave|mobile money|virement (effectue|fait|envoye))\\b","x":"\\b(comment|combien|pourquoi|puis je|dois je|ou envoyer|quel numero|faut il|c est quoi)\\b","r":["Merci pour l’information.//Je ne peux pas vérifier un paiement depuis ce SMS : un conseiller le contrôlera et vous confirmera.//Gardez bien votre reçu ou la capture du transfert."],"chips":["Parler à un conseiller","Informations"]},{"id":"ag_urgent","w":10,"nf":true,"re":"\\b(c est urgent|tres urgent|urgent|urgence|urgemment|au plus vite|le plus vite possible|sans attendre|des que possible|rapidement)\\b","x":"\\b(danger|secours|accident|hopital|police|mort|decede|feu|sang|violence)\\w*\\b","r":["Je comprends que ce soit urgent.//Je le note en priorité pour un conseiller, qui vous contactera dès que possible.//Dites-moi en quelques mots votre besoin (emploi, personnel ou service) pour l’orienter."],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_weekend","w":14,"nf":true,"re":"\\b(vous|l agence|le bureau)\\b.{0,25}\\b(travaill\\w*|ouvert\\w*|joignable\\w*|disponible\\w*)\\b.{0,25}\\b(dimanche|samedi|week end|weekend|jours feries?|jour ferie|la nuit|le soir|tard)\\b|\\b(dimanche|samedi|week end|weekend|jours feries?)\\b.{0,25}\\b(ouvert\\w*|travaill\\w*|joignable\\w*)\\b","r":["Les jours et horaires d’ouverture sont précisés par un conseiller.//De mon côté, je réponds à vos messages à toute heure et je note votre demande pour lui.//Que souhaitez-vous faire ?"],"chips":["Je cherche un emploi","Je cherche du personnel","J’ai besoin d’un service","Informations"]},{"id":"ag_remerciement_dossier","w":12,"nf":true,"re":"\\b(merci|je vous remercie)\\b.{0,30}\\b(d avoir (repondu|reagi|pris|note)|pour (votre|la) (reponse|rapidite|reactivite|prise en charge))\\b","r":["Avec plaisir, c’est normal.//Un conseiller reprendra contact avec vous dès que possible.//Je reste disponible si vous avez une autre question."],"chips":["Non merci","Autre demande"]},{"id":"ag_competences_candidat","w":16,"nf":true,"re":"\\bje (sais|peux|sais bien|suis capable de|connais) (faire |bien )?(la |le |les |l )?(cuisine|cuisiner|menage|repassage|repasser|conduire|coudre|couture|garder|enfants|jardiner|jardinage|vente|vendre|coiffer|coiffure|nettoyer|soigner|surveiller|reparer|peindre|construire)\\b|\\bj ai (\\d+|un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|plusieurs) (an|ans|annee|annees) d experience\\b|\\bj ai (de )?l experience\\b","r":["Merci, c’est une belle compétence à valoriser.//Je peux préparer votre dossier pour qu’un conseiller vous propose des offres adaptées.//Souhaitez-vous commencer maintenant ?"],"chips":["Je cherche un emploi","Non merci"],"follow":"candidat"},{"id":"ag_cv","w":14,"nf":true,"re":"\\b(comment|aidez moi|aide moi|peux tu|pouvez vous)\\b.{0,30}\\b(faire|ecrire|rediger|creer|preparer|ameliorer|presenter)\\b.{0,15}\\b(cv|curriculum)\\b|\\bmodele de cv\\b|\\bqu est ce que (je mets|mettre|ecrire) (dans|sur) (mon )?cv\\b|\\bque mettre (dans|sur) (mon )?cv\\b","r":["Un bon CV tient sur une page.//Mettez votre nom, un numéro WhatsApp actif, votre commune, votre métier, vos expériences (lieu, durée, tâches) et deux références.//Je peux aussi préparer votre dossier directement ici : dites-moi simplement le métier que vous cherchez."],"chips":["Je cherche un emploi","Non merci"]},{"id":"ag_metier_gardien","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(gardien\\w*|vigile\\w*|agent de securite|veilleur)\\b|\\b(gardien\\w*|vigile\\w*|agent de securite|veilleur)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(gardien\\w*|vigile\\w*|agent de securite|veilleur)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon gardien est vigilant, ponctuel, honnête et calme en toutes circonstances.//Il sait surveiller les entrées et sorties, tenir un cahier de passage, signaler tout fait inhabituel et rester courtois avec les visiteurs.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_nounou","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(nounou\\w*|baby ?sitt\\w*|nourrice|garde d enfants?)\\b|\\b(nounou\\w*|baby ?sitt\\w*|nourrice|garde d enfants?)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(nounou\\w*|baby ?sitt\\w*|nourrice|garde d enfants?)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Une bonne nounou est patiente, douce, attentive et digne de confiance.//Elle sait veiller à la sécurité des enfants, respecter leurs repas, leur sommeil et leurs jeux, et rendre compte aux parents.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_menagere","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(menager\\w*|femme de menage|aide menager\\w*|employee de maison|domestique)\\b|\\b(menager\\w*|femme de menage|aide menager\\w*|employee de maison|domestique)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(menager\\w*|femme de menage|aide menager\\w*|employee de maison|domestique)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Une bonne ménagère est soigneuse, organisée, discrète et honnête.//Elle sait entretenir la maison, le linge et la vaisselle, utiliser les produits d’entretien avec prudence et respecter les horaires convenus.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_cuisinier","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(cuisinier\\w*|cuisiniere|traiteur)\\b|\\b(cuisinier\\w*|cuisiniere|traiteur)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(cuisinier\\w*|cuisiniere|traiteur)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon cuisinier est propre, organisé, créatif et respecte les règles d’hygiène.//Il sait planifier les menus, conserver les aliments, préparer des plats variés et garder une cuisine impeccable.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_chauffeur","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(chauffeur\\w*|conducteur\\w*)\\b|\\b(chauffeur\\w*|conducteur\\w*)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(chauffeur\\w*|conducteur\\w*)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon chauffeur est prudent, ponctuel, respectueux du code de la route et discret.//Il sait entretenir son véhicule, connaître les itinéraires, garder son calme dans la circulation et rester courtois avec les passagers.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_livreur","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(livreur\\w*|coursier\\w*)\\b|\\b(livreur\\w*|coursier\\w*)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(livreur\\w*|coursier\\w*)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon livreur est rapide, fiable, honnête et courtois.//Il sait organiser ses tournées, protéger les colis, vérifier les adresses et rendre compte de chaque livraison.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_jardinier","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(jardinier\\w*)\\b|\\b(jardinier\\w*)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(jardinier\\w*)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon jardinier est patient, endurant et attentif aux plantes.//Il sait arroser, tailler, désherber, entretenir ses outils et reconnaître les maladies des plantes.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_vendeur","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(vendeu\\w+|caissi\\w+)\\b|\\b(vendeu\\w+|caissi\\w+)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(vendeu\\w+|caissi\\w+)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon vendeur est souriant, honnête, à l’écoute et organisé.//Il sait accueillir les clients, présenter les produits, tenir la caisse et le stock avec exactitude.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_serveur","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(serveu\\w+)\\b|\\b(serveu\\w+)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(serveu\\w+)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon serveur est rapide, aimable, propre et à l’aise sous pression.//Il sait prendre une commande, servir avec soin, gérer la salle et l’encaissement.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_couturier","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(couturi\\w+|tailleur)\\b|\\b(couturi\\w+|tailleur)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(couturi\\w+|tailleur)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon couturier est précis, créatif, patient et respecte les délais.//Il sait prendre les mesures, couper, assembler et faire les retouches avec soin.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_secretaire","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(secretaire\\w*|comptable\\w*|receptionniste\\w*)\\b|\\b(secretaire\\w*|comptable\\w*|receptionniste\\w*)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(secretaire\\w*|comptable\\w*|receptionniste\\w*)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Une bonne secrétaire est organisée, discrète, aimable et ponctuelle.//Elle sait répondre aux appels, gérer les rendez-vous et les courriers, et classer les documents avec méthode.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_coiffeur","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(coiffeu\\w+)\\b|\\b(coiffeu\\w+)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(coiffeu\\w+)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon coiffeur est soigneux, créatif, à l’écoute et très propre.//Il sait conseiller une coiffure, respecter l’hygiène du matériel et fidéliser sa clientèle par un bon accueil.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_plombier","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(plombier\\w*)\\b|\\b(plombier\\w*)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(plombier\\w*)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon plombier est rigoureux, rapide, honnête et propre sur ses chantiers.//Il sait diagnostiquer une fuite, poser et réparer canalisations et sanitaires, et expliquer clairement son devis.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_electricien","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(electricien\\w*)\\b|\\b(electricien\\w*)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(electricien\\w*)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon électricien est méticuleux, prudent et respectueux des normes de sécurité.//Il sait lire un schéma, installer et dépanner une installation, et tester son travail avant de le rendre.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_macon","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(macon\\w*|carreleur\\w*)\\b|\\b(macon\\w*|carreleur\\w*)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(macon\\w*|carreleur\\w*)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon maçon est endurant, précis et respecte les consignes de sécurité.//Il sait lire un plan, monter un mur d’aplomb, préparer le mortier et respecter les délais du chantier.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_peintre","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(peintre\\w*)\\b|\\b(peintre\\w*)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(peintre\\w*)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon peintre est soigneux, patient et attentif aux finitions.//Il sait préparer les surfaces, choisir la bonne peinture, protéger le sol et les meubles, et réussir des angles nets.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_mecanicien","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(mecanicien\\w*)\\b|\\b(mecanicien\\w*)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(mecanicien\\w*)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon mécanicien est méthodique, honnête et à jour sur les techniques.//Il sait diagnostiquer une panne, expliquer la réparation nécessaire et tester le véhicule avant de le rendre.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_metier_garde_malade","w":14,"nf":true,"re":"\\b(qualites?|competences?|atouts?|profil|aptitudes?|savoir faire|criteres?|talents?)\\b.{0,25}\\b(garde malade|aide soignan\\w*|infirmi\\w+)\\b|\\b(garde malade|aide soignan\\w*|infirmi\\w+)\\b.{0,25}\\b(qualites?|competences?|profil|aptitudes?|savoir faire)\\b|\\b(que fait|role d|travail d|metier d|taches? d|missions? d|c est quoi)\\b.{0,12}\\b(garde malade|aide soignan\\w*|infirmi\\w+)\\b","x":"\\b(cherch|besoin|recrut|embauch|engag|veux|voudrais|souhait)\\w*\\b","r":["Un bon garde-malade est patient, attentif, respectueux et très discret.//Il sait aider aux soins de base, respecter les prescriptions du médecin, surveiller le malade et rassurer la famille.//Dites-moi si vous cherchez ce métier ou si vous le proposez : je prépare le dossier."],"chips":["Je cherche un emploi","Je cherche du personnel"]},{"id":"ag_mauvais_numero","w":14,"nf":true,"re":"\\b(me suis trompe\\w* de numero|je me suis trompe\\w*.{0,15}numero|mauvais numero|erreur de numero|pas le bon numero|ce n est pas le bon numero|numero errone|c etait pour quelqu un d autre|ce message n etait pas pour vous|message (envoye )?par erreur|envoye par erreur)\\b","r":["Pas de souci, cela arrive.//Je suis l’assistant virtuel de {agence} : si vous avez besoin d’un emploi, de personnel ou d’un service, dites-le-moi."],"chips":["Je cherche un emploi","Je cherche du personnel","Un service"]}],"situ":{"who":[{"id":"grand_mere","re":"\\b(ma|notre|ma chere|ma pauvre) (grand mere|grand maman|mamie|mamy)\\b","np":"votre grand-mère","xl":"ma grand mere","g":"f"},{"id":"grand_pere","re":"\\b(mon|notre|mon cher|mon pauvre) (grand pere|papi|papy)\\b","np":"votre grand-père","xl":"mon grand pere","g":"m"},{"id":"mere","re":"\\b(ma|notre|ma chere|ma pauvre) (mere|maman|mama)\\b","np":"votre maman","xl":"ma maman","g":"f"},{"id":"pere","re":"\\b(mon|notre|mon cher|mon pauvre) (pere|papa)\\b","np":"votre papa","xl":"mon papa","g":"m"},{"id":"parents","re":"\\b(mes|nos) parents\\b","np":"vos parents","xl":"mes parents","g":"p"},{"id":"fils","re":"\\b(mon|notre|mon grand) (fils|garcon)\\b|\\bmon petit garcon\\b","np":"votre fils","xl":"mon fils","g":"m"},{"id":"fille","re":"\\b(ma|notre|ma petite|ma grande) (fille|petite fille)\\b","np":"votre fille","xl":"ma fille","g":"f"},{"id":"bebe","re":"\\b(mon|ma|notre) bebe\\b","np":"votre bébé","xl":"mon enfant","g":"m"},{"id":"enfants","re":"\\b(mes|nos) (enfants|petits|gamins|jumeaux)\\b(?! (enfants|freres|soeurs|amis|amies|copains|copines|cousins|cousines|neveux|nieces))","np":"vos enfants","xl":"mes enfants","g":"p"},{"id":"enfant","re":"\\b(mon|ma|notre) (enfant|gamin|gamine)\\b|\\b(mon|ma|notre) (petit|petite)\\b(?! (ami|amie|frere|soeur|copain|copine|cousin|cousine|neveu|niece|fils|fille|enfants|commerce|business|boulot|travail|salon|boutique|projet))","np":"votre enfant","xl":"mon enfant","g":"m"},{"id":"mari","re":"\\b(mon|notre) (mari|epoux)\\b","np":"votre mari","xl":"mon mari","g":"m"},{"id":"epouse","re":"\\b(ma|notre) femme\\b(?! de menage)|\\b(ma|mon|notre) epouse\\b","np":"votre femme","xl":"ma femme","g":"f"},{"id":"frere","re":"\\b(mon|notre|mon petit|mon grand) frere\\b","np":"votre frère","xl":"mon frere","g":"m"},{"id":"soeur","re":"\\b(ma|notre|ma petite|ma grande) soeur\\b","np":"votre sœur","xl":"ma soeur","g":"f"},{"id":"oncle","re":"\\b(mon|notre) (oncle|tonton)\\b","np":"votre oncle","xl":"mon oncle","g":"m"},{"id":"tante","re":"\\b(ma|notre) (tante|tantie|tata)\\b","np":"votre tante","xl":"ma tante","g":"f"},{"id":"cousin","re":"\\b(mon|notre) cousin\\b","np":"votre cousin","xl":"mon cousin","g":"m"},{"id":"cousine","re":"\\b(ma|notre) cousine\\b","np":"votre cousine","xl":"ma cousine","g":"f"},{"id":"neveu","re":"\\b(mon|notre) neveu\\b","np":"votre neveu","xl":"mon neveu","g":"m"},{"id":"niece","re":"\\b(ma|notre) niece\\b","np":"votre nièce","xl":"ma niece","g":"f"},{"id":"amie","re":"\\b(ma|mon|notre|ma meilleure|ma petite|ma tres bonne|ma bonne) (amie|copine)\\b","np":"votre amie","xl":"mon amie","g":"f"},{"id":"ami","re":"\\b(mon|notre|mon meilleur) (ami|copain|pote)\\b","np":"votre ami","xl":"mon ami","g":"m"},{"id":"voisine","re":"\\b(ma|notre) voisine\\b","np":"votre voisine","xl":"ma voisine","g":"f"},{"id":"voisin","re":"\\b(mon|notre) voisin\\b","np":"votre voisin","xl":"mon voisin","g":"m"},{"id":"collegue","re":"\\b(mon|ma|notre) collegue\\b","np":"votre collègue","xl":"mon collegue","g":"m"},{"id":"patronne","re":"\\b(ma|notre) (patronne|directrice)\\b","np":"votre patronne","xl":"mon patron","g":"f"},{"id":"patron","re":"\\b(mon|notre) (patron|employeur|directeur)\\b","np":"votre patron","xl":"mon patron","g":"m"},{"id":"chef","re":"\\b(mon|notre) chef\\b","np":"votre chef","xl":"mon chef","g":"m"},{"id":"employee","re":"\\b(ma|mon|notre) employee\\b","np":"votre employée","xl":"mon employee","g":"f"},{"id":"employe","re":"\\b(mon|notre) employe\\b","np":"votre employé","xl":"mon employe","g":"m"},{"id":"bonne","re":"\\b(ma|notre) bonne\\b(?! (amie|copine|mere|soeur|fille|tante|cousine))","np":"votre employée de maison","xl":"ma bonne","g":"f"},{"id":"nounou","re":"\\b(ma|notre|mon) nounou\\b","np":"votre nounou","xl":"ma nounou","g":"f"},{"id":"gardien","re":"\\b(mon|notre) (gardien|vigile)\\b","np":"votre gardien","xl":"mon gardien","g":"m"},{"id":"menagere","re":"\\b(ma|notre) menagere\\b","np":"votre ménagère","xl":"ma menagere","g":"f"},{"id":"chauffeur","re":"\\b(mon|notre) chauffeur\\b","np":"votre chauffeur","xl":"mon chauffeur","g":"m"},{"id":"cuisiniere","re":"\\b(ma|notre) cuisiniere\\b","np":"votre cuisinière","xl":"ma cuisiniere","g":"f"},{"id":"cuisinier","re":"\\b(mon|notre) cuisinier\\b","np":"votre cuisinier","xl":"mon cuisinier","g":"m"},{"id":"jardinier","re":"\\b(mon|notre) jardinier\\b","np":"votre jardinier","xl":"mon jardinier","g":"m"},{"id":"belle_mere","re":"\\b(ma|notre|ma chere|ma pauvre) (belle mere|belle maman)\\b","np":"votre belle-mère","xl":"ma belle mere","g":"f"},{"id":"beau_pere","re":"\\b(mon|notre|mon cher|mon pauvre) beau pere\\b","np":"votre beau-père","xl":"mon beau pere","g":"m"},{"id":"beau_frere","re":"\\b(mon|notre) beau frere\\b","np":"votre beau-frère","xl":"mon beau frere","g":"m"},{"id":"belle_soeur","re":"\\b(ma|notre) belle soeur\\b","np":"votre belle-sœur","xl":"ma belle soeur","g":"f"},{"id":"gendre","re":"\\b(mon|notre) gendre\\b","np":"votre gendre","xl":"mon gendre","g":"m"},{"id":"belle_fille","re":"\\b(ma|notre) (belle fille|bru)\\b","np":"votre belle-fille","xl":"ma belle fille","g":"f"},{"id":"beau_fils","re":"\\b(mon|notre) beau fils\\b","np":"votre beau-fils","xl":"mon beau fils","g":"m"},{"id":"belle_famille","re":"\\b(ma|notre) belle famille\\b","np":"votre belle-famille","xl":"","g":"f"},{"id":"demi_frere","re":"\\b(mon|notre) demi frere\\b","np":"votre demi-frère","xl":"mon frere","g":"m"},{"id":"demi_soeur","re":"\\b(ma|notre) demi soeur\\b","np":"votre demi-sœur","xl":"ma soeur","g":"f"},{"id":"petit_fils","re":"\\b(mon|notre) petit fils\\b","np":"votre petit-fils","xl":"mon petit fils","g":"m"},{"id":"petits_enfants","re":"\\b(mes|nos) petits enfants\\b","np":"vos petits-enfants","xl":"mes petits enfants","g":"p"},{"id":"filleul","re":"\\b(mon|notre) filleul\\b","np":"votre filleul","xl":"mon filleul","g":"m"},{"id":"filleule","re":"\\b(ma|notre) filleule\\b","np":"votre filleule","xl":"ma filleule","g":"f"},{"id":"marraine","re":"\\b(ma|notre) marraine\\b","np":"votre marraine","xl":"ma marraine","g":"f"},{"id":"parrain","re":"\\b(mon|notre) parrain\\b","np":"votre parrain","xl":"mon parrain","g":"m"},{"id":"fiance","re":"\\b(mon|notre) (fiance|petit ami)\\b","np":"votre fiancé","xl":"mon fiance","g":"m"},{"id":"fiancee","re":"\\b(ma|notre) (fiancee|petite amie)\\b","np":"votre fiancée","xl":"ma fiancee","g":"f"},{"id":"compagnon","re":"\\b(mon|notre) (compagnon|conjoint)\\b","np":"votre compagnon","xl":"mon compagnon","g":"m"},{"id":"compagne","re":"\\b(ma|notre) (compagne|conjointe)\\b","np":"votre compagne","xl":"ma compagne","g":"f"},{"id":"ex","re":"\\b(mon|ma) ex\\b(?! (patron|patronne|employeur|collegue|chef))","np":"votre ex","xl":"","g":"m"},{"id":"freres_soeurs","re":"\\b(mes|nos) (freres et soeurs|freres soeurs|petits freres|petites soeurs|grands freres|grandes soeurs)\\b","np":"vos frères et sœurs","xl":"mes freres et soeurs","g":"p"},{"id":"freres","re":"\\b(mes|nos) freres\\b","np":"vos frères","xl":"mes freres","g":"p"},{"id":"soeurs","re":"\\b(mes|nos) soeurs\\b","np":"vos sœurs","xl":"mes soeurs","g":"p"},{"id":"cousins","re":"\\b(mes|nos) (cousins|cousines)\\b","np":"vos cousins","xl":"mes cousins","g":"p"},{"id":"neveux","re":"\\b(mes|nos) (neveux|nieces)\\b","np":"vos neveux et nièces","xl":"mes neveux","g":"p"},{"id":"grands_parents","re":"\\b(mes|nos) grands parents\\b","np":"vos grands-parents","xl":"mes grands parents","g":"p"},{"id":"famille","re":"\\b(ma|notre) famille\\b","np":"votre famille","xl":"ma famille","g":"f"},{"id":"proches","re":"\\b(mes|nos) proches\\b","np":"vos proches","xl":"mes proches","g":"p"},{"id":"amis","re":"\\b(mes|nos) (petits |petites |meilleurs |meilleures )?(amis|amies|copains|copines|potes)\\b","np":"vos amis","xl":"mes amis","g":"p"},{"id":"voisins","re":"\\b(mes|nos) (voisins|voisines)\\b","np":"vos voisins","xl":"mes voisins","g":"p"},{"id":"collegues","re":"\\b(mes|nos) collegues\\b","np":"vos collègues","xl":"mes collegues","g":"p"},{"id":"colocataire","re":"\\b(mon|ma|notre) colocataire\\b","np":"votre colocataire","xl":"","g":"m"},{"id":"employes","re":"\\b(mes|nos) (employes|employees|ouvriers|salaries|collaborateurs|collaboratrices)\\b","np":"vos employés","xl":"mes employes","g":"p"},{"id":"equipe","re":"\\b(mon|notre) equipe\\b","np":"votre équipe","xl":"mes collegues","g":"f"},{"id":"client","re":"\\b(mon|notre) (client|cliente)\\b","np":"votre client","xl":"mon client","g":"m"},{"id":"clients","re":"\\b(mes|nos) clients\\b","np":"vos clients","xl":"mes clients","g":"p"},{"id":"candidat","re":"\\b(mon|ma|notre) (candidat|candidate)\\b","np":"votre candidat","xl":"mon candidat","g":"m"},{"id":"associe","re":"\\b(mon|ma|notre) (associe|associee)\\b","np":"votre associé","xl":"","g":"m"},{"id":"responsable","re":"\\b(mon|notre) (responsable|superviseur|manager|superieur)\\b","np":"votre responsable","xl":"mon chef","g":"m"},{"id":"stagiaire","re":"\\b(mon|ma|notre) (stagiaire|apprenti|apprentie)\\b","np":"votre stagiaire","xl":"mon employe","g":"m"},{"id":"secretaire","re":"\\b(ma|mon|notre) (secretaire|assistante)\\b","np":"votre secrétaire","xl":"mon employee","g":"f"},{"id":"gardienne","re":"\\b(ma|notre) gardienne\\b","np":"votre gardienne","xl":"mon employee","g":"f"},{"id":"gouvernante","re":"\\b(ma|notre) (gouvernante|intendante)\\b","np":"votre gouvernante","xl":"mon employee","g":"f"},{"id":"aide_menagere","re":"\\b(ma|mon|notre) (aide menagere|aide a domicile|femme de menage)\\b","np":"votre aide ménagère","xl":"ma menagere","g":"f"},{"id":"domestique","re":"\\b(mon|notre) (domestique|intendant)\\b","np":"votre employé de maison","xl":"mon employe","g":"m"},{"id":"couturiere","re":"\\b(ma|notre) couturiere\\b","np":"votre couturière","xl":"","g":"f"},{"id":"coiffeuse","re":"\\b(ma|notre) coiffeuse\\b","np":"votre coiffeuse","xl":"","g":"f"},{"id":"professeur","re":"\\b(mon|ma|notre) (professeur|prof|maitre|maitresse|instituteur|institutrice|enseignant|enseignante)\\b","np":"votre professeur","xl":"mon professeur","g":"m"},{"id":"eleves","re":"\\b(mes|nos) (eleves|etudiants)\\b","np":"vos élèves","xl":"","g":"p"},{"id":"medecin","re":"\\b(mon|ma|notre) (medecin|docteur|infirmier|infirmiere|dentiste|pharmacien|pharmacienne)\\b","np":"votre médecin","xl":"mon medecin","g":"m"},{"id":"pasteur","re":"\\b(mon|notre) pasteur\\b","np":"votre pasteur","xl":"mon pasteur","g":"m"},{"id":"imam","re":"\\b(mon|notre) (imam|cheikh)\\b","np":"votre imam","xl":"mon imam","g":"m"},{"id":"pretre","re":"\\b(mon|notre) (pretre|cure|abbe)\\b","np":"votre prêtre","xl":"mon pretre","g":"m"},{"id":"proprietaire","re":"\\b(mon|ma|notre) (proprietaire|bailleur|logeur)\\b","np":"votre propriétaire","xl":"mon proprietaire","g":"m"},{"id":"locataire","re":"\\b(mon|ma|notre) locataire\\b","np":"votre locataire","xl":"mon locataire","g":"m"},{"id":"tiers","re":"(?!)","np":"cette personne","xl":"","g":"f"},{"id":"tiersp","re":"(?!)","np":"ces personnes","xl":"","g":"p"}],"ev":[{"id":"perte_bebe","re":"\\b(fausses? couches?|(perdu|perdre|perd|perdent) (son|sa|leur|le|la) (bebe|grossesse)|(a|ont) perdu (le|la) bebe|bebe (est |etait )?(mort\\w*|decede\\w*)|mort nee?|mort ne)\\b","s":{"a":["Je suis profondément désolé. Perdre un bébé est une douleur immense, et vous n’êtes pas seul(e) dans cette épreuve.","Je suis vraiment navré pour cette perte. Mes pensées vous accompagnent."],"t":["Prenez le temps de pleurer et de vous reposer : il n’y a pas de bonne manière de vivre un tel deuil.","Un suivi médical est important après une telle épreuve, pour le corps comme pour le moral."],"q":["Comment vous sentez-vous ? Êtes-vous bien entouré(e) en ce moment ?"]},"o":{"a":["Je suis profondément désolé pour {np}. Perdre un bébé est une douleur immense.","Quelle épreuve douloureuse pour {np}. Je suis vraiment navré, mes pensées vous accompagnent."],"t":["Votre présence, votre écoute et un peu de douceur comptent plus que les mots dans ces moments.","Un suivi médical est important après une telle épreuve : proposez-le avec douceur."],"q":["Comment {va} {np} en ce moment ?","Avez-vous pu être auprès de {np} ?"]},"d":["Restez présent(e), écoutez sans juger et laissez parler quand la personne le souhaite.","Proposez un suivi médical avec douceur, et évitez les phrases qui minimisent la perte."],"m":"condoleances","ar":1},{"id":"agression","re":"\\b(agress\\w*|braque\\w*|bastonn\\w*|tabasse\\w*|passe\\w* a tabac|rouee? de coups|violences?|viol|violee?s?)\\b","s":{"a":["Je suis vraiment désolé de ce que vous avez subi. Ce n’est pas acceptable, et ce n’est pas votre faute.","Quel choc. Je suis profondément désolé pour ce qui vous est arrivé."],"t":["Le plus important est d’être en sécurité : mettez-vous dans un lieu sûr, près de personnes de confiance.","Si vous êtes blessé(e), allez au centre de santé le plus proche, et signalez les faits à la police quand vous vous sentirez prêt(e)."],"q":["Êtes-vous en sécurité en ce moment ?","Y a-t-il quelqu’un de confiance près de vous ?"]},"no":"\\bagressi(f|ve|fs|ves|vite)\\b","o":{"a":["Je suis profondément désolé pour {np}. C’est une épreuve très dure.","Quel choc pour {np}. Je suis vraiment navré de cette nouvelle."],"t":["Le plus important est que {np} soit en sécurité et reçoive des soins si nécessaire.","Rester présent, écouter sans juger et proposer, sans forcer, le centre de santé ou le signalement à la police sont les meilleurs gestes."],"q":["Savez-vous si {np} est en sécurité en ce moment ?"]},"d":["Mettre la personne en sécurité, la conduire au centre de santé si elle est blessée, et l’aider à signaler les faits si elle le souhaite.","Rester présent et écouter sans juger : on ne force pas quelqu’un à parler."],"m":"reconfort","ag":1,"ar":1},{"id":"deuil_proche","re":"\\b((perdu|perdre|perd|perdent|perdait) (son|sa|ses|leur|leurs) (pere|mere|papa|maman|frere|soeur|oncle|tante|grand pere|grand mere|grands parents|fils|fille|mari|epouse|femme|epoux|enfants?|conjoint|conjointe|parents?|ami|amie|cousin|cousine|neveu|niece|beau pere|belle mere|grand frere|petit frere|grande soeur|petite soeur|compagnon|compagne|bebe)|(son|sa|ses|leur|leurs) (pere|mere|papa|maman|frere|soeur|oncle|tante|grand pere|grand mere|mari|epouse|femme|epoux|fils|fille|enfant|conjoint|conjointe|parents?) (est|vient d etre|a ete|etait|sont|viennent d etre) (decede\\w*|mort\\w*|rappele\\w* a dieu|enterre\\w*))\\b","s":{"a":["Je suis profondément désolé pour cette perte. Mes pensées vous accompagnent.","Quelle épreuve. Je vous présente mes sincères condoléances."],"t":["Entourez-vous de vos proches : on ne porte pas une telle peine tout seul.","Prenez le temps de pleurer et de vous reposer, il n’y a pas de bonne manière de vivre un deuil."],"q":["Avez-vous pu être près de la famille ?"]},"no":"(de vue|dans la foule)","o":{"a":["Je suis profondément désolé pour {np}. Perdre un proche est une épreuve immense.","Quelle épreuve pour {np}. Je vous présente mes sincères condoléances."],"t":["Votre présence, un appel ou une visite comptent plus que de longs discours.","Proposer votre aide pour les démarches, les repas et l’accueil des visiteurs soulage beaucoup une famille en deuil."],"q":["Comment {va} {np} en ce moment ?","Avez-vous pu être auprès de {np} ?"]},"d":["Rester présent, écouter sans chercher à consoler à tout prix et proposer une aide concrète (démarches, repas, accueil).","Prendre des nouvelles régulièrement : le plus dur vient souvent après les obsèques."],"m":"condoleances","mo":1},{"id":"deces","re":"(decede\\w*|deces|(est|sont|etait) (mort|morte|morts|mortes)\\b|vient de mourir|enterrement|funerailles|obseques|veillee funebre|nous a quitte\\w*|rappele\\w* a dieu|perdu (mon|ma|mes|notre|nos) (pere|mere|papa|maman|frere|soeur|oncle|tante|grand pere|grand mere|fils|fille|ami|amie|mari|epouse|femme|enfant|bebe|cousin|cousine|neveu|niece|voisin|voisine|collegue))","s":{"a":["Je suis profondément désolé pour ce décès. Mes sincères condoléances.","Mes sincères condoléances. Je suis vraiment navré pour cette perte.","Quelle triste nouvelle. Je partage votre peine et je pense à vous."],"t":["Prenez le temps de pleurer et de vous reposer : il n’y a pas de bonne manière de traverser un deuil.","Entourez-vous de vos proches, on ne porte pas une telle peine tout seul.","Que Dieu vous donne force et courage dans cette épreuve."],"q":["Comment vous sentez-vous ? Êtes-vous bien entouré en ce moment ?","Avez-vous votre famille et vos proches près de vous ?"]},"no":"(mort|morte|morts|mortes) de (rire|fatigue|faim|peur|honte|chaud|froid|soif|sommeil)","o":{"a":["Je suis profondément désolé pour le décès de {np}. Mes sincères condoléances.","Mes sincères condoléances pour la perte de {np}. Je suis vraiment navré.","Quelle triste nouvelle que le décès de {np}. Je partage votre peine et je pense à vous."],"t":["Prenez le temps de pleurer et de vous reposer : il n’y a pas de bonne manière de traverser un deuil.","Entourez-vous de vos proches, on ne porte pas une telle peine tout seul.","Que Dieu vous donne force et courage dans cette épreuve."],"q":["Comment vous sentez-vous ? Êtes-vous bien entouré en ce moment ?","Avez-vous votre famille et vos proches près de vous ?"]},"d":["Partagez les démarches et les tâches avec la famille et les proches : vous n’avez pas à tout organiser seul.","Mangez un peu et reposez-vous, même si l’appétit manque : le corps a besoin de force dans ces moments."],"mq":"conseil faire face à un deuil","fi":"Traverser un deuil","ar":1},{"id":"maltraitance","re":"\\b(me frappe\\w*|m a frappe\\w*|me bat|me battent|m a battu\\w*|violences?|violent\\w*|maltrait\\w*|me menace\\w*|menace de me|me harcel\\w*|harcelement|harcele\\w*|agresse\\w*|agression|attouchements?|viole\\w*|viol|me force a|ne me laisse pas (partir|sortir)|m enferme\\w*|m a enferme\\w*|me tient enferme\\w*|confisque\\w* (mon|mes|son|ses) (passeport|papiers|telephone|salaire)|retient (mon|mes|son|ses) (passeport|papiers|salaire)|(est|sont) (battu\\w*|frappe\\w*|maltraite\\w*|violente\\w*|menace\\w*|harcele\\w*|agresse\\w*)|(frappe|frappent|bat|battent) (sa|son|ses|leur|ma|mon|mes|la|le|les) (femme|mari|fils|fille|enfants?|epouse|bonne|employe\\w*|gamin\\w*|petit\\w*))\\b","s":{"a":["Je suis vraiment désolé que cette situation existe. Personne ne devrait subir cela.","Merci de m’en parler, ce n’est pas facile. Ce que vous décrivez n’est pas normal."],"t":["Si quelqu’un est en danger tout de suite (vous ou un proche), éloignez-vous et appelez les secours ou une personne de confiance.","Notez les faits (dates, ce qui s’est passé) et gardez les preuves : messages, photos, certificats.","Un conseiller de l’agence peut aussi vous écouter : dites-moi si vous souhaitez qu’il vous contacte."],"q":["Tout le monde est-il en sécurité en ce moment ?"]},"no":"\\b(violent (orage|vent)|viol de domicile|violette?s?|violet)\\b","d":["Se mettre en sécurité d’abord, puis prévenir une personne de confiance et les services compétents (police, gendarmerie, centre de santé).","Garder les preuves et demander l’aide d’une association ou d’un conseiller : on n’a pas à porter cela seul."]},{"id":"mieux","re":"\\b(va mieux|vont mieux|vais mieux|ca va mieux|gueri\\w*|se porte mieux|se portent mieux|retabli\\w*|se sent mieux|me sens mieux|sorti\\w* de l hopital|plus de fievre)\\b","s":{"a":["Quelle bonne nouvelle, je suis ravi que vous alliez mieux.","Cela me fait vraiment plaisir d’apprendre que vous allez mieux."],"t":["Ménagez-vous encore un peu : un bon repos aide à retrouver toutes ses forces."],"q":["Est-ce que le plus dur est derrière vous ?","Avez-vous pu reprendre vos activités tranquillement ?"]},"o":{"a":["Quelle bonne nouvelle pour {np} ! Je suis soulagé de savoir que cela va mieux.","Cela me fait très plaisir d’apprendre que cela va mieux pour {np}."],"t":["Un peu de repos encore, et tout reviendra à la normale."],"q":["Est-ce que le plus dur est derrière {np} ?","Comment {va} {np} aujourd’hui ?"]},"ar":1},{"id":"accident","re":"\\b(accident\\w*|fracture\\w*|brulure\\w*|(est|suis|ai|a) tombe\\w*|mordu\\w*)\\b","s":{"a":["Oh non, quel choc. J’espère que ce n’est pas grave et que vous allez bien.","Je suis désolé, un accident est toujours impressionnant. Prenez soin de vous."],"t":["Même si cela paraît léger, il vaut mieux se faire examiner rapidement.","Si une blessure saigne ou fait très mal, rendez-vous vite au centre de santé le plus proche."],"q":["Êtes-vous pris en charge ? Avez-vous besoin d’aide en ce moment ?","Y a-t-il quelqu’un près de vous ?"]},"no":"tombe\\w* (en panne|amoureu\\w*|enceinte|malade)","o":{"a":["Oh non, quel choc pour {np}. J’espère que ce n’est pas grave.","Je suis désolé pour {np}. Un accident est toujours impressionnant."],"t":["Même si cela paraît léger, il vaut mieux faire examiner rapidement la personne touchée.","En cas de blessure importante, le centre de santé le plus proche doit être le premier réflexe."],"q":["Les soins ont-ils déjà commencé pour {np} ?","Comment {va} {np} maintenant ?"]},"d":["Restez calme, protégez la personne touchée et rendez-vous au centre de santé le plus proche.","Notez ce qui s’est passé : cela aidera le soignant."],"m":"reconfort","ar":1},{"id":"hospitalise","re":"\\b(hospitalis\\w*|(est|sont|etait|ete|se trouve|se retrouve|reste|restee|suis|ai ete) (admis\\w* )?(a l hopital|aux urgences|a la clinique|en reanimation|en observation))\\b","s":{"a":["Je suis désolé, l’hôpital est toujours une période inquiétante. J’espère que vous êtes bien pris(e) en charge.","Quelle épreuve. Je pense à vous et j’espère que les soignants prennent bien soin de vous."],"t":["Suivez bien les consignes des soignants et reposez-vous : la priorité est de guérir.","Si vous le pouvez, prévenez un proche pour qu’il reste à vos côtés."],"q":["Comment vous sentez-vous aujourd’hui ?","Avez-vous quelqu’un près de vous ?"]},"o":{"a":["Je suis désolé pour {np}. L’hôpital est une période inquiétante pour toute la famille.","Quelle épreuve pour {np} et pour vous. J’espère que les soignants prennent bien soin de {np}."],"t":["Votre présence et quelques nouvelles données régulièrement à la famille aident beaucoup pendant une hospitalisation.","Suivre les consignes des soignants est le plus important pour guérir."],"q":["Avez-vous pu avoir des nouvelles de {np} aujourd’hui ?","Comment {va} {np} en ce moment ?"]},"d":["Restez joignable, notez les consignes des soignants et prévenez la famille de l’évolution.","Prévoyez le nécessaire pour le séjour : papiers, médicaments habituels, effets personnels."],"m":"reconfort","mo":1,"ar":1},{"id":"urgence_sante","re":"\\b(avc|accident vasculaire|crise cardiaque|infarctus|attaque cerebrale|crise d epilepsie|crise d asthme|(fait|a fait|a eu|ai fait|ai eu|font) (un |des )?malaises?|perdu connaissance|perd connaissance|evanoui\\w*|convuls\\w*|dans le coma|en coma|ne respire (plus|pas)|(un|le|du) cancer|cancer (du|de la|des)|tumeur|paralys\\w*|mourant\\w*|agonis\\w*|phase terminale|hemorragie|saigne beaucoup)\\b","s":{"a":["Je suis vraiment désolé, c’est très inquiétant.","Merci de me le dire. Je comprends que vous soyez très inquiet."],"t":["En cas de signe grave (difficulté à respirer, perte de connaissance, paralysie, douleur forte), il faut appeler les secours ou rejoindre tout de suite le centre de santé le plus proche.","En attendant les soignants, mieux vaut qu’un proche reste à côté de la personne et la surveille, sans rien lui donner à boire ni à manger si elle est mal éveillée."],"q":["Un médecin a-t-il déjà été consulté ?"]},"o":{"a":["Je suis vraiment désolé pour {np}, c’est très inquiétant.","Quelle épreuve pour {np} et pour vous. Je pense à vous."],"t":["Si {np} est en danger en ce moment (difficulté à respirer, perte de connaissance, paralysie, douleur forte), il faut appeler les secours ou rejoindre tout de suite le centre de santé le plus proche.","Votre présence et votre calme rassurent beaucoup, en attendant les soignants."],"q":["Un médecin a-t-il déjà pu voir {np} ?","Comment {va} {np} en ce moment ?"]},"d":["En cas de signes graves (difficulté à parler ou à bouger, perte de connaissance, douleur forte, saignement abondant), appeler les secours ou rejoindre sans attendre le centre de santé le plus proche.","Rester auprès de la personne, noter l’heure de début des signes et apporter ses papiers et ses ordonnances."],"m":"reconfort"},{"id":"malade","re":"\\b(malades?|maladies?|fievre|febrile|tousse\\w*|toux|paludisme|palu|typhoide|hospitalis\\w*|blesse\\w*|douleurs?|souffr\\w*|rhume|grippe|diarrhee|vomi\\w*|covid|opere\\w*|mal (a|au|aux|de|d) (la |le |les |l )?\\w+|ne (se |me |nous )?sen(t|s|tent) pas bien|ne (va|vont) pas bien|sante fragile|(est|sont|etait|ete) (admis\\w* )?(a l hopital|aux urgences|a la clinique|en reanimation))\\b","s":{"a":["Je suis désolé d’apprendre que vous ne vous sentez pas bien.","Oh, courage, ce n’est pas agréable d’être malade. Je pense à vous."],"t":["Reposez-vous, buvez beaucoup d’eau, et consultez vite si cela dure ou s’aggrave.","Ne restez pas seul(e) : prévenez un proche si vous êtes trop fatigué(e)."],"q":["Depuis quand vous sentez-vous ainsi ?","Avez-vous pu voir un médecin ou passer à la pharmacie ?"]},"no":"(pas mal|mal a l aise|mal a laise)","o":{"a":["Je suis désolé d’apprendre que {np} ne {va} pas bien.","Oh, ce n’est pas facile quand {np} ne {va} pas bien. Je pense à vous.","Je suis désolé pour {np}. J’espère un prompt rétablissement."],"t":["Le repos, beaucoup d’eau et un avis médical rapide sont les meilleurs réflexes.","Si les symptômes durent ou s’aggravent, mieux vaut consulter sans attendre.","Votre présence et votre écoute comptent beaucoup pour un malade."],"q":["Depuis quand cela dure-t-il ?","Un médecin a-t-il déjà pu voir {np} ?","Comment {va} {np} aujourd’hui ?"]},"d":["Repos, hydratation, et avis médical si la fièvre dépasse deux jours ou si l’état s’aggrave.","Notez les symptômes et leur durée : cela aide beaucoup le médecin."],"mq":"conseil quand quelqu’un est malade","fi":"Soutenir un malade","m":"reconfort","ar":1},{"id":"consultation","re":"\\b(rendez vous chez le (medecin|docteur|dentiste)|consultation|chez le medecin|chez le docteur|centre de sante|ordonnance|medicaments?|pharmacie|prise de sang|vaccin\\w*|(le |mon |ma )(medecin|docteur|infirmier|infirmiere) m a (dit|conseille|prescrit|demande))\\b","s":{"a":["Prendre soin de sa santé est important, vous faites bien d’y penser.","Merci de me le dire, la santé passe avant tout."],"t":["Notez vos questions et vos symptômes avant la consultation pour ne rien oublier.","Suivez bien l’ordonnance et demandez au pharmacien en cas de doute sur la prise des médicaments."],"q":["Est-ce un simple contrôle ou une gêne particulière ?","Avez-vous quelqu’un pour vous accompagner ?"]},"no":"\\b(comment|quels? (sont|est)|prix|combien|conseils?|ou (trouver|acheter))\\b","d":["Noter ses questions, suivre l’ordonnance, demander conseil au pharmacien en cas de doute et se reposer."],"ag":1},{"id":"naissance","re":"\\b(accouch\\w*|naissance|enceinte|grossesse|a eu (un|une) bebe|ont eu (un|une) bebe|attend (un|une) bebe|attends (un|une) bebe|vient d avoir (un|une) bebe|viens d avoir (un|une) bebe|est (ne|nee)|vient de naitre|nouveau ne|nouvelle nee|nouveau bebe|a un bebe|ont un bebe)\\b","s":{"a":["Félicitations ! C’est une merveilleuse nouvelle.","Toutes mes félicitations, quel bonheur !"],"t":["Que le bébé grandisse en bonne santé et dans la joie.","Prenez soin de la maman et du bébé : le repos est essentiel."],"q":["Avez-vous déjà choisi un prénom ?","Comment se passe cette belle aventure ?"]},"no":"(date|acte|extrait|certificat|lieu) de naissance","o":{"a":["Félicitations ! Quelle belle nouvelle pour {np} et pour toute la famille.","Quelle merveilleuse nouvelle ! Toutes mes félicitations pour {np}.","Bravo, c’est un grand bonheur ! Je suis ravi pour {np}."],"t":["Que le bébé grandisse en bonne santé et dans la joie.","Prenez soin de la maman et du bébé : le repos est essentiel."],"q":["Avez-vous déjà choisi un prénom ?","Comment se passe cette belle aventure ?"]},"m":"voeux","mo":1,"ar":1},{"id":"echec","re":"\\b(eu ([0-9]|1[01]) sur 20|echoue\\w*|recale\\w*|redouble\\w*|(n a pas|na pas|pas) (reussi|admis\\w*|ete admis\\w*)\\b.{0,30}\\b(examen|examens|concours|bac|bepc|cepe|epreuve|epreuves|diplome|licence|master|permis|classe|test)|rate\\w* (mon|son|ma|sa|l) (examen|concours|bac|bepc|cepe)|renvoye\\w* de l ecole|exclu\\w* de l ecole)\\b","s":{"a":["Je suis désolé, c’est dur à vivre. Mais un échec n’est pas la fin du chemin.","Courage, cette déception est normale, mais elle ne définit pas votre valeur."],"t":["Prenez un peu de recul, puis regardez ce qui peut être amélioré pour la prochaine fois.","Beaucoup de personnes réussissent à la deuxième tentative, après avoir compris ce qui a manqué."],"q":["Y a-t-il une session de rattrapage ou une nouvelle tentative possible ?","Qu’est-ce qui a été le plus difficile ?"]},"o":{"a":["Je suis désolé pour {np}. Un échec fait mal, mais ce n’est jamais la fin du chemin.","Courage à {np}. Cette déception est dure, mais elle ne définit pas la valeur de {np}.","Je comprends que ce soit difficile pour {np}."],"t":["Beaucoup de personnes réussissent à la deuxième tentative, après avoir compris ce qui a manqué.","Le soutien de la famille compte énormément dans ces moments-là."],"q":["Y a-t-il une session de rattrapage ou une nouvelle tentative possible ?","Qu’est-ce qui a été le plus difficile, selon vous ?"]},"d":["Comprendre ce qui a manqué, demander un retour sur la copie, puis établir un petit plan de révision régulier.","Ne restez pas seul(e) avec cette déception : parlez-en à un proche ou à un enseignant."],"mq":"conseil se préparer à un examen","fi":"Gérer les examens","m":"encouragement","ar":1},{"id":"embauche","re":"\\b(j ai|il a|elle a|ils ont|ai|a|ont) (trouve|decroche|obtenu|signe)\\b.{0,20}\\b(travail|emploi|boulot|job|poste|place|stage|contrat)\\b|\\b(j ai|il a|elle a|ils ont) eu (un|une|le|la|mon|ma|son|sa) (poste|emploi|boulot|job|contrat|place|stage)\\b|\\b(on m a|m ont|je suis|il est|elle est|ils sont|ai ete|a ete|ont ete) (embauche\\w*|recrute\\w*|engage\\w*|retenu\\w*)\\b|\\b(embauche\\w*|recrute\\w*) (hier|aujourd hui|ce matin|la semaine|ce mois)\\b|\\b(je|il|elle) commence?\\w* (a travailler|le travail|mon travail|son travail|mon nouveau|son nouveau|lundi|demain)\\b|\\bpremier jour de travail\\b|\\bcandidature (acceptee|retenue)\\b","s":{"a":["Quelle excellente nouvelle, félicitations pour ce nouvel emploi !","Bravo, c’est une très belle nouvelle. Je suis content pour vous."],"t":["Pour bien démarrer : soyez ponctuel, souriez, et posez des questions quand quelque chose n’est pas clair.","Les premiers jours comptent : écoutez bien les consignes et montrez votre sérieux.","Notez dès le premier jour les horaires, le lieu et la personne à contacter en cas de souci."],"q":["Quand commencez-vous ?","Qu’allez-vous faire comme travail ?"]},"no":"\\b(pas|jamais|difficilement|impossible)\\b.{0,20}\\btrouv|\\b(pour|afin de|veux|voudrais|aimerais|cherche\\w*) (trouver|avoir|obtenir)\\b|\\bsi (j ai|il a|elle a)\\b","o":{"a":["Quelle belle nouvelle pour {np} ! Félicitations."],"t":["Pour bien commencer, la ponctualité et le sourire font beaucoup.","Un bon repos la veille et de bonnes consignes aident beaucoup au début."],"q":["Savez-vous quand cela commence ?"]},"d":["Être ponctuel, bien écouter les consignes, noter les horaires et demander quand on ne sait pas : c’est la meilleure façon de bien démarrer."],"m":"felicitations","mo":1},{"id":"promotion","re":"\\b(promu\\w*|(ai|a|ont) (obtenu|eu|recu) (une |ma |sa )?promotion|promotion (professionnelle|interne)|augmentation de salaire|j ai ete augmente\\w*|on m a augmente\\w*|il a ete augmente\\w*|elle a ete augmentee|nouveau poste|nouvelle fonction|nomme\\w* (responsable|chef|directeur|directrice|manager))\\b","s":{"a":["Félicitations, c’est une belle reconnaissance de votre travail !","Bravo, c’est vraiment mérité."],"t":["Une promotion s’accompagne souvent de nouvelles responsabilités : prenez le temps de bien clarifier ce que l’on attend de vous.","Remerciez ceux qui vous ont soutenu : cela renforce les relations de travail."],"q":["Qu’est-ce qui change dans votre poste ?","Comment avez-vous appris la nouvelle ?"]},"no":"\\b(comment|demander|demande|negocier|reclamer|que faire|pas d augmentation|aucune augmentation|sans augmentation|pas de promotion)\\b","o":{"a":["Quelle belle nouvelle pour {np} ! Félicitations."],"t":["Un petit mot de félicitations fait toujours plaisir."],"q":["Savez-vous ce qui va changer ?"]},"m":"felicitations","mo":1},{"id":"projet","re":"\\b(j ai|nous avons|on a|il a|elle a|ils ont) (achete|construit|ouvert|cree|lance|inaugure)\\b.{0,30}\\b(maison|terrain|voiture|moto|commerce|boutique|magasin|restaurant|maquis|salon|entreprise|business|societe|affaire|atelier|ferme|projet|appartement)\\b|\\b(je|nous|on) (construis|construisons|ouvre|ouvrons|lance|lancons|cree|creons|demarre|demarrons) (ma|mon|notre|une|un)\\b.{0,25}\\b(maison|commerce|boutique|magasin|restaurant|maquis|salon|entreprise|business|societe|affaire|atelier|ferme|projet)\\b|\\b(mon|ma|notre) (nouveau |nouvelle )?(commerce|business|entreprise|boutique|projet|affaire) (marche|demarre|decolle|se developpe)\\b","s":{"a":["Félicitations, quel beau projet ! Ça demande du courage de se lancer.","Bravo, c’est une belle étape. Je vous souhaite beaucoup de succès."],"t":["Au début, suivre ses dépenses et ses recettes dans un petit cahier aide beaucoup à tenir le cap.","Un projet avance mieux avec un bon entourage : n’hésitez pas à demander conseil."],"q":["De quoi s’agit-il exactement ?","Où en êtes-vous de votre projet ?"]},"no":"\\b(comment|que faire|projet de loi|cree un compte|cree mon compte|cree un dossier)\\b","o":{"a":["Quel beau projet pour {np} ! Félicitations."],"t":["Un mot d’encouragement fait toujours plaisir au début d’un projet."],"q":["Savez-vous de quoi il s’agit exactement ?"]},"m":"felicitations","mo":1},{"id":"reussite","re":"\\b(eu (1[2-9]|20) (sur )?20|reussi\\w*\\b.{0,30}\\b(examen|examens|concours|bac|bepc|cepe|epreuve|epreuves|diplome|licence|master|permis|classe|test)|admis\\w*\\b.{0,30}\\b(examen|examens|concours|bac|bepc|cepe|epreuve|epreuves|diplome|licence|master|permis|classe|test|ecole|universite)|promu\\w*|premier (de|en|a) (sa|son|la|le|l) (classe|ecole|promotion)|premiere de (sa |la |l )?classe|major de (sa|la) promotion|meilleur\\w* (de sa|de la) classe|(a|ont) gagne (le|la|un|une) (concours|prix|competition|tournoi|medaille)|eu (une |ma |sa )?promotion|obtenu (une |ma |sa |son |mon |le |la )?(promotion|bac|bepc|cepe|diplome|concours|licence|master|permis|visa|contrat|poste|pret)|decroche\\w* (mon|ma|son|sa|un|une|le|la) (bac|diplome|concours|licence|master|permis|contrat|poste|travail|emploi|stage)|eu (mon|ma|son|sa) (bac|bepc|cepe|diplome|concours|licence|master|examen|permis|travail|emploi|boulot|job|visa)|ete (pris|prise|recrute\\w*|embauche\\w*|selectionne\\w*)|trouve (un |une |du |de l )?(travail|emploi|boulot|job|stage))\\b","s":{"a":["Félicitations ! C’est une très belle réussite, vous l’avez bien méritée.","Bravo, toutes mes félicitations ! Votre travail a payé."],"t":["Prenez le temps de savourer ce moment : vous avez beaucoup travaillé pour cela."],"q":["Comment allez-vous fêter cela ?","Quelle est la prochaine étape pour vous ?"]},"o":{"a":["Bravo à {np} ! C’est une belle réussite, bien méritée.","Quelle excellente nouvelle pour {np} ! Toutes mes félicitations.","Félicitations ! Je suis fier pour {np}."],"t":["Les efforts finissent toujours par payer, et cela mérite d’être fêté.","Une belle récompense pour tout le travail fourni."],"q":["Comment allez-vous fêter cela ?","Quelle est la suite pour {np} ?"]},"m":"felicitations","mo":1,"ar":1},{"id":"examen_avenir","re":"\\b((passe|passer|passons|passent|prepare|preparer|peur|stress\\w*|angoiss\\w*|inquiet\\w*|revise|reviser)\\b.{0,40}\\b(examen|examens|concours|bac|bepc|cepe|epreuve|epreuves|diplome|licence|master|permis|classe|test)|(examen|examens|concours|bac|bepc|cepe|epreuve|epreuves|diplome|licence|master|permis|classe|test)\\b.{0,30}\\b(demain|bientot|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|cette semaine|prochain\\w*))\\b","s":{"a":["C’est tout à fait normal d’avoir un peu peur avant un examen : cela montre que vous le prenez au sérieux.","Bon courage pour cet examen, vous avez travaillé pour cela."],"t":["Dormez bien la veille, mangez léger et relisez seulement l’essentiel.","Arrivez en avance, lisez bien les consignes et gérez votre temps sur chaque question."],"q":["Quelle matière vous inquiète le plus ?","Est-ce que tout est prêt pour le jour J ?"]},"no":"\\b(hier|ete passe|a passe|ai passe|ont passe|avons passe|resultats?|reussi\\w*|admis\\w*)\\b","o":{"a":["Bon courage à {np} pour cet examen !","Je pense bien à {np} pour cette épreuve."],"t":["Une bonne nuit de sommeil et un petit repas léger la veille font une vraie différence.","L’essentiel est d’arriver en avance, bien lire les consignes et rester calme."],"q":["Est-ce que tout est prêt pour le jour J ?","Comment se passent les révisions ?"]},"d":["La veille : relire l’essentiel, préparer ses affaires et dormir. Le jour J : arriver en avance, lire les consignes, gérer le temps.","Si la peur monte, respirez lentement trois fois avant de commencer."],"mq":"conseil se préparer à un examen","fi":"Gérer les examens","m":"encouragement","ar":1},{"id":"mariage_fait","re":"\\b(s est marie\\w*|se sont maries?|vient de se marier|viennent de se marier|(hier|dimanche|samedi|vendredi).{0,20}\\bmariage|mariage (a eu lieu|s est (tres )?bien passe|etait (magnifique|superbe|beau|reussi)))\\b","s":{"a":["Félicitations ! C’est une magnifique nouvelle.","Quelle joie ! Tous mes voeux de bonheur aux mariés."],"t":["Que cette union soit remplie de joie, de respect et de longues années de bonheur."],"q":["La cérémonie s’est-elle bien passée ?"]},"o":{"a":["Félicitations ! Quelle belle nouvelle pour {np}.","Quelle joie ! Tous mes voeux de bonheur pour {np}."],"t":["Que cette union soit remplie de joie, de respect et de longues années de bonheur."],"q":["La cérémonie s’est-elle bien passée ?","Avez-vous pu être présent à la cérémonie ?"]},"m":"voeux","mo":1,"ar":1},{"id":"mariage","re":"\\b(se marie\\w*|se marient|me marie|nous marions|on se marie|se marier|fiancailles|noces|dot|mariage (de|d|le|ce|cette|prevu|samedi|dimanche|bientot|traditionnel|civil|religieux))\\b","s":{"a":["Félicitations ! C’est une magnifique nouvelle.","Quelle joie ! Tous mes voeux de bonheur."],"t":["Un mariage demande de l’organisation : la liste des invités et le budget sont les deux premiers points à fixer.","Que cette union soit remplie de joie, de respect et de longues années de bonheur."],"q":["Comment se passent les préparatifs ?","Où aura lieu la cérémonie ?"]},"o":{"a":["Félicitations ! Quelle belle nouvelle pour {np}.","Quelle joie ! Tous mes voeux de bonheur pour {np}.","C’est une très belle étape. Je suis ravi pour {np} !"],"t":["Un mariage demande de l’organisation : la liste des invités et le budget sont les deux premiers points à fixer.","Que cette union soit remplie de joie, de respect et de longues années de bonheur."],"q":["Comment se passent les préparatifs ?","Où aura lieu la cérémonie ?"]},"m":"voeux","mo":1,"ar":1},{"id":"voeux_anniv","re":"\\b(joyeux anniversaire|bon anniversaire|heureux anniversaire)\\b","s":{"a":["Merci beaucoup, c’est très gentil !"],"t":["Je vous souhaite aussi une belle journée, pleine de bonnes surprises."],"q":["Y a-t-il une occasion à fêter de votre côté en ce moment ?"]},"no":"\\b(joyeux|bon|heureux) anniversaire (a|pour) (ma|mon|mes|notre|sa|son|ses|ta|ton|tes)\\b","ns":1},{"id":"anniversaire","re":"\\b(anniversaire|anniv|\\d{1,3} ans (aujourd hui|demain|ce jour|hier))\\b","s":{"a":["Joyeux anniversaire ! Que cette nouvelle année de vie vous apporte santé, joie et réussite.","Quelle belle occasion ! Je vous souhaite un très joyeux anniversaire."],"t":["Un bon repas, des proches autour de soi : c’est tout ce qu’il faut pour une belle journée."],"q":["Comment allez-vous le fêter ?","Avez-vous des projets pour cette journée ?"]},"no":"\\b(joyeux|bon|bonne|happy) (anniversaire|anniv|birthday)\\b(?! (a|pour) (ma|mon|mes|notre|sa|son|ses|ta|ton|tes)\\b)","o":{"a":["Quelle belle occasion ! Un très joyeux anniversaire à {np}.","Quel plaisir : c’est l’anniversaire de {np} !"],"t":["Un petit mot, un appel ou un geste d’attention fait toujours plaisir."],"q":["Comment allez-vous le fêter ?","Avez-vous prévu quelque chose de spécial ?"]},"m":"voeux","mo":1,"ar":1},{"id":"voeux_an","re":"\\b(bonne annee|meilleurs voeux|bonne et heureuse|excellente annee)\\b","s":{"a":["Merci beaucoup, c’est très gentil ! Je vous souhaite aussi une année remplie de santé, de joie et de belles réussites."],"t":["Que chaque projet qui vous tient à cœur avance un peu plus cette année."],"q":["Quel est votre souhait le plus cher pour cette nouvelle année ?"]},"ns":1},{"id":"voeux_noel","re":"\\b(joyeux noel|joyeuses fetes|bon noel|bonnes fetes)\\b","s":{"a":["Merci, et joyeux Noël à vous et à votre famille ! Que cette fête apporte joie et paix à votre maison."],"t":["Un bon repas, des rires et des proches autour de soi : voilà le plus beau des cadeaux."],"q":["Comment allez-vous fêter Noël ?"]},"ns":1},{"id":"voeux_paques","re":"\\b(joyeuses paques|bonnes paques)\\b","s":{"a":["Merci, et joyeuses Pâques à vous et à vos proches ! Que cette fête apporte paix et joie."],"t":["C’est un beau moment pour se retrouver en famille."],"q":["Comment allez-vous fêter Pâques ?"]},"ns":1},{"id":"voeux_ramadan","re":"\\b(ramadan|korite|aid el fitr|aid moubarak)\\b","s":{"a":["Que ce moment soit un temps de paix, de partage et de bénédictions pour vous et vos proches."],"t":["Pensez à bien vous hydrater et à vous reposer entre le coucher du soleil et l’aube."],"q":["Comment vous organisez-vous pendant cette période ?"]},"ns":1},{"id":"voeux_tabaski","re":"\\b(tabaski|aid el kebir|aid el adha)\\b","s":{"a":["Bonne Tabaski à vous et à votre famille ! Que cette fête apporte paix, partage et joie."],"t":["C’est un grand moment de générosité : pensez aussi à ceux qui ont moins."],"q":["Comment préparez-vous la fête en famille ?"]},"ns":1},{"id":"voeux_meres","re":"\\b(fete des meres|bonne fete (maman|mama|mere|aux mamans|a toutes les mamans)|joyeuse fete (maman|des meres))\\b","s":{"a":["Merci, et joyeuse fête à toutes les mamans, courageuses et dévouées !","Quelle belle occasion de dire merci aux mamans."],"t":["Un appel, un petit mot ou un repas partagé : ces gestes simples touchent beaucoup une maman."],"q":["Allez-vous fêter la vôtre ?","Avez-vous prévu une attention pour elle ?"]},"m":"remerciements","mo":1,"ns":1},{"id":"voeux_peres","re":"\\b(fete des peres|bonne fete (papa|pere|aux papas|a tous les papas)|joyeuse fete (papa|des peres))\\b","s":{"a":["Merci, et belle fête à tous les papas, pour leur force et leur présence !","Quelle belle occasion de dire merci aux papas."],"t":["Un appel, un petit mot ou un moment passé ensemble font toujours plaisir à un papa."],"q":["Allez-vous fêter le vôtre ?","Avez-vous prévu une attention pour lui ?"]},"m":"remerciements","mo":1,"ns":1},{"id":"voeux_valentin","re":"\\b(saint valentin|bonne saint valentin|joyeuse saint valentin)\\b","s":{"a":["Joyeuse Saint-Valentin à vous et à ceux que vous aimez !"],"t":["Un petit mot sincère ou un moment ensemble vaut tous les cadeaux."],"q":["Avez-vous prévu quelque chose de spécial ?"]},"ns":1},{"id":"voeux_independance","re":"\\b(fete de l independance|independance (de la|de l|du)|7 aout|bonne fete nationale|fete nationale)\\b","s":{"a":["Bonne fête nationale à vous et à tous vos proches !"],"t":["Un jour de fête pour se retrouver, partager un repas et penser à ceux qui ont construit le pays."],"q":["Comment allez-vous passer cette journée ?"]},"ns":1},{"id":"voeux_travail","re":"\\b(fete du travail|1er mai|premier mai|bonne fete aux travailleurs)\\b","s":{"a":["Bonne fête du travail à tous les travailleurs, avec toute ma considération !"],"t":["Le travail bien fait mérite d’être reconnu : un petit merci à ses collègues fait toujours plaisir."],"q":["Travaillez-vous ce jour-là ou profitez-vous du repos ?"]},"ns":1},{"id":"entretien_fait","re":"\\bentretien\\b.{0,40}\\b(s est|c etait|etait|a ete|se sont|ca s est)\\b.{0,20}\\b(bien|mal|passe|genial|difficile|stressant|long|court)\\b|\\bj ai (passe|fait|eu) (mon|un|l) entretien\\b|\\b(apres|depuis) (mon|l|un) entretien\\b","s":{"a":["Merci de me tenir au courant. J’espère que cela s’est bien passé.","Bravo d’y être allé, c’est déjà une étape franchie."],"t":["Quelle que soit l’issue, chaque entretien prépare le suivant : notez ce qui s’est bien passé et ce que vous pourriez améliorer.","Un court message de remerciement après un entretien laisse souvent une bonne impression."],"q":["Comment vous êtes-vous senti pendant l’entretien ?","Avez-vous eu une idée du délai de réponse ?"]},"o":{"a":["Merci pour la nouvelle. J’espère que l’entretien de {np} s’est bien passé."],"t":["Quelle que soit l’issue, c’est une expérience utile pour la suite."],"q":["Savez-vous quand la réponse doit arriver ?"]},"d":["Noter ce qui s’est bien passé et ce qui peut s’améliorer, puis patienter en continuant les autres pistes."]},{"id":"entretien","re":"\\b(entretiens?|entretien d embauche|convoque\\w* (pour|a) un entretien|rendez vous d embauche|test d embauche)\\b","s":{"a":["Bonne chance pour cet entretien, vous allez très bien vous débrouiller !","C’est une belle étape : un entretien, c’est déjà être remarqué."],"t":["Arrivez un peu en avance, soignez votre tenue et prenez votre pièce d’identité.","Préparez deux ou trois phrases pour parler de vous et de ce que vous savez faire.","Écoutez bien les questions et répondez simplement, avec des exemples concrets."],"q":["C’est pour quel genre de poste ?","C’est pour quand ?"]},"no":"\\b(cherch|besoin|veux|voudrais|souhait|aimerais)\\w*.{0,15}\\bentretien\\b|\\b(comment|que (dois|faut|puis|peux)|quoi (dire|faire|mettre)|quels? (sont|est)|conseils?|astuces?|preparer|reussir|reponses? (a|aux)|questions? (d|de|du|posees)|simuler|s entrainer|entretien (menager|general|courant|regulier|de (la )?maison|du (jardin|linge|vehicule|batiment)|des (locaux|bureaux|espaces)|de bureaux?|de (mon|ma|mes|notre|nos) \\w+))\\b","o":{"a":["Bonne chance à {np} pour cet entretien !"],"t":["Un bon repos la veille et une tenue soignée aident beaucoup.","Préparer deux ou trois phrases simples sur son parcours donne confiance."],"q":["Savez-vous pour quel poste ?"]},"d":["Se renseigner sur le poste, s’entraîner à se présenter en quelques phrases, arriver en avance et rester simple et honnête."],"mq":"conseil se préparer à un entretien d'embauche","fi":"Préparer un entretien d'embauche","m":"encouragement","mo":1},{"id":"chomage_long","re":"\\b(n arrive pas a|ne parviens pas a|ne trouve pas|n ai pas trouve|n a pas trouve|impossible de|difficile de|dur de) trouver?\\b.{0,25}\\b(travail|emploi|boulot|job|poste|place)\\b|\\bpas (de )?(reponse|retour|nouvelles)\\b.{0,30}\\b(candidature|cv|entretien)s?\\b|\\bcandidatures?.{0,25}(refus\\w*|rejet\\w*|sans reponse|aucune reponse)\\b|\\b(refus\\w*|rejet\\w*) (de )?(ma |mes )?candidatures?\\b|\\btoujours (au chomage|sans (travail|emploi|boulot))\\b","s":{"a":["Je comprends, chercher du travail sans résultat est épuisant. Ne vous découragez pas.","Ce n’est pas facile, mais beaucoup de personnes finissent par trouver en gardant le rythme."],"t":["Précisez bien le métier visé et ce que vous savez faire : un dossier clair augmente vos chances.","Gardez un petit rythme de recherche chaque semaine et dites à votre entourage que vous cherchez.","Un numéro WhatsApp actif et quelques références rassurent les employeurs."],"q":["Quel métier recherchez-vous ?","Depuis combien de temps cherchez-vous ?"]},"o":{"a":["Je comprends, c’est dur pour {np} de chercher sans résultat. Courage à vous."],"t":["Le plus simple est que {np} m’{ecrive} directement : je prépare le dossier en quelques questions.","Un dossier clair et un numéro WhatsApp actif aident beaucoup."],"q":["Quel métier est recherché ?"]},"d":["Préciser le métier visé, mettre son CV à jour, déposer des candidatures ciblées chaque semaine et activer son réseau.","Un petit rythme de recherche, même court, vaut mieux que de longues pauses."],"mq":"conseil chômage","fi":"Rechercher un emploi","off":"candidat","offs":1,"oq":["Souhaitez-vous que je prépare votre dossier de candidature ?"],"ag":1},{"id":"fin_contrat","re":"\\b(contrat|cdd|mission|stage|periode d essai)\\b.{0,30}\\b(se termine|prend fin|finit|touche a sa fin|arrive a terme|expire|n est pas renouvel\\w*|pas renouvel\\w*|non renouvel\\w*)\\b|\\bfin (de|du) (mon|son|leur|notre) (contrat|cdd|mission|stage)\\b","s":{"a":["Merci de me prévenir. Une fin de contrat, ça se prépare avec calme.","Je comprends, ce n’est pas toujours facile d’y penser à l’avance."],"t":["Demandez à votre employeur si un renouvellement est possible et gardez votre attestation de travail.","Mettez votre CV à jour et prévenez votre entourage que vous chercherez bientôt un nouveau poste.","Mettre un peu d’argent de côté dès maintenant aide à passer la période de transition."],"q":["Quand se termine votre contrat ?","Quel poste occupez-vous actuellement ?"]},"o":{"a":["Je comprends, une fin de contrat pour {np} demande de bien préparer la suite."],"t":["Mettre le CV à jour et prévenir son entourage dès maintenant aide beaucoup."],"q":["Savez-vous quand cela se termine ?"]},"d":["Demander si un renouvellement est possible, garder l’attestation de travail, mettre le CV à jour et épargner un peu."],"mq":"conseil chômage","fi":"Rechercher un emploi","off":"candidat","offs":1,"oq":["Souhaitez-vous que je prépare votre dossier pour la suite ?"],"ag":1},{"id":"perte_emploi","re":"\\b(perdu (mon|ma|son|sa|leur|notre|nos) (travail|emploi|boulot|job|poste|place)|perte (d|de|du) (emploi|travail|boulot)|perte de son (emploi|travail)|licencie\\w*|renvoye\\w*|sans (travail|emploi|boulot)|plus de (travail|emploi|boulot|salaire)|(entreprise|societe|boutique|magasin|usine|chantier)\\b.{0,20}\\bferme\\w*|fin de (contrat|mission)|contrat (termine|rompu)|au chomage|chomage)\\b","s":{"a":["Je suis désolé, perdre son emploi est une vraie épreuve. Courage, ce n’est pas la fin du chemin.","Quelle situation difficile. Je comprends votre inquiétude."],"t":["Activer son réseau, mettre son CV à jour et déposer des candidatures ciblées aide beaucoup à rebondir.","Dans cette période, il est important de ne pas rester isolé et de garder un petit rythme de recherche."],"q":["Quel métier exerciez-vous ?","Depuis combien de temps êtes-vous sans emploi ?"]},"o":{"a":["Je suis désolé pour {np}. Perdre son emploi est une vraie épreuve, surtout pour la famille.","Quelle situation difficile pour {np}. Courage à vous."],"t":["Le plus simple est que {np} m’{ecrive} directement : je prépare le dossier en quelques questions.","Beaucoup de personnes rebondissent en activant leur réseau et en déposant des candidatures ciblées."],"q":["Quel est le métier exercé ?","Depuis quand cela dure-t-il ?"]},"d":["Mettre son CV à jour, prévenir son entourage qu’on cherche, et déposer des candidatures ciblées chaque semaine.","Un petit rythme de recherche, même court, vaut mieux que de longues pauses."],"mq":"conseil après la perte d’un emploi","fi":"Rechercher un emploi","off":"candidat","offs":1,"oq":["Souhaitez-vous que je prépare votre dossier de candidature ?"],"ag":1,"ar":1},{"id":"employe_vol","re":"((employe\\w*|bonne|nounou|gardien|gardienne|menagere|chauffeur|cuisini\\w*|domestique|vigile|jardinier|gouvernante|secretaire|stagiaire)\\b.{0,40}\\b(vole\\w*|derobe\\w*|detourne\\w*|pique\\w*|(a|ont|aurait|me|m a|m ont) pris (de l argent|l argent|mon argent|des affaires|mes affaires|le telephone|mon telephone|des bijoux))|(employe\\w*|bonne|nounou|gardien|gardienne|menagere|chauffeur|cuisini\\w*|domestique|vigile|jardinier|gouvernante|secretaire|stagiaire)\\b.{0,40}\\bdisparu\\w* avec)","s":{"a":["Je suis désolé, c’est une situation grave et très désagréable.","Merci de me le dire. Un vol commis par une personne de confiance est difficile à vivre."],"t":["Avant d’accuser, rassemblez ce que vous savez (dates, objets, témoins) : cela protège tout le monde.","Si les faits sont avérés, vous pouvez le signaler à la police ; nous pouvons aussi vous proposer rapidement un remplaçant sérieux."],"q":["Souhaitez-vous que je note une demande de remplaçant ?"]},"no":"\\bne (vole|volent|volerait)\\b|\\b(jamais|pas) vole\\w*|\\bn a (jamais|pas) vole\\w*","o":{"a":["Je suis désolé, c’est une situation grave et très désagréable avec {np}.","Merci de me le dire. Un vol commis par une personne de confiance comme {np} est difficile à vivre."],"t":["Avant d’accuser, rassemblez ce que vous savez (dates, objets, témoins) : cela protège tout le monde.","Si les faits sont avérés, vous pouvez le signaler à la police ; nous pouvons aussi vous proposer rapidement un remplaçant sérieux."],"q":["Souhaitez-vous que je note une demande de remplaçant ?"]},"d":["Rassembler les éléments (dates, objets, témoins) avant d’accuser ; si les faits sont avérés, les signaler à la police.","Un remplaçant sérieux peut être proposé par l’agence."],"off":"employeur","oq":["Souhaitez-vous que je note une demande de remplaçant ?"]},{"id":"employe_parti","re":"((employe\\w*|bonne|nounou|gardien|gardienne|menagere|chauffeur|cuisini\\w*|domestique|vigile|jardinier)\\b.{0,40}\\b(parti\\w*|demission\\w*|abandonn\\w*|disparu\\w*|ne vient plus|n est pas venu\\w*|absent\\w*|quitte\\w*|renvoy\\w*)|\\b(parti\\w*|demission\\w*|quitte\\w*) sans (prevenir|rien dire|preavis))","s":{"a":["Je suis désolé, c’est vraiment contrariant quand quelqu’un fait défaut sans prévenir.","Quelle situation ennuyeuse, surtout quand on compte sur cette personne."],"t":["Nous pouvons vous proposer rapidement un remplaçant sérieux, selon votre besoin.","Un bon réflexe : noter le poste, les horaires et le lieu pour retrouver vite quelqu’un de fiable."],"q":["Quel poste faut-il remplacer ?"]},"o":{"a":["Je suis désolé, c’est contrariant quand {np} {fait} défaut sans prévenir.","Quelle situation ennuyeuse avec {np}, surtout quand on compte sur cette personne."],"t":["Nous pouvons vous proposer rapidement un remplaçant sérieux, selon votre besoin.","Un bon réflexe : noter le poste, les horaires et le lieu pour retrouver vite quelqu’un de fiable."],"q":["Quel poste faut-il remplacer ?"]},"off":"employeur","oq":["Souhaitez-vous que je prenne votre demande de remplacement ?"]},{"id":"employe_probleme","re":"\\b(la|une) bonne (a|est|n a|ne|fait|vient|m a|ment|vole)\\b.{0,40}\\b(en retard|retard\\w*|absent\\w*|casse\\w*|paresseu\\w*|dort|mal fait|impoli\\w*|ment|vole\\w*|sale)\\b|\\b(mon|ma|mes|notre|nos|son|sa|ses|leur|leurs) (employe\\w*|bonne|nounou|gardien\\w*|menagere|chauffeur|cuisini\\w*|domestique|vigile|jardinier|femme de menage|aide menagere|aide a domicile|gouvernante|secretaire|stagiaire|apprenti\\w*|collaborat\\w+)\\b.{0,40}\\b(en retard|retard\\w*|absent\\w*|ne vient pas|n est pas venu\\w*|pas venu\\w*|casse\\w*|paresseu\\w*|dort|dormi\\w*|mal travaille|travaille mal|mal fait|impoli\\w*|insolent\\w*|desobei\\w*|ne respecte pas|ment|menteu\\w*|negligen\\w*|ne fait rien|ne s occupe pas|bruyant\\w*|sale|vole\\w*|voleu\\w*|fume|boit)\\b","s":{"a":["Je comprends que cela vous contrarie, surtout quand on compte sur cette personne.","Voilà une situation pénible : une bonne entente avec le personnel de maison est précieuse."],"t":["Parlez-en calmement : donnez un exemple précis et dites clairement ce que vous attendez.","Rappelez les horaires et les tâches de façon claire, de préférence par écrit.","Si cela continue, nous pouvons étudier un remplacement."],"q":["Depuis quand cela se produit-il ?","En avez-vous déjà parlé avec la personne ?"]},"no":"\\b(comment|quels? (sont|est)|conseils?|astuces?)\\b.{0,20}\\b(choisir|recruter|trouver|gerer|embaucher)\\b","o":{"a":["Je comprends que cela vous contrarie avec {np}.","Voilà une situation pénible avec {np}, surtout au quotidien."],"t":["Parlez-en calmement : un exemple précis et des attentes claires aident beaucoup.","Rappelez les horaires et les tâches de façon claire, de préférence par écrit."],"q":["Depuis quand cela se produit-il ?"]},"d":["Parler calmement avec un exemple précis, rappeler les horaires et les tâches par écrit, puis laisser un délai pour que cela change.","Si cela continue, un remplaçant sérieux peut être envisagé."],"off":"employeur","oq":["Souhaitez-vous que je note une demande de remplaçant ?"]},{"id":"perte_tel","re":"\\b((perdu|egare\\w*|vole\\w*|casse\\w*) (mon|ma|mes|son|sa|le|la|un|une) (telephone|portable|smartphone|tel)|(telephone|portable|smartphone) (est )?(perdu|vole|casse|egare|tombe dans l eau))\\b","s":{"a":["Quelle contrariété ! Je comprends que ce soit ennuyeux."],"t":["Faites vite bloquer votre carte SIM auprès de l’opérateur (ou demandez un duplicata) et changez les mots de passe de vos comptes importants.","Activez la vérification en deux étapes de WhatsApp dès que possible : sans votre SIM, personne ne pourra y accéder facilement."],"q":["Avez-vous déjà prévenu votre opérateur ?","Savez-vous où vous l’avez perdu, ou a-t-il été volé ?"]},"o":{"a":["Quelle contrariété pour {np} ! Je comprends que ce soit ennuyeux."],"t":["Il faut vite faire bloquer la carte SIM auprès de l’opérateur et changer les mots de passe des comptes importants."],"q":["Avez-vous pu prévenir l’opérateur pour {np} ?"]}},{"id":"perte_papiers","re":"\\b(((perdu|egare\\w*) (mon|ma|mes|son|sa|ses|le|la|les) (papiers?|cni|carte d identite|passeport|portefeuille|sac|cles?|carte|permis|documents?|diplomes?|extrait))|(vole\\w* (mon|ma|mes|son|sa|ses|le|la|les) (papiers?|cni|carte d identite|passeport|portefeuille|cles?|carte|permis|documents?|diplomes?|extrait))|((papiers?|cni|passeport|portefeuille) (est |sont )?(perdu\\w*|vole\\w*|egare\\w*)))\\b","s":{"a":["Quelle contrariété ! Je comprends que ce soit ennuyeux."],"t":["Une déclaration de perte ou de vol au commissariat est la première démarche, avant de demander le renouvellement du document.","Gardez une photo ou une copie de vos papiers importants : elle facilite beaucoup les démarches."],"q":["De quel document s’agit-il ?","Savez-vous où vous l’avez perdu ?"]},"o":{"a":["Quelle contrariété pour {np} ! Je comprends que ce soit ennuyeux."],"t":["Une déclaration de perte ou de vol au commissariat est la première démarche, avant de demander le renouvellement du document."],"q":["De quel document s’agit-il ?"]}},{"id":"vol","re":"\\b(on m a vole|m ont vole|a ete vole\\w*|ont vole|cambriol\\w*|vol (de|a la tire|avec)|on m a (pris|arrache|derobe)\\w*|m ont (pris|arrache|derobe)\\w*)\\b","s":{"a":["Je suis désolé, un vol est toujours une épreuve. Le plus important est que personne ne soit blessé.","Quelle mauvaise surprise. Je comprends que vous soyez contrarié."],"t":["Déclarez-le au commissariat le plus tôt possible, avec une description précise de ce qui a disparu.","Changez les serrures ou les codes si des clés ou des papiers sont concernés."],"q":["Est-ce que tout le monde va bien ?","Savez-vous ce qui a disparu ?"]},"ns":1},{"id":"salaire_impaye","re":"\\b(ne (m|nous|me|l|les) ?(a|ont|paie|paient|paye|payent) pas( encore)? (paye\\w*|verse\\w*|donne\\w*)|n (ai|a|ont) pas (ete )?(paye\\w*|recu mon salaire|recu ma paie|recu mon argent)|salaires? (en retard|impaye\\w*|pas (encore )?(tombe|verse|paye))|mon salaire n est pas|paie (en retard|pas (encore )?(tombee|versee))|retard de (paie|paiement|salaire)|mois sans (salaire|paie|etre paye\\w*))\\b","s":{"a":["Je suis désolé, un salaire en retard met vraiment en difficulté.","Je comprends votre inquiétude : être payé à temps, c’est un droit."],"t":["Notez les jours travaillés et gardez vos preuves (messages, fiches, relevés).","Demandez calmement une date de paiement précise, de préférence par écrit.","Si cela dure, rapprochez-vous d’un service compétent (inspection du travail ou conseiller juridique)."],"q":["Depuis combien de temps n’avez-vous pas été payé ?","Aviez-vous un accord écrit ou un contrat ?"]},"no":"\\b(comment|quels? (sont|est)|droits? (du|des|de)|reclamer|calculer)\\b","d":["Rassembler les preuves du travail fait, demander calmement une date de paiement écrite, puis saisir un service compétent si rien ne bouge.","Les règles varient selon les pays : vérifiez auprès d’un juriste ou de l’administration compétente."],"mq":"conseil salaire impayé","fi":"Droits du travailleur","ag":1},{"id":"loyer","re":"\\b((payer|paye|impaye\\w*|retard|arrieres|augmentation|augmente|trop cher|n arrive pas).{0,25}loyer|loyers?.{0,25}(impaye\\w*|retard|augment\\w*|trop (cher|eleve)|en retard|arrieres)|(proprietaire|bailleur|logeur).{0,40}(dehors|expuls\\w*|renvoie|veut (me |nous )?(chasser|mettre|virer|faire partir)|menace|exige|cle)|expuls\\w*|mis a la porte|mis dehors|mettre dehors|mise a la porte|sans logement|plus de logement)\\b","s":{"a":["Je comprends, les soucis de logement pèsent beaucoup sur tout le reste.","Je suis désolé, c’est une situation stressante."],"t":["Gardez les preuves de vos paiements (reçus, messages) et demandez un rendez-vous pour trouver un arrangement.","Proposez un petit échéancier réaliste plutôt que d’éviter la discussion : cela rassure souvent.","En cas de menace d’expulsion, informez-vous auprès d’un service juridique ou d’une association."],"q":["Depuis quand avez-vous ce souci ?","Avez-vous déjà parlé avec le propriétaire ?"]},"no":"\\b(comment (negocier|trouver|payer moins)|combien (coute|cout)|prix (du|d un) loyer|cherche (un |une )?(logement|maison|appartement|studio|chambre))\\b","d":["Garder les reçus, demander un rendez-vous, proposer un échéancier réaliste et écrire ce qui est convenu.","Une expulsion doit suivre des règles : renseignez-vous auprès d’un service juridique ou d’une association."],"off":"candidat","oq":["Un revenu stable aide beaucoup : souhaitez-vous que je prépare votre dossier d’emploi ?"],"ag":1},{"id":"dette","re":"\\b(dettes?|doit de l argent|dois de l argent|doit beaucoup d argent|creanciers?|emprunt\\w*)\\b","s":{"a":["Je comprends que cette dette vous pèse. Beaucoup de gens sont passés par là, et il existe des solutions.","Ce n’est pas une situation facile, mais une dette se gère avec un plan clair."],"t":["Listez ce que vous devez et à qui, puis fixez un petit montant régulier que vous pouvez tenir.","Parlez franchement à la personne concernée : proposer un échéancier est souvent mieux accepté que le silence."],"q":["Avez-vous déjà pu en parler avec la personne à qui vous devez de l’argent ?","Y a-t-il une échéance proche ?"]},"o":{"a":["Je suis désolé pour {np} : une dette est un lourd souci.","Je comprends que la dette de {np} vous préoccupe."],"t":["Un plan clair et un petit remboursement régulier valent mieux que le silence.","Parler franchement à la personne concernée aide souvent à trouver un arrangement."],"q":["Avez-vous pu en parler ensemble ?","Y a-t-il une échéance proche ?"]},"d":["Lister toutes les dettes, négocier si besoin, puis rembourser selon un ordre précis.","Parler tôt à la personne concernée évite que la situation s’envenime."],"mq":"conseil dette que je n’arrive pas à payer","fi":"Gérer ses dettes"},{"id":"argent","re":"\\b(plus d argent|pas d argent|sans argent|fauche|a sec|manque d argent|argent me manque|difficultes? financieres?|fin de mois (difficile|dure|compliquee)|pas les moyens|je n arrive pas a (payer|boucler)|joindre les deux bouts)\\b","s":{"a":["Je comprends, les fins de mois sont parfois très dures. Vous n’êtes pas seul(e) dans cette situation.","Ce n’est pas facile de manquer d’argent. Courage, il existe des moyens d’améliorer les choses."],"t":["Noter chaque dépense et couper d’abord les achats non essentiels aide à tenir jusqu’à la fin du mois.","Une petite activité complémentaire, même modeste, peut soulager le budget."],"q":["Qu’est-ce qui pèse le plus sur votre budget en ce moment ?","Avez-vous une source de revenu en ce moment ?"]},"o":{"a":["Je suis désolé pour {np} : la situation financière est difficile en ce moment.","Je comprends votre inquiétude pour {np}."],"t":["Un petit coup de pouce compte beaucoup, même un conseil ou une piste d’emploi.","Une petite activité complémentaire peut soulager un budget serré."],"q":["Pensez-vous qu’une aide pour trouver du travail serait utile ?"]},"d":["Lister les revenus, lister les dépenses, puis fixer un plafond par catégorie.","Commencez par couper une dépense non essentielle cette semaine."],"mq":"conseil gérer son budget","fi":"Faire un budget","off":"candidat","offs":1,"oq":["Souhaitez-vous que je prépare un dossier pour vous aider à trouver une activité ou un emploi ?"]},{"id":"conflit_travail","re":"\\b(crie\\w* (sur|apres|dessus)|humili\\w*|traite\\w* (mal|comme un|comme une)|mal traite\\w*|mal considere\\w*|exploite\\w*|exploitation|pas de pause|pas de repos|pas de jour de repos|travaille (tous les jours|sans arret|sans repos)|injust\\w*|ne (me|nous) respecte\\w* (pas|plus)|favoritisme|me harcele\\w*|m en veut|ambiance (toxique|tendue|difficile|pesante) au (travail|bureau)|collegues? (me |ne m )?(detest|deteste|aime pas|harcel|ignor|jalous|critiqu)\\w*)\\b","s":{"a":["Je suis désolé, une mauvaise ambiance au travail pèse beaucoup sur le moral.","Je comprends, ce n’est pas agréable de se sentir mal traité au travail."],"t":["Notez les faits précis (dates, paroles, situations) plutôt que vos impressions : cela aide à en parler calmement.","Demandez un moment calme pour dire ce qui pose problème et ce que vous attendez.","Si cela continue, parlez-en à une personne de confiance ou à un service compétent."],"q":["Depuis quand cela dure-t-il ?","Avez-vous déjà pu en parler avec la personne concernée ?"]},"no":"\\b(comment|quels? (sont|est))\\b.{0,20}\\b(eviter|prevenir)\\b","o":{"a":["Je suis désolé, ce genre de situation au travail use beaucoup.","Je comprends : une mauvaise ambiance au travail pèse sur le moral."],"t":["Noter les faits précis et en parler calmement aide plus que les reproches.","Si cela continue, une personne de confiance ou un service compétent peut aider."],"q":["Depuis quand cela dure-t-il ?"]},"d":["Rester factuel, noter les faits, demander un moment calme pour en parler et chercher ensemble une solution.","Si rien ne change, un tiers de confiance ou un service compétent peut aider."],"mq":"conseil gérer un conflit au travail","fi":"Gérer un conflit au travail","off":"candidat","offs":1,"oq":["Souhaitez-vous que je note une demande pour chercher un autre poste ?"],"ag":1},{"id":"demission","re":"\\b(demission\\w*|quitter (mon|ce|son|le) (travail|emploi|poste|boulot)|je quitte mon (travail|emploi|poste|boulot)|veux partir de mon (travail|emploi|poste))\\b","s":{"a":["Merci de me le confier, c’est une décision importante.","Je comprends, ce n’est pas une décision facile à prendre."],"t":["Avant de décider, listez ce qui vous pousse à partir et ce que vous voulez trouver ailleurs.","Prévenez votre employeur selon les règles de votre contrat, par écrit si possible, et gardez une trace.","Si vous le pouvez, préparez la suite (CV, pistes d’emploi) avant de partir."],"q":["Qu’est-ce qui vous pousse à partir ?","Avez-vous déjà une autre piste ?"]},"no":"\\b(comment|modele|lettre de demission|preavis)\\b","o":{"a":["Je comprends, c’est une grande décision pour {np}."],"t":["Mieux vaut préparer la suite avant de partir, et prévenir l’employeur dans les règles."],"q":["Savez-vous pourquoi {np} veut partir ?"]},"d":["Lister les raisons, prévenir l’employeur par écrit selon le contrat, et préparer la suite avant de partir."],"off":"candidat","offs":1,"oq":["Souhaitez-vous que je prépare votre dossier pour un nouvel emploi ?"]},{"id":"plainte","re":"\\b(pas satisfait\\w*|mecontent\\w*|insatisfait\\w*|reclamation|je me plains|me plaindre|mauvais service|service (nul|decevant|mediocre|lamentable)|travail bacle|remboursement|me rembourser)\\b","s":{"a":["Je suis désolé que vous ne soyez pas satisfait, votre avis compte vraiment.","Merci de me le dire : c’est ainsi que nous pouvons améliorer les choses."],"t":["Dites-moi en quelques mots ce qui s’est passé : un conseiller en tiendra compte et reviendra vers vous.","Si vous avez des preuves ou des dates, notez-les : cela aide à traiter votre demande plus vite."],"q":["Que s’est-il passé exactement ?","Depuis quand avez-vous ce souci ?"]},"o":{"a":["Je comprends que la situation soit délicate avec {np}."],"t":["Écouter d’abord, reconnaître le problème, puis proposer une solution concrète rassure presque toujours.","Notez ce qui est reproché et ce qui peut être corrigé : un conseiller peut vous aider à répondre."],"q":["Que reproche-t-on exactement ?"]},"d":["Écouter sans interrompre, reconnaître le problème, proposer une solution concrète et vérifier ensuite que la personne est satisfaite."]},{"id":"arnaque_subie","re":"\\b((victime d|on m a|m ont|j ai ete|ete|nous a|nous ont) (une )?(arnaque\\w*|escroque\\w*|vole\\w*)|(m a|m ont|nous a|nous ont|l a|les a) (arnaque|escroque)\\w*|trompe\\w*.{0,30}\\b(prix|argent|marchandise|monnaie|facture|poids|quantite|qualite|produit)\\b|arnaque\\w*.{0,30}(victime|subi|piege)|je me suis fait (arnaquer|escroquer|avoir|voler)|j ai (envoye|donne|verse) (de l argent|mon argent|\\d+).{0,40}(plus de nouvelles|disparu|ne repond|repond plus|rien recu|aucune nouvelle))\\b","s":{"a":["Je suis désolé, être victime d’une arnaque est très éprouvant.","Merci de me le dire. Vous n’êtes pas seul(e) : cela arrive à beaucoup de monde."],"t":["Gardez toutes les preuves (messages, reçus, numéros) et ne versez plus rien.","Signalez les faits aux autorités compétentes et à votre service de paiement ou votre opérateur.","Prévenez vos proches pour qu’ils ne tombent pas dans le même piège."],"q":["Cela concerne-t-il une personne qui se disait de notre agence ?","Quand cela s’est-il passé ?"]},"no":"\\b(comment|comment eviter|reconnaitre|conseils?)\\b","d":["Garder les preuves, ne plus rien envoyer, signaler aux autorités et au service de paiement.","Si cela concerne notre agence, un conseiller vérifiera auprès de vous."],"ns":1},{"id":"deception","re":"\\b(decu\\w*|decep\\w*|trahi\\w*|trahison|m a menti|nous a menti|a menti|mensonges?|promesses? (non|pas) tenue\\w*|ne tient pas (sa|ses) (parole|promesses?)|m a laisse tomber|m a abandonne\\w*)\\b","s":{"a":["Je suis désolé, être déçu par quelqu’un qu’on estime fait vraiment mal.","Je comprends : quand la confiance est abîmée, ça pèse longtemps."],"t":["Laissez passer un peu de temps, puis dites calmement ce qui vous a blessé : cela clarifie souvent les choses.","Vous pouvez poser vos limites sans rompre : dire ce qui est acceptable et ce qui ne l’est plus.","Entourez-vous des personnes qui vous soutiennent, et soyez doux avec vous-même."],"q":["Voulez-vous m’en dire un peu plus ?","Cela vient-il d’une personne proche ?"]},"no":"\\b(decu\\w* de (ne pas|n avoir pas)|pas decu)\\b","o":{"a":["Je comprends que {np} soit touché par cette déception."],"t":["Une écoute sans jugement et un peu de temps aident beaucoup à passer ce moment."],"q":["Savez-vous ce qui s’est passé ?"]},"d":["Laisser passer un peu de temps, dire calmement ce qui a blessé, poser des limites claires, et s’appuyer sur son entourage."],"mq":"conseil pardonner","fi":"Pardonner","ag":1},{"id":"infidelite","re":"\\b((mari|femme|epoux|epouse|compagnon|compagne|copain|copine|fiance\\w*|conjoint\\w*|petit ami|petite amie)\\b.{0,40}\\btrompe\\w*|\\btrompe\\w*\\b.{0,40}\\b(mari|femme|epoux|epouse|compagnon|compagne|copain|copine|fiance\\w*|conjoint\\w*|petit ami|petite amie)\\b|infidel\\w*|adultere|a (une|un) (maitresse|amant)|a (une|un) autre (femme|homme))\\b","s":{"a":["Je suis désolé, découvrir une infidélité est une blessure profonde.","Merci de me le dire. Un tel choc demande du temps pour être digéré."],"t":["Prendre quelques jours pour calmer ses émotions avant toute décision, et parler à une personne de confiance, aide à y voir clair.","Une explication franche, au bon moment, vaut mieux qu’une décision prise sous le coup de la colère."],"q":["Y a-t-il quelqu’un de confiance auprès de qui s’appuyer ?","Souhaitez-vous m’en dire un peu plus ?"]},"no":"\\b(me suis|m est|t es|s est|se|nous sommes|vous etes) tromp\\w*|\\btromp\\w* de (numero|chemin|route|adresse|personne|porte|jour|date|heure)\\b|\\b(prix|argent|marchandise|monnaie|arnaque\\w*|escroqu\\w*|facture|poids|quantite|qualite)\\b","d":["Laisser retomber les émotions avant de décider, en parler à une personne de confiance et, si le couple le souhaite, chercher un médiateur ou un conseiller.","Éviter les décisions définitives dans la colère, surtout s’il y a des enfants."]},{"id":"separation","re":"\\b(divorc\\w*|(me|se|s|nous) (suis |est |sont |sommes |etions )?separ\\w*|separation|(est|sont|suis|etais|etait|sommes|etions|etaient) separe\\w*|(a|ont|va|vont|veut|veulent|vient de|viennent de|vais|veux|voudrait|voudrais) (quitte|quitter) (sa|son|leur|mon|ma|notre|ses) (femme|mari|epouse|epoux|compagne|compagnon|copine|copain|fiance\\w*|conjoint\\w*)|(sa|son|leur) (femme|mari|epouse|epoux|compagne|compagnon|copine|copain|conjoint\\w*) (l a|l ont|est partie?|a quitte\\w*|veut partir)|(a|ont|avons|ai|suis|sommes) rompu|(rompu|rompre|rompt|rompent) avec|rupture(?! (de|du|d) (stock|contrat|cdd|marchandise|reseau|connexion|ligne|charge|service)))\\b","s":{"a":["Je suis désolé, une séparation est toujours une épreuve, pour la personne concernée comme pour son entourage.","Merci de me le dire. Une séparation bouscule beaucoup de choses, je comprends que ce soit difficile."],"t":["Écouter sans prendre parti, laisser du temps et éviter les décisions prises sous le coup de l’émotion aident beaucoup.","S’il y a des enfants, les préserver du conflit et garder un dialogue calme est le plus important."],"q":["Depuis quand cette situation dure-t-elle ?","Y a-t-il quelqu’un de confiance auprès de qui s’appuyer ?"]},"d":["Laisser passer quelques jours avant toute décision, écouter sans prendre parti et préserver les enfants du conflit.","Se faire accompagner par un proche de confiance, un conseiller ou un médiateur familial si le dialogue est difficile."]},{"id":"addiction","re":"\\b(boit (trop|beaucoup|tous les jours|toute la journee|tout le temps)|alcooliq\\w*|alcoolis\\w*|ivrogne|toujours (ivre|saoul|soul)|se saoule|se soule|se drogue|drogue|drogues|fume (trop|beaucoup|du chanvre)|accro (a|au|aux)|joue (trop|tout son argent|tout notre argent)|paris sportifs|perd (tout )?(son|notre|leur) argent au jeu)\\b","s":{"a":["Merci de m’en parler, ce n’est pas facile à vivre au quotidien.","Je comprends que cela vous inquiète : ce genre de situation pèse sur toute la famille."],"t":["Choisissez un moment calme (pas pendant une crise ni quand la personne a bu) pour dire votre inquiétude avec bienveillance, sans accuser.","Un médecin, un centre de santé ou une association d’aide aux personnes dépendantes peut accompagner : on n’a pas à porter cela seul."],"q":["Depuis combien de temps cela dure-t-il ?"]},"no":"\\b(cafe|the|eau|jus|lait|coca|soda|bissap|tisane|gnamakoudji)\\b","o":{"a":["Je comprends votre inquiétude pour {np} : ce genre de situation pèse sur toute la famille.","Merci de m’en parler. Ce n’est facile ni pour {np}, ni pour ses proches."],"t":["Choisissez un moment calme (pas pendant une crise ni quand la personne a bu) pour dire votre inquiétude avec bienveillance, sans accuser.","Un médecin, un centre de santé ou une association d’aide aux personnes dépendantes peut accompagner : on n’a pas à porter cela seul."],"q":["En avez-vous déjà parlé calmement avec {np} ?","Depuis combien de temps cela dure-t-il ?"]},"d":["Parler calmement, hors crise, sans accuser ; proposer d’être accompagné par un médecin, un centre de santé ou une association spécialisée.","Prendre soin de soi aussi : un proche de confiance peut soutenir celui qui vit avec la personne."]},{"id":"fugue","re":"\\b(fugu\\w*|ne rentre (plus|pas)|n est pas rentre\\w*|pas rentre\\w* (depuis|de la nuit|hier)|disparu depuis|a quitte la maison|(est|sont) parti\\w* de la maison|a disparu|ont disparu|introuvable)\\b","s":{"a":["Je comprends votre inquiétude, ce sont des moments très angoissants.","Merci de me le dire. Je comprends que vous soyez très inquiet."],"t":["Essayez de joindre la personne et ses amis proches, sans reproches pour ne pas la braquer.","Si vous restez sans nouvelles, ou si la personne est mineure, prévenez la police ou la gendarmerie sans attendre."],"q":["Depuis quand n’avez-vous plus de nouvelles ?"]},"no":"\\b(fuite d eau|fuite de gaz|disparu(e)? de mon (compte|telephone)|introuvable (sur|dans) )\\b","o":{"a":["Je comprends votre inquiétude pour {np}, ce sont des moments très angoissants.","Merci de me le dire. Je pense à vous et à {np}."],"t":["Essayez de joindre {np} et ses amis proches, sans reproches pour ne pas braquer.","Si vous restez sans nouvelles, ou si la personne est mineure, prévenez la police ou la gendarmerie sans attendre."],"q":["Depuis quand n’avez-vous plus de nouvelles de {np} ?","Savez-vous où {np} pourrait se trouver ?"]},"d":["Joindre la personne et son entourage sans reproches ; sans nouvelles ou en cas de mineur, prévenir la police ou la gendarmerie.","Garder le téléphone à portée de main et noter les derniers endroits connus."]},{"id":"enfant_difficile","re":"\\b(ne (m |nous |l )?(ecoute|ecoutent|obei\\w*) (plus|pas)|desobei\\w*|n obeit (plus|pas)|insolent\\w*|mal eleve\\w*|fait des betises|mauvaises? (frequentations?|compagnies?|influences?)|capricieu\\w*|me manque\\w* de respect|ne me respecte\\w* (plus|pas)|agressif\\w*|insupportable\\w*)\\b","s":{"a":["Je comprends que cela vous préoccupe, ce n’est pas facile à vivre.","Merci de m’en parler. Quand quelqu’un change de comportement, on se sent vite démuni."],"t":["Choisissez un moment calme pour en parler, sans crier ni accuser, et dites clairement ce que vous attendez.","Garder le dialogue ouvert et rester cohérent dans ses règles aide plus que les punitions."],"q":["Depuis quand cela dure-t-il ?","Qu’est-ce qui a changé récemment ?"]},"no":"\\b(patron|chef|client|cliente|employeur|employee?|candidat\\w*)\\b","o":{"a":["Je comprends que le comportement de {np} vous préoccupe, ce n’est pas facile à vivre.","Merci de m’en parler. Avec {np}, on se sent vite démuni quand le dialogue se brise."],"t":["Choisissez un moment calme pour en parler avec {np}, sans crier ni accuser, et dites clairement ce que vous attendez.","Garder le dialogue ouvert et rester cohérent dans ses règles aide plus que les punitions."],"q":["Depuis quand cela dure-t-il ?","Qu’est-ce qui a changé récemment pour {np} ?"]},"d":["Parler dans le calme, expliquer clairement les attentes, rester cohérent et écouter ce qui se cache derrière le comportement.","Si cela s’aggrave, un enseignant, un conseiller ou un proche respecté peut aider à rétablir le dialogue."]},{"id":"prison","re":"\\b(en prison|emprisonn\\w*|incarcer\\w*|arrete\\w* par (la |les )?(police|gendarmes?)|garde a vue|detenu\\w*|derriere les barreaux|condamne\\w* (a|par))\\b","s":{"a":["Je suis désolé, c’est une situation très difficile à vivre.","Merci de me le dire. Je comprends que ce soit lourd à porter."],"t":["Gardez le contact (visites, appels, courrier) si c’est possible : le soutien de la famille aide beaucoup.","Un avocat ou une association d’aide juridique peut expliquer les démarches et les droits de chacun."],"q":["Savez-vous comment cela va se passer pour la suite ?"]},"no":"\\b(comment|loi|droit|article)\\b.{0,20}\\b(prison|detention)\\b","o":{"a":["Je suis désolé pour {np}, c’est une épreuve pour toute la famille.","Merci de me le dire. Je comprends que ce soit lourd à porter, pour {np} comme pour vous."],"t":["Gardez le contact (visites, appels, courrier) si c’est possible : le soutien de la famille aide beaucoup.","Un avocat ou une association d’aide juridique peut expliquer les démarches et les droits de chacun."],"q":["Comment {va} {np} en ce moment ?","Savez-vous comment cela va se passer pour la suite ?"]},"d":["Garder le contact si possible et se faire conseiller par un avocat ou une association d’aide juridique sur les démarches."]},{"id":"dispute","re":"\\b(dispute\\w*|se disputent|bagarr\\w*|conflits?|brouille\\w*|fache\\w* avec|ne se parlent plus|ne nous parlons plus|on ne se parle plus|on ne s entend plus|ne s entendent plus)\\b","s":{"a":["Je suis désolé, les tensions pèsent beaucoup au quotidien.","Je comprends que ce soit pénible, ces moments épuisent."],"t":["Quand les émotions sont fortes, il vaut mieux attendre un peu avant d’en reparler calmement.","Parler en « je » (ce que je ressens) plutôt qu’en accusant aide souvent à se faire entendre."],"q":["Qu’est-ce qui a déclenché cela ?","Depuis quand cette tension dure-t-elle ?"]},"o":{"a":["Je suis désolé pour cette tension : ce n’est facile ni pour {np}, ni pour vous.","Les tensions sont pénibles pour tout le monde, pour {np} comme pour vous."],"t":["Quand les émotions sont fortes, il vaut mieux attendre un peu avant d’en reparler calmement.","Parler en « je » (ce que je ressens) plutôt qu’en accusant aide souvent à se faire entendre."],"q":["Qu’est-ce qui a déclenché cette dispute ?","Depuis quand cette tension dure-t-elle ?"]},"d":["Choisir un moment calme, parler de ce que l’on ressent sans accuser, et écouter l’autre sans l’interrompre.","Si cela se répète, un proche de confiance ou un médiateur peut aider."],"mq":"conseil dispute dans le couple","fi":"Communication dans le couple","ag":1},{"id":"insulte","re":"\\b(insult\\w*|injurie\\w*|injure\\w*|humili\\w*|harcel\\w*|menace\\w*|manque\\w* de respect|(m a|m ont|me|m on) traite\\w* de)\\b","s":{"a":["Je suis désolé que vous ayez vécu cela. Personne ne mérite d’être traité sans respect.","Je comprends que cela vous ait touché : un manque de respect est toujours difficile à vivre."],"t":["Gardez votre calme et notez ce qui a été dit ou fait, la date et les témoins : cela vous aidera si vous devez en parler.","Si cela se répète, parlez-en à un responsable ou à une personne de confiance plutôt que de rester seul(e) avec cela."],"q":["Est-ce que cela s’est produit plusieurs fois ?","Avez-vous pu en parler à quelqu’un ?"]},"no":"menace\\w* (de |d )?(pluie|orage|tempete|inondation|secheresse)","o":{"a":["Je suis désolé pour {np}. Personne ne mérite d’être traité sans respect.","Quelle situation pénible pour {np}. Je comprends que cela vous touche aussi."],"t":["Le mieux est d’écouter {np}, de noter les faits (quoi, quand, devant qui) et de l’aider à en parler à un responsable si cela continue."],"q":["Cela s’est-il produit plusieurs fois ?"]},"d":["Noter les faits (date, lieu, témoins), garder son calme et en parler à un responsable ou à une personne de confiance.","Si cela se répète ou devient menaçant, ne restez pas seul(e) : faites-vous accompagner pour signaler les faits."],"m":"reconfort","ag":1},{"id":"colere","re":"\\b(en colere|fache|fachee|faches|fachees|furieux|furieuse|enerve|enervee|enerves|de mauvaise humeur)\\b","s":{"a":["Je comprends que vous soyez en colère, c’est une émotion normale.","Je vous écoute : la colère est parfois le signe d’une vraie fatigue."],"t":["Respirer lentement avant de parler aide à ne pas dire des mots que l’on regrette.","Attendre quelques minutes avant de répondre calme souvent la situation."],"q":["Qu’est-ce qui vous a mis en colère ?","Est-ce arrivé avec une personne en particulier ?"]},"o":{"a":["Je comprends, la colère de {np} rend l’ambiance lourde.","Ce n’est pas facile à vivre, la colère de {np}."],"t":["Le mieux est de laisser passer l’orage, puis d’en reparler calmement quand les esprits sont apaisés.","Écouter sans répondre sur le même ton calme souvent la situation."],"q":["Savez-vous ce qui a provoqué cette colère ?","Cela arrive-t-il souvent ?"]},"d":["Laisser passer l’orage, puis en reparler calmement, en expliquant ce que l’on ressent sans accuser.","Si cela se répète, un proche de confiance peut aider à apaiser les choses."],"ag":1},{"id":"manque","re":"\\b(me manque|me manquent|nous manque|nous manquent)\\b","s":{"a":["Je comprends, le manque montre combien ceux qu’on aime comptent."],"t":["Un petit mot ou un appel aide souvent à se sentir plus proche."],"q":["Qui vous manque le plus en ce moment ?"]},"o":{"a":["Je comprends : être loin de {np}, cela pèse sur le cœur.","C’est tout à fait humain de sentir le manque de {np}."],"t":["Un petit appel ou un message, même court, peut apaiser beaucoup.","Si la distance est grande, les appels vidéo aident à garder le lien."],"q":["Avez-vous des nouvelles de {np} en ce moment ?","Quand avez-vous parlé à {np} pour la dernière fois ?"]},"m":"discuter","mo":1},{"id":"voisinage","re":"\\b(bruit|bruits|tapage|nuisances?|musique (trop |tres )?forte|vacarme)\\b","s":{"a":["Je comprends, le bruit peut être épuisant à la longue."],"t":["Le mieux est d’abord d’en parler calmement et poliment, à un moment où personne n’est énervé.","Si cela ne suffit pas, le chef de quartier peut jouer les médiateurs."],"q":["Est-ce que cela arrive surtout la nuit ?","Avez-vous déjà pu en parler avec la personne concernée ?"]},"o":{"a":["Je comprends que le bruit de {np} soit pénible, surtout quand on a besoin de repos."],"t":["Le mieux est d’abord d’en parler calmement et poliment, à un moment où personne n’est énervé.","Si cela ne suffit pas, le chef de quartier peut jouer les médiateurs."],"q":["Avez-vous déjà pu en parler avec {np} ?","Est-ce que cela arrive surtout la nuit ?"]},"d":["Saluer, prévenir avec politesse dès le premier bruit gênant, et rester courtois même si c’est agaçant.","En dernier recours, passez par le chef de quartier plutôt que par la dispute."],"mq":"conseil voisin trop de bruit","fi":"Bon voisinage","wo":["voisin","voisine","tiers","tiersp"]},{"id":"ecole_probleme","re":"\\b(ne (veut|veulent) (plus|pas) (y )?(aller )?(a )?(l ecole|l ecole|le college|le lycee|en classe)|ne (veut|veulent) (plus|pas) y aller|refuse d aller a l ecole|decrochage|mauvaises? notes?|mauvais resultats|ne travaille pas|ne fait pas ses devoirs|n aime pas l ecole|a peur de l ecole|chahut\\w*|bagarre a l ecole|mauvais bulletin)\\b","s":{"a":["Je comprends votre inquiétude. Beaucoup de parents traversent cela à un moment ou à un autre."],"t":["Le plus important est d’abord de comprendre la raison : peur, difficulté dans une matière, souci avec un camarade ou un enseignant."],"q":["Depuis quand remarquez-vous cela ?"]},"o":{"a":["Je comprends votre inquiétude pour {np}. Beaucoup de parents traversent cela à un moment ou à un autre.","Ce n’est pas facile de voir {np} en difficulté à l’école."],"t":["Le plus important est d’abord de comprendre la raison : peur, difficulté dans une matière, souci avec un camarade ou un enseignant.","Parlez-en calmement, sans gronder, puis échangez avec l’enseignant."],"q":["Depuis quand remarquez-vous cela ?","Avez-vous déjà pu en parler avec l’enseignant ?"]},"d":["Écoutez d’abord sans juger, puis voyez l’enseignant ou le directeur : un petit suivi régulier suffit souvent à relancer la motivation.","Valorisez chaque petit progrès plutôt que de comparer avec les autres."],"ar":1},{"id":"depart","re":"\\b(parti\\w*|partir|part|s en va|demenag\\w*|emigr\\w*|voyage)\\b.{0,30}\\b(etranger|france|europe|canada|usa|etats unis|dubai|ailleurs|loin|pays)\\b","s":{"a":["Je comprends que ce soit un grand changement."],"t":["Les appels vidéo et WhatsApp aident à garder le lien malgré la distance."],"q":["Comment vous préparez-vous à ce changement ?"]},"no":"\\b(vous|votre|agence|recrut\\w*|travail|emploi)\\b","o":{"a":["Je comprends que le départ de {np} change beaucoup de choses.","C’est un grand changement pour {np}, et aussi pour vous."],"t":["Les appels vidéo et WhatsApp aident à garder le lien malgré la distance."],"q":["Avez-vous pu avoir des nouvelles depuis le départ ?","Comment {va} {np} là-bas ?"]},"ar":1},{"id":"demenagement","re":"\\b(demenag\\w*|emmenag\\w*|nouveau (logement|domicile|appartement|quartier|chez moi)|changer de (maison|logement|quartier))\\b","s":{"a":["Un déménagement, c’est fatigant mais aussi un nouveau départ.","Bon courage pour ce changement, ça demande beaucoup d’organisation."],"t":["Faites une liste pièce par pièce, triez avant d’emballer et étiquetez vos cartons.","Prévoyez des bras en renfort et un nettoyage du nouveau logement avant d’y installer vos affaires."],"q":["C’est pour quand ?","Avez-vous déjà de l’aide pour le jour J ?"]},"no":"\\b(comment|quels? (sont|est)|prix|combien|conseils?)\\b.{0,20}\\b(demenager|demenagement)\\b|\\b(depart|part|partir|parti\\w*)\\b.{0,30}\\b(etranger|france|europe|canada|usa|dubai)\\b","o":{"a":["Un déménagement pour {np}, quel changement ! Bon courage à tous."],"t":["Faire une liste pièce par pièce et étiqueter les cartons évite beaucoup de stress."],"q":["Savez-vous quand cela se fait ?"]},"d":["Anticiper, trier, emballer pièce par pièce, étiqueter les cartons et prévoir de l’aide pour le jour J."],"mq":"conseil déménager","fi":"Déménager sans stress","m":"voeux","mo":1,"off":"service","offs":1,"oq":["Avez-vous besoin d’aide pour le déménagement ou le nettoyage ? Je peux noter votre demande."]},{"id":"voyage","re":"\\b(voyages?|bon voyage|bonne route|part\\w* en (voyage|vacances|mission|congé|conge)|vacances|retour de voyage|rentre\\w* du village|pars? au village|(vais|vas|va|allons|vont) au village|part au village|je voyage|il voyage|elle voyage)\\b","s":{"a":["Quel plaisir, un voyage fait du bien ! Bonne route et beaucoup de belles choses.","Super, profitez bien de ce voyage."],"t":["Avant de partir : documents, argent, téléphone chargé, et prévenez un proche de votre trajet.","Gardez vos affaires de valeur près de vous et notez un numéro à joindre en cas de souci."],"q":["C’est pour où et pour combien de temps ?","Voyagez-vous seul(e) ou en famille ?"]},"no":"\\b(comment|quels? (sont|est)|prix|combien|conseils?|agence de voyage|billet|visa)\\b|\\b(a|vers|pour|chez|de) (bouake|yamoussoukro|daloa|korhogo|san pedro|abengourou|gagnoa|divo|odienne|bondoukou|ferkessedougou|dimbokro|grand bassam|bassam|sassandra|agboville|aboisso|duekoue|touba|dabou|adzope|soubre|bingerville|bouna|boundiali|man|abidjan)\\b|\\b(etranger|france|europe|canada|usa|dubai|emigr\\w*)\\b|\\b(travail|emploi|recrut\\w*|agence)\\b","o":{"a":["Bon voyage à {np} ! Que tout se passe bien sur la route."],"t":["Un petit message pour prendre des nouvelles à l’arrivée fait toujours plaisir."],"q":["Savez-vous quelle est la destination ?"]},"d":["Préparer les documents, le budget et la santé, prévenir un proche de son trajet et garder ses affaires de valeur près de soi."],"mq":"conseil préparer un voyage","fi":"Préparer un voyage","m":"voeux","mo":1},{"id":"retraite","re":"\\b(retraite\\w*|prend sa retraite|prends ma retraite|part a la retraite|pars a la retraite)\\b","s":{"a":["Quelle belle étape, bien méritée après tant d’années de travail !","Félicitations pour cette retraite, profitez de ce temps pour vous."],"t":["Une retraite réussie, c’est un rythme, de petites activités et des liens avec ses proches.","Pensez à vos démarches (dossier, pension) auprès de l’organisme compétent, sans attendre la dernière minute."],"q":["Avez-vous des projets pour cette nouvelle vie ?","Depuis combien de temps travaillez-vous ?"]},"no":"\\b(comment|quels? (sont|est)|conseils?|cotis\\w*|montant|calcul\\w*)\\b","o":{"a":["Quelle belle étape pour {np} ! Une retraite bien méritée."],"t":["Un petit mot, un repas ou un geste de la famille marque joliment ce moment."],"q":["Savez-vous ce que {np} compte faire ?"]},"d":["Préparer ses démarches, garder un rythme et des activités, et entretenir ses liens avec ses proches."],"mq":"conseil préparer sa retraite","fi":"Préparer sa retraite","m":"felicitations","mo":1},{"id":"ceremonie","re":"\\b(bapteme\\w*|communion|confirmation (de|du|des)|dedicace|ceremonie (religieuse|de)|bar mitsva|veillee de priere|fete de famille|reunion de famille)\\b","s":{"a":["Quelle belle cérémonie en perspective, félicitations à toute la famille !","Un beau moment de partage en famille, je vous souhaite une très belle fête."],"t":["Prévoyez à l’avance les invitations, le repas et le transport : l’organisation allège le jour J.","Une petite liste avec les tâches de chacun évite que tout repose sur les mêmes personnes."],"q":["C’est pour quand ?","Combien de personnes attendez-vous ?"]},"no":"\\b(comment|quels? (sont|est)|prix|combien|conseils?)\\b","o":{"a":["Quelle belle cérémonie pour {np} ! Félicitations à la famille."],"t":["Un petit mot de félicitations et de bons voeux fait toujours plaisir."],"q":["Savez-vous quand cela aura lieu ?"]},"m":"felicitations","mo":1},{"id":"bebe_pleurs","re":"\\b(bebes?|nourrissons?)\\b.{0,25}\\b(pleure\\w*|pleurs|crie\\w*|hurle\\w*|ne dort pas|dort mal|dort plus|ne mange pas|ne veut pas manger)\\b|\\b(pleurs|cris) (du|de mon|de ma|de notre|des) (bebe|nourrisson)\\b","s":{"a":["Les pleurs d’un bébé, surtout la nuit, épuisent toute la maison : je comprends.","Quelle fatigue, des nuits comme celles-là. Je pense à vous."],"t":["Vérifiez d’abord les besoins simples (faim, couche, chaleur, petits gaz) puis rassurez par la voix et le contact.","Si les pleurs sont inhabituels, avec fièvre, refus de manger ou respiration difficile, voyez un médecin sans attendre."],"q":["Depuis quand cela dure-t-il ?","Est-ce que quelqu’un peut vous relayer cette nuit ?"]},"o":{"a":["Les pleurs d’un bébé, surtout la nuit, épuisent toute la maison : je comprends."],"t":["Vérifier les besoins simples (faim, couche, chaleur, petits gaz) puis rassurer par la voix et le contact aide souvent.","Si les pleurs sont inhabituels, avec fièvre ou refus de manger, il faut voir un médecin sans attendre."],"q":["Depuis quand cela dure-t-il ?"]},"d":["Vérifier faim, couche, chaleur et petits gaz, rassurer le bébé, et consulter si les pleurs sont inhabituels ou accompagnés de fièvre.","Se relayer entre adultes pour que la personne qui veille puisse se reposer."],"mq":"conseil bébé pleurs","fi":"Les pleurs du bébé","ns":1},{"id":"isolement","re":"\\b((se sent|me sens|nous sentons|se sentent|se retrouve|se retrouvent|reste|restent|vit|vivent|est|sont|suis|etait|etais) (tellement |vraiment |tres |trop |si |completement |totalement |un peu )?(seul|seule|seuls|seules|isole|isolee|isoles|isolees)|(tout|toute|tous|toutes) (seul|seule|seuls|seules)|solitude)\\b","s":{"a":["Je suis désolé que vous vous sentiez seul(e). Vous n’êtes pas seul(e) à vivre cela, et en parler est déjà un premier pas.","Merci de m’en parler. La solitude pèse lourd, surtout quand on n’a personne avec qui échanger."],"t":["Un appel à un proche, une visite à un voisin, un groupe de prière, de quartier ou d’activité : les petits contacts réguliers aident beaucoup.","Une courte promenade ou une activité simple chaque jour redonne du lien avec les autres."],"q":["Voulez-vous m’en dire un peu plus ? Je suis là pour vous écouter.","Y a-t-il une personne avec qui vous aimeriez reprendre contact ?"]},"no":"\\bseule? (a|pour|dans) (travailler|gerer|faire|diriger|tenir|payer|m occuper|s occuper|assumer|porter|decider)\\b|\\b(suis|est|sont) seuls? (a|au|aux) (la |le |l )?(maison|bureau|boutique)\\b","o":{"a":["Je comprends que vous vous inquiétiez pour {np} : la solitude pèse lourd."],"t":["Des visites ou des appels réguliers, même courts, font une vraie différence pour une personne qui se sent seule.","Proposer à {np} une petite activité ou une sortie ensemble aide à rompre l’isolement."],"q":["Comment {va} {np} en ce moment ?","Y a-t-il des visites ou des appels réguliers pour {np} ?"]},"d":["Garder un contact régulier (appels, visites), proposer une activité simple et rester à l’écoute sans juger."]},{"id":"triste","re":"\\b(triste|tristesse|pas le moral|moral (a zero|bas)|le cafard|deprime\\w*|ca ne va pas|je vais mal|je me sens mal|pleure\\w*(?! de (joie|rire))|pleurs(?! de joie)|larmes(?! de joie)|chagrin\\w*|malheureu\\w*)\\b","s":{"a":["Je suis désolé que vous vous sentiez ainsi. Merci de m’en parler.","Je vous écoute. Ce n’est pas facile quand le moral est bas."],"t":["Parler à quelqu’un de confiance, marcher un peu dehors ou écouter une musique douce peut alléger la journée.","Un petit geste doux pour vous aujourd’hui, même minuscule, peut aider."],"q":["Qu’est-ce qui vous pèse le plus en ce moment ?","Depuis quand vous sentez-vous ainsi ?"]},"o":{"a":["Je suis désolé d’apprendre que le moral de {np} est bas.","Ce n’est pas facile pour {np}, ni pour vous qui en êtes témoin."],"t":["Votre présence et votre écoute comptent beaucoup, même sans trouver les mots."],"q":["Depuis quand cela dure-t-il pour {np} ?","Avez-vous pu en parler ensemble ?"]},"m":"reconfort","ag":1},{"id":"motivation","re":"\\b(plus (envie|le gout|de motivation|de courage|la force|d energie)|demotive\\w*|n ai plus envie|j ai la flemme|la flemme|pas envie de (travailler|rien|faire|me lever)|plus gout a rien|decourage\\w*|baisse de moral)\\b","s":{"a":["Je comprends, parfois l’élan s’éteint, et ce n’est pas une faiblesse.","Merci de me le dire : traverser une période sans envie, ça arrive à tout le monde."],"t":["Fixez-vous un tout petit objectif pour aujourd’hui, un seul, et réjouissez-vous quand il est atteint.","Parler à une personne de confiance aide souvent à retrouver de l’élan.","Dormir correctement, manger et bouger un peu aident beaucoup le moral."],"q":["Depuis quand ressentez-vous cela ?","Qu’est-ce qui vous donnait de l’énergie avant ?"]},"o":{"a":["Je comprends, c’est dur de voir {np} sans énergie ni envie."],"t":["Un petit objectif par jour et une présence bienveillante aident souvent à retrouver de l’élan.","Si cela dure, un professionnel de santé peut aider."],"q":["Depuis quand cela dure-t-il ?"]},"d":["Choisir un seul petit objectif par jour, soigner le sommeil et les repas, et en parler à une personne de confiance.","Si cela dure ou pèse beaucoup, consulter un professionnel de santé."],"ag":1},{"id":"sommeil","re":"\\b(n arrive pas a dormir|ne dors pas|mal dormi|insomnie\\w*|dors mal|dort mal|ne dort pas|reveille\\w* la nuit|cauchemars?|nuit blanche|j ai du mal a dormir|mal a dormir|pas dormi|pas pu dormir)\\b","s":{"a":["Je suis désolé, mal dormir fatigue vraiment le corps et le moral.","Je comprends, les nuits difficiles rendent les journées plus dures."],"t":["Se coucher et se lever à heure régulière aide beaucoup le sommeil.","Éteignez les écrans une heure avant de dormir et évitez le café ou le thé fort le soir.","Si les soucis tournent dans votre tête, notez-les sur papier avant de vous coucher."],"q":["Depuis quand dormez-vous mal ?","Est-ce à cause d’un souci en particulier ?"]},"o":{"a":["Un mauvais sommeil fatigue vraiment, pour {np} comme pour tous."],"t":["Un rythme régulier et peu d’écrans le soir aident souvent. Si cela dure, un avis médical est utile."],"q":["Depuis quand cela dure-t-il ?"]},"d":["Un horaire régulier, moins d’écrans le soir, éviter le café tard, et noter ses soucis sur papier avant de dormir."],"mq":"conseil insomnie","fi":"Hygiène de sommeil"},{"id":"honte","re":"\\b(j ai (tres |vraiment )?honte|ai honte|je me sens coupable|culpabilis\\w*|c est ma faute|je m en veux|remords|je regrette)\\b","s":{"a":["Merci de me confier cela, ce n’est pas facile à dire.","Je comprends que cela vous pèse, et c’est déjà courageux d’en parler."],"t":["Se tromper ne définit pas une personne : ce qui compte, c’est ce qu’on en apprend.","Si vous avez fait du tort, un mot sincère d’excuse et un geste concret aident beaucoup.","Soyez aussi bienveillant avec vous-même qu’avec un ami qui vous raconterait la même chose."],"q":["Voulez-vous m’en dire un peu plus ?","Y a-t-il quelqu’un à qui vous aimeriez vous excuser ?"]},"o":{"a":["Cela peut arriver à n’importe qui. Rester bienveillant avec {np} aide beaucoup."],"t":["Écouter sans juger et proposer un geste de réparation aide à passer l’épreuve."],"q":["Savez-vous ce qui s’est passé ?"]},"d":["Reconnaître l’erreur, s’excuser avec sincérité, réparer ce qui peut l’être et se pardonner pour avancer."]},{"id":"fatigue","re":"\\b(fatigue\\w*|epuise\\w*|crev\\w*|n en peux plus|j en peux plus|surmenage|surmene\\w*|burn out|burnout)\\b","s":{"a":["Je vous comprends, la fatigue finit par peser, surtout quand les journées sont chargées.","Ça se sent que vous avez beaucoup donné ces derniers temps."],"t":["Même une petite pause de dix minutes, de l’eau et un repas correct font du bien.","Essayez de dormir un peu plus tôt ce soir et de ne garder que l’essentiel à faire demain."],"q":["Est-ce la fatigue du travail, de la maison, ou un peu des deux ?","Depuis combien de temps vous sentez-vous aussi fatigué(e) ?"]},"o":{"a":["Je comprends que {np} {ait} besoin de repos, la fatigue finit par peser."],"t":["Un peu de repos, de l’eau et de bons repas font du bien. Votre soutien compte beaucoup."],"q":["Depuis combien de temps est-ce que cela dure ?"]},"ag":1},{"id":"stress","re":"\\b(stress\\w*|angoiss\\w*|anxi\\w*|inquiet\\w*|preoccup\\w*|j ai peur|je panique|panique\\w*|pression)\\b","s":{"a":["Je comprends, ce n’est pas agréable de se sentir ainsi. Merci de m’en parler.","Je vous écoute. Se sentir sous pression, c’est difficile."],"t":["Respirer lentement, trois fois, en soufflant plus longtemps que l’on inspire, calme le corps.","Écrire ce qui vous préoccupe, puis choisir une toute petite action pour aujourd’hui, aide souvent à y voir plus clair."],"q":["Qu’est-ce qui vous préoccupe le plus en ce moment ?","Depuis quand ressentez-vous cela ?"]},"o":{"a":["Je comprends votre inquiétude pour {np}."],"t":["Votre présence et votre écoute comptent beaucoup, même sans trouver les mots."],"q":["Qu’est-ce qui vous préoccupe le plus pour {np} ?"]},"d":["Ramener le corps au calme (respirer lentement), lister ce qui dépend de vous, puis agir sur une petite chose.","Parlez-en à une personne de confiance : partager allège souvent."],"mq":"conseil gérer le stress","fi":"Gérer le stress","ag":1},{"id":"panne_courant","re":"\\b(pas (de|d) (courant|lumiere|electricite|connexion|reseau|internet|eau)|plus (de|d) (courant|lumiere|electricite|reseau|eau|connexion)|coupure (de|d) (courant|electricite|eau|lumiere)|delestage|panne (de|d) (courant|electricite|eau|reseau)|sans (courant|electricite|lumiere|eau courante))\\b","s":{"a":["Ces coupures sont vraiment pénibles au quotidien, je comprends.","Oui, sans courant ou sans eau, tout devient plus compliqué."],"t":["Mettez votre téléphone en charge dès que le courant revient et gardez une lampe à portée de main.","Gardez une petite réserve d’eau propre pour l’essentiel, et protégez les aliments fragiles.","Si la panne dure, signalez-la à la compagnie concernée."],"q":["Depuis quand cela dure-t-il ?"]},"ns":1},{"id":"panne_vehicule","re":"\\b((ma|mon|la|le|notre) (voiture|moto|vehicule|taxi|gbaka|camion|tricycle|scooter|bus|car|auto) (est |etait )?(en panne|tombe en panne|bloque\\w*|embourbe\\w*)|(voiture|moto|vehicule|taxi|camion|auto) (est )?en panne|j ai creve|pneu creve|crevaison|panne de (voiture|moto|vehicule)|panne seche)\\b","s":{"a":["Oh, quel désagrément ! J’espère que vous n’êtes pas en difficulté.","Les pannes arrivent toujours au mauvais moment, je comprends."],"t":["Mettez-vous en sécurité, allumez vos feux de détresse et prévenez quelqu’un de proche.","Si vous avez un rendez-vous ou un travail, prévenez la personne concernée tout de suite pour éviter les malentendus."],"q":["Êtes-vous en sécurité en ce moment ?"]},"ns":1},{"id":"meteo_pluie","re":"\\b(il pleut|pluie|pluies|averses?|orages?|inondations?|deluge)\\b","s":{"a":["Oui, la pluie complique bien les déplacements.","La pluie rafraîchit, mais elle complique les trajets."],"t":["Prudence sur la route : les chaussées glissent et certaines rues s’inondent vite.","Prévoyez un parapluie ou un imperméable, et partez un peu plus tôt."],"q":["Avez-vous pu vous abriter ?","Cela vous a-t-il gêné dans vos déplacements aujourd’hui ?"]},"ns":1},{"id":"meteo_chaud","re":"\\b(il fait (tres |trop |si |vraiment )?chaud|chaleur|canicule|il fait lourd)\\b","s":{"a":["Oui, la chaleur est vraiment rude en ce moment.","Avec cette chaleur, on a vite le corps fatigué."],"t":["Pensez à bien vous hydrater et à éviter de sortir aux heures les plus chaudes, entre midi et seize heures.","Des vêtements légers et une boisson fraîche aident beaucoup à supporter la chaleur."],"q":["Arrivez-vous à bien vous reposer malgré la chaleur ?","Avez-vous de quoi vous rafraîchir à la maison ?"]},"ns":1},{"id":"meteo_harmattan","re":"\\b(harmattan)\\b","s":{"a":["L’harmattan assèche beaucoup l’air et la peau."],"t":["Buvez davantage d’eau, protégez vos lèvres et votre peau avec un corps gras, et couvrez-vous le matin et le soir."],"q":["Avez-vous la gorge ou la peau irritées en ce moment ?"]},"ns":1},{"id":"meteo_froid","re":"\\b(il fait (tres |trop |si |vraiment )?froid|j ai froid|on a froid)\\b","s":{"a":["Oui, le froid se fait bien sentir."],"t":["Couvrez-vous bien, surtout le matin et le soir, et buvez des boissons chaudes."],"q":["Avez-vous de quoi vous couvrir correctement ?"]},"ns":1},{"id":"inscrire_proche","re":"\\binscri\\w* (ma|mon|mes|une|un|la|le|l)\\b","s":{"a":["Avec plaisir, nous pouvons inscrire cette personne."],"t":["Le plus simple est qu’elle m’écrive directement depuis son numéro : je prépare son dossier en quelques questions.","Pour préparer un dossier, il faut son nom, son métier, sa commune, sa disponibilité et un numéro WhatsApp."],"q":["Quel type de travail est visé ?"]},"no":"(ecole|lycee|college|universite|creche|concours|club|equipe|cours)","o":{"a":["Avec plaisir, nous pouvons aider {np}.","Très bien, nous allons voir comment aider {np}."],"t":["Le plus simple est que {np} m’{ecrive} directement : je prépare le dossier en quelques questions.","Pour préparer un dossier, il faut son nom, son métier, sa commune, sa disponibilité et un numéro WhatsApp."],"q":["Quel type de travail est visé ?"]}},{"id":"pret","re":"\\b(besoin d (un|une) (pret|credit)|(demander|faire|obtenir|contracter|avoir) (un|une) (pret|credit)|prets? (bancaires?|d argent|personnels?)|un pret)\\b","s":{"a":["Je comprends votre besoin : un projet ou une dépense imprévue peut peser lourd.","Merci de me le dire, je comprends que vous cherchiez une solution financière."],"t":["Pour un prêt, rapprochez-vous d’une banque ou d’une institution de microfinance, et comparez les conditions avant de vous engager.","Méfiez-vous des offres de prêt qui demandent de l’argent à l’avance : c’est un signe d’arnaque."],"q":["Pensez-vous qu’un complément de revenu, grâce à une activité ou un emploi, pourrait aussi vous aider ?"]},"d":["Comparer les conditions (taux, durée, frais) avant de signer, et ne jamais payer d’avance pour obtenir un prêt.","Ne vous endettez que pour ce que vous pouvez rembourser avec vos revenus actuels."],"off":"candidat","offs":1,"oq":["Souhaitez-vous que je prépare un dossier pour vous aider à trouver une activité ou un emploi ?"]},{"id":"cherche_emploi","re":"\\b(cherch\\w*|recherch\\w*|veut|veulent|voudrait|voudraient|a besoin d|ont besoin d)\\b.{0,12}\\b(travail|emploi|boulot|job|poste|stage)\\b","s":{"a":["Je comprends, chercher un emploi demande du courage."],"t":["Je prépare votre dossier en quelques questions."],"q":["Quel métier exercez-vous ?"]},"o":{"a":["Je comprends la situation de {np} : chercher du travail n’est pas toujours simple.","Merci de me parler de {np}. Chercher un emploi demande du courage."],"t":["Le plus simple est que {np} m’{ecrive} directement : je prépare le dossier en quelques questions.","Pour que le dossier soit sérieux, il doit être rempli avec les informations et l’accord de {np} : le plus simple est que {np} m’{ecrive} directement, depuis son numéro."],"q":["Quel métier {fait} {np} ?"]},"d":["Mettre le CV à jour, prévenir son entourage et déposer des candidatures ciblées chaque semaine."],"ag":1}],"ackY":["Très bien, merci de me l’avoir dit.","Parfait, c’est rassurant.","Bien, je suis content de l’apprendre."],"ackN":["D’accord, je comprends.","Je comprends, ce n’est pas toujours simple.","Pas de souci, je comprends."],"ackM":["Je comprends.","D’accord, merci de me l’avoir précisé.","Merci de m’en parler."],"also":["Cela fait beaucoup à porter en même temps.","Vous avez beaucoup à gérer en ce moment."],"msgq":["Voulez-vous que je vous prépare un petit message pour {np} ?","Souhaitez-vous que je vous propose un petit message à envoyer à {np} ?"],"closeq":["Je reste à votre écoute. Y a-t-il autre chose que je puisse faire ?","Puis-je vous aider pour autre chose ?"],"dolead":["Voici quelques repères simples.","Voici ce que je peux vous conseiller."],"doRe":"^(et )?(alors )?(que faire|quoi faire|comment faire|que dois je faire|que puis je faire|je fais quoi|que me conseillez vous|un conseil|des conseils|comment (l|la|les) aider|comment m en sortir|que faut il faire)\\b","adv":"\\b(que faire|quoi faire|que dois je faire|que puis je faire|que me conseillez vous|quel conseil|des conseils|comment (l|la|les) aider|comment m en sortir|que faut il faire)\\b","pron":"^(elle|il|ils|elles|lui|et elle|et lui)\\b|\\b(elle|il|ils|elles) (a|ont|est|sont|va|vont|ne|n|fait|dit|se|veut|peut|doit)\\b","msgReq":"\\b(ecris|ecrire|ecrit|redige|rediger|compose|composer|envoie|envoyer|prepare|preparer|propose|proposer|donne|donner)\\w*\\b.{0,30}\\b(message|mot|sms|texto)\\b","agent":"\\b(me|m|nous|moi)\\b","ind":"\\b(je|j|m|me|nous|on|moi|mon|ma|mes|notre|nos)\\b|\\bil y a eu\\b|\\bil vient d y avoir\\b|\\bc est arrive\\b","kinds":[["condoleances|deces|deuil|sympathie","condoleances"],["felicit|bravo|reussite","felicitations"],["remerci|merci|gratitude","remerciements"],["voeux|souhait|anniv|fete|bonne annee","voeux"],["encourag|courage|motiv|booste","encouragement"],["reconfort|console|consol|cafard|triste|moral","reconfort"],["invit","invitation"],["bienvenue","bienvenue"]],"kindq":["Avec plaisir.","Quel genre de message souhaitez-vous ?"],"kindc":["Remerciement","Voeux","Encouragement","Réconfort"]}};
/* ===== Moteur de réconfort : port exact de ShamanReconfort.kt (mêmes phrases, mêmes mots-clés, mêmes règles) =====
 * Il ne fait que répondre à la personne qui écrit, se présente comme une IA au premier échange, oriente vers une aide humaine en cas
 * de détresse grave, et laisse la main au reste du bot pour tout ce qui n'est pas du réconfort (deuil, maladie, emploi, tiers…).
 * Les phrases sont écrites une seule fois : [tu|vous] choisit le tutoiement ou le vouvoiement, {p} = « , Prénom ».
 * Ne pas modifier ici seulement : garder les deux fichiers identiques. */
var Reconfort = (function () {
  var OUV = [
    "Merci de me faire confiance{p}.",
    "Je [t'écoute|vous écoute]{p}, sans jugement.",
    "[Prends|Prenez] [ton|votre] temps{p}, rien ne presse.",
    "Ça demande du courage de s'ouvrir comme ça{p}.",
    "Je suis avec [toi|vous] dans cette conversation{p}.",
    "[Tu n'as|Vous n'avez] pas à porter tout ça en silence{p}.",
    "Ce que [tu ressens|vous ressentez] compte{p}.",
    "Je suis là{p}, et je [t'écoute|vous écoute] vraiment.",
    "Ce n'est pas facile d'en parler, et [tu le fais|vous le faites]{p}.",
    "Rien de ce que [tu dis|vous dites] ne me choque{p}, [tu peux|vous pouvez] tout me confier.",
    "Je prends le temps de [t'écouter|vous écouter]{p}, à [ton|votre] rythme.",
    "Je [te lis|vous lis] avec attention{p}, [tu peux|vous pouvez] continuer."
  ];
  var APA = [
    "[Respire|Respirez] doucement : [inspire|inspirez] quatre secondes, [expire|expirez] six secondes, trois fois de suite.",
    "[Pose|Posez] une main sur [ta|votre] poitrine et [laisse|laissez] [ton|votre] souffle ralentir un peu.",
    "[Tu peux t'autoriser|Vous pouvez vous autoriser] à ne rien résoudre ce soir, juste à [te|vous] reposer un instant.",
    "Un verre d'eau, une fenêtre ouverte, quelques minutes de calme : ça aide le cœur à redescendre.",
    "Les émotions fortes passent comme des vagues, celle-ci finira par redescendre.",
    "Rien ne [t'oblige|vous oblige] à aller vite : une petite chose à la fois suffit.",
    "Si [tu peux|vous le pouvez], [relâche|relâchez] [tes|vos] épaules et [ta|votre] mâchoire, [ton|votre] corps [te|vous] dira merci.",
    "[Écoute|Écoutez] une musique qui [t'apaise|vous apaise] pendant quelques minutes, sans rien faire d'autre.",
    "[Bois|Buvez] un grand verre d'eau lentement, c'est un petit geste qui calme.",
    "Si [tu peux|vous le pouvez], [sors|sortez] quelques minutes prendre l'air.",
    "[Ferme|Fermez] les yeux un instant et [nomme|nommez] trois choses que [tu entends|vous entendez] autour de [toi|vous].",
    "[Installe-toi|Installez-vous] confortablement et [laisse|laissez] [tes|vos] épaules s'abaisser doucement."
  ];
  var ENC = [
    "[Tu as|Vous avez] déjà traversé des moments difficiles, et cette force est toujours en [toi|vous].",
    "[Ta|Votre] sensibilité n'est pas une faiblesse, c'est une qualité.",
    "[Tu mérites|Vous méritez] du respect et de la tendresse, à commencer par [la tienne|la vôtre].",
    "Chaque jour qui passe [te|vous] rapproche d'un moment plus léger.",
    "[Tu fais|Vous faites] de [ton|votre] mieux, et c'est déjà beaucoup.",
    "Ce que [tu vis|vous vivez] aujourd'hui ne définit pas toute [ta|votre] vie.",
    "Il y a de la place dans [ta|votre] vie pour des relations qui [te|vous] font du bien.",
    "[Tu as|Vous avez] le droit d'aller mieux à [ton|votre] rythme.",
    "Parler de ce qu'on ressent est déjà une belle preuve de force.",
    "[Tu n'es pas|Vous n'êtes pas] défini(e) par ce qui [t'arrive|vous arrive] en ce moment.",
    "Les jours difficiles finissent par laisser place à des jours plus doux.",
    "[Tu as|Vous avez] beaucoup d'amour à donner, et [tu mérites|vous méritez] d'en recevoir aussi."
  ];
  var CLO = [
    "Je reste là si [tu veux|vous voulez] continuer.",
    "[Prends|Prenez] soin de [toi|vous], [tu comptes|vous comptez].",
    "[Tu peux|Vous pouvez] m'écrire quand [tu veux|vous voulez].",
    "On avance pas à pas.",
    "Je suis là pour [t'écouter|vous écouter].",
    "[Tu fais|Vous faites] déjà un pas en en parlant.",
    "Je suis là, à [ton|votre] rythme.",
    "Merci de [ta|votre] confiance, [prends|prenez] [ton|votre] temps pour répondre."
  ];
  var VAL = {
    TRISTESSE: [
      "Ce chagrin est lourd, et c'est normal que [tu le ressentes|vous le ressentiez] si fort.",
      "Avoir le cœur serré comme ça, c'est épuisant.",
      "[Ta|Votre] tristesse est légitime, même si personne autour ne la voit.",
      "Quand on tient à quelqu'un, la peine peut être immense.",
      "[Tu as|Vous avez] le droit de pleurer et de ne pas aller bien en ce moment.",
      "Ça fait mal, et il n'y a aucune honte à le dire.",
      "Le cœur a besoin de temps pour se remettre de ce genre de peine.",
      "Il est normal de se sentir vidé(e) quand on a autant donné.",
      "[Ta|Votre] peine montre à quel point [tu as aimé|vous avez aimé] sincèrement.",
      "Certains jours sont plus lourds que d'autres, et c'est normal.",
      "Pleurer, c'est une façon naturelle de laisser sortir ce qui est trop lourd.",
      "Ce que [tu traverses|vous traversez] mérite d'être pris au sérieux."
    ],
    SOLITUDE: [
      "Se sentir seul(e) fait mal, surtout quand on aimerait partager ses émotions.",
      "Le silence peut paraître immense quand le cœur a besoin d'être entendu.",
      "Ce besoin de parler à quelqu'un est profondément humain.",
      "La solitude pèse souvent plus le soir, c'est tout à fait compréhensible.",
      "Vouloir de la présence et de la tendresse n'a rien d'anormal.",
      "On peut se sentir seul(e) même entouré(e), et c'est très douloureux.",
      "Avoir envie d'être écouté(e) est un besoin tout à fait légitime.",
      "Les soirées silencieuses peuvent sembler interminables quand le cœur est lourd.",
      "Se confier demande de la confiance, et c'est un beau pas.",
      "La solitude n'est pas un défaut, c'est un moment de vie difficile.",
      "Personne ne devrait garder tout ça pour soi.",
      "Le besoin de tendresse et de compagnie fait partie de la vie de chacun."
    ],
    RUPTURE: [
      "Une séparation bouleverse tout, c'est un vrai deuil amoureux.",
      "Il est normal d'osciller entre colère, manque et tristesse.",
      "Après une rupture, on se pose mille questions, c'est humain.",
      "Aimer puis devoir lâcher prise, c'est l'une des épreuves les plus dures.",
      "[Tu n'as|Vous n'avez] pas à aller bien tout de suite.",
      "Perdre quelqu'un qu'on aimait laisse un grand vide, c'est naturel.",
      "Les souvenirs reviennent par vagues après une séparation, c'est normal.",
      "Il n'y a pas de bonne ou de mauvaise façon de vivre une rupture.",
      "Se reconstruire prend du temps, et chaque petit pas compte.",
      "Il est normal de se demander ce qui s'est passé et pourquoi.",
      "Quitter ou être quitté(e), dans les deux cas, ça fait mal.",
      "Tourner la page ne veut pas dire oublier ce qui a compté."
    ],
    MANQUE: [
      "Le manque de quelqu'un qu'on aime peut occuper toutes les pensées.",
      "La distance rend les sentiments plus intenses, c'est difficile à vivre.",
      "Penser sans cesse à l'autre montre à quel point il compte.",
      "Attendre un message ou un signe peut être très éprouvant.",
      "Ce que [tu ressens|vous ressentez] est sincère et mérite d'être entendu.",
      "Quand quelqu'un compte beaucoup, son absence se ressent à chaque instant.",
      "Le manque est une façon de prouver à quel point l'attachement est fort.",
      "Les soirs, le manque pèse souvent plus lourd.",
      "Il est naturel de relire les messages et de repenser aux bons moments.",
      "Patienter loin de quelqu'un qu'on aime demande beaucoup de courage.",
      "On peut aimer quelqu'un et souffrir de son absence en même temps.",
      "Ce que [tu éprouves|vous éprouvez] est une preuve de la profondeur de [tes|vos] sentiments."
    ],
    DOUTE: [
      "Douter de ses sentiments ou de ceux de l'autre est très inconfortable.",
      "Quand on ne sait pas où on en est, l'esprit tourne en boucle.",
      "Se poser des questions ne veut pas dire que [tu fais|vous faites] une erreur.",
      "Il est difficile de se faire confiance quand le cœur est confus.",
      "[Tu cherches|Vous cherchez] simplement à y voir plus clair, et c'est sain.",
      "Le doute en amour est très répandu, même dans les belles histoires.",
      "Avoir besoin d'être rassuré(e) n'a rien de honteux.",
      "Quand les signaux sont flous, il est normal de s'interroger.",
      "Prendre du recul peut aider à mieux comprendre ce que l'on ressent.",
      "Hésiter fait partie du chemin, personne n'a toutes les réponses.",
      "Les sentiments ne sont pas toujours clairs, et c'est normal.",
      "Demander de la clarté est un droit dans une relation."
    ],
    ANXIETE: [
      "Quand l'inquiétude monte, tout semble plus grand et plus pressant.",
      "[Ton|Votre] esprit essaie de [te|vous] protéger, même si ça épuise.",
      "Ressentir de l'angoisse en amour est très courant.",
      "C'est dur de rester calme quand les pensées s'emballent.",
      "[Tu fais|Vous faites] face à beaucoup de choses en même temps.",
      "L'angoisse donne l'impression que tout est urgent, alors qu'elle finit par passer.",
      "Avoir peur de perdre quelqu'un montre à quel point il compte.",
      "Les pensées sombres paraissent plus fortes la nuit, mais elles s'apaisent.",
      "[Tu n'es pas|Vous n'êtes pas] obligé(e) de tout contrôler pour être en sécurité.",
      "Le cœur qui s'emballe finit toujours par ralentir.",
      "Ressentir de la peur ne veut pas dire que le pire va arriver.",
      "[Ton|Votre] corps réagit fort parce que [tu tiens|vous tenez] à cette relation."
    ],
    GENERAL: [
      "Je comprends que ce soit compliqué à vivre.",
      "Ce que [tu décris|vous décrivez] a l'air vraiment pesant.",
      "Merci de mettre des mots sur ce que [tu ressens|vous ressentez].",
      "[Tes|Vos] émotions ont du sens, même si elles sont confuses.",
      "Ce n'est pas simple, et [tu le traverses|vous le traversez] avec courage.",
      "Je suis là pour [t'écouter|vous écouter], sans [te|vous] presser.",
      "Ce que [tu vis|vous vivez] a de l'importance.",
      "Ce n'est pas toujours simple de trouver les mots, et [tu y arrives|vous y arrivez].",
      "Il y a beaucoup de choses dans [ton|votre] cœur en ce moment, je le comprends.",
      "On n'a pas à tout comprendre tout de suite.",
      "Chaque émotion a sa raison d'être, même les plus inconfortables.",
      "[Tu as|Vous avez] bien fait de m'écrire."
    ]
  };
  var QUE = {
    TRISTESSE: [
      "Qu'est-ce qui pèse le plus sur [ton|votre] cœur aujourd'hui ?",
      "Depuis quand [te sens-tu|vous sentez-vous] comme ça ?",
      "Qu'est-ce qui [t'a|vous a] fait du bien, même un peu, ces derniers jours ?",
      "[As-tu|Avez-vous] envie de me raconter ce qui s'est passé ?",
      "Y a-t-il quelqu'un de proche à qui [tu pourrais|vous pourriez] aussi en parler ?",
      "Qu'est-ce qui [t'a|vous a] le plus touché(e) dans tout ça ?",
      "Comment se passent [tes|vos] nuits en ce moment ?",
      "Qu'est-ce que [tu aimerais|vous aimeriez] que les autres comprennent ?",
      "Y a-t-il un souvenir qui revient souvent ?",
      "Qu'est-ce qui [te|vous] soulagerait un peu, ne serait-ce que quelques minutes ?",
      "[Parles-tu|Parlez-vous] parfois de ça avec quelqu'un en qui [tu as|vous avez] confiance ?",
      "Comment s'est passée [ta|votre] journée jusqu'ici ?"
    ],
    SOLITUDE: [
      "À quel moment de la journée [te sens-tu|vous sentez-vous] le plus seul(e) ?",
      "Avec qui [te sens-tu|vous sentez-vous] vraiment à l'aise ?",
      "Qu'[aimerais-tu|aimeriez-vous] entendre de la part de quelqu'un en ce moment ?",
      "Quelle activité [te|vous] ferait du bien aujourd'hui ?",
      "Y a-t-il un proche avec qui [tu pourrais|vous pourriez] reprendre contact cette semaine ?",
      "Qu'est-ce qui [te|vous] manque le plus quand [tu te sens|vous vous sentez] seul(e) ?",
      "Quelle présence [te ferait|vous ferait] du bien en ce moment ?",
      "Qu'est-ce que [tu aimes|vous aimez] faire quand [tu as|vous avez] un moment pour [toi|vous] ?",
      "[As-tu|Avez-vous] un ami ou un proche à qui écrire un petit message aujourd'hui ?",
      "Depuis combien de temps [te sens-tu|vous sentez-vous] ainsi ?",
      "Qu'est-ce qui [te|vous] fait sourire, même un peu ?",
      "Comment [passes-tu|passez-vous] [tes|vos] soirées en ce moment ?"
    ],
    RUPTURE: [
      "Comment s'est passée la séparation ?",
      "Qu'est-ce qui [te|vous] manque le plus ?",
      "Que [voudrais-tu|voudriez-vous] garder de cette histoire, malgré la douleur ?",
      "De quoi [aurais-tu|auriez-vous] besoin pour traverser les prochains jours ?",
      "[Es-tu|Êtes-vous] bien entouré(e) en ce moment ?",
      "Depuis combien de temps la séparation a-t-elle eu lieu ?",
      "[As-tu|Avez-vous] des nouvelles de cette personne, ou le contact est-il rompu ?",
      "Qu'est-ce qui est le plus difficile à vivre au quotidien ?",
      "Qu'est-ce qui [t'aide|vous aide] un peu à tenir en ce moment ?",
      "Que [voudrais-tu|voudriez-vous] dire à cette personne, même si [tu ne le fais pas|vous ne le faites pas] ?",
      "Que [t'a|vous a] appris cette relation sur [toi|vous] ?",
      "[As-tu|Avez-vous] pu parler à un proche de cette séparation ?"
    ],
    MANQUE: [
      "Qu'est-ce qui [te|vous] manque le plus chez cette personne ?",
      "Comment [gères-tu|gérez-vous] les moments où le manque est fort ?",
      "Que [lui dirais-tu|lui diriez-vous] si [tu en avais|vous en aviez] l'occasion ?",
      "Qu'est-ce qui [t'aiderait|vous aiderait] à patienter plus sereinement ?",
      "Depuis combien de temps [vis-tu|vivez-vous] cette distance ?",
      "Quels moments [te|vous] font le plus penser à cette personne ?",
      "[As-tu|Avez-vous] la possibilité de vous parler ou de vous voir bientôt ?",
      "Qu'est-ce que [tu ressens|vous ressentez] quand [tu penses|vous pensez] à elle ou à lui ?",
      "Qu'est-ce qui [te|vous] donne de l'espoir en ce moment ?",
      "Qu'aimiez-vous faire ensemble ?",
      "Qu'est-ce qui [te|vous] fait du bien quand le manque devient trop fort ?",
      "Comment [souhaites-tu|souhaitez-vous] que les choses évoluent entre vous ?"
    ],
    DOUTE: [
      "Qu'est-ce qui nourrit ce doute en ce moment ?",
      "Que [te dit ton|vous dit votre] cœur quand [tu es|vous êtes] calme ?",
      "Qu'est-ce qui [te|vous] rassurerait vraiment ?",
      "[As-tu|Avez-vous] pu en parler directement avec la personne concernée ?",
      "Quelles valeurs sont importantes pour [toi|vous] dans une relation ?",
      "Qu'est-ce qui [t'a|vous a] fait douter récemment ?",
      "Quels signes [te|vous] rassurent, et lesquels [t'inquiètent|vous inquiètent] ?",
      "[Te sens-tu|Vous sentez-vous] respecté(e) dans cette relation ?",
      "Que [souhaites-tu|souhaitez-vous] vraiment pour [toi|vous], au fond ?",
      "Qu'est-ce que [tu aimerais|vous aimeriez] entendre pour être rassuré(e) ?",
      "Depuis quand ce doute est-il apparu ?",
      "Que [conseillerais-tu|conseilleriez-vous] à un(e) ami(e) dans la même situation ?"
    ],
    ANXIETE: [
      "Quelle pensée revient le plus souvent ?",
      "Où [ressens-tu|ressentez-vous] cette tension dans [ton|votre] corps ?",
      "Qu'est-ce qui [t'a|vous a] déjà aidé à [te|vous] calmer par le passé ?",
      "Qu'est-ce qui est vraiment sous [ton|votre] contrôle aujourd'hui ?",
      "[Veux-tu|Voulez-vous] qu'on fasse ensemble un petit exercice de respiration ?",
      "Qu'est-ce qui [t'inquiète|vous inquiète] le plus en ce moment ?",
      "À quel moment de la journée l'angoisse est-elle la plus forte ?",
      "Qu'est-ce qui [te|vous] fait du bien quand [tu te sens|vous vous sentez] tendu(e) ?",
      "[Peux-tu|Pouvez-vous] me dire ce que [tu crains|vous craignez] qu'il arrive ?",
      "[As-tu|Avez-vous] pu dormir et [te|vous] reposer un peu récemment ?",
      "Y a-t-il une personne près de [toi|vous] qui pourrait [te|vous] rassurer ?",
      "Quelle petite chose [pourrais-tu|pourriez-vous] faire maintenant pour [te|vous] sentir un peu plus en sécurité ?"
    ],
    GENERAL: [
      "[Peux-tu|Pouvez-vous] m'en dire un peu plus ?",
      "Qu'est-ce qui [te tracasse|vous tracasse] le plus ?",
      "Comment [te sens-tu|vous sentez-vous] en ce moment, en quelques mots ?",
      "Qu'est-ce qui [t'aiderait|vous aiderait] le plus maintenant ?",
      "Par où [as-tu|avez-vous] envie de commencer ?",
      "Qu'est-ce qui [te|vous] préoccupe le plus aujourd'hui ?",
      "Qu'est-ce que [tu aimerais|vous aimeriez] changer dans cette situation ?",
      "Depuis quand [te sens-tu|vous sentez-vous] ainsi ?",
      "Qu'est-ce qui [t'a|vous a] amené(e) à m'écrire aujourd'hui ?",
      "Qu'est-ce qui [te ferait|vous ferait] du bien tout de suite ?",
      "[Veux-tu|Voulez-vous] me raconter comment les choses se sont passées ?",
      "Qu'est-ce qui compte le plus pour [toi|vous] en ce moment ?"
    ]
  };
  var INTRO = "Je suis l'assistant virtuel de l'agence (une IA, pas une personne). Je suis là pour [t'écouter|vous écouter] et [t'apporter|vous apporter] un peu de réconfort, mais je ne remplace ni un proche ni un professionnel de santé.";
  var CRISE_MSG = "Ce que [tu viens|vous venez] d'écrire me préoccupe, et [ta|votre] sécurité passe avant tout. [Ta|Votre] douleur mérite une vraie aide humaine : si [tu es|vous êtes] en danger immédiat, [contacte|contactez] tout de suite les urgences de [ton|votre] pays ou [rejoins|rejoignez] une personne de confiance près de [toi|vous]. [Parles-en|Parlez-en] aussi à un proche ou à un professionnel de santé dès maintenant. Je reste ici : [es-tu|êtes-vous] en sécurité en ce moment ?";
  var EMO_RX = {
    TRISTESSE: [/\btriste/, /\bpleur/, /chagrin/, /mal au coeur/, /deprim/, /malheureu/, /coeur (brise|lourd|serre|gros)/],
    SOLITUDE: [/(me sens|me retrouve)( \w+){0,2} (seul|seule|isole|isolee)\b/, /\bsuis (tellement|vraiment|trop|si) (seul|seule)\b/, /\bsuis (seul|seule)$/, /solitude/, /\btout(e)? seul/, /personne (a qui|pour) (parler|me parler|me confier)/, /me confier/, /besoin (de|d) (en )?parler a quelqu/, /besoin d en parler/],
    RUPTURE: [/rupture/, /m a quitte/, /separation/, /nous sommes separes/, /on s est separe/, /\bdivorc/, /m a trompe/, /infidel/, /\bmon ex\b(?! (employeur|patron|boss|collegue))/, /plus ensemble/],
    MANQUE: [/me manque/, /pense (toujours|sans cesse|tout le temps|encore) a (lui|elle)/],
    DOUTE: [/m aime (encore|plus|vraiment|toujours)/, /\b(il|elle) m aime\b/, /doute.{0,30}(amour|sentiment|aime|couple|relation)/, /(amour|sentiment|aime|couple|relation).{0,30}doute/, /ne sais plus ou j en suis/],
    ANXIETE: [/angoiss/, /panique/, /anxie/, /peur (de le perdre|de la perdre|d etre (abandon|seul)\w*|qu (il|elle) (me )?(quitte|laisse))/]
  };
  var CRISE_RX = [/suicid/, /me tuer/, /en finir/, /mourir(?! de )/, /envie de vivre/, /me faire du mal/, /disparaitre/];
  var EXCLUS = /\b(deces|decede\w*|funerailles|enterrement|obseques|hopital|malade|maladie)\b/, FIN = /^(merci|ok|okay|d accord|bonne (nuit|soiree|journee)|au revoir|a plus|a demain|bonsoir|bonjour|salut|oui|non)\b/, TU = /\b(tu|toi|ton|ta|tes)\b/, PARTENAIRE = /\bje t \w+|\btu (me|m|ne m|n m) \w+|\bt (aime|adore)\b/g, ALT = /\[([^\[\]|]*)\|([^\[\]|]*)\]/g;
  var TOURS_MODE = 5, DUREE_MODE = 6 * 3600 * 1000;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function normaliser(s) {
    return String(s).toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]+/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function detecter(t) {
    var best = null, score = 0;
    for (var emo in EMO_RX) {
      var s = 0, r = EMO_RX[emo];
      for (var i = 0; i < r.length; i++) if (r[i].test(t)) s++;
      if (s > score) { score = s; best = emo; }
    }
    return best;
  }
  function fin(s, tu, prenom) {
    return s.replace(ALT, function (m, a, b) { return tu ? a : b; }).replace(/\{p\}/g, prenom ? ', ' + prenom : '');
  }
  function composer(e, emo, tu, prenom) {
    var n = 0, keys = Object.keys(e.deja);
    if (keys.length > 500) e.deja = {};
    while (true) {
      var p = [pick(OUV), pick(VAL[emo] || VAL.TRISTESSE), pick(APA), pick(ENC), pick(CLO), pick(QUE[emo] || QUE.TRISTESSE)];
      var key = p.join('\u0001');
      if (!e.deja[key] || ++n >= 30) {
        e.deja[key] = 1;
        var r = p.map(function (x) { return fin(x, tu, prenom); });
        return [r[0] + ' ' + r[1], r[2] + ' ' + r[3], r[4] + ' ' + r[5]];
      }
    }
  }
  /* c.rc garde l'état de la conversation (mode réconfort ouvert, avertissement « IA » déjà donné). */
  function repondre(c, texte, prenom, autreSujet) {
    var t = normaliser(texte);
    if (!t) return null;
    var e = c.rc || (c.rc = { tours: 0, t: 0, prevenu: false, deja: {} });
    var now = Date.now();
    if (now - e.t > DUREE_MODE) e.tours = 0;
    var tu = TU.test(t.replace(PARTENAIRE, ' '));
    for (var i = 0; i < CRISE_RX.length; i++) if (CRISE_RX[i].test(t)) { e.t = now; return [fin(CRISE_MSG, tu, null)]; }
    var emo = detecter(t);
    if (!emo) {
      if (e.tours <= 0 || autreSujet || FIN.test(t) || t.indexOf(' ') < 0) return null;
      emo = 'GENERAL';
      e.tours -= 1;
    } else {
      e.tours = TOURS_MODE;
    }
    if (EXCLUS.test(t) && emo !== 'RUPTURE' && emo !== 'MANQUE' && emo !== 'DOUTE') return null;
    e.t = now;
    var corps = composer(e, emo, tu, prenom);
    if (!e.prevenu) { e.prevenu = true; return [fin(INTRO, tu, null)].concat(corps); }
    return corps;
  }
  return { repondre: repondre };
})();
var rng = Math.random;
var SK = (typeof W !== 'undefined' && W.ShamanSkills) || null;

/* ================= Instructions par défaut (modifiables dans l’espace admin) ================= */
var DEFAULT_INSTR = [
"# Instructions de l’assistant. Une information par ligne, au format  Titre: valeur",
"# Ces lignes sont lues par l’assistant à chaque SMS. Le texte complet des règles de conduite est dans « Règles complètes » (lecture seule).",
"# Les informations qui manquent (ex. Tarifs) et les questions sans réponse arrivent dans l’onglet « À apprendre » : vous y répondez, l’assistant les ajoute ici.",
"Agence: La Joconde Agence Académie Shaman Chooz Production",
"Activité: Agence de prestation de services, de recrutement et de placement de personnel : plus de 300 catégories de métiers domestiques, urbains et commerciaux. Nous recevons les personnes qui cherchent du travail et celles qui cherchent des employés, et nous préparons leur dossier.",
"Services: Placement de personnel de maison, recrutement pour entreprises et commerces, prestations de service en ville, préparation de dossiers pour candidats et employeurs, contenus éducatifs et cours dans notre application.",
"Présentation: La Joconde Agence Académie Shaman Chooz Production est une agence de prestation de services, de recrutement et de placement de personnel. Nous mettons en relation les employeurs et les candidats, et nous préparons leurs dossiers.",
"Horaires: Nous recevons les personnes qui cherchent du travail tous les jours de 10h à midi. Appelez-nous d’abord pour confirmer avant de venir, afin que nous soyons disponibles pour bien vous recevoir.",
"Adresse: Abidjan, Yopougon, Académie, carrefour Académie, cité Caistab, près du pont Max Gradel. Si vous ne trouvez pas l’agence, appelez-nous pour être guidé.",
"Contact: Pour envoyer vos documents ou une demande, WhatsApp : +225 07 48 93 56 86, +225 07 49 97 09 18, +225 05 74 53 36 36 ou +225 01 73 77 39 39. Pour appeler, utilisez le numéro qui vous répond par SMS.",
"Inscription: Il n’y a aucun formulaire à remplir. Donnez-moi vos informations ici par SMS, une question à la fois (nom, métier, commune, disponibilité) : nous préparons votre dossier, puis vous appelez pour confirmer avant de venir à l’agence entre 10h et midi.",
"",
"# Réponses types de l’agence (Q: question => réponse). Les mots de la question servent à reconnaître le message reçu.",
"Q: Est-ce que je suis sûr d’avoir un travail ? => Nous ne pouvons pas garantir un travail, mais nous étudions votre profil avec sérieux. Nous ferons tout pour vous proposer une opportunité adaptée.",
"Q: Combien je vais gagner ? => Le salaire dépend du poste et de l’employeur. Le responsable vous expliquera les conditions en fonction de votre profil.",
"Q: Quand est-ce que je commence ? => Cela dépend de la disponibilité des offres et de votre dossier. Nous vous contacterons dès qu’une opportunité correspond.",
"Q: À quelle heure puis-je venir ? => De 10h à midi, tous les jours, après avoir appelé pour confirmer.",
"Q: Je peux venir demain ? => Oui, de 10h à midi. Appelez-nous d’abord pour confirmer, afin que nous soyons disponibles pour vous recevoir.",
"Q: Je peux venir aujourd’hui ? => Oui, de 10h à midi. Appelez-nous d’abord pour confirmer, afin que nous soyons disponibles pour vous recevoir.",
"Q: J’arrive => Merci d’appeler d’abord pour confirmer, afin que nous soyons disponibles pour vous recevoir.",
"Q: Je dois apporter quoi ? => Si possible : une pièce d’identité, un CV même simple, des photos d’identité, vos attestations ou certificats de travail et vos diplômes s’ils existent. Un document manquant n’est pas bloquant : nous préparons le dossier avec vous à l’agence.",
"Q: Vous placez dans quels domaines ? => Nous plaçons dans de nombreux domaines : maison, commerce, restauration, sécurité, transport, entreprise et services urbains. Quel métier vous intéresse ?",
"Q: Vous prenez les débutants ? => Oui, nous étudions aussi les profils débutants. Quel métier souhaitez-vous apprendre ou faire ?",
"Q: Vous prenez les hommes et les femmes ? => Oui, tout le monde est le bienvenu, selon les besoins des offres.",
"Q: Vous prenez les personnes âgées ? => Nous étudions chaque profil selon les offres disponibles. Quel travail cherchez-vous ?",
"Q: Je n’ai pas de CV => Ce n’est pas bloquant : l’agence peut vous aider à compléter votre dossier.",
"Q: Je n’ai pas d’expérience => Pas de souci, nous étudions aussi les profils débutants. Souhaitez-vous commencer comme débutant ?",
"Q: Vous êtes sérieux ? => Oui, nous sommes une agence de recrutement et de placement. Nous étudions chaque dossier avec sérieux.",
"Q: Où en est mon dossier ? => Votre dossier est bien enregistré. Le responsable vous contactera dès qu’une opportunité correspond à votre profil.",
"Q: Je ne peux pas appeler => Pas de souci. À quel moment pouvez-vous être joint ? Je transmets votre demande au responsable.",
"",
"",
"# Questions fréquentes (sections 21 et 52 des règles complètes)",
"Q: Vous êtes ouverts quand ? => Nous recevons les personnes qui cherchent du travail tous les jours de 10h à midi, après appel de confirmation.",
"Q: Comment vous joindre ? => Vous pouvez nous appeler sur ce numéro ou nous écrire ici. Pour venir chercher du travail, appelez d'abord pour confirmer.",
"Q: Vous êtes une vraie agence ? => Oui, nous sommes à Abidjan Yopougon Académie, près du pont Max Gradel. Nous ne demandons jamais d'argent par SMS. Vous pouvez nous appeler pour confirmer.",
"Q: Vous avez un site ou une application ? => Oui, l'agence a des services numériques. Le responsable vous donnera les détails. Que cherchez-vous exactement ?",
"Q: Je cherche du travail. => Bonjour et bienvenue. Nous allons préparer votre dossier. Quel est votre nom complet ?",
"Q: Vous avez du travail pour moi ? => Nous étudions chaque profil selon les offres disponibles. Quel métier cherchez-vous ?",
"Q: Je peux venir quand ? => De 10h à midi, tous les jours. Appelez-nous d'abord pour confirmer afin que nous soyons disponibles.",
"Q: Je dois payer pour m'inscrire ? => Les conditions et frais éventuels sont expliqués directement par le responsable. Nous ne demandons jamais d'argent par SMS.",
"Q: Je n'ai pas de diplôme. => Ce n'est pas un problème pour beaucoup de métiers. Quel travail savez-vous faire ?",
"Q: J'ai déjà travaillé chez des gens. => C'est un atout. Dans quel domaine avez-vous travaillé, et depuis combien de temps ?",
"Q: Je cherche un travail avec logement. => Noté. Quel type de travail cherchez-vous, et pouvez-vous commencer tout de suite ?",
"Q: Je suis loin d'Abidjan. => Merci de nous le dire. Dans quelle ville êtes-vous ? Le responsable étudiera votre situation.",
"Q: Je veux un travail bien payé. => Nous étudions les offres selon votre profil. Quel métier maîtrisez-vous le mieux ?",
"Q: Vous prenez les femmes ? => Oui, toutes les personnes sont les bienvenues selon les offres. Quel métier vous intéresse ?",
"Q: Vous prenez les hommes ? => Oui, toutes les personnes sont les bienvenues selon les offres. Quel métier vous intéresse ?",
"Q: Je suis étudiant, je veux un petit travail. => C'est possible de l'étudier. Quels jours et quelles heures êtes-vous disponible ?",
"Q: J'ai plus de 50 ans. => Votre expérience est précieuse. Quel type de travail cherchez-vous ?",
"Q: Je n'ai pas de téléphone avec WhatsApp. => Pas de souci, nous pouvons continuer par SMS ou par appel.",
"Q: Je cherche une ménagère. => Avec plaisir. Dans quelle commune se trouve la maison, et quelles tâches souhaitez-vous ?",
"Q: Je cherche un gardien. => Très bien. Pour de jour, de nuit, ou les deux ? Et dans quelle commune ?",
"Q: Je cherche une nounou. => Avec plaisir. Combien d'enfants et de quel âge, et pour quels horaires ?",
"Q: Je cherche un cuisinier. => Très bien. Pour combien de personnes, et quel type de cuisine ?",
"Q: Je cherche un chauffeur. => Noté. Pour quel type de véhicule et quels horaires ?",
"Q: Je cherche du personnel pour mon restaurant. => Avec plaisir. Quels postes cherchez-vous et combien de personnes ?",
"Q: Vous avez des personnes disponibles ? => Le responsable vérifiera les profils adaptés. Quel poste cherchez-vous ?",
"Q: En combien de temps vous pouvez me trouver quelqu'un ? => Cela dépend du poste et des profils disponibles. Nous traitons votre demande dès que possible. Quel poste cherchez-vous ?",
"Q: Vous garantissez les employés ? => Le responsable vous expliquera les conditions. Pouvez-vous me donner votre demande pour que je la lui transmette ?",
"Q: Je veux voir les profils. => Le responsable vous présentera des profils adaptés. Quels critères sont importants pour vous ?",
"Q: Je veux un test avant d'embaucher. => Je note votre demande et je la transmets au responsable pour les conditions.",
"Q: Vous donnez des cours ? => Oui, notre application propose des cours dans de nombreuses matières. Quelle matière et quel niveau ?",
"Q: Aidez-moi pour mon exposé. => Avec plaisir. Quel est le sujet et pour quand ?",
"Q: Le cours est gratuit ? => Je n'ai pas de condition de prix à vous annoncer. Le responsable pourra vous répondre. Quelle matière souhaitez-vous ?",
"Q: Vous faites des cours de langues ? => Oui, nous pouvons vous aider en anglais et en français, entre autres. Quel niveau avez-vous ?",
"Q: Je veux apprendre un métier. => Très bien. Quel métier vous intéresse ? Je peux vous donner des bases et vous conseiller.",
"Q: Je veux parler au responsable. => Bien sûr. Quel est l'objet et quel est le meilleur moment pour vous rappeler ?",
"Q: Donne-moi le numéro d'un candidat. => Pour des raisons de confidentialité, je ne peux pas donner de coordonnées. Le responsable pourra vous aider.",
"Q: Tu peux me prêter de l'argent ? => Je ne peux pas traiter cette demande. Je la transmets au responsable.",
"Q: Je veux envoyer mon CV. => Merci. Vous pouvez l'apporter à l'agence lors de votre rendez-vous, ou l'envoyer via WhatsApp. Souhaitez-vous le numéro ?",
"Q: Vous faites de la publicité ? => Pour toute demande de ce type, le responsable vous donnera les détails. Quel est votre besoin ?",
"Q: Vous avez des vidéos ou des jeux ? => L'agence propose aussi des contenus numériques. Je transmets votre demande au responsable pour les détails.",
"Q: Combien de temps pour avoir un travail ? => Cela dépend des offres et de votre profil. Nous ne pouvons pas donner de délai précis. Votre dossier sera étudié avec sérieux.",
"Q: Vous me rappelez quand ? => Le responsable vous contactera dès qu'une opportunité correspond. Vous pouvez aussi nous appeler.",
"Q: J'ai déjà un dossier chez vous, je dois en refaire un ? => Non, nous mettrons à jour votre dossier. Quelles informations ont changé ?",
"Q: Je peux changer de métier dans mon dossier ? => Oui. Quel métier souhaitez-vous maintenant ?",
"Q: Je peux ajouter un deuxième métier ? => Oui, je l'ajoute. Quel est votre deuxième métier ?",
"Q: Vous prenez les gens sans papiers d'identité ? => Le responsable vous expliquera les documents utiles lors du rendez-vous. Appelez-nous pour en parler.",
"Q: Je dois apporter des photos ? => Si possible, des photos d'identité. Le responsable vous le précisera à l'agence.",
"Q: Je peux venir avec quelqu'un ? => Oui, si nécessaire. Pensez à nous appeler avant pour confirmer.",
"Q: Je peux venir avec mon enfant ? => Cela dépend de la situation. Appelez-nous d'abord pour que nous vous répondions précisément.",
"Q: On peut venir à plusieurs ? => Appelez-nous d'abord pour confirmer, afin que nous puissions bien recevoir tout le monde.",
"Q: Je suis à l'intérieur du pays, comment faire ? => Merci de nous dire votre ville. Le responsable étudiera votre situation. Appelez-nous pour en parler.",
"Q: Vous avez du travail à l'intérieur du pays ? => Cela dépend des offres. Quel métier cherchez-vous et dans quelle ville ?",
"Q: Vous avez des postes de cadre ? => Nous étudions chaque profil. Quel est votre domaine et votre niveau d'expérience ?",
"Q: Vous avez des offres pour les diplômés ? => Nous étudions tous les profils. Quel est votre diplôme et votre domaine ?",
"Q: Vous prenez les stagiaires ? => Nous étudions chaque demande de stage. Quel domaine et quelle durée ?",
"Q: Je suis disponible seulement le week-end. => Noté. Quel type de travail pouvez-vous faire le week-end ?",
"Q: Je suis disponible seulement la nuit. => Noté. Quel travail de nuit pouvez-vous faire ?",
"Q: Je veux travailler près de chez moi. => Noté. Dans quelle commune habitez-vous ?",
"Q: Je veux un travail stable. => Noté, vous cherchez un poste durable. Quel métier maîtrisez-vous ?",
"Q: Vous faites un contrat ? => Le responsable vous expliquera le cadre et les documents. Je note votre demande.",
"Q: Il y a une période d'essai ? => Le responsable vous expliquera les conditions. Quel poste souhaitez-vous pourvoir ?",
"Q: Vous vérifiez les antécédents ? => Le responsable vous expliquera la procédure de l'agence. Quel est votre besoin ?",
"Q: Je peux rencontrer la personne avant ? => Le responsable vous indiquera comment cela se passe. Je note votre souhait.",
"Q: Et si la personne ne convient pas ? => Le responsable vous expliquera les possibilités. Je note votre question.",
"Q: Vous pouvez envoyer plusieurs personnes ? => Le responsable pourra vous présenter plusieurs profils. Combien de personnes cherchez-vous ?",
"Q: Je veux quelqu'un de très sérieux. => Noté. L'agence prépare des dossiers sérieux. Quelles qualités sont les plus importantes pour vous ?",
"Q: Je veux quelqu'un qui parle anglais. => Noté, j'ajoute l'anglais comme compétence demandée. Quel est le poste ?",
"Q: Je veux quelqu'un qui sait conduire. => Noté, j'ajoute le permis de conduire. Quel est le poste ?",
"Q: Je veux quelqu'un qui sait cuisiner. => Noté. Quel type de cuisine souhaitez-vous ?",
"Q: Je veux quelqu'un qui ne fume pas. => Noté comme préférence de travail. Quel est le poste ?",
"Q: Je veux quelqu'un de moins de 30 ans. => Je note votre demande pour le responsable, qui en discutera avec vous. Quelles compétences sont importantes pour vous ?",
"Q: Je cherche quelqu'un de physiquement fort. => Noté pour un travail physique. Quel est le poste et la tâche principale ?",
"Q: Je cherche quelqu'un de calme et patient. => Noté. Quel est le poste ?",
"Q: Je cherche quelqu'un d'urgence ce soir. => Je transmets en priorité. Quel poste et dans quelle commune ?",
"Q: Vous pouvez me trouver quelqu'un le week-end ? => Noté. Quel poste et quelles heures ?",
"Q: Vous donnez des cours de niveau master ? => Oui, nous pouvons vous aider sur de nombreux sujets. Quelle matière et quel thème ?",
"Q: Vous faites des cours pour les concours ? => Oui, nous pouvons vous aider à réviser. Quel concours préparez-vous ?",
"Q: Je peux avoir un cours en PDF ? => Je peux vous envoyer le cours en plusieurs messages. Pour un PDF, le responsable pourra vous répondre.",
"Q: Le cours est complet ? => Je vous le donne étape par étape. Dites-moi si vous voulez plus de détails sur un point.",
"Q: Tu peux me donner un exemple d'examen ? => Oui, je peux vous proposer des questions d'entraînement. Quelle matière ?",
"Q: Tu peux me corriger ? => Avec plaisir. Envoyez-moi votre réponse.",
"Q: Tu peux me faire un plan d'étude ? => Oui. Quelle matière, quelle date d'examen et combien d'heures par jour pouvez-vous réviser ?",
"Q: Tu fais quoi dans la vie ? => Je suis l'assistant de l'agence. J'aide les personnes qui cherchent du travail ou des employés, et je peux donner des cours.",
"Q: Tu peux me conseiller ? => Avec plaisir, dans la mesure de mes moyens. Sur quel sujet ?",
"Q: Tu peux m'aider à écrire un message ? => Oui. Pour qui et sur quel sujet ?",
"Q: Tu peux me réveiller demain ? => Je ne peux pas faire de réveil. Vous pouvez utiliser l'alarme de votre téléphone.",
"Q: Tu peux m'appeler ? => Je ne passe pas d'appels. Le responsable pourra vous rappeler. À quel moment ?",
"Q: Tu dors quand ? => Je suis disponible par SMS à tout moment. Comment puis-je vous aider ?",
"Q: Tu as quel âge ? => Je suis un assistant virtuel, je n'ai pas d'âge. Comment puis-je vous aider ?",
"Q: Tu es de quelle religion ? => Je suis un assistant virtuel. Je respecte toutes les croyances. Comment puis-je vous aider ?",
"Q: Tu es homme ou femme ? => Je suis un assistant virtuel. Comment puis-je vous aider ?",
"Q: Tu enregistres mes messages ? => Vos messages servent à préparer votre dossier et à répondre à vos demandes. Ils ne sont pas partagés avec d'autres personnes.",
"Q: Mes informations sont en sécurité ? => Nous les protégeons et ne les partageons pas avec d'autres personnes. Pour une demande de suppression, je la transmets au responsable.",
"",
"# Si la personne dit… (section 40)",
"Q: Comment tu vas ? => Je vais bien, merci. Et vous ? Comment puis-je vous aider ?",
"Q: Bonne arrivée => Merci beaucoup.",
"Q: Vous avez du travail ? => Nous étudions chaque profil selon les offres. Quel métier cherchez-vous ?",
"Q: Je cherche un petit travail => Quel type de petit travail pouvez-vous faire ?",
"Q: On m'a envoyé chez vous => Merci. Qui vous a recommandé ? Quel travail cherchez-vous ?",
"Q: Mon ami est passé chez vous => Très bien. Quel est votre besoin ?",
"Q: Où déposer mon CV ? => Vous pouvez l'apporter à l'agence après avoir appelé pour confirmer, de 10h à midi.",
"Q: Je peux envoyer mon CV par WhatsApp ? => Oui, je peux vous donner le numéro WhatsApp de l'agence.",
"Q: J'ai un CV mais pas de diplôme => L'expérience compte beaucoup. Quel métier faites-vous ?",
"Q: Je veux changer de travail => Quel métier faites-vous actuellement et que souhaitez-vous faire ?",
"Q: Je cherche un employé => Quel type de poste ?",
"Q: J'ai besoin de personnel => Avec plaisir. Combien de personnes et pour quels postes ?",
"Q: Je veux recruter => Très bien. Quel poste et dans quelle commune ?",
"Q: C'est pour la semaine prochaine => Noté. Quel poste et dans quelle commune ?",
"Q: Je veux voir les CV => Le responsable vous présentera des profils adaptés.",
"Q: Vous avez des gens qualifiés ? => Nous étudions chaque besoin avec soin. Quel poste cherchez-vous ?",
"Q: Vous faites des vérifications ? => Le responsable vous expliquera la procédure. Quel est votre besoin ?",
"Q: Je veux un devis => Je transmets votre demande au responsable pour un devis. Quel est votre besoin exact ?",
"Q: Je veux une facture => Je transmets au responsable. Pour quel service ?",
"Q: Vous êtes ouverts dimanche ? => Nous recevons tous les jours de 10h à midi, après appel de confirmation.",
"Q: Vous êtes ouverts le soir ? => Nous recevons de 10h à midi. Vous pouvez nous écrire à tout moment.",
"Q: Vous êtes fermés pendant les fêtes ? => Merci d'appeler d'abord pour confirmer notre disponibilité.",
"Q: Vous avez WhatsApp ? => Oui. Souhaitez-vous le numéro ?",
"Q: Qui dirige l'agence ? => Le responsable de l'agence vous recevra. Souhaitez-vous qu'il vous rappelle ?",
"Q: Je dois payer ? => Les conditions sont expliquées par le responsable. Nous ne demandons jamais d'argent par SMS.",
"Q: Je peux payer par Mobile Money ? => Je ne traite aucun paiement par SMS. Le responsable vous donnera les modalités.",
"Q: Donnez votre numéro Mobile Money => Je ne communique aucun numéro de paiement par SMS. Appelez l'agence pour les modalités.",
"Q: Je vous envoie l'argent => Merci de ne rien envoyer par SMS. Appelez d'abord l'agence.",
"Q: J'ai déjà payé => Merci de me préciser à qui, quand et pour quoi. Je transmets au responsable.",
"Q: Prêtez-moi de l'argent => Je ne peux pas traiter cette demande. Je la transmets au responsable.",
"Q: Avance sur salaire => Cette demande se discute avec le responsable. Je la lui transmets.",
"Q: Donne-moi les réponses => Je préfère vous aider à comprendre. Voyons ensemble la première question.",
"Q: Je veux tricher => Je ne peux pas vous aider à tricher, mais je peux vous aider à réviser.",
"Q: Je veux arrêter => Pas de souci, reprenez quand vous voulez.",
"Q: Vous placez à l'étranger ? => Je transmets votre question au responsable. Quel métier faites-vous ?",
"Q: Je veux faire des papiers => Je ne traite pas les démarches administratives par SMS. Le responsable pourra vous orienter.",
"Q: Vous vendez des téléphones ? => Non, mais nous proposons des services dans plus de 300 métiers.",
"Q: Je veux des affiches/vidéos => Je transmets au responsable. Pour quel besoin exact ?",
"Q: Je veux une application => Je transmets au responsable. Pour quel projet ?",
"Q: Je veux un logement => Nous ne gérons pas ce service, sauf indication du responsable. Je transmets votre demande.",
"",
"# Échanges éclair (section 57)",
"Q: Bon week-end => Merci, bon week-end à vous aussi.",
"Q: Je peux venir maintenant ? => Merci d'appeler d'abord pour confirmer, afin que nous soyons disponibles pour vous recevoir.",
"Q: Je viens à quelle heure ? => Entre 10h et midi, après avoir appelé pour confirmer.",
"Q: Il faut prendre rendez-vous ? => Il faut appeler pour confirmer avant de venir. Cela nous permet de bien vous recevoir.",
"Q: Il faut apporter quoi ? => Si possible, une pièce d'identité, un CV et des photos d'identité. Le responsable vous précisera le reste.",
"Q: Je peux venir sans CV ? => Oui, nous pouvons vous aider à préparer votre dossier à l'agence.",
"Q: Vous avez des cours ? => Oui, nous proposons des cours dans de nombreuses matières. Quelle matière vous intéresse ?",
"Q: Vous faites du recrutement ? => Oui, nous faisons du recrutement et du placement de personnel. Cherchez-vous un employé ou un travail ?",
"Q: Vous placez les gens ? => Oui, nous mettons en relation employeurs et candidats. Quel est votre besoin ?",
"Q: Vous avez quels métiers ? => Plus de 300 métiers domestiques et urbains. Quel métier cherchez-vous ?",
"Q: Vous faites le ménage ? => Oui, nous proposons des services de ménage et d'entretien. Quel est votre besoin ?",
"Q: Vous faites la garde d'enfants ? => Oui. Combien d'enfants et de quel âge ?",
"Q: Vous avez des cuisiniers ? => Nous étudions les demandes de cuisiniers. Pour combien de personnes ?",
"Q: Vous avez des chauffeurs ? => Nous étudions les demandes de chauffeurs. Quel type de véhicule et quels horaires ?",
"Q: Vous avez des gardiens ? => Nous étudions les demandes de gardiens. De jour ou de nuit, et dans quelle commune ?",
"Q: Vous avez des jardiniers ? => Nous étudions les demandes de jardiniers. Quelle est la surface du jardin ?",
"Q: Vous avez des maçons ? => Nous étudions les demandes de maçons. Quel type de travaux ?",
"Q: Vous avez des informaticiens ? => Nous étudions les demandes dans le numérique. Quel est votre projet ?",
"Q: Je paie comment ? => Je ne traite pas de paiement par SMS. Le responsable vous donnera les modalités.",
"Q: Vous payez combien ? => L'agence met en relation. La rémunération dépend de l'employeur. Le responsable vous expliquera les détails.",
"Q: Je veux m'inscrire => Très bien. Quel est votre nom complet ?",
"Q: Quand on me rappelle ? => Dès que possible. Je transmets votre message en priorité.",
"Q: Je veux modifier mon dossier => Avec plaisir. Quelle information voulez-vous modifier ?",
"Q: Je veux supprimer mon dossier => Je transmets votre demande au responsable. Merci de nous avoir fait confiance.",
"Q: Vous avez mon numéro ? => Votre numéro est enregistré avec votre message. Souhaitez-vous en ajouter un autre ?",
"Q: J'ai changé de numéro => Merci. Quel est votre nouveau numéro et votre nom ?",
"Q: Je veux ajouter une compétence => Bien sûr. Quelle compétence souhaitez-vous ajouter ?",
"Q: Personne ne répond => Nous sommes désolés. Je transmets votre message en priorité. Quel est votre nom ?",
"Q: Vous ne répondez pas au téléphone => Veuillez nous excuser. Écrivez-nous votre demande ici, nous vous répondons.",
"Q: Ça fait longtemps => Nous comprenons votre impatience. Je transmets en priorité au responsable.",
"Q: Je veux un remboursement => Je transmets votre demande au responsable. Quel est le motif et la date ?",
"Q: Vous m'avez menti => Nous sommes désolés si c'est le cas. Pouvez-vous me dire ce qui s'est passé ? Je transmets au responsable.",
"Q: Vous m'avez arnaqué => Je prends cela très au sérieux. Pouvez-vous me donner les détails ? Je transmets immédiatement au responsable.",
"Q: Je vais porter plainte => Je comprends votre démarche. Je transmets votre message au responsable. Pouvez-vous préciser les faits ?",
"Q: J'ai peur => Je comprends. Vous n'êtes pas seul. De quoi avez-vous peur ?",
"Q: Je n'y arrive pas => Ce n'est pas facile, mais vous pouvez y arriver. Quel est le point qui vous bloque ?",
"Q: Je me sens nul => Vous avez de la valeur. Parlons de ce que vous savez bien faire.",
"Q: Je veux parler à quelqu'un => Bien sûr. Quel est l'objet et quel est le meilleur moment pour vous rappeler ?",
"Q: Passe-moi le chef => Je transmets votre demande. Quel est l'objet de votre message ?",
"Q: Réponds-moi => Je suis là. Comment puis-je vous aider ?",
"",
"# Consignes de conduite (rappel, appliquées par l’assistant)",
"Consigne: Toujours vouvoyer, rester poli, rassurant et simple ; répondre en 2 ou 3 phrases, dans le sujet de la personne.",
"Consigne: Ne jamais inventer d’information, de prix, d’adresse ou de numéro : si on ne sait pas, le dire honnêtement et transmettre au responsable (la question va dans « À apprendre »).",
"Consigne: Ne jamais promettre un emploi ni un employé précis sans confirmation du responsable.",
"Consigne: Toujours demander d’appeler pour confirmer avant de venir à l’agence.",
"Consigne: Aucun formulaire ni lien à remplir : tout se fait par SMS, une question à la fois.",
"Q: Tu es un robot ? => Je suis l'assistant virtuel de l'agence. Shaman reste le responsable et reprend la main quand c'est nécessaire. Comment puis-je vous aider ?",
"Q: Vous êtes un robot ? => Je suis l'assistant virtuel de l'agence. Shaman reste le responsable et reprend la main quand c'est nécessaire. Comment puis-je vous aider ?",
"Consigne: Chaque personne a sa fiche (candidat, employeur ou client, famille, ami, visiteur ; métier, ville, statut), déduite de ses propres messages et jamais inventée. Chaque monde reste à sa place : pas de vocabulaire d’agence avec la famille ou les amis, pas de mots d’affection avec un candidat, un employeur ou un visiteur.",
"Consigne: Répondre uniquement à ce que la personne vient de dire, rester sur son sujet, poser une seule question par message et ne jamais répéter une phrase déjà envoyée.",
"Consigne: Plainte, menace, négociation de salaire ou de prix, demande de parler à Shaman : Shaman est prévenu par une notification ; ne jamais promettre de remboursement, de salaire ou de prix sans lui.",
"Consigne: Mot de passe, code ou numéro de carte reçu par SMS : ne jamais le répéter, rappeler de ne jamais envoyer ces informations, et transmettre à Shaman."
].join('\n');

/* Version des instructions intégrées : à changer quand DEFAULT_INSTR change (fusion automatique avec les instructions déjà enregistrées). */
var INSTR_V = 'regles-2';
var OLD_DEFAULT_LINES = ["# Instructions de l’assistant. Une information par ligne, au format  Titre: valeur", "Agence: Shaman Chooz", "Activité: Prestation de service, recrutement et placement de personnes dans tous les secteurs d’activité, travaux domestiques, activités urbaines et commerciales.", "Services: Placement de personnel de maison, recrutement pour entreprises et commerces, prestations de service en ville.", "# Pour ajouter une info, écrivez une ligne sans le # au début. Exemples :", "# Horaires: Du lundi au samedi, de 8h à 18h", "# Contact: +225 00 00 00 00 00", "# Adresse: Commune, quartier, repère", "# Tarifs: Le conseiller donne le détail après étude du dossier.", "# Q: Quels documents faut-il ? => Une pièce d’identité et un numéro WhatsApp.", "# Consigne: Toujours vouvoyer et rester courtois."];

/* identifiant d’une ligne d’instruction : « Titre: valeur », « Q: question => réponse » ou « Consigne: … » */
function instrId(l) {
  l = String(l || '').trim(); if (!l || l[0] === '#') return null; var m;
  if ((m = l.match(/^(?:q|question)\s*:\s*(.+?)\s*(?:=>|->|\|\||\?\?)\s*(.+)$/i))) return 'q:' + norm(m[1]);
  if (/^consigne\s*:/i.test(l)) return 'c:' + norm(l);
  if ((m = l.match(/^([^:]{2,30}):\s*(.+)$/))) return 'p:' + norm(m[1]);
  return null;
}
/* Fusionne les instructions intégrées avec celles déjà enregistrées : rien de ce qui a été écrit ou appris n’est perdu. */
function mergeInstr(cur, def) {
  cur = String(cur || ''); var c = cur.replace(/\s+/g, ' ').trim(); if (!c) return def;
  var oldSet = {}; OLD_DEFAULT_LINES.forEach(function (l) { oldSet[l.trim()] = 1; });
  var mine = [], untouched = true;
  cur.split(/\r?\n/).forEach(function (l) {
    var t = l.trim(); if (!t || oldSet[t]) return;
    if (t[0] === '#') return;
    var id = instrId(t); if (!id) return;
    mine.push(t); if (id.charAt(0) === 'p') untouched = false;
  });
  var have = {}; def.split(/\r?\n/).forEach(function (l) { var k = instrId(l); if (k) have[k] = 1; });
  if (untouched) {
    var keep = mine.filter(function (t) { return !have[instrId(t)]; });
    return keep.length ? def.replace(/\s*$/, '') + '\n# Réponses déjà apprises :\n' + keep.join('\n') + '\n' : def;
  }
  var has = {}; cur.split(/\r?\n/).forEach(function (l) { var k = instrId(l); if (k) has[k] = 1; });
  var add = []; def.split(/\r?\n/).forEach(function (l) { var k = instrId(l); if (k && !has[k]) { add.push(l); has[k] = 1; } });
  return add.length ? cur.replace(/\s*$/, '') + '\n# Instructions de l’agence ajoutées automatiquement :\n' + add.join('\n') + '\n' : cur;
}

/* ================= Stockage ================= */
var S = load();
function load() {
  var s = {};
  try { s = JSON.parse(W.localStorage.getItem(LS) || '{}') || {}; } catch (e) { s = {}; }
  s.instr = s.instr || DEFAULT_INSTR; if (s.instrV !== INSTR_V) { s.instr = mergeInstr(s.instr, DEFAULT_INSTR); s.instrV = INSTR_V; } s.skipInfo = s.skipInfo || {}; s.convs = s.convs || {}; s.dossiers = s.dossiers || []; s.seq = s.seq || 0;
  s.unknown = s.unknown || {}; s.st = s.st || { n: 0, top: {} }; s.st.top = s.st.top || {}; if (s.choices !== false) s.choices = true; if (s.voice !== false) s.voice = true;
  return s;
}
var saveT = null;
function save() { if (typeof setTimeout !== 'function') return flush(); if (!saveT) saveT = setTimeout(flush, 400); }
function flush() {
  saveT = null; var ks = Object.keys(S.convs), uk = Object.keys(S.unknown);
  if (ks.length > 250) { ks.sort(function (a, b) { return (S.convs[a].t || 0) - (S.convs[b].t || 0); }); ks.slice(0, ks.length - 250).forEach(function (k) { delete S.convs[k]; }); }
  if (S.dossiers.length > 2000) S.dossiers.length = 2000;
  if (uk.length > 300) { uk.sort(function (a, b) { return S.unknown[a].n - S.unknown[b].n || S.unknown[a].t - S.unknown[b].t; }); uk.slice(0, uk.length - 300).forEach(function (k) { delete S.unknown[k]; }); }
  try { W.localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {}
}

/* ================= Outils de langage ================= */
function norm(s) {
  return String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['\u2019`\u00B4]/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}
var ABBR = { slt: 'salut', bjr: 'bonjour', bsr: 'bonsoir', stp: 's il te plait', svp: 's il vous plait', cc: 'coucou',
  mrc: 'merci', cmt: 'comment', pr: 'pour', pk: 'pourquoi', pq: 'pourquoi', qd: 'quand', cb: 'combien', dsl: 'desole',
  jsp: 'je ne sais pas', bcp: 'beaucoup', slm: 'salam', tjrs: 'toujours', dc: 'donc', ds: 'dans',
  pcq: 'parce que', mnt: 'maintenant', mtn: 'maintenant', tkt: 'ne t inquiete pas', bsx: 'bisous', pdt: 'pendant', tt: 'tout', tlm: 'tout le monde',
  qqn: 'quelqu un', qqch: 'quelque chose', nn: 'non', ouai: 'ouais', kdo: 'cadeau', rdv: 'rendez vous', dispo: 'disponible', bn: 'bien' };
function N(s) { return norm(s).split(' ').map(function (w) { return Object.prototype.hasOwnProperty.call(ABBR, w) ? ABBR[w] : w; }).join(' '); }
var STOP = Object.create(null);
('le la les un une des de du d l et ou a au aux en dans pour par sur je j tu il elle on nous vous ils me m te t se s ce c ca cela ' +
 'que qu qui quoi est suis es sont etes mon ma mes ton ta tes son sa ses votre vos notre nos y ne pas plus avec sans si mais comme tout tres bien')
  .split(' ').forEach(function (w) { STOP[w] = 1; });
function stem(w) { return w.length > 4 ? w.replace(/(s|x)$/, '') : w; }
function toks(s) { return N(s).split(' ').filter(function (w) { return w && !STOP[w]; }).map(stem); }
function lev(a, b) {
  if (a === b) return 0; if (Math.abs(a.length - b.length) > 2) return 9;
  var p = [], c, i, j; for (j = 0; j <= b.length; j++) p[j] = j;
  for (i = 1; i <= a.length; i++) {
    c = [i];
    for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
}
var CONF = {};
(DATA.confuse || []).forEach(function (p) { CONF[p] = 1; });
function same(a, b) {
  if (a === b) return true;
  if (a.length < 5 || b.length < 5 || lev(a, b) > (a.length >= 9 ? 2 : 1)) return false;
  return !(CONF[a + '|' + b] || CONF[b + '|' + a]);
}
function hit(T, w) { for (var i = 0; i < T.length; i++) if (same(T[i], w)) return true; return false; }
function cap(s) { return String(s).toLowerCase().replace(/(^|[\s'\u2019-])([a-z\u00e0-\u00ff])/g, function (m, a, b) { return a + b.toUpperCase(); }); }
function pick(a) { return a[Math.floor(rng() * a.length)]; }
function R(re, n) { return re.test(n); }

/* ================= Instructions → connaissances ================= */
function parseInstr(t) {
  var P = {}, F = [], C = [];
  String(t || '').split(/\r?\n/).forEach(function (l) {
    l = l.trim(); if (!l || l[0] === '#') return; var m;
    if ((m = l.match(/^(?:q|question)\s*:\s*(.+?)\s*(?:=>|->|\|\||\?\?)\s*(.+)$/i))) F.push({ q: m[1], a: m[2] });
    else if ((m = l.match(/^consigne\s*:\s*(.+)$/i))) C.push(m[1]);
    else if ((m = l.match(/^([^:]{2,30}):\s*(.+)$/))) P[norm(m[1])] = { label: m[1].trim(), v: m[2].trim() };
  });
  return { P: P, F: F, C: C };
}
var KBC = { s: null, v: null };
function KB() { if (KBC.s !== S.instr) { KBC.v = parseInstr(S.instr); KBC.s = S.instr; } return KBC.v; }
function agency() { var k = KB(); return (k.P.agence && k.P.agence.v) || 'Shaman Chooz'; }

var TOPICS = [
  { ks: ['horaires', 'horaire', 'ouverture'], re: /((vos|votre|les) horaires?|etes vous ouverts?|a quelle heure (ouvrez|fermez)|jours d ouverture|heures d ouverture|ouvert le)/, lab: 'Nos horaires' },
  { ks: ['contact', 'telephone', 'whatsapp', 'numero', 'email'], re: /((votre|vos) (contact|numero|telephone|whatsapp|email|mail)|vous (joindre|contacter|appeler)|comment (vous )?(contacter|joindre)|un numero pour vous|ou (puis je|peut on) (vous )?(joindre|appeler))/, lab: 'Notre contact' },
  { ks: ['adresse', 'localisation', 'lieu', 'bureau'], re: /((votre|l) adresse|ou etes vous|vous etes ou|vous etes situes|ou vous trouvez vous|ou est ce que vous etes|ou se trouve (votre|l agence|le bureau)|ou se situe|vous situez|ou est (votre|le) (bureau|agence)|votre bureau)/, lab: 'Notre adresse' },
  { ks: ['tarifs', 'tarif', 'prix', 'paiement', 'frais'], re: /(tarifs?|vos prix|votre prix|vos frais|vos honoraires|c est (payant|gratuit)|est ce (payant|gratuit)|combien (ca|cela) (coute|fait)|combien (coute|coutent|vaut|valent)|(ca|cela) coute combien|c est combien|quel est (le|votre) prix|combien (il faut|je dois) payer|combien faut il payer|prix de (vos|votre)|quels sont les prix|mode de paiement|modes de paiement|comment payer)/, lab: 'Tarifs' },
  { ks: ['services', 'activite', 'secteurs'], re: /(que faites vous|vous faites quoi|vos services|quels services|vous proposez|proposez vous|votre activite|vos activites|offrez vous|quels secteurs|quel domaine)/, lab: 'Nos services' },
  { ks: ['presentation', 'activite'], re: /((c est quoi|qu est ce que|qui est|qui sont|parle moi de|parlez moi de|presente|presentez)( moi| nous)? (l |la |le |votre |vos )?(shaman|agence|entreprise|societe|vous|chooz)|c est quoi (votre|l) (agence|entreprise|societe))/, lab: 'Présentation', def: 'Shaman Chooz est une agence de recrutement, de placement de personnel et de prestation de services : nous mettons en relation les personnes qui cherchent un emploi et celles qui cherchent du personnel ou un service.' },
  { ks: ['inscription'], re: /(comment (je |on |puis je |peut on |faut il |fait on )?(m inscri\w*|s inscri\w*|postul\w*|deposer|envoyer (mon|ma) (cv|candidature|dossier)|s enregistrer)|m inscrire|s inscrire|faire une inscription|l inscription)/, lab: 'Inscription', def: 'Pour vous inscrire ou postuler, il suffit de me donner quelques informations (nom, métier, commune, disponibilité, numéro WhatsApp) : je prépare votre dossier, puis un conseiller vous contacte sur WhatsApp.' },
  { ks: ['offres', 'emplois'], re: /(offres? (d emploi|de travail|d embauche)|postes? (disponibles?|a pourvoir|ouverts?|vacants?)|(du|des) (travail|emplois?|postes?|offres?) (disponibles?|en ce moment)|avez vous (du travail|des emplois?|des offres?|des postes?)|y a t il (du|des) (travail|emplois?|postes?|offres?)|quelles offres)/, lab: 'Offres', def: 'Les offres changent selon les besoins de nos clients. Dites-moi le travail que vous cherchez : je prépare votre dossier et un conseiller vous contacte dès qu’une offre correspond à votre profil.' }
];
var TITLES = ['Horaires', 'Contact', 'Adresse', 'Tarifs', 'Services', 'Présentation', 'Inscription', 'Offres'];
var PRICE_MISSING = 'Les conditions et les frais éventuels sont expliqués directement par le responsable de l’agence. Appelez-nous pour en parler.';
var OTHER_MISSING = 'Un conseiller vous donnera cette information avec précision.';
function kbFact(label, v) { return v.length >= 30 ? v : label + ' : ' + v; }
/* Réponse tirée des instructions : { text, fact } (information de l’agence), { text, q } (réponse type Q: => …) ou { missing, key, lab, text } (information absente des instructions) */
var PAY_RX = /(numero|compte|rib|iban|coordonnees bancaires).{0,25}(paiement|payer|virement|mobile money|orange money|momo|wave|bancaire|banque|depot|argent)|(paiement|payer|virement|mobile money|orange money|momo|wave|banque|bancaire|depot|argent).{0,25}(numero|compte|rib|iban)|numero de compte/;
var PAY_ANSWER = 'Je ne communique aucun numéro de paiement par SMS. Appelez l’agence pour les modalités.';
function kbAnswer(text) {
  var n = N(text), k = KB(), i, j, t;
  if (R(PAY_RX, n)) return { text: PAY_ANSWER, q: true };
  for (i = 0; i < TOPICS.length; i++) {
    t = TOPICS[i];
    if (R(t.re, n)) {
      for (j = 0; j < t.ks.length; j++) if (k.P[t.ks[j]]) return { text: kbFact(k.P[t.ks[j]].label, k.P[t.ks[j]].v), fact: true };
      if (i === 4 && k.P.activite) return { text: k.P.activite.v, fact: true };
      if (t.def) return { text: t.def, fact: true };
      return { missing: true, key: TITLES[i], lab: t.lab, text: i === 3 ? PRICE_MISSING : OTHER_MISSING };
    }
  }
  return kbQA(text);
}
/* Réponses types « Q: question => réponse » écrites par le gérant (onglet Instructions / Consignes) */
function kbQA(text) {
  var k = KB();
  var T = toks(text), best = null, bs = 0, ex = false;
  k.F.forEach(function (f) {
    var E = toks(f.q); if (!E.length) return;
    /* une réponse apprise ne s’étire pas : le message doit ressembler à la question (pas un long message qui contient un de ses mots) */
    if (E.length === 1 ? T.length > 2 : T.length > E.length + 4) return;
    var m = E.filter(function (w) { return hit(T, w); }).length, sc = m / E.length;
    /* la question doit être couverte (≥ 75 %) ET faire l’essentiel du message (≥ 60 %) ; à égalité, la ligne la plus basse (la plus récente) gagne */
    if (m >= Math.min(2, E.length) && sc >= 0.75 && m / Math.max(T.length, 1) >= 0.6 && sc >= bs) { bs = sc; best = f.a; ex = (m === E.length && E.length === T.length); }
  });
  return best === null ? null : { text: best, q: true, exact: ex };
}
/* dans un dossier en cours : réponse courte, puis retour à la question du dossier */
function kbSide(kb) { return kb.missing ? (kb.key === 'Tarifs' ? kb.text : 'Un conseiller vous donnera cette information.') : kb.text; }

/* ================= Extraction d’informations ================= */
var JOBS = [
  ['Ménagère / aide ménagère', /\b(menager\w*|femme de menage|bonne|domestique|employee de maison|aide menager\w*)\b/],
  ['Nounou / garde d’enfants', /\b(nounou\w*|baby ?sitt\w*|garde d enfants?|garde enfants?|nourrice)\b/],
  ['Cuisinier(ère)', /\b(cuisinier\w*|cuisiniere|traiteur)\b/],
  ['Gardien / agent de sécurité', /\b(gardien\w*|vigile\w*|agent de securite|securite|veilleur)\b/],
  ['Chauffeur / livreur', /\b(chauffeur\w*|livreur\w*|coursier\w*|conducteur\w*)\b/],
  ['Vendeur(se) / caissier(ère)', /\b(vendeu\w+|caissi\w+|vente)\b/],
  ['Serveur(se)', /\b(serveu\w+|serveur|barman|barmaid)\b/],
  ['Jardinier', /\bjardin\w*\b/],
  ['Plombier', /\bplomb\w*\b/],
  ['Électricien', /\belectric\w*\b/],
  ['Maçon / bâtiment', /\b(macon\w*|batiment|carrelage|carreleur\w*|ferrailleur\w*)\b/],
  ['Peintre', /\bpeintre\w*|peinture\b/],
  ['Coiffeur(se) / beauté', /\b(coiffeu\w+|coiffure|esthetic\w*|maquill\w*|manucure)\b/],
  ['Secrétaire / comptable / bureau', /\b(secretaire\w*|comptab\w*|assistant\w*|reception\w*|bureau)\b/],
  ['Couturier(ère)', /\b(couturi\w+|tailleur|couture)\b/],
  ['Mécanicien', /\bmecanic\w*\b/],
  ['Repasseuse / blanchisserie', /\b(repass\w*|blanchisse\w*|pressing|lessive)\b/],
  ['Garde-malade / aide-soignant(e)', /\b(garde malade|aide soignan\w*|infirmi\w*)\b/],
  ['Climatisation / froid', /\b(clim\w*|frigo\w*|froid)\b/],
  ['Menuisier / soudeur', /\b(menuisi\w*|soudeu\w*|soudure|ebeniste)\b/]
];
var VILLES = ['yopougon', 'cocody', 'abobo', 'adjame', 'plateau', 'marcory', 'treichville', 'koumassi', 'port bouet', 'attecoube',
  'bingerville', 'anyama', 'songon', 'riviera', 'angre', 'deux plateaux', 'grand bassam', 'bassam', 'dabou', 'bouake',
  'yamoussoukro', 'san pedro', 'daloa', 'korhogo', 'abengourou', 'gagnoa', 'divo', 'soubre', 'odienne', 'bondoukou',
  'ferkessedougou', 'aboisso', 'agboville', 'abidjan', 'man'].sort(function (a, b) { return b.length - a.length; });
var VRE = new RegExp('\\b(' + VILLES.join('|') + ')\\b');
var DISPO = /\b(immediat\w*|maintenant|des que possible|tout de suite|demain|cette semaine|la semaine prochaine|ce mois|le mois prochain|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|aujourd hui|ce soir)\b/;
var NUMW = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10 };

function dispoLabel(x) {
  if (/^immediat/.test(x)) return 'Immédiatement';
  if (x === 'aujourd hui') return 'Aujourd’hui';
  if (x === 'ce mois') return 'Ce mois-ci';
  if (x === 'ce soir') return 'Ce soir';
  if (x === 'des que possible') return 'Dès que possible';
  return x.charAt(0).toUpperCase() + x.slice(1);
}
function phoneOf(t) {
  var m = String(t).match(/(\+?\d[\d\s.\-]{6,18}\d)/); if (!m) return null;
  var d = m[1].replace(/[^\d+]/g, ''), len = d.replace('+', '').length;
  return len >= 8 && len <= 15 ? d : null;
}
function yes(n) { return R(/\b(oui|ouais|yes|bien sur|absolument|certainement|exact|d accord|ok|volontiers|correct|c est ca|c est bon|parfait|valide|confirme)\b/, n); }
function no(n) { return R(/^(non|nan|no|pas encore|pas du tout)\b|\b(non merci|pas necessaire|ce n est pas)\b/, n); }

function extract(text) {
  var n = N(text), o = {}, m, found = [];
  var tel = phoneOf(text); if (tel) o.tel = tel;
  if ((m = String(text).match(/(?:je m ?['\u2019]?appelle|mon nom (?:est|c['\u2019 ]?est)|moi c['\u2019 ]?est|appelez[- ]moi|mon nom\s*:)\s+([A-Za-z\u00C0-\u00FF'\u2019 -]{2,40})/i))) { var nmv = cap(m[1].replace(/\s+(?:et|je|qui)\b.*|\s+j['\u2019].*/i, '').trim()); if (nmv) o.nom = nmv; }
  if ((m = ageDit(n, new Date(), false))) { o.age = m.v; n = n.replace(m.m, ' '); }
  JOBS.forEach(function (j) { if (j[1].test(n) && found.length < 2) found.push(j[0]); });
  if (found.length) o.metier = found.join(', ');
  if ((m = n.match(VRE))) o.commune = cap(m[1]);
  if ((m = n.match(/\b(\d{1,2}) (?:ans?|annees?)\b/))) o.experience = m[1] + ' an' + (+m[1] > 1 ? 's' : '');
  else if (R(/\b(debutant\w*|sans experience|aucune experience|pas d experience|jamais travaille)\b/, n)) o.experience = 'Débutant(e)';
  if ((m = n.match(/\b(\d{1,3}|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix) (?:personnes?|employe\w*|ouvrier\w*|agents?|postes?|menager\w*|gardien\w*|vigile\w*|chauffeur\w*|cuisinier\w*|nounou\w*|serveu\w*|vendeu\w*|jardinier\w*|secretaire\w*|comptable\w*|livreur\w*|caissi\w*|coiffeu\w*|mecanicien\w*|macon\w*|plombier\w*|electricien\w*|peintre\w*|couturi\w*|domestique\w*|babysitter\w*|femmes?|hommes?|jeunes?)\b/))) o.nombre = NUMW[m[1]] || m[1];
  if ((m = n.match(DISPO))) o.dispo = dispoLabel(m[1]);
  return o;
}

/* ================= Parcours (dossiers) ================= */
var Q = function () { return Array.prototype.slice.call(arguments); };
var FLOWS = {
  candidat: { titre: 'Recherche d’emploi', slots: [
    { k: 'nom', lab: 'Nom', q: Q('Quel est votre nom complet ?', 'Comment vous appelez-vous ?') },
    { k: 'age', lab: 'Âge', q: Q('Quel est votre âge ?', 'Quel âge avez-vous ?') },
    { k: 'metier', lab: 'Travail recherché', q: Q('Quel type de travail cherchez-vous ?', 'Quel métier ou poste souhaitez-vous ?') },
    { k: 'experience', lab: 'Expérience', q: Q('Combien d’années d’expérience avez-vous ?'), chips: ['Débutant(e)', '1 à 2 ans', '3 ans et plus'] },
    { k: 'commune', lab: 'Commune', q: Q('Dans quelle commune habitez-vous ?', 'Où habitez-vous exactement ?') },
    { k: 'dispo', lab: 'Disponibilité', q: Q('Quand pouvez-vous commencer ?'), chips: ['Immédiatement', 'Cette semaine', 'Ce mois-ci'] },
    { k: 'tel', lab: 'WhatsApp / téléphone', q: Q('Quel est votre numéro WhatsApp ?', 'Quel numéro peut-on vous joindre ?') }
  ] },
  employeur: { titre: 'Besoin de personnel', slots: [
    { k: 'nom', lab: 'Nom', q: Q('Quel est votre nom ?', 'Comment vous appelez-vous ?') },
    { k: 'metier', lab: 'Poste recherché', q: Q('Quel poste ou profil recherchez-vous ?', 'Quel type de personnel vous faut-il ?') },
    { k: 'nombre', lab: 'Nombre de personnes', q: Q('Combien de personnes vous faut-il ?') },
    { k: 'commune', lab: 'Lieu de travail', q: Q('Dans quelle commune se fera le travail ?') },
    { k: 'dispo', lab: 'Date de début', q: Q('Pour quand en avez-vous besoin ?'), chips: ['Tout de suite', 'Cette semaine', 'Ce mois-ci'] },
    { k: 'conditions', lab: 'Conditions proposées', opt: true, q: Q('Quel salaire ou quelles conditions proposez-vous ?') },
    { k: 'tel', lab: 'WhatsApp / téléphone', q: Q('Quel est votre numéro WhatsApp ?', 'Quel numéro peut-on vous joindre ?') }
  ] },
  service: { titre: 'Demande de service', slots: [
    { k: 'nom', lab: 'Nom', q: Q('Quel est votre nom ?', 'Comment vous appelez-vous ?') },
    { k: 'metier', lab: 'Service demandé', q: Q('Quel service vous faut-il ?', 'De quel service avez-vous besoin ?') },
    { k: 'commune', lab: 'Lieu', q: Q('Dans quelle commune se trouve le lieu ?') },
    { k: 'dispo', lab: 'Date souhaitée', q: Q('Pour quand souhaitez-vous ce service ?'), chips: ['Urgent', 'Cette semaine', 'Pas pressé'] },
    { k: 'details', lab: 'Précisions', opt: true, q: Q('Voulez-vous ajouter une précision ?') },
    { k: 'tel', lab: 'WhatsApp / téléphone', q: Q('Quel est votre numéro WhatsApp ?', 'Quel numéro peut-on vous joindre ?') }
  ] }
};
var MENU = ['Je cherche un emploi', 'Je cherche du personnel', 'J’ai besoin d’un service', 'Informations'];

var SYN = { nom: 'nom prenom', tel: 'numero telephone whatsapp contact tel', metier: 'travail poste metier service profil', commune: 'commune lieu quartier ville adresse', dispo: 'date disponibilite debut quand', experience: 'experience annee', nombre: 'nombre personne', conditions: 'salaire condition', details: 'precision detail', age: 'age ans' };
function slotDef(c, k) { var s = FLOWS[c.flow].slots; for (var i = 0; i < s.length; i++) if (s[i].k === k) return s[i]; }
function nextSlot(c) { var s = FLOWS[c.flow].slots; for (var i = 0; i < s.length; i++) if (c.slots[s[i].k] === undefined) return s[i]; return null; }
function inFlow(c, k) { return !!slotDef(c, k); }

/* Âge donné par la personne : « 26 », « 26 ans », « 26ans », « j’ai 26 ans », « vingt six ans », « soixante dix ans »,
 * « née en 2000 », « je suis né dans l’année 2000 », « 2000 », « née le 12/03/2000 », « né le 12 mars 98 »… → nombre (5 à 99), sinon undefined (on redemande).
 * L'année de naissance est comparée à l'année du jour ; avec le jour et le mois, l'âge est exact. */
var AGEW = { 'dix sept': 17, 'dix huit': 18, 'dix neuf': 19, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, dix: 10 };
var AGET = { vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60 };
var AGEU = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9 };
var AGE_MOIS = 'janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre|janv|fevr|avr|juil|sept|oct|nov|dec';
var AGE_MOISN = { janvier: 1, janv: 1, fevrier: 2, fevr: 2, mars: 3, avril: 4, avr: 4, mai: 5, juin: 6, juillet: 7, juil: 7, aout: 8, septembre: 9, sept: 9, octobre: 10, oct: 10, novembre: 11, nov: 11, decembre: 12, dec: 12 };
var AGE_XP = '(?: (?:d|de|du|en) (?:experience|expe|metier|service|travail|anciennete|pratique|vie|carriere|etudes?|mariage|couple))';
var AGE_NAIS = /\b(?:suis|sui|etais|jsuis) nee?s?\b|\bnee?s?\s+(?:en|le|dans|vers|au|l|la)\b|\bnaiss\w*|\bnaitre\b/;
var AGE_REMPLI = /\b(?:en|l|la|le|les|au|annee|an|dans|de|du|d|c|est|je|suis|moi|ma|mon|nee?s?|naissance|date|vers|et|environ|madame|monsieur|svp|s|il|vous|plait|merci|bonjour|bonsoir|voila|oui|ok)\b/g;
function ageSepare(n) { return String(n).replace(/(\d)([a-z])/g, '$1 $2').replace(/([a-z])(\d)/g, '$1 $2'); }
function ageOk(a) { return a >= 5 && a <= 99; }
function ageSeul(n, tok) { return n.replace(tok, ' ').replace(AGE_REMPLI, ' ').replace(/\s+/g, '') === ''; }
function ageAu(y, mo, d, now) {
  var a = now.getFullYear() - y;
  if (mo && (now.getMonth() + 1 < mo || (now.getMonth() + 1 === mo && now.getDate() < d))) a--;
  return a;
}
/* Naissance : date complète, année (4 chiffres ou en lettres) ou année sur 2 chiffres. strict = il faut un mot de naissance. */
function ageNaissance(n, now, strict) {
  var cy = now.getFullYear(), nais = AGE_NAIS.test(n), m, y, mo, d, a, yy, w;
  if (strict && !nais) return null;
  m = n.match(new RegExp('\\b(\\d{1,2})(?: er)? (\\d{1,2}|' + AGE_MOIS + ') (19\\d{2}|20\\d{2})\\b'));
  if (m && (nais || ageSeul(n, m[0]))) {
    d = +m[1]; mo = AGE_MOISN[m[2]] || +m[2]; y = +m[3];
    if (d >= 1 && d <= 31 && mo >= 1 && mo <= 12) { a = ageAu(y, mo, d, now); if (ageOk(a)) return { v: a, m: m[0] }; }
  }
  m = n.match(/\b(19[2-9]\d|20[0-2]\d)\b/);
  if (m && (nais || ageSeul(n, m[0]))) { a = cy - +m[1]; if (ageOk(a)) return { v: a, m: m[0] }; }
  m = n.match(/\bdeux mille(?: (un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix sept|dix huit|dix neuf|dix|onze|douze|treize|quatorze|quinze|seize))?\b/);
  if (m && (nais || ageSeul(n, m[0]))) {
    w = m[1] ? (AGEW[m[1]] || AGEU[m[1]]) : 0; a = cy - (2000 + w);
    if (ageOk(a)) return { v: a, m: m[0] };
  }
  if (nais) {
    m = n.match(new RegExp('\\b(\\d{1,2})(?: er)? (\\d{1,2}|' + AGE_MOIS + ') (\\d{2})\\b(?! (?:ans?|' + AGE_MOIS + ')\\b)'));
    if (m) {
      d = +m[1]; mo = AGE_MOISN[m[2]] || +m[2]; yy = +m[3]; y = yy <= cy % 100 ? 2000 + yy : 1900 + yy;
      if (d >= 1 && d <= 31 && mo >= 1 && mo <= 12) { a = ageAu(y, mo, d, now); if (ageOk(a)) return { v: a, m: m[0] }; }
    }
    m = n.match(new RegExp('\\bnee?s?\\s+(?:en |vers |dans l annee |l annee |en l an |en annee )?(\\d{2})\\b(?! (?:ans?|' + AGE_MOIS + ')\\b)'));
    if (m) { yy = +m[1]; y = yy <= cy % 100 ? 2000 + yy : 1900 + yy; a = cy - y; if (ageOk(a)) return { v: a, m: m[1] }; }
  }
  return null;
}
/* Âge dit clairement (message libre ou réponse) : « j’ai 26 ans », « j’ai 26ans », « née en 2000 »… → {v, m} ou null. */
function ageDit(n, now, large) {
  var m, a;
  n = ageSepare(n);
  m = n.match(new RegExp('\\bj ai (?:(?:environ|presque|pres de|plus de|bientot|deja|tout juste|a peu pres) )?(\\d{1,2}) ans?\\b(?!' + AGE_XP + ')'));
  if (m && ageOk(+m[1])) return { v: +m[1], m: m[0] };
  if (large) {
    m = n.match(/\bage(?: (?:est|de|c est|actuel|exact))* (\d{1,2})\b/);
    if (m && ageOk(+m[1])) return { v: +m[1], m: m[0] };
  }
  a = ageNaissance(n, now, !large);
  return a;
}
function ageOf(n, now) {
  var a, re, mm, v, after, before, m2, w, k;
  now = now || new Date();
  a = ageDit(n, now, true);
  if (a) return a.v;
  n = ageSepare(n);
  re = /\b(\d{1,2}) ans?\b/g;
  while ((mm = re.exec(n))) {
    v = +mm[1]; before = n.slice(0, mm.index); after = n.slice(re.lastIndex);
    if (ageOk(v) && !/\b(?:depuis|pendant|durant|apres|avant|il y a)(?: (?!ans?\b)\w+){0,2} $/.test(before) && !new RegExp('^' + AGE_XP).test(after)) return v;
  }
  if (new RegExp('\\b(?:janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre)\\b').test(n)) return undefined;
  re = /\b(\d{1,2})\b/g;
  while ((mm = re.exec(n))) {
    v = +mm[1]; after = n.slice(re.lastIndex);
    if (ageOk(v) && !/^ (?:mois|jours?|semaines?|enfants?|fcfa|francs?|f|km|h|heures?|personnes?|annees?|fois|euros?|ans?)\b/.test(after)) return v;
  }
  m2 = n.match(/\bquatre vingts?(?: (un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix sept|dix huit|dix neuf|dix|onze|douze|treize|quatorze|quinze|seize))?\b/);
  if (m2) return 80 + (m2[1] ? (AGEW[m2[1]] || AGEU[m2[1]]) : 0);
  m2 = n.match(/\bsoixante(?: et)? (dix sept|dix huit|dix neuf|dix|onze|douze|treize|quatorze|quinze|seize)\b/);
  if (m2) return 60 + AGEW[m2[1]];
  m2 = n.match(/\b(vingt|trente|quarante|cinquante|soixante)(?: et)?(?: (un|une|deux|trois|quatre|cinq|six|sept|huit|neuf))?\b/);
  if (m2) return AGET[m2[1]] + (m2[2] ? AGEU[m2[2]] : 0);
  for (w in AGEW) if (new RegExp('\\b' + w + '\\b').test(n)) return AGEW[w];
  return undefined;
}
function showVal(s, v) { if (v === true) return 'Oui'; if (s.k === 'age' && typeof v === 'number') return v + ' ans'; return v; }

function direct(k, text) {
  var n = N(text), t = String(text).trim(), m;
  if (k !== 'age' && R(/^(oui|ok|okay|merci|bonjour|bonsoir|salut|d accord|stop|annuler|corriger|recommencer)\b/, n)) return undefined;
  if ((k === 'nom' || k === 'metier' || k === 'commune' || k === 'dispo' || k === 'nombre') && R(/^(non|nan)\b/, n)) return undefined;
  if (R(/\b(je ne sais pas|sais pas|plus tard|passer|pas encore|aucune idee)\b/, n)) return k === 'age' ? undefined : '__skip';
  if (k === 'nom') {
    t = t.replace(/^(?:je suis|c['\u2019 ]?est|moi c['\u2019 ]?est|mon nom est|je m['\u2019 ]?appelle|appelez[- ]moi)\s+/i, '').replace(/[.!]+$/, '');
    if (R(/^(j|je|il|elle|on|nous|ils|mon|ma|mes|ca|ce|cette|il y)\b/, N(t)) || R(/\b(aime|aimes|adore|fait|chaud|froid|veux|vais|pense|travaille|habite|cherche|besoin|merci|pourquoi|comment|quoi|oui|non|fatigue|fatigue|content|contente|triste|malade|occupe|occupee|pret|prete|desole|desolee|ici|bien|mal)\b/, N(t))) return undefined;
    return (/\d/.test(t) || t.split(/\s+/).length > 5 || t.length < 2 || /[^A-Za-z\u00C0-\u00FF'\u2019. -]/.test(t)) ? undefined : cap(t);
  }
  if ((k === 'metier' || k === 'commune') && (R(/^(quel|quelle|quels|quelles|comment|pourquoi|combien|qui|ou|quand|explique\w*|donne\w*|raconte\w*|dis moi|fais moi|ecris|apprends|c est quoi|qu est ce)\b/, n) || R(/\b(heure|blague|devinette|meteo|cours)\b/, n) || n.split(' ').length > 8)) return undefined;
  if (k === 'tel') return phoneOf(t) || undefined;
  if (k === 'age') return ageOf(n);
  if (k === 'experience') {
    if ((m = n.match(/(\d{1,2})/))) return m[1] + ' an' + (+m[1] > 1 ? 's' : '');
    if (R(/(debutant|aucune|sans|jamais|pas d)/, n)) return 'Débutant(e)';
    return /mois/.test(n) && t.length <= 40 ? t : undefined;
  }
  if (k === 'nombre') { m = n.match(/\b(\d{1,3})\b/); if (m) return m[1]; for (var w in NUMW) if (new RegExp('\\b' + w + '\\b').test(n)) return NUMW[w]; return undefined; }
  if (k === 'commune') { t = t.replace(/^(?:j['\u2019]habite|je suis|je reste|je vis|a|\u00e0|au|en|vers)\s+/i, ''); }
  if ((k === 'conditions' || k === 'details') && R(/^(non|rien|aucun|pas de)\b/, n)) return k === 'details' ? 'Aucune' : 'À discuter';
  return (t.length >= 2 && t.length <= 160 && !/\?\s*$/.test(t)) ? t : undefined;
}

function chipsOf(s) { return (S.choices === false) ? [] : (s.chips || []); }
function fill(c, text) {
  var got = extract(text), cnt = 0, applied = 0, k, a = c.asked, v, d, ci;
  d = a ? slotDef(c, a) : null;
  if (d && d.chips && a !== 'age') { for (ci = 0; ci < d.chips.length; ci++) if (N(d.chips[ci]) === N(text)) { c.slots[a] = d.chips[ci]; return 1; } }
  if (a === 'age') { v = direct('age', text); if (v !== undefined && v !== '__skip') { c.slots.age = v; cnt++; delete got.experience; delete got.age; } }
  for (k in got) if (inFlow(c, k) && (c.slots[k] === undefined || k === a)) { c.slots[k] = got[k]; cnt++; applied++; }
  if (a === 'commune' && c.slots.commune && applied) { v = direct('commune', text); if (v && v !== '__skip' && v.split(/\s+/).length <= 4) c.slots.commune = cap(v); }
  if (a && c.slots[a] === undefined && !applied) {
    v = direct(a, text);
    if (v === '__skip') { d = slotDef(c, a); if (d && d.opt) { c.slots[a] = 'Non précisé'; cnt++; } }
    else if (v !== undefined) { c.slots[a] = v; cnt++; }
  }
  return cnt;
}

/* ================= Phrases humaines ================= */
function fn(c) { var n = c.known && c.known.nom; return n ? n.split(' ')[0] : ''; }
function ack(c) {
  var f = fn(c), a = ['Très bien.', 'C’est noté.', 'Parfait.', 'D’accord.', 'Merci.'];
  c.n = (c.n || 0) + 1;
  if (c.n % 3 === 0) return null;
  return f && c.n % 4 === 0 ? 'Merci ' + f + '.' : pick(a);
}
function ask(c, s) {
  var q = s.q.filter(function (x) { return x !== c.lastQ; }); q = q.length ? q : s.q;
  c.lastQ = pick(q); c.asked = s.k; return c.lastQ;
}
function greeting() { var h = new Date().getHours(); return h < 18 ? 'Bonjour' : 'Bonsoir'; }
function recap(c) {
  var f = FLOWS[c.flow];
  return f.slots.map(function (s) { return '• ' + s.lab + ' : ' + showVal(s, c.slots[s.k]); }).join('\n');
}
function out(m, chips) { return { m: m.filter(Boolean), chips: chips || [] }; }
function mainQ(c) { c.asked = null; return out(['Comment puis-je vous aider ?'], MENU); }

function startFlow(c, id, text) {
  c.flow = id; c.slots = {}; c.stage = 'ask'; c.fails = 0; c.asked = null; c.game = null; c.offer = null; c.se = null; c.sp = 0;
  if (c.known) { if (c.known.nom && inFlow(c, 'nom')) c.slots.nom = c.known.nom; if (c.known.tel && inFlow(c, 'tel')) c.slots.tel = c.known.tel; }
  fill(c, text);
  return advance(c, id === 'candidat' ? ['Avec plaisir.', 'Je vais prendre quelques informations.'] :
    id === 'employeur' ? ['Avec plaisir.', 'Je note votre besoin en quelques questions.'] : ['Avec plaisir.', 'Je note votre demande en quelques questions.']);
}
function advance(c, lead) {
  if (typeof c.slots.age === 'number' && c.slots.age < 18) { var m = ['Merci de votre franchise.', 'Nous travaillons uniquement avec des personnes majeures.', 'Revenez nous voir à vos 18 ans.']; reset(c); return out(m); }
  var s = nextSlot(c);
  if (!s) { c.stage = 'confirm'; c.asked = null; return out(lead.concat(['Voici votre dossier :', recap(c), 'Tout est correct ?']), ['Oui, c’est correct', 'Corriger']); }
  c.stage = 'ask';
  return out(lead.concat([ask(c, s)]), chipsOf(s));
}
function reset(c) { c.flow = null; c.slots = {}; c.stage = null; c.asked = null; c.fails = 0; c.chit = 0; }

function saveDossier(c) {
  var d = { ref: 'SC-' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + '-' + ('000' + (++S.seq)).slice(-3),
    type: FLOWS[c.flow].titre, flow: c.flow, contact: c.id, date: new Date().toISOString(), statut: 'Nouveau', champs: {} };
  FLOWS[c.flow].slots.forEach(function (s) { d.champs[s.lab] = showVal(s, c.slots[s.k]); });
  S.dossiers.unshift(d); c.known = c.known || {};
  if (c.slots.nom) c.known.nom = c.slots.nom; if (c.slots.tel) c.known.tel = c.slots.tel;
  save(); try { if (typeof API.onDossier === 'function') API.onDossier(d); } catch (e) {}
  return d;
}

/* ================= Conversation (petites phrases, sujets, culture, expertise) ================= */
var PREP = null;
function prep() {
  if (PREP) return PREP;
  var g = function (a) { return a.map(function (k) { return toks(k); }).filter(function (x) { return x.length; }); };
  var lex = function (a) { var o = []; a.forEach(function (w) { norm(w).split(' ').forEach(function (x) { if (x) o.push(stem(x)); }); }); return o; };
  var byId = {};
  var tp = DATA.topics.map(function (t) { byId[t.id] = t; return { t: t, kw: g(t.kw) }; });
  PREP = { tp: tp, byId: byId, ex: DATA.expert.map(function (e) { return { e: e, kw: g(e.kw) }; }),
    qa: DATA.qa.map(function (q) { return { q: q, k: toks(q.k) }; }), kr: (DATA.kwr || []).map(function (x) { return { x: x, k: toks(x.k) }; }).filter(function (y) { return y.k.length; }), pos: lex(DATA.sent.pos), neg: lex(DATA.sent.neg) };
  return PREP;
}
function sideFact(text) {
  var n = N(text), T = toks(text), q, rr;
  if (!T.length || T.length > 10 || !(/\?/.test(text) || R(QCUE, n))) return null;
  q = findQA(T); if (q) return q.a;
  if (SK) { rr = retr().find(T); if (rr) return rr.qa ? rr.qa.a : rr.ex.a.split('//')[0].trim(); }
  return null;
}
var RETR = null;
function retr() {
  if (RETR || !SK) return RETR;
  var docs = [];
  prep().qa.forEach(function (x) { if (x.k.length) docs.push({ t: x.k, ref: { qa: x.q } }); });
  prep().ex.forEach(function (x) { x.kw.forEach(function (k) { docs.push({ t: k, ref: { ex: x.e } }); }); });
  RETR = SK.makeRetriever(docs);
  return RETR;
}
function allHit(T, arr) { for (var i = 0; i < arr.length; i++) if (!hit(T, arr[i])) return false; return true; }
function findTopic(T) {
  var best = null, bs = 0;
  prep().tp.forEach(function (x) { var s = 0; x.kw.forEach(function (k) { if (allHit(T, k)) s += k.length; }); if (s > bs) { bs = s; best = x.t; } });
  return best;
}
function findExpert(T) {
  var best = null, bs = 0;
  prep().ex.forEach(function (x) { x.kw.forEach(function (k) { if (allHit(T, k) && k.length > bs) { bs = k.length; best = x.e; } }); });
  return best;
}
function findQA(T) {
  var best = null, bs = 0;
  prep().qa.forEach(function (x) { if (x.k.length && allHit(T, x.k) && x.k.length > bs) { bs = x.k.length; best = x.q; } });
  return best;
}
function topicById(id) { return prep().byId[id] || null; }
function wordsOf(n) { return n ? n.split(' ').length : 0; }
function lcf(s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; }

/* phrases : jamais deux fois la même de suite pour une personne */
function pickIdx(c, key, len) {
  var u = (c.u = c.u || {}), l = (u[key] = u[key] || []), i, t = 0, lim = Math.min(len - 1, 40);
  do { i = Math.floor(rng() * len); t++; } while (l.indexOf(i) >= 0 && t < 12);
  l.push(i); while (l.length > lim) l.shift();
  return i;
}
function pickU(c, key, arr) { return arr && arr.length ? arr[pickIdx(c, key, arr.length)] : ''; }
function emit(s, c, x) {
  s = String(s).replace(/\{agence\}/g, agency()).replace(/\{nom\}/g, (c && c.known && c.known.nom) || '').replace(/\{x\}/g, x || '');
  return s.split('//').map(function (t) { return t.trim(); }).filter(function (t) { return t; });
}
function E(c, key, arr, x) { return emit(pickU(c, key, arr), c, x); }

/* ---- générateur de phrases : observations, astuces et questions composées sujet par sujet ---- */
function ucf(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function okKid(c, id) { return !c.kid || DATA.kidOk.indexOf(id) >= 0; }
function okSw(c, id) { return okKid(c, id) && DATA.noSwitch.indexOf(id) < 0; }
function markTopic(c, id) {
  var r = (c.rt = c.rt || []), i = r.indexOf(id);
  if (i >= 0) r.splice(i, 1);
  r.push(id); while (r.length > 14) r.shift();
}
function pickTopic(c, from) {
  var r = (c.rt = c.rt || []), cand = [], X = prep();
  if (from) from.related.forEach(function (id) { if (r.indexOf(id) < 0 && okSw(c, id)) cand.push(id); });
  if (!cand.length) X.tp.forEach(function (x) { if (r.indexOf(x.t.id) < 0 && okSw(c, x.t.id)) cand.push(x.t.id); });
  if (!cand.length) { c.rt = []; X.tp.forEach(function (x) { if (okSw(c, x.t.id)) cand.push(x.t.id); }); }
  return topicById(cand[Math.floor(rng() * cand.length)]);
}
function genObs(c, t) {
  var g = t.gen, G = DATA.gen, subj, pred, tail, op, s;
  if (!g) return '';
  subj = pickU(c, 'gs:' + t.id, g.s); pred = pickU(c, 'gp:' + t.id, G.pred[g.k] || G.pred.neutral);
  tail = pickU(c, 'gt', G.tail); op = pickU(c, 'go', G.open);
  s = (op ? op + ' ' + subj : ucf(subj)) + ' ' + pred + tail + '.';
  return s.replace(/\bque (?=[aeiouyàâäéèêëîïôöùûü])/g, 'qu’');
}
function kwReact(c, text) {
  var T = toks(text), best = null, bl = 0;
  prep().kr.forEach(function (y) { if (y.k.length > bl && allHit(T, y.k)) { bl = y.k.length; best = y.x; } });
  return best ? pickU(c, 'kr:' + best.k, best.r) : '';
}
function bc(c) { return pickU(c, 'bo', DATA.gen.bo) + ' ' + pickU(c, 'bt', DATA.gen.bt); }
function backchannel(c, pool) { return rng() < 0.75 ? [bc(c)] : E(c, 'bk', pool); }
function genTip(c, t) { var g = t.gen; return g ? pickU(c, 'gi', DATA.gen.tipintro) + ' ' + pickU(c, 'gt:' + t.id, g.t) + '.' : ''; }
function genQ(c, t, bare) {
  var g = t.gen, op;
  if (!g) return '';
  op = bare ? '' : pickU(c, 'gqo', DATA.gen.qopen);
  return (op ? op + ' ' + pickU(c, 'gq:' + t.id, g.q) : ucf(pickU(c, 'gq:' + t.id, g.q))) + ' ?';
}
function pickRemark(c, t) {
  if (t.gen && (!t.remarks.length || rng() < 0.55)) return (t.gen.t.length && rng() < 0.2) ? genTip(c, t) : genObs(c, t);
  return pickU(c, 'm:' + t.id, t.remarks);
}
function pickQuestion(c, t, bare) {
  if (t.gen && (bare || !t.questions.length || rng() < 0.55)) return genQ(c, t, bare);
  return pickU(c, 'q:' + t.id, t.questions);
}

var QCUE = /^(combien|quel|quelle|quels|quelles|qui|ou|quand|comment|c est quoi|que|qu est ce|pourquoi|est ce)\b/;
var DISTRESS = /(je veux mourir|envie de mourir|veux en finir|me tuer|me suicider|suicide|mettre fin a mes jours|plus envie de vivre|disparaitre pour toujours|me faire du mal|me blesser|on me frappe|je suis battu|violence conjugale|\b(viol|violee|viole)\b)/;
var ABOUT = [
  ['about_like', /(tu aimes|tu adores|tu apprecies|vous aimez|aimes tu|aimez vous|adores tu|preferes tu|tu preferes|vous preferez)/, false],
  ['about_human', /(es tu (un |une )?(robot|humain|vrai|vraie|reel|personne|homme|femme)|tu es (un |une )?(robot|humain|vrai|vraie|personne|homme|femme)|etes vous (un |une )?(robot|humain|reel|personne|homme|femme)|vous etes (un |une )?(robot|humain|personne|homme|femme)|vraie personne|intelligence artificielle|chatbot|\bbot\b)/, true],
  ['about_maker', /(qui t a (cree|fait|programme|concu)|qui vous a (cree|fait|programme|concu)|qui est ton createur|qui est votre createur)/, true],
  ['about_name', /(qui es tu|qui est tu|qui etes vous|tu es qui|vous etes qui|comment (tu t appelles|vous vous appelez|t appelles tu|vous appelez vous)|ton prenom|votre prenom|ton nom|votre nom|c est quoi ton nom)/, true],
  ['about_age', /(quel age (as tu|avez vous)|ton age|votre age|tu as quel age|vous avez quel age)/, false],
  ['about_where', /(ou (habites tu|habitez vous|vis tu|vivez vous)|tu habites ou|tu viens d ou|vous venez d ou|d ou viens tu|d ou venez vous)/, false],
  ['about_sleep', /(tu dors|tu ne dors|tu as sommeil|vous dormez)/, false],
  ['about_food', /(tu manges|tu as faim|vous mangez|tu bois)/, false],
  ['about_family', /(tu as (une |des )?(famille|enfants|frere|soeur|femme|mari|copine|copain)|tu es marie|tu es en couple|vous etes marie)/, false],
  ['about_feel', /(as tu des (sentiments|emotions)|tu ressens|tu es (heureux|triste|fatigue|content)|vous etes (heureux|triste|fatigue|content))/, false],
  ['about_work', /(tu travailles|vous travaillez|ton travail|votre travail|ton metier|votre metier)/, true],
  ['about_can', /(que sais tu faire|que peux tu faire|que pouvez vous faire|tu sers a quoi|a quoi tu sers|a quoi servez vous|tu peux m aider|vous pouvez m aider|que sais faire)/, true],
  ['about_hobby', /(ton passe temps|tu aimes quoi|tu fais quoi dans la vie|que fais tu de beau|tu fais quoi de beau|tu fais quoi)/, false]
];
var TOPIC_CHIPS = { humour: ['Une blague', 'Une devinette'], jeux: ['Une devinette', 'Une blague'], sciences: ['Une anecdote'],
  maison_entretien: ['J’ai besoin d’un service', 'Je cherche du personnel'], entrepreneuriat: ['Je cherche du personnel'] };
var FOLLOW = { candidat: 'Je cherche un emploi', employeur: 'Je cherche du personnel', service: 'J’ai besoin d’un service' };

function nextQ(c) {
  var t = c.topic ? topicById(c.topic) : null;
  return t ? pickQuestion(c, t) : pickU(c, 'cu', DATA.pools.curious);
}

/* mémoire de la personne : prénom, goûts, enfants, commune */
function fact(k, t, x) {
  k.facts = (k.facts || []).filter(function (f) { return f.t !== t; });
  k.facts.push({ t: t, x: x }); if (k.facts.length > 6) k.facts.shift();
}
function learn(c, text) {
  var k = (c.known = c.known || {}), n = N(text), m, x, ex = extract(text);
  if (ex.nom) k.nom = ex.nom;
  if ((m = n.match(/\bj ai (\d{1,2}) ans\b/))) c.kid = +m[1] < 14;
  else if ((m = ageDit(n, new Date(), false))) c.kid = m.v < 14;
  else if (R(/\bje suis (en )?(cp|ce1|ce2|cm1|cm2|primaire)\b|\bje suis un enfant\b/, n)) c.kid = true;
  if ((m = n.match(/\bj aime (?:bien |beaucoup |vraiment )?(?:le |la |les |l |un |une |des )?([a-z ]{3,30})/))) {
    x = m[1].split(/ (?:et|mais|parce|car|quand|surtout)\b/)[0].trim().split(' ').slice(0, 3).join(' ');
    x = x.replace(/^(parler|discuter|causer|penser)( de| a| du| des)? /, '');
    if (x.length >= 3 && !/^(pas|vous|tu|te|ca|cela|bien|beaucoup|trop|ce|cette)\b/.test(x)) fact(k, 'aime', x);
  }
  if ((m = n.match(/\bj ai (un|une|deux|trois|quatre|cinq|\d) (?:enfants?|fils|filles?)\b/))) fact(k, 'enfants', m[1]);
  if (ex.commune && R(/\b(j habite|je vis|je reste|je suis a|je suis de)\b/, n)) fact(k, 'commune', ex.commune);
}
function isDayHour(h) { return h >= 5 && h < 18; }
function ukey(t) { return 'u:' + N(t).slice(0, 80); }
/* ---- « À apprendre » : questions sans réponse, informations qui manquent aux instructions, SMS choisis à la main ---- */
/* section 65.5 : jamais de numéro de téléphone ni de donnée personnelle dans « À apprendre » */
function scrub(t) { return String(t || '').replace(/\+?\d[\d .\-]{6,}\d/g, '[numéro]'); }
function logUnknown(text, extra) {
  text = scrub(text);
  var key = (extra && extra.id) || ukey(text), u = Object.prototype.hasOwnProperty.call(S.unknown, key) ? S.unknown[key] : null, x;
  if (u) { u.n++; u.t = Date.now(); if (extra && extra.k === 'info') u.q = String(text).slice(0, 160); }
  else u = S.unknown[key] = { q: String(text).slice(0, 160), n: 1, t: Date.now() };
  if (extra) for (x in extra) if (x !== 'id') u[x] = extra[x];
  return u;
}
/* une information (Horaires, Tarifs…) demandée par quelqu’un mais absente des instructions */
function logMissing(text, key, lab) {
  if (S.skipInfo) delete S.skipInfo[key];
  logUnknown(text, { id: 'i:' + key, k: 'info', key: key, lab: lab || key });
}
var INFO_ALIASES = { 'Horaires': ['horaires', 'horaire', 'ouverture'], 'Contact': ['contact', 'telephone', 'whatsapp', 'numero', 'email'], 'Adresse': ['adresse', 'localisation', 'lieu', 'bureau'], 'Tarifs': ['tarifs', 'tarif', 'prix', 'paiement', 'frais'], 'Services': ['services', 'activite', 'secteurs'], 'Présentation': ['presentation', 'activite'], 'Inscription': ['inscription'], 'Offres': ['offres', 'emplois'] };
var CORE_INFO = [['Horaires', 'Jours et heures de réception'], ['Adresse', 'Où se trouve l’agence'], ['Contact', 'Numéros pour vous joindre'], ['Tarifs', 'Prix et frais (sans réponse, l’assistant renvoie vers le responsable)'], ['Services', 'Ce que fait l’agence']];
function infoPresent(key) { var P = KB().P, a = INFO_ALIASES[key] || [norm(key)]; return a.some(function (x) { return !!P[x]; }); }
/* écrit « Titre: valeur » dans les instructions (remplace la ligne si elle existe) */
function setInfo(key, v) {
  v = String(v || '').replace(/[\r\n]+/g, ' ').trim(); key = String(key || '').trim(); if (!key || !v) return false;
  var nk = norm(key), done = false;
  var lines = S.instr.split(/\r?\n/).map(function (l) {
    var m = l.match(/^([^:#][^:]{1,29}):\s*(.+)$/);
    if (!done && m && norm(m[1]) === nk && !/^(q|question|consigne)$/i.test(m[1].trim())) { done = true; return key + ': ' + v; }
    return l;
  });
  if (!done) lines.push(key + ': ' + v);
  S.instr = lines.join('\n').replace(/\s*$/, '') + '\n';
  delete S.unknown['i:' + key]; if (S.skipInfo) delete S.skipInfo[key]; save(); return true;
}
function teach(q, a) {
  q = String(q || '').replace(/=>|->/g, ' ').trim(); a = String(a || '').trim(); if (!q || !a) return false;
  var nq = norm(q);
  var rest = S.instr.split(/\r?\n/).filter(function (l) { var m = l.trim().match(/^(?:q|question)\s*:\s*(.+?)\s*(?:=>|->|\|\||\?\?)\s*(.+)$/i); return !(m && norm(m[1]) === nq); });
  S.instr = rest.join('\n').replace(/\s*$/, '') + '\nQ: ' + q + ' => ' + a + '\n';
  delete S.unknown[ukey(q)]; save(); return true;
}
/* ajoute un ou plusieurs SMS (choisis à la main) dans « À apprendre » */
function learnAdd(texts, from) {
  var n = 0;
  (texts || []).forEach(function (t) { t = String(t || '').replace(/\s+/g, ' ').trim(); if (t.length < 2) return; logUnknown(t, { k: 'sms', m: 1 }); n++; });
  if (n) save(); return n;
}

/* petites conversations */
function small(c, text) {
  var n = N(text), words = wordsOf(n), f = fn(c), P = DATA.pools, h = new Date().getHours(), m, r, i, d;
  if (!n) {
    if (/(😂|🤣|😆)/.test(text)) return out(E(c, 'lg', P.laugh).concat(c.topic ? [nextQ(c)] : []));
    if (!c.flow && (/[\u2600-\u27BF]/.test(text) || /[\uD83C-\uDBFF][\uDC00-\uDFFF]/.test(text))) return (c.topic || !P.fb_unknown) ? shortReply(c, 'ok', null) : out(E(c, 'fu', P.fb_unknown), MENU);
    return null;
  }
  if (SK) { var sk = SK.answer(text); if (sk) return out([sk].concat(E(c, 'qf', P.qa_follow))); }
  if (words <= 6 && R(/\b(bonjour|bonsoir|salut|coucou|hello|hey|salam|akwaba|akwaaba)\b/, n)) {
    var g = c.ret ? E(c, 'gb', P.greet_back) : E(c, 'g', (h >= 5 && h < 18) ? P.greet_day : P.greet_eve);
    if (R(/(ca va|comment (vas tu|allez vous|tu vas|vous allez)|la forme)/, n)) return out(g.slice(0, 1).concat(E(c, 'hru', P.hru_reply), E(c, 'ab', P.ask_back)));
    if (f && !c.ret && g.length) g[0] = g[0].replace(/^(Bonjour|Bonsoir|Akwaba|Salutations)/, '$1 ' + f);
    if (c.kid) return out(g.concat(E(c, 'kh', P.kid_help)), ['Une blague', 'Une devinette', 'Une anecdote']);
    return out(g.concat(E(c, 'hq', P.help_q)), MENU);
  }
  if (words <= 8 && R(/\b(je me sens (seul|seule|isole|isolee|abandonne|abandonnee)|je suis (tout |toute )?(seul|seule)|personne ne m aime|je n ai personne)\b/, n)) return out(['Je suis désolé que vous vous sentiez seul(e). Vous n’êtes pas seul(e) à vivre cela, et en parler est déjà un premier pas.', 'Voulez-vous m’en dire un peu plus ? Je suis là pour vous écouter.']);
  if (words <= 6 && R(/\b(merci|remercie|remercions)\b/, n)) {
    r = out(E(c, 'th', P.thanks_reply).concat(E(c, 'mq', P.more_q)), ['Non merci', 'Autre demande']); r.more = true; return r;
  }
  if (words <= 6 && R(/\b(au revoir|a bientot|bonne nuit|bonne soiree|bonne journee|a plus|bye|ciao|a demain|a la prochaine)\b/, n)) return out(E(c, 'by', P.bye));
  if (words <= 7 && (R(/(comment (vas tu|allez vous|va tu|tu vas|vous allez|ca va)|tu vas bien|vous allez bien|la forme)/, n) || (/\?/.test(text) && R(/^ca va\b/, n)))) return out(E(c, 'hru', P.hru_reply).concat(E(c, 'ab', P.ask_back)));
  if (words <= 4 && R(/^(ca va pas|pas bien|je vais mal|pas top|bof|ca ne va pas)/, n)) return out(E(c, 'bd', P.bad_reply).concat(['Voulez-vous m’en parler ?']));
  if (words <= 5 && R(/^(ca va|je vais bien|tres bien|bien merci|nickel|ca va bien|super|pas mal)/, n)) return out(E(c, 'fn', P.fine_reply).concat(E(c, 'hq', P.help_q)), MENU);
  if (words <= 5 && R(/\b(desole|pardon|excusez moi|excuse moi|mes excuses)\b/, n)) return out(E(c, 'ap', P.apology));
  if (R(/\b(tu es|vous etes|t es)\b.{0,12}\b(idiot|imbecile|stupide|debile|nul|con)\b|\b(connard|merde|ferme la)\b/, n)) return out(E(c, 'in', P.insult));
  if (words <= 6 && R(/\b(bravo|genial|excellent|felicitation|bon travail|bien joue|tu es gentil|vous etes gentil|tu es genial|vous etes genial)\b/, n)) return out(E(c, 'cp', P.compl));
  if ((words <= 4 && R(/(mdr|lol|ptdr|haha|hihi|hehe|\bxd\b)/, n)) || /(😂|🤣|😆)/.test(text)) return out(E(c, 'lg', P.laugh).concat([nextQ(c)]));
  for (i = 0; i < ABOUT.length; i++) {
    if (R(ABOUT[i][1], n)) {
      d = ABOUT[i][0];
      return out(E(c, d, P[d]).concat(ABOUT[i][2] ? E(c, 'hq', P.help_q) : E(c, 'abk', P.about_back)), ABOUT[i][2] ? MENU : []);
    }
  }
  if (R(/(quelle heure|heure est il)/, n)) { d = new Date(); return out(['Il est ' + d.getHours() + ' h ' + ('0' + d.getMinutes()).slice(-2) + '.'].concat(E(c, 'qf', P.qa_follow))); }
  if (R(/(quel jour|quelle date|date d aujourd)/, n)) return out(['Nous sommes le ' + new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + '.'].concat(E(c, 'qf', P.qa_follow)));
  if (words <= 9 && (m = String(text).replace(/,/g, '.').match(/(\d+(?:\.\d+)?)\s*([+\-*x\u00d7\/\u00f7])\s*(\d+(?:\.\d+)?)/))) {
    var a = +m[1], b = +m[3], op = m[2], v = null;
    if (op === '+') v = a + b; else if (op === '-') v = a - b; else if (op === '/' || op === '\u00f7') v = (b && R(/(combien|divis)/, n)) ? a / b : null; else v = a * b;
    if (v !== null && isFinite(v) && Math.abs(v) < 1e15) return out(['Le résultat est ' + (Math.round(v * 1000) / 1000).toString().replace('.', ',') + '.'].concat(E(c, 'qf', P.qa_follow)));
  }
  return null;
}

/* jeux : devinettes */
function riddle(c) {
  var r = DATA.riddles[pickIdx(c, 'rid', DATA.riddles.length)];
  c.game = { a: r.a, r: r.r, t: 0 };
  return out(E(c, 'ra', DATA.pools.riddle_ask).concat([r.q]));
}
function gameStep(c, text, n) {
  var g = c.game, P = DATA.pools, W = n.split(' ').map(stem), ok = false, i;
  for (i = 0; i < g.a.length; i++) if (hit(W, g.a[i])) ok = true;
  if (ok) { c.game = null; return out(E(c, 'rw', P.riddle_win).concat(['Une autre devinette ?']), ['Une autre devinette', 'Non merci']); }
  if (g.t >= 1 || R(/(je ne sais pas|donne ma langue|la reponse|abandon|je passe|dis moi)/, n)) {
    c.game = null; return out(['La réponse était : ' + g.r, 'Une autre devinette ?'], ['Une autre devinette', 'Non merci']);
  }
  g.t++; return out(E(c, 'rl', P.riddle_lose));
}

/* expertise métier */
function expertReply(c, e) {
  var P = DATA.pools, ms = emit(e.a, c), chips = [];
  if (ms.length === 3) ms = [ms[0], ms[1] + ' ' + ms[2]];
  if (e.follow && FOLLOW[e.follow]) { ms = ms.concat(E(c, 'do', P.dossier_offer)); chips = [FOLLOW[e.follow], 'Non merci']; c.offer = e.follow; }
  else ms = ms.concat(E(c, 'am', P.ask_more));
  c.topic = null;
  return out(ms, chips);
}

/* sujets de conversation */
function senti(text) {
  var n = N(text).replace(/\bpas mal\b/g, 'bien').replace(/\bpas (bien|content|heureux|heureuse|super|top|genial)\b/g, 'mal'), p = 0, g = 0, X = prep();
  var W = n.split(' ').map(stem);
  X.pos.forEach(function (w) { if (hit(W, w)) p++; });
  X.neg.forEach(function (w) { if (hit(W, w)) g++; });
  return p > g ? 1 : g > p ? -1 : 0;
}
function joinSw(op, q) { return /[,:]$/.test(op) ? [op + ' ' + lcf(q)] : [op, q]; }
function finishChat(c, parts, chips, tid) {
  var k = (c.known = c.known || {}), P = DATA.pools, calm = (tid === 'tristesse' || tid === 'sante' || tid === 'ceremonies' || tid === 'emotions' || tid === 'bien_etre' || tid === 'conflits'), res = parts.slice(), f, x;
  c.sb = (c.sb || 0) + 1; c.sr = (c.sr || 0) + 1;
  var fc = (k.facts || []).filter(function (z) { return (z.n || 0) < 2; });
  if (!calm && c.sr >= 9 && fc.length && rng() < 0.6) {
    f = fc[Math.floor(rng() * fc.length)]; f.n = (f.n || 0) + 1; x = f.t === 'aime' ? 'recall_aime' : f.t === 'enfants' ? 'recall_enfants' : 'recall_commune';
    res = res.concat(E(c, x, P[x], f.x)); c.sr = 0;
  } else if (!calm && !c.kid && c.sb >= 14) { res = res.concat(E(c, 'br', P.bridge)); chips = MENU; c.sb = 0; }
  else if (!calm && (c.tt || 0) >= 2 && rng() < 0.1) { res = res.concat(E(c, 'pz', P.pause_offer)); chips = ['Une blague', 'Une devinette', 'Une anecdote']; }
  if (k.nom && res.length >= 2 && rng() < 0.12) res[0] = E(c, 'wn', P.with_name)[0] + ' ' + lcf(res[0]);
  while (res.length > 3) res.shift();
  return out(res, chips);
}
function composeTopic(c, t, text) {
  var s = senti(text), parts = [], rp, P = DATA.pools, rel, same;
  if (!okKid(c, t.id)) {
    rel = pickTopic(c, null); c.topic = rel.id; c.tt = 0; markTopic(c, rel.id);
    return finishChat(c, joinSw(pickU(c, 'sw', P.switch), pickQuestion(c, rel, true)), TOPIC_CHIPS[rel.id] || [], rel.id);
  }
  same = (c.topic === t.id);
  c.tt = same ? (c.tt || 0) + 1 : 0; c.topic = t.id; markTopic(c, t.id);
  S.st.top[t.id] = (S.st.top[t.id] || 0) + 1;
  if (same && c.tt >= 4) {
    rel = pickTopic(c, t);
    if (rel) { c.topic = rel.id; c.tt = 0; markTopic(c, rel.id); return finishChat(c, joinSw(pickU(c, 'sw', P.switch), pickQuestion(c, rel, true)), TOPIC_CHIPS[rel.id] || [], rel.id); }
  }
  rp = t.id === 'tristesse' ? 'emp_neg' : t.id === 'joie' ? 'emp_pos' : s > 0 ? 'emp_pos' : s < 0 ? 'emp_neg' : (rng() < 0.5 ? 'nod' : 'emp_neu');
  var kr = kwReact(c, text);
  if (kr) parts.push(kr);
  else if (!(c.shortStyle && rng() < 0.5)) parts.push((rp === 'nod' || rp === 'emp_neu') && rng() < 0.75 ? bc(c) : pickU(c, 'r:' + rp, P[rp]));
  if (rp === 'emp_neg' && rng() < 0.3) parts.push(pickU(c, 'en', P.encour));
  if (!kr && (!same || rng() < 0.6)) parts.push(pickRemark(c, t)); else if (kr && rng() < 0.3) parts.push(pickRemark(c, t));
  parts.push(pickQuestion(c, t));
  return finishChat(c, parts, TOPIC_CHIPS[t.id] || [], t.id);
}
function shortKind(n) {
  if (R(/^(ok|okay|d accord|daccord|entendu|compris|bien recu|ca marche)\b/, n)) return 'ok';
  if (R(/^(oui|ouais|yes|bien sur|exact|carrement|tout a fait|absolument|volontiers|evidemment|certainement)\b/, n)) return 'yes';
  if (R(/^(non|nan|no|pas du tout|jamais|pas vraiment|pas encore)\b/, n)) return 'no';
  if (R(/(peut etre|je ne sais pas|sais pas|pas sur|bof|un peu|moyen|ca depend|on verra)/, n)) return 'maybe';
  return null;
}
function shortReply(c, kind, off) {
  var P = DATA.pools, pk = { yes: 'yes_s', no: 'no_s', maybe: 'maybe_s', ok: 'ok_s' }[kind], t = c.topic ? topicById(c.topic) : null, parts = backchannel(c, P[pk]), nt;
  if (kind === 'yes' && off && FLOWS[off]) return startFlow(c, off, '');
  /* « oui », « non », « ok » sans question ni sujet en cours : pas de question au hasard, on invite à préciser la demande */
  if (!t && P.fb_short) { c.tt = 0; return out(E(c, 'fs', P.fb_short), MENU); }
  c.tt = (c.tt || 0) + 1;
  if (!t || c.tt >= 3) {
    nt = pickTopic(c, t); c.topic = nt.id; c.tt = 0; markTopic(c, nt.id);
    return finishChat(c, parts.concat(joinSw(pickU(c, 'sw', P.switch), pickQuestion(c, nt, true))), TOPIC_CHIPS[nt.id] || [], nt.id);
  }
  if (rng() < 0.45) parts.push(pickRemark(c, t));
  parts.push(pickQuestion(c, t));
  return finishChat(c, parts, TOPIC_CHIPS[t.id] || [], t.id);
}
function chat(c, text) {
  var n = N(text), T = toks(text), P = DATA.pools, off = c.offer, t, e, q, kind;
  c.offer = null;
  if (!n) return null;
  if (c.game) {
    var gW = n.split(' ').map(stem), gOk = c.game.a.some(function (a) { return hit(gW, a); });
    if (!gOk && wordsOf(n) >= 4 && !R(/(reponse|donne|sais pas|passe|abandon)/, n)) c.game = null; else return gameStep(c, text, n);
  }
  if (R(/\b(blagues?|rigoler|faire rire|histoire drole)\b/, n)) return out([pickU(c, 'j', DATA.jokes)].concat(E(c, 'ff', P.fun_follow)), ['Une autre blague', 'Une devinette']);
  if (R(/\b(devinettes?|enigmes?|charade)\b/, n)) return riddle(c);
  if (R(/\b(proverbes?|citations?|dictons?)\b/, n)) return out([E(c, 'pi', P.prov_intro)[0] + ' ' + pickU(c, 'p', DATA.proverbs)].concat(E(c, 'ff', P.fun_follow)), ['Un autre proverbe', 'Une blague']);
  if (R(/\b(anecdotes?|saviez vous|insolite|fait amusant|fait surprenant|apprends moi quelque chose)\b/, n)) return out(['Le saviez-vous ? ' + pickU(c, 'f', DATA.facts)].concat(E(c, 'ff', P.fun_follow)), ['Une autre anecdote', 'Une devinette']);
  if ((/\?/.test(text) || R(QCUE, n)) && T.length <= 8) { q = findQA(T); if (q) return out([q.a].concat(E(c, 'qf', P.qa_follow))); }
  e = findExpert(T); if (e) return expertReply(c, e);
  if (SK && (/\?/.test(text) || R(QCUE, n)) && T.length <= 10) { var rr = retr().find(T); if (rr) return rr.qa ? out([rr.qa.a].concat(E(c, 'qf', P.qa_follow))) : expertReply(c, rr.ex); }
  t = findTopic(T); if (t) return composeTopic(c, t, text);
  if (wordsOf(n) <= 3) { kind = shortKind(n); if (kind) return shortReply(c, kind, off); }
  return null;
}
function fallback(c, text) {
  var n = N(text), P = DATA.pools, isQ = /\?/.test(text) || R(QCUE, n), t0, nt, parts;
  c.fq = (c.fq || 0) + 1;
  if (isQ) return out(E(c, 'fq', P.fb_q).concat(E(c, 'un', P.unknown_note)), c.fq % 3 === 0 ? MENU : []);
  t0 = c.topic ? topicById(c.topic) : null; nt = kwReact(c, text);
  /* aucun sujet reconnu et aucune discussion en cours (« ok », émoji, charabia, phrase inconnue) : pas de question au hasard, on invite à préciser la demande */
  if (!t0 && !nt && P.fb_unknown) { c.topic = null; c.tt = 0; return out(E(c, 'fu', P.fb_unknown), MENU); }
  parts = nt ? [nt] : backchannel(c, P.fb_stmt);
  if (wordsOf(n) >= 4 && c.fq % 3 !== 0) { c.topic = null; c.tt = 0; parts.push(pickU(c, 'cu', P.curious)); return finishChat(c, parts, [], null); }
  if (t0 && (c.tt || 0) < 3) {
    c.tt = (c.tt || 0) + 1;
    if (rng() < 0.5) parts.push(pickRemark(c, t0));
    parts.push(pickQuestion(c, t0));
    return finishChat(c, parts, TOPIC_CHIPS[t0.id] || [], t0.id);
  }
  nt = pickTopic(c, t0); c.topic = nt.id; c.tt = 0; markTopic(c, nt.id);
  return finishChat(c, parts.concat(joinSw(pickU(c, 'sw', P.switch), pickQuestion(c, nt, true))), TOPIC_CHIPS[nt.id] || [], nt.id);
}
function avgLen(c) {
  var u = c.hist.filter(function (h) { return h.r === 'u'; }).slice(-6), tot = 0;
  u.forEach(function (h) { tot += h.t.split(/\s+/).length; });
  c.short = u.length >= 3 && tot / u.length <= 3;
}

/* ================= Cerveau IA optionnel (sans clé API) ================= */
var brain = null, pend = {};
function systemPrompt() {
  var k = KB(), info = Object.keys(k.P).map(function (x) { return k.P[x].label + ' : ' + k.P[x].v; }).join('\n');
  return 'Tu es l’assistant virtuel de ' + agency() + ', une agence de recrutement, de placement et de prestation de services. ' +
    'Tu parles français, tu vouvoies, tu es très poli, sage et courtois. Tu réponds en une ou deux phrases courtes, puis tu poses UNE question simple. ' +
    'Tu ne donnes jamais de prix, de délai ou d’adresse qui ne figurent pas ci-dessous. Tu dis que tu es un assistant virtuel si on te le demande. ' +
    'Si la question est hors de ton domaine, réponds brièvement et prudemment, sans inventer, puis ramène la conversation vers l’emploi ou les services.\n' +
    'Informations de l’agence :\n' + info + (k.C.length ? '\nConsignes :\n- ' + k.C.join('\n- ') : '');
}
function androidBrain(ctx) {
  return new Promise(function (res, rej) {
    var id = 'b' + Date.now(); pend[id] = res;
    try { W.AndroidLLM.generate(id, JSON.stringify({ system: ctx.system, history: ctx.history, user: ctx.text })); } catch (e) { delete pend[id]; return rej(e); }
    setTimeout(function () { if (pend[id]) { delete pend[id]; rej(new Error('timeout')); } }, 90000);
  });
}
W.__shamanLLMDone = function (id, text) { if (pend[id]) { pend[id](text); delete pend[id]; } };
function getBrain() { return brain || (W.AndroidLLM && typeof W.AndroidLLM.generate === 'function' ? androidBrain : null); }
/* Moteurs de conseil, de cours et de messages. Android : ShamanMoteur.kt / ShamanMoteurXL.kt via le pont ShamanNative.
 * Application web (PWA) : même algorithme et mêmes données dans shaman-moteur.js (ShamanMoteurJS). Sans l'un ni l'autre, ignoré. */
function moteurNative(text, explicite) {
  try {
    var NB = W.ShamanNative, o = null, j;
    if (NB && NB.moteurRepondre) { j = NB.moteurRepondre(String(text), !!explicite); if (j) o = JSON.parse(j); }
    else if (W.ShamanMoteurJS) { o = W.ShamanMoteurJS.repondre(String(text), !!explicite); }
    if (!o || !o.m || !o.m.length) return null;
    var x = out(o.m, o.chips || []);
    if (o.lecon) x.lecon = true;
    return x;
  } catch (e) { return null; }
}
/* Moteur XL seul (messages à envoyer) : même ordre de réponse que ShamanMoteurXL.kt, utilisé par la couche « personne + situation ». */
function moteurXL(text, explicite) {
  try {
    var NB = W.ShamanNative, o = null, j;
    if (NB && NB.moteurXlRepondre) { j = NB.moteurXlRepondre(String(text), !!explicite); if (j) o = JSON.parse(j); }
    else if (W.ShamanMoteurJS && W.ShamanMoteurJS.repondreXL) { o = W.ShamanMoteurJS.repondreXL(String(text), !!explicite); }
    if (!o || !o.m || !o.m.length) return null;
    return out(o.m, o.chips || []);
  } catch (e) { return null; }
}
/* Appels différés vers Android (cours détaillés rédigés par le modèle de langage) : la réponse revient par __shamanMoteurDone. */
var pendL = {};
W.__shamanMoteurDone = function (id, j) { if (pendL[id]) pendL[id](j); };
function nativeAsync(start, cb, ms) {
  var id = 'n' + Date.now() + '_' + Math.floor(Math.random() * 1000), done = false, tm = null;
  var fin = function (j) { if (done) return; done = true; delete pendL[id]; if (tm) clearTimeout(tm); cb(j); };
  pendL[id] = fin; tm = setTimeout(function () { fin(''); }, ms || 130000);
  try { start(id); } catch (e) { fin(''); }
}
function leconAsync(text, offline, done) {
  nativeAsync(function (id) { W.ShamanNative.moteurCoursAsync(id, text); }, function (j) {
    var o = null; try { o = JSON.parse(j); } catch (e) {}
    if (o && o.m && o.m.length) { var x = out(o.m, o.chips && o.chips.length ? o.chips : offline.chips); x.big = true; return done(x); }
    var m = offline.m.slice();
    if (o && o.err) m[0] = ('Le cours détaillé n’est pas disponible pour le moment (' + o.err + '). Voici le plan du cours.\n\n' + m[0]).slice(0, 600);
    done(out(m, offline.chips));
  }, 130000);
}
function shorten(t) {
  t = String(t || '').replace(/\*+/g, '').replace(/\s+/g, ' ').trim();
  var s = t.match(/[^.!?]+[.!?]+/g) || [t]; return s.slice(0, 3).map(function (x) { return x.trim(); }).join(' ').slice(0, 320);
}

/* ================= Cœur : une réponse ================= */
function conv(id) {
  var key = 'c:' + String(id == null ? 'app' : id).slice(0, 80), c = Object.prototype.hasOwnProperty.call(S.convs, key) ? S.convs[key] : null;
  if (!c) c = S.convs[key] = { id: key, flow: null, slots: {}, hist: [], known: {} };
  return c;
}
/* Événements de vie : deuil, naissance, réussite, appel manqué, « répète »… Réponses écrites à la main (DATA.life = clé « life » de shaman-knowledge.json). */
function lifeEvent(c, text, inFlow) {
  var n = N(text), w = wordsOf(n), L, i, ms, j, last;
  if (!n || !DATA.life) return null;
  for (i = 0; i < DATA.life.length; i++) {
    L = DATA.life[i];
    if (inFlow && L.nf) continue;
    if (w > (L.w || 30)) continue;
    try { if (!L.rx) { L.rx = new RegExp(L.re); L.nx = L.x ? new RegExp(L.x) : false; } } catch (e) { L.rx = /(?!)/; L.nx = false; }
    if (!L.rx.test(n)) continue;
    if (L.nx && L.nx.test(n)) continue;
    ms = E(c, 'lf:' + L.id, L.r);
    if (L.act === 'repeat') {
      last = '';
      for (j = c.hist.length - 1; j >= 0; j--) if (c.hist[j].r === 'b') { last = c.hist[j].t; break; }
      if (last && last.length < 300) return out(ms.concat([last]), c.opts || []);
      return out(['Je vous écoute.', 'Dites-moi simplement ce que vous souhaitez savoir.'], MENU);
    }
    c.topic = null;
    if (L.follow) c.offer = L.follow;
    return out(ms, L.chips || []);
  }
  return null;
}

/* ================= Personne + situation (v1.30) =================
 * Comprend QUI est concerné (ma maman, mon fils, mon voisin…) et CE QUI lui arrive (maladie, décès, naissance, réussite,
 * perte d'emploi, dette…) avant toute conversation libre : la réponse parle de la bonne personne et du bon sujet.
 * Données : shaman-knowledge.json, clé « situ » (mêmes données et même algorithme que ShamanBot.kt).
 * Moteurs : les conseils viennent du moteur de conseil (fiche vérifiée), les messages à envoyer du moteur XL.
 */
var SIT = null;
function sitRx(s) { return s ? new RegExp(s) : /(?!)/; }
function sit() {
  if (SIT) return SIT;
  var j = DATA.situ || {}, Z = { who: [], whoById: {}, ev: [], evById: {}, kinds: [] };
  (j.who || []).forEach(function (w) {
    var x = { id: w.id, re: new RegExp(w.re), reg: new RegExp(w.re, 'g'), np: w.np || '', xl: w.xl || '', g: w.g || 'm' };
    Z.who.push(x); Z.whoById[x.id] = x;
  });
  (j.ev || []).forEach(function (e) {
    if (!e.s) return;
    var x = {
      id: e.id, re: new RegExp(e.re), no: e.no ? new RegExp(e.no) : null, s: e.s, o: e.o || null, d: e.d || [], mq: e.mq || '', fi: e.fi || '',
      m: e.m || '', mo: e.mo === 1, off: e.off || '', offs: e.offs === 1, oq: e.oq || [], ns: e.ns === 1, ag: e.ag === 1, ar: e.ar === 1, wo: e.wo || []
    };
    Z.ev.push(x); Z.evById[x.id] = x;
  });
  ['ackY', 'ackN', 'ackM', 'also', 'msgq', 'closeq', 'dolead', 'kindq', 'kindc'].forEach(function (k) { Z[k] = j[k] || []; });
  (j.kinds || []).forEach(function (p) { Z.kinds.push([new RegExp(p[0]), p[1]]); });
  Z.doRe = sitRx(j.doRe); Z.adv = sitRx(j.adv); Z.pron = sitRx(j.pron); Z.msgReq = sitRx(j.msgReq); Z.agent = sitRx(j.agent); Z.ind = sitRx(j.ind);
  Z.subj = /\b(je|j|moi|nous)\b/;
  /* « le fils de ma voisine est décédé » : la personne concernée est le fils, pas la voisine */
  Z.rel = /\b(le|la|l|les|un|une) (fils|fille|mari|femme|epouse|epoux|mere|pere|frere|soeur|enfants?|ami|amie|voisin|voisine|cousin|cousine|oncle|tante|patron|patronne|collegue|bebe|petit fils|petite fille|petits enfants|neveu|niece|grand pere|grand mere|garcon|gendre|belle fille|beau fils|beau frere|belle soeur|beau pere|belle mere|filleul|filleule|fiance|fiancee|compagnon|compagne|eleve|etudiant|etudiante|employe|employee|nounou|bonne|gardien|chauffeur|neveux|nieces|cousins|cousines) (de|d|du) $/;
  Z.relPl = /\b(les|petits enfants|enfants)\b/;
  return (SIT = Z);
}
/* Le contexte (dernière personne + dernière situation) reste valable quelques messages. */
function sitValid(c) { return !!c.se && (c.tn || 0) - (c.sat || 0) <= 5; }
/* Une question de suivi vient d'être posée : seules les 2 réponses suivantes y répondent. */
function sitFresh(c) { return !!c.se && c.sp === 1 && (c.tn || 0) - (c.sat || 0) <= 2; }
function sitSub(s, w) {
  if (!w) return s;
  var pl = w.g === 'p';
  return String(s).split('{np}').join(w.np).split('{Np}').join(ucf(w.np)).split('{va}').join(pl ? 'vont' : 'va').split('{ait}').join(pl ? 'aient' : 'ait')
    .split('{fait}').join(pl ? 'font' : 'fait').split('{ecrive}').join(pl ? 'écrivent' : 'écrive');
}
/* Garde au plus 4 bulles et un SMS d'environ 320 caractères, en gardant toujours la dernière ligne (la question ou l'offre). */
function sitFit(core, tail) {
  var t = tail == null ? 0 : tail.length + 1;
  var tot = function () { return core.reduce(function (a, x) { return a + x.length + 1; }, 0); };
  while (core.length > (tail == null ? 4 : 3) || (core.length > 1 && tot() + t > 315)) core.pop();
  if (tail != null) core.push(tail);
  return core;
}
function sitKind(n) {
  var K = sit().kinds;
  for (var i = 0; i < K.length; i++) if (K[i][0].test(n)) return K[i][1];
  return null;
}
function sitMatches(w, n, fn) {
  var re = w.reg, m; re.lastIndex = 0;
  while ((m = re.exec(n))) { fn(m.index, m.index + m[0].length); if (!m[0].length) re.lastIndex++; }
}
function sitWhoFirst(n) {
  var best = null, bs = 1e9;
  sit().who.forEach(function (w) { var m = w.re.exec(n); if (m && m.index < bs) { bs = m.index; best = w; } });
  return best;
}
/* La personne concernée = celle qui est nommée juste avant la situation (« mon voisin fait du bruit et ma mère est malade » → ma mère). */
function sitWhoNear(n, es, ee) {
  var before = null, inside = null;
  sit().who.forEach(function (w) {
    sitMatches(w, n, function (st, en) {
      if (st <= es) { if (!before || st > before.start) before = { w: w, start: st, end: en }; }
      else if (st < ee) { if (!inside || st < inside.start) inside = { w: w, start: st, end: en }; }
    });
  });
  return before || inside;
}
/* « l’anniversaire de ma maman », « le décès de mon père » : la personne vient juste après le mot (de / du / d). */
function sitWhoAfter(n, ee) {
  var best = null;
  sit().who.forEach(function (w) {
    sitMatches(w, n, function (st, en) {
      if (st < ee) return;
      var gap = n.substring(ee, st).trim();
      if (gap === '' || gap === 'de' || gap === 'd' || gap === 'du' || gap === 'des' || gap === 'chez' || gap === 'pour' || gap === 'a') { if (!best || st < best.start) best = { w: w, start: st, end: en }; }
    });
  });
  return best ? best.w : null;
}
/* Proches qui peuvent chercher du travail (pas le patron, le client, le propriétaire…). */
var JOB_OTHER_OK = ['grand_mere', 'grand_pere', 'mere', 'pere', 'parents', 'fils', 'fille', 'enfants', 'enfant', 'mari', 'epouse', 'frere', 'soeur', 'oncle', 'tante',
  'cousin', 'cousine', 'neveu', 'niece', 'amie', 'ami', 'voisine', 'voisin', 'collegue', 'belle_mere', 'beau_pere', 'beau_frere', 'belle_soeur', 'gendre', 'belle_fille', 'beau_fils',
  'demi_frere', 'demi_soeur', 'petit_fils', 'petits_enfants', 'filleul', 'filleule', 'fiance', 'fiancee', 'compagnon', 'compagne', 'freres_soeurs', 'freres', 'soeurs', 'cousins',
  'neveux', 'amis', 'voisins', 'collegues', 'grands_parents', 'famille', 'proches', 'colocataire'];
var JOB_SEG_BAD = /\b(me|m|moi|je|j|nous|vous|que|qu|qui|dit|conseill\w*|propos\w*|demand\w*)\b/;
var JOB_ALSO = /\b(moi aussi|et moi|nous aussi|moi je|je cherche aussi)\b/;
var JOB_PRON = /\b(il|elle|ils|elles)\s*$/;
/* La personne qui cherche du travail quand ce n’est pas celle qui écrit (« mon mari cherche du travail », « je cherche un emploi pour ma fille »). */
function jobForOther(n, job) {
  var m = job.exec(n);
  if (!m || JOB_ALSO.test(n)) return null;
  var es = m.index, ee = m.index + m[0].length, best = null;
  sit().who.forEach(function (w) {
    if (JOB_OTHER_OK.indexOf(w.id) < 0) return;
    sitMatches(w, n, function (st, en) { if (en <= es && (!best || st > best.start)) best = { w: w, start: st, end: en }; });
  });
  if (best) {
    var seg = n.substring(best.end, es).trim();
    if (seg === '' || (seg.split(' ').length <= 3 && !JOB_SEG_BAD.test(seg))) return best.w;
    if (JOB_PRON.test(n.substring(0, es)) && !JOB_SEG_BAD.test(seg)) return best.w;
  }
  if (n.substring(ee).replace(/^\s+/, '').indexOf('pour ') === 0) {
    var w2 = sitWhoAfter(n, ee);
    if (w2 && JOB_OTHER_OK.indexOf(w2.id) >= 0) return w2;
  }
  return null;
}
function sitFind(c, n) {
  var Z = sit(), ev = null, es = 0, ee = 0, i, m;
  for (i = 0; i < Z.ev.length; i++) {
    var e = Z.ev[i]; m = e.re.exec(n);
    if (!m) continue;
    if (e.no && e.no.test(n)) continue;
    ev = e; es = m.index; ee = m.index + m[0].length; break;
  }
  if (!ev) return null;
  var who = null;
  if (!ev.ns) {
    var after = ev.ar ? sitWhoAfter(n, ee) : null, h = after ? null : sitWhoNear(n, es, ee);
    if (after) who = after;
    else if (h) {
      var seg = h.end <= es ? n.substring(h.end, es) : '', subj = Z.subj.test(seg), agent = ev.ag && Z.agent.test(seg);
      if (!subj && !agent) {
        who = h.w;
        var pre = n.substring(Math.max(0, h.start - 40), h.start);
        if (Z.rel.test(pre)) who = Z.whoById[Z.relPl.test(pre) ? 'tiersp' : 'tiers'] || who;
      }
    }
    /* « Elle a de la fièvre depuis hier » : le pronom reprend la personne dont on parlait */
    if (!who && !h && !after && sitValid(c) && c.sw && Z.pron.test(n) && !Z.subj.test(n)) who = Z.whoById[c.sw] || null;
    if (who && !ev.o) who = null;
    if (ev.wo.length && who && ev.wo.indexOf(who.id) < 0) return null;
  }
  return { ev: ev, who: who };
}
/* Conseil : la fiche du moteur de conseil si elle correspond bien à la situation, sinon les repères de la fiche situation. */
function sitAdvice(ev) {
  if (ev.mq && ev.fi) {
    var r = moteurNative(ev.mq, true);
    if (r && !r.lecon && r.m.length && r.m[0].indexOf(ev.fi) === 0) return r.m.slice(0, 2);
  }
  return ev.d.slice(0, 2);
}
/* Fin de réponse : proposer un petit message à envoyer à la personne (moteur XL) ou clore poliment. Renvoie les choix. */
function sitCloseOffer(c, ev, who, core) {
  var Z = sit();
  if (who && ev.m && who.xl) {
    c.offer = 'msg|' + who.xl + '|' + ev.m;
    return { parts: sitFit(core, sitSub(pickU(c, 'sm', Z.msgq), who)), chips: ['Oui, un message', 'Non merci'] };
  }
  return { parts: sitFit(core, pickU(c, 'sc', Z.closeq)), chips: ['Non merci', 'Autre demande'] };
}
function sitDone(c, ev, who, parts, chips, src) {
  c.se = ev.id; c.sw = who ? who.id : null; c.sat = c.tn || 0; c.topic = null;
  var r = out(parts, chips);
  r.src = src + ':' + ev.id;
  r.more = !c.offer && chips.length > 0 && chips[0] === 'Non merci';
  return r;
}
/* Message à envoyer à un proche, écrit par le moteur XL (« Chère maman ! … »). */
function sitMsg(c, xl, word) {
  var q = 'ecris moi un message de ' + word + (xl ? ' pour ' + xl : ''), r = moteurXL(q, true);
  if (!r || !r.m.length) {
    c.offer = 'msgk|' + xl;
    return out(['Je n’ai pas pu préparer ce message pour le moment.', 'Quel genre de message souhaitez-vous ?'], sit().kindc.slice());
  }
  r.more = true; r.src = 'sit:msg';
  return r;
}
/* Réponses aux offres et aux questions que la couche situation vient de poser. */
function sitFollow(c, text, n) {
  var Z = sit();
  if (!Z.ev.length) return null;
  var off = c.offer, p, k, h, ev, who, adv, core, cl;
  if (off && off.indexOf('msg') === 0) {
    p = off.split('|'); c.offer = null;
    if (p[0] === 'msgk') {
      k = sitKind(n);
      if (k) { h = sitWhoFirst(n); return sitMsg(c, h ? h.xl : (p.length > 1 ? p[1] : ''), k); }
      if (no(n)) return out(['D’accord, je reste disponible.']);
    } else if (p.length >= 3) {
      if (no(n)) return out(['D’accord, je reste disponible si vous changez d’avis.']);
      if (yes(n)) return sitMsg(c, p[1], p[2]);
    }
  }
  if (Z.msgReq.test(n)) {
    h = sitWhoFirst(n); k = sitKind(n);
    var pronCtx = sitValid(c) && !!c.sw && R(/\b(pour|a) (elle|lui|eux|elles)\b/, n);
    if (h || pronCtx || (k && R(/\bpour (un|une|mon|ma|mes)\b/, n))) {
      var xl = h ? h.xl : (pronCtx ? ((Z.whoById[c.sw] || {}).xl || '') : '');
      if (k) return sitMsg(c, xl, k);
      var ev0 = sitValid(c) ? Z.evById[c.se] : null;
      if (ev0 && ev0.m && xl) return sitMsg(c, xl, ev0.m);
      c.offer = 'msgk|' + xl;
      return out(Z.kindq.slice(), Z.kindc.slice());
    }
  }
  if (sitValid(c) && Z.doRe.test(n)) {
    ev = Z.evById[c.se];
    if (ev) {
      who = Z.whoById[c.sw] || null; adv = sitAdvice(ev); core = [];
      if (adv.length && ev.mq && adv[0].indexOf(ev.fi) === 0) core = core.concat(adv);
      else { core.push(pickU(c, 'sdl', Z.dolead)); core = core.concat(adv); }
      c.sp = 0;
      cl = sitCloseOffer(c, ev, who, core);
      return sitDone(c, ev, who, cl.parts, cl.chips, 'sit:advice');
    }
  }
  if (sitFresh(c) && wordsOf(n) <= 3) {
    var kind = shortKind(n);
    if (kind) {
      ev = Z.evById[c.se];
      if (ev) {
        who = Z.whoById[c.sw] || null; core = [];
        core.push(pickU(c, 'sak' + kind, kind === 'yes' ? Z.ackY : kind === 'no' ? Z.ackN : Z.ackM));
        if (kind === 'no' || kind === 'maybe') {
          var ls = who && ev.o ? ev.o : ev.s, t = pickU(c, 'st:' + ev.id, ls.t);
          if (t) core.push(sitSub(t, who));
        }
        c.sp = 0;
        cl = sitCloseOffer(c, ev, who, core);
        return sitDone(c, ev, who, cl.parts, cl.chips, 'sit:short');
      }
    }
  }
  return null;
}
/* Une phrase qui décrit une situation : on répond à la bonne personne et au bon sujet. */
function sitEvent(c, text, n, forced) {
  var Z = sit();
  if (!Z.ev.length) return null;
  var pick = forced || sitFind(c, n);
  /* « et mon papa aussi » après « ma maman est malade » : même situation que juste avant, pour l'autre personne nommée */
  if (!pick && sitValid(c) && wordsOf(n) <= 8 && R(/\b(aussi|egalement|pareil)\b/, n)) {
    var pe = Z.evById[c.se], pw = sitWhoFirst(n);
    if (pe && pe.o && pw && pw.id !== c.sw) pick = { ev: pe, who: pw };
  }
  if (!pick) return sitAnswer(c, text, n);
  var ev = pick.ev, who = pick.who;
  /* une demande de conseil sans « je » ni personne (« conseil santé fièvre enfant ») appartient au moteur de conseil */
  if (!ev.ns && !who && !Z.ind.test(n) && !(sitValid(c) && Z.pron.test(n))) return null;
  var wantAdv = Z.adv.test(n), wid = who ? who.id : null, csw = c.sw || null;
  var repeat = sitValid(c) && c.se === ev.id && csw === wid;
  var ls = who && ev.o ? ev.o : ev.s, core = [], parts, chips = [], cl;
  if (!repeat && sitValid(c) && csw !== wid && !ev.ns && ev.m !== 'felicitations' && ev.m !== 'voeux' && R(/\baussi\b/, n)) core.push(pickU(c, 'sal', Z.also));
  if (!repeat) core.push(sitSub(pickU(c, 'sa:' + ev.id, ls.a), who));
  c.sp = 0;
  if (wantAdv) {
    core = core.concat(sitAdvice(ev));
    cl = sitCloseOffer(c, ev, who, core); parts = cl.parts; chips = cl.chips;
  } else {
    var tip = sitSub(pickU(c, 'st:' + ev.id, ls.t), who);
    if (tip) core.push(tip);
    var fl = FOLLOW[ev.off], oq = ev.oq.length ? pickU(c, 'so:' + ev.id, ev.oq) : '';
    if (ev.off && fl && oq && (!who || !ev.offs)) {
      c.offer = ev.off;
      parts = sitFit(core, sitSub(oq, who)); chips = [fl, 'Non merci'];
    } else if (ev.mo && who && ev.m && who.xl) {
      c.offer = 'msg|' + who.xl + '|' + ev.m;
      parts = sitFit(core, sitSub(pickU(c, 'sm', Z.msgq), who)); chips = ['Oui, un message', 'Non merci'];
    } else {
      var q = pickU(c, 'sq:' + ev.id, ls.q);
      if (q) { parts = sitFit(core, sitSub(q, who)); c.sp = 1; }
      else parts = sitFit(core, null);
    }
  }
  return sitDone(c, ev, who, parts, chips, 'sit');
}
/* Demande d'emploi faite pour un proche (« mon mari cherche du travail ») : on répond au sujet de CE proche (il écrit lui-même) et on garde
   le contexte, pour que « il est chauffeur » ou « elle a 22 ans » reçoive une réponse sur la bonne personne. */
function sitJobOther(c, text, n, jw) {
  var Z = sit(), cur = sitFind(c, n);
  var ev = (cur && cur.who && cur.who.id === jw.id && (cur.ev.id === 'perte_emploi' || cur.ev.id === 'cherche_emploi')) ? cur.ev : Z.evById['cherche_emploi'];
  if (!ev || !ev.o) return out(['Avec plaisir, je veux bien aider ' + jw.np + '.',
    'Pour que le dossier soit sérieux, il doit être rempli avec les informations et l’accord de la personne qui cherche : le plus simple est qu’elle nous écrive elle-même, depuis son numéro.',
    'Puis-je vous aider pour autre chose ?'], MENU);
  return sitEvent(c, text, n, { ev: ev, who: jw });
}
/* « mon mari est au chômage », « ma sœur cherche du travail » : la demande concerne un proche, pas l'expéditeur. On répond au sujet de ce proche
 * (il écrit lui-même) au lieu de lancer un dossier et de demander « votre nom ». Si l'expéditeur cherche aussi (« je cherche… »), c'est son dossier. */
function sitThird(c, text, n) {
  if (!sit().ev.length) return null;
  if (R(/\b(je|j|moi|nous|on)\b.{0,15}\b(cherch\w*|recherch\w*|veux|voudrais|souhait\w*|aimerais|postul\w*|besoin|chomeur|chomage|sans emploi)\b/, n) || R(/\b(moi aussi|et moi|nous aussi|et nous)\b/, n)) return null;
  var pick = sitFind(c, n);
  if (!pick || !pick.who || (pick.ev.id !== 'perte_emploi' && pick.ev.id !== 'cherche_emploi')) return null;
  return sitEvent(c, text, n);
}
/* Réponse libre à la question de suivi qu'on vient de poser (« Depuis quand ? » → « Depuis hier »). */
/* Situations graves : si la personne donne des précisions, on répond par un conseil de sécurité. */
var SIT_SAFE = {
  fugue: "Merci de me le dire. Si vous restez sans nouvelles, n’attendez pas trop : prévenez la police ou la gendarmerie, et demandez aux proches et aux amis chez qui la personne pourrait se trouver.",
  urgence_sante: "Merci de me le dire. Si la personne va très mal, appelez les secours (SAMU, pompiers) sans attendre, et restez près d’elle.",
  accident: "Merci de me le dire. Si quelqu’un est blessé, l’essentiel est d’appeler les secours sans attendre et de rester près de la personne.",
  maltraitance: "Merci de me le dire. Ce n’est pas à porter dans le silence : parlez-en à une personne de confiance, et si quelqu’un est en danger, prévenez la police ou les services de protection.",
  agression: "Merci de me le dire. Si ce n’est pas encore fait, pensez à porter plainte et, en cas de blessure, à consulter un médecin pour avoir un certificat."
};

function sitAnswer(c, text, n) {
  if (!sitFresh(c)) return null;
  if (text.indexOf('?') >= 0 || R(QCUE, n) || wordsOf(n) > 8 || wordsOf(n) < 1) return null;
  var Z = sit(), ev = Z.evById[c.se];
  if (!ev) return null;
  var who = Z.whoById[c.sw] || null, core = [SIT_SAFE[ev.id] || pickU(c, 'sam', Z.ackM)];
  c.sp = 0;
  var cl = sitCloseOffer(c, ev, who, core);
  return sitDone(c, ev, who, cl.parts, cl.chips, 'sit:answer');
}

function think(c, text) {
  var n = N(text), r, kb;
  if (R(DISTRESS, n) && !R(/mourir de /, n)) return out(emit(pickU(c, 'ds', DATA.pools.distress), c), []);
  learn(c, text);
  /* confirmation / correction */
  if (c.flow && c.stage === 'confirm') {
    var g = extract(text), changed = 0, k;
    for (k in g) if (inFlow(c, k) && !(k === 'age')) { c.slots[k] = g[k]; changed++; }
    if (changed && !yes(n)) return advance(c, ['C’est corrigé.']);
    if (yes(n) && !no(n)) {
      var d = saveDossier(c), f = fn(c); reset(c); c.asked = 'more';
      return out(['Merci' + (f ? ' ' + f : '') + '. Votre dossier ' + d.ref + ' est enregistré.', 'Un conseiller vous contactera très bientôt.', 'Puis-je vous aider pour autre chose ?'], ['Non merci', 'Autre demande']);
    }
    if (no(n) || R(/\b(corrig|modifi|chang|erreur|faux)\w*/, n)) {
      c.stage = 'fix'; return out(['D’accord.', 'Quelle information voulez-vous corriger ?'], FLOWS[c.flow].slots.map(function (s) { return s.lab; }));
    }
  }
  if (c.flow && c.stage === 'fix') {
    var T = toks(text), sl = FLOWS[c.flow].slots.filter(function (s) {
      return toks(s.lab + ' ' + SYN[s.k]).some(function (w) { return hit(T, w); });
    })[0], g2 = extract(text), ch2 = 0, k2;
    if (sl) { delete c.slots[sl.k]; c.stage = 'ask'; return out(['Bien sûr.', ask(c, sl)], chipsOf(sl)); }
    for (k2 in g2) if (inFlow(c, k2) && k2 !== 'age') { c.slots[k2] = g2[k2]; ch2++; }
    if (ch2) return advance(c, ['C’est corrigé.']);
    return out(['Quelle information voulez-vous corriger ?'], FLOWS[c.flow].slots.map(function (s) { return s.lab; }));
  }
  /* commandes globales */
  if (c.flow && R(/\b(recommenc\w*|annul\w*|laisse tomber|stop|oublie\w*)\b/, n)) { reset(c); return out(['D’accord, on laisse cela de côté.', 'Comment puis-je vous aider ?'], MENU); }
  if (c.asked === 'more' && !c.flow) {
    if (no(n) || R(/(c est tout|rien)/, n)) { c.asked = null; return out(['Très bien. Bonne journée à vous !', 'Je reste disponible.']); }
    if (R(/^(oui|autre|une autre)/, n)) return mainQ(c);
  }
  if (!c.flow && c.asked === 'more') c.asked = null;
  /* parcours en cours */
  if (c.flow && (c.stage === 'ask' || c.stage === 'fix')) {
    var cnt = fill(c, text);
    if (cnt) { c.fails = 0; c.chit = 0; var a = ack(c); return advance(c, a ? [a] : []); }
    var lf0 = lifeEvent(c, text, true); if (lf0) return lf0;
    kb = kbAnswer(text);
    if (kb && kb.missing) logMissing(text, kb.key, kb.lab);
    var sm = kb ? null : small(c, text), sf = (kb || sm) ? null : sideFact(text);
    var mo0 = (kb || sm || sf) ? null : moteurNative(text, true);
    if (mo0) { var s9 = nextSlot(c); return out([mo0.m[0], s9 ? 'Pour continuer : ' + ask(c, s9) : null], s9 ? chipsOf(s9) : []); }
    if (kb || sm || sf) {
      var s0 = nextSlot(c), side = kb ? kbSide(kb) : (sm ? sm.m.join(' ') : sf);
      return out([side, s0 ? 'Pour continuer : ' + ask(c, s0) : null], s0 ? chipsOf(s0) : []);
    }
    if (getBrain() && (/\?/.test(text) || R(/^(pourquoi|comment|quand|qui|que|quel|quelle|quels|est ce|combien|ou)\b/, n))) return { brain: true, m: [], chips: [] };
    var tp0 = findTopic(toks(text));
    if ((tp0 || wordsOf(n) >= 4) && !R(/^(oui|non)\b/, n)) {
      c.chit = (c.chit || 0) + 1;
      if (c.chit >= 3) { reset(c); c.chit = 0; var rq = think(c, text) || fallback(c, text); rq.m.unshift('Je mets votre dossier de côté, nous pourrons le reprendre quand vous voulez.'); return rq; }
      var cr = tp0 ? composeTopic(c, tp0, text) : fallback(c, text), s3 = nextSlot(c);
      if (cr && cr.m) { while (cr.m.length > 2) cr.m.shift(); if (s3) { cr.m.push('Pour continuer : ' + ask(c, s3)); cr.chips = chipsOf(s3); } return cr; }
    }
    c.fails++;
    if (c.fails >= 4) { reset(c); var rr = think(c, text) || fallback(c, text); rr.m.unshift('Je mets votre dossier de côté, nous pourrons le reprendre quand vous voulez.'); return rr; }
    var s1 = nextSlot(c);
    if (c.fails >= 3 && s1 && s1.opt) { c.slots[s1.k] = 'Non précisé'; c.fails = 0; return advance(c, ['Pas de souci.']); }
    return out(['Je n’ai pas bien compris.', s1 ? ask(c, s1) : 'Pouvez-vous répéter ?'], s1 ? chipsOf(s1) : []);
  }
  /* intentions */
  var emp = /(cherch|besoin|veux|voudrais|souhait|aimerais|faut|recrut|embauch|engag|trouv|vous avez|avez vous|vous auriez|auriez vous)\w*.{0,40}(personnel|employe|ouvrier|ouvriere|menagere|nounou|gardien|servante|servantes|gouvernante|repasseuse|blanchisseuse|aide a domicile|garder (mes |mon |ma |nos |notre |un |une |des |le |la |les )?(enfant|enfants|bebe|bebes|petit|petits|fils|fille|gamin|gamins)\b|s occuper de (mes |mon |ma |notre |nos )(enfant|enfants|bebe|mere|pere|parents|grand mere|grand pere)|cuisinier|cuisiniere|chauffeur|vendeu|bonne(?! (annee|journee|soiree|nuit|fete|fetes|chance|continuation|sante|reception|reussite|semaine|vacances|retraite|route|lecture|idee|reponse|nouvelle|nouvelles|fin))|femme de menage|jardinier|babysitter|secretaire|comptable|agent|serveu|caissi|livreur|coiffeu|domestique|nourrice|vigile|main d oeuvre)|\b(recrutement|recruter|embaucher|engager)\b/;
  var job = /(cherch|besoin|veux|voudrais|souhait|aimerais|recherche)\w*.{0,30}(travail|emploi|job|boulot|poste|place|stage|travailler)|\b(chomeur|chomage|sans emploi|postuler|candidat|mon cv)\b|\bje suis (une |un )?(menagere|nounou|cuisinier\w*|gardien|chauffeur|vendeu\w+|serveu\w+|jardinier|couturi\w+|secretaire|comptable|coiffeu\w+)/;
  var svc = /(panne|climatis\w*|prestation|intervention|reparation|reparer|depannage|depanner|installation|installer|nettoyage|devis|entretien|demenagement|besoin d un service|un service|plombier|electricien|peintre|macon|carrelage|climatisation|serrurier|menuisier)/;
  /* Priorité aux consignes du gérant (Q: question => réponse) : elles passent AVANT les situations, l’expertise, le réconfort, les petites conversations et les moteurs.
     Seule exception : « je cherche du travail / du personnel » lance le dossier, sauf si la consigne correspond exactement au message et ne demande pas déjà le nom. */
  if (!c.flow && !c.gameA) {
    var qa0 = kbQA(text);
    if (qa0 && (!(R(job, n) || R(emp, n)) || (qa0.exact && !/votre nom|vous appelez/i.test(qa0.text)))) return out([qa0.text], MENU);
  }
  if (!c.flow) { var sf0 = sitFollow(c, text, n); if (sf0) return sf0; }
  if (!c.flow && R(/(comment|conseil|astuce|que faut il|quels documents|quelle difference)/, n)) { var ex0 = findExpert(toks(text)); if (ex0) return expertReply(c, ex0); }
  /* intentions (regex définies plus haut) */
  /* Moteur de réconfort (port de ShamanReconfort.kt) : la bonne personne et le bon sujet passent avant (tiers, deuil, maladie, emploi…). */
  if (!c.flow && !c.gameA && !R(job, n) && !R(emp, n) && !R(svc, n)) {
    var pk = sitFind(c, n), Zr = sit();
    var sitOwns = !!pk && (!!pk.who || ['triste', 'stress', 'manque', 'dispute', 'isolement', 'separation', 'infidelite'].indexOf(pk.ev.id) < 0);
    var tiers = !/\b(je|j|me|m|moi|nous)\b/.test(n) && Zr.who.some(function (w) { return w.re.test(n); });
    if (!sitOwns && !tiers) { var rc = Reconfort.repondre(c, text, fn(c) || null, !!kbAnswer(text)); if (rc) return out(rc, []); }
  }
  if (c.asked === 'clar') { var o = c.clar; c.clar = null; c.asked = null; return startFlow(c, R(/recrut|quelqu/, n) ? 'employeur' : 'service', o + ' ' + text); }
  if (sitValid(c) && (c.se === 'cherche_emploi' || c.se === 'perte_emploi') && wordsOf(n) <= 8 &&
      R(/\b(moi aussi|et moi|nous aussi|et nous)\b.{0,20}\b(cherch\w*|besoin|veux|voudrais|postul\w*)|\b(cherch\w*|veux|voudrais)\b.{0,12}\b(moi aussi|aussi|egalement)\b/, n)) {
    c.se = null; c.sw = null;
    return startFlow(c, 'candidat', text);
  }
  if (R(job, n)) {
    /* « Mon mari cherche du travail » : le dossier ne se prend pas au nom de la personne qui écrit (accord de l’intéressé) */
    var jw = jobForOther(n, job);
    if (jw) return sitJobOther(c, text, n, jw);
    return sitThird(c, text, n) || startFlow(c, 'candidat', text);
  }
  if (R(emp, n) && !R(/(plombier|electricien|peintre|macon|serrurier|menuisier|climatisation)/, n)) return startFlow(c, 'employeur', text);
  var reqCue = /(panne|cherch|besoin|voudrais|souhait|aimerais|il me faut|il nous faut|pouvez vous|peut on|faites vous|proposez|devis|combien|tarif|prix|disponible|je veux|nous voulons|commander|contacter|rendez vous|plombier|electricien|peintre|macon|serrurier|menuisier|climatisation|demenagement|nettoyage|depannage)/;
  if (R(svc, n) && R(reqCue, n) && !R(/entretien (d embauche|de travail|professionnel)|(un|mon|son|notre) entretien(?! (de |du |des |pour )(la |le |les |l |mon |ma |mes |notre |nos )?(maison|menage|bureau|bureaux|jardin|piscine|climatisation|clim|voiture|appartement|domicile|locaux|batiment|immeuble|villa|cour))/, n)) {
    if (R(/(cherch|trouver|il me faut|besoin d un).{0,20}(plombier|electricien|peintre|macon|menuisier|serrurier)/, n) && !R(/(intervention|reparation|depannage|installation|devis)/, n) && !c.clar)
      { c.clar = text; c.asked = 'clar'; return out(['Avec plaisir.', 'C’est pour une intervention, ou pour recruter quelqu’un ?'], ['Une intervention', 'Recruter quelqu’un']); }
    return startFlow(c, 'service', text);
  }
  /* connaissances */
  kb = kbAnswer(text);
  if (kb) {
    if (kb.missing) { logMissing(text, kb.key, kb.lab); return out([kb.text, 'Puis-je prendre votre demande ?'], MENU); }
    /* une réponse type (Q: => …) ou qui pose déjà une question n’est pas suivie d’une deuxième question */
    return out([kb.text, (kb.q || /\?/.test(kb.text)) ? null : 'Souhaitez-vous que je prenne votre demande ?'], MENU);
  }
  if (R(/\b(informations?|renseignements?|renseigner|infos?)\b/, n)) {
    var kk = KB(), a2 = kk.P.activite ? kk.P.activite.v : 'Nous faisons du recrutement, du placement et de la prestation de services.';
    return out([a2, 'Que souhaitez-vous faire ?'], MENU.slice(0, 3));
  }
  /* salaire non payé, licenciement, harcèlement : écoute puis repères sur les droits du travailleur */
  if (R(/(ne me (paie|paye|payent|paient) pas|pas (paye|payee|payes)\b|salaire (impaye|non paye|pas paye)|impaye|retard de salaire|m a licencie|licencie sans|renvoye sans|harcel\w*)/, n)) {
    var lx = moteurNative('conseil droits du travailleur', true);
    if (lx) { lx.m = ['Je suis désolé, c’est une situation difficile, et vous avez des droits.'].concat(lx.m); return lx; }
  }
  /* Personne + situation : répondre à la bonne personne et au bon sujet (avant les réponses types « life », les moteurs et la discussion libre) */
  if (!c.flow) { var se0 = sitEvent(c, text, n); if (se0) return se0; }
  var lf = lifeEvent(c, text, false); if (lf) return lf;
  r = small(c, text); if (r) return r;
  r = moteurNative(text, true); if (r) return r;
  return chat(c, text);
}

function reply(id, text) {
  id = id || 'app'; var c = conv(id); text = String(text == null ? '' : text).trim().slice(0, 600);
  return new Promise(function (resolve) {
    if (!text) return resolve(out(['Je vous écoute.']));
    if (/^[1-9]$/.test(text) && c.opts && +text <= c.opts.length) text = c.opts[+text - 1];
    var now = Date.now(), nn = N(text);
    c.ret = !!(c.t && c.hist.length && now - c.t > 21600000); c.t = now; c.tn = (c.tn || 0) + 1;
    c.hist.push({ r: 'u', t: text.slice(0, 300) }); S.st.n++; avgLen(c);
    var r = (nn.length > 3 && c.lu === nn && !c.flow && !c.game) ? out(E(c, 'rp', DATA.pools.repeat)) : think(c, text);
    c.lu = nn;
    if (r && r.more && !c.flow) c.asked = 'more';
    var finish = function (x) {
      var capM = x.big ? 12 : 4, capL = x.big ? 900 : 600; x.m = x.m.slice(0, capM).map(function (t) { return String(t).slice(0, capL); }); if (!x.m.length) x.m = ['Je vous écoute.'];
      x.m.forEach(function (t) { c.hist.push({ r: 'b', t: t.slice(0, 300) }); }); c.hist = c.hist.slice(-40); c.opts = x.chips || [];
      save(); resolve(x);
    };
    if ((!r || r.brain) && !c.flow) { var mo1 = moteurNative(text, false); if (mo1) r = mo1; }
    if (r && r.lecon) return leconAsync(text, r, finish);
    if (r && !r.brain) return finish(r);
    if (nn.length >= 6 && (/\?/.test(text) || wordsOf(nn) >= 4)) logUnknown(text);
    var b = getBrain(), s0 = c.flow ? nextSlot(c) : null;
    if (b) {
      b({ text: text, history: c.hist.slice(-8).map(function (h) { return { role: h.r === 'u' ? 'user' : 'assistant', content: h.t }; }), system: systemPrompt(), profile: c.known })
        .then(function (t) { var s = shorten(t); finish(out([s || 'Pouvez-vous préciser votre demande ?', s0 ? 'Pour continuer : ' + ask(c, s0) : null], s0 ? chipsOf(s0) : [])); })
        .catch(function () { finish(out(s0 ? ['Un conseiller répondra à cette question.', 'Pour continuer : ' + ask(c, s0)] : ['Pouvez-vous préciser votre demande ?'], s0 ? chipsOf(s0) : MENU)); });
      return;
    }
    finish(fallback(c, text));
  });
}

/* ================= Interface ================= */
/* ---- capacité : nombre de messages différents que le moteur sait produire ---- */
function capacity() {
  var G = DATA.gen, o = { obs: 0, tips: 0, questions: 0, fixed: 0, backchannel: G.bo.length * G.bt.length, targeted: 0, pools: 0, replies: 0 }, k, R0;
  DATA.topics.forEach(function (t) {
    var g = t.gen, p;
    if (g) {
      p = (G.pred[g.k] || G.pred.neutral).length;
      o.obs += G.open.length * g.s.length * p * G.tail.length;
      o.tips += G.tipintro.length * g.t.length;
      o.questions += G.qopen.length * g.q.length;
    }
    o.fixed += t.remarks.length + t.questions.length;
  });
  (DATA.kwr || []).forEach(function (x) { o.targeted += x.r.length; });
  for (k in DATA.pools) o.pools += DATA.pools[k].length;
  o.bubbles = o.obs + o.tips + o.questions + o.fixed + o.backchannel + o.targeted + o.pools;
  R0 = G.bo.length * G.bt.length + DATA.pools.emp_pos.length + DATA.pools.emp_neg.length + DATA.pools.emp_neu.length + DATA.pools.nod.length;
  DATA.topics.forEach(function (t) {
    var g = t.gen, p = g ? (G.pred[g.k] || G.pred.neutral).length : 0;
    var rm = t.remarks.length + (g ? G.open.length * g.s.length * p * G.tail.length + G.tipintro.length * g.t.length : 0);
    var qq = t.questions.length + (g ? G.qopen.length * g.q.length : 0);
    o.replies += R0 * rm * qq;
  });
  o.topics = DATA.topics.length;
  return o;
}
/* tirage de n messages au hasard (pour vérifier la variété) */
function sample(n) {
  var out0 = [], i, t, c0, r, k, kinds = ['obs', 'tip', 'q', 'rem', 'qf', 'bc', 'kw', 'pool'], pk = Object.keys(DATA.pools), pl;
  for (i = 0; i < n; i++) {
    c0 = { u: {} }; t = DATA.topics[Math.floor(rng() * DATA.topics.length)]; k = kinds[Math.floor(rng() * kinds.length)]; r = '';
    if (k === 'obs') r = genObs(c0, t); else if (k === 'tip') r = genTip(c0, t); else if (k === 'q') r = genQ(c0, t);
    else if (k === 'rem') r = t.remarks.length ? pickU(c0, 'm', t.remarks) : genObs(c0, t);
    else if (k === 'qf') r = t.questions.length ? pickU(c0, 'q', t.questions) : genQ(c0, t);
    else if (k === 'bc') r = bc(c0);
    else if (k === 'kw') { var x = DATA.kwr[Math.floor(rng() * DATA.kwr.length)]; r = pickU(c0, 'k', x.r); }
    else { pl = DATA.pools[pk[Math.floor(rng() * pk.length)]]; r = pickU(c0, 'p', pl); }
    out0.push(String(r));
  }
  return out0;
}
function topicOf(text) { var x = findTopic(toks(text)); return x ? x.id : null; }
var API = {
  capacity: capacity, sample: sample, topicOf: topicOf,
  open: function () { ui('open'); }, close: function () { ui('close'); }, admin: function () { ui('admin'); },
  reply: function (id, text) { return reply(id, text).then(function (x) { return x.m.join(' '); }); },
  setBrain: function (fn) { brain = fn; },
  dossiers: function () { return S.dossiers.slice(); },
  instructions: function (t) { if (typeof t === 'string') { S.instr = t; save(); } return S.instr; },
  onDossier: null,
  replyFull: function (id, text) { return reply(id, text); },
  seed: function (n) { var a = n >>> 0; rng = function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; },
  flush: flush, tokens: function (t) { return toks(t); }, teach: teach, learnAdd: learnAdd, setInfo: setInfo, learnItems: learnItems, stats: function () { return S.st; }, unknown: function () { return S.unknown; }, state: function () { return S; },
  version: '2.0'
};
W.ShamanBot = API;

var UI = {}, CSS = [
'#sb-fab{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));width:52px;height:52px;border-radius:50%;border:0;background:#1A7DA8;color:#fff;font-size:24px;z-index:2147483000;box-shadow:0 4px 14px rgba(0,0,0,.28);cursor:pointer}',
'#sb-fab::after{content:"";position:absolute;top:6px;right:6px;width:12px;height:12px;border-radius:50%;background:#F0528C;border:2px solid #1A7DA8}',
'#sb-p{position:fixed;inset:0;z-index:2147483001;display:none;flex-direction:column;background:#EAF5FC;font:16px/1.4 system-ui,-apple-system,Roboto,sans-serif;color:#0F2436}',
'#sb-p.on{display:flex}',
'@media(min-width:640px){#sb-p{inset:auto 16px 16px auto;width:390px;height:620px;max-height:calc(100% - 32px);border-radius:16px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.35)}}',
'.sb-h{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;background:#1A7DA8;color:#fff}',
'.sb-av{width:38px;height:38px;border-radius:50%;background:#F0528C;color:#0F2436;display:grid;place-items:center;font-weight:700}',
'.sb-t{flex:1;min-width:0;user-select:none;-webkit-user-select:none}.sb-t b{display:block;font-size:16px}.sb-t span{font-size:12px;opacity:.8}',
'.sb-x{background:none;border:0;color:#fff;font-size:26px;padding:4px 8px;cursor:pointer}',
'#sb-m{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:6px}',
'.sb-b{max-width:84%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word;font-size:15.5px}',
'.sb-b.bot{align-self:flex-start;background:#fff;border-bottom-left-radius:4px}',
'.sb-b.me{align-self:flex-end;background:#1A7DA8;color:#fff;border-bottom-right-radius:4px}',
'.sb-ty{align-self:flex-start;background:#fff;border-radius:14px;padding:10px 14px;color:#43647F;letter-spacing:3px}',
'#sb-c{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:0 12px 8px;max-height:45%;overflow-y:auto}',
'#sb-c button{border:1.5px solid #1A7DA8;background:#fff;color:#1A7DA8;border-radius:18px;padding:7px 14px;font-size:14px;text-align:left;cursor:pointer}',
'.sb-i{display:flex;gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid #B8DCEC}',
'.sb-i input{flex:1;min-width:0;border:1.5px solid #B8DCEC;border-radius:22px;padding:10px 14px;font-size:16px;outline:none}',
'.sb-i input:focus,#sb-c button:focus-visible,.sb-i button:focus-visible{outline:2px solid #F0528C}',
'.sb-i button{border:0;border-radius:50%;width:44px;height:44px;background:#1A7DA8;color:#fff;font-size:18px;cursor:pointer}',
'#sb-a{position:absolute;inset:0;background:#EAF5FC;display:none;flex-direction:column;z-index:2}#sb-a.on{display:flex}',
'#sb-a .bd{flex:1;overflow:auto;padding:12px}',
'#sb-a textarea{width:100%;min-height:260px;border:1.5px solid #B8DCEC;border-radius:10px;padding:10px;font:14px/1.4 ui-monospace,Consolas,monospace;box-sizing:border-box}',
'#sb-a .tb{display:flex;gap:6px;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 8px;background:#fff;flex-wrap:wrap}',
'#sb-a .tb button,#sb-a .bd button{border:1.5px solid #1A7DA8;background:#fff;color:#1A7DA8;border-radius:8px;padding:8px 10px;font-size:13.5px;white-space:nowrap;cursor:pointer}',
'#sb-a .tb button.on,#sb-a .bd button.pri{background:#1A7DA8;color:#fff}',
'.sb-d{background:#fff;border-radius:10px;padding:10px 12px;margin-bottom:8px;font-size:14px;white-space:pre-wrap}.sb-d b{display:block;margin-bottom:4px}',
'.sb-emb{font:16px/1.4 system-ui,-apple-system,Roboto,sans-serif;color:#0F2436}',
'.sb-seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px}',
'.sb-seg button{border:1.5px solid #B8DCEC;background:#F3FAFF;color:#43647F;border-radius:10px;padding:10px 8px;font-size:13.5px;font-weight:600;white-space:nowrap;cursor:pointer}',
'body.sb-on #journalFab{display:none!important}',
'.sb-seg button.on{background:linear-gradient(135deg,#F0528C,#2496C7);border-color:transparent;color:#fff}',
'.sb-seg button[data-v="conv"]{grid-column:1/-1}',
'.sb-box.sb-tall{height:min(84vh,760px);height:min(84dvh,760px)}',
'.cv-hint{font-size:13px;color:#43647F;margin:0 0 10px;line-height:1.45}',
'.cv-warn{font-size:13px;color:#9A3412;background:#FFF1E6;border-radius:8px;padding:8px 10px;margin:0 0 10px;line-height:1.4}',
'.sb-sw{border:1.5px solid #B8DCEC;background:#F3FAFF;border-radius:12px;padding:10px 12px;margin-bottom:10px}',
'.sb-sw.on{border-color:#2E9E5B;background:#EEF9F1}',
'.sb-sw-row{display:flex;align-items:center;gap:10px;font-weight:700;font-size:15px;cursor:pointer}',
'.sb-sw-row input{width:22px;height:22px;flex:none}',
'.sb-sw-s{font-size:12.5px;line-height:1.45;margin-top:6px;color:#43647F}',
'.sb-sw-p{margin-top:8px;border:0;border-radius:8px;padding:8px 12px;background:#2496C7;color:#fff;font-weight:600;cursor:pointer}',
'.cv-row{background:#fff;border:1px solid #B8DCEC;border-radius:12px;padding:10px 12px;margin-bottom:8px;cursor:pointer}',
'.cv-row.unread{border-color:#F0528C;box-shadow:0 0 0 1px #F0528C inset}',
'.cv-row:focus-visible{outline:2px solid #F0528C}',
'.cv-top{display:flex;align-items:center;gap:8px}',
'.cv-top b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px}',
'.cv-top span{font-size:12px;color:#43647F;white-space:nowrap}',
'.cv-top .cv-badge{background:#F0528C;color:#fff;border-radius:10px;padding:1px 7px;font-weight:700}',
'.cv-top .cv-pause{background:#FFF1E6;color:#9A3412;border-radius:8px;padding:1px 6px}',
'.cv-num{font-size:12px;color:#43647F}',
'.cv-pre{font-size:13.5px;color:#0F2436;opacity:.85;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'#sb-a .tb.cv-tb{padding:8px 12px;align-items:center}',
'#sb-a .tb .cv-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.cv-numbar{font-size:16px;font-weight:700;color:#1B6F9C;padding:7px 12px;background:#F3FAFF;border-bottom:1px solid #B8DCEC;word-break:break-all;-webkit-user-select:text;user-select:text}',
'.cv-state{font-size:12px;color:#43647F;padding:6px 12px;background:#F3FAFF;border-bottom:1px solid #B8DCEC;line-height:1.35}',
'#sb-a .cv-msgs{display:flex;flex-direction:column;gap:6px;padding:10px 12px}',
'.cv-b{max-width:84%;padding:8px 12px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word;font-size:15px;line-height:1.35}',
'.cv-in{align-self:flex-start;background:#fff;border-bottom-left-radius:4px}',
'.cv-bot,.cv-auto{align-self:flex-end;background:#CBE9F5;border-bottom-right-radius:4px}',
'.cv-me{align-self:flex-end;background:#1A7DA8;color:#fff;border-bottom-right-radius:4px}',
'.cv-meta{display:block;font-size:11px;opacity:.7;margin-top:3px}',
'.cv-day,.cv-sys{align-self:center;font-size:12px;color:#43647F;background:rgba(255,255,255,.85);border-radius:10px;padding:2px 10px;text-align:center}',
'.cv-err{color:#C93C52;font-size:13px;padding:2px 12px;background:#EAF5FC}.cv-err:empty{display:none}',
'.cv-blk{background:#FDECEF;color:#8E2236;font-size:14px;padding:10px 12px;border-top:1px solid #F3C4CC}.cv-blk:empty{display:none}.cv-blk button{display:block;margin-top:8px;width:100%;padding:12px;font-size:15px;font-weight:700;border-radius:12px;border:2px solid #1A7DA8;background:#1A7DA8;color:#fff}',
'.cv-act{padding:6px 12px 0;background:#EAF5FC}',
'.cv-pick{cursor:pointer;outline:2px dashed #7FB8D4}',
'.cv-sel{outline:3px solid #F0528C;background:#FFE3EE !important}',
'#sb-a .cv-act button{border:1.5px solid #1A7DA8;background:#fff;color:#1A7DA8;border-radius:8px;padding:7px 10px;font-size:13.5px;cursor:pointer}',
'.sb-seg button[data-v="gen"]{grid-column:1/-1}',
'.gn-card{background:#fff;border:1px solid #B8DCEC;border-radius:12px;padding:10px 12px;margin-bottom:8px}',
'.gn-card.open{border-color:#1A7DA8}',
'.gn-top{display:flex;align-items:center;gap:8px;cursor:pointer}',
'.gn-top b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px}',
'.gn-top span{font-size:12px;color:#43647F;white-space:nowrap}',
'.gn-fil{font-size:13px;color:#0F2436;opacity:.85;margin:3px 0 6px;cursor:pointer}',
'.gn-j{display:flex;align-items:center;gap:6px;font-size:12px;margin:3px 0}',
'.gn-jl{flex:0 0 96px;color:#43647F}',
'.gn-bar{flex:1;height:7px;background:#E1EFF7;border-radius:4px;overflow:hidden}',
'.gn-bar i{display:block;height:100%;background:linear-gradient(90deg,#2496C7,#F0528C)}',
'.gn-jt{flex:0 0 auto;max-width:42%;color:#0F2436;text-align:right;line-height:1.2}',
'.gn-det{margin-top:8px;border-top:1px dashed #B8DCEC;padding-top:8px}',
'.gn-bloc{margin-bottom:10px}.gn-bloc h4{margin:0 0 4px;font-size:13.5px;color:#1B6F9C}',
'.gn-l{display:flex;gap:8px;font-size:13px;padding:2px 0;border-bottom:1px solid #EEF6FB}',
'.gn-k{flex:0 0 40%;color:#43647F}.gn-v{flex:1;min-width:0;word-wrap:break-word}',
'.gn-bloc ul{margin:0;padding-left:18px;font-size:13px}',
'.gn-foot{font-size:11.5px;color:#43647F}',
'.gn2-card{background:#F3FAFF;border:1px solid #B8DCEC;border-radius:22px;padding:18px 16px;margin-bottom:14px}',
'.gn2-eyebrow{font-size:14px;letter-spacing:.14em;color:#2496C7;text-transform:uppercase;font-weight:800;margin:0 0 10px}',
'.gn2-big{font-size:21px;font-weight:800;line-height:1.25;margin:4px 0}',
'.gn2-line{font-size:15px;line-height:1.4;margin:5px 0}',
'.gn2-dim{color:#43647F;font-size:13px;line-height:1.4;margin:4px 0}',
'.gn2-gene{margin-top:9px;font-size:16px;line-height:1.3}',
'.gn2-gene small{color:#43647F;font-size:12.5px}',
'.gn2-track{height:8px;border-radius:4px;background:#C9E6F3;margin-top:4px}',
'.gn2-fill{height:8px;border-radius:4px}',
'.gn2-chips{display:flex;gap:6px;overflow-x:auto;margin:0 0 12px;padding-bottom:4px}',
'#sb-a .bd button.gn2-chip{flex:0 0 auto;border:1.5px solid #B8DCEC;background:#fff;color:#43647F;border-radius:16px;padding:6px 12px;font-size:13px;font-weight:600}',
'#sb-a .bd button.gn2-chip.on{background:linear-gradient(135deg,#F0528C,#2496C7);border-color:transparent;color:#fff}',
'.gn2-btns{display:flex;gap:10px;margin:14px 0 10px}',
'#sb-a .bd button.gn2-btn{flex:1;white-space:normal;border:none;background:#CBE9F5;color:#2496C7;border-radius:16px;padding:16px 10px;font-size:17px;font-weight:700;line-height:1.25}',
'.gn2-log{font-size:14px;line-height:1.45;white-space:pre-wrap;color:#0F2436;margin-top:6px;word-wrap:break-word}',
'.gn2-card summary{cursor:pointer;font-size:19px;font-weight:800;margin-bottom:8px}',
'.sb-box{position:relative;display:flex;flex-direction:column;height:min(72vh,620px);height:min(72dvh,620px);min-height:360px;background:#EAF5FC;border:1px solid #B8DCEC;border-radius:14px;overflow:hidden}',
'.sb-eh{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#1A7DA8;color:#fff;flex:0 0 auto}',
'.sb-eh .sb-av{flex:0 0 38px}',
'.sb-eh .sb-t span{display:block;line-height:1.3}',
'.sb-dot{width:8px;height:8px;border-radius:50%;background:#3DDC84;display:inline-block;margin-right:6px;vertical-align:middle;box-shadow:0 0 0 2px rgba(61,220,132,.3)}',
'.sb-eh .sb-x{font-size:20px;line-height:1;padding:7px 9px;border-radius:9px;flex:0 0 auto}',
'.sb-eh .sb-x.on{background:rgba(255,255,255,.22)}',
'.sb-eh .sb-xx{display:none;font-size:24px}',
'.sb-emb .sb-b.bot{cursor:pointer}',
'.sb-emb .sb-b.me{cursor:pointer}',
'.cv-b[role=button]{cursor:pointer}',
'.sb-b.sb-spk,.cv-b.sb-spk{box-shadow:0 0 0 2px #F0528C}',
'.sb-box.sb-full{position:fixed;inset:0;z-index:2147483000;height:auto;min-height:0;max-height:none;border:0;border-radius:0}',
'.sb-box.sb-full .sb-eh{padding-top:calc(10px + env(safe-area-inset-top,0px))}',
'.sb-box.sb-full .sb-xx{display:inline-block}',
'.sb-box.sb-full .sb-fx{display:none}',
'.sb-main{position:relative;flex:1 1 0;min-height:0;display:flex;flex-direction:column}',
'.sb-main #sb-a .tb{padding:8px 12px}',
'@media(prefers-reduced-motion:no-preference){.sb-b{animation:sbin .18s ease-out}@keyframes sbin{from{opacity:0;transform:translateY(4px)}}}'
].join('');

function el(tag, cls, txt) { var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
function build() {
  syncNative();
  var st = el('style'); st.textContent = CSS; D.head.appendChild(st);
  var host = D.getElementById('sb-embed'); if (host) return buildEmbed(host);
  UI.fab = el('button', null, '💬'); UI.fab.id = 'sb-fab'; UI.fab.setAttribute('aria-label', 'Ouvrir le chat');
  UI.p = el('div'); UI.p.id = 'sb-p';
  var h = el('div', 'sb-h'), av = el('div', 'sb-av', 'S'), t = el('div', 'sb-t'), x = el('button', 'sb-x', '×');
  UI.title = el('b', null, agency()); t.appendChild(UI.title); t.appendChild(el('span', null, 'Assistant virtuel • en ligne'));
  x.setAttribute('aria-label', 'Fermer'); h.appendChild(av); h.appendChild(t); h.appendChild(x);
  UI.m = el('div'); UI.m.id = 'sb-m'; UI.m.setAttribute('aria-live', 'polite');
  UI.c = el('div'); UI.c.id = 'sb-c';
  var f = el('div', 'sb-i'); UI.in = el('input'); UI.in.type = 'text'; UI.in.placeholder = 'Écrivez votre message…'; UI.in.setAttribute('enterkeyhint', 'send');
  var sd = el('button', null, '➤'); sd.setAttribute('aria-label', 'Envoyer'); f.appendChild(UI.in); f.appendChild(sd);
  UI.a = el('div'); UI.a.id = 'sb-a';
  UI.p.appendChild(h); UI.p.appendChild(UI.m); UI.p.appendChild(UI.c); UI.p.appendChild(f); UI.p.appendChild(UI.a);
  D.body.appendChild(UI.fab); D.body.appendChild(UI.p);
  UI.fab.onclick = function () { ui('open'); }; x.onclick = function () { ui('close'); };
  function go() { var v = UI.in.value.trim(); if (v) { UI.in.value = ''; say(v); } }
  sd.onclick = go; UI.in.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } };
  var tm; t.addEventListener('touchstart', function () { tm = setTimeout(function () { ui('admin'); }, 1000); }, { passive: true });
  ['touchend', 'touchmove', 'touchcancel'].forEach(function (ev) { t.addEventListener(ev, function () { clearTimeout(tm); }, { passive: true }); });
  t.addEventListener('mousedown', function () { tm = setTimeout(function () { ui('admin'); }, 1000); });
  ['mouseup', 'mouseleave'].forEach(function (ev) { t.addEventListener(ev, function () { clearTimeout(tm); }); });
}
function bubble(txt, me) { var b = el('div', 'sb-b ' + (me ? 'me' : 'bot'), txt); vBind(b, txt); UI.m.appendChild(b); UI.m.scrollTop = UI.m.scrollHeight; }
/* ---- Voix : l’assistant lit à voix haute ses réponses (voix Android du téléphone ; à défaut, voix du navigateur) ---- */
function spk(b) { b.classList.add('sb-spk'); if (typeof setTimeout === 'function') setTimeout(function () { b.classList.remove('sb-spk'); }, 900); }
function vBind(b, t) { if (!EMB) return; b.setAttribute('role', 'button'); b.title = 'Toucher pour écouter'; b.onclick = function () { spk(b); voxSay(t, false); }; }
function voxMode() {
  var X = nat(); if (X && typeof X.ttsSpeak === 'function') return 'native';
  try { if (W.speechSynthesis && typeof W.SpeechSynthesisUtterance === 'function') return 'web'; } catch (e) {}
  return '';
}
function voxClean(t) {
  var s = String(t == null ? '' : t);
  try { s = s.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, ' '); } catch (e) {}
  return s.replace(/https?:\/\/\S+/g, ' ').replace(/^\s*\d+_\s*/gm, '').replace(/[*#>•_~`|]+/g, ' ').replace(/\s+/g, ' ').trim();
}
function voxStop() {
  var X = nat(); if (X && typeof X.ttsStop === 'function') { try { X.ttsStop(); } catch (e) {} }
  try { if (W.speechSynthesis) W.speechSynthesis.cancel(); } catch (e) {}
}
function voxSay(txt, queue) {
  var t = voxClean(txt); if (!t) return false;
  var m = voxMode(); if (!m) return false;
  if (m === 'native') { try { nat().ttsSpeak(t, !!queue); return true; } catch (e) { return false; } }
  try { var u = new W.SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; if (!queue) W.speechSynthesis.cancel(); W.speechSynthesis.speak(u); return true; } catch (e) { return false; }
}
function paintVox() {
  if (!UI.vx) return;
  UI.vx.textContent = S.voice ? '🔊' : '🔇'; UI.vx.className = 'sb-x sb-vx' + (S.voice ? ' on' : '');
  UI.vx.setAttribute('aria-label', S.voice ? 'Couper la voix de l’assistant' : 'Activer la voix de l’assistant'); UI.vx.setAttribute('aria-pressed', S.voice ? 'true' : 'false');
}
function voxCheck() {
  var X = nat(); if (!X || typeof X.ttsStatus !== 'function' || typeof setTimeout !== 'function') return;
  setTimeout(function () { var st = ''; try { st = X.ttsStatus(); } catch (e) {} if (st === 'none') bubble('Aucune synthèse vocale n’a pu démarrer sur ce téléphone. Vérifiez les réglages « Synthèse vocale » d’Android.'); }, 1800);
}
function toggleVox() {
  S.voice = !S.voice; save(); paintVox();
  if (!S.voice) { voxStop(); return; }
  if (voxSay('La voix de l’assistant est activée.', false)) voxCheck(); else bubble('La voix n’est pas disponible sur ce téléphone. Vérifiez les réglages « Synthèse vocale » d’Android.');
}
function setFull(on) {
  if (!UI.box) return; on = !!on;
  UI.box.classList.toggle('sb-full', on);
  try { if (D.body) D.body.style.overflow = on ? 'hidden' : ''; } catch (e) {}
  if (typeof setTimeout === 'function') setTimeout(function () { UI.m.scrollTop = UI.m.scrollHeight; }, 30);
}
function chips(list) {
  UI.c.textContent = '';
  (list || []).forEach(function (t, i) { var b = el('button', null, (i + 1) + '_' + t); b.onclick = function () { say(t); }; UI.c.appendChild(b); });
  if (typeof setTimeout === 'function') setTimeout(function () { UI.m.scrollTop = UI.m.scrollHeight; }, 0);
}
var busy = false;
function say(txt) {
  if (busy) return; busy = true; chips([]); if (EMB) voxStop(); bubble(txt, true);
  var ty = el('div', 'sb-ty', '•••'); UI.m.appendChild(ty); UI.m.scrollTop = UI.m.scrollHeight;
  reply('app', txt).then(function (r) {
    var i = 0;
    (function next() {
      if (i >= r.m.length) { ty.remove(); chips(r.chips); busy = false; UI.in.focus(); return; }
      var t = r.m[i++];
      setTimeout(function () { var bb = el('div', 'sb-b bot', t); vBind(bb, t); UI.m.insertBefore(bb, ty); UI.m.scrollTop = UI.m.scrollHeight; if (EMB && S.voice) voxSay(t, i > 1); next(); }, Math.min(1400, 350 + t.length * 14));
    })();
  });
}
function ui(a) {
  if (!D) return; if (!UI.p && !UI.m) build();
  if (EMB) {
    if (a === 'admin') showView('instr');
    else if (a === 'open') { var tb0 = D.querySelector('[data-tab="assistant"]'); if (tb0) tb0.click(); showView('chat'); }
    return;
  }
  if (a === 'open') {
    UI.p.classList.add('on'); UI.fab.style.display = 'none'; UI.title.textContent = agency();
    if (!UI.m.childNodes.length) {
      var c = conv('app'); c.hist.slice(-12).forEach(function (h) { bubble(h.t, h.r === 'u'); });
      if (!c.hist.length) { E(c, 'g', isDayHour(new Date().getHours()) ? DATA.pools.greet_day : DATA.pools.greet_eve).forEach(function (t) { bubble(t); }); bubble(E(c, 'hq', DATA.pools.help_q)[0]); chips(MENU); }
    }
  } else if (a === 'close') { UI.p.classList.remove('on'); UI.fab.style.display = ''; UI.a.classList.remove('on'); }
  else if (a === 'admin') { UI.p.classList.add('on'); UI.fab.style.display = 'none'; adminView('instr'); }
}
function nat() { try { return W.ShamanNative && typeof W.ShamanNative.botSetInstr === 'function' ? W.ShamanNative : null; } catch (e) { return null; } }
function syncNative() { var X = nat(); if (X) { try { X.botSetInstr(S.instr); } catch (e) {} try { if (typeof X.botChoicesSet === 'function') X.botChoicesSet(S.choices !== false); } catch (e) {} } }
function natJSON(fnm, arg) {
  var X = nat(); if (!X) return [];
  try { var r = arg === undefined ? X[fnm]() : X[fnm](arg); return JSON.parse(r || '[]'); } catch (e) { return []; }
}
function dosCard(bd, d, tag) {
  var card = el('div', 'sb-d'), txt = d.ref + ' — ' + d.type + '\n' + Object.keys(d.champs).map(function (k) { return k + ' : ' + d.champs[k]; }).join('\n');
  card.appendChild(el('b', null, d.ref + ' • ' + d.type + ' • ' + new Date(d.date).toLocaleDateString('fr-FR') + (tag ? ' • ' + tag : '')));
  card.appendChild(el('div', null, txt.split('\n').slice(1).join('\n')));
  var cp = el('button', null, 'Copier'); cp.style.marginTop = '6px'; cp.onclick = function () { copy(txt, cp); }; card.appendChild(cp); bd.appendChild(card);
}
/* ================= Consignes : on écrit comme on parle, le système range chaque ligne au bon format dans « Instructions » ================= */
var CONS_KEYS = [
  ['Horaires', 'horaires?|heures? d[’\' ]?ouverture|jours? d[’\' ]?ouverture'],
  ['Adresse', 'adresse|localisation'],
  ['Contact', 'contacts?|t[ée]l[ée]phone|whats ?app|num[ée]ros?|e-?mail|mail'],
  ['Tarifs', 'tarifs?|prix|frais|honoraires'],
  ['Services', 'services?'],
  ['Activité', 'activit[ée]s?'],
  ['Présentation', 'pr[ée]sentation'],
  ['Inscription', 'inscription'],
  ['Offres', 'offres?(?: d[’\' ]emploi)?|postes? disponibles?'],
  ['Agence', 'nom de l[’\' ]agence']
];
var CONS_COND = /^(?:si|quand|lorsqu(?:e|['’])|au cas o[uù]|en cas de|pour la question|question)\b\s*[:,]?\s*(.*)$/i;
var CONS_ASK = /^(?:(?:on|quelqu['’]un|quelqu un|une? personne|la personne|le client|la cliente|un client|une cliente|un candidat|une candidate|les? gens|les clients|les candidats|l['’]utilisateur|il|elle|ils|elles|vous|tu|me|m['’]|te|nous)\s+)+(?:demand\w*|dit|disent|[ée]crit|[ée]crivent|envoie\w*|pose\w*(?: la question)?|r[ée]pond\w*|tape\w*|texte\w*|mentionne\w*|parle\w*(?: de)?)\s*(?:que|de|d['’]|si|la question|le message|le mot|le chiffre|le num[ée]ro|:)?\s*/i;
var CONS_ANS = /(?:\s*[,;:.]\s*|\s+alors\s+|\s+tu\s+|\s+vous\s+)(?:alors\s+)?(?:tu\s+|vous\s+)?(?:r[ée]ponds?|r[ée]pondez|r[ée]pondre|r[ée]ponse|dis|dites|dire|[ée]cris|[ée]crivez|[ée]crire|envoie|envoyez|envoyer|l['’]assistant\s+(?:doit\s+)?(?:r[ée]pond\w*|dit|dire|[ée]crit|[ée]crire)|le bot\s+(?:doit\s+)?(?:r[ée]pond\w*|dit))\b\s*(?:[:\-–—]|que|ceci)?\s*/i;
var CONS_RULE = /^(?:toujours|jamais|ne\s|n['’]|il (?:ne )?(?:faut|fallait)|[ée]vite|interdit|tu (?:dois|ne dois|peux|ne peux)|pense|pr[ée]cise|rappelle|propose|demande|pose|reste|sois|garde|utilise|vouvoie|tutoie)/i;
function consClean(s) { return String(s || '').replace(/^[\s«"“”'’:,;\-–—]+/, '').replace(/[\s»"“”,;]+$/, '').replace(/\s+/g, ' ').trim(); }
function consQ(s) { return consClean(String(s).replace(/=>|->|→|\|\||\?\?/g, ' ')); }
function consAlts(q) {
  var qs = [], re = /[«"“]([^»"”]+)[»"”]/g, m;
  while ((m = re.exec(q))) qs.push(consQ(m[1]));
  if (qs.length < 2) qs = q.split(/\s*[\/|;]\s*/).map(consQ);
  qs = qs.filter(function (x) { return x; });
  if (qs.length < 2 || qs.some(function (x) { return x.split(/\s+/).length > 10; })) return [consQ(q.replace(/^[«"“]|[»"”]$/g, ''))];
  return qs;
}
function consInfo(l) {
  var i, re, m;
  if ((m = l.match(/^(?:(?:l[’'])?agence|notre agence|l[’']entreprise)\s+(?:s[’' ]appelle|se nomme|est)\s+(?:l[’']agence\s+)?(.+)$/i)) && /s[’' ]appelle|se nomme/i.test(l)) return { key: 'Agence', v: consClean(m[1]) };
  for (i = 0; i < CONS_KEYS.length; i++) {
    re = new RegExp('^(?:(?:nos|notre|vos|votre|les|le|la|l[’\'])\\s*)?(?:' + CONS_KEYS[i][1] + ')(?:\\s+(?:de|du) l[’\' ]?(?:agence|entreprise))?\\s*(?:[:=\\-–—]|=>|->|→|\\b(?:sont|est|se trouvent?|:))\\s*(.+)$', 'i');
    if ((m = l.match(re))) return { key: CONS_KEYS[i][0], v: consClean(m[1]) };
  }
  if (/\b(?:ouverts?|ferm[ée]s?|ouvrons|fermons|ouvre|ferme)\b/i.test(l) && /\b(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|jours?|tous les|heures?|h\d*|midi|matin|soir)\b/i.test(l)) return { key: 'Horaires', v: consClean(l) };
  if (/\b(?:se trouve|situ[ée]e?s?|sommes (?:à|au|en|situ)|nous trouvons)\b/i.test(l) && /\b(?:agence|bureau|nous|local)\b/i.test(l)) return { key: 'Adresse', v: consClean(l) };
  return null;
}
/* texte libre → liste d’éléments { kind: 'qa'|'info'|'rule'|'todo', line, label, why, warn } */
function consParse(text) {
  var raw = String(text || '').split(/\r?\n/).map(function (x) { return x.replace(/^\s*(?:[-•*▪◦]|\d{1,2}[.)])\s+/, '').trim(); }).filter(function (x) { return x; });
  var lines = [], i, l;
  for (i = 0; i < raw.length; i++) {
    l = raw[i];
    /* ligne « Réponds : … » qui suit une condition sans réponse */
    if (/^(?:r[ée]ponds?|r[ée]ponse|dis|dire|[ée]cris)\s*[:\-–—]/i.test(l) && lines.length && CONS_COND.test(lines[lines.length - 1]) && !CONS_ANS.test(lines[lines.length - 1])) { lines[lines.length - 1] += ', ' + l; continue; }
    lines.push(l);
  }
  var out = [];
  lines.forEach(function (l) {
    var m, q, a, am, rest, inf;
    function addQA(qq, aa, via) {
      aa = consClean(aa).replace(/\s*\n\s*/g, ' ');
      var alts = consAlts(qq).filter(function (x) { return x; });
      if (!alts.length || aa.length < 2) { out.push({ kind: 'todo', src: l, label: 'À compléter', why: 'Il manque la question ou la réponse. Écrivez par exemple : Si on demande « … », réponds : …' }); return; }
      alts.forEach(function (x) {
        if (typeof toks === 'function' && !toks(x).length) {
          out.push({ kind: 'todo', src: l, label: 'À compléter', why: 'La question « ' + x + ' » ne contient aucun mot précis : l’assistant ne pourrait pas la reconnaître. Ajoutez un mot clé (ex. « Vous êtes situés où à Abidjan ? »). Pour l’adresse, écrivez plutôt : Notre adresse est …' });
          return;
        }
        out.push({ kind: 'qa', q: x, a: aa, line: 'Q: ' + x + ' => ' + aa, label: 'Réponse à un SMS reçu', warn: x.split(/\s+/).length > 10 ? 'Question longue : écrivez-la plus courte, comme les gens l’écrivent.' : '' });
      });
    }
    if ((m = l.match(/^(?:q|question)\s*:\s*(.+?)\s*(?:=>|->|→|\|\||\?\?)\s*(.+)$/i))) return addQA(m[1], m[2]);
    if ((m = l.match(/^consigne\s*:\s*(.+)$/i))) return out.push({ kind: 'rule', line: 'Consigne: ' + consClean(m[1]), label: 'Consigne générale' });
    if ((m = l.match(/^(.{1,160}?)\s*(?:=>|->|→)\s*(.+)$/))) return addQA(m[1].replace(CONS_COND, '$1').replace(CONS_ASK, ''), m[2]);
    if ((m = l.match(CONS_COND))) {
      rest = m[1]; am = rest.match(CONS_ANS);
      if (am) { q = rest.slice(0, am.index).replace(CONS_ASK, ''); a = rest.slice(am.index + am[0].length); return addQA(q, a); }
      return out.push({ kind: 'todo', src: l, label: 'À compléter', why: 'Il manque la réponse. Ajoutez « , réponds : … » à la fin de la phrase.' });
    }
    if ((inf = consInfo(l))) { if (inf.v.length < 2) return out.push({ kind: 'todo', src: l, label: 'À compléter', why: 'Il manque la valeur de « ' + inf.key + ' ».' }); return out.push({ kind: 'info', key: inf.key, v: inf.v, line: inf.key + ': ' + inf.v, label: 'Information de l’agence' }); }
    if ((m = l.match(/^([^:]{2,30}):\s*(.+)$/)) && !/\?/.test(m[1]) && !CONS_RULE.test(m[1])) return out.push({ kind: 'info', key: consClean(m[1]), v: consClean(m[2]), line: consClean(m[1]) + ': ' + consClean(m[2]), label: 'Information de l’agence' });
    if (CONS_RULE.test(l)) return out.push({ kind: 'rule', line: 'Consigne: ' + consClean(l), label: 'Consigne générale' });
    if (/\?\s*$/.test(l)) return out.push({ kind: 'todo', src: l, label: 'À compléter', why: 'Question sans réponse. Écrivez : Si on demande « … », réponds : …' });
    out.push({ kind: 'rule', line: 'Consigne: ' + consClean(l), label: 'Consigne générale' });
  });
  return out;
}

/* Range les éléments dans « Instructions » : réponses types (Q: …), informations (Titre: …) et consignes générales */
function consApply(items) {
  var n = 0;
  items.forEach(function (it) {
    if (it.kind === 'qa') { if (teach(it.q, it.a)) n++; }
    else if (it.kind === 'info') { if (setInfo(it.key, it.v)) n++; }
    else if (it.kind === 'rule') {
      var present = S.instr.split(/\r?\n/).some(function (x) { return norm(x) === norm(it.line); });
      if (!present) { S.instr = S.instr.replace(/\s*$/, '') + '\n' + it.line + '\n'; n++; }
    }
  });
  save(); syncNative();
  try { if (UI && UI.title) UI.title.textContent = agency(); } catch (e) {}
  return n;
}
function consView(bd) {
  var inp = 'width:100%;box-sizing:border-box;padding:9px;border:1.5px solid #B8DCEC;border-radius:8px;font-size:15px;margin:4px 0', items = [];
  bd.appendChild(el('p', null, 'Écrivez vos instructions comme vous parlez, une par ligne. Le système les range lui-même, au bon format, dans l’onglet « Instructions » : vous n’avez rien à formater.'));
  bd.appendChild(el('div', 'sb-d', 'Exemples :\n• Si on demande vos horaires, réponds : Nous recevons tous les jours de 10h à midi.\n• Si on dit bonjour / salut / coucou, réponds : Bonjour, bienvenue. Comment puis-je vous aider ?\n• Si on envoie « c’est combien » ou « quel est le prix », réponds : Le responsable vous donne les tarifs par appel.\n• Notre adresse est : Abidjan, Yopougon, Académie.\n• Ne jamais donner de prix par SMS.'));
  var ta = el('textarea'); ta.placeholder = 'Écrivez ici vos instructions…'; ta.style.cssText = inp + ';height:150px';
  var go = el('button', 'pri', 'Analyser mes instructions'); go.style.marginTop = '6px';
  var res = el('div'); res.style.marginTop = '10px';
  var info = el('div', 'sb-d'); info.style.display = 'none';
  function paint() {
    res.textContent = ''; info.style.display = 'none';
    if (!items.length) return;
    res.appendChild(el('p', null, 'Voici comment le système a compris vos instructions. Retirez (✕) ce qui est faux, puis validez.'));
    items.forEach(function (it, i) {
      var c = el('div', 'sb-d'), b = el('b', null, (it.kind === 'todo' ? '⚠ ' : '✔ ') + it.label);
      c.appendChild(b); c.appendChild(el('div', null, it.kind === 'todo' ? it.src : it.line));
      if (it.kind === 'todo') c.appendChild(el('div', null, it.why)); else if (it.warn) c.appendChild(el('div', null, '⚠ ' + it.warn));
      if (it.kind === 'rule') c.appendChild(el('div', null, 'Règle générale : suivie surtout quand les clés IA (onglet Cours détaillés) sont enregistrées. Pour une réponse précise à un SMS, écrivez : Si on demande … , réponds : …'));
      var x = el('button', null, '✕ Retirer'); x.style.marginTop = '6px'; x.onclick = function () { items.splice(i, 1); paint(); }; c.appendChild(x);
      res.appendChild(c);
    });
    var ok = items.filter(function (it) { return it.kind !== 'todo'; }).length;
    if (ok) {
      var v = el('button', 'pri', '✅ Ranger dans Instructions (' + ok + ')');
      v.onclick = function () {
        var n = consApply(items.filter(function (it) { return it.kind !== 'todo'; }));
        var left = items.filter(function (it) { return it.kind === 'todo'; });
        items = left; ta.value = left.map(function (it) { return it.src; }).join('\n'); paint();
        info.style.display = 'block'; info.textContent = '✔ ' + n + ' ligne(s) rangée(s) dans l’onglet « Instructions » et prises en compte tout de suite par l’assistant.' + (left.length ? ' Les lignes à compléter restent dans la zone d’écriture.' : '');
      };
      res.appendChild(v);
      var vi = el('button', null, 'Voir l’onglet Instructions'); vi.style.marginLeft = '6px'; vi.onclick = function () { adminView('instr'); }; res.appendChild(vi);
    }
  }
  go.onclick = function () { items = consParse(ta.value); if (!items.length) { res.textContent = ''; res.appendChild(el('p', null, 'Rien à analyser : écrivez d’abord vos instructions.')); return; } paint(); };
  bd.appendChild(ta); bd.appendChild(go); bd.appendChild(res); bd.appendChild(info);
  /* test immédiat : écrire un SMS reçu et voir la réponse exacte de l’assistant */
  bd.appendChild(el('p', null, 'Tester : écrivez un SMS reçu et vérifiez la réponse.'));
  var ti = el('input'); ti.type = 'text'; ti.placeholder = 'Ex. : vous êtes où ?'; ti.style.cssText = inp;
  var tb = el('button', null, 'Tester la réponse'), to = el('div', 'sb-d'); tb.style.marginTop = '6px'; to.style.marginTop = '8px';
  tb.onclick = function () {
    var X = nat(), t = ti.value.trim(); if (!t) return;
    if (X && typeof X.botTest === 'function') { try { to.textContent = X.botTest(t) || '(aucune réponse)'; } catch (e) { to.textContent = 'Erreur de test'; } return; }
    delete S.convs['c:cons-test'];
    reply('cons-test', t).then(function (x) { to.textContent = x.m.join('\n') || '(aucune réponse)'; });
  };
  bd.appendChild(ti); bd.appendChild(tb); bd.appendChild(to);
}

function adminView(tab) {
  if (EMB && tab === 'gen') {
    Object.keys(UI.seg).forEach(function (k) { UI.seg[k].b.className = (k === tab) ? 'on' : ''; });
    genRoot(UI.a); refreshSeg(); return;
  }
  if (EMB && tab === 'conv') {
    Object.keys(UI.seg).forEach(function (k) { UI.seg[k].b.className = (k === tab) ? 'on' : ''; });
    convRoot(UI.a); refreshSeg(); return;
  }
  convStop();
  var A = UI.a; A.textContent = ''; A.classList.add('on');
  var tb = el('div', 'tb'), bd = el('div', 'bd'), nd = natJSON('botDossiers'), unk = unknownList();
  if (EMB) Object.keys(UI.seg).forEach(function (k) { UI.seg[k].b.className = (k === tab) ? 'on' : ''; });
  [['instr', 'Instructions'], ['cons', '✍ Consignes'], ['dos', 'Dossiers (' + (S.dossiers.length + nd.length) + ')'], ['learn', 'À apprendre (' + learnCount() + ')'], ['brain', 'Cours détaillés']].forEach(function (t) {
    var b = el('button', tab === t[0] ? 'on' : '', t[1]); b.onclick = function () { adminView(t[0]); }; tb.appendChild(b);
  });
  var cl = el('button', null, 'Fermer'); cl.style.marginLeft = 'auto'; cl.onclick = function () { A.classList.remove('on'); }; tb.appendChild(cl);
  if (tab === 'instr') {
    bd.appendChild(el('p', null, 'Écrivez ici ce que l’assistant doit savoir : une information par ligne (Titre: valeur). Pour une question précise : Q: question => réponse. Ce que l’assistant ne sait pas arrive dans « À apprendre » : vos réponses s’ajoutent ici.'));
    var ta = el('textarea'); ta.value = S.instr; bd.appendChild(ta);
    var sv = el('button', 'pri', 'Enregistrer'); sv.style.marginTop = '8px'; sv.onclick = function () { S.instr = ta.value; save(); syncNative(); UI.title.textContent = agency(); sv.textContent = 'Enregistré ✓'; };
    var rs = el('button', null, 'Remettre par défaut'); rs.style.cssText = 'margin:8px 0 0 8px'; rs.onclick = function () { ta.value = DEFAULT_INSTR; };
    bd.appendChild(sv); bd.appendChild(rs);
    var rg = el('button', null, '📖 Règles complètes'); rg.style.cssText = 'margin:8px 0 0 8px';
    var rbox = el('textarea'); rbox.readOnly = true; rbox.style.cssText = 'display:none;height:320px;margin-top:8px';
    var fillRules = function () { rbox.value = W.SHAMAN_REGLES || 'Le texte complet des règles n’est pas chargé (fichier shaman-regles.js).'; };
    rg.onclick = function () {
      var on = rbox.style.display === 'none'; rbox.style.display = on ? 'block' : 'none'; rg.textContent = on ? '📖 Masquer les règles' : '📖 Règles complètes';
      if (!on) return;
      if (W.SHAMAN_REGLES) { fillRules(); return; }
      rbox.value = 'Chargement…';
      var sc = D.createElement('script'); sc.src = 'shaman-regles.js'; sc.onload = fillRules; sc.onerror = fillRules; D.head.appendChild(sc);
    };
    bd.appendChild(rg); bd.appendChild(rbox);
    var lc = el('label'); lc.style.cssText = 'display:block;margin:16px 0 4px'; var cc = el('input'); cc.type = 'checkbox'; cc.checked = S.choices !== false;
    cc.onchange = function () { S.choices = cc.checked; save(); syncNative(); };
    lc.appendChild(cc); lc.appendChild(D.createTextNode(' Proposer des choix numérotés (1_, 2_, 3_…) pour certaines questions du dossier. Décochez pour que l’assistant pose la question et laisse la personne répondre librement.')); bd.appendChild(lc);
    var X = nat();
    if (X && typeof X.botSmsGet === 'function') {
      bd.appendChild(el('p', null, 'L’interrupteur « 🤖 Assistant virtuel » est en haut de cet onglet : activé, l’assistant répond aux SMS reçus et aux appels manqués et continue la conversation ; désactivé, il ne répond plus à personne.'));
      var ti = el('input'); ti.type = 'text'; ti.placeholder = 'Tester : écrivez un SMS reçu'; ti.style.cssText = 'width:100%;box-sizing:border-box;padding:10px;border:1.5px solid #B8DCEC;border-radius:8px;font-size:15px';
      var tbn = el('button', null, 'Tester la réponse SMS'); tbn.style.marginTop = '6px'; var tout = el('div', 'sb-d'); tout.style.marginTop = '8px';
      tbn.onclick = function () { try { tout.textContent = X.botTest(ti.value) || '(aucune réponse)'; } catch (e) { tout.textContent = 'Erreur de test'; } };
      bd.appendChild(ti); bd.appendChild(tbn); bd.appendChild(tout);
    }
  } else if (tab === 'cons') {
    consView(bd);
  } else if (tab === 'dos') {
    if (!S.dossiers.length && !nd.length) bd.appendChild(el('p', null, 'Aucun dossier pour le moment.'));
    S.dossiers.forEach(function (d) { dosCard(bd, d, ''); });
    nd.forEach(function (d) { dosCard(bd, d, 'SMS'); });
    if (S.dossiers.length) { var all = el('button', 'pri', 'Copier tous les dossiers'); all.onclick = function () { copy(JSON.stringify(S.dossiers.concat(nd), null, 1), all); }; bd.appendChild(all); }
  } else if (tab === 'brain') {
    var Z = null; try { Z = (W.ShamanNative && W.ShamanNative.llmStatus) ? W.ShamanNative : null; } catch (e) { Z = null; }
    bd.appendChild(el('p', null, 'Facultatif. Pour que l’assistant rédige des cours détaillés sur toutes les matières, enregistrez jusqu’à 4 clés API GRATUITES (sans carte bancaire) de services différents : Google Gemini (aistudio.google.com/apikey, clé AIza…), Groq (console.groq.com/keys, clé gsk_…), OpenRouter (openrouter.ai/keys, clé sk-or-…), GitHub Models (github.com/settings/personal-access-tokens, permission Models en lecture, clé github_pat_…) et Cerebras (cloud.cerebras.ai, clé csk-…). L’assistant les utilise à tour de rôle et passe tout seul à la suivante si l’une est saturée ou refusée. Une clé Claude (sk-ant-…) fonctionne aussi mais elle est payante. Les clés restent sur ce téléphone ; seule la demande de cours est envoyée au service, jamais les SMS. Sans clé, l’assistant donne seulement le plan du cours, hors-ligne.'));
    if (!Z) { bd.appendChild(el('p', null, 'Cette fonction est disponible dans l’application Android.')); }
    else {
      var stt = {}; try { stt = JSON.parse(Z.llmStatus() || '{}'); } catch (e) { stt = {}; }
      var inf = el('div', 'sb-d', stt.configured ? ((stt.nb | 0) + ' clé(s) enregistrée(s) • cours détaillés aujourd’hui : ' + (stt.aujourdhui | 0) + ' sur ' + (stt.limite | 0)) : 'Aucune clé enregistrée : l’assistant donne seulement le plan des cours, hors-ligne.');
      var inpS = 'width:100%;box-sizing:border-box;padding:10px;border:1.5px solid #B8DCEC;border-radius:8px;font-size:15px;margin:6px 0';
      var cles = stt.cles || [];
      var champs = [];
      var msg = el('div', 'sb-d'); msg.style.marginTop = '8px';
      bd.appendChild(inf);
      [0, 1, 2, 3].forEach(function (n) {
        var c = cles[n] || {};
        var lab = el('div', 'sb-d', 'Clé n°' + (n + 1) + ' : ' + (c.apercu ? ('✓ ' + (c.service || '') + ' (' + c.apercu + ')' + (c.attente ? ' • en pause quelques minutes' : '')) : 'vide'));
        lab.style.marginTop = '10px';
        var ki = el('input'); ki.type = 'password'; ki.placeholder = c.apercu ? 'Coller une nouvelle clé pour la remplacer' : 'Coller la clé n°' + (n + 1) + ' (gsk_…, sk-or-…, github_pat_…, AIza…, csk-…)'; ki.setAttribute('autocomplete', 'off'); ki.style.cssText = inpS;
        champs.push(ki);
        bd.appendChild(lab); bd.appendChild(ki);
        if (c.apercu) {
          var bx = el('button', null, 'Supprimer la clé n°' + (n + 1));
          bx.onclick = function () { var v = ['', '', '', '']; v[n] = '-'; try { Z.llmConfig(v.join('\n'), ''); } catch (e) {} adminView('brain'); };
          bd.appendChild(bx);
        }
      });
      var b1 = el('button', 'pri', 'Enregistrer'), b2 = el('button', null, 'Tester les clés'), b3 = el('button', null, 'Tout supprimer');
      b1.style.marginTop = '10px'; b2.style.marginLeft = '6px'; b2.style.marginTop = '10px'; b3.style.marginLeft = '6px'; b3.style.marginTop = '10px';
      b1.onclick = function () {
        var v = champs.map(function (x) { return x.value.trim(); });
        for (var q = 0; q < v.length; q++) { if (v[q] && v[q].split(/\s+/)[0].length < 20) { msg.textContent = 'La clé n°' + (q + 1) + ' semble incomplète : collez la clé entière.'; return; } }
        try { Z.llmConfig(v.join('\n'), ''); } catch (e) {}
        adminView('brain');
      };
      b2.onclick = function () {
        msg.textContent = 'Test en cours…';
        nativeAsync(function (id) { Z.llmTestAsync(id); }, function (j) { var o = null; try { o = JSON.parse(j); } catch (e) {} msg.textContent = (o && o.ok ? 'Connexion réussie ✓' : 'Échec : ' + ((o && o.err) || 'pas de réponse')) + (o && o.detail ? ' — ' + o.detail : ''); }, 120000);
      };
      b3.onclick = function () { try { Z.llmClear(); } catch (e) {} adminView('brain'); };
      bd.appendChild(b1); bd.appendChild(b2); bd.appendChild(b3); bd.appendChild(msg);
    }
  } else {
    learnView(bd);
  }
  if (!EMB) A.appendChild(tb);
  A.appendChild(bd);
  if (EMB) refreshSeg();
}

/* ---- mode « onglet de l’application » : le chat vit dans un onglet, avec son espace admin toujours visible ---- */
var EMB = false;
function rawUnknown() { return Object.keys(S.unknown).map(function (k) { return S.unknown[k]; }).concat(natJSON('botUnknown')); }
/* Tout ce que l’assistant ne sait pas : { infos : informations absentes des instructions, qs : SMS et questions sans réponse } */
function learnItems() {
  var seen = {}, qs = [], inf = {}, infos = [];
  rawUnknown().forEach(function (u) {
    if (!u || !u.q) return;
    if (u.k === 'info') {
      if (infoPresent(u.key)) return;
      var f = inf[u.key];
      if (f) { f.n += u.n || 1; if ((u.t || 0) > f.t) { f.t = u.t || 0; f.q = u.q; } }
      else { f = inf[u.key] = { key: u.key, n: u.n || 1, t: u.t || 0, q: u.q }; infos.push(f); }
      return;
    }
    var k = ukey(u.q); if (seen[k]) return; seen[k] = 1; qs.push(u);
  });
  CORE_INFO.forEach(function (ci) { if (!inf[ci[0]] && !infoPresent(ci[0]) && !(S.skipInfo && S.skipInfo[ci[0]])) infos.push({ key: ci[0], n: 0, t: 0, q: '', hint: ci[1] }); });
  infos.sort(function (a, b) { return b.n - a.n; });
  qs.sort(function (a, b) { return (b.m || 0) - (a.m || 0) || b.n - a.n; });
  return { infos: infos, qs: qs };
}
function learnCount() { var L = learnItems(); return L.infos.length + L.qs.length; }
function unknownList() { return learnItems().qs; }
function forgetId(id) { var Y = nat(); if (Y) { try { Y.botForget(id); } catch (e) {} } }
function learnView(bd) {
  var L = learnItems(), box = 'width:100%;box-sizing:border-box;padding:9px;border:1.5px solid #B8DCEC;border-radius:8px;font-size:15px;margin:4px 0', hd = 'margin:16px 0 6px;font-size:15px';
  var top = Object.keys(S.st.top).sort(function (a, b) { return S.st.top[b] - S.st.top[a]; }).slice(0, 3).map(function (k) { return k.replace(/_/g, ' '); });
  bd.appendChild(el('p', null, 'Ici arrivent les informations qui manquent à l’assistant (horaires, adresse, tarifs…), les SMS auxquels il n’a pas su répondre et les SMS que vous choisissez dans 📨 Conversations (bouton 🧠). Répondez : l’assistant l’ajoute à ses instructions et s’en sert dès le SMS suivant.'));
  bd.appendChild(el('p', 'cv-hint', 'Messages traités : ' + S.st.n + (top.length ? ' • Sujets les plus abordés : ' + top.join(', ') : '') + '.'));
  /* 1. informations manquantes */
  var h1 = el('b', null, 'Informations à renseigner (' + L.infos.length + ')'); h1.style.cssText = 'display:block;' + hd; bd.appendChild(h1);
  if (!L.infos.length) bd.appendChild(el('p', null, 'Rien ne manque pour le moment.'));
  L.infos.forEach(function (f) {
    var card = el('div', 'sb-d'); card.appendChild(el('b', null, f.key + (f.n ? '  (demandé ×' + f.n + ')' : '')));
    if (f.q) card.appendChild(el('div', null, 'Dernier SMS : « ' + f.q + ' »')); else if (f.hint) card.appendChild(el('div', null, f.hint));
    var ans = el('input'); ans.type = 'text'; ans.placeholder = 'Écrivez l’information…'; ans.style.cssText = box;
    var ok = el('button', 'pri', 'Enregistrer'), no_ = el('button', null, 'Ignorer'); no_.style.marginLeft = '6px';
    ok.onclick = function () { if (setInfo(f.key, ans.value)) { forgetId('i:' + f.key); syncNative(); adminView('learn'); } else ans.focus(); };
    no_.onclick = function () { S.skipInfo = S.skipInfo || {}; S.skipInfo[f.key] = 1; delete S.unknown['i:' + f.key]; forgetId('i:' + f.key); save(); adminView('learn'); };
    card.appendChild(ans); card.appendChild(ok); card.appendChild(no_); bd.appendChild(card);
  });
  /* 2. SMS et questions */
  var h2 = el('b', null, 'SMS et questions à apprendre (' + L.qs.length + ')'); h2.style.cssText = 'display:block;' + hd; bd.appendChild(h2);
  if (!L.qs.length) bd.appendChild(el('p', null, 'Aucun SMS à apprendre pour le moment.'));
  L.qs.slice(0, 60).forEach(function (u) {
    var card = el('div', 'sb-d'); card.appendChild(el('b', null, u.q + (u.n > 1 ? '  (×' + u.n + ')' : '')));
    card.appendChild(el('div', null, (u.m ? '✋ Choisi par vous' : '🤖 L’assistant n’a pas su répondre')));
    var ans = el('input'); ans.type = 'text'; ans.placeholder = 'Votre réponse…'; ans.style.cssText = box;
    var ok = el('button', 'pri', 'Apprendre'), no_ = el('button', null, 'Ignorer'); no_.style.marginLeft = '6px';
    var forget = function () { delete S.unknown[ukey(u.q)]; forgetId(u.id || u.q); save(); };
    ok.onclick = function () { if (teach(u.q, ans.value)) { syncNative(); forget(); adminView('learn'); } else ans.focus(); };
    no_.onclick = function () { forget(); adminView('learn'); };
    card.appendChild(ans); card.appendChild(ok); card.appendChild(no_); bd.appendChild(card);
  });
  /* 3. ajout à la main */
  var h3 = el('b', null, 'Ajouter des SMS à la main'); h3.style.cssText = 'display:block;' + hd; bd.appendChild(h3);
  var ta = el('textarea'); ta.placeholder = 'Collez un ou plusieurs SMS (un par ligne)'; ta.style.cssText = 'height:84px';
  var ad = el('button', null, 'Ajouter à « À apprendre »'); ad.style.marginTop = '6px';
  ad.onclick = function () { if (learnAdd(ta.value.split(/\r?\n/))) adminView('learn'); else ta.focus(); };
  bd.appendChild(ta); bd.appendChild(ad);
}
function refreshSeg() {
  if (!EMB || !UI.seg) return;
  UI.seg.dos.b.textContent = '📁 Dossiers (' + (S.dossiers.length + natJSON('botDossiers').length) + ')';
  UI.seg.learn.b.textContent = '🧠 À apprendre (' + learnCount() + ')';
  var X = natConv();
  if (X && UI.seg.conv) {
    var nu = 0; try { nu = X.chatUnread() | 0; } catch (e) {}
    UI.seg.conv.b.textContent = '📨 Conversations' + (nu > 0 ? ' • ' + nu + ' non lu' + (nu > 1 ? 's' : '') : '');
  }
}
function showView(v) {
  if (!EMB) return;
  Object.keys(UI.seg).forEach(function (k) { UI.seg[k].b.className = (k === v) ? 'on' : ''; });
  if (v === 'chat') { convStop(); UI.a.classList.remove('on'); UI.m.scrollTop = UI.m.scrollHeight; refreshSeg(); } else { voxStop(); adminView(v); }
}
function greetInto(c) {
  var hr = new Date().getHours();
  E(c, 'g', isDayHour(hr) ? DATA.pools.greet_day : DATA.pools.greet_eve).forEach(function (t) { bubble(t); });
  bubble(E(c, 'hq', DATA.pools.help_q)[0]); chips(MENU);
}
/* ---- Interrupteur de l'assistant virtuel (en haut de l'onglet Assistant) ---- */
var SW = { paint: null };
function assistantSwitch() {
  var X = nat();
  if (!X || typeof X.botSmsGet !== 'function' || typeof X.botSmsSet !== 'function') return null;
  var card = el('div', 'sb-sw'), row = el('label', 'sb-sw-row'), cb = el('input'), tx = el('span', null, '🤖 Assistant virtuel : répondre aux SMS et aux appels manqués');
  var st = el('div', 'sb-sw-s'), pb = el('button', 'sb-sw-p', '🔓 Autoriser les SMS et les appels'); cb.type = 'checkbox';
  row.appendChild(cb); row.appendChild(tx); card.appendChild(row); card.appendChild(st); card.appendChild(pb);
  var paint = function () {
    var on = false; try { on = !!X.botSmsGet(); } catch (e) {}
    var perm = true; if (typeof X.assistantPerm === 'function') { try { perm = !!X.assistantPerm(false); } catch (e) { perm = true; } }
    cb.checked = on; card.className = 'sb-sw' + (on ? ' on' : '');
    if (!on) st.textContent = '⏸ DÉSACTIVÉ : l’assistant ne répond à aucun SMS reçu ni à aucun appel non répondu.';
    else if (!perm) st.textContent = '⚠ ACTIVÉ, mais il manque des autorisations (SMS, téléphone, journal d’appels) : touchez le bouton ci-dessous.';
    else st.textContent = '✅ ACTIVÉ : il répond à toute personne qui vous écrit par SMS. Après un appel non répondu, il envoie le premier message, puis continue la conversation si la personne répond. Chaque réponse est un vrai SMS (du crédit est consommé). Indépendant des réponses automatiques et du robot d’envoi.';
    pb.style.display = (on && !perm) ? 'inline-block' : 'none';
  };
  cb.onchange = function () {
    try { X.botSmsSet(cb.checked); } catch (e) {}
    if (cb.checked && typeof X.assistantPerm === 'function') { try { X.assistantPerm(true); } catch (e) {} }
    paint(); try { if (typeof paintList === 'function' && CV.body && !CV.tail) paintList(true); } catch (e) {}
  };
  pb.onclick = function () { try { X.assistantPerm(true); } catch (e) {} setTimeout(paint, 1500); };
  SW.paint = paint; paint();
  return card;
}
function buildEmbed(host) {
  EMB = true; UI.title = el('b'); UI.seg = {};
  var root = el('div', 'sb-emb'), seg = el('div', 'sb-seg'), box = el('div', 'sb-box');
  var segs = [['chat', '💬 Discussion'], ['instr', '⚙ Instructions'], ['cons', '✍ Consignes'], ['dos', '📁 Dossiers'], ['learn', '🧠 À apprendre'], ['brain', '🎓 Cours détaillés']];
  if (natConv()) segs.unshift(['conv', '📨 Conversations']);
  if (natGen()) segs.splice(natConv() ? 1 : 0, 0, ['gen', '🧬 Génome']);
  segs.forEach(function (t) {
    var b = el('button', t[0] === 'chat' ? 'on' : '', t[1]); b.setAttribute('data-v', t[0]); b.onclick = function () { showView(t[0]); }; seg.appendChild(b); UI.seg[t[0]] = { b: b };
  });
  /* raccourci vers l'onglet « Vocal & Son » */
  var vb = el('button', '', '🎙️ Vocal & Son'); vb.onclick = function () { var t = D.querySelector('[data-tab="vocal"]'); if (t) { t.click(); t.scrollIntoView({ block: 'center', inline: 'center' }); } };
  seg.insertBefore(vb, seg.firstChild);
  var hd = el('div', 'sb-eh'), hav = el('div', 'sb-av', 'S'), htt = el('div', 'sb-t'), hst = el('span');
  htt.appendChild(el('b', null, 'Assistant SHAMAN')); hst.appendChild(el('i', 'sb-dot')); hst.appendChild(D.createTextNode('En ligne · répond tout de suite')); htt.appendChild(hst);
  UI.vx = el('button'); UI.vx.onclick = toggleVox;
  UI.fx = el('button', 'sb-x sb-fx', '⛶'); UI.fx.setAttribute('aria-label', 'Plein écran'); UI.fx.onclick = function () { setFull(true); };
  UI.xx = el('button', 'sb-x sb-xx', '✕'); UI.xx.setAttribute('aria-label', 'Quitter le plein écran'); UI.xx.onclick = function () { setFull(false); };
  hd.appendChild(hav); hd.appendChild(htt); hd.appendChild(UI.vx); hd.appendChild(UI.fx); hd.appendChild(UI.xx);
  UI.m = el('div'); UI.m.id = 'sb-m'; UI.m.setAttribute('aria-live', 'polite');
  UI.c = el('div'); UI.c.id = 'sb-c';
  var f = el('div', 'sb-i'); UI.in = el('input'); UI.in.type = 'text'; UI.in.placeholder = 'Écrivez votre message…'; UI.in.setAttribute('enterkeyhint', 'send');
  var sd = el('button', null, '➤'); sd.setAttribute('aria-label', 'Envoyer'); f.appendChild(UI.in); f.appendChild(sd);
  UI.a = el('div'); UI.a.id = 'sb-a';
  var main = el('div', 'sb-main'); main.appendChild(UI.m); main.appendChild(UI.c); main.appendChild(f); main.appendChild(UI.a);
  box.appendChild(hd); box.appendChild(main);
  UI.box = box;
  var swc = assistantSwitch(); if (swc) root.appendChild(swc);
  root.appendChild(seg); root.appendChild(box); host.appendChild(root);
  var go = function () { var v = UI.in.value.trim(); if (v) { UI.in.value = ''; say(v); } };
  sd.onclick = go; UI.in.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } };
  var c = conv('app');
  if (c.hist.length) c.hist.slice(-12).forEach(function (h) { bubble(h.t, h.r === 'u'); }); else greetInto(c);
  refreshSeg();
  var tb = D.querySelector('[data-tab="assistant"]');
  if (tb) tb.addEventListener('click', function () { setTimeout(function () { UI.m.scrollTop = UI.m.scrollHeight; refreshSeg(); if (SW.paint) SW.paint(); }, 60); });
  D.querySelectorAll('.tab-btn').forEach(function (bt) { bt.addEventListener('click', function () { D.body.classList.toggle('sb-on', bt.getAttribute('data-tab') === 'assistant'); if (bt.getAttribute('data-tab') !== 'assistant') { voxStop(); setFull(false); } }); });
  paintVox(); try { var vX = nat(); if (vX && typeof vX.ttsStatus === 'function') vX.ttsStatus(); } catch (e) {}
  D.addEventListener('visibilitychange', function () { if (D.hidden) voxStop(); });
  if (W.location && W.location.hash === '#assistant' && tb) tb.click();
  if (natConv() && typeof setInterval === 'function') { badge(); setInterval(badge, 8000); }
}

/* ---- onglet « Conversations » : ce que le chatbot a dit à chaque numéro, et possibilité de répondre soi-même ---- */
var CV = { A: null, body: null, tail: null, sig: '', timer: null, inp: null, msgs: null, title: null, tg: null, state: null, err: null, errT: null, bot: true, busy: false, blk: null, num: '', forceBlk: false };
function natConv() { var X = nat(); return X && typeof X.chatList === 'function' ? X : null; }
/* ---- onglet « 🧬 Génome » : la couleur cumulée de chaque interlocuteur, remise à jour toutes les 3 secondes ---- */
var GN = { A: null, body: null, sig: '', timer: null, clockT: null, clock: null, open: {}, names: {}, namesT: 0, sel: null, det: true, journal: [], prev: {}, seeded: false };
function natGen() { var X = nat(); return X && typeof X.genomeList === 'function' ? X : null; }
function genStart() { convStop(); if (UI.box) UI.box.classList.add('sb-tall'); GN.timer = setInterval(genTick, 3000); GN.clockT = setInterval(genHorloge, 1000); }
function genTick() { if (!GN.A || !GN.A.offsetParent) return; genPaint(false); }
function genRoot(A) {
  GN.A = A; A.textContent = ''; A.classList.add('on'); GN.sig = '';
  if (!natGen()) {
    var bd0 = el('div', 'bd'); bd0.appendChild(el('p', null, 'Cette fonction est disponible dans l’application Android SHAMAN SMS.')); A.appendChild(bd0); return;
  }
  GN.body = el('div', 'bd'); A.appendChild(GN.body);
  genStart(); genPaint(true);
}
function genNames(X) {
  if (GN.names && Date.now() - GN.namesT < 30000) return GN.names;
  var m = {};
  if (typeof X.chatList === 'function') {
    try { pj(X.chatList() || '[]', []).forEach(function (r) { if (r && r.tail) m[r.tail] = { name: r.name || '', num: r.num || '' }; }); } catch (e) {}
  }
  GN.names = m; GN.namesT = Date.now(); return m;
}
function f2(x) { return (Number(x) || 0).toFixed(2).replace('.', ','); }
function d2(x) { return (Number(x) || 0).toFixed(2); }
function hms(d) { d = d || new Date(); return two(d.getHours()) + ':' + two(d.getMinutes()) + ':' + two(d.getSeconds()); }
function genHorloge() {
  if (!GN.clock || !GN.A || !GN.A.offsetParent) return;
  var d = new Date(), j = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var m = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  GN.clock.textContent = '🕒 ' + j[d.getUTCDay()].charAt(0).toUpperCase() + j[d.getUTCDay()].slice(1) + ' ' + d.getUTCDate() + ' ' + m[d.getUTCMonth()] + ' ' + d.getUTCFullYear() +
    ' — ' + two(d.getUTCHours()) + ':' + two(d.getUTCMinutes()) + ':' + two(d.getUTCSeconds()) + ' (heure d’Abidjan)';
}
function genNom(g, nm) { return g.cle === '00000000' ? '🧪 Conversation de test' : ((nm && nm.name) || (nm && nm.num) || ('…' + g.cle)); }
/* gènes signés (-1 à +1) fournis par l'appli ; avec une ancienne version de l'appli, on les déduit des jauges (0 à 1) */
function genAdn(g) {
  if (g.adn && g.adn.length) return g.adn;
  return (g.jauges || []).map(function (j) { return { n: j.n, v: 2 * (j.v || 0) - 1, t: j.t || '' }; });
}
/* journal des mutations : une ligne à chaque SMS reçu qui fait bouger le génome (comparaison entre deux lectures) */
function genSuivre(rows, names) {
  var h = hms(), seed = 0;
  rows.forEach(function (g) {
    var nom = genNom(g, names[g.cle]), avant = GN.prev[g.cle], adn = genAdn(g);
    if (!avant) {
      if (!GN.seeded) { if (seed++ < 5) GN.journal.push(h + ' · Génome lu : ' + nom + ', génération ' + g.messages + (g.dernier ? ' (dernier SMS ' + shortT(g.dernier) + ')' : '') + '.'); }
      else GN.journal.push(h + ' · Mutation : nouvel interlocuteur ' + nom + ', génération ' + g.messages + '.');
    } else if (g.messages > avant.m) {
      var ch = [];
      adn.forEach(function (a) { var o = avant.v[a.n]; if (o != null && Math.abs(a.v - o) >= 0.005) ch.push({ d: Math.abs(a.v - o), t: a.n + ' ' + d2(o) + ' → ' + d2(a.v) }); });
      ch.sort(function (x, y) { return y.d - x.d; });
      GN.journal.push(h + ' · Mutation : génération ' + g.messages + ', ' + nom + (ch.length
        ? ' — ' + ch.slice(0, 4).map(function (c) { return c.t; }).join(' ; ') + (ch.length > 4 ? ' ; +' + (ch.length - 4) + ' autre(s)' : '')
        : ' — aucun gène ne bouge (SMS dans la même couleur).'));
    } else if ((g.reponses | 0) > avant.r) {
      GN.journal.push(h + ' · Fusion : ' + nom + ', réponse n°' + (g.reponses | 0) + ' de l’assistant mesurée.');
    }
    var v = {}; adn.forEach(function (a) { v[a.n] = a.v; });
    GN.prev[g.cle] = { m: g.messages, r: g.reponses | 0, v: v };
  });
  GN.seeded = true;
  while (GN.journal.length > 40) GN.journal.shift();
}
function genPaint(force) {
  var X = natGen(); if (!X || !GN.body) return;
  var raw = '[]'; try { raw = X.genomeList() || '[]'; } catch (e) {}
  var names = genNames(X), rows = pj(raw, []);
  genSuivre(rows, names);
  var sig = raw + '|' + (GN.sel || '') + '|' + Object.keys(names).length + '|' + GN.journal.length;
  if (!force && sig === GN.sig) return;
  GN.sig = sig;
  var bd = GN.body, keep = bd.scrollTop, g = null, i;
  bd.textContent = '';
  for (i = 0; i < rows.length; i++) { if (rows[i].cle === GN.sel) g = rows[i]; }
  if (!g && rows.length) { g = rows[0]; GN.sel = g.cle; }

  bd.appendChild(el('p', 'cv-hint', 'Le génome est l’ADN de conversation de chaque interlocuteur : sa façon d’écrire, son ton, ses sujets, ce qui se joue pour lui. Chaque barre est un gène entre −1 et +1 (vert : tendance positive, rouge : tendance inverse). Il se met à jour dès qu’un SMS arrive, et l’assistant s’en sert pour que ses réponses prennent la même couleur, comme un caméléon.'));

  /* carte 1 : état en direct */
  var c1 = el('div', 'gn2-card');
  c1.appendChild(el('div', 'gn2-eyebrow', '🧬 Génome conversationnel'));
  if (!g) {
    c1.appendChild(el('div', 'gn2-big', 'Aucun génome pour le moment'));
    c1.appendChild(el('div', 'gn2-dim', 'Il se forme dès le premier SMS reçu (le bouton « Tester » de l’assistant en crée aussi un).'));
  } else {
    c1.appendChild(el('div', 'gn2-big', 'Dernier SMS reçu : ' + genNom(rows[0], names[rows[0].cle]) + (rows[0].dernier ? ' — ' + shortT(rows[0].dernier) : '')));
    GN.clock = el('div', 'gn2-line'); c1.appendChild(GN.clock); genHorloge();
    c1.appendChild(el('div', 'gn2-line', '✅ Mis à jour en direct : chaque SMS reçu modifie le génome tout de suite'));
    var total = 0; rows.forEach(function (r) { total += (r.messages | 0); });
    c1.appendChild(el('div', 'gn2-line', total + ' SMS lu(s) · ' + rows.length + ' interlocuteur(s) · génération ' + g.messages));
  }
  bd.appendChild(c1);

  /* carte 2 : gènes, comme « Génomes et mutations » du moteur jumeau */
  var c2 = el('details', 'gn2-card'), sm = el('summary', null, '🧬 Génomes et mutations');
  c2.open = GN.det !== false; c2.ontoggle = function () { GN.det = c2.open; };
  c2.appendChild(sm);
  if (rows.length > 1) {
    var chips = el('div', 'gn2-chips');
    rows.slice(0, 12).forEach(function (r) {
      var b = el('button', 'gn2-chip' + (r.cle === GN.sel ? ' on' : ''), genNom(r, names[r.cle]));
      b.onclick = function () { GN.sel = r.cle; genPaint(true); }; chips.appendChild(b);
    });
    c2.appendChild(chips);
  }
  if (!g) {
    c2.appendChild(el('div', 'gn2-dim', 'Aucun génome pour l’instant.'));
  } else {
    var adn = genAdn(g), fus = null;
    adn.forEach(function (a) { if (/^Fusion/.test(a.n)) fus = a; });
    var hd = el('div', 'gn2-line'), hb = el('b', null, 'Génome de ' + genNom(g, names[g.cle]));
    hd.appendChild(hb);
    hd.appendChild(D.createTextNode(' (génération ' + g.messages + (g.dernier ? ', dernier SMS ' + shortT(g.dernier) : '') + (fus ? ', fusion de l’assistant ' + f2(fus.v) : '') + ')'));
    c2.appendChild(hd);
    if (g.fil) c2.appendChild(el('div', 'gn2-dim', g.fil));
    adn.forEach(function (a) {
      var row = el('div', 'gn2-gene'), tr = el('div', 'gn2-track'), fl = el('div', 'gn2-fill');
      row.appendChild(D.createTextNode(a.n + ' : ')); row.appendChild(el('b', null, f2(a.v)));
      if (a.t) row.appendChild(el('small', null, ' · ' + a.t));
      fl.style.width = Math.min(100, Math.abs(a.v) * 100) + '%'; fl.style.background = a.v >= 0 ? '#2E9E5B' : '#D9534F';
      tr.appendChild(fl); row.appendChild(tr); c2.appendChild(row);
    });
    var now = Date.now(), recents = 0; rows.forEach(function (r) { if (r.dernier && now - r.dernier < 3600000) recents++; });
    c2.appendChild(el('div', 'gn2-dim', 'Population : ' + rows.length + ' génome(s) · ' + recents + ' mis à jour dans la dernière heure.'));
  }
  var bt = el('div', 'gn2-btns'), b1 = el('button', 'gn2-btn', 'Actualiser maintenant');
  b1.onclick = function () { GN.names = null; genPaint(true); try { flash('Génomes relus.'); } catch (e) {} };
  bt.appendChild(b1);
  if (typeof X.genomeReset === 'function') {
    var b2 = el('button', 'gn2-btn', 'Repartir de zéro');
    b2.onclick = function () {
      if (!W.confirm('Effacer le génome de tous les interlocuteurs ? Chaque génome se reformera au fil des prochains SMS reçus. Les conversations elles-mêmes ne sont pas touchées.')) return;
      var ok = false; try { ok = !!X.genomeReset(); } catch (e) {}
      GN.prev = {}; GN.sel = null; GN.seeded = false;
      GN.journal = [hms() + ' · ' + (ok ? 'Génomes effacés : on repart de zéro.' : 'Effacement impossible pour le moment.')];
      genPaint(true);
    };
    bt.appendChild(b2);
  }
  c2.appendChild(bt);
  if (GN.journal.length) c2.appendChild(el('div', 'gn2-log', GN.journal.slice().reverse().slice(0, 12).join('\n')));
  bd.appendChild(c2);

  /* carte 3 : détail de la personne choisie (couleur du dernier SMS, adaptation de l'assistant) */
  if (g) {
    var c3 = el('div', 'gn2-card'); c3.appendChild(el('div', 'gn2-eyebrow', '🦎 ' + genNom(g, names[g.cle])));
    var dt = genDetail(g); dt.style.borderTop = 'none'; dt.style.marginTop = '0'; dt.style.paddingTop = '0';
    c3.appendChild(dt); bd.appendChild(c3);
  }
  bd.scrollTop = keep;
}
function genBloc(titre, paires) {
  var b = el('div', 'gn-bloc'); b.appendChild(el('h4', null, titre));
  (paires || []).forEach(function (p) { var r = el('div', 'gn-l'); r.appendChild(el('span', 'gn-k', p[0])); r.appendChild(el('span', 'gn-v', p[1])); b.appendChild(r); });
  return b;
}
function genIcon(t) { return t === 'Forme' ? '✍' : t === 'Ton et langage' ? '🗣' : t === 'Fond' ? '🧭' : t === 'Contexte' ? '📍' : '🧬'; }
function genDetail(g) {
  var d = el('div', 'gn-det');
  if (g.couleur && g.couleur.length) d.appendChild(genBloc('🎨 Couleur du dernier SMS', g.couleur));
  (g.genes || []).forEach(function (ge) { d.appendChild(genBloc(genIcon(ge.t) + ' ' + ge.t, ge.l)); });
  if (g.adaptation && g.adaptation.length) {
    var b = el('div', 'gn-bloc'), ul = el('ul'); b.appendChild(el('h4', null, '🦎 Comment l’assistant s’adapte'));
    g.adaptation.forEach(function (t) { ul.appendChild(el('li', null, t)); }); b.appendChild(ul); d.appendChild(b);
  }
  d.appendChild(el('div', 'gn-foot', (g.premier ? 'Depuis le ' + dayLabel(g.premier) + ' · ' : '') + (g.reponses | 0) + ' réponse(s) de l’assistant mesurée(s)'));
  return d;
}
function pj(t, d) { try { return JSON.parse(t); } catch (e) { return d; } }
function two(n) { return (n < 10 ? '0' : '') + n; }
function hhmm(t) { var d = new Date(t); return two(d.getHours()) + ':' + two(d.getMinutes()); }
function dayKey(t) { var d = new Date(t); return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }
function dayLabel(t) {
  var k = dayKey(t), d = new Date(t);
  if (k === dayKey(Date.now())) return 'Aujourd’hui';
  if (k === dayKey(Date.now() - 86400000)) return 'Hier';
  return two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + d.getFullYear();
}
function shortT(t) {
  if (!t) return '';
  var k = dayKey(t), d = new Date(t);
  if (k === dayKey(Date.now())) return hhmm(t);
  if (k === dayKey(Date.now() - 86400000)) return 'Hier';
  return two(d.getDate()) + '/' + two(d.getMonth() + 1);
}
function cvBind(b, t) {
  b.setAttribute('role', 'button'); b.title = 'Toucher pour écouter';
  b.onclick = function () { spk(b); if (!voxSay(t, false)) flash('La voix n’est pas disponible sur ce téléphone. Vérifiez les réglages « Synthèse vocale » d’Android.'); };
}
function convStop() { if (CV.timer) { clearInterval(CV.timer); CV.timer = null; } if (GN.timer) { clearInterval(GN.timer); GN.timer = null; } if (GN.clockT) { clearInterval(GN.clockT); GN.clockT = null; } if (UI.box) UI.box.classList.remove('sb-tall'); }
function convStart() { convStop(); if (UI.box) UI.box.classList.add('sb-tall'); CV.timer = setInterval(convTick, 3000); }
function convTick() {
  if (!CV.A || !CV.A.offsetParent) return;
  if (CV.tail) { paintThread(false); paintBlocked(); } else paintList(false);
}
function convRoot(A) {
  CV.A = A; A.textContent = ''; A.classList.add('on');
  if (!natConv()) {
    var bd = el('div', 'bd'); bd.appendChild(el('p', null, 'Cette fonction est disponible dans l’application Android SHAMAN SMS.')); A.appendChild(bd); return;
  }
  convStart(); showList();
}
function showList() {
  voxStop();
  var A = CV.A; A.textContent = ''; CV.tail = null; CV.sig = '';
  CV.body = el('div', 'bd'); A.appendChild(CV.body);
  paintList(true);
}
function paintList(force) {
  var X = natConv(); if (!X || !CV.body) return;
  var raw = '[]'; try { raw = X.chatList() || '[]'; } catch (e) {}
  if (!force && raw === CV.sig) return;
  CV.sig = raw;
  var rows = pj(raw, []), bd = CV.body, keep = bd.scrollTop;
  bd.textContent = '';
  bd.appendChild(el('p', 'cv-hint', 'Voici ce que le chatbot a échangé avec chaque numéro. Touchez une conversation pour la lire, écrire vous-même ou mettre le chatbot en pause pour ce numéro.'));
  var on = false; try { on = !!X.botSmsGet(); } catch (e) {}
  if (!on) bd.appendChild(el('div', 'cv-warn', '⚠ L’assistant est désactivé : il ne répond ni aux SMS ni aux appels manqués. Activez l’interrupteur « 🤖 Assistant virtuel » en haut de cet onglet.'));
  if (!rows.length) { bd.appendChild(el('p', 'cv-hint', 'Aucune conversation pour le moment. Elles apparaissent dès que le chatbot répond à un SMS ou à un appel manqué.')); return; }
  rows.forEach(function (r) {
    var c = el('div', 'cv-row' + (r.unread > 0 ? ' unread' : '')), top = el('div', 'cv-top');
    c.setAttribute('role', 'button'); c.tabIndex = 0;
    top.appendChild(el('b', null, r.name || r.num));
    if (r.bot === false) top.appendChild(el('span', 'cv-pause', '⏸ Pause'));
    if (numBlocked(r.num || r.tail)) top.appendChild(el('span', 'cv-pause', '🚫 Bloqué'));
    if (r.unread > 0) top.appendChild(el('span', 'cv-badge', String(r.unread)));
    top.appendChild(el('span', null, shortT(r.t)));
    c.appendChild(top);
    if (r.name) c.appendChild(el('div', 'cv-num', r.num));
    c.appendChild(el('div', 'cv-pre', (r.ld === 'me' ? 'Vous : ' : r.ld === 'in' ? '' : '🤖 ') + (r.last || '')));
    c.onclick = function () { showThread(r.tail); };
    c.onkeydown = function (e) { if (e.key === 'Enter') showThread(r.tail); };
    bd.appendChild(c);
  });
  bd.scrollTop = keep;
}
function showThread(tail) {
  voxStop(); CV.seen = null;
  var A = CV.A; A.textContent = ''; CV.tail = tail; CV.sig = ''; CV.busy = false; CV.sel = {}; CV.selMode = false; CV.num = ''; CV.forceBlk = false;
  var tb = el('div', 'tb cv-tb'), back = el('button', null, '← Retour');
  back.onclick = function () { showList(); refreshSeg(); };
  CV.title = el('b', 'cv-title', '');
  CV.tg = el('button', 'on', ''); CV.tg.onclick = toggleBot;
  var del = el('button', null, '🗑'); del.setAttribute('aria-label', 'Supprimer cette conversation');
  del.onclick = function () {
    if (!W.confirm('Supprimer cette conversation de la liste ? (Les SMS déjà envoyés ne sont pas annulés.)')) return;
    var X = natConv(); if (X) { try { X.chatDelete(CV.tail); } catch (e) {} }
    showList(); refreshSeg();
  };
  var lb = el('button', null, '🧠'); lb.setAttribute('aria-label', 'Choisir des SMS à envoyer vers À apprendre'); lb.onclick = toggleSel;
  tb.appendChild(back); tb.appendChild(CV.title); tb.appendChild(CV.tg); tb.appendChild(lb); tb.appendChild(del); A.appendChild(tb);
  CV.numbar = el('div', 'cv-numbar'); CV.numbar.textContent = '📞 ' + tail; A.appendChild(CV.numbar);
  CV.state = el('div', 'cv-state'); A.appendChild(CV.state);
  CV.msgs = el('div', 'bd cv-msgs'); A.appendChild(CV.msgs);
  CV.err = el('div', 'cv-err'); A.appendChild(CV.err);
  CV.blk = el('div', 'cv-blk'); A.appendChild(CV.blk);
  var act = el('div', 'cv-act'), bb = el('button', null, '🤖 Faire répondre le chatbot'); bb.onclick = botNow; act.appendChild(bb);
  CV.ad = el('button', 'pri', ''); CV.ad.style.cssText = 'display:none;margin-left:6px'; CV.ad.onclick = learnSelected; act.appendChild(CV.ad); A.appendChild(act);
  var f = el('div', 'sb-i'); CV.inp = el('input'); CV.inp.type = 'text'; CV.inp.placeholder = 'Écrire un SMS à cette personne…'; CV.inp.setAttribute('enterkeyhint', 'send');
  var sd = el('button', null, '➤'); sd.setAttribute('aria-label', 'Envoyer le SMS'); f.appendChild(CV.inp); f.appendChild(sd); A.appendChild(f);
  sd.onclick = sendNow; CV.inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); sendNow(); } };
  paintThread(true);
  // Remonte la conversation à l'écran : le champ d'écriture en bas reste visible sans faire défiler la page.
  setTimeout(function () { try { if (UI.box && UI.box.scrollIntoView) UI.box.scrollIntoView({ block: 'end' }); } catch (e) {} }, 60);
}
function paintToggle() {
  CV.tg.textContent = CV.bot ? '🤖 Auto : activé' : '⏸ Auto : en pause';
  CV.tg.className = CV.bot ? 'on' : '';
  CV.state.textContent = CV.bot
    ? 'Les réponses automatiques sont actives pour ce numéro (selon vos réglages). Vous pouvez aussi écrire vous-même : vos messages partent par SMS.'
    : 'En pause : le chatbot ne répond plus à ce numéro et les messages reçus s’affichent ici. Répondez vous-même, ou touchez « Faire répondre le chatbot » pour une réponse.';
}
function paintThread(force) {
  var X = natConv(); if (!X || !CV.tail || !CV.msgs) return;
  var raw = '{}'; try { raw = X.chatThread(CV.tail) || '{}'; } catch (e) {}
  if (!force && raw === CV.sig) return;
  CV.sig = raw;
  var th = pj(raw, {}), ms = th.msgs || [], box = CV.msgs;
  var near = force || (box.scrollHeight - box.scrollTop - box.clientHeight < 80);
  CV.title.textContent = th.name || th.num || CV.tail;
  CV.num = th.num || CV.num;
  /* le numéro complet reste toujours visible (le titre de la barre du haut est coupé quand il est long) */
  if (CV.numbar) CV.numbar.textContent = '📞 ' + (th.name && (th.num || CV.num) ? th.name + ' · ' : '') + (th.num || CV.num || CV.tail);
  paintBlocked();
  CV.bot = th.bot !== false; paintToggle();
  box.textContent = '';
  var day = '', cnt = {}, fresh = [];
  ms.forEach(function (m) {
    if (m.d !== 'sys') { var k = m.t + '|' + m.d + '|' + m.x; cnt[k] = (cnt[k] || 0) + 1; if (CV.seen && cnt[k] > (CV.seen[k] || 0) && m.d !== 'me') fresh.push(m.x); }
    var dk = dayKey(m.t);
    if (dk !== day) { day = dk; box.appendChild(el('div', 'cv-day', dayLabel(m.t))); }
    if (m.d === 'sys') { box.appendChild(el('div', 'cv-sys', m.x + ' • ' + hhmm(m.t))); return; }
    var b = el('div', 'cv-b cv-' + m.d, m.x);
    if (CV.selMode && m.d === 'in') { var id = m.t + '|' + m.x; b.className += ' cv-pick' + (CV.sel[id] ? ' cv-sel' : ''); b.onclick = function () { pickMsg(b, id, m.x); }; }
    else cvBind(b, m.x);
    var tag = m.d === 'bot' ? '🤖 Chatbot' : m.d === 'auto' ? '⚙️ Réponse automatique' : m.d === 'me' ? '✍️ Vous' : '';
    b.appendChild(el('span', 'cv-meta', (tag ? tag + ' • ' : '') + hhmm(m.t)));
    box.appendChild(b);
  });
  CV.seen = cnt;
  if (fresh.length && S.voice && !D.hidden && !CV.selMode) fresh.slice(-5).forEach(function (x) { voxSay(x, true); });
  if (near) box.scrollTop = box.scrollHeight;
}
/* choisir un ou plusieurs SMS reçus et les envoyer vers « À apprendre » */
function paintSel() {
  if (!CV.ad) return;
  var n = Object.keys(CV.sel).length;
  CV.ad.style.display = CV.selMode ? '' : 'none'; CV.ad.disabled = !n;
  CV.ad.textContent = n ? '🧠 Ajouter ' + n + ' SMS à « À apprendre »' : '🧠 Touchez des SMS reçus pour les choisir';
  if (CV.selMode) CV.state.textContent = 'Touchez les SMS reçus à envoyer vers « À apprendre », puis validez. Touchez 🧠 en haut pour annuler.';
}
function toggleSel() { CV.selMode = !CV.selMode; CV.sel = {}; CV.sig = ''; if (!CV.selMode) paintToggle(); paintThread(true); paintSel(); }
function pickMsg(b, id, x) {
  if (CV.sel[id]) { delete CV.sel[id]; b.className = b.className.replace(' cv-sel', ''); } else { CV.sel[id] = x; b.className += ' cv-sel'; }
  paintSel();
}
function learnSelected() {
  var t = Object.keys(CV.sel).map(function (k) { return CV.sel[k]; });
  if (!t.length) { flash('Choisissez au moins un SMS reçu.'); return; }
  var n = learnAdd(t);
  CV.selMode = false; CV.sel = {}; paintToggle(); paintSel(); paintThread(true); refreshSeg();
  flash(n + ' SMS ajouté' + (n > 1 ? 's' : '') + ' à « À apprendre ».');
}
function flash(t) {
  CV.err.textContent = t;
  if (CV.msgs) CV.msgs.scrollTop = CV.msgs.scrollHeight;
  if (CV.errT) clearTimeout(CV.errT);
  CV.errT = setTimeout(function () { if (CV.err) CV.err.textContent = ''; }, 7000);
}
/* numéro bloqué : bandeau fixe avec le bouton « Débloquer » (la liste des bloqués est celle de l'onglet « Bloqués ») */
function numBlocked(n) { try { return !!(n && W.shamanIsBlocked && W.shamanIsBlocked(n)); } catch (e) { return false; } }
function paintBlocked() {
  if (!CV.blk || !CV.tail) return;
  var b = CV.forceBlk || numBlocked(CV.num || CV.tail);
  if (!b) { if (CV.blk.firstChild) CV.blk.textContent = ''; return; }
  if (CV.blk.firstChild) return;
  CV.blk.appendChild(el('div', null, '🚫 Ce numéro est bloqué : aucun SMS ne lui est envoyé (ni vos messages, ni les réponses du chatbot, ni les envois groupés).'));
  var u = el('button', null, '🔓 Débloquer ce numéro'); u.onclick = unblockNow; CV.blk.appendChild(u);
}
function unblockNow() {
  var n = CV.num || CV.tail;
  if (!W.shamanUnblock) { flash('Déblocage impossible ici : ouvrez l’onglet « Bloqués ».'); return; }
  if (!W.confirm('Débloquer ' + n + ' ?\nVous pourrez de nouveau lui écrire, et le chatbot pourra lui répondre.')) return;
  try { W.shamanUnblock(n); } catch (e) {}
  CV.forceBlk = false;
  var still = numBlocked(n) || (W.shamanNativeBlocked ? W.shamanNativeBlocked(n) : false);
  if (CV.blk) CV.blk.textContent = '';
  if (still) { CV.forceBlk = true; paintBlocked(); flash('Ce numéro est encore bloqué. Réessayez, ou ouvrez l’onglet « Bloqués ».'); return; }
  flash('✅ Numéro débloqué : vous pouvez de nouveau lui écrire et le chatbot peut lui répondre.');
}
function toggleBot() {
  var X = natConv(); if (!X || !CV.tail) return;
  CV.bot = !CV.bot;
  try { X.chatSetBot(CV.tail, CV.bot); } catch (e) {}
  paintToggle();
}
function sendNow() {
  var X = natConv(); if (!X || !CV.tail || CV.busy) return;
  var v = CV.inp.value.trim(); if (!v) return;
  CV.busy = true;
  var r = { ok: false, err: 'Envoi impossible.' };
  try { r = pj(X.chatSend(CV.tail, v), r); } catch (e) {}
  CV.busy = false;
  if (r.ok) { CV.inp.value = ''; CV.err.textContent = ''; paintThread(true); } else { if (/bloqu/i.test(r.err || '')) { CV.forceBlk = true; paintBlocked(); } flash(r.err || 'Envoi impossible.'); }
}
function botNow() {
  var X = natConv(); if (!X || !CV.tail || CV.busy) return;
  CV.busy = true;
  var r = { ok: false, err: 'Le chatbot n’a pas pu répondre.' };
  try { r = pj(X.chatBotReply(CV.tail), r); } catch (e) {}
  CV.busy = false;
  if (r.ok) { CV.err.textContent = ''; paintThread(true); } else { if (/bloqu/i.test(r.err || '')) { CV.forceBlk = true; paintBlocked(); } flash(r.err || 'Le chatbot n’a pas pu répondre.'); }
}
function badge() {
  var X = natConv(), b = D.querySelector('[data-tab="assistant"]'); if (!X || !b) return;
  var n = 0; try { n = X.chatUnread() | 0; } catch (e) {}
  var t = '🧠 Assistant' + (n > 0 ? ' • ' + n : '');
  if (b.textContent !== t) b.textContent = t;
}
function copy(t, b) {
  var done = function () { b.textContent = 'Copié ✓'; };
  try { if (W.navigator.clipboard) return W.navigator.clipboard.writeText(t).then(done); } catch (e) {}
  var x = el('textarea'); x.value = t; D.body.appendChild(x); x.select(); try { D.execCommand('copy'); done(); } catch (e) {} x.remove();
}

if (D) { if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { if (!UI.p) build(); }); else build(); }
})();
