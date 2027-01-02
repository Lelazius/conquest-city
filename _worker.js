// Serveur de Monument Conquest (Cloudflare Pages + base D1 liée sous le nom DB)
// Cadeaux bêta testeurs : jamais en vente, attribués par le serveur.
const BETA=[['armor-beta','armor','Armure Bêta Testeur',0]],BETA_PET='pet_beta_rabbit';
const DATA={"o":{"lion-heads":[48.81213,7.79486,35,100,60],"bucheron":[48.81245,7.79395,30,100,60],"houblonniere":[48.8126,7.79415,30,100,60],"fontaine-abeilles":[48.81361,7.78611,30,120,70],"fontaine-dauphins":[48.81465,7.7889,30,100,60],"tour-pecheurs":[48.81472,7.79278,40,150,90],"tour-chevaliers":[48.8181,7.78734,35,150,90],"porte-wissembourg":[48.821,7.79145,40,150,90],"eglise-st-georges":[48.81389,7.78667,45,100,60],"eglise-st-nicolas":[48.82028,7.79222,45,100,60],"synagogue":[48.8139,7.79077,40,140,80],"theatre":[48.8127,7.78884,35,100,60],"maison-zuckmantel":[48.81472,7.79083,25,140,80],"maison-cour-verte":[48.81694,7.79222,30,140,80],"secherie":[48.8158,7.79215,35,180,110],"grenier-st-georges":[48.81278,7.78528,35,140,80],"grenier-hopital":[48.8189,7.7879,35,140,80],"maison-anneaux":[48.81333,7.78833,25,180,110],"moulin-dischlach":[48.8157,7.78956,35,140,80],"presbytere":[48.8136,7.7869,25,180,110],"mascaron-feuillu":[48.81515,7.7895,20,200,120],"mascaron-poste":[48.81294,7.78999,25,200,120],"mascaron-pigeons":[48.8147,7.79,25,220,130],"parc-horloge":[48.81087,7.78469,40,100,60],"halle-houblons":[48.81636,7.7911,40,100,60],"mairie":[48.81729,7.78755,40,100,60],"musee-historique":[48.81296,7.79154,35,110,65],"chapelle-annonciades":[48.81288,7.79245,35,140,80],"eglise-protestante":[48.8126,7.79212,35,110,65],"chapelle-philomene":[48.81248,7.79037,35,140,80],"parc-berges":[48.82105,7.79487,45,100,60],"jardin-philosophique":[48.82162,7.79035,45,130,75],"place-neubourg":[48.81255,7.78705,30,100,60],"memorial-14-18":[48.81047,7.784613,35,150,90],"stras-cathedral":[48.5819,7.7509,55,220,130],"stras-kammerzell":[48.58194,7.74981,30,150,90],"stras-palais-rohan":[48.58084,7.75253,40,160,95],"stras-place-kleber":[48.58338,7.74576,45,120,70],"stras-aubette":[48.58384,7.74609,30,150,90],"stras-gutenberg":[48.58126,7.74854,35,120,70],"stras-st-thomas":[48.57981,7.74546,40,150,90],"stras-benjamin-zix":[48.58131,7.74223,35,150,90],"stras-maison-tanneurs":[48.58141,7.7418,30,150,90],"stras-ponts-couverts":[48.57984,7.73952,45,200,120],"stras-barrage-vauban":[48.57975,7.73755,45,200,120],"stras-mamcs":[48.57955,7.73605,40,160,95],"stras-gare":[48.58525,7.73465,50,120,70],"stras-republique":[48.58725,7.75396,45,150,90],"stras-palais-rhin":[48.58754,7.7529,40,190,115],"stras-universite":[48.58469,7.76225,40,150,90],"stras-orangerie":[48.59715,7.7692,45,150,90],"stras-lac-orangerie":[48.59625,7.7701,40,120,70],"stras-parlement":[48.59757,7.7689,55,220,130],"stras-conseil-europe":[48.59484,7.77192,45,180,105],"stras-cedh":[48.5967,7.77418,40,200,120],"stras-place-austerlitz":[48.57777,7.75373,35,110,65],"stras-krutenau":[48.5792,7.7561,45,120,70],"stras-deux-rives":[48.56916,7.80358,150,180,105],"stras-lieu-europe":[48.59731,7.77776,35,150,90],"com-marienthal":[48.77918,7.81681,60,150,90],"com-gros-chene":[48.85151,7.86397,50,200,120],"com-walbourg":[48.88481,7.78958,50,150,90],"com-surbourg":[48.90954,7.84731,50,200,120],"com-bischwiller-laub":[48.76812,7.85958,40,140,80],"com-schweighouse":[48.82086,7.73886,45,100,60],"com-kaltenhouse":[48.79117,7.83414,45,100,60],"com-oberhoffen":[48.78271,7.86234,45,100,60],"com-niederschaeffolsheim":[48.77172,7.73966,45,100,60],"com-batzendorf":[48.78309,7.70601,45,100,60],"com-weitbruch-catholique":[48.75443,7.77649,45,100,60],"com-weitbruch-protestante":[48.75332,7.7757,45,100,60],"com-gries":[48.75176,7.81411,45,100,60],"com-kurtzenhouse":[48.74065,7.8028,45,100,60],"com-wintershouse":[48.79163,7.69916,45,100,60],"com-ohlungen":[48.81111,7.69972,45,100,60],"com-uhlwiller":[48.82043,7.67409,45,100,60],"com-kriegsheim":[48.7578,7.72834,45,100,60],"com-rottelsheim":[48.75572,7.71541,45,100,60],"com-huttendorf":[48.80254,7.63916,45,100,60],"com-wissembourg":[49.03719,7.94189,60,200,120],"com-fleckenstein":[49.04485,7.77195,80,250,150],"com-wasenbourg":[48.96011,7.616,60,250,150],"com-reichshoffen":[48.93233,7.66488,50,150,90],"com-bouxwiller":[48.82485,7.48303,50,150,90],"com-pfaffenhoffen":[48.84485,7.61165,50,150,90],"com-brumath":[48.73062,7.70866,50,150,90],"com-sessenheim":[48.79954,7.98564,50,150,90],"com-seltz":[48.89374,8.10791,50,150,90],"com-hunspach":[48.95388,7.93974,50,150,90],"com-weyersheim":[48.71839,7.80228,50,100,60],"com-hoerdt":[48.69741,7.78648,50,100,60],"com-geudertheim":[48.72166,7.75504,50,100,60],"com-vendenheim":[48.66571,7.71062,50,100,60],"com-reichstett":[48.6401,7.7564,80,100,60],"com-wantzenau":[48.66243,7.82266,50,100,60],"com-schiltigheim":[48.60545,7.74844,50,100,60],"com-bischheim":[48.61487,7.75209,50,100,60],"com-herrlisheim":[48.7294,7.90745,50,100,60],"com-mundolsheim":[48.64212,7.70585,50,100,60],"hag-st-joseph":[48.82264,7.80973,45,100,60],"hag-bengele":[48.82219,7.80569,45,100,60],"hag-gare":[48.81347,7.78277,45,100,60],"hag-mediatheque":[48.81607,7.78602,45,100,60],"hag-nautiland":[48.81532,7.79412,45,100,60],"hag-parc-sports":[48.81747,7.77758,45,100,60],"hag-thurot":[48.80953,7.78929,45,100,60],"hag-bellevue":[48.80737,7.77419,50,100,60],"hag-pins":[48.80409,7.7668,50,100,60],"hag-schuman":[48.81204,7.79425,50,100,60],"hag-loeb":[48.8134,7.79576,50,100,60],"hag-jeux-nord-ouest":[48.82544,7.76803,50,100,60],"hag-missions":[48.80118,7.79742,50,100,60]},"g":{"cap":["Tête",100,80],"helm_knight":["Tête",500,260],"helm_viking":["Tête",800,380],"crown":["Tête",1200,450],"sword_wood":["Arme",0,60],"sword_steel":["Arme",250,180],"sword_fire":["Arme",800,420],"sword_legend":["Arme",1800,780],"shield_wood":["Bouclier",0,70],"shield_iron":["Bouclier",250,190],"shield_royal":["Bouclier",1200,520],"armor":["Armure",500,240],"armor_shadow":["Armure",800,430],"dragon":["Armure",2500,900],"aura":["Aura",1800,650],"pet_wolf":["Compagnon",1200,220],"pet_eagle":["Compagnon",1800,360],"pet_fox":["Compagnon",800,280],"pet_dragon":["Compagnon",6500,700],"pet_owl":["Compagnon",1200,440],"pet_lion":["Compagnon",8000,850],"pet_dog":["Compagnon",100,90],"pet_cat":["Compagnon",100,100],"pet_horse":["Compagnon",2500,500],"pet_panther":["Compagnon",4200,680],"pet_phoenix":["Compagnon",17500,1000],"spear":["Arme",100,120],"battle_axe":["Arme",250,210],"bow":["Arme",500,290],"mace":["Arme",800,360],"daggers":["Arme",1200,510],"staff":["Arme",1800,720],"crossbow":["Arme",500,310],"halberd":["Arme",800,390],"war_mace":["Arme",1200,520],"rapier":["Arme",1200,540],"greatsword":["Arme",1800,760],"wand":["Arme",2500,980],"armor_leather":["Armure",100,130],"armor_silver":["Armure",1200,560],"armor_royal":["Armure",2500,1100],"belt":["Ceinture",500,230],"ring":["Bijou",800,300],"amulet":["Bijou",1200,420],"wings":["Aura",1800,690],"banner_charm":["Bijou",500,260],"pet_squirrel":["Compagnon",250,120],"pet_rabbit":["Compagnon",500,170],"pet_deer":["Compagnon",3300,620],"pet_griffin":["Compagnon",12000,920],"pet_dragon_ancient":["Compagnon",30000,1200],"pet_spectral_wolf":["Compagnon",5300,680],"pet_beta_rabbit":["Compagnon",0,0]},"town":{"lion-heads":"Haguenau","bucheron":"Haguenau","houblonniere":"Haguenau","fontaine-abeilles":"Haguenau","fontaine-dauphins":"Haguenau","tour-pecheurs":"Haguenau","tour-chevaliers":"Haguenau","porte-wissembourg":"Haguenau","eglise-st-georges":"Haguenau","eglise-st-nicolas":"Haguenau","synagogue":"Haguenau","theatre":"Haguenau","maison-zuckmantel":"Haguenau","maison-cour-verte":"Haguenau","secherie":"Haguenau","grenier-st-georges":"Haguenau","grenier-hopital":"Haguenau","maison-anneaux":"Haguenau","moulin-dischlach":"Haguenau","presbytere":"Haguenau","mascaron-feuillu":"Haguenau","mascaron-poste":"Haguenau","mascaron-pigeons":"Haguenau","parc-horloge":"Haguenau","halle-houblons":"Haguenau","mairie":"Haguenau","musee-historique":"Haguenau","chapelle-annonciades":"Haguenau","eglise-protestante":"Haguenau","chapelle-philomene":"Haguenau","parc-berges":"Haguenau","jardin-philosophique":"Haguenau","place-neubourg":"Haguenau","memorial-14-18":"Haguenau","stras-cathedral":"Strasbourg","stras-kammerzell":"Strasbourg","stras-palais-rohan":"Strasbourg","stras-place-kleber":"Strasbourg","stras-aubette":"Strasbourg","stras-gutenberg":"Strasbourg","stras-st-thomas":"Strasbourg","stras-benjamin-zix":"Strasbourg","stras-maison-tanneurs":"Strasbourg","stras-ponts-couverts":"Strasbourg","stras-barrage-vauban":"Strasbourg","stras-mamcs":"Strasbourg","stras-gare":"Strasbourg","stras-republique":"Strasbourg","stras-palais-rhin":"Strasbourg","stras-universite":"Strasbourg","stras-orangerie":"Strasbourg","stras-lac-orangerie":"Strasbourg","stras-parlement":"Strasbourg","stras-conseil-europe":"Strasbourg","stras-cedh":"Strasbourg","stras-place-austerlitz":"Strasbourg","stras-krutenau":"Strasbourg","stras-deux-rives":"Strasbourg","stras-lieu-europe":"Strasbourg","com-marienthal":"Haguenau","com-gros-chene":"Haguenau","com-walbourg":"Walbourg","com-surbourg":"Surbourg","com-bischwiller-laub":"Bischwiller","com-schweighouse":"Schweighouse","com-kaltenhouse":"Kaltenhouse","com-oberhoffen":"Oberhoffen","com-niederschaeffolsheim":"Niederschaeffolsheim","com-batzendorf":"Batzendorf","com-weitbruch-catholique":"Weitbruch","com-weitbruch-protestante":"Weitbruch","com-gries":"Gries","com-kurtzenhouse":"Kurtzenhouse","com-wintershouse":"Wintershouse","com-ohlungen":"Ohlungen","com-uhlwiller":"Uhlwiller","com-kriegsheim":"Kriegsheim","com-rottelsheim":"Rottelsheim","com-huttendorf":"Huttendorf","com-wissembourg":"Wissembourg","com-fleckenstein":"Lembach","com-wasenbourg":"Niederbronn","com-reichshoffen":"Reichshoffen","com-bouxwiller":"Bouxwiller","com-pfaffenhoffen":"Pfaffenhoffen","com-brumath":"Brumath","com-sessenheim":"Sessenheim","com-seltz":"Seltz","com-hunspach":"Hunspach","com-weyersheim":"Weyersheim","com-hoerdt":"Hoerdt","com-geudertheim":"Geudertheim","com-vendenheim":"Vendenheim","com-reichstett":"Reichstett","com-wantzenau":"La Wantzenau","com-schiltigheim":"Schiltigheim","com-bischheim":"Bischheim","com-herrlisheim":"Herrlisheim","com-mundolsheim":"Mundolsheim","hag-st-joseph":"Haguenau","hag-bengele":"Haguenau","hag-gare":"Haguenau","hag-mediatheque":"Haguenau","hag-nautiland":"Haguenau","hag-parc-sports":"Haguenau","hag-thurot":"Haguenau","hag-bellevue":"Haguenau","hag-pins":"Haguenau","hag-schuman":"Haguenau","hag-loeb":"Haguenau","hag-jeux-nord-ouest":"Haguenau","hag-missions":"Haguenau"},"church":["eglise-st-georges","eglise-st-nicolas","chapelle-annonciades","eglise-protestante","chapelle-philomene","stras-cathedral","stras-st-thomas","com-marienthal","com-walbourg","com-surbourg","com-schweighouse","com-kaltenhouse","com-oberhoffen","com-niederschaeffolsheim","com-batzendorf","com-weitbruch-catholique","com-weitbruch-protestante","com-gries","com-kurtzenhouse","com-wintershouse","com-uhlwiller","com-kriegsheim","com-rottelsheim","com-huttendorf","com-wissembourg","com-sessenheim","com-seltz","com-hunspach","com-weyersheim","com-hoerdt","com-geudertheim","com-wantzenau","com-herrlisheim","com-mundolsheim","hag-st-joseph"],"facts":{"stras-cathedral":"Avec sa flèche de 142 m, elle fut le plus haut édifice du monde jusqu’au XIXe siècle.","stras-gutenberg":"Gutenberg a vécu à Strasbourg, où il a travaillé à ses recherches sur l’imprimerie.","stras-place-kleber":"Le général Kléber, né à Strasbourg, repose sous sa statue.","stras-palais-rohan":"Construit au XVIIIe siècle pour les princes-évêques, il abrite aujourd’hui des musées.","stras-barrage-vauban":"Ouvrage de défense du XVIIe siècle : il permettait d’inonder le sud de la ville.","stras-parlement":"Le bâtiment porte le nom de Louise Weiss, journaliste et femme politique européenne.","com-sessenheim":"Le jeune Goethe y a fréquenté Friederike Brion, fille du pasteur.","com-fleckenstein":"Ce château est en partie taillé dans un piton de grès.","eglise-st-georges":"Église romane puis gothique dont la construction a commencé au XIIe siècle.","eglise-st-nicolas":"Église gothique située près de la porte de Wissembourg.","porte-wissembourg":"Vestige des anciens remparts de la ville.","tour-pecheurs":"Ancienne tour des remparts au bord de la Moder.","tour-chevaliers":"Ancienne tour des remparts, qui a aussi servi de prison.","musee-historique":"Il présente notamment une riche collection de l’âge du bronze et du fer.","theatre":"Théâtre à l’italienne avec balcons.","com-marienthal":"Lieu de pèlerinage marial depuis le Moyen Âge.","com-surbourg":"Son abbaye est l’une des plus anciennes d’Alsace.","com-wissembourg":"L’une des plus grandes églises gothiques d’Alsace.","com-hunspach":"Hunspach est classé parmi les Plus Beaux Villages de France.","com-bouxwiller":"Bouxwiller fut la capitale du comté de Hanau-Lichtenberg.","com-pfaffenhoffen":"Le musée conserve des images populaires alsaciennes, peintes et décorées.","com-reichshoffen":"Il raconte le travail du fer dans la région.","stras-kammerzell":"Célèbre pour sa façade en bois sculpté.","stras-ponts-couverts":"Les ponts ont gardé leur nom bien que leurs toits aient disparu au XVIIIe siècle.","stras-mamcs":"Le musée a ouvert ses portes en 1998.","stras-conseil-europe":"Le Palais de l’Europe a été inauguré en 1977.","stras-cedh":"Le bâtiment a été dessiné par l’architecte Richard Rogers.","stras-maison-tanneurs":"Les tanneurs faisaient sécher les peaux sous les grands toits de ce quartier."},"names":{"lion-heads":"Les têtes de lion du parc Robert-Schuman","bucheron":"Statue du Bûcheron","houblonniere":"Statue de la Cueilleuse de houblon","fontaine-abeilles":"Fontaine aux Abeilles","fontaine-dauphins":"Fontaine aux Dauphins","tour-pecheurs":"Tour des Pêcheurs","tour-chevaliers":"Tour des Chevaliers","porte-wissembourg":"Porte de Wissembourg","eglise-st-georges":"Église Saint-Georges","eglise-st-nicolas":"Église Saint-Nicolas","synagogue":"Synagogue de Haguenau","theatre":"Théâtre municipal","maison-zuckmantel":"Maison Zuckmantel","maison-cour-verte":"Maison à la Cour verte","secherie":"Ancienne sécherie de pommes de pin","grenier-st-georges":"Grenier Saint-Georges","grenier-hopital":"Ancien grenier de l'Hôpital","maison-anneaux":"Maison des Anneaux","moulin-dischlach":"Moulin Dischlach","presbytere":"Presbytère Saint-Georges","mascaron-feuillu":"Masque de feuillu — 7 Grand'rue","mascaron-poste":"La Germania de la Poste","mascaron-pigeons":"Le trifrons — impasse des Pigeons","parc-horloge":"Horloge fleurie du parc de la Gare","halle-houblons":"Halle aux Houblons","mairie":"Hôtel de Ville de Haguenau","musee-historique":"Musée Historique","chapelle-annonciades":"Chapelle des Annonciades","eglise-protestante":"Église protestante","chapelle-philomene":"Chapelle Sainte-Philomène","parc-berges":"Parc des Berges de la Moder","jardin-philosophique":"Jardin philosophique","place-neubourg":"Place de Neubourg","memorial-14-18":"Monument aux Morts de Haguenau","stras-cathedral":"Cathédrale Notre-Dame de Strasbourg","stras-kammerzell":"Maison Kammerzell","stras-palais-rohan":"Palais Rohan","stras-place-kleber":"Place Kléber et statue du général","stras-aubette":"Aubette 1928","stras-gutenberg":"Place Gutenberg","stras-st-thomas":"Église Saint-Thomas","stras-benjamin-zix":"Place Benjamin-Zix – Petite France","stras-maison-tanneurs":"Maison des Tanneurs","stras-ponts-couverts":"Ponts Couverts et tours médiévales","stras-barrage-vauban":"Barrage Vauban","stras-mamcs":"Musée d’Art moderne et contemporain","stras-gare":"Gare de Strasbourg – façade historique","stras-republique":"Place de la République","stras-palais-rhin":"Palais du Rhin","stras-universite":"Palais universitaire","stras-orangerie":"Parc de l’Orangerie – pavillon Joséphine","stras-lac-orangerie":"Lac du parc de l’Orangerie","stras-parlement":"Parlement européen – bâtiment Louise-Weiss","stras-conseil-europe":"Palais de l’Europe – Conseil de l’Europe","stras-cedh":"Cour européenne des droits de l’homme","stras-place-austerlitz":"Place d’Austerlitz","stras-krutenau":"Quartier de la Krutenau","stras-deux-rives":"Jardin des Deux Rives – passerelle Mimram","stras-lieu-europe":"Lieu d’Europe","com-marienthal":"Basilique Notre-Dame de Marienthal","com-gros-chene":"Le Gros Chêne","com-walbourg":"Église Sainte-Walburge de Walbourg","com-surbourg":"Abbatiale de Surbourg","com-bischwiller-laub":"La Laub de Bischwiller","com-schweighouse":"Église catholique de Schweighouse","com-kaltenhouse":"Église Saint-Wendelin de Kaltenhouse","com-oberhoffen":"Église protestante Saint-Michel d’Oberhoffen","com-niederschaeffolsheim":"Église Saint-Michel de Niederschaeffolsheim","com-batzendorf":"Église Saint-Arbogast de Batzendorf","com-weitbruch-catholique":"Église catholique de Weitbruch","com-weitbruch-protestante":"Église protestante de Weitbruch","com-gries":"Église protestante de Gries","com-kurtzenhouse":"Église de Kurtzenhouse","com-wintershouse":"Église Saint-Georges de Wintershouse","com-ohlungen":"Presbytère d’Ohlungen","com-uhlwiller":"Église d’Uhlwiller","com-kriegsheim":"Église catholique de Kriegsheim","com-rottelsheim":"Église Saint-Martin de Rottelsheim","com-huttendorf":"Église de Huttendorf","com-wissembourg":"Abbatiale Saint-Pierre-et-Paul de Wissembourg","com-fleckenstein":"Château de Fleckenstein","com-wasenbourg":"Ruines de la Wasenbourg","com-reichshoffen":"Musée du Fer de Reichshoffen","com-bouxwiller":"Musée du Pays de Hanau","com-pfaffenhoffen":"Musée de l’Image populaire","com-brumath":"Hôtel de ville de Brumath","com-sessenheim":"Église protestante de Sessenheim","com-seltz":"Église Saint-Étienne de Seltz","com-hunspach":"Église protestante de Hunspach","com-weyersheim":"Église de Weyersheim","com-hoerdt":"Église protestante de Hoerdt","com-geudertheim":"Église Saint-Blaise de Geudertheim","com-vendenheim":"Mairie de Vendenheim","com-reichstett":"Fort Rapp-Moltke","com-wantzenau":"Église Saint-Wendelin de La Wantzenau","com-schiltigheim":"Hôtel de ville de Schiltigheim","com-bischheim":"Hôtel de ville de Bischheim","com-herrlisheim":"Église Saint-Arbogast de Herrlisheim","com-mundolsheim":"Église protestante de Mundolsheim","hag-st-joseph":"Église Saint-Joseph","hag-bengele":"Square du Bengele","hag-gare":"Gare de Haguenau","hag-mediatheque":"Médiathèque de la Vieille-Île","hag-nautiland":"Nautiland","hag-parc-sports":"Parc des sports","hag-thurot":"Écoquartier Thurot","hag-bellevue":"Parc Bellevue","hag-pins":"Quartier des Pins","hag-schuman":"Place Robert Schuman","hag-loeb":"Espace sportif Sébastien Loeb","hag-jeux-nord-ouest":"Espace de jeux du nord-ouest","hag-missions":"Chapelle des Missions africaines"},"clues":{"lion-heads":"Deux têtes sculptées près du banc, vestiges de l'ancien château d'eau.","bucheron":"Statue d'Alfred Marzolff sur la place Robert-Schuman.","houblonniere":"Statue d'Alfred Marzolff, à photographier séparément du Bûcheron.","fontaine-abeilles":"Repère les angelots et la ruche au centre de la fontaine, près de Saint-Georges.","fontaine-dauphins":"Place d'Armes : photographie les dauphins sculptés sur le piédestal.","tour-pecheurs":"Tour médiévale et arche au bord de la Moder, quai des Pêcheurs.","tour-chevaliers":"Tour médiévale située face à l'Hôtel de Ville.","porte-wissembourg":"Ancienne porte fortifiée à l'extrémité nord de la Grand'rue.","eglise-st-georges":"Photographie la façade et son portail depuis l'espace public.","eglise-st-nicolas":"Grand'Rue : photographie la façade reconnaissable de l'église.","synagogue":"Rue du Grand-Rabbin-Bloch : objectif architectural depuis la voie publique.","theatre":"Place du Maire-Guntz : photographie la façade du théâtre.","maison-zuckmantel":"104 Grand'rue : vise l'oriel Renaissance et ses sculptures.","maison-cour-verte":"127 Grand'rue : cherche la tourelle et les galeries sur cour, depuis l'espace autorisé.","secherie":"Rue des Dominicains : détail industriel patrimonial à retrouver.","grenier-st-georges":"10 rue du Grenier : ancienne grange dîmière, façade patrimoniale.","grenier-hopital":"2 rue de la Filature : repère médiéval à photographier de la rue.","maison-anneaux":"5 rue des Anneaux : objectif de détail architectural.","moulin-dischlach":"Vestiges du moulin historique, secteur du cours de la Décapole.","presbytere":"5 rue du Presbytère : observe la tête sculptée au-dessus de la fenêtre.","mascaron-feuillu":"Détail sculpté sur un montant de porche en bois : ouvre l'œil !","mascaron-poste":"Cherche la figure couronnée au-dessus de l'entrée de la Poste.","mascaron-pigeons":"Une sculpture à trois visages, mission d'observation difficile.","parc-horloge":"Photographie l'horloge fleurie si elle est en place et visible.","halle-houblons":"Façade et détails de la halle, côté place du marché.","mairie":"La mairie, place Charles de Gaulle.","musee-historique":"9 rue du Maréchal Foch : objectif façade et détails du musée.","chapelle-annonciades":"Place Dr Albert Schweitzer : photographie l'extérieur de la chapelle.","eglise-protestante":"Place Dr Albert Schweitzer : façade depuis l'espace public.","chapelle-philomene":"Rue du Maréchal Foch : repère religieux historique.","parc-berges":"Objectif urbain nature : détail de mobilier ou passerelle publique à confirmer sur place.","jardin-philosophique":"Entre le canal de la Moder et le cimetière Saint-Nicolas : objectif jardin public.","place-neubourg":"Mission détail : façade, date gravée ou sculpture désignée par la photo.","memorial-14-18":"Photographie le monument commémoratif du parc de l’Horloge, en respectant le lieu de mémoire.","stras-cathedral":"Photographie la façade occidentale et sa flèche depuis la place de la Cathédrale, sans entrer dans une zone interdite.","stras-kammerzell":"Repère la façade à pans de bois richement sculptée, face à la cathédrale.","stras-palais-rohan":"Photographie la façade monumentale du palais depuis la place du Château.","stras-place-kleber":"Photographie la statue de Kléber ou l'ensemble de la place depuis l'espace piéton.","stras-aubette":"Repère la façade de l'Aubette sur la place Kléber et photographie ses lignes architecturales.","stras-gutenberg":"Photographie la statue de Gutenberg et les façades historiques de la place.","stras-st-thomas":"Photographie la façade de l'église depuis la place Saint-Thomas.","stras-benjamin-zix":"Retrouve les maisons à colombages et le canal visibles depuis la place.","stras-maison-tanneurs":"Photographie la célèbre maison à colombages au bord de l'eau, depuis le quai.","stras-ponts-couverts":"Cadre au moins une des tours médiévales et les canaux depuis un accès public.","stras-barrage-vauban":"Photographie le barrage et sa terrasse panoramique depuis les cheminements publics.","stras-mamcs":"Photographie l’entrée et la façade vitrée du musée côté place Hans-Jean-Arp. La photo de référence montre aussi le hall principal.","stras-gare":"Photographie la grande façade de la gare depuis la place de la Gare, sans gêner les voyageurs.","stras-republique":"Photographie l'ensemble monumental de la place et ses arbres remarquables.","stras-palais-rhin":"Repère le grand dôme et la façade du palais depuis la place de la République.","stras-universite":"Photographie la façade néo-Renaissance du Palais universitaire.","stras-orangerie":"Retrouve le pavillon Joséphine dans le parc et photographie sa façade depuis les allées publiques.","stras-lac-orangerie":"Photographie le lac et son petit embarcadère depuis le chemin piéton.","stras-parlement":"Photographie l'architecture courbe du Parlement européen depuis l'espace public extérieur.","stras-conseil-europe":"Photographie la façade du Palais de l'Europe depuis l'esplanade accessible au public.","stras-cedh":"Repère le bâtiment de la Cour et photographie son architecture depuis l'extérieur.","stras-place-austerlitz":"Photographie la place et son aménagement urbain, au sud de la Grande Île.","stras-krutenau":"Trouve une façade ancienne ou un détail architectural remarquable autour de la place du Pont-aux-Chats.","stras-deux-rives":"Photographie la passerelle piétonne qui relie la France et l'Allemagne au-dessus du Rhin.","stras-lieu-europe":"Photographie le bâtiment du Lieu d'Europe et son entrée depuis le parc.","com-marienthal":"Le grand sanctuaire de pèlerinage de Marienthal.","com-gros-chene":"Ce qui reste du vieux chêne, au cœur de la forêt de Haguenau.","com-walbourg":"L’ancienne abbatiale, sur la Grand Rue.","com-surbourg":"L’ancienne abbatiale Saint-Arbogast.","com-bischwiller-laub":"Le bâtiment du musée, place de la Mairie.","com-schweighouse":"Rue du Général de Gaulle.","com-kaltenhouse":"Sur la place de l’Église.","com-oberhoffen":"Rue de l’Église.","com-niederschaeffolsheim":"Au cœur du village, rue de l’Église.","com-batzendorf":"Rue de l’Église.","com-weitbruch-catholique":"Rue Principale.","com-weitbruch-protestante":"Rue Principale, l’autre église du village.","com-gries":"Rue Principale.","com-kurtzenhouse":"L’église partagée du village, rue du Village.","com-wintershouse":"Rue Principale.","com-ohlungen":"Rue de l’Église.","com-uhlwiller":"Rue de l’Église.","com-kriegsheim":"Au cœur du village.","com-rottelsheim":"Rue Principale.","com-huttendorf":"Rue de l’Église.","com-wissembourg":"La grande église gothique de Wissembourg.","com-fleckenstein":"La forteresse de grès rouge près de Lembach.","com-wasenbourg":"Au-dessus de Niederbronn, à rejoindre à pied.","com-reichshoffen":"Rue Jeanne d’Arc.","com-bouxwiller":"Place du Château, à Bouxwiller.","com-pfaffenhoffen":"À Pfaffenhoffen, rue du Docteur Albert Schweitzer.","com-brumath":"Rue Jacques Kablé.","com-sessenheim":"Reconnais son clocher à bulbe.","com-seltz":"Au centre de Seltz.","com-hunspach":"Rue Principale.","com-weyersheim":"Rue Baldung Grien.","com-hoerdt":"Rue de la Wantzenau.","com-geudertheim":"L’église en grès des Vosges, rue du Moulin.","com-vendenheim":"Rue Jean Holweg.","com-reichstett":"Aux abords du fort, à Reichstett.","com-wantzenau":"Place de l’Église.","com-schiltigheim":"Route de Bischwiller.","com-bischheim":"Route de Bischwiller, côté Bischheim.","com-herrlisheim":"Au centre de Herrlisheim.","com-mundolsheim":"Sur les hauteurs du village.","hag-st-joseph":"Rue de l’Église Saint-Joseph, à l’est de la ville.","hag-bengele":"Un coin de verdure dans l’est de la ville.","hag-gare":"La façade de la gare, place du Maire Brumbt.","hag-mediatheque":"Rue du Maire André Traband.","hag-nautiland":"L’entrée du centre aquatique, rue des Dominicains.","hag-parc-sports":"Rue du Moulin Neuf.","hag-thurot":"Au sud de la ville.","hag-bellevue":"Route de Strasbourg. Photographie le parc, sans personne.","hag-pins":"Rue des Carrières. Photographie le lieu, sans personne.","hag-schuman":"La place au bord de l’eau.","hag-loeb":"La façade, rue du Tournoi.","hag-jeux-nord-ouest":"Photographie le lieu, sans personne.","hag-missions":"La chapelle, rue des Missions Africaines, depuis l’extérieur."}};
const SHOP=[["catapult", "catapult", "🎯 Catapulte (détruit la protection d’un point)", 300], ["t0", "title", "Le Renard", 80], ["t1", "title", "Le Loup", 100], ["t2", "title", "Le Faucon", 120], ["t3", "title", "L’Invaincu", 160], ["t4", "title", "Ombre de la forêt", 180], ["t5", "title", "Fléau du Rhin", 200], ["t6", "title", "Écuyer d’Alsace", 100], ["t7", "title", "Sentinelle de la Moder", 150], ["t8", "title", "Chevalier de la Forêt Sainte", 250], ["t9", "title", "Gardien des Remparts", 300], ["t10", "title", "Baron des Vosges du Nord", 400], ["t11", "title", "Duc du Rhin", 600], ["t12", "title", "Landgrave d’Alsace", 900], ["t13", "title", "Légende de Barberousse", 1500], ["shield", "shield", "🛡️ Bouclier de série (sauve un jour manqué)", 100], ["armor-scout", "armor", "Éclaireur", 200], ["armor-soldier", "armor", "Soldat", 350], ["armor-hunter", "armor", "Chasseur", 500], ["armor-royal", "armor", "Garde Royal", 900], ["armor-black", "armor", "Chevalier Noir", 1200], ["armor-druid", "armor", "Druide", 1500], ["armor-alchemist", "armor", "Armure d’Alchimiste", 1800], ["armor-paladin", "armor", "Paladin", 2000], ["armor-shadow", "armor", "Armure des Ombres", 2500], ["armor-ice", "armor", "Armure de Glace", 2800], ["armor-dragon", "armor", "Dragon Élémentaire", 3000], ["armor-spectral", "armor", "Armure Spectrale", 3500]];
const MIN=60000,COOLDOWN=10*MIN,PROTECT=360*MIN;
const json=(s,d)=>new Response(JSON.stringify(d),{status:s,headers:{'content-type':'application/json','cache-control':'no-store'}});
const fail=(s,error,message,extra={})=>json(s,{error,message,...extra});
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const random=()=>hex(crypto.getRandomValues(new Uint8Array(24)));
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
async function hashPass(pass,salt){
 const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:100000},k,256));
}
let ready=false;
async function setup(db){
 if(ready)return;
 await db.batch([
  `CREATE TABLE IF NOT EXISTS players(id TEXT PRIMARY KEY,pseudo TEXT,salt TEXT,pass TEXT,xp INTEGER DEFAULT 0,coins INTEGER DEFAULT 0,gender TEXT DEFAULT 'homme',banner TEXT,equipped TEXT DEFAULT '{}',inventory TEXT DEFAULT '[]',last_capture INTEGER DEFAULT 0,fails INTEGER DEFAULT 0,locked_until INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,player TEXT,created INTEGER)`,
  `CREATE TABLE IF NOT EXISTS points(objective TEXT PRIMARY KEY,owner TEXT,captured_at INTEGER,protected_until INTEGER)`,
  `CREATE TABLE IF NOT EXISTS captures(player TEXT,objective TEXT,at INTEGER,xp INTEGER)`
 ].map(q=>db.prepare(q)));
 for(const c of ['players ADD COLUMN streak INTEGER DEFAULT 0','players ADD COLUMN streak_day TEXT','players ADD COLUMN best INTEGER DEFAULT 0','players ADD COLUMN takes INTEGER DEFAULT 0',"players ADD COLUMN pets TEXT DEFAULT '{}'"])try{await db.prepare('ALTER TABLE '+c).run()}catch(e){}
 await db.prepare('CREATE TABLE IF NOT EXISTS events(player TEXT,message TEXT,at INTEGER,seen INTEGER DEFAULT 0)').run();
 for(const c of ['players ADD COLUMN dist REAL DEFAULT 0','players ADD COLUMN last_obj TEXT'])try{await db.prepare('ALTER TABLE '+c).run()}catch(e){}
 await db.prepare('CREATE TABLE IF NOT EXISTS rewards(player TEXT,key TEXT,PRIMARY KEY(player,key))').run();
 await db.prepare('CREATE TABLE IF NOT EXISTS walls(objective TEXT PRIMARY KEY,until INTEGER)').run();
 try{await db.prepare('ALTER TABLE players ADD COLUMN recovery TEXT').run()}catch(e){}
 await db.prepare('CREATE TABLE IF NOT EXISTS reports(player TEXT,objective TEXT,reason TEXT,at INTEGER,PRIMARY KEY(player,objective))').run();
 try{await db.prepare("ALTER TABLE players ADD COLUMN extras TEXT DEFAULT '{}'").run()}catch(e){}
 await db.batch(['CREATE TABLE IF NOT EXISTS messages(id INTEGER PRIMARY KEY AUTOINCREMENT,sender TEXT,recipient TEXT,body TEXT,at INTEGER,seen INTEGER DEFAULT 0)','CREATE TABLE IF NOT EXISTS blocks(player TEXT,blocked TEXT,PRIMARY KEY(player,blocked))'].map(q=>db.prepare(q)));
 try{await db.prepare('ALTER TABLE players ADD COLUMN chest_day TEXT').run()}catch(e){}
 await db.prepare('CREATE TABLE IF NOT EXISTS income(objective TEXT PRIMARY KEY,captured INTEGER,periods INTEGER)').run();
 ready=true;
}
const day=t=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris'}).format(t);
const BONUS=[5,10,15,20,25,30,40];
// étendard : seuls des textes sans code sont renvoyés aux autres joueurs
const clean=b=>{if(!b||typeof b!=='object')return null;const o={};for(const k of ['shape','symbol','primary','secondary','pattern','trim','ornament','initials','clan','motto']){if(typeof b[k]!=='string')continue;const v=b[k].replace(/[<>"'`&\\]/g,'').slice(0,40);if((k==='primary'||k==='secondary')&&!/^#[0-9a-fA-F]{6}$/.test(v))continue;o[k]=v}return o};
const parse=(s,d)=>{try{return JSON.parse(s)??d}catch(e){return d}};
const pub=p=>({id:p.id,pseudo:p.pseudo,xp:p.xp,coins:p.coins,gender:p.gender,armor:parse(p.extras,{}).armor||null,armors:(parse(p.extras,{}).owned||[]).filter(a=>a.startsWith('armor-')),banner:parse(p.banner,null),equipped:parse(p.equipped,{}),inventory:parse(p.inventory,[])});
const byId=(db,id)=>db.prepare('SELECT * FROM players WHERE id=?').bind(id).first();
async function session(db,p){
 const t=random();
 await db.prepare('INSERT INTO sessions VALUES(?,?,?)').bind(await sha(t),p.id,Date.now()).run();
 return json(200,{token:t,me:pub(p)});
}
function meters(a,b,c,d){
 const r=Math.PI/180,h=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;
 return 12742000*Math.asin(Math.sqrt(h));
}
const SETS=[['Châtelain',['com-fleckenstein','com-wasenbourg','com-reichstett']],['Gardien des tours',['tour-pecheurs','tour-chevaliers','porte-wissembourg']],['Maître des fontaines',['fontaine-abeilles','fontaine-dauphins']]];
const monday=t=>{const d=new Date(day(t)+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return d.toISOString().slice(0,10)};
async function progress(db,id,now){
 const {results}=await db.prepare('SELECT objective,at FROM captures WHERE player=?').bind(id).all(),week=monday(now);
 const all=new Set(results.map(r=>r.objective)),w=results.filter(r=>monday(r.at)===week).map(r=>r.objective);
 const quests=[['q1','Capturer 3 églises ou chapelles',new Set(w.filter(o=>DATA.church.includes(o))).size,3,30],['q2','Visiter 2 villages',new Set(w.map(o=>DATA.town[o]).filter(v=>v&&v!=='Haguenau'&&v!=='Strasbourg')).size,2,30],['q3','Capturer 5 lieux différents',new Set(w).size,5,25]];
 const sets=SETS.map(([name,ids])=>[name,ids.filter(o=>all.has(o)).length,ids.length]);
 return {week,all,quests,sets};
}
async function reward(db,id,key,coins){
 const r=await db.prepare('INSERT OR IGNORE INTO rewards VALUES(?,?)').bind(id,key).run();
 if(!r.meta.changes)return 0;
 await db.prepare('UPDATE players SET coins=coins+? WHERE id=?').bind(coins,id).run();return coins;
}
async function extras(db,me,objective,now){
 const p=await progress(db,me.id,now);let gain=0;
 for(const [k,,n,max,c] of p.quests)if(n>=max)gain+=await reward(db,me.id,p.week+k,c);
 for(const [name,n,max] of p.sets)if(n>=max)gain+=await reward(db,me.id,'set:'+name,50);
 const a=DATA.o[me.last_obj],b=DATA.o[objective],km=a?Math.min(50,meters(a[0],a[1],b[0],b[1])/1000):0,total=(me.dist||0)+km;
 await db.prepare('UPDATE players SET dist=?,last_obj=? WHERE id=?').bind(total,objective,me.id).run();
 for(let i=Math.floor((me.dist||0)/5)+1;i<=Math.floor(total/5);i++)gain+=await reward(db,me.id,'km:'+i,20);
 return gain;
}
async function sections(db,me,now){
 const p=await progress(db,me.id,now),line=(text,done)=>({text,done});
 const {results}=await db.prepare('SELECT t.objective,p.pseudo FROM points t JOIN players p ON p.id=t.owner').all(),c={};
 for(const r of results){const v=DATA.town[r.objective];if(v){c[v]=c[v]||{};c[v][r.pseudo]=(c[v][r.pseudo]||0)+1}}
 const kings=Object.entries(c).flatMap(([v,o])=>{const [a,b]=Object.entries(o).sort((x,y)=>y[1]-x[1]);return b&&b[1]===a[1]?[]:[line('👑 '+v+' : '+a[0]+' ('+a[1]+')',true)]});
 const km=me.dist||0,emp=await emperor(db);
 return [
  {title:'⚜️ Empereur d’Alsace',lines:[emp?line(emp+' détient le plus de points',true):line('Titre libre : sois seul en tête pour le prendre.',false)]},
  {title:'📜 Quêtes de la semaine',lines:p.quests.map(([,t,n,max,c])=>line(t+' ('+Math.min(n,max)+'/'+max+') · 🪙 '+c,n>=max))},
  {title:'🏰 Collections',lines:p.sets.map(([t,n,max])=>line(t+' ('+n+'/'+max+') · titre et 🪙 50',n>=max))},
  {title:'🎁 Coffre de distance',lines:[line((km%5).toFixed(1)+' / 5 km avant le prochain coffre (🪙 20)',true)]},
  {title:'👑 Rois des communes',lines:kings.length?kings:[line('Aucun roi pour le moment.',false)]},
  {title:'📖 Carnet de découvertes',lines:p.all.size?[...p.all].filter(o=>DATA.names[o]).map(o=>line(DATA.names[o]+' : '+(DATA.facts[o]||DATA.clues[o]||''),true)):[line('Capture un lieu pour l’ajouter.',false)]}
 ];
}
async function emperor(db){
 const {results}=await db.prepare('SELECT p.pseudo,COUNT(*) AS n FROM points t JOIN players p ON p.id=t.owner GROUP BY t.owner ORDER BY n DESC LIMIT 2').all();
 return results[0]&&(!results[1]||results[0].n>results[1].n)?results[0].pseudo:null;
}
// Chaque lieu détenu rapporte 20 couronnes par tranche de 8 h (comptées à partir de la mise en place).
const INCOME=20,PERIOD=8*3600000,INCOME_START=Date.parse('2027-01-02T10:00:00+01:00');
async function collect(db,player,now){
 const n='CAST((?1-MAX(t.captured_at,?2))/?3 AS INTEGER)';
 const due=`COALESCE((SELECT SUM(MAX(0,${n}-COALESCE(i.periods,0))) FROM points t LEFT JOIN income i ON i.objective=t.objective AND i.captured=t.captured_at WHERE t.owner=?4),0)`;
 const [before,,after]=await db.batch([
  db.prepare(`SELECT ${due} AS due`).bind(now,INCOME_START,PERIOD,player),
  db.prepare(`UPDATE players SET coins=coins+?5*${due} WHERE id=?4`).bind(now,INCOME_START,PERIOD,player,INCOME),
  db.prepare(`INSERT OR REPLACE INTO income SELECT t.objective,t.captured_at,MAX(0,${n}) FROM points t WHERE t.owner=?4`).bind(now,INCOME_START,PERIOD,player)
 ]);
 return INCOME*before.results[0].due;
}
async function journal(db,me,now){
 const {results}=await db.prepare('SELECT DISTINCT objective FROM captures WHERE player=?').bind(me.id).all(),ids=results.map(r=>r.objective);
 const stras=ids.filter(i=>i.startsWith('stras-')).length,com=ids.filter(i=>i.startsWith('com-')).length,hag=ids.length-stras-com;
 const badges=[['👣','Premier pas','1 point capturé',ids.length,1],['🧭','Explorateur','10 lieux différents',ids.length,10],['👑','Conquérant','25 lieux différents',ids.length,25],['🏰','Maître de Haguenau','10 lieux à Haguenau',hag,10],['🥨','Strasbourgeois','10 lieux à Strasbourg',stras,10],['🌳','Voyageur','5 lieux dans les communes',com,5],['⚔️','Rival','1 point pris à un joueur',me.takes,1],['🔥','Fidèle','7 jours d’affilée',me.best,7]].map(([icon,name,goal,n,max])=>({icon,name,goal,n:Math.min(n,max),max}));
 const news=(await db.prepare('SELECT message,at FROM events WHERE player=? AND seen=0 ORDER BY at DESC LIMIT 10').bind(me.id).all()).results;
 if(news.length)await db.prepare('UPDATE events SET seen=1 WHERE player=? AND at<=?').bind(me.id,news[0].at).run();
 const alive=me.streak_day===day(now)||me.streak_day===day(now-86400000)||(parse(me.extras,{}).shield&&me.streak_day===day(now-172800000));
 return {chest:me.chest_day!==day(now),unread:(await db.prepare('SELECT COUNT(*) AS n FROM messages WHERE recipient=? AND seen=0').bind(me.id).first()).n,emperor:await emperor(db),sections:await sections(db,me,now),streak:alive?me.streak:0,today:me.streak_day===day(now),badges,pets:parse(me.pets,{}),news};
}
async function api(req,db,path){
 const m=req.method,now=Date.now();
 if(path==='/register'||path==='/login'){
  if(m!=='POST')return fail(405,'METHOD','Méthode non autorisée.');
  const b=await req.json().catch(()=>({})),pseudo=String(b.pseudo||''),password=String(b.password||''),id=pseudo.toLowerCase();
  if(!/^[A-Za-z0-9_-]{3,18}$/.test(pseudo))return fail(400,'BAD_PSEUDO','Pseudo : 3 à 18 caractères (lettres, chiffres, _ ou -).');
  if(password.length<8||password.length>100)return fail(400,'BAD_PASSWORD','Mot de passe : 8 caractères minimum.');
  let p=await byId(db,id);
  if(path==='/register'){
   if(p)return fail(409,'PSEUDO_TAKEN','Ce pseudo est déjà pris.');
   const salt=random();
   const r=await db.prepare('INSERT OR IGNORE INTO players(id,pseudo,salt,pass) VALUES(?,?,?,?)').bind(id,pseudo,salt,await hashPass(password,salt)).run();
   if(!r.meta.changes)return fail(409,'PSEUDO_TAKEN','Ce pseudo est déjà pris.');
   return session(db,await byId(db,id));
  }
  if(!p)return fail(401,'NO_ACCOUNT','Aucun compte avec ce pseudo : appuie d’abord sur « Créer un compte ».');
  if(p.locked_until>now)return fail(429,'LOCKED','Trop d’essais. Réessaie dans quelques minutes.');
  if(await hashPass(password,p.salt)!==p.pass){
   await db.prepare('UPDATE players SET fails=(fails+1)%10,locked_until=CASE WHEN fails>=9 THEN ? ELSE 0 END WHERE id=?').bind(now+15*MIN,id).run();
   return fail(401,'BAD_LOGIN','Mot de passe incorrect.');
  }
  await db.prepare('UPDATE players SET fails=0 WHERE id=?').bind(id).run();
  return session(db,p);
 }
 if(path==='/reset'&&m==='POST'){
  const b=await req.json().catch(()=>({})),password=String(b.password||''),p=await byId(db,String(b.pseudo||'').toLowerCase());
  if(password.length<8||password.length>100)return fail(400,'BAD_PASSWORD','Nouveau mot de passe : 8 caractères minimum.');
  if(p&&p.locked_until>now)return fail(429,'LOCKED','Trop d’essais. Réessaie dans quelques minutes.');
  if(!p||!p.recovery||p.recovery!==await sha(String(b.code||'').trim().toLowerCase())){
   if(p)await db.prepare('UPDATE players SET fails=(fails+1)%10,locked_until=CASE WHEN fails>=9 THEN ? ELSE 0 END WHERE id=?').bind(now+15*MIN,p.id).run();
   return fail(401,'BAD_CODE','Pseudo ou code de secours incorrect.');
  }
  const salt=random();
  await db.batch([db.prepare('UPDATE players SET salt=?,pass=?,recovery=NULL,fails=0 WHERE id=?').bind(salt,await hashPass(password,salt),p.id),db.prepare('DELETE FROM sessions WHERE player=?').bind(p.id)]);
  return session(db,p);
 }
 if(path==='/points'&&m==='GET'){
  const {results}=await db.prepare('SELECT t.*,p.pseudo,p.gender,p.banner,p.equipped,p.extras FROM points t JOIN players p ON p.id=t.owner').all();
  const titles={};for(const r of (await db.prepare('SELECT pseudo,extras FROM players').all()).results){const x=SHOP.find(y=>y[0]===parse(r.extras,{}).title);if(x)titles[r.pseudo.toLowerCase()]=x[2]}
  return json(200,{now,titles,points:results.map(r=>({objective:r.objective,capturedAt:r.captured_at,protectedUntil:r.protected_until,owner:{pseudo:r.pseudo,gender:r.gender,armor:parse(r.extras,{}).armor||null,banner:clean(parse(r.banner,null)),pet:parse(r.equipped,{}).Compagnon||null}}))});
 }
 if(path==='/leaderboard'&&m==='GET'){
  const {results}=await db.prepare('SELECT p.pseudo,p.xp,p.extras,COUNT(c.player) AS captures FROM players p LEFT JOIN captures c ON c.player=p.id GROUP BY p.id ORDER BY p.xp DESC,captures DESC LIMIT 100').all();
  return json(200,{players:results.map(({extras,...r})=>({...r,title:(SHOP.find(x=>x[0]===parse(extras,{}).title)||[])[2]||null})),emperor:await emperor(db)});
 }
 const token=(req.headers.get('authorization')||'').replace(/^Bearer /,'');
 const s=token&&await db.prepare('SELECT player FROM sessions WHERE token=?').bind(await sha(token)).first();
 const me=s&&await byId(db,s.player);
 if(!me)return fail(401,'UNAUTHORIZED','Connexion requise.');
 if(path==='/journal'&&m==='GET'){
  const income=await collect(db,me.id,now),fresh=await byId(db,me.id);
  return json(200,{...await journal(db,fresh,now),income,coins:fresh.coins});
 }
 // Compte de test du créateur : tout est débloqué une seule fois. L'ancien état est gardé dans extras.backup.
 if(path==='/me'&&m==='GET'&&me.id==='lelazius'){
  const bag=parse(me.inventory,[]);
  if(!bag.includes(BETA_PET)){
   const v=JSON.stringify([...bag,BETA_PET]);
   await db.prepare('UPDATE players SET inventory=? WHERE id=?').bind(v,me.id).run();me.inventory=v;
  }
  const ex=parse(me.extras,{});
  const news=['armor-shadow','armor-alchemist','armor-ice','armor-spectral','armor-beta'].filter(a=>!(ex.owned||[]).includes(a));
  if(ex.testpack&&news.length){
   ex.owned=[...(ex.owned||[]),...news];const v=JSON.stringify(ex);
   await db.prepare('UPDATE players SET extras=? WHERE id=?').bind(v,me.id).run();me.extras=v;
  }
  if(!ex.testpack){
   const inv=parse(me.inventory,[]),owned=ex.owned||[];
   ex.testpack=true;ex.backup={xp:me.xp,coins:me.coins,inventory:inv,owned,shield:!!ex.shield,catapult:!!ex.catapult};
   ex.owned=[...new Set([...owned,...SHOP.filter(x=>x[1]==='title'||x[1]==='armor').map(x=>x[0])])];
   ex.shield=true;ex.catapult=true;
   const all=[...new Set([...inv,...Object.keys(DATA.g).filter(i=>i.startsWith('pet_'))])];
   await db.prepare('UPDATE players SET xp=MAX(xp,100000),coins=MAX(coins,100000),inventory=?,extras=? WHERE id=?').bind(JSON.stringify(all),JSON.stringify(ex),me.id).run();
   return json(200,pub(await byId(db,me.id)));
  }
 }
 if(path==='/me'&&m==='GET')return json(200,pub(me));
 if(path==='/me'&&m==='PUT'){
  const b=await req.json().catch(()=>({})),inv=parse(me.inventory,[]),eq={};
  for(const [slot,id] of Object.entries(b.equipped||{})){const g=DATA.g[id];if(g&&g[0]===slot&&inv.includes(id))eq[slot]=id}
  const banner=b.banner&&JSON.stringify(b.banner).length<3000?JSON.stringify(b.banner):me.banner;
  await db.prepare('UPDATE players SET gender=?,banner=?,equipped=? WHERE id=?').bind(b.gender==='femme'?'femme':'homme',banner,JSON.stringify(eq),me.id).run();
  return json(200,pub(await byId(db,me.id)));
 }
 if(path==='/buy'&&m==='POST'){
  const {itemId}=await req.json().catch(()=>({})),g=Object.hasOwn(DATA.g,itemId)&&DATA.g[itemId],inv=parse(me.inventory,[]);
  if(!g||itemId===BETA_PET)return fail(404,'NO_ITEM','Objet inconnu.');
  if(inv.includes(itemId))return fail(409,'OWNED','Déjà possédé.');
  const [,xp,cost]=g;
  if(me.xp<xp)return fail(403,'NEED_XP','Il te manque '+(xp-me.xp)+' XP.');
  if(me.coins<cost)return fail(403,'NEED_COINS','Il te manque '+(cost-me.coins)+' pièces.');
  const r=await db.prepare('UPDATE players SET coins=coins-?,inventory=? WHERE id=? AND coins>=? AND inventory=?').bind(cost,JSON.stringify([...inv,itemId]),me.id,cost,me.inventory).run();
  if(!r.meta.changes)return fail(409,'RETRY','Réessaie.');
  return json(200,pub(await byId(db,me.id)));
 }
 if(path==='/recovery'&&m==='POST'){
  const code=random().slice(0,12);
  await db.prepare('UPDATE players SET recovery=? WHERE id=?').bind(await sha(code),me.id).run();
  return json(200,{code});
 }
 if(path==='/report'&&m==='POST'){
  const b=await req.json().catch(()=>({})),o=String(b.objective||''),reason=String(b.reason||'').slice(0,200);
  if(!Object.hasOwn(DATA.o,o)||!reason)return fail(400,'BAD_REPORT','Signalement incomplet.');
  await db.prepare('INSERT OR REPLACE INTO reports VALUES(?,?,?,?)').bind(me.id,o,reason,now).run();
  return json(200,{ok:true});
 }
 if(path==='/reports'&&m==='GET'){
  if(me.id!=='lelazius')return fail(403,'FORBIDDEN','Réservé au créateur du jeu.');
  const {results}=await db.prepare('SELECT * FROM reports ORDER BY at DESC LIMIT 50').all();
  return json(200,{reports:results.map(r=>({name:DATA.names[r.objective]||r.objective,player:r.player,reason:r.reason}))});
 }
 if(path==='/extras'){
  const ex=parse(me.extras,{});ex.owned=ex.owned||[];
  const back={crown:500,halo:300,flag:200,glow:250,'aura-fire':400,'aura-ice':400,'aura-star':400},old=ex.owned.filter(i=>back[i]);
  if(old.length){
   ex.owned=ex.owned.filter(i=>!back[i]);delete ex.head;delete ex.side;delete ex.ground;delete ex.aura;
   await db.prepare('UPDATE players SET coins=coins+?,extras=? WHERE id=? AND extras IS ?').bind(old.reduce((a,i)=>a+back[i],0),JSON.stringify(ex),me.id,me.extras).run();
   Object.assign(me,await byId(db,me.id));
  }
  if(m==='POST'){
   const {id}=await req.json().catch(()=>({})),item=SHOP.find(x=>x[0]===id)||(ex.owned.includes(id)&&BETA.find(x=>x[0]===id));
   if(!item)return fail(404,'NO_ITEM','Article inconnu.');
   const [,type,,price]=item,consumable=type==='shield'||type==='catapult';
   if(consumable&&ex[type])return fail(409,'OWNED','Tu en as déjà un en réserve.');
   let cost=0;
   if(consumable){ex[type]=true;cost=price}
   else if(!ex.owned.includes(id)){ex.owned.push(id);ex[type]=id;cost=price}
   else ex[type]=ex[type]===id?null:id;
   const r=await db.prepare('UPDATE players SET coins=coins-?,extras=? WHERE id=? AND coins>=? AND extras IS ?').bind(cost,JSON.stringify(ex),me.id,cost,me.extras).run();
   if(!r.meta.changes)return fail(403,'NEED_COINS',me.coins<cost?'Il te manque '+(cost-me.coins)+' couronnes.':'Réessaie.');
  }
  const now2=await byId(db,me.id),e=parse(now2.extras,{});
  return json(200,{shop:SHOP,state:{...e,owned:e.owned||[]},me:pub(now2)});
 }
 if(path==='/profile'&&m==='GET'){
  const p=await byId(db,String(new URL(req.url).searchParams.get('pseudo')||'').toLowerCase());
  if(!p)return fail(404,'NO_PLAYER','Joueur introuvable.');
  const held=(await db.prepare('SELECT COUNT(*) AS n FROM points WHERE owner=?').bind(p.id).first()).n;
  const caps=(await db.prepare('SELECT COUNT(*) AS n FROM captures WHERE player=?').bind(p.id).first()).n;
  const blocked=!!await db.prepare('SELECT 1 AS x FROM blocks WHERE player=? AND blocked=?').bind(me.id,p.id).first();
  return json(200,{pseudo:p.pseudo,xp:p.xp,gender:p.gender,armor:parse(p.extras,{}).armor||null,banner:clean(parse(p.banner,null)),pet:parse(p.equipped,{}).Compagnon||null,title:(SHOP.find(x=>x[0]===parse(p.extras,{}).title)||[])[2]||null,held,captures:caps,emperor:await emperor(db)===p.pseudo,blocked,self:p.id===me.id});
 }
 if(path==='/messages'&&m==='GET'){
  const {results}=await db.prepare('SELECT x.id,x.body,x.at,x.seen,x.recipient=?1 AS received,a.pseudo AS sender,b.pseudo AS recipient FROM messages x JOIN players a ON a.id=x.sender JOIN players b ON b.id=x.recipient WHERE x.sender=?1 OR x.recipient=?1 ORDER BY x.id DESC LIMIT 60').bind(me.id).all();
  await db.prepare('UPDATE messages SET seen=1 WHERE recipient=? AND id<=?').bind(me.id,results[0]?results[0].id:0).run();
  return json(200,{messages:results});
 }
 if(path==='/messages'&&m==='POST'){
  const b=await req.json().catch(()=>({})),text=String(b.body||'').trim().slice(0,300),to=await byId(db,String(b.to||'').toLowerCase());
  if(!to||to.id===me.id)return fail(404,'NO_PLAYER','Joueur introuvable.');
  if(!text)return fail(400,'EMPTY','La missive est vide.');
  if(await db.prepare('SELECT 1 AS x FROM blocks WHERE (player=?1 AND blocked=?2) OR (player=?2 AND blocked=?1)').bind(me.id,to.id).first())return fail(403,'BLOCKED','Impossible d’écrire à ce joueur.');
  if((await db.prepare('SELECT COUNT(*) AS n FROM messages WHERE sender=? AND at>?').bind(me.id,now-60*MIN).first()).n>=20)return fail(429,'TOO_MANY','Trop de missives. Réessaie plus tard.');
  await db.prepare('INSERT INTO messages(sender,recipient,body,at) VALUES(?,?,?,?)').bind(me.id,to.id,text,now).run();
  return json(200,{ok:true});
 }
 if(path==='/block'&&m==='POST'){
  const b=await req.json().catch(()=>({})),p=await byId(db,String(b.pseudo||'').toLowerCase());
  if(!p||p.id===me.id)return fail(404,'NO_PLAYER','Joueur introuvable.');
  const q=b.block?'INSERT OR IGNORE INTO blocks VALUES(?,?)':'DELETE FROM blocks WHERE player=? AND blocked=?';
  await db.prepare(q).bind(me.id,p.id).run();return json(200,{ok:true});
 }
 if(path==='/catapult'&&m==='POST'){
  const b=await req.json().catch(()=>({})),ex=parse(me.extras,{});
  const pt=await db.prepare('SELECT * FROM points WHERE objective=?').bind(String(b.objective)).first();
  if(!ex.catapult)return fail(403,'NO_CATAPULT','Achète d’abord une catapulte dans la Boutique (Objets).');
  if(!pt||pt.owner===me.id||pt.protected_until<=now)return fail(409,'NOTHING','Il n’y a aucune protection à détruire ici.');
  ex.catapult=false;
  const used=await db.prepare('UPDATE players SET extras=? WHERE id=? AND extras IS ?').bind(JSON.stringify(ex),me.id,me.extras).run();
  if(!used.meta.changes)return fail(409,'RETRY','Réessaie.');
  await db.batch([
   db.prepare('UPDATE points SET protected_until=? WHERE objective=?').bind(now,pt.objective),
   db.prepare('DELETE FROM walls WHERE objective=?').bind(pt.objective),
   db.prepare('INSERT INTO events(player,message,at) VALUES(?,?,?)').bind(pt.owner,me.pseudo+' a détruit à la catapulte la protection de : {'+pt.objective+'}',now)
  ]);
  return json(200,{ok:true});
 }
 if(path==='/chest'&&m==='POST'){
  const r=await db.prepare('UPDATE players SET coins=coins+20,chest_day=? WHERE id=? AND chest_day IS NOT ?').bind(day(now),me.id,day(now)).run();
  if(!r.meta.changes)return fail(409,'TAKEN','Coffre déjà ouvert aujourd’hui.');
  return json(200,{coins:20,me:pub(await byId(db,me.id))});
 }
 if(path==='/wall'&&m==='POST'){
  const {objective}=await req.json().catch(()=>({}));
  const pt=await db.prepare('SELECT * FROM points WHERE objective=?').bind(String(objective)).first();
  if(!pt||pt.owner!==me.id)return fail(403,'NOT_YOURS','Ce point ne t’appartient pas.');
  const pay=await db.prepare('UPDATE players SET coins=coins-150 WHERE id=? AND coins>=150').bind(me.id).run();
  if(!pay.meta.changes)return fail(403,'NEED_COINS','Il faut 150 couronnes.');
  const until=Math.max(pt.protected_until,now)+480*MIN;
  const wall=await db.prepare('INSERT INTO walls VALUES(?,?) ON CONFLICT(objective) DO UPDATE SET until=excluded.until WHERE walls.until<=?').bind(pt.objective,until,now).run();
  if(!wall.meta.changes){await db.prepare('UPDATE players SET coins=coins+150 WHERE id=?').bind(me.id).run();return fail(409,'WALLED','Une muraille protège déjà ce point.')}
  await db.prepare('UPDATE points SET protected_until=? WHERE objective=? AND owner=?').bind(until,pt.objective,me.id).run();
  return json(200,{me:pub(await byId(db,me.id)),protectedUntil:until});
 }
 if(path==='/capture'&&m==='POST'){
  const f=await req.formData(),objective=String(f.get('objective')||'');
  if(!Object.hasOwn(DATA.o,objective))return fail(404,'NO_OBJECTIVE','Objectif inconnu.');
  const photo=f.get('photo');
  if(!photo||typeof photo==='string'||!photo.size)return fail(400,'BAD_PHOTO','Photo invalide.');
  const [olat,olon,radius,baseXp,coins]=DATA.o[objective];
  const lat=parseFloat(f.get('lat')),lon=parseFloat(f.get('lon')),acc=parseFloat(f.get('acc'));
  if(!(acc>=0&&acc<=75))return fail(403,'GPS_IMPRECISE','Signal GPS trop imprécis.');
  const dist=meters(lat,lon,olat,olon);
  if(!(dist<=radius))return fail(403,'TOO_FAR','Tu es trop loin de l’objectif (rayon '+radius+' m).');
  const pt=await db.prepare('SELECT * FROM points WHERE objective=?').bind(objective).first();
  const refused=()=>fail(423,pt&&pt.owner===me.id?'ALREADY_YOURS':'PROTECTED',pt&&pt.owner===me.id?'Ce point est déjà à toi.':'Point protégé.',{retryAfterMs:pt?pt.protected_until-now:0});
  if(pt&&pt.protected_until>now)return refused();
  const lock=await db.prepare('UPDATE players SET last_capture=? WHERE id=? AND last_capture<=?').bind(now,me.id,now-COOLDOWN).run();
  if(!lock.meta.changes){const wait=Math.max(1,me.last_capture+COOLDOWN-now);return fail(429,'COOLDOWN','Patiente encore '+Math.ceil(wait/MIN)+' min avant ta prochaine capture.',{retryAfterMs:wait})}
  if(pt)await collect(db,pt.owner,now);
  const take=await db.prepare('INSERT INTO points VALUES(?,?,?,?) ON CONFLICT(objective) DO UPDATE SET owner=excluded.owner,captured_at=excluded.captured_at,protected_until=excluded.protected_until WHERE points.protected_until<=excluded.captured_at').bind(objective,me.id,now,now+PROTECT).run();
  if(!take.meta.changes){await db.prepare('UPDATE players SET last_capture=? WHERE id=?').bind(me.last_capture,me.id).run();return refused()}
  const last=await db.prepare('SELECT at FROM captures WHERE player=? AND objective=? AND xp>0 ORDER BY at DESC LIMIT 1').bind(me.id,objective).first();
  const takenFromOther=!!(pt&&pt.owner!==me.id),xpLocked=!!(last&&now-last.at<1440*MIN);
  const xp=xpLocked?0:Math.round(baseXp*(takenFromOther?1.2:1));
  const today=day(now),first=me.streak_day!==today;
  const ex=parse(me.extras,{}),saved=first&&ex.shield&&me.streak_day===day(now-172800000);
  if(saved){ex.shield=false;await db.prepare('UPDATE players SET extras=? WHERE id=?').bind(JSON.stringify(ex),me.id).run()}
  const streak=first?(saved||me.streak_day===day(now-86400000)?me.streak+1:1):me.streak,bonus=first?BONUS[Math.min(streak,7)-1]:0;
  const pets=parse(me.pets,{}),pet=parse(me.equipped,{}).Compagnon;
  if(pet)pets[pet]=(pets[pet]||0)+1;
  await db.prepare('UPDATE players SET coins=coins+?,streak=?,streak_day=?,best=MAX(best,?),takes=takes+?,pets=? WHERE id=?').bind(bonus,streak,today,streak,takenFromOther?1:0,JSON.stringify(pets),me.id).run();
  if(takenFromOther)await db.prepare('INSERT INTO events(player,message,at) VALUES(?,?,?)').bind(pt.owner,me.pseudo+' t’a pris un point : {'+objective+'}',now).run();
  await db.batch([
   db.prepare('UPDATE players SET xp=xp+?,coins=coins+? WHERE id=?').bind(xp,coins,me.id),
   db.prepare('INSERT INTO captures VALUES(?,?,?,?)').bind(me.id,objective,now,xp)
  ]);
  const extra=await extras(db,me,objective,now);
  return json(200,{ok:true,xp,coins:coins+bonus+extra,fact:DATA.facts[objective]||null,bonus,streak,takenFromOther,xpLocked,protectedUntil:now+PROTECT,protectionHours:6});
 }
 return fail(404,'NOT_FOUND','Route inconnue.');
}
export default{
 async fetch(req,env){
  const {pathname}=new URL(req.url);
  if(!pathname.startsWith('/api/'))return env.ASSETS.fetch(req);
  if(!env.DB)return fail(500,'NO_DB','Base de données non reliée (liaison DB manquante).');
  try{await setup(env.DB);return await api(req,env.DB,pathname.slice(4))}
  catch(e){console.error(e);return fail(500,'SERVER','Erreur du serveur. Réessaie.')}
 }
};
