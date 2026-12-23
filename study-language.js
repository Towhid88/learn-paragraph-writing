/* Contextual phrase notes and conservative, grammar-preserving substitutions. */
(() => {
  const phrases=`
claim lives|kill people|claim lives|প্রাণ কেড়ে নেওয়া|cause deaths
disrupt livelihoods|harm people's work|disrupt livelihoods|জীবিকা ব্যাহত করা|damage livelihoods
prolonged recovery|long recovery|prolonged recovery|দীর্ঘদিন ধরে সুস্থ হয়ে ওঠা|lengthy recovery
reckless driving|dangerous driving|reckless driving|বেপরোয়া গাড়ি চালানো|careless driving
excessive speed|very high speed|excessive speed|অতিরিক্ত গতি|dangerous speed
risky overtaking|passing cars dangerously|risky overtaking|ঝুঁকিপূর্ণ ওভারটেক|dangerous passing
street design|road layout|street design|সড়কের পরিকল্পনা|road layout
pedestrian infrastructure|paths for people to walk on|pedestrian infrastructure|পথচারীদের চলাচলের অবকাঠামো|walking infrastructure
marked crossings|marked places to cross|marked crossings|চিহ্নিত পারাপারের স্থান|designated crossings
driver training|teaching drivers|driver training|চালক প্রশিক্ষণ|training for drivers
sound judgement|good judgement|sound judgement|বিচক্ষণ সিদ্ধান্ত নেওয়ার ক্ষমতা|wise judgement
regular enforcement|regular checks on rules|regular enforcement|নিয়মিত আইন প্রয়োগ|consistent enforcement
food adulteration|mixing inferior material into food|food adulteration|খাদ্যে ভেজাল|adulteration of food
consumer trust|buyers' trust|consumer trust|ভোক্তার আস্থা|consumer confidence
higher profits|more money|higher profits|বেশি মুনাফা|greater profits
cheaper substitute|cheaper replacement|cheaper substitute|কম দামের বিকল্প উপাদান|low-cost replacement
seller's margin|seller's profit|seller's margin|বিক্রেতার লাভের পরিমাণ|profit margin
regular inspections|regular checks|regular inspections|নিয়মিত পরিদর্শন|routine inspections
verified findings|checked results|verified findings|যাচাই করা ফলাফল|confirmed results
safe storage|keeping food safely|safe storage|নিরাপদ সংরক্ষণ|proper storage
product quality|how good the product is|product quality|পণ্যের মান|quality of goods
power outages|power cuts|power outages|বিদ্যুৎ বিভ্রাট|electricity cuts
study schedules|study times|study schedules|পড়াশোনার সময়সূচি|study timetables
commercial activity|business activity|commercial activity|বাণিজ্যিক কার্যক্রম|business operations
to a standstill|until it stops|to a standstill|সম্পূর্ণ থেমে যাওয়ার অবস্থায়|to a halt
sweltering evenings|very hot evenings|sweltering evenings|প্রচণ্ড গরমের সন্ধ্যা|scorching evenings
available generation|power that can be produced|available generation|বিদ্যমান বিদ্যুৎ উৎপাদনক্ষমতা|available power generation
cooling appliances|devices for cooling|cooling appliances|শীতল রাখার যন্ত্র|cooling devices
local distribution network|local power delivery system|local distribution network|স্থানীয় বিদ্যুৎ বিতরণব্যবস্থা|local power network
overloaded equipment|equipment carrying too much power|overloaded equipment|অতিরিক্ত চাপে থাকা যন্ত্রপাতি|overburdened equipment
avoidable interruptions|cuts that can be prevented|avoidable interruptions|এড়ানো সম্ভব এমন বিঘ্ন|preventable disruptions
preventive maintenance|upkeep to prevent faults|preventive maintenance|ত্রুটি এড়াতে আগাম রক্ষণাবেক্ষণ|planned upkeep
reliable supply|power you can count on|reliable supply|নির্ভরযোগ্য সরবরাহ|dependable supply
traffic congestion|traffic jams|traffic congestion|যানজট|traffic buildup
peak hours|busiest times|peak hours|সবচেয়ে ব্যস্ত সময়|rush hours
public transport|buses and trains|public transport|গণপরিবহন|public transit
road capacity|how much traffic a road holds|road capacity|সড়কের ধারণক্ষমতা|capacity of roads
designated bus stops|marked bus stops|designated bus stops|নির্ধারিত বাসস্টপ|official bus stops
intersecting routes|roads that cross|intersecting routes|পরস্পর সংযুক্ত সড়কপথ|crossing routes
public health concern|health problem for the public|public health concern|জনস্বাস্থ্য নিয়ে উদ্বেগ|public health issue
standing water|water that does not move|standing water|জমে থাকা পানি|stagnant water
breeding sites|places where mosquitoes breed|breeding sites|বংশবৃদ্ধির স্থান|breeding grounds
daytime biting|bites during the day|daytime biting|দিনের বেলায় কামড়ানো|daytime mosquito bites
timely medical advice|medical advice at the right time|timely medical advice|সময়মতো চিকিৎসকের পরামর্শ|prompt medical advice
water pollution|dirty water|water pollution|পানি দূষণ|contamination of water
aquatic life|living things in water|aquatic life|জলজ প্রাণ ও উদ্ভিদ|life in water
industrial discharge|waste from factories|industrial discharge|শিল্পকারখানা থেকে নির্গত বর্জ্য|industrial effluent
wastewater treatment|cleaning dirty water|wastewater treatment|বর্জ্যপানি শোধন|treatment of wastewater
monsoon rain|heavy seasonal rain|monsoon rain|বর্ষার বৃষ্টি|seasonal rain
environmental pollution|harm to the environment|environmental pollution|পরিবেশদূষণ|pollution of the environment
exhaust emissions|gases from vehicles|exhaust emissions|যানবাহনের নির্গত ধোঁয়া ও গ্যাস|vehicle emissions
waste collection|collecting rubbish|waste collection|বর্জ্য সংগ্রহ|rubbish collection
disposal points|places to leave rubbish|disposal points|বর্জ্য ফেলার নির্ধারিত স্থান|collection points
global warming|Earth getting warmer|global warming|বৈশ্বিক উষ্ণায়ন|planetary warming
fossil fuels|coal, oil and gas|fossil fuels|জীবাশ্ম জ্বালানি|carbon-based fuels
greenhouse gases|gases that trap heat|greenhouse gases|তাপ আটকে রাখা গ্যাস|heat-trapping gases
carbon dioxide|carbon dioxide|carbon dioxide|কার্বন ডাই-অক্সাইড|CO₂
stored carbon|carbon held in plants|stored carbon|সঞ্চিত কার্বন|carbon reserves
sea levels|height of the sea|sea levels|সমুদ্রপৃষ্ঠের উচ্চতা|ocean levels
noise pollution|too much noise|noise pollution|শব্দদূষণ|excessive noise
stationary traffic|traffic that is not moving|stationary traffic|স্থির যানবাহনের সারি|stopped traffic
quiet zones|places where noise is limited|quiet zones|নীরব এলাকা|silence zones
working hours|time spent working|working hours|কাজের সময়সীমা|hours of work
public trust|people's trust|public trust|জনআস্থা|public confidence
private gain|personal profit|private gain|ব্যক্তিগত লাভ|personal benefit
unofficial payments|payments outside the rules|unofficial payments|অননুমোদিত অর্থ প্রদান|unofficial fees
public funds|government money|public funds|সরকারি অর্থ|public money
independent review|a separate check|independent review|স্বাধীন পর্যালোচনা|independent assessment
public institutions|government organisations|public institutions|সরকারি প্রতিষ্ঠান|public bodies
political accountability|answering for political actions|political accountability|রাজনৈতিক জবাবদিহি|public accountability
public employment|government jobs|public employment|সরকারি চাকরি|government employment
coastal salinity|salt in coastal water and soil|coastal salinity|উপকূলীয় লবণাক্ততা|salinity in coastal areas
saltwater intrusion|salt water moving inland|saltwater intrusion|লবণাক্ত পানি প্রবেশ|saline intrusion
extreme heat|very hot weather|extreme heat|চরম তাপ|intense heat
greenhouse gas emissions|release of heat-trapping gases|greenhouse gas emissions|গ্রিনহাউস গ্যাস নির্গমন|emissions of greenhouse gases
locally appropriate adaptation|changes suited to local needs|locally appropriate adaptation|স্থানীয় চাহিদা অনুযায়ী অভিযোজন|locally tailored adaptation
peak demand|greatest demand|peak demand|সর্বোচ্চ চাহিদা|maximum demand
public transport services|bus and rail services|public transport services|গণপরিবহন সেবা|transit services
structural failure|a building breaking down|structural failure|কাঠামোগত ধস|structural collapse
seismic exposure|exposure to earthquakes|seismic exposure|ভূমিকম্পের ঝুঁকির সংস্পর্শ|earthquake exposure
building standards|rules for building construction|building standards|ভবন নির্মাণের মানদণ্ড|construction standards
structural weaknesses|weak parts of a structure|structural weaknesses|কাঠামোগত দুর্বলতা|structural defects
preparedness exercises|practice for emergencies|preparedness exercises|দুর্যোগ প্রস্তুতির মহড়া|emergency drills
wildlife habitats|places where wild animals live|wildlife habitats|বন্যপ্রাণীর আবাসস্থল|animal habitats
natural regeneration|natural regrowth|natural regeneration|প্রাকৃতিক পুনর্জন্ম|natural regrowth
land use planning|planning how land is used|land use planning|ভূমি ব্যবহারের পরিকল্পনা|land-use planning
forest management|looking after forests|forest management|বন ব্যবস্থাপনা|woodland management
practical competence|ability to do the work|practical competence|ব্যবহারিক দক্ষতা|practical ability
workplace needs|what employers need|workplace needs|কর্মক্ষেত্রের চাহিদা|employer requirements
regional enterprises|businesses in the regions|regional enterprises|আঞ্চলিক উদ্যোগ|local businesses
access to finance|ability to get funding|access to finance|অর্থায়নে প্রবেশাধিকার|access to funding
public services|services for everyone|public services|জনসেবা|public provision
digital innovation|new uses of digital tools|digital innovation|ডিজিটাল উদ্ভাবন|technological innovation
reliable connectivity|a dependable internet connection|reliable connectivity|নির্ভরযোগ্য সংযোগ|stable connectivity
public confidence|people's trust|public confidence|জনসাধারণের আস্থা|public trust
independent study|studying on your own|independent study|স্বতন্ত্র পড়াশোনা|self-directed study
face-to-face discussion|talking together in person|face-to-face discussion|মুখোমুখি আলোচনা|in-person discussion
specialist services|services from experts|specialist services|বিশেষায়িত সেবা|expert services
daily routines|everyday habits|daily routines|দৈনন্দিন অভ্যাস|everyday routines
human judgement|a person's careful decision|human judgement|মানুষের বিচারবোধ|human decision-making
factual errors|wrong facts|factual errors|তথ্যগত ভুল|inaccuracies
training data|examples used to train a system|training data|প্রশিক্ষণের তথ্য|training examples
independent verification|checking separately|independent verification|স্বাধীনভাবে যাচাই|separate verification
sensitive material|private information|sensitive material|সংবেদনশীল তথ্য|confidential material
moral values|ideas of right and wrong|moral values|নৈতিক মূল্যবোধ|ethical principles
shared obligation|a duty to others|shared obligation|যৌথ দায়িত্ব|collective duty
public institutions|public organisations|public institutions|জনপ্রতিষ্ঠান|public bodies
constructive feedback|helpful comments|constructive feedback|গঠনমূলক প্রতিক্রিয়া|helpful feedback
educational opportunity|chance to learn|educational opportunity|শিক্ষার সুযোগ|learning opportunity
informed participation|taking part with knowledge|informed participation|সচেতন অংশগ্রহণ|knowledgeable participation
reasoned criticism|criticism with reasons|reasoned criticism|যুক্তিসংগত সমালোচনা|reasoned scrutiny
academic and professional material|study and work material|academic and professional material|একাডেমিক ও পেশাগত উপকরণ|scholarly and professional material
effective communication|clear communication|effective communication|কার্যকর যোগাযোগ|successful communication
technical terms|special words for a subject|technical terms|পারিভাষিক শব্দ|specialist terminology
first languages|native languages|first languages|প্রথম ভাষা বা মাতৃভাষা|native languages
natural beauty|beauty of nature|natural beauty|প্রাকৃতিক সৌন্দর্য|beauty of nature
school library|library at school|school library|বিদ্যালয়ের গ্রন্থাগার|library in the school
spacious playground|big play area|spacious playground|প্রশস্ত খেলার মাঠ|large playground
dedicated teachers|hardworking teachers|dedicated teachers|নিবেদিতপ্রাণ শিক্ষক|committed teachers
good manners|polite behaviour|good manners|ভদ্র আচরণ|courteous behaviour
good health|being healthy|good health|সুস্বাস্থ্য|sound health
healthy habits|habits that keep us well|healthy habits|স্বাস্থ্যকর অভ্যাস|healthful habits
national flag|country's flag|national flag|জাতীয় পতাকা|flag of the nation
freedom fight|fight for freedom|freedom fight|স্বাধীনতার সংগ্রাম|struggle for freedom
ripe rice|rice ready to harvest|ripe rice|পাকা ধান|mature rice
paddy fields|rice fields|paddy fields|ধানক্ষেত|rice paddies
heavy rain|a lot of rain|heavy rain|ভারী বৃষ্টি|torrential rain
rainy season|time of year with much rain|rainy season|বর্ষাকাল|wet season
moonlit night|night with moonlight|moonlit night|জ্যোৎস্নার রাত|moonlit evening
colourful flowers|flowers of many colours|colourful flowers|রঙিন ফুল|vivid blossoms
natural habitat|place where an animal lives|natural habitat|প্রাকৃতিক আবাসস্থল|native habitat
reading room|room for reading|reading room|পড়ার ঘর|study room
study table|table for studying|study table|পড়ার টেবিল|desk for study
bus stand|place where buses stop|bus stand|বাসস্ট্যান্ড|bus station
ticket counter|place to buy tickets|ticket counter|টিকিট কাউন্টার|ticket desk
daily routine|things done every day|daily routine|দৈনন্দিন রুটিন|everyday routine
hardworking person|someone who works hard|hardworking person|পরিশ্রমী মানুষ|diligent person
honest behaviour|acting truthfully|honest behaviour|সৎ আচরণ|honest conduct
study skills|ways of studying|study skills|পড়াশোনার কৌশল|learning skills
modern technology|new technology|modern technology|আধুনিক প্রযুক্তি|current technology
internet access|ability to go online|internet access|ইন্টারনেট ব্যবহারের সুযোগ|online access
online classes|lessons on the internet|online classes|অনলাইন ক্লাস|virtual classes
recorded lessons|saved lessons|recorded lessons|রেকর্ড করা পাঠ|lesson recordings
learning resources|things used for learning|learning resources|শেখার উপকরণ|educational materials
school magazine|magazine made at school|school magazine|বিদ্যালয়ের সাময়িকী|school publication
creative writing|writing stories and poems|creative writing|সৃজনশীল লেখা|imaginative writing
local guides|people who show visitors around|local guides|স্থানীয় পথপ্রদর্শক|community guides
natural beauty|beauty of nature|natural beauty|প্রাকৃতিক সৌন্দর্য|beauty of nature
local livelihoods|local people's work and income|local livelihoods|স্থানীয় মানুষের জীবিকা|community livelihoods
regular practice|practising often|regular practice|নিয়মিত অনুশীলন|consistent practice
practical guidance|useful advice|practical guidance|ব্যবহারিক নির্দেশনা|practical advice
well-maintained|kept in good condition|well-maintained|ভালোভাবে রক্ষণাবেক্ষণ করা|well cared for
at first light|early in the morning|at first light|ভোরের প্রথম আলোয়|at dawn
stand out|be easy to see|stand out|বিশেষভাবে চোখে পড়া|be conspicuous
in charge of|responsible for|in charge of|দায়িত্বে থাকা|responsible for
in the long run|after a long time|in the long run|দীর্ঘমেয়াদে|over time
as a result of|because of|as a result of|এর ফলে|owing to
for example|for example|for instance|উদাহরণস্বরূপ|for instance
for instance|for example|for instance|যেমন|for example
in addition to|as well as|in addition to|এর পাশাপাশি|alongside
in order to|to|in order to|করার জন্য|so as to
because of|because of|as a result of|কারণে|owing to
due to|because of|due to|কারণে|owing to
take care of|look after|take care of|যত্ন নেওয়া|look after
look forward to|be excited about|look forward to|আগ্রহ নিয়ে অপেক্ষা করা|anticipate
make use of|use|make use of|কাজে লাগানো|utilise
many people|lots of people|many people|অনেক মানুষ|numerous people
very important|very important|crucial|অত্যন্ত গুরুত্বপূর্ণ|essential
important role|big part|important role|গুরুত্বপূর্ণ ভূমিকা|significant role
play a role|help|play a role|ভূমিকা রাখা|contribute
make a decision|decide|make a decision|সিদ্ধান্ত নেওয়া|reach a decision
draw attention|make people notice|draw attention|মনোযোগ আকর্ষণ করা|attract attention
pay attention to|notice|pay attention to|মনোযোগ দেওয়া|focus on
take part in|join|take part in|অংশ নেওয়া|participate in
in front of|before|in front of|সামনে|before
as well as|and also|as well as|পাশাপাশি|alongside
with the help of|using help from|with the assistance of|সহায়তায়|with assistance from
many ways|lots of ways|many ways|বিভিন্ন উপায়ে|numerous ways
`.trim().split("\n").map(x=>x.split("|"));
  const extra=globalThis.STUDY_LEXICON||[];
  phrases.push(...extra);
  // Longer expressions take precedence over their component words.
  const escapeRE=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const pattern=s=>new RegExp("(^|[^A-Za-z])("+escapeRE(s)+")(?=$|[^A-Za-z])","gi");
  const cap=(replacement,matched)=>/^[A-Z]/.test(matched)?replacement.charAt(0).toUpperCase()+replacement.slice(1):replacement;
  const sscContext=globalThis.STUDY_SSC_CONTEXT||[];
  function matches(text,entries=phrases) {
    const found=[];
    for(const entry of entries) {
      const re=pattern(entry[0]); let m;
      while((m=re.exec(text))) {
        const start=m.index+m[1].length;
        found.push({entry,start,end:start+m[2].length,word:m[2]});
      }
    }
    const chosen=[];
    for(const item of found.sort((a,b)=>(b.end-b.start)-(a.end-a.start)||a.start-b.start)) {
      if(!chosen.some(x=>item.start<x.end && item.end>x.start)) chosen.push(item);
    }
    return chosen.sort((a,b)=>a.start-b.start);
  }
  function opening(text,pairs) {
    for(const [a,b] of pairs) if(text.toLowerCase().startsWith(a.toLowerCase()))
      return b+text.slice(a.length);
    return null;
  }
  const paraphrases=globalThis.STUDY_PARAPHRASES||[];
  const contextual=globalThis.STUDY_CONTEXTUAL||[];
  const wordGlosses=new Map((globalThis.STUDY_WORD_GLOSSES||[]).map(([word,english,bangla])=>[word,[english,bangla]]));
  const plainWords=new Map(globalThis.STUDY_PLAIN_WORDS||[]);
  function plainAlternative(text) {
    const candidates=[];
    for(const m of text.matchAll(/\b[a-z]+\b/gi)) {
      const word=m[0].toLowerCase(), value=plainWords.get(word);
      if(!value || /^(excessive|efficient|facilities|exposure|similar|responsible|generation|authority|capacity|construct|implement|highlight|ensure|financial|reliable|approach|approaches|concern|concentration|commitment|resources|productive|transparent|underlying|decline|declined|substantial|communities)$/i.test(word)) continue;
      if(/^(provide|provides|provided)$/i.test(word) && /^\s+(?:\w+\s+){0,4}with\b/i.test(text.slice(m.index+word.length))) continue;
      if(/^(a great deal|as a result|draw attention to|draws attention to|make sure|makes sure|take part|taking part|put into action|put into action|very important|a lot|main concern|main concerns|not enough|not effective)$/i.test(value)) continue;
      candidates.push({word,value,start:m.index});
    }
    candidates.sort((a,b)=>b.word.length-a.word.length);
    const selected=candidates.slice(0,3).sort((a,b)=>b.start-a.start);
    if(!selected.length) return null;
    let result=text;
    for(const h of selected) {
      let before=result.slice(0,h.start), replacement=cap(h.value,text.slice(h.start,h.start+1));
      const article=before.match(/\b(a|an)\s+$/i);
      if(article) before=before.slice(0,article.index)+cap(/^[aeiou]/i.test(replacement)?"an":"a",article[1])+" ";
      result=before+replacement+result.slice(h.start+h.word.length);
    }
    return result;
  }
  function keyWords(text,hits) {
    const valid=s=>typeof s==="string" && /[a-z]{3}/i.test(s) && !/[|{}]/.test(s);
    const result=hits.filter(h=>! /^(because of|due to|in spite of|in this way|for example|in addition|as a result|in order to|at the same time|on the other hand|every day|every year)$/i.test(h.entry[0]))
      .sort((a,b)=>(b.end-b.start)-(a.end-a.start))
      .map(h=>[h.word,valid(h.entry[4])?h.entry[4]:h.entry[1],h.entry[3]])
      .filter(x=>valid(x[1]) && x[1].toLowerCase()!==x[0].toLowerCase()).slice(0,3);
    const seen=new Set(result.map(x=>x[0].toLowerCase()));
    for(const m of text.matchAll(/\b[a-z]+\b/gi)) {
      if(result.length>=3) break;
      const word=m[0].toLowerCase(), gloss=wordGlosses.get(word);
      if(!gloss || !valid(gloss[0]) || !gloss[1] || gloss[0].toLowerCase()===word || seen.has(word) || hits.some(h=>m.index>=h.start && m.index<h.end)) continue;
      if((word==="bank"&&!/\b(river|water|riverbank)\b/i.test(text)) ||
         (word==="patient"&&!/\b(doctor|hospital|medical|treatment|ill)\b/i.test(text))) continue;
      result.push([m[0],gloss[0],gloss[1]]);
      seen.add(word);
      if(result.length===3) break;
    }
    return result;
  }
  function paraphrase(text,column) {
    const candidates=[];
    for(const entry of [...contextual,...paraphrases]) {
      if(!entry[column] || entry[column].toLowerCase()===entry[0].toLowerCase()) continue;
      if(!contextual.includes(entry) && !SAFE_PARAPHRASES.has(entry[0])) continue;
      if(!entry[0].includes(" ") && !/^(often|usually|sometimes|quickly|important|because)$/i.test(entry[0])) continue;
      if(/\bsee\b/i.test(entry[column]) && /\bunderstand\b/i.test(entry[0])) continue;
      const re=pattern(entry[0]); re.lastIndex=0;
      const m=re.exec(text);
      if(m) {
        const start=m.index+m[1].length, tail=text.slice(start+m[2].length);
        const replacement=entry[column];
        if(/^\s+(?:is|was|has|does)\b/i.test(tail) && /(?:\b(?:and|trains|jams|roads|people|students|pupils)|[^s]s)$/i.test(replacement)) continue;
        if(/^\s+(?:are|were|have|do)\b/i.test(tail) && /\b(?:traffic|transport|education|system|problem)$/i.test(replacement)) continue;
        if(entry[0]==="many" && /^\s+of\b/i.test(tail)) continue;
        if(entry[0]==="because" && /^\s+of\b/i.test(tail)) continue;
        if(entry[0]==="important" && /^\s+(?:to|for)\b/i.test(tail) && column===2) continue;
        if(/^(helps students|help students|helps people|helps us|can help students)$/i.test(entry[0]) &&
           /^\s+(?!(?:with|in|by|who|that|at|on|during|when|because|and|or)\b)[a-z]/i.test(tail)) continue;
        if(/^(people living in|people who live in)$/i.test(entry[0]) &&
           /^\s+(?:poverty|fear|danger|isolation)\b/i.test(tail)) continue;
        if(entry[0]==="is one of the" && !/^\s+most\b/i.test(tail)) continue;
        if(/^(do not have|does not have|did not have)$/i.test(entry[0]) && /^\s+any\b/i.test(tail) && column===1) continue;
        if(/^(have to|has to)$/i.test(entry[0]) && column===2) continue;
        if(entry[0]==="want to learn" && column===2) continue;
        if(/^(has a lot of|have a lot of)$/i.test(entry[0]) && column===2) continue;
        candidates.push({entry,start,word:m[2]});
      }
    }
    candidates.sort((a,b)=>b.word.length-a.word.length);
    const selected=[];
    for(const h of candidates) {
      if(selected.some(x=>h.start<x.start+x.word.length && h.start+h.word.length>x.start)) continue;
      selected.push(h);
      if(selected.length===3) break;
    }
    if(!selected.length) return null;
    let result=text;
    for(const h of selected.sort((a,b)=>b.start-a.start))
      result=result.slice(0,h.start)+cap(h.entry[column],h.word)+result.slice(h.start+h.word.length);
    return result;
  }
  const SAFE_PARAPHRASES=new Set([
    "claim lives","disrupt livelihoods","power outages","disrupt students' study schedules",
    "bring commercial activity to a standstill","force families to endure sweltering evenings",
    "available electricity supply","meet demand","local distribution network","power stations",
    "power plants","power cuts","study schedules","commercial activity","heavy rain","heavy rainfall",
    "road accidents","reckless driving","traffic congestion","road capacity","public trust","public funds",
    "private gain","food adulteration","consumer trust","higher profits","regular inspections",
    "water pollution","environmental pollution","noise pollution","job opportunities","economic growth",
    "quality of life","financial support","critical thinking","independent study","online classes",
    "recorded lessons","internet connection","learning resources","school library","school magazine",
    "creative writing","good manners","healthy habits","balanced diet","soft drinks","heart disease",
    "mother tongue","hard work","peace of mind","higher studies","public speaking","staple food",
    "paddy fields","rainy season","moonlit night","colourful flowers","natural habitat","daily routine",
    "fixed routine","best friend","true friend","good marks","good teacher","good character",
    "hardworking person","work very hard","work hard","worked hard","working hard","fall ill","fell ill",
    "helps me","helps us","helped me","take care of","looks after","make a decision","made a decision",
    "draw attention to","pay attention to","plays a role in","play a role in","leads to","lead to",
    "is caused by","are caused by","is known as","are known as","is able to","are able to",
    "because of","as a result of","for example","in spite of","due to","for this reason",
    "in addition","on the other hand","shows that","showed that","very important","very difficult",
    "very quickly","every year","all over the world","around the world","in many ways",
    "often","usually","sometimes","quickly","important","because"
  ]);
  function changeClause(text) {
    let m=text.match(/^(When|While|If|Because|Although|Before|After)\s+([^,;.!?]+),\s+(.+?)([.!?])$/);
    const lower=s=>s.replace(/^(The|A|An|It|They|We|He|She|Students|People|Their|Our|This|These|His|Her)\b/,x=>x.toLowerCase());
    if(m) return m[3].charAt(0).toUpperCase()+m[3].slice(1)+" "+m[1].toLowerCase()+" "+m[2]+m[4];
    m=text.match(/^(.+?)\s+(because)\s+([^,;.!?]+)([.!?])$/i);
    if(m && !/^of\b/i.test(m[3])) return "Because "+m[3]+", "+lower(m[1])+m[4];
    return null;
  }
  function sentencePattern(text,column) {
    let m=text.match(/^(.+?\b(?:is|are|was|were)) very (\w+)(.*)$/i);
    if(m) return m[1]+(column===1?" really ":" particularly ")+m[2]+m[3];
    m=text.match(/^(.+?)\s+(is|are|was|were) (a serious problem|a major problem|a serious threat)(.*)$/i);
    if(m) {
      const singular=/^(is|was)$/i.test(m[2]), past=/^(was|were)$/i.test(m[2]);
      if(column===2) return m[1]+" "+(past?(singular?"posed":"posed"):(singular?"poses":"pose"))+" "+m[3]+m[4];
      return null;
    }
    m=text.match(/^(.+?) is one of the (most \w+ .+)$/i);
    if(m && column===2) return m[1]+" ranks among the "+m[2];
    m=text.match(/^(.+?) are one of the (most \w+ .+)$/i);
    if(m && column===2) return null;
    if(column===1) {
      m=text.match(/^Because ([^,;.!?]+),\s+(.+?)([.!?])$/);
      if(m) return m[1].charAt(0).toUpperCase()+m[1].slice(1)+". So, "+m[2].charAt(0).toUpperCase()+m[2].slice(1)+m[3];
    }
    return null;
  }
  function contraction(text) {
    const pairs=[["do not","don't"],["does not","doesn't"],["did not","didn't"],["cannot","can't"],
      ["is not","isn't"],["are not","aren't"],["was not","wasn't"],["were not","weren't"],
      ["will not","won't"],["I am","I'm"]];
    return oneChange(text,pairs);
  }
  function oneChange(text, pairs) {
    for(const [a,b] of pairs) {
      const re=pattern(a); re.lastIndex=0;
      const m=re.exec(text);
      if(m) return text.slice(0,m.index+m[1].length)+cap(b,m[2])+text.slice(m.index+m[1].length+m[2].length);
    }
    return null;
  }
  function distinctWording(a,b) {
    if(!a || !b) return false;
    const words=s=>s.toLowerCase().match(/[a-z]+(?:['’][a-z]+)?/g)||[];
    const x=words(a), y=words(b);
    if(!x.length || !y.length) return false;
    const row=Array(y.length+1).fill(0);
    for(const word of x) {
      let diagonal=0;
      for(let j=1;j<=y.length;j++) {
        const previous=row[j];
        row[j]=word===y[j-1]?diagonal+1:Math.max(row[j],row[j-1]);
        diagonal=previous;
      }
    }
    const length=Math.max(x.length,y.length), changed=length-row[y.length];
    return changed >= (length<=5?1:Math.max(2,Math.ceil(length*.15)));
  }
  function splitSimple(text) {
    const m=text.match(/^(Because|Although)\s+([^,;.!?]+),\s+(.+?)([.!?])$/i);
    if(!m) return null;
    const upper=s=>s.charAt(0).toUpperCase()+s.slice(1);
    const next=m[3].replace(/^(The|A|An|It|They|We|He|She|Students|People|Their|Our|This|These|His|Her)\b/,s=>s.toLowerCase());
    return upper(m[2])+". "+(/^because$/i.test(m[1])?"As a result, ":"However, ")+next+m[4];
  }
  function problemSimple(text) {
    const m=text.match(/^(.+?) is (?:a serious|a major|a significant) problem in ([A-Z][\w -]*)([.!?])$/);
    if(!m) return null;
    const subject=m[1].replace(/^(Traffic|Water|Air|Noise|Food|Environmental|Housing|Unemployment|Poverty|Pollution|Education)\b/,s=>s.toLowerCase());
    if(/^[A-Z]/.test(subject)) return null;
    return m[2]+" has a serious problem with "+subject+m[3];
  }
  function notes(grade,title,index,text) {
    const hits=matches(text);
    const synonyms=String(grade)==="9" && title
      ? matches(text,sscContext).sort((a,b)=>(b.end-b.start)-(a.end-a.start)||a.start-b.start)
          .slice(0,3).map(h=>[h.word,h.entry[1],h.entry[2]])
      : keyWords(text,hits);
    const raw=(globalThis.PARAGRAPH_TRANSLATIONS?.[grade+"|"+title]||"").trim();
    const translation=raw.split(raw.includes("|")?"|":"\n")[index];
    const example=globalThis.STUDY_EXAMPLES?.[grade+"|"+title]?.[index];
    const reviewed=globalThis.STUDY_REVIEWED_VARIANTS?.[text];
    const split=splitSimple(text);
    const simple=reviewed?.[0]||example?.[0]||split||[problemSimple(text),paraphrase(text,1),plainAlternative(text),contraction(text),sentencePattern(text,1),
      opening(text,[["However, ","But "],["Therefore, ","So "],["Moreover, ","Also "]])]
      .find(candidate=>distinctWording(candidate,text))||null;
    const advancedOptions=[
      [reviewed?.[1]||example?.[1],"advanced"],[paraphrase(text,2),"advanced"],[sentencePattern(text,2),"advanced"],
      [changeClause(text),"structure"],
      [opening(text,[["So, ","Consequently, "],["But ","However, "],["Also, ","Furthermore, "]]),"advanced"]
    ];
    const advanced=advancedOptions.find(([candidate],i)=>i===0 && (reviewed||example)
      ? candidate && candidate!==text && candidate!==simple
      : distinctWording(candidate,text) && (!simple || distinctWording(candidate,simple)));
    return {
      meaning:translation||null,
      synonyms,
      simple,
      advanced:advanced?.[0]||null,
      advancedKind:advanced?.[1]||"unavailable"
    };
  }
  function resources(model) {
    const text=model.s.map(s=>s[1]).join(" "), found=matches(text);
    const entries=[];
    const reviewed=globalThis.STUDY_MODEL_RESOURCES?.[model.c+"|"+model.t]||[];
    for(const entry of reviewed) {
      if(pattern(entry[0]).test(text) && !entries.some(x=>x[0].toLowerCase()===entry[0].toLowerCase()))
        entries.push(entry);
    }
    if(entries.length>=5) return entries.slice(0,5);
    for(const h of found) {
      if(h.entry[0].split(/\s+/).length<2 ||
        /^(because of|due to|in spite of|in this way|for example|for instance|in addition|as a result|in order to|at the same time|on the other hand|as well as|in front of|with the help of|make use of|take part in|look forward to|pay attention to|draw attention|many ways|every day|every year)$/i.test(h.entry[0]) ||
        entries.some(x=>x[0]===h.entry[0])) continue;
      entries.push(h.entry);
    }
    return entries.sort((a,b)=>b[0].split(/\s+/).length-a[0].split(/\s+/).length).slice(0,5);
  }
  function cohesion(sentences) {
    const categories=[
      ["Addition",/\b(also|furthermore|moreover|in addition|as well as|both|further)\b/gi],
      ["Contrast",/\b(however|although|whereas|yet|nevertheless|but|while)\b/gi],
      ["Cause / result",/\b(because|since|therefore|thus|consequently|so|as a result|due to|owing to)\b/gi],
      ["Example",/\b(for example|for instance|such as|e\.g\.)/gi],
      ["Sequence",/\b(first|second|then|finally|afterwards|before|meanwhile|later)\b/gi]
    ];
    const text=sentences.join(" ");
    const results=categories.map(([label,re])=>{
      const words=[...new Set((text.match(re)||[]).map(x=>x.toLowerCase()))];
      return words.length?label+": "+words.join(", "):null;
    }).filter(Boolean);
    if(/\b(he|she|they|it|these|those|this|such|their|his|her)\b/i.test(text)) results.push("Reference: pronouns or demonstratives");
    return results.join(" · ")||"Ideas are connected mainly through topic continuity.";
  }
  function sentenceType(s) {
    const clause=/\b(?:I|you|he|she|it|we|they|the|a|an|my|our|their|his|her|this|these|students|people|[A-Z][a-z]+)\s+(?:[a-z]+\s+){0,3}(?:is|are|was|were|has|have|had|can|will|would|could|should|must|[a-z]+s|[a-z]+ed)\b/i;
    const markers=/\b(because|although|though|if|when|whenever|while|whereas|unless|since|until|before|after|where|whether|who|whose|which|that)\b/gi;
    let sub=false, mark;
    while((mark=markers.exec(s))) {
      const tail=s.slice(mark.index+mark[0].length).split(/[,;.!?]/)[0].trim();
      if(clause.test(tail) || (/^(who|which|that)$/i.test(mark[0]) && /^(?:is|are|was|were|has|have|had|can|will|[a-z]+s|[a-z]+ed)\b/i.test(tail))) {sub=true;break;}
    }
    const compound=/[,;]\s*(and|but|or|yet|so|for|nor)\s+(?:I|we|you|he|she|it|they|the|a|an|our|their|this|these|many|some|[A-Z][a-z]+)\b[^,;.!?]{0,45}\b(?:is|are|was|were|has|have|had|can|will|[a-z]+s|[a-z]+ed)\b/i.test(s)||/;\s*\S/.test(s);
    return compound?(sub?"Compound-complex":"Compound"):(sub?"Complex":"Simple");
  }
  function variety(sentences) {
    const groups={};
    sentences.forEach((s,i)=>{const type=sentenceType(s);(groups[type]||=[]).push("S"+(i+1));});
    return Object.entries(groups).map(([type,ids])=>type+" ("+ids.join(", ")+")").join(" · ");
  }
  globalThis.ParagraphLanguage={notes,resources,cohesion,variety,sentenceType};
})();
