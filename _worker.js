// Serveur de Monument Conquest (Cloudflare Pages + base D1 liée sous le nom DB)
const DATA={"o":{"lion-heads":[48.81213,7.79486,35,100,60],"bucheron":[48.81245,7.79395,30,100,60],"houblonniere":[48.8126,7.79415,30,100,60],"fontaine-abeilles":[48.81361,7.78611,30,120,70],"fontaine-dauphins":[48.81405,7.7903,30,100,60],"tour-pecheurs":[48.81472,7.79278,40,150,90],"tour-chevaliers":[48.8181,7.78734,35,150,90],"porte-wissembourg":[48.821,7.79145,40,150,90],"porte-chevaliers":[48.8181,7.78734,35,150,90],"eglise-st-georges":[48.81389,7.78667,45,100,60],"eglise-st-nicolas":[48.82028,7.79222,45,100,60],"synagogue":[48.8139,7.79077,40,140,80],"theatre":[48.8127,7.78884,35,100,60],"maison-zuckmantel":[48.81472,7.79083,25,140,80],"maison-cour-verte":[48.81694,7.79222,30,140,80],"secherie":[48.8158,7.79215,35,180,110],"grenier-st-georges":[48.81278,7.78528,35,140,80],"grenier-hopital":[48.8189,7.7879,35,140,80],"maison-anneaux":[48.81333,7.78833,25,180,110],"moulin-dischlach":[48.8152,7.7916,35,140,80],"presbytere":[48.8136,7.7869,25,180,110],"mascaron-feuillu":[48.81515,7.7895,20,200,120],"mascaron-neubourg":[48.8156,7.7901,20,200,120],"mascaron-poste":[48.815,7.7899,25,200,120],"mascaron-pigeons":[48.8147,7.79,25,220,130],"parc-horloge":[48.813,7.7835,40,100,60],"halle-houblons":[48.8153,7.7895,40,100,60],"mairie":[48.818,7.7875,40,100,60],"musee-historique":[48.8167,7.7883,35,110,65],"chapelle-annonciades":[48.8175,7.787,35,140,80],"eglise-protestante":[48.8172,7.7867,35,110,65],"chapelle-philomene":[48.8162,7.7878,35,140,80],"musee-bagage":[48.8135,7.7872,30,110,65],"parc-berges":[48.816,7.795,45,100,60],"jardin-philosophique":[48.822,7.795,45,130,75],"place-armes":[48.8141,7.7902,35,90,55],"place-neubourg":[48.8156,7.7901,30,100,60],"memorial-14-18":[48.81047,7.784613,35,150,90],"stras-cathedral":[48.5819,7.7509,55,220,130],"stras-kammerzell":[48.58165,7.75045,30,150,90],"stras-palais-rohan":[48.58035,7.75155,40,160,95],"stras-place-kleber":[48.5832,7.7469,45,120,70],"stras-aubette":[48.58345,7.74635,30,150,90],"stras-gutenberg":[48.58135,7.74785,35,120,70],"stras-st-thomas":[48.58055,7.74455,40,150,90],"stras-benjamin-zix":[48.58125,7.74065,35,150,90],"stras-maison-tanneurs":[48.58105,7.74025,30,150,90],"stras-ponts-couverts":[48.58035,7.73895,45,200,120],"stras-barrage-vauban":[48.57975,7.73755,45,200,120],"stras-mamcs":[48.57955,7.73605,40,160,95],"stras-gare":[48.58525,7.73465,50,120,70],"stras-republique":[48.58745,7.75035,45,150,90],"stras-palais-rhin":[48.5878,7.75005,40,190,115],"stras-universite":[48.5849,7.7662,40,150,90],"stras-orangerie":[48.59715,7.7692,45,150,90],"stras-lac-orangerie":[48.59625,7.7701,40,120,70],"stras-parlement":[48.59757,7.7689,55,220,130],"stras-conseil-europe":[48.5959,7.77145,45,180,105],"stras-cedh":[48.59465,7.77235,40,200,120],"stras-place-austerlitz":[48.57965,7.75335,35,110,65],"stras-krutenau":[48.5792,7.7561,45,120,70],"stras-deux-rives":[48.56745,7.7971,50,180,105],"stras-lieu-europe":[48.5967,7.7727,35,150,90],"com-marienthal":[48.77918,7.81681,60,150,90],"com-gros-chene":[48.85151,7.86397,50,200,120],"com-walbourg":[48.88481,7.78958,50,150,90],"com-surbourg":[48.90954,7.84731,50,200,120],"com-bischwiller-laub":[48.76812,7.85958,40,140,80],"com-schweighouse":[48.82086,7.73886,45,100,60],"com-kaltenhouse":[48.79117,7.83414,45,100,60],"com-oberhoffen":[48.78271,7.86234,45,100,60],"com-niederschaeffolsheim":[48.77172,7.73966,45,100,60],"com-batzendorf":[48.78309,7.70601,45,100,60],"com-weitbruch-catholique":[48.75443,7.77649,45,100,60],"com-weitbruch-protestante":[48.75332,7.7757,45,100,60],"com-gries":[48.75176,7.81411,45,100,60],"com-kurtzenhouse":[48.74065,7.8028,45,100,60],"com-wintershouse":[48.79163,7.69916,45,100,60],"com-ohlungen":[48.81111,7.69972,45,100,60],"com-uhlwiller":[48.82043,7.67409,45,100,60],"com-kriegsheim":[48.7578,7.72834,45,100,60],"com-rottelsheim":[48.75572,7.71541,45,100,60],"com-huttendorf":[48.80254,7.63916,45,100,60]},"g":{"cap":["T\u00eate",100,80],"helm_knight":["T\u00eate",500,260],"helm_viking":["T\u00eate",800,380],"crown":["T\u00eate",1200,450],"sword_wood":["Arme",0,60],"sword_steel":["Arme",250,180],"sword_fire":["Arme",800,420],"sword_legend":["Arme",1800,780],"shield_wood":["Bouclier",0,70],"shield_iron":["Bouclier",250,190],"shield_royal":["Bouclier",1200,520],"armor":["Armure",500,240],"armor_shadow":["Armure",800,430],"dragon":["Armure",2500,900],"aura":["Aura",1800,650],"pet_wolf":["Compagnon",1200,220],"pet_eagle":["Compagnon",1800,360],"pet_fox":["Compagnon",800,280],"pet_dragon":["Compagnon",6500,700],"pet_owl":["Compagnon",1200,440],"pet_lion":["Compagnon",8000,850],"pet_dog":["Compagnon",100,90],"pet_cat":["Compagnon",100,100],"pet_horse":["Compagnon",2500,500],"pet_panther":["Compagnon",4200,680],"pet_phoenix":["Compagnon",17500,1000],"spear":["Arme",100,120],"battle_axe":["Arme",250,210],"bow":["Arme",500,290],"mace":["Arme",800,360],"daggers":["Arme",1200,510],"staff":["Arme",1800,720],"crossbow":["Arme",500,310],"halberd":["Arme",800,390],"war_mace":["Arme",1200,520],"rapier":["Arme",1200,540],"greatsword":["Arme",1800,760],"wand":["Arme",2500,980],"armor_leather":["Armure",100,130],"armor_silver":["Armure",1200,560],"armor_royal":["Armure",2500,1100],"belt":["Ceinture",500,230],"ring":["Bijou",800,300],"amulet":["Bijou",1200,420],"wings":["Aura",1800,690],"banner_charm":["Bijou",500,260],"pet_squirrel":["Compagnon",250,120],"pet_rabbit":["Compagnon",500,170],"pet_deer":["Compagnon",3300,620],"pet_griffin":["Compagnon",12000,920],"pet_dragon_ancient":["Compagnon",30000,1200],"pet_spectral_wolf":["Compagnon",5300,680]}};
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
 ready=true;
}
const parse=(s,d)=>{try{return JSON.parse(s)??d}catch(e){return d}};
const pub=p=>({id:p.id,pseudo:p.pseudo,xp:p.xp,coins:p.coins,gender:p.gender,banner:parse(p.banner,null),equipped:parse(p.equipped,{}),inventory:parse(p.inventory,[])});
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
 if(path==='/points'&&m==='GET'){
  const {results}=await db.prepare('SELECT t.*,p.pseudo,p.gender,p.banner,p.equipped FROM points t JOIN players p ON p.id=t.owner').all();
  return json(200,{now,points:results.map(r=>({objective:r.objective,capturedAt:r.captured_at,protectedUntil:r.protected_until,owner:{pseudo:r.pseudo,gender:r.gender,banner:parse(r.banner,null),pet:parse(r.equipped,{}).Compagnon||null}}))});
 }
 if(path==='/leaderboard'&&m==='GET'){
  const {results}=await db.prepare('SELECT p.pseudo,p.xp,COUNT(c.player) AS captures FROM players p LEFT JOIN captures c ON c.player=p.id GROUP BY p.id ORDER BY p.xp DESC,captures DESC LIMIT 100').all();
  return json(200,{players:results});
 }
 const token=(req.headers.get('authorization')||'').replace(/^Bearer /,'');
 const s=token&&await db.prepare('SELECT player FROM sessions WHERE token=?').bind(await sha(token)).first();
 const me=s&&await byId(db,s.player);
 if(!me)return fail(401,'UNAUTHORIZED','Connexion requise.');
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
  if(!g)return fail(404,'NO_ITEM','Objet inconnu.');
  if(inv.includes(itemId))return fail(409,'OWNED','Déjà possédé.');
  const [,xp,cost]=g;
  if(me.xp<xp)return fail(403,'NEED_XP','Il te manque '+(xp-me.xp)+' XP.');
  if(me.coins<cost)return fail(403,'NEED_COINS','Il te manque '+(cost-me.coins)+' pièces.');
  const r=await db.prepare('UPDATE players SET coins=coins-?,inventory=? WHERE id=? AND coins>=? AND inventory=?').bind(cost,JSON.stringify([...inv,itemId]),me.id,cost,me.inventory).run();
  if(!r.meta.changes)return fail(409,'RETRY','Réessaie.');
  return json(200,pub(await byId(db,me.id)));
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
  const take=await db.prepare('INSERT INTO points VALUES(?,?,?,?) ON CONFLICT(objective) DO UPDATE SET owner=excluded.owner,captured_at=excluded.captured_at,protected_until=excluded.protected_until WHERE points.protected_until<=excluded.captured_at').bind(objective,me.id,now,now+PROTECT).run();
  if(!take.meta.changes){await db.prepare('UPDATE players SET last_capture=? WHERE id=?').bind(me.last_capture,me.id).run();return refused()}
  const last=await db.prepare('SELECT at FROM captures WHERE player=? AND objective=? AND xp>0 ORDER BY at DESC LIMIT 1').bind(me.id,objective).first();
  const takenFromOther=!!(pt&&pt.owner!==me.id),xpLocked=!!(last&&now-last.at<1440*MIN);
  const xp=xpLocked?0:Math.round(baseXp*(takenFromOther?1.2:1));
  await db.batch([
   db.prepare('UPDATE players SET xp=xp+?,coins=coins+? WHERE id=?').bind(xp,coins,me.id),
   db.prepare('INSERT INTO captures VALUES(?,?,?,?)').bind(me.id,objective,now,xp)
  ]);
  return json(200,{ok:true,xp,coins,takenFromOther,xpLocked,protectedUntil:now+PROTECT,protectionHours:6});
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
