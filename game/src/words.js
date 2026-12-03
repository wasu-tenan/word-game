// words.js — Letterfall's embedded word list, letter values and tile bag.
// Every word here is a common English word, written out by hand for this
// game. No network fetch, no external list: the game is fully self-contained.
export const WORDS = new Set([
  // 3 letters
  "act","age","ago","aid","aim","air","ale","all","and","ant","ape","apt","arc","are","arm","art","ash","ask","ate","awe","axe",
  "bad","bag","ban","bar","bat","bay","bed","bee","beg","bet","bid","big","bin","bit","bow","box","boy","bud","bug","bun","bus","but","buy",
  "cab","can","cap","car","cat","cod","cog","cow","coy","cry","cub","cue","cup","cut",
  "dad","dam","day","den","dew","did","die","dig","dim","dip","dog","dot","dry","due","dug",
  "ear","eat","eel","egg","ego","elk","elm","end","era","eve","eye",
  "fan","far","fat","fed","fee","few","fig","fin","fir","fit","fix","fly","fog","for","fox","fun","fur",
  "gag","gap","gas","gem","get","gig","gin","got","gum","gun","gut","guy",
  "had","ham","has","hat","hay","hen","her","hey","hid","him","hip","his","hit","hog","hop","hot","how","hub","hue","hug","hut",
  "ice","ill","ink","inn","ion",
  "jam","jar","jaw","jet","job","jog","joy","jug","jut",
  "keg","ken","key","kid","kin","kit",
  "lab","lad","lag","lap","law","lay","leg","let","lid","lie","lip","lit","log","lot","low",
  "mad","man","map","mat","may","men","met","mix","mob","mom","mud","mug",
  "nap","net","new","nil","nod","nor","not","now","nut",
  "oak","odd","off","oil","old","one","opt","orb","ore","our","out","owl","own",
  "pad","pal","pan","pat","paw","pay","pea","pen","per","pet","pie","pig","pin","pit","ply","pod","pop","pot","pry","pub","pun","pup","put",
  "rag","ram","ran","rap","rat","raw","ray","red","rib","rid","rig","rim","rip","rob","rod","rot","row","rub","rug","rum","run","rut",
  "sad","sag","sap","saw","say","sea","see","set","sew","she","shy","sin","sip","sir","sit","six","ski","sky","sly","sob","son","sow","soy","spa","spy","sub","sun",
  "tab","tag","tan","tap","tar","tea","ten","the","tie","tin","tip","toe","ton","top","tow","toy","try","tub","tug","two",
  "use",
  "van","vat","vet","via","vow",
  "war","was","wax","way","web","wet","who","why","win","wit","wok","won",
  "yak","yam","yap","yaw","yes","yet","you",
  "zip","zoo",
  // 4 letters
  "able","acid","aged","also","area","army","away","baby","back","bake","ball","band","bank","bare","bark","barn","base","bath","beam","bean","bear","beat","beef","been","beer","bell","belt","bend","bent","best","bike","bill","bird","bite","blow","blue","boat","body","boil","bold","bolt","bomb","bond","bone","book","boom","boot","bore","born","boss","both","bowl","bulk","bull","bump","burn","bush","busy",
  "cake","calf","call","calm","came","camp","cane","cape","card","care","cart","case","cash","cast","cave","cell","chap","chef","chin","chip","chop","city","clam","clan","clap","claw","clay","clip","club","clue","coal","coat","code","coil","coin","cold","colt","comb","come","cone","cook","cool","cope","copy","cord","core","cork","corn","cost","cozy","crab","crew","crib","crop","crow","cube","cuff","cult","cure","curl","cute",
  "dare","dark","dart","dash","data","date","dawn","daze","dead","deal","dear","debt","deck","deed","deep","deer","deny","desk","dial","dice","died","diet","dime","dine","ding","dirt","dish","dive","dock","does","doll","dome","done","door","dose","dove","down","doze","drag","draw","drew","drip","drop","drum","duck","dude","dull","dump","dust","duty",
  "each","earn","ease","east","easy","echo","edge","edit","else","emit","ends","even","ever","evil",
  "face","fact","fade","fail","fair","fall","fame","fare","farm","fast","fate","fear","feat","feed","feel","feet","fell","felt","file","fill","film","find","fine","fire","firm","fish","fist","flag","flap","flat","flea","fled","flew","flex","flip","flow","foam","foil","fold","folk","fond","font","food","fool","foot","ford","fork","form","fort","foul","four","free","frog","from","fuel","full","fund","funk","fury",
  "gain","gala","game","gang","gaps","gasp","gate","gave","gaze","gear","gems","gene","germ","gift","gill","gilt","girl","give","glad","glee","glen","glow","glue","goal","goat","goes","gold","golf","gone","good","gore","gown","grab","gram","gray","grid","grim","grin","grip","grit","grow","grub","gulf","gull","gulp","gums","guru","gush","gust","guts",
  "hail","hair","half","hall","halt","hand","hang","hard","harm","harp","hate","haul","have","hawk","haze","head","heal","heap","hear","heat","heel","held","hell","helm","help","herb","herd","here","hero","hide","high","hike","hill","hint","hire","hiss","hits","hoax","hold","hole","holy","home","honest","hood","hook","hoop","hope","horn","hose","host","hour","huge","hull","hunt","hurl","hurt","hush",
  "icon","idea","idle","inch","into","iron","isle",
  "jail","jazz","jeep","jerk","jilt","jinx","jobs","jock","joey","jogs","join","joke","jolt","jots","jowl","joys","judo","jugs","july","jump","june","junk","jury","just","jute",
  "keen","keep","kept","kettle","keys","kick","kids","kilo","kind","king","kiss","kite","kits","kiwi","knee","knew","knit","knot","know",
  "lace","lack","lacy","lads","lady","laid","lake","lamb","lamp","land","lane","laps","lard","lash","last","late","laugh","lava","lawn","lays","lazy","lead","leaf","leak","lean","leap","leek","leer","left","lend","lens","lent","less","lest","lets","liar","lick","lids","lied","lies","life","lift","like","lily","limb","lime","line","link","lion","lips","list","lite","live","load","loaf","loan","lock","loft","logo","logs","lone","long","look","loom","loop","loose","lord","lore","lose","loss","lost","lots","loud","love","luck","lump","lung","lure","lush","lust",
  "made","mage","magic","maid","mail","main","make","male","mall","malt","mama","mane","many","maps","mare","mark","mars","mart","mask","mass","mast","mate","math","mats","matt","maul","maze","meal","mean","meat","meek","meet","mellow","melt","memo","mend","menu","meow","mere","merit","mess","meta","mice","mild","mile","milk","mill","mimic","mind","mine","mint","mire","miss","mist","mite","mix","moan","mock","mode","mold","mole","moll","mom","monk","mood","moon","moor","moose","mop","more","morn","morph","moss","most","moth","motion","mound","mount","mouse","mouth","move","movie","mow","much","muck","mud","mug","mule","mull","munch","mural","murk","muse","mush","music","musk","must","mute","mutt","mutter","myth",
  "nail","name","nap","nape","naps","narrate","nasty","navy","near","neat","neck","need","neglect","neon","nerd","nest","net","never","new","news","next","nice","nick","nigh","night","nil","nimble","nine","nod","node","noel","noise","none","nook","noon","norm","north","nose","note","noun","novel","now","nude","null","numb","nurse","nut",
  "oak","oar","oath","obey","object","oboe","odd","odds","off","offer","often","oil","okay","old","olive","olympic","omit","once","one","onion","only","onto","open","opera","opt","oral","orbit","ore","organ","origin","ornate","other","otter","ought","ounce","our","out","oval","oven","over","owe","owl","own","oxide",
  "pace","pack","pact","pad","page","paid","pail","pain","pair","pale","palm","pan","pane","pang","panic","papa","paper","par","park","part","pass","past","pat","patch","path","patio","pause","pave","paw","pay","pea","peace","peach","peak","pear","peck","pedal","peek","peel","peep","peer","peg","pen","pence","penny","pent","pep","per","perk","perm","pest","pet","pew","phase","phone","photo","piano","pick","pie","piece","pig","pile","pin","pine","ping","pink","pint","pioneer","pipe","pit","pitch","pity","pivot","pizza","place","plain","plan","plane","plant","plate","play","plaza","plea","pledge","plenty","plot","plow","ploy","plug","plum","plus","ply","poem","poet","point","poke","pole","police","poll","pond","pool","poor","pop","pore","pork","port","pose","posh","post","pot","pouch","pound","pour","pout","power","praise","prank","pray","press","pretty","price","pride","priest","prime","print","prior","prism","prison","private","prize","pro","prob","probe","profit","prompt","proof","prop","prose","proud","prove","prowl","prune","pry","pub","puck","puff","pull","pulp","pulse","pump","punch","punk","pupil","pure","purr","purse","push","put","putt","puzzle",
  // 5 letters
  "about","above","abuse","actor","acute","adapt","admit","adopt","adult","after","agent","agree","ahead","alarm","album","alert","alike","alive","allow","alone","alpha","altar","amend","among","ample","angel","anger","angle","angry","animal","ankle","apart","apple","apply","apron","arena","argue","arise","armor","aroma","array","arrow","aside","asset","atlas","audio","audit","avoid","awake","award","aware","awful",
  "bacon","badge","badly","bagel","baker","balmy","banal","bandy","banjo","bank","barge","bark","barn","baron","basic","basil","basin","basis","batch","baton","batty","bayou","beach","beady","beak","bean","bear","beard","beast","beat","beauty","beef","beep","beer","beet","before","began","begin","begun","behalf","behave","being","belly","below","belt","bench","bend","benefit","bent","berry","beset","best","bet","beta","beth","bets","better","beyond","bias","bible","bid","big","bike","bill","bind","bird","birth","bit","bite","bitter","black","blade","blame","blank","blast","blaze","bleak","bleed","blend","bless","blind","blink","bliss","block","blond","blood","bloom","blown","blue","bluff","blunt","blurb","blurt","blush","board","boast","boat","bobby","body","bogus","boil","bold","bolt","bomb","bond","bone","bonus","book","boom","boost","boot","bore","born","boss","both","bother","bottle","bottom","bought","bounce","bound","bowl","box","boy","brace","brag","brain","branch","brand","brass","brave","bread","break","breath","breeze","brick","bride","bridge","brief","bright","brim","bring","brisk","broad","broke","bronze","brook","broom","brother","brown","brush","bubble","buck","buddy","budget","buff","bug","build","built","bulb","bulk","bull","bump","bunch","bundle","bunk","bunny","burden","burn","burst","bury","bus","bush","business","busy","but","butter","button","buy","buyer","buzz",
  "cabin","cable","cache","cafe","cage","cake","calm","came","camel","camera","camp","can","canal","cancel","candy","cane","cannon","canoe","canvas","cap","cape","capital","captain","car","card","care","career","cargo","carpet","carry","cart","carve","case","cash","cast","castle","cat","catch","cattle","cause","cave","cease","cedar","ceiling","cell","cent","center","chain","chair","chalk","champ","chance","change","chaos","chap","charge","charm","chart","chase","chat","cheap","check","cheek","cheer","cheese","chef","chess","chest","chew","chick","chief","child","chill","chip","choice","choose","chop","chord","chore","chorus","chose","chosen","chunk","church","churn","chute","cider","cinema","circle","cite","city","civil","claim","clan","clap","clash","clasp","class","claw","clay","clean","clear","clerk","clever","click","cliff","climb","clip","clock","close","cloth","cloud","club","clue","coach","coast","coat","code","coffee","coil","coin","cold","collar","collect","colony","color","colt","column","comb","combat","come","comedy","comet","comfort","comic","comma","common","compass","cone","cook","cool","cope","copy","cord","core","corn","corner","cost","cot","couch","cough","could","count","county","couple","course","court","cousin","cover","crack","craft","crane","crash","crate","crawl","crazy","cream","create","credit","creek","creep","crew","crib","crime","crisp","critic","crop","cross","crowd","crown","cruel","crush","cry","cubic","cue","cult","cup","cure","curl","curry","curse","curve","cute","cut",
  // 6 letters
  "absent","absorb","accent","accept","access","accord","accuse","achieve","acid","acquire","across","action","active","actual","acute","adapt","addict","address","adhere","adjacent","adjust","admire","admit","adopt","advance","advice","advise","affair","affect","afford","afraid","after","again","against","agency","agenda","agent","agree","ahead","alarm","album","alert","alike","alive","allege","allow","almost","alone","alpha","altar","alter","always","amaze","amber","ambition","amount","amuse","anchor","ancient","anger","angle","angry","animal","ankle","announce","annual","another","answer","anxiety","anyone","anyway","apart","apology","appear","apple","apply","appoint","approve","apron","arcade","arch","area","arena","argue","arise","armor","around","arrange","arrest","arrive","arrow","article","artist","ashamed","aside","asleep","aspect","assault","assert","assess","asset","assign","assist","assume","assure","athlete","atlas","atom","attack","attempt","attend","attitude","attract","auction","audio","audit","august","aunt","author","auto","autumn","avenue","average","avoid","awake","award","aware","awful","awkward",
  "baby","bachelor","back","bacon","badge","badly","bagel","baker","balance","ball","banana","band","bank","bar","bare","bargain","bark","barn","barrel","barrier","base","basic","basin","basis","basket","bath","battle","bay","beach","beam","bean","bear","beard","beast","beat","beauty","become","bed","bedroom","beef","beer","before","began","begin","begun","behalf","behave","behind","being","belief","bell","belong","below","belt","bench","bend","benefit","bent","berry","beside","besides","best","bet","beta","better","between","beyond","bias","bible","bid","big","bike","bill","bind","bird","birth","bit","bite","bitter","black","blade","blame","blank","blast","blaze","bleak","bleed","blend","bless","blind","blink","bliss","block","blood","bloom","blown","blue","bluff","blunt","board","boast","boat","body","boil","bold","bolt","bomb","bond","bone","bonus","book","boom","boost","boot","bore","born","boss","both","bother","bottle","bottom","bought","bounce","bound","bowl","box","boy","brace","brain","branch","brand","brave","bread","break","breath","breeze","brick","bride","bridge","brief","bright","bring","brisk","broad","broke","brook","broom","brother","brown","brush","bubble","buck","buddy","budget","build","built","bulb","bulk","bull","bump","bunch","bundle","burden","burn","burst","bury","bus","bush","busy","but","butter","button","buy","buyer","buzz",
  // 7 letters
  "abandon","ability","absence","academy","accept","access","accident","account","achieve","acid","acquire","across","action","active","activity","actual","acute","adapt","address","adhere","adjust","admire","admit","adopt","advance","advice","advise","affair","affect","afford","afraid","after","again","against","agency","agenda","agent","agree","ahead","alarm","album","alert","alike","alive","allege","allow","almost","alone","alpha","altar","alter","always","amaze","amber","amount","amuse","anchor","ancient","anger","angle","angry","animal","announce","annual","another","answer","anxiety","anyone","anyway","apart","apology","appear","apple","apply","appoint","approve","apron","arcade","area","arena","argue","arise","armor","around","arrange","arrest","arrive","arrow","article","artist","ashamed","aside","asleep","aspect","assault","assert","assess","asset","assign","assist","assume","assure","athlete","atlas","attack","attempt","attend","attract","auction","audio","audit","august","author","autumn","avenue","average","avoid","awake","award","aware","awful",
  "balance","banana","bank","barely","bargain","barrel","barrier","base","basic","basin","basis","basket","battle","beach","beam","bean","bear","beard","beast","beat","beauty","become","bedroom","beef","beer","before","began","begin","begun","behalf","behave","behind","being","belief","bell","belong","below","bench","bend","benefit","berry","beside","best","beta","better","between","beyond","bias","bible","bid","big","bike","bill","bind","bird","birth","bit","bite","bitter","black","blade","blame","blank","blast","blaze","bleak","bleed","blend","bless","blind","blink","bliss","block","blood","bloom","blown","blue","bluff","board","boast","boat","body","boil","bold","bolt","bomb","bond","bone","bonus","book","boom","boost","boot","bore","born","boss","both","bother","bottle","bottom","bought","bounce","bound","bowl","brace","brain","branch","brand","brave","bread","break","breath","breeze","brick","bride","bridge","brief","bright","bring","brisk","broad","broke","brook","broom","brother","brown","brush","bubble","bucket","buddy","budget","build","built","bulb","bulk","bull","bump","bunch","bundle","burden","burn","burst","bury","bush","busy","butter","button","buyer",
  // 8 letters
  "absolute","abstract","academy","accept","access","accident","account","accuracy","achieve","acquire","across","action","activity","actually","adapt","address","adequate","adhere","adjacent","adjust","admire","admit","adopt","advance","advice","advise","affair","affect","afford","afraid","after","again","against","agency","agenda","agent","agree","ahead","alarm","album","alert","alike","alive","allege","allow","almost","alone","along","aloud","alpha","already","also","alter","always","amazing","amber","ambition","amount","amuse","anchor","ancient","anger","angle","angry","animal","announce","annual","another","answer","anxiety","anybody","anyone","anyway","apart","apology","appear","apple","apply","appoint","approve","apron","arcade","area","arena","argue","arise","around","arrange","arrest","arrive","article","artist","ashamed","aside","asleep","aspect","assault","assert","assess","asset","assign","assist","assume","assure","athlete","attach","attack","attempt","attend","attitude","attract","audience","audio","audit","august","author","autumn","avenue","average","avoid","awake","award","aware","awful",
]);

// Letter values: common letters are cheap, rare letters pay off.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};

// The tile bag: 98 tiles weighted by English frequency, vowels boosted so
// words stay formable as the pile grows.
export const TILE_BAG = [
  "E","E","E","E","E","E","E","E","E","E","E","E",
  "A","A","A","A","A","A","A","A","A",
  "I","I","I","I","I","I","I","I","I",
  "O","O","O","O","O","O","O","O",
  "N","N","N","N","N","N",
  "R","R","R","R","R","R",
  "T","T","T","T","T","T",
  "L","L","L","L",
  "S","S","S","S",
  "U","U","U","U",
  "D","D","D","D",
  "G","G","G",
  "B","B","C","C","M","M","P","P",
  "F","F","H","H","V","V","W","W","Y","Y",
  "K","J","X","Q","Z",
];

export function isWord(word) {
  return word.length >= 3 && WORDS.has(word.toLowerCase());
}

export function wordLetterScore(word) {
  let total = 0;
  for (const ch of word.toUpperCase()) total += LETTER_VALUES[ch] || 1;
  return total;
}
