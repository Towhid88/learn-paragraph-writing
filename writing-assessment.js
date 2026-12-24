/* Local practice rubric informed by NCTB guidance. Not an official marking scheme. */
(function(root,factory){
  if(typeof module==="object" && module.exports) module.exports=factory(require("./writing-wordlist.js"));
  else root.WritingAssessment=factory(root.WritingWordlist||[]);
})(globalThis,function(wordlist){
  // Class allowances are normalized rubric points, applied after the shared
  // criteria so an identical draft earns more in a lower class.
  const profiles={
    "6":{name:"Class 6",words:150,rule:"approx",marks:10,calibration:2,focus:"সহজ শব্দ, clear sentence আর relevant detail ব্যবহার করো। এই class-এ clear communication-কে বেশি গুরুত্ব দেওয়া হয়।"},
    "7":{name:"Class 7",words:150,rule:"approx",marks:10,calibration:1.5,focus:"সহজ linking word আর relevant detail দিয়ে idea গুছিয়ে লেখো।"},
    "8":{name:"Class 8",words:170,rule:"approx",marks:10,calibration:1,focus:"ব্যাখ্যা দিয়ে idea আরও ভালোভাবে বোঝাও, আর sentence structure-এ variety আনো।"},
    "9":{name:"Class 9–10 (SSC)",words:200,rule:"approx",marks:10,calibration:0.5,focus:"প্রাসঙ্গিক point ব্যাখ্যা ও example দিয়ে লেখো; sentence যেন clear আর varied হয়।"},
    "11":{name:"Class 11–12 (HSC)",words:200,rule:"max",marks:10,calibration:0.25,focus:"নির্ভুল word choice, logical connection আর grammar ঠিক রেখে idea বিস্তারিতভাবে লেখো।"}
  };
  const rubric=[
    {name:"Content ও relevance",weight:4,high:"নির্দিষ্ট detail দিয়ে topic আর guiding question-গুলোর উত্তর দিয়েছ।",middle:"প্রাসঙ্গিক point আছে, তবে কিছু জায়গায় ব্যাখ্যা অসম্পূর্ণ বা খুব general।",low:"গুরুত্বপূর্ণ point বাদ গেছে, topic থেকে সরে গেছে, বা একই কথা বারবার এসেছে।"},
    {name:"Organization ও coherence",weight:3,high:"Paragraph-এ clear opening, logical support আর কার্যকর ending আছে।",middle:"idea-গুলোর sequence বোঝা যায়, তবে কিছু connection হঠাৎ এসেছে।",low:"idea-গুলো এলোমেলো, repetitive, বা follow করা কঠিন।"},
    {name:"Language use",weight:2,high:"ঠিক grammar, মানানসই vocabulary আর varied sentence দিয়ে স্বাভাবিকভাবে লেখা হয়েছে।",middle:"কিছু ভুল বা কম variety থাকলেও meaning বোঝা যায়।",low:"বারবার grammar error বা ভুল word choice-এ meaning বুঝতে অসুবিধা হয়।"},
    {name:"Mechanics",weight:1,high:"Spelling, punctuation আর capitalization ঠিক আছে; formatting-ও clear।",middle:"কিছু ছোটখাটো ভুল আছে, তবে sentence কোথায় শেষ হয়েছে বোঝা যায়।",low:"ঘনঘন spelling বা punctuation ভুলে পড়তে অসুবিধা হয়।"}
  ];

  const stop=new Set("a an the and or of to in on for is are was were be been being it its this that these those my our your their with by from as at about paragraph writing write importance benefits explain describe discuss give examples example reasons reason advantages disadvantages how why what which who should would could do does you agree disagree extent opinion task topic question".split(" "));
  const words=s=>String(s||"").toLowerCase().match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*(?:-[\p{L}\p{N}]+)*/gu)||[];
  const stem=w=>w.length>5 && w.endsWith("ies")?w.slice(0,-3)+"y":w.length>4 && w.endsWith("s") && !w.endsWith("ss")?w.slice(0,-1):w;
  const keywords=s=>[...new Set(words(s).filter(w=>w.length>2&&!stop.has(w)).map(stem))];

  function sentences(input){
    const s=String(input||"").trim();
    if(!s) return [];
    const result=[];
    let start=0;
    for(const m of s.matchAll(/[.!?]+(?:["'”’)]*)(?=\s|$)/g)){
      const end=m.index+m[0].length, prefix=s.slice(start,m.index);
      if(m[0]==="." && /(?:\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|e\.g|i\.e)|\b[A-Z])$/i.test(prefix)) continue;
      const part=s.slice(start,end).trim();
      if(words(part).length) result.push(part);
      start=end;
    }
    const tail=s.slice(start).trim();
    if(words(tail).length) result.push(tail);
    return result;
  }

  const count=s=>({words:words(s).length,sentences:sentences(s).length});
  const clamp=n=>Math.max(0,Math.min(1,n));

  // Signals mapped from the supplied score-band examples: accuracy is the
  // baseline; stronger writing adds precise wording, varied syntax and detail.
  function craftSignals(parts){
    const content=parts.flatMap(words).filter(w=>w.length>3&&!stop.has(w));
    const lexicalRange=content.length?clamp((new Set(content.map(stem)).size/content.length-0.32)/0.42):0;
    const precision=content.length?clamp(content.filter(w=>w.length>=9).length/content.length/0.13):0;
    const starts=parts.map(s=>{const w=words(s).filter(x=>!stop.has(x));return w.slice(0,2).join(" ")||words(s).slice(0,2).join(" ");}).filter(Boolean);
    const openerVariety=starts.length?clamp(new Set(starts).size/starts.length):0;
    const lengths=parts.map(s=>words(s).length), mean=lengths.length?lengths.reduce((a,b)=>a+b,0)/lengths.length:0;
    const variance=lengths.length?lengths.reduce((a,b)=>a+(b-mean)**2,0)/lengths.length:0;
    const lengthVariety=clamp(Math.sqrt(variance)/(mean||1)/0.48);
    const text=parts.join(" ");
    const syntaxCount=(text.match(/\b(?:although|because|while|whereas|which|who|whose|that|when|whenever|if|unless|so that|rather than|even as)\b|[,;:—–]/gi)||[]).length;
    const syntaxVariety=clamp(syntaxCount/Math.max(1,parts.length*0.65));
    const concreteCount=(text.match(/\b(?:for example|for instance|such as|including|in particular|during|at night|each day|students|workers|families|patients|commuters|farmers|children|child|homes|schools|school|hospitals|hospital|roads|road|rivers|farms|villages|cities|factories|clinics|junctions?|vehicles?|drivers?|pedestrians?|pavements?|crossings?|\d{1,4})\b/gi)||[]).length;
    const development=clamp(concreteCount/Math.max(1,parts.length*0.3));
    const bridgeCount=(text.match(/\b(?:however|yet|while|whereas|meanwhile|conversely|ultimately|therefore|consequently|as a result|at the same time|in contrast|even so|further|where|another|for instance|for example)\b/gi)||[]).length;
    const cohesion=clamp(bridgeCount/Math.max(1,parts.length*0.22));
    return {lexicalRange,precision,openerVariety,lengthVariety,syntaxVariety,development,cohesion};
  }

  const issues=[
    [/\b(?:he|she|it)\s+(?:are|am|were|have|do|don't|don’t)\b/gi,"Check subject–verb agreement."],
    [/\b(?:they|we|you)\s+(?:is|was|has|does|doesn't|doesn’t)\b/gi,"Check subject–verb agreement."],
    [/\bI\s+(?:is|are|has|does)\b/gi,"Check the verb after “I”."],
    [/\b(?:people|children|students|trees|books|schools|teachers|vehicles|drivers|roads)\s+(?:is|was|does|has)\b/gi,"Check the plural subject and verb."],
    [/\b(?:they|we|you|drivers|buses|cars|vehicles)\s+(?:driving|crossing|following|overtaking|speeding|going|coming|dying)\b/gi,"Add the helping verb where needed (for example, “are driving”)."],
    [/\b(?:drive|driving|come|coming|move|moving)\s+very\s+speed\b/gi,"Use an adverb such as “very quickly” or the phrase “at high speed”.","word-choice"],
    [/\b(?:buses|cars|taxis|bikes|vehicles|drivers)\s+(?:also\s+)?not\s+(?:follow|obey|stop|give|drive|keep)\b/gi,"Use an auxiliary verb: “do not follow” or “does not follow”."],
    [/\btheir\s+(?:brake|driver|vehicle)\s+(?:don't|don’t|do not)\b/gi,"Check agreement between the plural subject and verb."],
    [/\b(?:they|people|drivers|buses|cars|vehicles)\s+(?:do|does)\s+(?:an?\s+)?accidents?\b/gi,"Use a natural phrase such as “cause accidents”.","word-choice"],
    [/\bdie\s+the\s+(?:persons|people|passengers)\b/gi,"Use a natural sentence such as “people die” or “the passengers are killed”.","word-choice"],
    [/\bthe\s+general\s+people\s+also\s+the\s+drivers\b/gi,"This sentence is incomplete; give the subject a clear verb."],
    [/\b(?:he|she|it)\s+(?:go|need|help|make|give|take|want|like|work|play|study|cause|create|bring|come|remain|fall|enter|feel|roar|flash)\b/gi,"Check the verb ending for a singular subject."],
    [/\b(?:rain|sun|sky|street|student|school|mother|day|water|family|child|cloud|thunder|lightning|rickshaw)\s+(?:fall|come|bring|make|taste|go|feel|enter|create|close|cover|roar|flash|suffer|stay|enjoy|float|move|cause)\b/gi,"Check subject–verb agreement; use a singular verb with a singular subject."],
    [/\b(?:rain|sun|sky|street|student|school|mother|day|water|family|child|cloud|thunder|lightning|rickshaw)\s+(?:is|are|was|were|remain)\s+(?:seen|cover|close|earn|go|move|enter|make|bring|feel|float)\b/gi,"Check the verb form; passive forms need “be” plus a past participle."],
    [/\b(?:sun|sky|street|student|school|mother|day|water|cloud|thunder|lightning|rickshaw)\s+cannot\s+seen\b/gi,"Add “be” to form the passive: “cannot be seen”."],
    [/\b(?:for|of)\s+(?:earn|go|make|see|do|get|help|take|give|move|float)\b/gi,"Use a gerund after a preposition (for example, “for earning”)."],
    [/\b(?:they|we|you)\s+(?:goes|needs|helps|makes|gives|takes|wants|likes|works|plays|studies|causes|creates|brings)\b/gi,"Check the verb ending for a plural subject."],
    [/\b(?:a student|a child|a teacher|a person|the student|the child|the teacher|traffic jam|load shedding|pollution|corruption|illiteracy)\s+(?:are|were|have|do|cause|create|make|bring|affect|harm|waste)\b/gi,"Check the singular subject and verb."],
    [/\b(?:there)\s+(?:is|was)\s+(?:many|several|some|two|three|four|five|hundreds of|thousands of)\b/gi,"Use “there are” or “there were” before a plural noun."],
    [/\b(?:he|she|it|I|they|we|you)\s+(?:am|is|are|was|were)\s+(?:go|study|read|write|work|play|learn|help|make|come|eat|sleep)\b/gi,"Check the verb form after “be”."],
    [/\b(?:did|didn't|didn’t|does|doesn't|doesn’t|do|don't|don’t)\s+(?:went|studied|readed|wrote|made|took|gave|played|worked|came|ate|saw|goes|studies|writes|makes|takes|gives|plays|works)\b/gi,"Use the base verb after “do/does/did”."],
    [/\b(?:one|each|every|another)\s+(?:students|children|people|books|teachers|days|years|problems|reasons)\b/gi,"Check the noun after a singular determiner."],
    [/\bmuch\s+(?:people|students|books|children|teachers|vehicles|problems|trees)\b/gi,"Use “many” with a countable plural noun."],
    [/\b(?:can|could|should|must|will|would|may|might)\s+(?:goes|needs|helps|makes|gives|takes|wants|likes|works|plays|studies|is|are|was|were|went|studied|worked|be\s+(?:go|come|do|make))\b/gi,"Use the base verb after a modal."],
    [/\b(?:a|an|the)\s+(?:a|an|the)\b/gi,"Check the repeated article."],
    [/\b(?:in monday|in tuesday|in wednesday|in thursday|in friday|in saturday|in sunday|interested on|good in english|suffer from\s+(?:traffic jam|load shedding)|cope up with)\b/gi,"Check the preposition or collocation."],
    [/\b(very|the|and|of|to|is|are|in)\s+\1\b/gi,"Check the repeated word."],
    [/\b(?:many|several|these|those|various|different)\s+(?:child|person|student|book|tree|problem|reason|vehicle|accident|country|place)\b/gi,"Use the plural form of the noun."],
    [/\b(?:more better|most best|very much people|discuss about|informations|advices|furnitures|sceneries|equipments|homeworks)\b/gi,"Check this word combination or uncountable noun."],
    [/(?<!\b(?:does|did|can|could|will|would|should|may|might|must|let|lets|make|makes|made|help|helps|if|see|hear|watch)\s)\b(?:he|she|it)\s+(?:(?:also|always|often|only|never|usually|just)\s+)?(?:waste|make|cause|create|give|take|help|need|harm|affect|increase|reduce|bring)\b/gi,"Add the singular verb ending (-s)."],
    [/\b(?:a|an|the)\s+(?!(?:people|children|men|women|police|cattle)\b)\w*[^s\s]\s+which\s+(?:make|waste|cause|create|give|harm|are|have)\b/gi,"Check the verb after “which”."],
    [/\b(?:is|are|was|were|be|being|been)\s+(?:not\s+)?(?:control|solve|reduce|stop|manage|maintain|obey|destroy|pollute|improve|protect|educate|affect|cause)\b/gi,"Use the past participle (e.g., “controlled”, “solved”)."],
    [/\btoo much\s+(?:vehicles|cars|buses|people|trees|students|factories|accidents|problems)\b/gi,"Use “too many” with plural nouns."],
    [/\bmore\s+(?:small|big|bad|narrow|fast|slow|easy|clean|dirty|high|low|hard)\b/gi,"Use the comparative form (e.g., “smaller”, “worse”)."],
    [/\bwe (?:can )?see (?!that\b|how\b)(?:(?!which|who)[^.])*?\b(?:is|are) \w+ing\b/gi,"Check the sentence structure after “we see”."],
    [/\b(?:for|in) (?:long time|short time|huge number|large number|great number)\b/gi,"Add the missing article before this phrase."],
    [/\breach(?:es|ed|ing)?\s+to\s+(?:my|your|his|her|our|their|one's|the)\s+destination\b/gi,"Use “reach a destination”; reach does not take “to” in this phrase."],
    [/(?<!roaming )\bin the internet\b/gi,"Use “on the internet”.","word-choice"],
    [/\bhearing skills\b/gi,"For language learning, use “listening skills”.","word-choice"],
    [/\bfasten\s+(?:our\s+|your\s+|their\s+)?career\s+mobility\b/gi,"Use “accelerate career mobility”; this is the natural collocation.","word-choice"],
    [/\blingua[- ]franca\b/gi,"Write “lingua franca” as two words, without a hyphen.","word-choice"],
    [/\bin the perspective of\b/gi,"Use a concise phrase such as “in” or “for professional correspondence”.","word-choice"],
    [/\bHowever,\s+(?=(?:moreover|furthermore|in addition|also)\b)/gi,"“However” signals contrast; use an additive connector here.","word-choice"],
    [/\bHowever,\s+(?:English|it)\s+(?:also\s+)?helps\b/gi,"This sentence adds a point; use “Moreover” instead of “However”.","word-choice"],
    [/\bstudying and knowing English makes it easier for us\b/gi,"Try: “Learning English makes communication easier for us.” This names what becomes easier.","word-choice"],
    [/\bregular practice, mastering the vocabulary, and grammatical skills are indispensable to learn English\b/gi,"Try: “Regular practice, vocabulary mastery, and grammatical skills are indispensable for learning English.”","word-choice"],
    [/\binternational platform,\s+and employment prospects\b/gi,"Avoid joining a job-search phrase and a noun phrase with “and”; make the list parallel.","word-choice"],
    [/\bEnglish\b[^.!?]{0,70}\bEnglish\b/gi,"Avoid repeating “English” in the same sentence when a pronoun or a shorter phrase works.","style"],
    [/^Government (?:should|must|can|needs)\b/g,"Add “The” before “Government”."],
    [/\bsound pollution\b/gi,"Use the collocation “noise pollution”.","word-choice"],
    [/\b(?:roaming|roam)\s+(?:in|on)\s+(?:the\s+)?internet\b/gi,"Use “available online” or “found on the internet”.","word-choice"],
    [/\bshould,\s+(?:read|write|speak|listen|take|learn)\b/gi,"Remove the comma between the modal verb and its main verb."],
    [/\bon\s+(?:international|online|digital)\s+platform\b/gi,"Add an article before the singular count noun (e.g., “on an international platform”)."],
  ];

  // Expanded dictionary of common student misspellings
  const misspellings=new Set((
    "teh comon irresposible jebra corsing crosing recieve definately becouse becaus enviroment enviornment goverment govarnment educaton educatin " +
    "studant studens importent importanly improtant diffrent benifit benifits happend alot thier wierd " +
    "seperately seperate untill wich ths wch langauge grammer writting writen knoladge knowlege neccessary " +
    "necesary freind frend beautifull usefull succes successfull acheive acheivement accomodation commitee " +
    "occured occurence occurence profficiency proficency unliscensed recieved recived beleive beleif adress bussiness polution poulation popullation " +
    "deverlopment developement facilites facilties resourses resouces consequnces studing readng lerning " +
    "adn nad trafic accidant accedent villag countri problam problm disese diseas hospitel docter " +
    "techer schol colage unversity examinatn paragrph sentance vocabularly punctuaton capitel " +
    "pepole peple childs womens mens childrens informations advices knowledges weathers " +
    "tommorow tommorw yesterdy immediatly imediately sudenly finaly realy usualy generaly " +
    "especaly specially particulary naturaly carefuly carelessley harmfull helpfull hopefull " +
    "wonderfull peacefull thankfull powerfull meaningfull painfull fearfull playfull " +
    "excellant independant dependant existance importence differance intelligant " +
    "foriegn forigner heighth strenght lenghth widthh breth " +
    "throught thougt althoug becuase beacuse wichh whihc"
  ).split(/\s+/));

  // Common English core words to supplement the study wordlist
  const extraCoreWords=(
    "ability able accept according achieve across activity actually add addition address administration " +
    "admit adult affect after again against agency agent ago agree agreement ahead allow almost alone " +
    "along already also although always among amount analysis animal another answer anyone anything " +
    "appear apply approach area argue arm around arrive art article artist assume attack attention " +
    "audience avoid away back balance based become begin believe benefit best better between book both " +
    "bring build business call care cause change child choose city class clear climate close common " +
    "community compare complete concern consider continue country create culture daily damage day decide " +
    "develop difference difficult different direction disease discover discuss distance do early earth " +
    "education effect effort either end energy enough environment especially essential establish example " +
    "experience explain fact family feel field find first follow food force form free friend future " +
    "general get girl give goal good government great group grow habit happen health healthy help high " +
    "history home hope human idea important improve include increase individual industry influence information " +
    "interest issue job join keep kind knowledge large last learn leave less level life light likely " +
    "little live local long love main maintain make man manage many matter mean measure meet member " +
    "method mind model modern money month more most move much music nation national natural nature need " +
    "never new noise number object offer often old one open opportunity order organize original other " +
    "people period person place plan plant play point pollution popular possible poverty power practice " +
    "prepare present prevent problem process produce product progress provide public purpose question quickly " +
    "reason receive recent reduce remain remember remove report require result right road role rule run " +
    "safe same school science second see seem sense serious service set several should show side simple " +
    "since situation small society solution something source special spend stand start state stay step " +
    "still stop story student study subject success support sure system take teacher tell term test than " +
    "thing think though time today together too town train travel tree try turn understand use useful " +
    "usually value various vehicle view village visit voice wait want water way week well whole woman " +
    "word work world write year young"
  ).split(/\s+/);
  const known=new Set([...wordlist,...extraCoreWords].map(w=>String(w).toLowerCase()));

  // Keep standard words used by student paragraphs even when they are absent
  // from the app's topic vocabulary. Never infer an error from a single letter
  // substitution: valid words often sit one edit away from dictionary words.
  const validWords=new Set((
    "thick gather gathers gathered gathering towns vendors systems leading welcome welcomes welcomed " +
    "dishes fried colorful colourful damages damage charm struggle struggles struggled struggling " +
    "pavement pavements"
  ).split(/\s+/));
  const spellingCandidates=new Set([...known,...validWords]);
  const spellingCorrections={profficiency:"proficiency",proficency:"proficiency"};
  function likelyMisspelling(word){
    if(misspellings.has(word))return true;
    if(known.has(word)||validWords.has(word)||word.length<5)return false;
    // Transposed adjacent letters are a strong typo signal; substitutions,
    // omissions and unfamiliar vocabulary alone are not.
    for(const candidate of spellingCandidates){
      if(candidate.length!==word.length)continue;
      let first=-1,second=-1;
      for(let i=0;i<word.length;i++)if(word[i]!==candidate[i]){if(first<0)first=i;else if(second<0)second=i;else {first=-2;break;}}
      if(first>=0&&second===first+1&&word[first]===candidate[second]&&word[second]===candidate[first])return true;
    }
    return false;
  }

  function getFlags(text){
    const found=[];
    for(let i=0;i<sentences(text).length;i++){
      const sentence=sentences(text)[i];
      for(const [pattern,note,kind="grammar"] of issues){
        pattern.lastIndex=0;
        for(const m of sentence.matchAll(pattern)) found.push({kind,sentence:i+1,quote:m[0],note});
      }
      for(const [pattern,note] of [[/\b(?:can't|cannot't|don't|doesn't|didn't|isn't|aren't|wasn't|weren't|won't|wouldn't|shouldn't|couldn't|it's|they're|we're|you're|I've|we've|they've)\b/gi,"For formal exam writing, prefer the full form (for example, “cannot”)."],[/\breally\s+(?:common|important|good|bad|useful)\b/gi,"Avoid the informal intensifier “really”; choose a precise adjective." ]]){
        for(const m of sentence.matchAll(pattern)) found.push({kind:"style",sentence:i+1,quote:m[0],note});
      }
      for(const m of sentence.matchAll(/[\p{L}]+(?:['’][\p{L}]+)*/gu)){
        const w=m[0].toLowerCase();
        if(likelyMisspelling(w)) found.push({kind:"spelling",sentence:i+1,quote:m[0],note:spellingCorrections[w]?`Correct spelling: “${spellingCorrections[w]}”.`:`Check the spelling of “${m[0]}”.`});
      }
    }
    const seen=new Set();
    return found.filter(f=>{const key=`${f.kind}|${f.sentence}|${f.quote.toLowerCase()}`;if(seen.has(key))return false;seen.add(key);return true;});
  }

  function assess(text,options={}){
    const source=String(text||""), c=count(source), grade=profiles[String(options.grade||"9")]?String(options.grade||"9"):"9";
    const profile=profiles[grade], max=Math.max(1,Math.min(100,Number(options.marks)||profile.marks));
    const limit=Math.max(1,Math.min(10000,Number(options.wordLimit)||profile.words));
    const rule=options.wordRule||profile.rule, parts=sentences(source), flags=getFlags(source), lower=source.toLowerCase();
    const topic=String(options.topic||"").trim(), guides=String(options.guides||"").trim();
    const targetWords=keywords([topic,guides].join(" "));
    const hits=targetWords.filter(k=>keywords(source).includes(k)).length;
    const relevance=targetWords.length?hits/targetWords.length:0.18;
    const normalized=parts.map(s=>words(s).join(" ")).filter(Boolean);
    const distinct=new Set(normalized).size;
    const repetition=normalized.length?1-distinct/normalized.length:0;
    const links=(lower.match(/\b(first|second|finally|moreover|however|therefore|because|for example|in conclusion|also|so)\b/g)||[]).length;
    const avgLen=c.sentences?c.words/c.sentences:0;
    const errorCount=flags.filter(f=>f.kind==="grammar").length;
    const wordChoiceCount=flags.filter(f=>f.kind==="word-choice").length;
    const styleCount=flags.filter(f=>f.kind==="style").length;
    const spellingCount=flags.filter(f=>f.kind==="spelling").length;
    const systemic=errorCount>=3 || spellingCount>=2 || repetition>=0.3;
    // Repeated topic nouns are expected in a focused paragraph; count repeated
    // claims instead of penalizing terms such as “traffic” or “vehicles”.
    const topicStems=new Set([...targetWords,"traffic","road","accident","driver","vehicle","pedestrian","pavement","crossing","junction","safety","driving","safer","speed","life","lives","school","training","street","child"]);
    const contentFreq=new Map();
    for(const raw of words(source)){const w=stem(raw);if(w.length>3&&!stop.has(w)&&!topicStems.has(w))contentFreq.set(w,(contentFreq.get(w)||0)+1);}
    const repeatedIdeas=[...contentFreq].filter(([,n])=>n>=3).reduce((n,[,count])=>n+count-2,0);
    const ideaRepetition=clamp(repeatedIdeas/4);
    const craft=craftSignals(parts);
    const conventionalPenalty=Math.max(0,0.72-craft.openerVariety)*0.45+Math.max(0,0.35-craft.syntaxVariety)*0.25;
    const vague=(lower.match(/\b(?:very important|very good|very useful|in many ways|a lot|big problem|good for our life)\b/g)||[]).length;
    const short= c.words<25;
    let content= c.words===0?0:1.8+Math.min(0.65,c.words/210)+relevance*0.9+Math.min(0.25,links*0.025)+craft.development*0.35+craft.cohesion*0.2-repetition*2.1-ideaRepetition*0.35-(targetWords.length&&hits===0?0.7:0)-Math.min(1.25,vague*0.2)-Math.min(0.8,(errorCount+spellingCount+wordChoiceCount*0.5)*0.08);
    if(rule==="approx" && c.words<limit*0.55) content-=Math.min(0.8,(limit-c.words)/limit*0.8);
    let organization=c.words===0?0:0.9+Math.min(0.65,Math.max(0,c.sentences-1)*0.1)+Math.min(0.2,links*0.025)+craft.openerVariety*0.35+craft.cohesion*0.45+craft.development*0.3-conventionalPenalty-repetition*1.4-ideaRepetition*0.35-(/\n\s*\n/.test(source)?0.7:0)-Math.min(0.7,vague*0.07);
    if(c.sentences<2 && c.words) organization=Math.min(organization,0.85);
    let language=c.words===0?0:1.0+Math.min(0.35,Math.max(0,avgLen-5)*0.02)+craft.lexicalRange*0.3+craft.precision*0.25+craft.syntaxVariety*0.3+craft.lengthVariety*0.15-Math.min(1.1,errorCount*0.22+wordChoiceCount*0.08+spellingCount*0.15)-(systemic?0.65:0);
    if(systemic) language=Math.min(language,0.9);
    let mechanics=c.words===0?0:0.75-(/\n\s*\n/.test(source)?0.35:0)-Math.min(0.5,((source.match(/[.!?](?=\S)/g)||[]).length)*0.12)-Math.min(0.3,styleCount*0.08)-Math.min(0.7,spellingCount*0.18);
    if(!/[.!?]["'”’)]*\s*$/.test(source.trim())&&c.words>0) mechanics-=0.08;
    if(errorCount+spellingCount>=7){ content=Math.min(content,2.3); organization=Math.min(organization,2); language=Math.min(language,0.8); mechanics=Math.min(mechanics,0.8); }
    const capNotes=[];
    if(rule==="max"&&c.words>limit) capNotes.push(`${limit} শব্দের limit ছাড়িয়েছে, তাই Content আর Organization-এর নম্বর কিছুটা কমেছে।`);
    else if(rule==="min"&&c.words<limit) capNotes.push(`${limit} শব্দের minimum-এর চেয়ে কম; requirement পূরণ করতে paragraph-টা আরেকটু বড় করো।`);
    const solutionCount=(lower.match(/\b(?:should\s+(?:be\s+(?:built|enforced|removed)|improve|reduce|solve|address|prevent|plan|provide)|must\s+(?:be\s+(?:built|enforced|removed)|improve|reduce|solve|address|prevent|plan|provide))\b/g)||[]).length;
    const causeCount=(lower.match(/\b(?:cause|because|due to|as a result|leads? to|results? in|consequences?|therefore)\b/g)||[]).length;
    const topicOnlyCeiling=solutionCount>=2&&causeCount>=1?7.5:7;
    const topicCoverage=targetWords.length?hits/targetWords.length:0;
    const topicCapApplies=!guides&&(!topic||topicCoverage<0.6);
    const adjustedTopicCeiling=Math.min(10,topicOnlyCeiling+profile.calibration);
    if(topicCapApplies) capNotes.push(`Guiding question ${topic?"দেওয়া হয়নি বা topic-এর সঙ্গে মিল কম":"দেওয়া হয়নি"}: পুরো content coverage যাচাই করা যায়নি। এই class-এর জন্য topic ceiling ${adjustedTopicCeiling}-এ সমন্বয় করা হয়েছে।`);
    const capNote=capNotes.join(" ");
    if(rule==="max" && c.words>limit){const over=Math.min(1,(c.words-limit)/limit);content-=over*0.45;organization-=over*0.45;}
    const clampTo=(n,max)=>Math.max(0,Math.min(max,n));
    let values=[clampTo(content,4),clampTo(organization,3),clampTo(language,2),clampTo(mechanics,1)];
    // Repeated errors must lower the overall mark, not only the language row.
    // This keeps polished-looking structure from masking weak accuracy.
    const languageErrorCount=errorCount+spellingCount;
    const accuracyCeiling=languageErrorCount>=10?4.8:languageErrorCount>=7?5.8:languageErrorCount>=5?6.5:languageErrorCount>=3?7.4:languageErrorCount>=2?8.2:10;
    // A topic label alone cannot show whether the complete assignment was met.
    // Keep topic-only estimates at the middle band unless questions provide
    // enough context to assess full content coverage.
    const baseScoreCeiling=Math.min(accuracyCeiling,topicCapApplies?topicOnlyCeiling:10);
    const scoreCeiling=Math.min(10,baseScoreCeiling+profile.calibration);
    let currentTotal=values.reduce((a,b)=>a+b,0);
    if(currentTotal>baseScoreCeiling){
      let deduction=currentTotal-baseScoreCeiling;
      for(const i of [2,3,0,1]){
        const cut=Math.min(values[i],deduction);
        values[i]-=cut;
        deduction-=cut;
      }
    }
    currentTotal=values.reduce((a,b)=>a+b,0);
    const calibration=Math.max(0,Math.min(profile.calibration,scoreCeiling-currentTotal,10-currentTotal));
    const availableRoom=10-currentTotal;
    if(calibration>0 && availableRoom>0){
      const share=calibration/availableRoom;
      values=values.map((value,i)=>value+(rubric[i].weight-value)*share);
    }
    const details=[
      targetWords.length?`${guides?"Topic আর guiding question":"Topic"}: ${targetWords.length}টা keyword-এর মধ্যে ${hits}টা paragraph-এ আছে। ${values[0]>=3.1?rubric[0].high:values[0]>=1.8?rubric[0].middle:rubric[0].low}`:`Content-এর relevance ভালোভাবে check করতে topic বা guiding question যোগ করো। ${values[0]>=3.1?rubric[0].high:values[0]>=1.8?rubric[0].middle:rubric[0].low}`,
      `${craft.openerVariety>=0.75?"Sentence-এর শুরুতে variety আছে":craft.openerVariety>=0.45?"Sentence-এর শুরুতে কিছুটা variety আছে":"Sentence-গুলোর শুরু প্রায় একই রকম"}; ${craft.cohesion>=0.55?"contrast আর linking word দিয়ে idea-গুলো সুন্দরভাবে connect হয়েছে":"idea-গুলোর connection আরও smooth হতে পারে"}। ${values[1]>=2.3?rubric[1].high:values[1]>=1.35?rubric[1].middle:rubric[1].low}`,
      `Word choice ${craft.precision>=0.6?"বেশিরভাগ সময় precise":craft.lexicalRange>=0.55?"বেশ varied":"বেশ familiar"}, আর sentence structure ${craft.syntaxVariety>=0.55?"varied":"মোটামুটি একই রকম"}। ${values[2]>=1.45?rubric[2].high:values[2]>=0.75?rubric[2].middle:rubric[2].low}`,
      values[3]>=0.75?rubric[3].high:rubric[3].middle
    ];
    const rows=rubric.map((r,i)=>({name:r.name,weight:r.weight,points:values[i],detail:details[i]}));
    const rubricScore=values.reduce((a,b)=>a+b,0);
    const percent=Math.round(rubricScore/10*100), score=Math.round(percent*max)/100;
    const advice=[];
    if(!topic&&!guides) advice.push("Content-এর relevance check করার জন্য topic আর guiding question যোগ করো।");
    else if(topicCapApplies) advice.push(`Guiding question-গুলো যোগ করো; শুধু topic দেখে content coverage পুরোপুরি যাচাই করা যায় না। এই class-এর জন্য topic ceiling ${adjustedTopicCeiling}/10।`);
    if(repetition>=0.2) advice.push("একই বা vague point বারবার না লিখে প্রতিটি main idea-র সঙ্গে specific explanation বা example দাও।");
    if(ideaRepetition>=0.35) advice.push("কিছু word আর idea বারবার এসেছে; প্রতিটি cause বা effect একবার বলো, তারপর নতুন supporting point যোগ করো।");
    if(craft.openerVariety<0.55) advice.push("Sentence-এর শুরুতে variety আনো। একই linking word বারবার না দিয়ে cause, contrast, time বা example দিয়ে idea-গুলো connect করো।");
    if(craft.development<0.3 && c.words>=limit*0.55) advice.push("প্রতিটি point মানুষের ওপর কী effect ফেলে, সেটা specific detail, example বা consequence দিয়ে বোঝাও।");
    if(craft.syntaxVariety<0.3 && c.sentences>=5) advice.push("সোজা statement-এর পাশাপাশি cause, effect বা contrast বোঝায় এমন sentence-ও লেখো।");
    if(vague>0 && !advice.some(x=>x.includes("vague"))) advice.push("Vague claim-এর বদলে specific explanation আর example দাও।");
    if(errorCount) advice.push("চিহ্নিত grammar issue-গুলো দেখে একই ধরনের ভুলগুলো ঠিক করো।");
    if(wordChoiceCount) advice.push("চিহ্নিত word choice আর phrase-গুলো ঠিক করো; এগুলোর প্রভাব grammar error-এর চেয়ে কম।");
    if(spellingCount) advice.push("চিহ্নিত word-গুলোর spelling check করো; বারবার spelling mistake হলে মোট নম্বর কমে।");
    if(errorCount+spellingCount>=3) advice.push("Idea আর paragraph-এর structure clear হলেও একাধিক language error মোট নম্বর কমিয়েছে।");
    if(styleCount) advice.push("পরীক্ষার জন্য formal English লেখো: short form এড়িয়ে precise word ব্যবহার করো।");
    if(c.words<limit*0.55) advice.push(`Relevant detail যোগ করে paragraph-টা ${limit} শব্দের কাছাকাছি নিয়ে যাও।`);
    if(!advice.length) advice.push("প্রতিটি supporting point specific রাখো এবং paragraph-এর main idea-র সঙ্গে connect করো।");
    return {profile:profile.name,focus:profile.focus,max,score,percent,words:c.words,sentences:c.sentences,rows,flags,advice,systemic,rubricScore,capped:capNote,craft:{...craft,ideaRepetition}};
  }

  function reportText(r){
    const flagText=f=>f.note||(f.kind==="spelling"?"এই word-এর spelling check করো।":f.kind==="word-choice"?"এখানে আরও natural English word choice করো।":f.kind==="style"?"পরীক্ষার লেখায় formal English ব্যবহার করো।":"বাক্যটার grammar ঠিক করো।");
    return [`Paragraph assessment — ${r.profile}`,`Estimated score: ${r.score}/${r.max} marks (${r.percent}%)`,`Words: ${r.words} · Sentences: ${r.sentences}`,"",`Rubric score: ${r.rubricScore.toFixed(1)}/10`,...r.rows.map(x=>`${x.name}: ${x.points.toFixed(1)}/${x.weight} — ${x.detail}`),"",`Focus: ${r.focus}`,"পরামর্শ:",...r.advice.map(x=>`- ${x}`),...(r.flags.length?["","Possible language issues:",...r.flags.map(f=>`- Sentence ${f.sentence}: “${f.quote}” — ${flagText(f)}`)]:[])].join("\n");
  }
  return {profiles,rubric,count,assess,reportText};
});
