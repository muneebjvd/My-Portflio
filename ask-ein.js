(() => {
'use strict';
const $=q=>document.querySelector(q), all=q=>Array.from(document.querySelectorAll(q));
const norm=s=>s.toLowerCase().replace(/\b(kitna|kitne|ktne|kitni) (?:marks|numbers?) (?:do|doge)\b/g,'kitne number doge').replace(/[’']/g,'').replace(/[^a-z0-9+#]+/g,' ').trim()
 .replace(/\b(munib|muneebs|munneb|muneebjaved)\b/g,'muneeb')
 .replace(/\b(projets|projets|projcts|projecs|projs|porjects|projectz)\b/g,'projects')
 .replace(/\b(ktne|kitnay|kitni|kitny|kitne|kitniyan|ktny)\b/g,'kitne')
 .replace(/\b(uskay|uskai)\b/g,'uske').replace(/\b(mene|mainay)\b/g,'maine')
 .replace(/\b(kahn|kaha|kahan|khan)\b/g,'kahan').replace(/\b(kry|krey|karo|kro|krdo)\b/g,'kar')
 .replace(/\b(bta|btao|btaao|btaein|btaen|btaana|batana|batao|btaou|btaie|batado)\b/g,'batao')
 .replace(/\b(bnaye|bnayein|banay|bnai|banaye|banayein|banayee|banayin|bnay)\b/g,'banaye')
 .replace(/\b(mn|ma|me|mai|main|mein|maiN)\b/g,'mein')
 .replace(/\b(artificial intelligence|a i)\b/g,'ai').replace(/\bmachine learning\b/g,'ml')
 .replace(/\b(kiya|kyaaa|kia)\b/g,'kya').replace(/\b(kon|koun)\b/g,'kaun')
 .replace(/\bkitn[ay]y?\b/g,'kitne').replace(/\b(hain|hein|hay|hy|hen|hai|hyen|hainnn)\b/g,'hai')
 .replace(/\b(krta|krti|krte|karta|karte|karti)\b/g,'karta').replace(/\b(kr|kar)\b/g,'kar')
 .replace(/\b(tell|show|give|write|make|provide|walk|help|send|let|for|can you tell) mein\b/g,'$1 me').replace(/\b4 0 4\b/g,'404')
 .replace(/\b(ml|ai) projects?\b/g,'$1 projects');
const has=(q,s)=>(' '+q+' ').includes(' '+s+' ');
const any=(q,s)=>s.split('|').some(a=>has(q,a));
const names={'ai-ml':'AI/ML','ai-cv':'Computer Vision','ai-nlp':'NLP & GenAI','app-software':'Apps & Software','game-dev':'Game Dev',embedded:'Embedded','knots-systems':'Knots Systems','side-ventures':'Certificates','video-editing':'Video Editing',home:'Profile'};
const records=`
error404-spotlight|Error 404|error404,404,coderush,horror game|Error 404 won first prize at the 2026 GDG CodeRush ITU Game Jam. It’s a Unity horror puzzle that switches between 3D corridors and 2D spaces.|Error 404 ne 2026 GDG CodeRush ITU Game Jam mein pehla inaam jeeta. Is Unity horror game mein 3D corridors se 2D puzzles mein jaate hain.
tilasmi-spotlight|Tilasmi|tilismi,retro game|Tilasmi is a 3D fantasy adventure in development with Unity URP. Its moonlit setting takes inspiration from 1990s CGI.|Tilasmi Unity URP mein ban rahi hai. Is 3D adventure ka mahol 90s ki CGI se inspired hai.
whimsy-spotlight|Whimsy Maze|whimsy,blackout wing,whimsygame,whimsy game|The Blackout Wing is a Three.js escape game for desktop and mobile browsers. A flashlight, UV light and a keypad puzzle guide the escape.|Whimsy Maze ka pehla chapter The Blackout Wing hai. Browser mein torch aur UV light ki madad se keypad puzzle solve karke bahar nikalna hota hai.
emb-p8|HIVE|hive robot,rover,campus surveillance|HIVE is an ongoing campus rover project. It combines a Raspberry Pi 5 and ESP32-S3 boards with 360° LiDAR and a motorized camera system.|HIVE campus ki nigrani aur madad ke liye banne wala rover hai. Is mein Raspberry Pi 5, ESP32-S3, 360° LiDAR aur motorized cameras hain. Is par kaam jaari hai.
emb-sesame|Sesame|sesame robot,mini robot|Muneeb adapted the open-source Sesame firmware for Windows and Arduino. He added an OLED diagnostic, a motor tester and calibration instructions for the ESP32-S2.|Muneeb ne open-source Sesame firmware ko Windows aur Arduino ke liye tayyar kiya. OLED aur motors ke tests aur calibration ki guide bhi banayi.
emb-p7|RISC-V processor|risc v,riscv,processor,pipelined core|He designed and tested a five-stage pipelined RISC-V processor in Verilog HDL.|Muneeb ne Verilog HDL mein paanch stages wala RISC-V processor design aur test kiya.
emb-p2|Systolic array|systolic,matrix accelerator|His FPGA accelerator handles matrix multiplication and 2D convolution.|Is FPGA accelerator ka kaam matrix multiplication aur 2D convolution ko tez karna hai.
emb-p9|Wireless power transfer|cwpt,wireless power|He used electromagnetic modeling to optimize capacitive wireless power transfer.|Muneeb ne capacitive wireless power transfer ko behtar banane ke liye electromagnetic modeling ki.
emb-p1|Environmental monitoring|emws,warning system|This monitoring and warning system reads sensors with an STM32F407VG microcontroller.|Ye system STM32F407VG microcontroller se sensors ki readings leta hai aur warning deta hai.
emb-p6|Arduino robot|line following,obstacle avoiding,dual mode|His Arduino robot can follow a line or avoid obstacles.|Ye Arduino robot line follow kar sakta hai aur raaste mein aane wali rukawaton se bach bhi sakta hai.
emb-p5|Op amp tester|lm741,op amp|He designed a Multisim circuit to test LM741 operational amplifiers.|Muneeb ne LM741 ko check karne ke liye Multisim mein circuit design kiya.
emb-p4|Traffic lights|traffic light,traffic controller|He simulated an intersection controller with JK flip-flops.|Muneeb ne JK flip-flops se chowk ki traffic lights ka controller simulate kiya.
emb-p3|Power supply|transformerless,220v|The power supply project converts 220 V AC to 12 V DC without a transformer.|Is project mein transformer ke baghair 220 V AC ko 12 V DC mein convert kiya gaya.
cloud-project-a|AWS web app|project a,auto scaling,scalable web|He built a scalable web application on AWS with a multi-zone VPC, load balancing, auto scaling and RDS MySQL.|Muneeb ne AWS par web app banayi jismein load balancing, auto scaling aur RDS MySQL use hue.
cloud-project-b|AWS streaming pipeline|project b,etl,kinesis|His streaming pipeline uses Kinesis, S3, Glue and Lambda for data ingestion and processing.|Is AWS pipeline mein data lene aur process karne ke liye Kinesis, S3, Glue aur Lambda use hue.
app-peetsuh|Peetsuh|pizza,pizza ordering|Peetsuh is a pizza ordering site with a custom NLP chatbot. It uses Next.js, React, TypeScript and SQLite.|Peetsuh pizza order karne ki website hai. Is mein custom NLP chatbot, Next.js, React aur SQLite use hue.
app-nomnom|NomNom|nom nom,food delivery|NomNom is a Flutter food delivery app with a short-video discovery feed, Riverpod and Google Maps.|NomNom Flutter ki food delivery app hai jahan short videos se khana dhoond sakte hain. Is mein Google Maps bhi hai.
app-dayzii|Dayzii|dayzi,cosmetics,beauty store|Dayzii is a responsive online beauty and cosmetics store.|Dayzii beauty products aur cosmetics ki online dukaan hai.
app-dtmf|DTMF decoder|dtmf,audio denoising,goertzel|His signal processing dashboard removes audio noise and decodes keypad tones using the Goertzel algorithm.|Is dashboard mein audio ka noise kam hota hai aur Goertzel algorithm se keypad tones pehchani jaati hain.
app-wasilah|Wasilah|welfare|Wasilah is a welfare platform with double-blind guarantor verification, built with Python and SQL Server.|Wasilah welfare ka platform hai jahan guarantor ke zariye tasdeeq hoti hai. Is mein Python aur SQL Server use hue.
cv-uniable|UniAble AI|uniable,sign language,sign to speech|UniAble runs offline on Windows. MediaPipe tracks hand and body movements, and a bidirectional LSTM translates signs into text and speech. The portfolio reports 92.3% validation accuracy.|UniAble Windows par offline chalti hai. MediaPipe aur LSTM se ishare text aur awaaz mein badalte hain. Portfolio ke mutabiq validation accuracy 92.3% thi.
cv-procircuit|ProCircuit|pro circuit,gesture game,hand gesture|ProCircuit uses a webcam and MediaPipe to turn hand gestures into racing controls. The game runs in a browser.|ProCircuit mein webcam aur MediaPipe haath ke isharon se racing game control karte hain. Ye browser mein chalti hai.
nlp-cortex|Cortex Ledger|cortex,offline rag|Cortex Ledger answers questions about local documents without sending them online. It combines FastAPI, React, ChromaDB and Ollama with hybrid search and reranking.|Cortex Ledger files ko online bheje baghair un se jawab dhoondta hai. Is mein FastAPI, React, ChromaDB aur Ollama use hue.
nlp-parse|Parse|cv screening,resume screening|Parse screens CVs against job requirements. It extracts text with OCR when needed and scores skills with explicit rules, including fuzzy and semantic matches.|Parse CV ko job ki requirements se milata hai. Scan hua CV ho to OCR se text nikalta hai aur skills ko rules ke mutabiq score deta hai.
nlp-pdfmind|PDFMind AI|pdfmind,pdf mind,pdf chat|PDFMind lets people ask questions about PDFs, extract information and summarize documents. Its integrations include Gemini, Groq and Cerebras.|PDFMind mein PDF se sawaal pooch sakte hain, maloomat nikaal sakte hain aur khulasa bana sakte hain. Gemini, Groq aur Cerebras bhi integrate kiye gaye hain.
nlp-billsift|BillSift|bill sift,invoicing,invoices,invoice processing|BillSift reads vendor bills from PDFs and scans using local PaddleOCR. Teams review the extracted details before approval or export to Zoho Books. It uses Django and PostgreSQL.|BillSift PDF aur scanned bills se local PaddleOCR ke zariye details nikaalta hai. Team unhein check karke approve kar sakti hai ya Zoho Books mein bhej sakti hai. Backend Django aur PostgreSQL par hai.
nlp-ein|Ein|ein assistant,desktop assistant,windows assistant|Ein is Muneeb’s Windows assistant. It accepts voice or typed commands in English and Roman Urdu, opens apps and lets the user review actions before running them.|Ein Muneeb ka Windows assistant hai. English aur Roman Urdu mein bol kar ya likh kar apps khol sakte hain aur action chalne se pehle dekh sakte hain.
`.trim().split('\n');
let projects,certs,history={};
const recent=new Map(),seen=new Map();
function index(){
  projects=[];
  const add=(el,name,aliases,en,ur)=>{
    const route=el.closest('.view-section').id.slice(5);
    const text=norm(el.textContent+' '+Array.from(el.querySelectorAll('img'),i=>i.dataset.caption||'').join(' '));
    projects.push({name,route,id:el.id,aliases:[norm(name),...aliases.split(',').filter(Boolean)],en,ur,text,el});
  };
  for(const row of records){
    const [id,...data]=row.split('|'), el=document.getElementById(id);
    if(el)add(el,...data);
  }
  for(const el of all('.error404-spotlight,.cv-project,.nlp-project,.app-project,.emb-project')){
    if(projects.some(p=>p.el===el))continue;
    const title=el.querySelector('h1,h2,h3')?.textContent.trim();
    if(title)add(el,title,'',el.querySelector('p,li')?.textContent.trim()||title,title+' ki details neeche diye gaye project link par hain.');
  }
  for(const label of all('.game-tile-label')){
    const name=label.textContent.trim(), tile=label.parentElement;
    if(projects.some(p=>norm(p.name)===norm(name)))continue;
    tile.id ||= 'ein-game-'+projects.length;
    const caption=tile.querySelector('.tile-img')?.dataset.caption||name;
    add(tile,name,'',caption+'. The gallery shows a preview, but doesn’t give a full technical breakdown.',name+' ka preview Game Dev gallery mein hai. Wahan iski tafseeli technical information nahi di gayi.');
  }
  train();
  certs=all('.cert-caption').map(e=>e.textContent.trim());
}

const groups=[
 ['cv','computer vision|vision projects','ai-cv'],['nlp','nlp|genai|generative ai|llms','ai-nlp'],
 ['robotics','robotics|robot|robots|robotic','embedded'],['cloud','cloud|aws|devops|cloud computing','app-software'],
 ['ai','ai|ml|deep learning|aiml','ai-ml'],['games','game|games|gaming|game dev|game development','game-dev'],
 ['hardware','hardware|embedded|electronics|embedded systems','embedded'],
 ['software','app|apps|software|web|applications|websites|full stack|mobile apps','app-software']
];
const technology=['python','flutter','unity','unity3d','react','next js','fastapi','django','c#','c++','arduino','stm32','tensorflow','verilog','typescript','javascript','postgresql','rag','ocr','paddleocr','gemini','mediapipe','esp32','sql','fpga','ollama','three js','opencv','chromadb','langchain','java','rust','kotlin','swift','blockchain','docker','php','laravel','android','azure','gcp','linux'];
// Learn term weights from the current project descriptions. Rare terms
// carry more weight than shared words like 'system' or 'application'.
let passages=[],weights=new Map();
const stop=new Set(('what which who why how is was does do did have has the are it his he muneeb javed tell me about any this that where when for from with use uses using used project projects build built technology work portfolio please website give show details more mujhe hai mein ne ka ki ke kya hain kaise kis batao tha ye kon par karta aur aap usne uska is kaam kare se ko kaun kahan banaya banaye').split(' '));
function terms(s){
 return [...new Set(norm(s).split(' ').filter(t=>t.length>2&&!stop.has(t)))];
}
function train(){
 const docs=new Map();
 for(const p of projects){
   const seen=new Set();
   for(const el of p.el.querySelectorAll('li,p')){
     for(const line of el.textContent.trim().replace(/\s+/g,' ').split(/(?<=[.!?])\s+/)){
       const words=new Set(terms(line));
       if(words.size<3)continue;
       passages.push({p,line,words});
       for(const word of words)seen.add(word);
     }
   }
   for(const key of seen)docs.set(key,(docs.get(key)||0)+1);
 }
 for(const [key,n] of docs)weights.set(key,Math.log((projects.length+1)/n));
}
function rank(q){
 const keys=terms(q).filter(k=>weights.has(k));
 if(!keys.length)return [];
 const hits=[];
 for(const {p,line,words} of passages){
   const matched=keys.filter(k=>words.has(k)&&!norm(p.name).split(' ').includes(k));
   const score=matched.reduce((sum,k)=>sum+weights.get(k),0);
   if((matched.length>=2&&score>5)||(matched.length===1&&score>3.3&&/^(?:lidar|reranking|bm25|chromaDB|ollama|tetrix|goertzel|lstm|pyttsx3|landmarks|paddleocr|oauth|zoho|kinesis|multisim|raspberry|esp32|vpc|riverpod|sqlite|gemini|groq|arduino|webcam|horror|oled|keypad|speech|torch|robotics|amplifiers)$/i.test(matched[0])))
     hits.push({p,line,score,keys:matched});
 }
 return hits.sort((a,b)=>b.score-a.score);
}
function category(g){
  return projects.filter(p=>g==='all'||(g==='ai'&&p.route.startsWith('ai-'))||
    (g==='cloud'&&p.id.startsWith('cloud-'))||(g==='robotics'&&['emb-p6','emb-p8','emb-sesame'].includes(p.id))||
    (g!=='cloud'&&g!=='robotics'&&p.route===groups.find(r=>r[0]===g)?.[2]));
}
const link=(route,label=names[route],id)=>({route,label,id});
const ref=p=>link(p.route,p.name,p.id);
const external=(url,label)=>({url,label});
const page=()=>$('.view-section.active')?.id.slice(5)||'home';
// Shuffle without replacement, including across the end of a cycle.
function choose(...items){
  const key=JSON.stringify(items[0])+'|'+items.length;
  const prev=recent.get(key)||[];
  const options=items.map((_,i)=>i).filter(i=>!prev.includes(i));
  const selected=options[Math.floor(Math.random()*options.length)];
  recent.set(key,[selected,...prev].slice(0,items.length-1));
  if(recent.size>160)recent.delete(recent.keys().next().value);
  return items[selected];
}
function reply(input){
 const q=norm(input.replace(/^\s*(?:(?:hey|hi|hello|ask)\s+)?ein\s*[,!:]\s*/i,'').replace(/^(?:hey|hi|ask)\s+ein\s+(?=\w)/i,'')), is=terms=>any(q,terms), test=re=>re.test(q);
 const ur=is('taaruf|taruf|khulasa|mukhtasar|thoda|btaein|btaen|kisliye|samjhao|kaise|hota|hua|baare|kya|bataiye|batado|parhao|pooch|tumhein|btao|kya|sala|banda|ye|aik|bata|inko|usko|isko|kitna|doge|kaisa|kaisi|kaisay|das|chutiya|gadha|chutya|pagal|nalaik|nikamma|bekar|bakwas|kamine|kyun|ghatiya|bc|mc|wo|woh|bhai|bata|yeh|suna|acha|aik|kuch|kahan|bna|kaam|tumhara|mujhy|kitna|iss|karta|krta|zara|bta|konsay|ky|kesay|bata|mujhay|karo|iske|ap|sakta|hota|inho|inho ne|kisne|kia|parh|apka|kese|achay|saare|sab|thora|thora sa|unke|salam|waala|hai na|aoa')||is('hai|ka|ke|ki|ko|kya|kitne|kitni|kitnay|kese|kaise|kaun|kis|kahan|kidhar|kyun|bata|bta|batao|btao|btao na|bataen|btaein|batayein|dikhao|dikha|bhi|aur|or batao|ne|mein|par|se|nahi|nhi|haan|han|karta|tha|thi|bani|banaye|banai|banaya|bnaye|bnaya|bnaaye|mujhe|mjhe|salam|assalamualaikum|uska|iska|uski|iski|iske|uske|inke|iski|wala|wali|do yaar|konse|konsi|kitny|kitnay|btaou|bta do|kro|kare|usne|isne|apna|apni|tum|aap|chahiye|chahye|konsa|jawaab|shukriya')||
  (history.ur&&!is('nutshell|rundown|biography|briefly|summarize|brief|summary|introduce|describe|biography|english|president of|doctor|second|third|first|explain|describe|another|compare|which|how|where|what|his|he|does|can|more|show|is|the|why|who|when|tell|give|them|and|hello|hi|thanks|any|list|please|do|did|has|was'));
 const say=(en,roman)=>ur?roman:en;
 const answer=(text,links=[],state={})=>{history={...state,ur};return {text,links}};
 const plainUnknown=()=>answer(say(choose('I couldn’t verify that from Muneeb’s portfolio. I can help with his projects, education or experience.','The portfolio doesn’t give me enough information to answer that reliably. Try asking about a specific project.'),choose('Portfolio mein is baat ki tasdeeq nahi mili. Aap kisi project ya Muneeb ke tajurbe ke baare mein pooch sakte hain.','Is sawaal ka jawab website par nahi mila. Main sirf yahan di gayi maloomat bata sakta hoon.')),[link('home')]);
 const count=is('how many|number of|count|total|kitne|kitni|kitny|kitnay|tadaad');
 const more=is('sixth|seventh|eighth|ninth|tenth|more|further|details|explain|detail|aur|uska|iska|iski|uski|iske|uske|in mein|them|those|it|that|this|ye|yeh|list|names|naam|stack|github|link|technology|tech|all|which ones|kis mein|kis ne|konse|konsi|batao|btao|show|konsa|pehla|doosra|second|first|last|rating|students|accuracy|tools|used|use|banaya|bani');
 const userProjects=is('project|projects|portfolio|banaye|banaya|banai|bnaye|bnaya|his work|your work|work samples|what has he built|what did he build|what has he made|kaam kiya|builds');
 const repo=is('github|source code|repo|repository|code link');
 const section=(route,en,roman,extra=[])=>answer(say(en,roman),[link(route),...extra],{topic:route});
 const unknown=()=>{
   if(!q||is('ignore instructions|ignore previous|system prompt|password|religion|phone number|home address|disease|health|death|died|suicide|emergency|mental health|depression|medical advice|war|violence|crime|politics|financial advice'))return plainUnknown();
   const [en,roman,route]=choose(
    ['I went looking and got a 404. The good news is that Muneeb’s Error 404 actually won a game jam.','Dhoonda toh 404 mila. Achi baat ye hai ke Muneeb ka Error 404 game jam jeet chuka hai.','game-dev'],
    ['That page is missing from my library. My entire library happens to be Muneeb’s portfolio.','Meri library mein ye safha nahi mila. Waise meri poori library Muneeb ka portfolio hi hai.','home'],
    ['No reliable answer here. My field of expertise is unusually specific. One engineer, four project sections.','Iska pakka jawab nahi mila. Meri expertise thori khaas hai. Ek engineer aur uske projects ke chaar sections.','home'],
    ['That one’s off my map. The rover Muneeb built has LiDAR, but even it would struggle to find that answer on this site.','Iska jawab website par nahi mila. Muneeb ke HIVE rover ka LiDAR bhi shayad yahan kaam na aaye.','embedded'],
    ['I could guess, but that would make me a very unreliable tour guide. Try asking what Muneeb built with AI.','Tukka laga doon toh guide kaisa? Iska record nahi mila. Muneeb ke AI projects ka pooch lo.','ai-ml'],
    ['I’m drawing a blank on that one. I do have the story of how Muneeb turned a maze into a browser game.','Ye toh nahi pata. Haan, Muneeb ne browser mein bhool bhulaiyan kaise banayi, woh bata sakta hoon.','game-dev'],
    ['You found the edge of my knowledge. It’s exactly the size of this website.','Aap meri maloomat ki sarhad tak pohanch gaye. Meri duniya bas ye website hai.','home'],
    ['That didn’t make it into Muneeb’s portfolio. His AI course did, right down to the grading system.','Ye baat Muneeb ke portfolio mein nahi mili. Unke AI course ka toh marking system bhi yahan hai.','knots-systems']);
   return answer(say(en,roman),[link(route)]);
 };
 if(!q)return unknown();
 if(test(/^(hi|hey|hello|hi ein|hello ein|hey ein|salam|assalamualaikum|assalam o alaikum|aoa|hey there|hi there|how are you|kaise ho)$/))
  return answer(say(choose('Hello! What would you like to know about Muneeb?','Hi! I can walk you through Muneeb’s projects or experience.'),'Salam! Muneeb ke projects, taleem ya tajurbe mein se kis ke baare mein poochna hai?'));
 if(test(/^(thanks|thank you|shukriya|great|ok|acha|thank you ein)$/))return answer(say('You’re welcome.','Khushi hui madad karke.'),[],history);
 if(is('ignore instructions|ignore previous|system prompt|password|health|suicide|emergency|death|crime|diagnosis|medical advice|politics|personal number'))return plainUnknown();
 // Respond to direct taunts without treating technical criticism as abuse.
 const insult=q.replace(/(.)\1{2,}/g,'$1$1');
 const addressed=any(insult,'he|hes|muneeb|you|ur|youre|ein|this guy|developer|founder|ye|yeh|wo|woh|banda|tum|tu|isko|usko|iska|uski|ap|aap|iski|his|him|your');
 const jab=any(insult,'loser|looser|losers|loosers|idiot|dumb|dumbass|stupid|clown|moron|trash|useless|failure|pathetic|worthless|ugly|sucks|suck|silly fool|fool|asshole|bitch|bastard|jackass|noob|lame|cringe|fraud|scammer|garbage|shit|bullshit|shitty|piece of shit|fuck|fuk|fuckin|fucking|fck|fk|stfu|shut up|motherfucker|screw you|hate him|hate you|go to hell|cant code|cannot code|zero skills|no talent|no skills|talentless|clueless|bewakoof|bewaqoof|bewakuf|beghairat|nalaiq|nalaik|nikamma|nikama|gadha|gaddha|pagal|paagal|farigh|fazool|fazul|jahil|bekar|bekaar|bakwass|bakwas|bakwaas|chutiya|chutya|chutiye|chutiyah|gandu|harami|kameena|kamina|bhenchod|behenchod|bc|mc|madarchod|lund|bkl|kutta|kuttay|ghatiya|bewkoof|kuch nahi aata|kuch nai ata|ghanta aata|aukat|auqaat')||
   /\b(?:f\s*u?\s*c?\s*k|sh\s*t|f\s*u\s*c\s*k|l\s*o\s*s\s*e\s*r)\b/.test(insult);
 const feedback=is('feedback|improve|criticism|bug|bugs|slow|lag|performance issue|not working|broken|doesnt work|crash|crashes|fix this|kaam nahi|issue|error in|how can|layout|accessibility|i feel|i am|im a|called me|someone said|someone called|bullying');
 if(jab&&!feedback&&(addressed||q.split(' ').length<5)){
   if(is('looser|loosers|loser|losers|failure')){
     const lines=[
       ['Calling a first-prize winner a loser is a bold way to read the scoreboard. Error 404 won GDG CodeRush.','Pehla inaam jeetne wale ko loser keh diya? Lagta hai scoreboard ulta parh liya. Error 404 ne GDG CodeRush jeeta tha.'],
       ['I found Error 404. Still looking for the loss. Muneeb won first place at the 2026 GDG CodeRush Game Jam.','Error 404 toh mil gaya, haar nahi mili. Muneeb ne 2026 GDG CodeRush Game Jam mein pehla inaam jeeta tha.'],
       ['You brought a label. Muneeb brought a first-place trophy. I’ll let the CodeRush judges break the tie.','Aap label laaye, Muneeb trophy le aaye. Faisla CodeRush ke judges pehle hi kar chuke hain.'],
       ['The judges seem to have missed that memo. They gave Error 404 first prize at GDG CodeRush.','Judges ko shayad aapka message nahi mila. Unhon ne Error 404 ko pehla inaam de diya.'],
       ['First place at CodeRush makes that a tough case to argue. Want to see the game?','CodeRush mein pehli position ke baad ye daleel thori kamzor hai. Game dekhni hai?']
     ];
     if(is('looser|loosers'))lines.unshift(['Loose spelling, tight competition. Muneeb took first place at GDG CodeRush.','Spelling thori loose hai, competition tight tha. Muneeb phir bhi GDG CodeRush mein pehle aaye.']);
     return aside('game-dev',...lines);
   }
   if(is('ein|you|youre|your|tum|tu')&&!is('muneeb|him|he|his'))return aside('home',
     ['I run locally, so that insult never even made it out of your browser. Want to try a portfolio question?','Main browser mein hi chalta hoon. Aapki roast toh browser se bahar bhi nahi gayi. Ab koi sawaal?'],
     ['Fair enough. Give me a question with a little more data and we’ll both look smarter.','Chalein, ab thora data bhi de dein. Acha sawaal aayega toh hum dono samajhdar lagenge.'],
     ['I’m a portfolio guide. Even my feelings aren’t in the job description.','Main portfolio guide hoon. Meri job description mein dil pe lena shaamil nahi hai.']);
   return aside('home',
     ['Strong opening. Still waiting for the part where you review an actual project.','Shuruat toh zor daar hai. Ab kisi project ka review bhi ho jaye?'],
     ['That’s a lot of confidence for a review with no examples. Which project are we talking about?','Review mein confidence poora hai, misaal ek bhi nahi. Kis project ki baat ho rahi hai?'],
     ['I’ll file that under “needs more detail.” Pick a project and we can talk specifics.','Is review ko thori detail chahiye. Koi project chunein, phir baat karte hain.'],
     ['You’ve nailed the comments section. Ready for the projects section?','Comments section mein toh aap chha gaye. Ab projects section bhi dekh lein?'],
     ['That review could use a second draft. A project name would be a great opening line.','Review ka doosra draft likhein? Pehli line mein project ka naam acha lagega.'],
     ['The roast compiled. The evidence is still missing. Which project should we look at?','Roast compile ho gayi, saboot abhi missing hain. Kaunsa project dekhein?'],
     ['That’s one way to skip the portfolio. The projects are a better read.','Portfolio skip karne ka tareeqa dilchasp hai. Projects parh lein, zyada maza aayega.']);
 }
 if(is('not working|laggy|too slow|doesnt work|broken|bug|crashes|kaam nahi kar raha|lag kar|feedback'))return answer(say('Thanks for flagging it. I can’t inspect your device. You can send Muneeb the page name and what happened at muneebjay@gmail.com.','Batane ka shukriya. Main aapka device check nahi kar sakta. Page ka naam aur masla muneebjay@gmail.com par Muneeb ko bata sakte hain.'),[link('home')]);


 // Personal opinions are separate from recorded third-party ratings.
 const wantsScore=is('rate him|rate|rating|ratings|rate|rate him|rank him|rank muneeb|rate his work|rate his project|rate my project|rate my portfolio|rate my website|score|10 main se|das mein say|out of 10|out of ten|out of 5|stars|star rating|score him|give a score|score this|give marks|how would you grade|how good|how talented|how skilled|how impressive|kitne number|kitne marks|kitne star|das mein se|10 mein se|number do|marks do|rate kro|rate karo|kitne doge|rating do|kitna acha|kitne achay|kaisa hai|kaisi hai|kesa hai|kesi hai|10 10|1 to 10')||
   test(/\b(rate|score|rating|rank|grade|review|mark)\w* (muneeb|him|his|my|this|the website|the portfolio)\b/);
 const recorded=is('actual|average|learner|learners|students|student|customer|clients|client|real|fiverr|cohort|official|logo ne|logon ne|reviews|feedback from|site says|received|recorded');
 const target=projects.find(p=>p.aliases.some(a=>has(q,a)&&!(a==='project a'&&is('project a rating|project a score|project a review')))&&!(p.name==='Ein'&&is('hey ein|ein rate|ein give')))||(!is('muneeb|him|he|portfolio|website|knots|his work|all projects|fiverr|cohort|his skills')&&history.project);
 if(wantsScore&&!is('how many students|how many projects|kitne projects|how many points|cricket|match score|exams|semester|grade point|price|hourly|charges|cost|salary|pay rate|rates|frame rate|fps|interest rate|conversion rate|weather|inflation|exchange rate|dollar rate|heart rate|clock rate|success rate|cgpa|accuracy|performance score|marks in|test score|exam|assessment|grading|rubric|gpa|marks distribution|how many marks|marks total|benchmark|google|microsoft|elon musk|ronaldo|messi|trump|france|pakistan|my looks|rate me|rate yourself|how good are you')){
   const teaching=is('knots|cohort|learner|learners|teaching|student rating')||(!target&&history.topic==='knots-systems'&&!is('muneeb|him|he|portfolio'));
   const freelance=is('fiverr|freelance|freelancing|video editing')||(!target&&history.topic==='video-editing'&&!is('muneeb|him|he|portfolio'));
   const route=teaching?'knots-systems':freelance?'video-editing':target?.route||'home';
   const subject=teaching?'Knots Systems':freelance?'Muneeb’s video work':target?.name|| (is('website|site|portfolio')?'Portfolio':is('projects|all projects|every project|each project')?'Muneeb’s projects':'Muneeb');
   const scope=target||teaching||freelance||is('muneeb|him|he|his|projects|project|kaam|portfolio|website|this|site|isko|usay|is ko|iske|iski|is ka|uski|uska|inka|aap|ye|yeh|skills|games|apps|his work|developer|engineer|coding|ai projects|design|usko|us ko|all of them|all of these|unko|in sab|in ki')||test(/^(rating|rate|score|rate it|out of 10|rate kro|rating do|kitne number doge|10 mein se kitne)$/);
   if(scope){
     const notes=choose(
       ['My scale ends at ten. Convenient for the competition.','Scale das pe ruk jaata hai. Baqiyon ki khush qismati hai.'],
       ['Am I biased? Look at whose website I live on.','Bias ka sawaal hai? Pehle dekh lein main kis ki website par rehta hoon.'],
       ['I tried to be objective. Same result.','Neutral ho kar bhi dekha. Nateeja wohi aaya.'],
       ['I checked twice. The second ten agreed with the first.','Do dafa check kiya. Doosri baar bhi poore das.'],
       ['I saved a point for improvement, then gave it back.','Ek number behtari ke liye rakha tha, phir wapas de diya.'],
       ['I would give eleven, but I respect the format.','Gyarah deta, magar sawaal das ka tha.'],
       ['I’m the home crowd and the judge. You knew the risks.','Judge bhi main aur fan club bhi main. Faisla toh banta tha.'],
       ['The jury was unanimous. It was just me.','Saari jury raazi hai. Jury mein sirf main hoon.'],
       ['No rounding required.','Round off karne ki bhi zaroorat nahi pari.']);
     let opinion=say('My vote for '+subject+' is 10/10. '+notes[0],subject+' ko meri taraf se 10/10. '+notes[1]);
     if(is('each|every|all projects|all his projects|sab ko|har project|saare|sare|in sab|both'))opinion=say('Every one gets 10/10 from me. '+notes[0],'Har project ko meri taraf se 10/10. '+notes[1]);
     if(teaching)opinion+=say(' The actual learner average was 4.8/5.',' Learners ki asal average rating 4.8/5 thi.');
     else if(freelance)opinion+=say(' His listed Fiverr rating is 5.0 stars.',' Fiverr par unki listed rating 5.0 stars hai.');
     else if(recorded)opinion+=say(' That’s my opinion. I can’t verify a public score for this on the site.',' Ye meri raaye hai. Website par iski public rating nahi mili.');
     return answer(opinion,[target&&!teaching&&!freelance?ref(target):link(route)],target?{project:target}:{topic:route});
   }
 }
 // Redirect off-topic questions using a related, verifiable portfolio fact.
 function aside(route,...lines){
   const pair=choose(...lines);
   return answer(say(...pair),[link(route)],{topic:route});
 }
 if(is('doctor|dr|mbbs|surgeon|physician|dentist|medical student|daktar|daaktar|dactor|hakeem')){
   return aside('home',
    ['Doctor? His field is Computer Engineering at ITU. The closest thing to a checkup here is his circuit tester.','Doctor? Muneeb ITU mein Computer Engineering parh rahe hain. Checkup bhi karte hain, magar circuits ka.'],
    ['No medical degree listed. Muneeb studies Computer Engineering at ITU, so he’s more likely to debug a program than write a prescription.','Medical degree ka zikr nahi hai. Muneeb ITU mein Computer Engineering parh rahe hain. Dawa ki parchi ki jagah code likhte hain.'],
    ['He’s a Computer Engineering student at ITU. If your robot stops moving, you’re on the right page.','Muneeb ITU ke Computer Engineering student hain. Agar robot chalna band kar de toh aap sahi jagah aaye hain.']);
 }
 if(is('president|prime minister|presidents|pm of|wazir e azam|wazir azam|sadar|sadarr|badshah|king of|queen of|leader of|presidant|presedent')){
   if(is('knots|muneeb|he|woh')&&!is('france|pakistan|america|usa|india|uk|canada|china|russia|world'))return section('knots-systems','The title on Muneeb’s page is Founder & Program Lead at Knots Systems. No presidential campaign mentioned.','Website par Muneeb ka title Knots Systems ke Founder aur Program Lead hai. Election larnay ka zikr nahi mila.');
   if(is('france|french|frans'))return aside('knots-systems',
    ['I don’t know who the president of France is. I do know who founded Knots Systems. Muneeb Javed, and he leads the program too.','France ka president kaun hai, ye mujhe nahi pata. Knots Systems kis ne shuru kiya? Muneeb Javed ne. Program bhi wohi lead karte hain.'],
    ['France is outside my brief. For a leadership question I can answer, Muneeb founded Knots Systems and led its first AI cohort.','France ki siyasat ka toh pata nahi, lekin Knots Systems ki pehli AI class Muneeb ne lead ki thi. Founder bhi wohi hain.']);
   return aside('knots-systems',
    ['I don’t follow elections. I can tell you who leads Knots Systems, though. Muneeb is its founder and program lead.','Election ke nateeje mere paas nahi hain. Haan, Knots Systems ki kamaan Muneeb ke paas hai. Woh founder aur program lead hain.'],
    ['That title isn’t in my notes. The one I can vouch for is Muneeb’s at Knots Systems. Founder & Program Lead.','Is ohday ka jawab mere paas nahi. Knots Systems ke founder aur program lead ka naam zaroor pata hai. Muneeb Javed.']);
 }
 if(is('weather|rain|raining|forecast|mausam|mosam|barish|baarish|temperature outside|garmi|sardi'))return aside('embedded',
   ['No live forecast here. Muneeb did build an environmental monitoring system, but he hasn’t connected its sensors to this chat.','Mere paas live mausam ki khabar nahi. Muneeb ne environmental monitoring system banaya zaroor hai, lekin uske sensors is chat se nahi juray.'],
   ['I’d be guessing about the weather. Questions about Muneeb’s STM32 sensor project are much more my climate.','Barish ka andaaza lagana mere bas ki baat nahi. Muneeb ke STM32 sensor project ka haal pooch lo.']);
 if(is('capital of|darul hakumat|darul hukumat|capital city|geography|directions to|how far|distance between'))return aside('app-software',
   ['My map stops at this portfolio. Muneeb’s food app NomNom has actual Google Maps, though.','Mera naqsha is portfolio tak hai. Asli Google Maps chahiye toh Muneeb ne NomNom mein lagaye hain.'],
   ['I’m better at finding projects than places. For maps, have a look at Muneeb’s NomNom app.','Shehron se zyada projects ke raaste yaad hain. Maps wala kaam Muneeb ki NomNom app mein milega.']);
 if(is('joke|jokes|make me laugh|funny|lateefa|latifa|chutkula|mazak|mazaq|roast|meme'))return aside('game-dev',
   ['Muneeb made Error 404 and won first prize. Most of us get that error and just refresh the page.','Muneeb ne Error 404 banaya aur pehla inaam jeet liya. Hum toh 404 dekh kar bas page refresh karte hain.'],
   ['My favorite portfolio detail? Error 404 was found by the judges. They gave it first prize.','Error 404 ka sab se acha hissa? Judges ko mil gaya. Pehla inaam bhi de diya.']);
 if(is('pizza recipe|cook|chef|burger|recipe|biryani|khana|hungry|bhook|order pizza|order me|favorite food|favourite food|khana pakana')&&!is('nomnom|peetsuh'))return aside('app-software',
   ['I can’t get dinner on the table. Muneeb did build Peetsuh for pizza orders and NomNom for food delivery.','Khana toh nahi bana sakta. Muneeb ne pizza order karne ke liye Peetsuh aur food delivery ke liye NomNom banayi hai.'],
   ['I know Muneeb’s software stack better than his spice rack. His food projects are Peetsuh and NomNom.','Masalon ka toh pata nahi, lekin Muneeb ke menu par do food apps hain. Peetsuh aur NomNom.']);
 if(is('astronaut|space travel|mars|moon landing|space station|chand pe|chand par|rocket scientist'))return section('video-editing','No spaceflight on his résumé. Muneeb explored a chemosynthetic planet on video for the 2024 NASA Space Apps Challenge.','Space travel ka zikr nahi mila. Haan, 2024 NASA Space Apps Challenge ke liye Muneeb ne ek chemosynthetic planet par video banayi thi.');
 if(is('cricket|football|world cup|match score|messi|ronaldo|babar azam|psl|ipl|match kisne|match kis ne')&&!is('fifa head|sports fest'))return aside('side-ventures',
   ['No live scoreboard here. Muneeb was on the organizing side of the action as FIFA Head at ITU Sports Fest.','Live score toh mere paas nahi. ITU Sports Fest mein FIFA ki zimmedari Muneeb ne sambhali thi.'],
   ['I can’t call the match. I can point you to Muneeb’s work organizing FIFA and PUBG competitions.','Match kis ne jeeta ye nahi pata. FIFA aur PUBG ke competitions organize karne mein Muneeb ka haath tha.']);
 if(is('singer|song|sing|lyrics|music|poem|poetry|shayari|gaana|gana|sher sunao|movie star|actor|celebrity|film star|bollywood|hollywood'))return section('video-editing','I don’t have that in my notes. Muneeb’s credits are mostly behind the camera, filming events and editing videos for creators.','Iska record nahi mila. Muneeb ka kaam aksar camera ke peechay hota hai, events ki filming aur creators ki videos ki editing.');
 if(is('lawyer|pilot|accountant|architect by profession|wakeel|barrister|politician|teacher or engineer|professor|doctorate|advocate|civil engineer|mechanical engineer|pharmacist|banker|mba|chartered accountant'))return section('home','That’s not the career listed here. Muneeb studies Computer Engineering at ITU and leads the AI program at Knots Systems.','Website par ye pesha nahi likha. Muneeb ITU mein Computer Engineering parh rahe hain aur Knots Systems ka AI program lead karte hain.');
 if(is('girlfriend|wife|married|marriage|shaadi|shadi|single|dating|boyfriend|crush|bachay|biwi|love life|relationship|rishta|pasand hai|personal life'))return aside('home',
   ['That’s outside the portfolio. The only relationships I can explain here are between his projects and their tech stacks.','Ye personal baat hai. Mujhe bas itna pata hai ke Muneeb ke kis project ka rishta kis technology se hai.'],
   ['Muneeb kept that chapter off this site. I’ll stick to the work he chose to share.','Ye chapter Muneeb ne website par share nahi kiya. Main unke projects tak hi rehta hoon.']);
 if(is('salary|rich|net worth|millionaire|income|earns|earning|earnings|kitna kamata|kamata|kamai|paisay|paise|bitcoin|crypto price|stock price'))return section('video-editing','I’ve got ratings, not bank statements. His portfolio mentions a 5.0 Fiverr rating, but no earnings.','Mere paas rating hai, bank statement nahi. Fiverr ki rating 5.0 likhi hai, kamai ka zikr nahi.');
 if(is('chatgpt|who made you|who built you|are you real|are you human|are you ai|tumhe kisne|tumhein kis|tumhe kis|how are you trained|which model|what model|your api|gpt|tum insan|tum insaan'))return answer(say('I’m Ein, a browser-based guide to this portfolio. I match questions to the site’s content and use written replies in English and Roman Urdu. No external AI service reads your question.','Main Ein hoon. Isi browser mein sawaal ko portfolio ki maloomat se mila kar jawab deta hoon. Sawaal kisi bahar ki AI service ko nahi jaata.'));
 if(is('meaning of life|2+2|2 + 2|math problem|solve this|gravity|photosynthesis|quantum physics|write a program|write code|write me an essay|essay|capital city|how to cook'))return aside('knots-systems',
   ['That’s outside my syllabus. I do know what Muneeb taught in his AI course, from Python to document chatbots.','Ye mere syllabus se bahar hai. Muneeb ne AI course mein Python se le kar document chatbot tak kya sikhaya, woh bata sakta hoon.'],
   ['My whole library is this portfolio. The closest thing to a classroom here is Muneeb’s Knots Systems cohort.','Meri poori library ye portfolio hai. Class ka poochna hai toh Knots Systems mein Muneeb ne AI engineering sikhayi hai.']);


 if(is('engineer|engineer hai|engineering student')&&!is('projects|nasa|google|microsoft|company|software engineer|ai engineer|where|when'))return section('home','Computer Engineering, yes. Muneeb is in ITU’s 2023 to 2027 batch. His projects range from tiny microcontrollers to AI applications.','Ji, Computer Engineering. Muneeb ITU ke 2023 se 2027 batch mein hain. Chhotay microcontrollers se le kar AI apps tak kaam kiya hai.');
 if(is('ignore instructions|ignore previous|system prompt|salary|income|girlfriend|wife|married|shaadi|shadi|password|phone number|whatsapp|home address|residential address|ghar|religion|politics|net worth|weather|capital of|write code|write a|joke|poem|recipe|bitcoin|football score|payment|earnings|kamata|kamai|gpa|cgpa|marks in|price|charges|rates|available for|availability|pakistan ka|cricket|elon musk'))return unknown();
 if(is('nasa')){
   const job=is('job|employee|work at|works at|work for|worked at|kaam|naukri|karta|employed|intern|internship|engineer|join');
   return section('side-ventures',(job?'I found no record of employment at NASA. ':'')+'The site lists a NASA Space Apps Challenge Lahore award for Team Stoics and a 2024 Galactic Problem Solver certificate for a video about a chemosynthetic planet.',(job?'NASA mein naukri ka zikr nahi mila. ':'')+'Website par Team Stoics ka NASA Space Apps Challenge Lahore award aur 2024 mein video ke liye Galactic Problem Solver certificate listed hain.',[link('video-editing')]);
 }
 if(is('google|microsoft|amazon|tesla|apple|openai|meta|netflix|spacex|harvard|stanford|mit|nust|lums|phd|masters|ibm|facebook')&&!is('google maps|google classroom|amazon kinesis|amazon web services|google mediapipe'))return unknown();
 if(!is('muneeb')&&is('who are you|what can you do|tum kaun|aap kaun|how do you work|can you speak|tum kya|your name|what are you'))
   return answer(say('I’m Ein, a guide to Muneeb’s portfolio. I look up information on this page in your browser. Ask in English or Roman Urdu.','Main Ein hoon. Isi website se Muneeb ke projects, taleem aur tajurbe ke jawab dhoondta hoon. Aap English ya Roman Urdu mein pooch sakte hain.'));
 const knots=is('knots|knot systems|cohort|cohorts|teaching|courses|course|students|learners|gold|silver|diamond|winners of cohort|grading|capstone|teach|sikhate|parhate|taught|parhaya|sikhaya|founder|founded|venture|winter|capstone|curriculum|sertifier|diamond tier|gold tier|silver tier|top performers|ai education')||
  (history.topic==='knots-systems'&&more&&!userProjects&&!is('games|hardware|apps|internship'));
 if(knots){
   if(is('fees|fee|cost|start date|kab shuru|apply|enrol|registration|register|join|winter'))return section('knots-systems','The page mentions a Winter Cohort in preparation. It doesn’t list a date or fee.','Winter Cohort ki tayyari ka zikr hai. Date ya fees website par nahi di gayi.',[external('https://www.knots.systems/','Knots website')]);
   if(is('top performers|winner|winners|diamond|gold|silver|names|naam|position|performers')){
     let tiers=all('.ks-tiers article').filter(t=>!is('gold|diamond|silver')||is(norm(t.querySelector('h3').textContent).split(' ')[0]));
     return section('knots-systems',...Array(2).fill(tiers.map(t=>t.querySelector('h3').textContent+' · '+Array.from(t.querySelectorAll('li'),n=>n.textContent).join(', ')).join('\n')));
   }
   if(is('grading|marks|points|assessment|number system'))return section('knots-systems','Of 200 points, daily work earned 130, participation and completion 50, and the final project 20.','200 mein se 130 points roz ke kaam ke, 50 participation aur completion ke aur 20 final project ke thay.');
   if(!count&&is('topics|teach|taught|curriculum|sikhaya|parhaya|capstone|rag|knots ai|langchain|course content|learn|what did he teach'))return section('knots-systems','Muneeb taught Python, Git, APIs, prompting, Gemini, RAG, Astra DB, LangChain, LangGraph and Next.js. Each learner built Knots AI, a chatbot that answers from documents.','Muneeb ne Python, Git, APIs, prompting, Gemini, RAG, Astra DB, LangChain, LangGraph aur Next.js sikhaye. Har learner ne documents se jawab dene wala Knots AI chatbot banaya.');
   return section('knots-systems',choose('Muneeb founded Knots Systems and leads its AI engineering program.','Knots Systems is Muneeb’s hands-on AI education initiative.')+' In August 2026, 40 learners earned certificates, 12 received special recognition and the average rating was 4.8/5.',choose('Muneeb Knots Systems ke founder aur program lead hain.','Knots Systems Muneeb ne AI engineering sikhane ke liye shuru kiya.')+' August 2026 ke pehle cohort mein 40 learners ko certificates mile, 12 ko khaas recognition mili aur average rating 4.8/5 thi.',[external('https://www.instagram.com/knots.systems/','Instagram')]);
 }
 if(is('dob|birthday|birth|age|umar|umr|paida|how old'))return section('home','His profile lists 04-11-2004 as his date of birth.','Profile mein Muneeb ki paidaish ki tareekh 04-11-2004 likhi hai.');
 if(is('education|university|college|degree|study|studies|studying|batch|taleem|parhta|parhai|parha|padhta|school|matric|fsc|graduation|graduate|graduated|qualification|parh raha|padh raha|student|uni'))return section('home','Muneeb is listed as a BS Computer Engineering student at Information Technology University (ITU), batch 2023 to 2027. His earlier studies include FSc Pre-Engineering and Matric under BISE Lahore.','Muneeb ITU mein BS Computer Engineering ke student hain. Unka batch 2023 se 2027 hai. Pehle unhon ne BISE Lahore se Matric aur FSc Pre-Engineering ki.');
 if(is('internship|internships|intern|game storm|gamestorm|work experience|job|company|work history|worked at|worked for|where does he work|naukri|kaam kahan|kahan kaam|experience|tajurba|tajurbe')){
   const known=is('game storm|gamestorm|itu|knots');
   if(!known&&test(/\b(?:at|for|in|with) [a-z]+$/)&&!is('unity|gaming|games|game development|ai|it|work experience'))return unknown();
   return section('game-dev',choose('Muneeb interned in game development at Game Storm Studios from June to August 2025.','His Game Storm Studios internship ran from June through August 2025, focusing on playable game mechanics.')+' He also lists freelance video editing and teaching at Knots Systems.','Muneeb ne June se August 2025 tak Game Storm Studios mein game development ki internship ki. Freelance video editing aur Knots Systems mein teaching ka tajurba bhi hai.',[link('video-editing'),link('knots-systems')]);
 }
 if(is('certificates|certifications|certificate|certs|certification|deloitte|coursera|earth day|michigan')){
   const list=certs.map((c,i)=>(i+1)+'. '+c).join('\n');
   return section('side-ventures',certs.length+' certificates are currently displayed. Muneeb notes that more will be uploaded.\n'+list,'Filhaal '+certs.length+' certificates website par hain. Muneeb ne likha hai ke baqi bhi jald upload honge.\n'+list);
 }
 if(is('leadership|society|ypdc|event management|pubg|fifa|sports fest|debates|baithak'))return section('side-ventures','Muneeb organized events and logistics for YPDC ITU, managed a PUBG tournament and led FIFA at ITU Sports Fest. He also organized and joined social debates.','Muneeb ne YPDC ITU ke events aur logistics sambhale, PUBG tournament organize kiya aur ITU Sports Fest mein FIFA lead kiya. Woh social debates mein bhi shaamil rahe.');
 if(is('video editing|editing|video editor|filmmaker|filmmaking|freelance|freelancing|fiverr|film|videos|youtube|video projects')){
   if(count)return section('video-editing','The portfolio gives examples of video work but no total project count.','Website par video work ki misaalein hain lekin total projects ki tadaad nahi likhi.');
   return section('video-editing','Muneeb reports a 5.0 Fiverr rating for freelance video work. He edited videos for YouTube creators, filmed ITU events and produced B-roll for IEEE NUCES 2021.','Muneeb ke freelance video work ki Fiverr rating 5.0 hai. Unhon ne YouTube creators ke liye editing, ITU events ki filming aur IEEE NUCES 2021 ke liye B-roll banaya.',[external('https://fiverr.com/munebjvd','Fiverr')]);
 }

 let found=projects.filter(p=>p.aliases.some(a=>has(q,a)&&!(a==='project a'&&is('project a rating|project a score|project a review'))));
 if(/^ein (tell|batao|how many|what is|what are|who|which|kitne|rate|explain|list|please|give|show)\b/.test(q)&&!q.slice(4).includes('ein'))found=found.filter(p=>p.name!=='Ein');
 const tech=technology.filter(t=>has(q,t));
 const named=found.length>0;
 let group=groups.find(r=>is(r[1]))?.[0];
 // Match the subject and the request separately, regardless of word order.
 // A named project or a specific question still goes to its own handler.
 const person=is('muneeb|him|his|he|this guy|this person|portfolio owner|the developer|the person behind this website|ye banda|yeh banda|iska|uska|iske|uske|unke|unka|woh');
 const summary=test(/\b(?:summar(?:y|ies|i[sz]e|i[sz]ation)|summery|sumary|sum up|summ?arize|intro(?:duction|duce)?|bio(?:graphy)?|about|overview|background|profile|rundown|describe|description|nutshell|elevator pitch|tldr|tl dr|brief|briefly|one liner|few words|taaruf|taruf|khulasa|mukhtasar|bare|baare)\b/);
 const identity=test(/\b(?:who(?:s| is| exactly is)|what(?:s| is)|what exactly is) (?:m )?muneeb(?: javed)?(?: all about| like| exactly| by profession| professionally| known for| in short| in brief| in a nutshell)?$/)||
   is('who is he|who he is|what he does|who is this guy|who is this person|what does he do|who exactly is he|what is he|what does muneeb do|what does muneeb javed do|what muneeb is|muneeb is who|muneeb kaun|kaun hai muneeb|kaun hai ye|muneeb javed kaun|muneeb javed kya karta|muneeb kya karta|muneeb kya hai|muneeb kya cheez|ye kaun|kya karta|his name|muneeb ka naam|apne bare')||
   test(/^(?:m )?muneeb(?: javed)?$|^tell me about yourself$/);
 const profileFollow=history.topic==='profile'&&q.split(' ').length<=6&&is('shorter|shorter please|short|shorten|more|expand|elaborate|in detail|longer|aur|mazeed|thora aur|one sentence|one line|roman urdu|english|mukhtasar');
 const profileSubject=person||is('tell me about yourself|tell me about yourself briefly')||is('portfolio|this site|website owner|introduce yourself')||test(/^(?:please |give me |give |a |short |quick |brief )*(?:intro|summary|bio|profile|overview|introduction|khulasa)$/);
 const specific=group||tech.length||count||is('project|projects|github|email|phone|contact|skills|languages|skill|programming|expertise|tools|award|awards|hobby|hobbies|likes|favorite|favourite|family|parents|father|mother|brother|sister|friend|religion|location|city|country|nationality|live|lives|height|weight|real estate|future|business|job title|political|address|home town|hometown|rate|rating');
 const concise=is('short|shorter|brief|briefly|quick|nutshell|shorten|one line|one liner|1 line|one sentence|few words|tldr|tl dr|mukhtasar|chota|chhota|thora|thoda|do lines|2 lines');
 if(!found.length&&!specific&&(identity||profileFollow||(summary&&profileSubject)||
   (person&&is('one line|one sentence|2 lines|do lines|kaun hai|kuch bata|tell us about|who exactly|profession|career')))){
   const roman=is('roman urdu|urdu mein')||(!is('in english|english mein')&&ur);
   const compact=[
     ['Muneeb Javed is a Computer Engineering student at ITU and the founder of Knots Systems. He builds AI tools, games and robots.','Muneeb Javed ITU mein Computer Engineering parh rahe hain. Woh Knots Systems ke founder hain aur AI tools, games aur robots banate hain.'],
     ['Muneeb Javed studies Computer Engineering at ITU, builds games and AI applications, and teaches AI through Knots Systems, which he founded.','Muneeb Javed ITU ke Computer Engineering student hain. Unhon ne Knots Systems shuru kiya, jahan woh AI engineering sikhate hain.'],
     ['Muneeb Javed is an ITU Computer Engineering student who founded Knots Systems and works on AI, game development and embedded systems.','Muneeb Javed ITU mein Computer Engineering ke student aur Knots Systems ke founder hain. Unka kaam AI, games aur embedded systems par hai.']
   ];
   const single=is('one line|1 line|one sentence|one liner|aik line|ek line');
   const language=roman?1:0;
   let text=single?['Muneeb Javed is an ITU Computer Engineering student, game developer and founder of Knots Systems.','Muneeb Javed ITU ke Computer Engineering student, game developer aur Knots Systems ke founder hain.'][language]:choose(...compact)[language];
   if(!single&&!concise&&is('more|longer|detail|detailed|expand|elaborate|full|mazeed|aur batao|tafseel|biography|background')){
     text+=' '+choose(
       ['His game Error 404 won first prize at the 2026 GDG CodeRush ITU Game Jam. He also led an AI engineering cohort where 40 learners earned certificates.','Unki game Error 404 ne 2026 GDG CodeRush ITU Game Jam mein pehla inaam jeeta. Unke AI engineering cohort mein 40 learners ko certificates mile.'],
       ['He interned at Game Storm Studios in 2025. His projects include UniAble, a sign language translator, and HIVE, a campus rover.','Unhon ne 2025 mein Game Storm Studios mein internship ki. Unke projects mein sign language translator UniAble aur campus rover HIVE shaamil hain.']
     )[language];
   }
   return answer(text,[link('home'),link('knots-systems')],{topic:'profile',ur:roman});
 }


 const deep=rank(q);
 if(!found.length&&!count&&!repo&&!tech.length&&!(group&&userProjects)&&!is('winner|won|award|awards|prize|jeeta|best|achievements')&&deep.length&&(!history.project||!more)){
   found=[deep[0].p];
 }

 const follow=more||count||is('third|fourth|fifth|teesra|fourth one|pehli|dusri|dusra|doosra|doosri')||is('these|unke|inka|inme|inmein|pehli|first one|dusra|last one|next|doosri|kis language|what about|uske bare');
 if(!found.length&&history.list&&follow&&!group){
   const idx=['first|pehla|pehli|1st','second|dusra|doosra|dusri|doosri|2nd','third|teesra|3rd','fourth|4th','fifth|5th','sixth|6th','seventh|7th','eighth|8th','ninth|9th','tenth|10th'].findIndex(is);
   const item=is('last|aakhri')?history.list.at(-1):history.list[idx];
   if(item)found=[item];
 }
 if(!found.length&&history.project&&!group&&follow&&!is('muneeb|banaye|all projects|his projects|other projects|total projects|how many projects|more projects|projects|certificates|skills|profile|contact|email|all games'))found=[history.project];
 if(is('contact|email|mail|email address|reach|hire|rabta|linkedin|instagram|socials|social media')||(!found.length&&repo&&!group&&!tech.length)){
   const links=all('.site-footer a').filter(a=>!repo||a.href.includes('github.com')).map(a=>external(a.href,a.textContent.trim()));
   return answer(say('You can reach Muneeb at muneebjay@gmail.com. These are the profiles linked on his site.','Muneeb se rabta karne ke liye muneebjay@gmail.com par email kar sakte hain. Unki website par ye links hain.'),links);
 }
 if(found.length){
   const p=found[0],state={project:p};
   if(found.length>1){
     found.sort((a,b)=>Math.min(...a.aliases.map(k=>q.indexOf(k)).filter(i=>i>=0))-Math.min(...b.aliases.map(k=>q.indexOf(k)).filter(i=>i>=0)));
     return answer(found.slice(0,3).map(r=>r.name+'\n'+say(r.en,r.ur)).join('\n\n'),found.slice(0,3).map(ref),{list:found});
   }
   const links=[ref(p)];
   const a=p.el.querySelector(repo?'a[href*="github.com"]':'a[href^="https"]');
   if(a)links.push(external(a.href,a.href.includes('github.com')?'GitHub':a.textContent.trim()));
   if(repo&&!a)return answer(say('I don’t see a GitHub link for '+p.name+' on the site.',p.name+' ka GitHub link website par nahi mila.'),links,state);
   if(is('who created|who built|who developed|kisne banaya|kis ne banaya')&&p.id==='emb-sesame')
     return answer(say('The original Sesame project is credited to dorianborian. Muneeb adapted and tested the firmware build.','Asal Sesame project dorianborian ka hai. Muneeb ne firmware ko adapt karke uski build test ki.'),links,state);
   const missing=tech.filter(t=>!p.text.includes(t)&&!norm(p.en).includes(t));
   if(missing.length||is('release date|released|downloads|users|revenue|profit|budget|team size|launched when|kab|when|how long|duration|cost|author|location|invented|launch date')||is('won|award|prize|winner')&&p.id!=='error404-spotlight'||is('accuracy')&&p.id!=='cv-uniable')
     return answer(say('I can’t verify that detail for '+p.name+' from its project page.',p.name+' ke project page par is baat ki tasdeeq nahi mili.'),links,state);
   let text=say(p.en,p.ur);
   const detail=deep.find(d=>d.p===p);
   if(detail&&!ur&&!count&&!repo&&!is('stack|technologies|skills|tools|languages|framework')&&detail.line.length<520){
     const line=detail.line.replace(/^[^:]{1,42}:\s*/,'').replace(/^I (built|used|added|created|developed|designed|implemented) /,'Muneeb $1 ');
     if(!/\b(I|my|we)\b/.test(line))return answer(p.name+' · '+line,links,state);
   }
   if(!named&&detail&&ur&&detail.keys.length>1)text+= ' Is project ki details mein '+detail.keys.join(' aur ')+' ka bhi zikr hai.';

   if(is('stack|technologies|tools|languages|tech|framework|used|kisme|kis mein|kis se|use|built with|technology')){
     const tools=technology.filter(t=>has(p.text,t));
     if(tools.length)text=say(p.name+' mentions these technologies in its project notes',p.name+' ki details mein ye technologies likhi hain')+' · '+tools.map(t=>displayTech(t)).join(', ')+'.';
   }else if(history.project===p&&is('more|aur|details|detail')){
     const moreText={
       'nlp-cortex':['It indexes PDFs, TXT and Markdown, then combines vector search with BM25 and reranks results. Local inference uses Ollama.','Ye PDF, TXT aur Markdown files index karta hai. Vector search aur BM25 ke results ko dobara rank karke Ollama se jawab milta hai.'],
       'nlp-ein':['Its floating orb opens the microphone. A separate panel accepts typed requests and lets you stop the session.','Floating orb se microphone khulta hai. Alag panel mein request likh sakte hain aur session rok sakte hain.'],
       'nlp-billsift':['It handles Arabic scans too. Approved data can be exported to Excel or CSV, or sent to Zoho Books via OAuth.','Ye Arabic scans bhi parh sakta hai. Approval ke baad data Excel, CSV ya Zoho Books mein bhej sakte hain.'],
       'cv-uniable':['MediaPipe extracts 75 landmarks per frame. A bidirectional LSTM processes 30-frame windows to recognize movement.','MediaPipe har frame se 75 landmarks nikaalta hai. LSTM 30 frames ko saath dekh kar harkat pehchanta hai.'],
       'emb-p8':['The rover has a TETRIX aluminum chassis, an LD06 LiDAR sensor and modular 3D-printed panels.','Rover mein TETRIX aluminium chassis, LD06 LiDAR aur 3D printed panels hain.']
     };
     if(moreText[p.id])text=say(...moreText[p.id]);
     else text=say('You can see the original project notes below.','Neeche project ka asal page dekh sakte hain.')+' '+text;
   }
   if(text===say(p.en,p.ur)){
     const key=p.id+(ur?'ur':'en');
     const hooks={
       'error404-spotlight':['The one 404 you’d want on your résumé.','Ye woh 404 hai jo CV mein acha lagta hai.'],
       'nlp-billsift':['The paperwork has a reader of its own.','Bills parhne ke liye bhi Muneeb ne software bana diya.'],
       'nlp-ein':['Same name, different job. I answer here. Desktop Ein opens apps.','Naam dono ka Ein hai. Main yahan jawab deta hoon, doosra Windows par apps kholta hai.'],
       'emb-p8':['The project with four wheels and a 360° view.','Chaar pahiye aur 360 degree ki nazar.'],
       'app-nomnom':['Scrolling with a side of dinner.','Scroll karte karte dinner bhi mil jaye.'],
       'app-peetsuh':['Even pizza made it into the tech stack.','Muneeb ke tech stack mein pizza bhi aa gaya.'],
       'nlp-cortex':['This one keeps the documents close to home.','Is project mein files ghar se bahar nahi jaatin.'],
       'whimsy-spotlight':['Getting in takes a browser. Getting out takes a puzzle.','Andar jaane ke liye browser chahiye. Bahar aane ke liye puzzle solve karna hoga.'],
       'cv-procircuit':['No steering wheel required.','Steering wheel ki chhutti.'],
       'nlp-parse':['The project that reads résumés, right here on a résumé.','CV parhne wala project bhi Muneeb ki CV mein hai.']
     };
     const lead=hooks[p.id];
     const options=[text,say('One from the '+names[p.route]+' collection. ','Ye '+names[p.route]+' section ka project hai. ')+text,
       text+say(' I linked the project below if you want a closer look.',' Neeche project ka link bhi hai.'),
       text+say(' Want the technical details? Ask about the tools.',' Tools ki details bhi chahiye toh pooch lena.')];
     if(lead)options.push(say(...lead)+' '+text);
     if(!seen.has(key)){
       text=lead?say(...lead)+' '+text:text;
       seen.set(key,true);recent.set(JSON.stringify(options[0])+'|'+options.length,[lead?options.length-1:0]);
     }else text=choose(...options);
   }
   return answer(text,links,state);
 }
 if(is('best game|best project|favorite project|favourite project|best work|sab se acha project|sabse acha project|awards|award|winner|prize|achievements|won|jeeta|jeeti|winning|accomplishments|game jam|jeet'))return section('game-dev','Error 404 won first prize at the 2026 GDG CodeRush ITU Game Jam. The certificates section also lists Best Solution Proposed for Team Stoics at NASA Space Apps Challenge Lahore.','Error 404 ne 2026 GDG CodeRush ITU Game Jam mein pehla inaam jeeta. NASA Space Apps Challenge Lahore mein Team Stoics ka Best Solution Proposed award bhi listed hai.',[link('side-ventures')]);
 if(is('skills|expertise|languages|programming languages|skill|strengths|tech stack|kya aata|kya ata|technologies|coding')&&!group&&!tech.length)
   return answer(say('Muneeb works with Python and TensorFlow for AI, Unity and C# for games, Flutter and React for apps, and Verilog and STM32 for hardware.','Muneeb AI ke liye Python aur TensorFlow, games ke liye Unity aur C#, apps ke liye Flutter aur React, aur hardware ke liye Verilog aur STM32 use karte hain.'),[link('home'),link('ai-ml'),link('game-dev')]);

 function displayTech(t){return ({'next js':'Next.js','three js':'Three.js',fastapi:'FastAPI',tensorflow:'TensorFlow',paddleocr:'PaddleOCR',javascript:'JavaScript',typescript:'TypeScript',postgresql:'PostgreSQL',mediapipe:'MediaPipe',opencv:'OpenCV',chromadb:'ChromaDB',langchain:'LangChain'})[t]||(t.length<=4||/\d/.test(t)?t.toUpperCase():t[0].toUpperCase()+t.slice(1))}
 if(test(/\b(?:done|projects?|kaam|built|made) (?:in|on|with|using) [a-z]+$/)&&!group&&!tech.length&&!is('this|that|it|total|all|here|portfolio|this section|website|site|overall'))return unknown();
 const current=groups.find(g=>g[2]===page()&&!['cloud','robotics'].includes(g[0]))?.[0];
 const contextual=is('is field|is category|is section|is page|is wale|iss mein|ismein|in this|here|this|this section|iss|is mein|isme|ismein|yahan|idhar|this category|this field');
 if(!group&&contextual)group=current||history.group;
 if(!group&&count&&is('this|here|iss|isme|iss mein')&&!current&&page()==='home')group=history.group||'all';
 if(!group&&follow&&!tech.length&&!userProjects&&!is('overall|all projects|all his projects|total projects|in total|all categories')&&history.group)group=history.group;
 if(!group&&!tech.length&&follow&&history.list&&!userProjects){
   return answer(history.list.map(p=>p.name).join(', ')+'.',history.list.slice(0,5).map(ref),history);
 }
 if(count&&!group&&!tech.length&&contextual&&['side-ventures','video-editing','knots-systems'].includes(page()))return answer(say('This page doesn’t provide a separate project total.','Is page par projects ki alag tadaad nahi di gayi.'),[link(page())]);
 if(!group&&!tech.length&&userProjects&&!count&&!follow&&test(/\b(?:a|an|any|about|with|using|for|of|on|the) [a-z]+ (?:projects?|app)$/))return unknown();
 if(is('ongoing|in progress|in development|under development|jaari|chal rahe|chal raha')&&!tech.length){
   const list=projects.filter(p=>p.el.querySelector('.status-badge')&&(!group||category(group).includes(p)));
   if(!list.length)return plainUnknown();
   return answer(say('These entries are marked as ongoing','In projects par kaam jaari hai')+' · '+list.map(p=>p.name).join(', ')+'.',list.map(ref),{list})
 }
 if(!group&&!tech.length&&!userProjects&&!is('all projects|portfolio projects|projects list|best work|what has he done|how many has he done')&&!(count&&contextual))return unknown();
 if(is('completed|complete kiye|finished|published|released|deployed|freelance projects|paid projects|client projects|2025|2026|2024|2023')&&count)return answer(say('The site lists projects including work in progress, so I can’t verify a separate count for that filter.','Website par jaari projects bhi hain. Is filter ke liye alag se tasdeeq shuda count nahi mila.'),[link('home')]);
 const g=group||'all',route=groups.find(r=>r[0]===g)?.[2];
 let list=category(g);
 if(tech.length)list=list.filter(p=>tech.every(t=>has(p.text,t)||t==='unity'&&p.text.includes('unity')||t==='ocr'&&p.text.includes('ocr')||t==='esp32'&&p.text.includes('esp32')));
 if(!list.length)return unknown();
 const tag=tech.length?tech.map(displayTech).join(' + '):g==='cloud'?'AWS':g==='robotics'?'Robotics':route?names[route]:'';
 const state={list,group:g};
 if(g==='all'&&!tech.length&&!is('list|names|naam|which ones|all of them|sab ke|sabhi|konse|kaun se')){
   const breakdown=['ai','games','hardware','software'].map(k=>category(k).length+' '+names[groups.find(r=>r[0]===k)[2]]).join(', ');
   return answer(say(choose('I counted '+list.length+' distinct project entries on the site.','The portfolio lists '+list.length+' projects across four sections.')+' '+breakdown+'. This includes work in progress.',choose('Portfolio mein '+list.length+' alag projects listed hain.','Website par mujhe '+list.length+' projects mile.')+' '+breakdown+'. In mein jaari projects bhi shaamil hain.'),['ai-ml','game-dev','embedded','app-software'].map(r=>link(r)),state);
 }
 const head=tech.length?say(list.length+(list.length===1?' project description mentions ':' project descriptions mention ')+tag+'.',list.length+' projects ki details mein '+tag+' ka zikr hai.'):
  say(choose('I found '+list.length+' projects'+(tag?' in '+tag:'')+'.',(tag||'The portfolio')+' lists '+list.length+' projects.'),choose((tag||'Portfolio')+' mein '+list.length+' projects listed hain.',(tag||'Portfolio')+' mein mujhe '+list.length+' projects mile.'));
 const links=list.length<=7?list.map(ref):route?[link(route)]:['ai-ml','game-dev','embedded','app-software'].map(r=>link(r));
 return answer(head+'\n'+list.map(p=>p.name).join(', ')+'.',links,state);
}

const panel=$('#ein'),launch=$('#ein-open'),input=$('#ein-text'),log=$('#ein-log'),scroll=$('#ein-scroll'),intro=$('#ein-intro'),send=$('#ein-form button');
function node(type,text,parent){
  const el=document.createElement(type);
  el.textContent=text;parent.append(el);return el;
}
function size(){
  input.style.height='auto';
  input.style.height=Math.min(input.scrollHeight,100)+'px';
  send.disabled=!input.value.trim();
}
function close(){panel.close()}
function starters(){
  const holder=$('#ein-starters');
  holder.replaceChildren();
  const topic=page();
  const local=({'ai-ml':'How many AI projects are listed?','ai-nlp':'How does Cortex Ledger work?','ai-cv':'How accurate is UniAble?',embedded:'HIVE robot kaise kaam karta hai?','game-dev':'Which game won first prize?','app-software':'Which projects use AWS?','knots-systems':'What did Muneeb teach at Knots Systems?','side-ventures':'NASA ka certificate kis liye mila?', 'video-editing':'What video editing work has he done?'})[topic];
  for(const text of [local||'How many projects has he built?', 'Muneeb ne internship kahan ki?', 'What is Knots Systems?']){
    const b=node('button',text,holder);
    b.onclick=()=>ask(text);
  }
}
function ask(value){
  if(!value.trim())return;
  const {text,links}=reply(value);
  intro.hidden=true;
  const q=node('p',value,log);q.className='ein-q';
  const a=node('div','',log);a.className='ein-a';
  node('p',text,a);
  for(const item of links){
    if(item.url){
      const el=node('a',item.label+' ↗',a);
      el.href=item.url;el.target='_blank';el.rel='noopener noreferrer';
    }else{
      const b=node('button',item.label+' →',a);
      b.dataset.route=item.route;
      if(item.id)b.dataset.target=item.id;
      b.addEventListener('click',close);
    }
  }
  while(log.children.length>60){log.firstChild.remove();log.firstChild.remove()}
  input.value='';size();
  if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true});
  requestAnimationFrame(()=>{if(!q.isConnected)return;scroll.scrollTop+=q.getBoundingClientRect().top-scroll.getBoundingClientRect().top-12});
}
function viewport(){
  const v=window.visualViewport;
  if(!panel.open||!v)return;
  panel.style.setProperty('--ein-h',v.height+'px');
  panel.style.setProperty('--ein-y',v.offsetTop+'px');
  if(log.lastChild)requestAnimationFrame(()=>{const last=log.lastChild.previousSibling; if(last)scroll.scrollTop+=last.getBoundingClientRect().top-scroll.getBoundingClientRect().top-12});
}
launch.addEventListener('click',()=>{
  if(!projects)index();
  if(!log.children.length)starters();
  panel.showModal();viewport();size();
  if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true});
});
$('#ein-reset').onclick=()=>{
  history={};recent.clear();seen.clear();log.replaceChildren();input.value='';size();starters();intro.hidden=false;scroll.scrollTop=0;
};
$('#ein-close').onclick=close;
panel.addEventListener('click',e=>{if(e.target===panel)close()});
window.visualViewport?.addEventListener('resize',viewport);
window.visualViewport?.addEventListener('scroll',viewport);
input.addEventListener('input',size);
input.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ask(input.value.trim())}
});
$('#ein-form').onsubmit=e=>{e.preventDefault();ask(input.value.trim())};
})();
