/* Branchement du carnet (carnet.js) dans Everything is Métamorph (V04.03.00).
   Chargé en fin de page par <script src="carnet.js"> puis <script src="carnet_jeu.js">. À reporter dans les sources de construction.
   Récompenses en ADN ; rien ne se perd si l'on saute un jour. */
(function(){
const B=window.MMC;if(!B)return;const CA=m=>60*m,RA=m=>250*m;
const en=()=>B.S.lang==='en';const menuOn=()=>{const m=document.getElementById('menu');return !!m&&!m.hidden};
const st=()=>B.SAVE.st||{};
function addDna(n){const s=B.SAVE;s.dna=(s.dna||0)+n;s.dnaTotal=(s.dnaTotal||0)+n}
if(window.Carnet)Carnet.init({id:'metamorph',lang:()=>en()?'en':'fr',data:()=>B.SAVE,persist:()=>B.save(),
 visible:menuOn,canAuto:()=>(st().games||0)>0,pos:{right:'282px',top:'16px'},
 counters:()=>{const t=st();let dex=0,sh=0;try{dex=B.caught();sh=B.shiny()}catch(e){}return{games:t.games||0,wins:t.wins||0,eaten:t.eaten||0,rocks:t.rocks||0,cuts:t.cuts||0,daily:t.dailyN||0,champ:t.champWins||0,boss:t.bossKills||0,amet:t.amet||0,cacti:t.cacti||0,nests:t.nests||0,dgq:t.dgQuests||0,dex,sh,ach:Object.keys(B.SAVE.ach||{}).length,dna:Math.floor((B.SAVE.dnaTotal||0)/100)}},
 xp:{games:120,wins:500,eaten:3,rocks:2,cuts:1,daily:600,champ:800,boss:200,amet:40,cacti:2,nests:30,dgq:250,dex:250,sh:600,ach:300,dna:10},xpBase:500,xpStep:2600,
 give:(k,m)=>addDna(k==='rare'?RA(m):CA(m)),
 cashTxt:m=>'+'+CA(m)+(en()?' DNA':' ADN'),rareTxt:m=>'+'+RA(m)+(en()?' DNA':' ADN'),cashIcon:'🧬',rareIcon:'💠',
 unitHelp:()=>en()?'🧬 = 60 DNA, 💠 = 250 DNA.':'🧬 = 60 ADN, 💠 = 250 ADN.',
 toast:m=>B.toast(m),
 xpHelp:()=>en()?'Everything gives XP: games, wins, creatures eaten, bosses, daily quests, the League, the Dungeon, new Pokédex entries, shinies, achievements and DNA earned. Your daily challenge and achievements stay where they are.':'Tout rapporte de l’XP : parties, victoires, créatures mangées, boss, quêtes du jour, la Ligue, le Donjon, nouvelles entrées du Pokédex, chromatiques, succès et ADN gagné. Ton défi du jour et tes succès restent à leur place.'});
})();
