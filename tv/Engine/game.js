
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cl=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
const kmoney=n=>n>=1e6?'$'+(n/1e6).toFixed(n>=1e7?1:2)+'M':n>=10000?'$'+(n/1000).toFixed(1)+'k':money(n);
const HOURS=10;let WEEKS=16;const WKS={congress:20,governor:22,senate:22,nomination:12,president:14,reelect:10};
const BELIEFS_IC=['amend-1','amend-2','amend-4','amend-5','amend-6','amend-7','amend-8','amend-9','amend-10','amend-14','issue-safetynet','issue-abortion','issue-taxes','issue-healthcare','issue-immigration','issue-policing','issue-climate'];
const BGIC={biz:'bg-business',teach:'bg-teacher',vet:'bg-veteran',law:'bg-lawyer',state:'bg-state',doc:'bg-doctor',plumb:'bg-plumber',custom:'bg-custom'};
const HAVE=new Set(['badge-boom','card-football','card-karaoke','card-lizard','card-minigolf','card-otter','card-redbutton','card-sheet','card-toga','card-yearbook','char-dave','end-boom','badge-kingmaker','badge-president','char-rival-nat1','char-rival-nat2','char-rival-nat3','char-rival-nat4','char-vp-general','char-vp-star','char-vp-steady','state-arizona','state-georgia','state-michigan','state-northcarolina','state-pennsylvania','state-wisconsin','char-magoo','char-bev','char-hollis','act-cable','act-constituent','act-editorial','act-endorse','act-fieldoffice','act-fundtrip','act-govern','act-hearing','act-hire','act-rally','act-swing','badge-clean','badge-comeback','badge-dirty','badge-firstwin','badge-ironman','badge-landslide','badge-undefeated','card-billsigning','card-convention','card-economy','card-endorsement','card-flood','card-hotmic','card-jet','card-leakfolder','card-memoir','card-motorcade','card-movingboxes','card-oath','card-pac','card-plane','card-protest','card-recount','card-secretservice','card-strike','card-subpoena','card-supertuesday','card-veto','card-wave','card-wildfire','char-anchor','char-chiefofstaff','char-editor','char-fielddirector','char-lobbyist','char-nominee','char-opp-congress','char-opp-governor','char-opp-president','char-opp-senate','char-partychair','char-policydirector','char-pollster','char-president','char-presssec','char-rival-state1','char-rival-state2','char-speechwriter','char-unionleader','end-concession','end-retire','end-whitehouse','map-oregon','map-usa','meter-delegates','policy-agriculture','policy-childcare','policy-defense','policy-energy','policy-foreign','policy-seniors','policy-tech','policy-trade','policy-transit','policy-veterans','policy-water','policy-wildfire','race-cabinet','race-governor','race-president','race-senate','race-vp','region-central','region-coast','region-eastern','region-portland','region-southern','region-valley','state-iowa','state-nevada','state-newhampshire','state-southcarolina','card-call','card-podium-crowd','card-sick','char-rival-gloria','char-rival-renee','char-rival-tanner','char-rival-walt','policy-environment','policy-housing','policy-jobs','policy-roads','policy-safety','policy-schools','race-congress','meter-approval','meter-party','meter-other-party','meter-funds','meter-volunteers','act-doors','act-volunteers','act-radio','act-insiders','act-mailers','act-offense','card-house','card-cone','card-boom','card-mug','card-money','card-newspaper','char-candidate','char-pruitt','char-reporter','char-rosa','meter-approval','night-lose','app-icon','act-calltime','meter-namerec','meter-integrity','card-flag','card-mic','card-phone','night-ballot','night-win','flipflop','bg-business','bg-teacher','bg-veteran','bg-lawyer','char-vince','char-priya','char-hal','char-ostrander','char-delancey','race-mayor','race-statehouse','char-candidate-woman','char-candidate-nb','act-tv','act-townhall','bg-state','bg-doctor','bg-plumber','bg-custom','meter-family','meter-credibility','char-moderator','debate-stage',...BELIEFS_IC]);
try{for(const n of (window.EXTRA_ICONS||[]))HAVE.add(n)}catch(e){}
const RC=()=>RACES[S.office||'council'];
const T=x=>String(x).replace(/Pruitt\u2019s nephew got a city paving contract/g,RC().os+'\u2019s nephew got a city paving contract').replace(/Dale Pruitt/g,RC().opp).replace(/Pruitt/g,RC().os).replace(/Ward 2/g,RC().short);
const img=(n,c='')=>HAVE.has(n)?`<img src="icons/${n}.webp" alt="" class="${c}">`:/^char-opp/.test(n||'')?`<span class="avf ${c}">${(Object.values(RACES).find(r=>r.oic===n)||{opp:'?'}).opp.split(' ').map(w=>w[0]).join('')}</span>`:'';
const MICON={fam:'meter-family',cred:'meter-credibility',app:'meter-approval',D:'meter-other-party',R:'meter-party',I:'card-flag',funds:'meter-funds',rec:'meter-namerec',vol:'meter-volunteers',en:'act-insiders',press:'card-mic'};
const AICON={duty:'act-govern',casework:'act-constituent',hearing:'act-hearing',swing:'act-swing',office:'act-fieldoffice',rally:'act-rally',edboard:'act-editorial',endorse:'act-endorse',trip:'act-fundtrip',cable:'act-cable',poll:'card-newspaper',fund:'card-mug',oppo:'card-boom',rest:'act-insiders',doors:'act-doors',call:'act-calltime',vols:'act-volunteers',town:'act-townhall',insider:'act-insiders',ads:'act-mailers',attack:'act-offense',vol:'meter-volunteers'};
const CICON={house:'card-house',cone:'card-cone',boom:'card-boom',mug:'card-mug',money:'card-money',mic:'card-mic',flag:'card-flag',phone:'card-phone'};
const WHO={story:'char-reporter',excl:'char-reporter',tix:'char-reporter',atk1:'char-pruitt',rumor:'char-pruitt',attack:'char-pruitt',backfire:'char-pruitt',scandal:'char-reporter'};

const STATS=[['lead','Leadership'],['mgmt','Management'],['fin','Financial'],['spk','Speaking'],['grass','Grassroots']];
const BG=[
{id:'biz',n:'Small business owner',d:'$3,000 to start, and the other side trusts you',minus:'Labor-friendly voters are wary',st:{lead:2,mgmt:2,fin:3,spk:1,grass:2},blk:10,fx:{funds:3000,other:6,D:-3,cred:2}},
{id:'teach',n:'Public school teacher',d:'6 volunteers, your party loves you',minus:'Only $900 to start',st:{lead:2,mgmt:2,fin:1,spk:3,grass:2},blk:9,fx:{funds:900,vol:6,party:6,cred:2}},
{id:'vet',n:'Army veteran',d:'Voters trust you from day one',minus:'Low name recognition',st:{lead:4,mgmt:2,fin:1,spk:1,grass:2},blk:10,fx:{funds:1400,app:5,integ:8,rec:-5,cred:4}},
{id:'law',n:'Lawyer',d:'$2,500 and some name recognition',minus:'Voters distrust lawyers',st:{lead:2,mgmt:2,fin:2,spk:3,grass:1},blk:10,fx:{funds:2500,rec:8,integ:-5,cred:4}},
{id:'state',n:'Lifelong state worker',d:'Knows how government works. Insider coffees pay double.',minus:'$1,200 to start, low name recognition, and attacks calling you a \u201ccareer bureaucrat\u201d',st:{lead:2,mgmt:4,fin:1,spk:1,grass:2},blk:9,fx:{funds:1200,rec:-4,cred:6}},
{id:'doc',n:'Doctor',d:'High trust, a $3,500 donor network, and a strong voice on health care',minus:'You still see patients, so you have fewer free days, and some voters think you’re out of touch',st:{lead:2,mgmt:2,fin:3,spk:2,grass:1},blk:8,fx:{funds:3500,integ:8,I:-4,cred:10}},
{id:'plumb',n:'Plumber',d:'Everyday appeal, and door-knocking is your thing. A nod to 2008\u2019s \u201cJoe the Plumber.\u201d',minus:'Only $600 to start, and the press treats you as a novelty',st:{lead:2,mgmt:1,fin:1,spk:2,grass:4},blk:10,fx:{funds:600,I:6,press:-8,cred:-6}},
{id:'custom',n:'Build your own',d:'Spend 10 points across five stats',minus:'$1,500 to start, and no special perks',st:null,blk:10,fx:{funds:1500}}];
const stOf=()=>S.bg==='custom'?S.cst:BG.find(x=>x.id===S.bg).st;
const sk=k=>(stOf()||{})[k]||0;
const PARTY=[{id:'D',n:'Democrat'},{id:'R',n:'Republican'},{id:'I',n:'Independent'}];

const ACT=[
{id:'doors',lv:'loc',n:'Knock on doors',h:2,e:18,r:[[1,3,'rec'],[.3,2,'app']]},
{id:'call',n:'Call time',h:1,e:10,r:[[200,700,'funds']]},
{id:'fund',n:'Host a fundraiser',h:2,e:15,cost:400,r:[[700,2500,'funds']]},
{id:'vols',n:'Recruit volunteers',h:1,e:8,r:[[0,5,'vol']]},
{id:'town',lv:'loc',n:'Hold a town hall',h:2,e:14,r:[[.3,2,'app'],[.5,2,'rec']]},
{id:'insider',lv:'loc',n:'Coffee with insiders',h:1,e:4,r:[[1,3,'party']]},
{id:'swing',lv:'fed',reg:1,n:'Regional swing',h:2,e:16},
{id:'office',lv:'fed',reg:1,n:'Open a field office',h:1,e:4,cost:4000},
{id:'rally',lv:'fed',n:'Hold a rally',h:2,e:16,r:[[1,3,'party'],[1,3,'rec']]},
{id:'edboard',lv:'fed',n:'Editorial board meeting',h:1,e:8,r:[[1,4,'press'],[.5,2.5,'cred']]},
{id:'endorse',lv:'fed',n:'Chase endorsements',h:1,e:6,r:[[.5,2.5,'party'],[.3,1.5,'I']]},
{id:'trip',lv:'fed',nonat:1,n:'Out-of-state fundraiser',h:3,e:20,r:[[1500,5000,'funds']]},
{id:'cable',lv:'fed',n:'National TV interview',h:1,e:6,r:[[2,5,'rec'],[1,3,'party']]},
{id:'duty',held:1,n:'Show up for votes and meetings',h:1,e:5,r:[[.5,1.5,'cred'],[.3,1.2,'rec']]},
{id:'casework',held:1,n:'Constituent casework',h:1,e:5,r:[[.5,2,'I'],[.5,1.5,'rec']]},
{id:'hearing',held:2,n:'Run a hearing',h:1,e:6,r:[[1,3,'press'],[1,2.5,'cred']]},
{id:'ads',n:'Buy ads',h:1,e:2},
{id:'attack',n:'Go on offense',h:1,e:6},
{id:'oppo',n:'Opposition research',h:1,e:6,cost:1500},
{id:'rest',n:'Take time off',h:2,e:0},
{id:'prep',n:'Debate prep',h:1,e:8},
{id:'poll',n:'Commission a poll',h:1,e:2,cost:600}];
const LATE=4,DAYW=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],MIX={council:{D:.38,R:.30,I:.32},mayor:{D:.40,R:.28,I:.32},house:{D:.36,R:.36,I:.28},congress:{D:.35,R:.36,I:.29},governor:{D:.37,R:.31,I:.32},senate:{D:.37,R:.31,I:.32},president:{D:.35,R:.35,I:.30},reelect:{D:.35,R:.35,I:.30},get nomination(){const o=own();return o==='I'?{D:.1,R:.1,I:.8}:{D:0,R:0,I:.2,[o]:.8}}};
const POOL={council:14000,mayor:55000,house:42000,congress:170000,governor:420000,senate:450000,nomination:3600000,president:12000000,reelect:15000000},BURN={council:250,mayor:700,house:550,congress:1800,governor:3600,senate:3800,nomination:26000,president:75000,reelect:90000},ADK={council:1,mayor:1.8,house:1.6,congress:3.2,governor:5,senate:5.2,nomination:36,president:95,reelect:95},FUNDK={congress:4,governor:8,senate:8.5,nomination:60,president:170,reelect:200};
const BN={D:'Democrats',R:'Republicans',I:'Independents'};
const OPPS={
 nomination:{lean:'O',pr:'her',party:'Your own party',bio:'Four-term senator who has run for president twice. Knows every county chair in Iowa and their dogs.',issues:[['tax',5],['police',5],['immig',5]],str:['The party establishment is with her','Best-organized campaign in the field'],hot:[['twice','Lost the last two times she ran',1],['bank','Gave paid speeches to banks and won’t release them',0],['staff','Nine staffers quit last year',0]]},
 president:{lean:'X',pr:'him',party:'',bio:'Former governor of a big state. Smooth, rested, and always seems to be standing in good light.',issues:[],str:['Raises money in his sleep','Never loses his temper on camera'],hot:[['bill','Signed a bill he later said he hadn’t read',1],['boat','Vetoed a ferry repair, then bought a boat',0],['pard','Pardoned his college roommate',0]]},
 reelect:{lean:'X',pr:'him',party:'',bio:'You beat him four years ago. He’s back, tanner, with a book called “Unfinished.”',issues:[],str:['He’s been rehearsing for four years','He gets to blame you for everything'],hot:[['book','Didn’t write “Unfinished”',1],['lobby2','Spent three years lobbying for a foreign airline',0],['conc','Still hasn’t quite conceded the last race',0]]},
 governor:{lean:'X',pr:'her',party:'',bio:'Two-term state treasurer. Calm, prepared, and never says anything she hasn\u2019t said before.',issues:[],str:['Knows the state budget line by line','Business groups trust her'],hot:[['bond','Her office lost $40 million on a bond deal gone bad',1],['pension','Backed a pension change that cut retired teachers\u2019 checks',0],['lobby','Her husband lobbies the state agencies she oversees',0]]},
 senate:{lean:'X',pr:'him',party:'',bio:'Senator for 24 years. Chairs a powerful committee and knows every county judge by name.',issues:[],str:['Brings federal money home','Universal name recognition'],hot:[['age','Missed 40% of votes last year',1],['stock','Traded stocks in companies his committee oversees',0],['dc','Hasn\u2019t owned a home in Oregon in a decade',0]]},
 congress:{lean:'X',pr:'him',party:'',bio:'Two-term county sheriff and Army reservist. Folksy, disciplined, never misses a parade.',issues:[],str:['Law enforcement groups back him','Runs a tight, quiet campaign'],hot:[['jail','The county jail failed two state inspections on his watch',1],['ot','Paid his deputies $2 million in overtime in an election year',0],['pac','His top donor is a private prison company',0]]},
 council:{lean:'R',pr:'him',party:'Nonpartisan race. Leans Republican.',bio:'Retired hardware store owner, 12 years on the planning commission.',issues:[['tax',2],['police',8],['safety',3]],str:['Everyone in town knows him','Small-business owners love him'],hot:[['meet','Missed 9 of 12 planning commission meetings',1],['suit','A messy business lawsuit in 2011',0],['neph','His nephew got a no-bid paving contract',0]]},
 mayor:{lean:'D',pr:'her',party:'Nonpartisan race. Leans Democrat.',bio:'Two-term city councilor and former nonprofit director.',issues:[['climate',8],['tax',7],['immig',7]],str:['Deep ties to neighborhood associations','Raised more money than anyone in city history'],hot:[['pay','Voted to raise her own council pay',1],['firm','Her consulting firm billed the city',0],['skip','Skipped the budget vote during the shortfall',0]]},
 house:{lean:'X',pr:'him',party:'',bio:'Former high school football coach and county commissioner.',issues:[],str:['Everybody\u2019s favorite former coach','Party leadership is behind him'],hot:[['votes','Missed 40 votes on the county commission',1],['pay','Took donations from a payday lender',0],['move','Moved into the district eight months ago',0]]}};
const DONORS={
 magoo:{n:'Tommy \u201cTwo Shoes\u201d Magoo',d:'owns half the car lots on Lancaster Drive',amt:{council:3000,mayor:25000,house:20000,congress:40000,governor:90000,senate:80000,nomination:350000,president:900000,reelect:1000000},ask:'tax',dir:-1,pr:'He',ic:'char-magoo'},
 bev:{n:'Bev Lindqvist',d:'is a tech investor in West Salem',amt:{council:0,mayor:15000,house:12000,congress:30000,governor:60000,senate:75000,nomination:300000,president:1100000,reelect:1000000},ask:'climate',dir:1,pr:'She',ic:'char-bev'},
 hollis:{n:'Hollis Grant',d:'runs a timber company in the foothills',amt:{council:0,mayor:8000,house:15000,congress:35000,governor:70000,senate:50000,nomination:250000,president:800000,reelect:800000},ask:'climate',dir:-1,pr:'He',ic:'char-hollis'}};
const LINES={"doors": [["Rain, slammed doors and one very loud dog.", "Half the street was at a soccer tournament.", "You got lost in a cul-de-sac maze for an hour.", "Three porches in a row had ‘No Soliciting’ signs and meant it.", "A man lectured you about leaf blowers for 25 minutes.", "Your walk list was from 2019. Most of those people moved.", "A sprinkler got you, and then your clipboard.", "Everyone was home, and nobody opened the door.", "A man wanted to talk about his gutters for twenty minutes.", "Your clipboard blew into a creek.", "A Ring doorbell recorded you tripping on a hose."], ["A solid afternoon of porch conversations.", "You met a lot of dogs and a few good voters.", "A steady block-by-block grind. Nothing flashy, nothing wasted.", "A couple of undecideds said they’d look you up.", "You heard the same pothole complaint nine times. Noted.", "Lemonade from a kid’s stand and a handful of supporters.", "Good weather, good shoes and decent results.", "One neighbor asked for a yard sign on the spot.", "Steady walking and a few good chats.", "An older couple offered you lemonade and their votes.", "Kids on bikes followed you down the block, which helped."], ["A retired couple invited you in for coffee, then called their whole block.", "Someone filmed your porch chat and it took off in the neighborhood group.", "A block captain walked the street with you and vouched for you at every door.", "You talked a lifelong skeptic into a yard sign.", "A family invited you to their barbecue and introduced you to everyone.", "A nurse coming off shift said you were the first candidate who ever listened. She told her whole unit.", "A whole block knew your name before you knocked.", "A retired teacher signed up to volunteer on the spot.", "Someone put your sign in the yard while you watched."]], "call": [["Voicemail after voicemail.", "Your biggest donor said “maybe next month.”", "Three people hung up the second you said “campaign.”", "Your call list had the wrong area code on half the numbers.", "A donor spent 40 minutes on his grandkids and gave $25.", "Everyone you called was “at the coast this week.”", "Your phone died in the middle of your best ask.", "Every number on the list went to voicemail.", "A donor spent the call complaining about parking."], ["Steady calls. The checks are in the mail.", "A few regulars came through again.", "Nothing big, but nobody said no.", "Two new donors from a friend-of-a-friend list.", "Your old college roommate finally sent a check.", "You worked the list from top to bottom. Solid.", "A couple of solid checks came through.", "An old classmate chipped in and wished you luck.", "A slow start and a decent finish."], ["A local tech founder maxed out on the first call.", "A donor offered to host a fundraiser at her house.", "A retired judge gave and promised to call ten friends.", "One call turned into a bundler with a long contact list.", "A donor said “double it” before you finished your pitch.", "A donor doubled what they gave last time.", "Two people asked how they could host a fundraiser.", "You hit your number before lunch."]], "fund": [["Half the RSVPs didn’t show.", "The caterer cost more than the checks.", "The host’s dog ate the appetizers.", "A rival event across town pulled your crowd.", "The card reader broke and people left without giving.", "The speaker system screeched through your whole speech.", "The caterer ran late and the crowd ran early.", "The microphone squealed for the whole toast."], ["A good crowd and a full donation jar.", "Your host’s friends came through.", "Wine, cheese and a respectable haul.", "Nobody wrote a huge check, but almost everyone wrote one.", "A pleasant night and a few new regulars.", "A friendly room in someone's backyard.", "A decent turnout and decent checks.", "A local band played for free."], ["Someone wrote a check at the door that made the room gasp.", "The fundraiser sold out and ran long.", "A surprise guest showed up and everyone opened their checkbooks.", "The silent auction went wild over a signed hometown jersey.", "Three people asked to host the next one.", "The host's friends wrote big checks.", "People stayed late and asked for yard signs.", "A last-minute guest turned out to be a big donor."]], "vols": [["Nobody signed up. Everyone is busy.", "Two people signed up, then texted that they can’t make it.", "Your sign-up sheet blew away in the wind.", "The farmers market moved your table behind the porta-potties.", "Everyone wanted a yard sign. Nobody wanted to do anything else.", "A volunteer signed up, then asked if it pays.", "Half the volunteers showed up to the wrong address.", "The pizza arrived. The volunteers didn't."], ["A handful of new names on the clipboard.", "Your coffee-shop table pulled in a few helpers.", "A couple of retirees signed up for weekday shifts.", "A high school civics teacher sent over a few students.", "A neighbor brought two friends to your next meeting.", "A steady crew worked through the list.", "Two retirees ran the phone bank like pros.", "The college kids brought energy and more college kids."], ["One new volunteer runs the PTA and brought her whole phone tree.", "A college class adopted your campaign for extra credit.", "A church group signed up as a team.", "A local union hall sent a carload of people.", "A viral post brought in a wave of new sign-ups.", "The office was packed and loud.", "A volunteer organized the whole shift on a whiteboard.", "Volunteers asked for more shifts."]], "town": [["Twelve people came. Three were your family.", "The mic cut out halfway through.", "A heckler took over the Q&A.", "The library double-booked the room with a knitting circle.", "The projector died, and so did your slides.", "Most of the crowd only came for the free cookies.", "Someone brought a binder of complaints.", "The sound system was a single karaoke speaker."], ["A decent crowd and good questions.", "The library meeting room was full.", "People pushed back hard, and you held your own.", "A local reporter stayed for the whole thing.", "You stayed an hour after to talk to everyone who waited.", "Good questions and a polite crowd.", "A teacher asked something you could actually answer well.", "The local paper quoted you correctly."], ["Standing room only, and the local TV station showed up.", "A tough question, a great answer, and real applause.", "Someone said “I came to argue and I’m leaving a supporter.”", "A clip of your best answer got shared around town all week.", "People lined up afterward to volunteer.", "The crowd applauded twice.", "A skeptic shook your hand on the way out.", "A clip of your answer made the rounds online."]], "insider": [["The chair was distracted and left early.", "They mostly wanted to talk about someone else’s race.", "They kept calling you by the wrong name.", "The coffee was cold and so was the room.", "They spent the hour complaining about the last convention.", "The party chair forgot your name mid-sentence.", "You were seated next to the kitchen door."], ["Good coffee and a few promises.", "They like what they’re hearing.", "They want to see your poll numbers before they commit.", "A useful hour of who’s who and who hates whom.", "They gave you three names to call.", "A precinct captain promised to talk you up.", "You traded favors over bad coffee.", "You got a few useful names and numbers."], ["The chair promised to call around for you.", "You left with three endorsements lined up.", "They invited you to speak at the next party dinner.", "A party elder said “this one’s going places.”", "They offered you the party’s volunteer list.", "A party heavyweight said nice things about you on the record.", "The club endorsed you over dessert.", "Someone offered to open doors you didn't know existed."]], "rest": [["You tried to rest but answered emails all day.", "Your phone would not stop buzzing.", "Your “day off” turned into a surprise debate prep.", "The neighbor’s leaf blower started at 7 a.m.", "You tried to nap, but the dogs decided it was walk time.", "A donor called during your kid's recital. You took it.", "You spent the morning rewriting a speech nobody asked for.", "Your spouse found you checking polls in the bathroom.", "The furnace guy came, and he had opinions about city council.", "You meant to relax, then saw yourself on the local news."], ["A quiet day at home.", "You slept in and took a long walk.", "A long lunch with an old friend who doesn’t care about politics.", "You watched a ballgame and didn’t check your phone once.", "You took the dogs on a long walk along the river.", "Pancakes with the family and a lazy afternoon.", "You fixed the porch step you've been ignoring since spring.", "A movie night on the couch with the whole family.", "You mowed the lawn and didn't think about polls for an hour.", "An easy afternoon at the farmers market."], ["A real day off. You feel like a person again.", "A family dinner, no phone, and eight hours of sleep.", "A day at the coast and a nap in the car.", "You finally read a book that had nothing to do with zoning.", "You took the kids to the park and pushed the swings for an hour.", "The dogs got a trip to the dog park, and so did you.", "A backyard barbecue with the neighbors. Nobody mentioned the race.", "Board games with the family until way past bedtime.", "A drive through the hills with the windows down.", "You cooked a real dinner and everyone sat at the table."]], "swing": [["The bus broke down outside Woodburn for three hours.", "A diner stop turned into a lecture on water rights.", "Half your stops were empty rooms and stale cookies.", "Your schedule had you in two towns at once.", "The local paper sent an intern who misspelled your name.", "You walked in the county fair parade, in the rain, behind the horses."], ["Six towns, six diners and a lot of handshakes.", "The county fair crowd was friendly and well fed.", "A good turnout at the grange hall.", "You learned more about irrigation than you ever wanted.", "A mayor you'd never met introduced you like an old friend.", "Local radio gave you ten minutes live."], ["Every stop was packed, and the local news followed you all day.", "A rancher who never votes Democrat said he'd think about it.", "The high school gym overflowed into the parking lot.", "Small-town papers ran your photo on the front page.", "A farmer drove you between stops on his tractor. The photo is everywhere.", "People drove an hour to see you."]], "rally": [["The sound system cut out mid-speech.", "A counter-protest outnumbered your crowd.", "Your opener ran 25 minutes long.", "The confetti cannon fired early, at you."], ["A solid crowd and a good speech.", "The base went home happy.", "The local news ran ten seconds of it.", "You nailed the big applause line."], ["A packed crowd chanting your name.", "Your speech went viral in the district.", "People waited an hour to shake your hand.", "A clip from the rally ran on statewide news."]], "edboard": [["The editor asked about a 2019 parking ticket for ten minutes.", "You blanked on the state budget number.", "The board seemed bored by the end."], ["Thoughtful questions and fair notes.", "You held your own on the tough ones.", "The editor nodded a lot, which is something."], ["The editor said it was the best interview of the cycle.", "You knew every number they threw at you.", "The board stayed an extra half hour."]], "endorse": [["Three groups said they're staying neutral.", "The union president forgot your meeting.", "A big group endorsed your opponent the same day."], ["Friendly meetings and some maybes.", "Two local leaders said nice things on the record.", "You're on the shortlist for a few endorsements."], ["Group leaders are calling you back.", "You won over a room full of skeptics.", "Your endorsement list is getting long."]], "trip": [["The San Francisco host double-booked the room.", "DC donors wanted to talk about another candidate.", "Your flight was canceled twice."], ["A few big checks and a lot of small talk.", "A friendly room in Seattle.", "Donors liked you more than the canapés."], ["A Los Angeles fundraiser blew past its goal.", "A DC dinner raised more than your first two races combined.", "Donors were asking how to host the next one."]], "cable": [["The anchor cut you off three times.", "You froze on a question about a bill you hadn't read.", "They put the wrong name under your face."], ["Four minutes and no mistakes.", "The clip got shared in your party's group chats.", "The anchor seemed to like you."], ["Your answer went viral overnight.", "You got invited back for prime time.", "Donors across the country are calling."]], "duty": [["The meeting ran four hours and covered one item.", "You voted, then found out it was a voice vote nobody recorded.", "The agenda was mostly about the agenda.", "You nodded off for a second. The camera didn't."], ["You made every vote this week.", "It was a long meeting, but a useful one.", "You asked a good question about the budget.", "You read the packet before the meeting. It showed."], ["Your amendment passed, and people noticed.", "You broke a tie and made the paper.", "You talked two holdouts into yes.", "A colleague from the other side thanked you on the record."]], "casework": [["Forty calls, and thirty were about the same leaf blower.", "You promised to call someone back and lost the number.", "The form you needed was the other form.", "A caller stayed on for an hour and hung up angry."], ["You got a widow's benefits check unstuck.", "You sorted out a permit that had been lost for a year.", "You answered every message in the inbox.", "A veteran finally got his records."], ["You kept a family from losing their house, and the neighbors heard.", "A small business reopened because you made one phone call.", "A thank-you letter from a constituent went viral.", "You fixed in a day what an agency couldn't in a year."]], "hearing": [["The witness didn't show up.", "You mispronounced the witness's name for two hours.", "The hearing got bumped off TV by a car chase.", "The microphones failed, twice."], ["Solid questions and a clear record.", "The witness squirmed a little.", "Two reporters stayed until the end.", "You kept everyone on time, which is rare."], ["Your question got a straight answer and led the evening news.", "The witness admitted the problem on the record.", "The clip of your closing remarks is everywhere.", "The agency changed its policy the next morning."]], "natswing": [["The plane sat on the tarmac for four hours.", "You called the crowd by the wrong state. They corrected you, loudly.", "The high school band played your rival's theme song.", "The venue was double-booked with a dog show."], ["Three cities, two diners and one very long selfie line.", "A solid crowd in a cold hangar.", "You shook every hand on the rope line.", "The local anchor gave you six fair minutes.", "The county chair introduced you and got your name right."], ["Ten thousand people showed up, and the overflow had overflow.", "A clip from the stop led every newscast in the state.", "A grandmother at the diner did your closing argument better than you do. It's an ad now.", "The governor of the state showed up without being asked."]]};
const ADL={"mail": [["The printer botched the colors. It looks cheap.", "The post office sat on them until the following week.", "There was a typo in your own name, on every single one.", "They went to the wrong ZIP code.", "The mailer looked exactly like a pizza coupon, and people tossed it.", "A rainstorm turned a third of them into papier-mâché.", "Your photo had red-eye. Somehow."], ["They landed. People saw them.", "Decent reach, but nothing memorable.", "A clean design that people stuck on the fridge.", "The right message in the right mailboxes."], ["People are quoting your mailer back to you at the grocery store.", "A neighbor framed it. Seriously.", "It was so good the paper wrote about the mailer itself.", "Volunteers say people at the door bring it up first."]], "radio": [["It ran at 3 a.m. between farm reports.", "The station read the wrong phone number on air.", "A shock jock mocked your ad right after it played.", "It ran during a big game, and nobody heard it.", "The audio was so quiet people turned it up for the next ad.", "Your ad aired right after your opponent’s, and theirs was better."], ["It ran in drive time. People heard it.", "Solid reach with commuters.", "Some listeners remembered the jingle.", "It aired on the right shows."], ["The morning host riffed on your ad for five minutes. Free airtime.", "People are humming your jingle at work.", "Listeners called in to the talk show about it.", "A podcast replayed it as an example of how to do it right."]], "tv": [["It aired the same night as a huge breaking news story.", "The station ran it with the wrong audio track.", "A cable glitch cut it off halfway through.", "It ran during a cooking show for an audience of eleven.", "Your opponent’s ad ran right after with a direct rebuttal.", "The production looked low-budget, and people noticed."], ["Good placement during the evening news.", "People saw it. Some talked about it.", "A clean, solid spot. It did the job.", "It reached the people who actually vote."], ["It ran during the playoff game and everyone saw it.", "The local news covered your ad as a story.", "People recognize you at the coffee shop now.", "Your ad’s closing line became a local catchphrase."]]};
const MEDIA={mail:{n:'Mailers',cost:500,reach:5,ic:'act-mailers'},radio:{n:'Radio',cost:1200,reach:8,ic:'act-radio'},tv:{n:'TV',cost:3000,reach:15,ic:'act-tv'}};
const MSGN={pos:'Positive',contrast:'Contrast',attack:'Attack'};
const ADHINT={pos:'Positive ads lift you without touching your opponent.',contrast:'Contrast ads compare your record with theirs. A middle path.',attack:'Attack ads hit hard but cost integrity, and your opponent may answer.'};
const JOBS=[{k:'canvass',n:'Canvassing',d:'Name recognition and approval'},{k:'phone',n:'Phone banking',d:'Small-donor money'},{k:'lit',n:'Lit drops and yard signs',d:'Cheap name recognition, best late in the race'},{k:'events',n:'Event staff',d:'Better town halls'},{k:'recruit',n:'Recruiting',d:'Bring in friends'}];
const GEN=[{id:'w',n:'Woman'},{id:'m',n:'Man'},{id:'n',n:'Nonbinary'}];
const CAND={m:'char-candidate',w:'char-candidate-woman',n:'char-candidate-nb'};
const PR={w:'her',m:'him',n:'them'};
const RSTART={council:'2027-07-12',mayor:'2029-07-16',house:'2029-07-16',congress:'2032-06-15',governor:'2034-06-06',senate:'2034-06-06',nomination:'2040-01-17',president:'2040-07-31',reelect:'2044-08-30'};
const EX={
a1:['Freedom of speech, religion and the press, plus the right to assemble and petition the government.','Government can set more limits, for example on protests, ads or hateful speech.','Government should almost never limit speech, worship or the press.','Rallies, press questions and protest permits.'],
a2:['The right to keep and bear arms.','Supports more gun laws: background checks, permits, limits on some weapons.','Opposes most limits on owning and carrying guns.','The gun shop ribbon-cutting and public safety.'],
a4:['Protection from unreasonable searches and seizures by the government.','Police can search with less evidence when safety is at stake.','Police need a warrant for nearly everything, including phones and data.','The police budget hearing and public safety.'],
a5:['Due process, the right not to testify against yourself, no double jeopardy, and fair payment when government takes property.','Fewer limits on investigations and on taking land for public projects.','Strong protections for suspects and property owners.','Development fights and public safety.'],
a6:['In a criminal case: a speedy public trial, an impartial jury, a lawyer, and the right to face witnesses.','Courts can move slower or trim procedures to manage caseloads.','Fund public defenders and protect every trial right.','Court and public safety cards.'],
a7:['A jury trial in many civil lawsuits, such as disputes over money or injuries.','Comfortable with arbitration and limits on lawsuits.','Keep juries for civil cases and limit forced arbitration.','Business and lawsuit cards.'],
a8:['No excessive bail or fines, and no cruel and unusual punishment.','Tougher sentences and higher bail are acceptable.','Limit harsh sentences, cash bail and steep fines.','Public safety and jail cards.'],
a9:['People have rights beyond the ones the Constitution lists.','Rights should be limited to what the text spells out.','Courts should recognize unlisted rights, such as privacy.','Privacy and personal-freedom cards.'],
a10:['Powers not given to the federal government belong to the states or the people.','National rules should usually win over state and local ones.','States and cities should decide most things for themselves.','State-versus-federal fights and local control.'],
a14:['Equal protection of the laws and due process from state governments, plus birthright citizenship.','A narrower reading, with fewer federal requirements on states.','A broad reading, with strong guarantees of equal treatment.','Civil rights and equality cards.'],
safety:['Programs that help people with food, housing, income and job loss.','Smaller programs, with more reliance on charities and families.','Bigger programs paid for by government.','The food bank and the homeless camp.'],
abort:['Laws on when and how abortion is allowed.','More restrictions on abortion.','Fewer restrictions on abortion.','The dueling rallies.'],
tax:['How much government collects, and how much it spends on services.','Lower taxes and fewer services.','Higher taxes for more services.','The parks levy.'],
health:['Who pays for health care and who runs it.','Private insurance and market competition.','Government-run or government-paid care.','The clinic closing.'],
immig:['How many people can move here, and how newcomers are treated.','Tighter limits and stricter enforcement.','More open, with more help for newcomers.','The welcome center.'],
police:['Police funding and how public safety is handled.','Shift money to mental health, social services and reform.','More officers and bigger budgets.','The police budget and the homeless camp.'],
climate:['How hard government should push to cut emissions.','Light rules that protect costs and jobs.','Aggressive action, even at a higher cost.','Electric buses.']};

// Event cards. Each choice: t text, s small note, fx effects.
const CARDS=[
{id:'cornd',lv:'nat',only:'nomination',tag:'Iowa',art:'state-iowa',h:'Pork chop on a stick',p:'Forty cameras are waiting for you to eat a pork chop on a stick. You have a very white shirt on.',c:[
 {t:'Go all in, hands and face',s:'Iowa loves it, and the internet has the photo',fx:{rec:4,party:1,cred:-2}},
 {t:'Ask for a fork',s:'The fork becomes the story',fx:{cred:1,rec:2,party:-2}},
 {t:'Skip it and talk about crop insurance',s:'The farmers nod, and the cameras leave',fx:{cred:3,rec:-2}}]},
{id:'diner',lv:'nat',only:'nomination',tag:'New Hampshire',art:'state-newhampshire',h:'The regular at booth four',p:'He’s met every candidate since 1980 and asks the same thing each time: “What will you do that you’ll regret?”',c:[
 {t:'Give him a real answer',s:'The reporter at booth five hears it too',fx:{integ:4,cred:2,party:-1}},
 {t:'“I don’t do regrets.”',s:'It’s a good line, but it’s not an answer',fx:{rec:2,cred:-3}},
 {t:'Buy the whole diner breakfast',s:'It’s popular, and possibly against a rule',fx:{party:2,funds:-9000,integ:-1}}]},
{id:'casino',lv:'nat',only:'nomination',tag:'Nevada',art:'state-nevada',h:'The night shift',p:'Casino workers get off at 3 a.m. Their union wants you there, in person, when the shift ends.',c:[
 {t:'Show up at 3 a.m.',s:'They won’t forget it, and neither will your back',fx:{party:4,vol:4,en:-14}},
 {t:'Send a video',s:'They play it in the break room, on mute',fx:{party:1,cred:-2}},
 {t:'Send your running-mate shortlist instead',s:'It starts a week of gossip',fx:{rec:3,press:-3}}]},
{id:'church',lv:'nat',only:'nomination',tag:'South Carolina',art:'state-southcarolina',h:'Sunday in South Carolina',p:'A pastor gives you four minutes at the pulpit. The last candidate took twenty and people still talk about it.',c:[
 {t:'Take three minutes',s:'You earn respect, and a very short clip',fx:{party:3,cred:2,rec:-1}},
 {t:'Give the full stump speech',s:'You get a great clip and some restless pews',fx:{rec:4,party:-3}},
 {t:'Skip the pulpit, stay for lunch',s:'Three hours of real conversation',fx:{integ:2,party:2,en:-8}}]},
{id:'dropdeal',lv:'nat',only:'nomination',tag:'Backroom',art:'char-partychair',h:'A deal in the hotel bar',p:'A party elder says two rivals will quit and back you if you promise one of them the vice presidency. Today.',c:[
 {t:'Shake on it',s:'It works fast and leaks faster',fx:{party:5,integ:-8}},
 {t:'Promise to “strongly consider” them',s:'Everyone hears something different',fx:{party:2,cred:-3}},
 {t:'Say there won’t be any deals',s:'It’s clean and a little lonely',fx:{integ:5,party:-3}}]},
{id:'rules',lv:'nat',only:'nomination',tag:'Delegates',art:'meter-delegates',h:'The rules committee',p:'A tiny committee can change how forty delegates are counted. Three of its members would like to be ambassadors.',c:[
 {t:'Work the committee hard',s:'It smells a little',fx:{party:3,integ:-4,press:-2}},
 {t:'Demand a public vote',s:'You might lose it, in public',fx:{press:4,integ:2,party:-3}},
 {t:'Ignore it',s:'Your lawyers sigh',fx:{en:3,party:-1}}]},
{id:'elect',lv:'nat',only:'nomination',tag:'Doubts',art:'char-anchor',h:'“Can you actually win?”',p:'A panel of eight people in one tiny studio agrees you’re the most likable candidate who can’t win in November.',c:[
 {t:'Show them the state polls',s:'It’s persuasive, if you like spreadsheets',fx:{cred:3,rec:-1}},
 {t:'“Ask me again after South Carolina.”',s:'It’s bold, and now you have to do it',fx:{party:3,rec:2,cred:-2}},
 {t:'Attack the panel',s:'Your crowd roars, and the studio sulks',fx:{party:3,press:-5}}]},
{id:'oldvote',lv:'nat',only:'nomination',tag:'Oppo',art:'card-leakfolder',h:'Something you said on the city council',p:'A rival found video of you from your first council meeting calling the federal government “a building full of forms.”',c:[
 {t:'Own it: “Was I wrong?”',s:'You get laughs, and a week of clips',fx:{I:3,rec:3,party:-2}},
 {t:'Apologize to federal workers',s:'It’s decent, but a little stiff',fx:{party:2,integ:1,rec:-1}},
 {t:'Say it’s out of context',s:'The whole meeting is online',fx:{cred:-4,party:1}}]},
{id:'smalld',lv:'nat',tag:'Money',art:'card-phone',h:'Five dollars at a time',p:'Your fundraising emails work better when they sound desperate. The next draft says “We’re FINISHED unless you act by midnight.”',c:[
 {t:'Send it',s:'Money pours in, and dignity pours out',fx:{funds:140000,integ:-5}},
 {t:'Send an honest one',s:'It raises half as much',fx:{funds:60000,integ:3,en:-2}},
 {t:'Stop the emails for a week',s:'Your aunt writes to thank you',fx:{press:2,I:2,funds:-40000}}]},
{id:'bus2',lv:'nat',tag:'Staff',art:'act-swing',h:'The press bus breaks down',p:'Thirty reporters are stranded at a truck stop with no signal. Your bus has empty seats.',c:[
 {t:'Give them all a ride',s:'Ninety minutes of questions you can’t escape',fx:{press:6,en:-8}},
 {t:'Send pizza and wave',s:'They file stories about the pizza',fx:{press:2,funds:-2000}},
 {t:'Keep driving',s:'You make your rally on time',fx:{party:2,press:-6}}]},
{id:'sosig',lv:'nat',tag:'Security',art:'card-secretservice',h:'You have agents now',p:'The Secret Service picked your code name. You wanted “Falcon.” You got “Casserole.”',c:[
 {t:'Embrace it',s:'Casserole merchandise sells out',fx:{rec:3,funds:50000,cred:-2}},
 {t:'Ask for a new one',s:'They say no, and tell everyone you asked',fx:{en:1,press:-2,rec:1}},
 {t:'Never mention it',s:'It leaks in a month, and you look discreet',fx:{cred:2,rec:-1}}]},
{id:'expres',lv:'nat',tag:'Endorsement',art:'char-president',h:'The former president calls',p:'President Warren Tate wants to campaign with you. Half the country loves him. The other half has bumper stickers about it.',c:[
 {t:'Bring him everywhere',s:'Huge crowds on both sides of the fence',fx:{party:5,I:-3,rec:2}},
 {t:'One quiet joint event',s:'Nobody’s thrilled',fx:{party:2,I:-1,rec:1}},
 {t:'Thank him and decline',s:'He takes calls from reporters',fx:{I:3,party:-4}}]},
{id:'medrec',lv:'nat',tag:'Press',art:'card-sick',h:'Release your medical records?',p:'Reporters want them. Your doctor’s handwriting makes one line look like “possible goat.”',c:[
 {t:'Release everything',s:'You get goat questions for two days',fx:{integ:4,cred:2,rec:1,en:-4}},
 {t:'Release a one-page letter',s:'“Excellent health,” says the letter',fx:{cred:-1,en:2}},
 {t:'Refuse',s:'Now everyone’s curious',fx:{party:1,press:-4,cred:-2}}]},
{id:'plane2',lv:'nat',tag:'Travel',art:'card-plane',h:'Two cities, one night',p:'You can make a packed arena in one state or a small town hall in another. Not both.',c:[
 {t:'The arena',s:'It’s loud, and it’s on every channel',fx:{party:4,rec:2,I:-1}},
 {t:'The town hall',s:'You get two hundred people and one great question',fx:{I:3,cred:2,rec:-2}},
 {t:'Try both anyway',s:'You take the plane, the bus, and then the other bus',fx:{party:2,I:2,en:-18}}]},
{id:'comedy',lv:'nat',tag:'TV',art:'act-cable',h:'The late-night sketch',p:'A comedy show’s impression of you is better than you are. They want you to walk on during it.',c:[
 {t:'Do it, and let them win',s:'The clip runs all week',fx:{rec:5,I:2,cred:-3}},
 {t:'Send a sour statement',s:'It becomes next week’s sketch',fx:{cred:1,press:-4,rec:2}},
 {t:'Decline with a joke',s:'Fine. Forgettable.',fx:{press:1,rec:-2}}]},
{id:'convdel',lv:'nat',only:'president',tag:'Transition',art:'card-secretservice',h:'Your first intelligence briefing',p:'A quiet man hands you a folder about a crisis nobody knows exists. An hour later a reporter asks about that exact country.',c:[
 {t:'Say you can’t discuss it',s:'It’s true, but it sounds like dodging',fx:{integ:3,cred:2,press:-3}},
 {t:'Hint that you know something',s:'The quiet man closes the folder',fx:{rec:3,cred:-5}},
 {t:'Change the subject to jobs',s:'It works fine',fx:{I:1,press:-1}}]},
{id:'swinger',lv:'nat',only:'president',tag:'Swing state',art:'state-pennsylvania',h:'The mill or the river',p:'A Pennsylvania steel town wants its mill reopened. The town downstream wants the river left alone.',c:[
 {t:'Back the mill',s:'You get four hundred jobs and a lawsuit',fx:{R:3,I:2,D:-3}},
 {t:'Back the river',s:'The union cancels your event',fx:{D:3,R:-3,cred:1}},
 {t:'Promise a cleaner mill',s:'It costs more, and the engineers squint at it',fx:{I:3,cred:-2}}]},
{id:'autos',lv:'nat',only:'president',tag:'Swing state',art:'state-michigan',h:'Shift change in Michigan',p:'Auto workers are on strike. The company’s CEO is a donor. Both invited you on Tuesday.',c:[
 {t:'Walk the picket line',s:'The CEO wants his check back',fx:{D:3,vol:3,funds:-120000}},
 {t:'Tour the plant',s:'Workers watch you go in',fx:{R:3,funds:100000,D:-3}},
 {t:'Offer to host talks',s:'Both sides complain equally',fx:{I:4,cred:1,en:-8,party:-1}}]},
{id:'dairy',lv:'nat',only:'president',tag:'Swing state',art:'state-wisconsin',h:'You called it “fake cheese”',p:'A hot microphone in Wisconsin caught you describing a beloved local cheese as “basically plastic.”',c:[
 {t:'Eat a pound of it on live TV',s:'Wisconsin forgives. Your stomach doesn’t',fx:{I:3,rec:2,en:-8}},
 {t:'Apologize in writing',s:'A framed copy hangs in a cheese shop',fx:{I:1,rec:-1}},
 {t:'Stand by it',s:'It’s oddly popular outside Wisconsin',fx:{cred:3,I:-4}}]},
{id:'heat',lv:'nat',only:'president',tag:'Swing state',art:'state-arizona',h:'118 degrees in Phoenix',p:'Your outdoor rally is in an hour. It’s 118 degrees, and 9,000 people are already in line.',c:[
 {t:'Move it inside, where only half will fit',s:'It’s safe, but 4,000 people go home mad',fx:{integ:3,cred:2,party:-3}},
 {t:'Cut it to ten minutes with ice trucks',s:'That’s expensive ice',fx:{party:2,funds:-60000,rec:2}},
 {t:'Go ahead as planned',s:'Eleven people faint on camera',fx:{party:3,press:-6,cred:-3}}]},
{id:'peach',lv:'nat',only:'president',tag:'Swing state',art:'state-georgia',h:'Lines around the block',p:'Early voting in Georgia has a five-hour wait in some neighborhoods and none in others.',c:[
 {t:'Send water and folding chairs',s:'It’s helpful, and the lawyers check the rules',fx:{integ:3,vol:2,funds:-70000}},
 {t:'File a lawsuit',s:'It’s slow, loud and maybe right',fx:{party:4,funds:-90000,I:-1}},
 {t:'Tell people to stay in line',s:'It’s free. It’s also five hours',fx:{rec:1,cred:1,party:-2}}]},
{id:'hurr',lv:'nat',only:'president',tag:'Swing state',art:'state-northcarolina',h:'A hurricane is coming',p:'A storm is headed for North Carolina two days before your biggest rally there. Your opponent already canceled his.',c:[
 {t:'Cancel and use the bus for supplies',s:'There’s no speech, but it’s real help',fx:{integ:4,I:3,party:-2}},
 {t:'Move the rally inland',s:'It looks a little hungry',fx:{party:3,I:-3}},
 {t:'Fly in after it passes',s:'It’s good, if you don’t block the road',fx:{rec:3,en:-10,press:-1}}]},
{id:'third',lv:'nat',only:'president',tag:'Surprise',art:'char-rival-nat3',h:'A third name on the ballot',p:'Radio host Buck Tolliver is running as an independent. He’s at 6%, and most of it used to be yours.',c:[
 {t:'Invite him to talk',s:'He brings a live microphone',fx:{I:3,party:-3}},
 {t:'Ignore him',s:'He has a three-hour daily show',fx:{en:2,I:-2}},
 {t:'Mock him',s:'His listeners take it personally',fx:{party:3,I:-3}}]},
{id:'octs',lv:'nat',only:'president',tag:'October surprise',art:'card-subpoena',h:'The October envelope',p:'Someone mailed every newsroom a document about your first campaign manager’s taxes. It’s half true.',c:[
 {t:'Explain the true half',s:'A painful Tuesday, then a quieter Wednesday',fx:{integ:4,press:3,I:-2}},
 {t:'Deny all of it',s:'It works until someone checks the true half',fx:{party:2,integ:-7}},
 {t:'Drop your own envelope',s:'Now there are two',fx:{opp:-4,integ:-6,press:-2}}]},
{id:'transq',lv:'nat',only:'president',tag:'Promise',art:'card-oath',h:'“Will you accept the result?”',p:'It’s the last question of the interview. Your lawyers told you to say “it depends.”',c:[
 {t:'“Yes. Win or lose.”',s:'Some of your side wanted a fight',fx:{integ:6,I:3,party:-3}},
 {t:'“If it’s fair.”',s:'Everyone hears what they want to hear',fx:{party:2,cred:-2,press:-2}},
 {t:'Take off the mic and leave',s:'The empty chair gets airtime',fx:{party:3,press:-6,I:-3}}]},
{id:'record1',lv:'nat',only:'reelect',tag:'Your record',art:'race-president',h:'“Are you better off?”',p:'Dominic Calder ends every speech with the same six words: “Are you better off? Be honest.”',c:[
 {t:'Answer with numbers',s:'It’s true and dry, and there’s a chart',fx:{cred:4,rec:-1,I:1}},
 {t:'Answer with one family’s story',s:'It’s moving, until someone finds another family',fx:{I:3,cred:-2}},
 {t:'Ask what he’d have done',s:'He has an answer. It’s long.',fx:{party:3,opp:1}}]},
{id:'rosegar',lv:'nat',only:'reelect',tag:'Strategy',art:'race-cabinet',h:'Campaign or govern?',p:'Your chief of staff says to stay at the White House and look presidential. Your campaign wants you in Ohio by lunch.',c:[
 {t:'Stay and look presidential',s:'You get great photos, but quiet field offices',fx:{cred:4,party:-3}},
 {t:'Get on the plane',s:'The crowds love it, but your desk piles up',fx:{party:4,en:-10,cred:-1}}]},
{id:'aide',lv:'nat',only:'reelect',tag:'Leak',art:'card-memoir',h:'A former aide wrote a book',p:'Chapter one says you once fell asleep in a briefing. Chapter nine says you were right to.',c:[
 {t:'Buy a copy and get it signed',s:'Disarming',fx:{I:3,rec:1,party:-1}},
 {t:'Sue',s:'Sales triple',fx:{party:2,press:-4}},
 {t:'Release the briefing. It was dull.',s:'It’s funny, but someone objects to the release',fx:{integ:3,press:2,cred:-3}}]},
{id:'crisisr',lv:'nat',only:'reelect',tag:'October',art:'card-economy',h:'Bad numbers on a Friday',p:'The last jobs report before the election is bad. It comes out tomorrow. You have it tonight.',c:[
 {t:'Get ahead of it and explain it',s:'You break your own bad news',fx:{integ:5,press:2,I:-2}},
 {t:'Say nothing and hope for a big game',s:'It’s a big game, but not that big',fx:{en:3,cred:-3}},
 {t:'Blame Congress',s:'It’s half true and very useful',fx:{party:3,cred:-2,I:-1}}]},

{id:'coastport',lv:'fed',sw:1,tag:'Region',art:'region-coast',h:'The harbor is filling with sand',p:'A fishing town on the coast can\u2019t get its boats out. Dredging the harbor costs $6 million and helps 400 people.',c:[
 {t:'Promise the money',s:'The coast loves you, and the valley asks why',fx:{I:2,rec:2,cred:-2}},
 {t:'Explain why it can\u2019t be done this year',s:'It’s honest and unpopular',fx:{cred:3,integ:2,I:-2}},
 {t:'Go out on a boat with the crews',s:'You get great photos, but give no answer',fx:{rec:4,en:-8}}]},
{id:'eastwest',lv:'fed',sw:1,tag:'Region',art:'region-eastern',h:'\u201cPortland doesn\u2019t know we exist\u201d',p:'Five eastern counties vote to ask about joining Idaho. A radio host there wants to know if you take them seriously.',c:[
 {t:'Drive out and hold an open mic night',s:'It’s nine hours round trip',fx:{R:3,cred:2,en:-10}},
 {t:'Say Oregon stays whole, period',s:'It’s clear, and they hear a no',fx:{D:2,I:1,R:-3}},
 {t:'Promise a rural affairs office',s:'It sounds like a committee',fx:{R:1,I:1,cred:-2}}]},
{id:'timberb',lv:'fed',sw:1,tag:'Issue',art:'region-southern',h:'The last mill in the county',p:'A southern Oregon mill will close unless it can log a stand of old trees that hikers love.',c:[
 {t:'Save the mill',s:'You save 140 jobs and anger a lot of hikers',fx:{R:3,I:1,D:-3}},
 {t:'Save the trees',s:'The town will remember',fx:{D:3,R:-3,press:1}},
 {t:'Broker a smaller cut',s:'It takes half a day next week',fx:{I:3,cred:1,party:-1},h:1}]},
{id:'ptown',lv:'fed',sw:1,tag:'Region',art:'region-portland',h:'Downtown is empty',p:'Portland business owners walk you past nine boarded storefronts and ask what you\u2019d do in your first month.',c:[
 {t:'More police and faster cleanup',s:'The owners nod, but the activists don\u2019t',fx:{R:2,I:2,D:-2}},
 {t:'Treatment beds and housing first',s:'It’s slower, and the owners want it now',fx:{D:3,I:-1,R:-1}},
 {t:'Ask for six months to study it',s:'They\u2019ve heard that before',fx:{en:2,cred:-3}}]},
{id:'statefair',lv:'fed',sw:1,tag:'Events',art:'act-rally',h:'The State Fair butter sculpture',p:'The State Fair carved your head in butter. It\u2019s melting, and there\u2019s a camera on it.',c:[
 {t:'Pose with it, dripping and all',s:'Everyone sees it',fx:{rec:5,I:1,cred:-2}},
 {t:'Buy the 4-H kids lunch instead',s:'It’s sweet, and nobody films it',fx:{R:1,integ:2,funds:-900}},
 {t:'Skip the fair',s:'It’s cooler and quieter there',fx:{en:4,rec:-2,R:-1}}]},
{id:'countymap',lv:'fed',sw:1,tag:'Strategy',art:'map-oregon',h:'All 36 counties',p:'A reporter bets you can\u2019t visit every county before Election Day. Your staff hopes you\u2019ll say no.',c:[
 {t:'Take the bet',s:'It costs a full day next week',fx:{rec:4,R:2,I:2,en:-12,fam:-4},h:2},
 {t:'Laugh it off',s:'The reporter writes about it anyway',fx:{en:2,press:-2}},
 {t:'Promise to visit them after you win',s:'It’s a promise for later',fx:{party:1,cred:-2}}]},
{id:'oldfriend',lv:'fed',sw:1,tag:'Past',art:'card-leakfolder',h:'Someone from your council days',p:'A former council aide is shopping a story that you took credit for her work on the budget.',c:[
 {t:'Call her and credit her publicly',s:'It was partly true',fx:{integ:5,press:1,cred:-2}},
 {t:'Offer her a campaign job',s:'The story goes away, for a while',fx:{press:2,integ:-5,funds:-3000}},
 {t:'Deny it',s:'She has emails',fx:{party:1,integ:-6,press:-2}}]},
{id:'unionhall',lv:'fed',sw:1,tag:'Endorsement',art:'char-unionleader',h:'The union wants a promise',p:'The biggest union in the state will endorse you if you pledge never to cross a picket line, including your own caterer\u2019s.',c:[
 {t:'Make the pledge',s:'Volunteers pour in',fx:{D:3,vol:4,R:-2,I:-1}},
 {t:'Say you\u2019ll judge each strike on its own',s:'It’s fair, but it costs you the endorsement',fx:{I:2,cred:2,D:-3}}]},
{id:'chairman',lv:'fed',sw:1,tag:'Party',art:'char-partychair',h:'The party chair has notes',p:'The state party chair will put $30,000 into your race if you drop your most unusual position from your speeches.',c:[
 {t:'Take the money and drop it',s:'People notice what you stop saying',fx:{funds:30000,integ:-5,I:-2}},
 {t:'Keep the speech and lose the check',s:'The chair makes other calls',fx:{integ:4,I:2,party:-3}},
 {t:'Drop it in the cities and keep it in small towns',s:'Somebody always records it',fx:{funds:15000,integ:-7}}]},
{id:'quake',lv:'fed',sw:1,tag:'Crisis',art:'card-economy',h:'The magnitude 5.2',p:'A moderate earthquake cracks a highway bridge near Eugene. Nobody\u2019s hurt, but everyone\u2019s asking about the big one.',c:[
 {t:'Release a bridge repair plan',s:'It’s serious and expensive',fx:{cred:3,press:2,R:-2}},
 {t:'Tour the damage in a hard hat',s:'Everyone else is there too',fx:{rec:3,en:-6}},
 {t:'Blame the people who skipped repairs',s:'It’s true, but tacky this week',fx:{opp:-2,party:1,I:-2}}]},

{id:'vote1',held:1,tag:'Tough vote',art:'act-govern',h:'The budget vote',p:'Your party\u2019s leaders need your vote on a budget that cuts parks and libraries in your own district.',c:[
 {t:'Vote with your party',s:'Leaders remember loyalty',fx:{party:3,I:-2,rec:-1}},
 {t:'Vote with your district',s:'Leaders remember this too',fx:{I:3,party:-3,cred:1}},
 {t:'Skip the vote',s:'Nobody\u2019s happy',fx:{en:2,cred:-3}}]},
{id:'vote2',held:1,tag:'Tough vote',art:'act-govern',h:'The pay raise',p:'A bill would give elected officials, including you, a 12% raise. It passes either way.',c:[
 {t:'Vote no and say so',s:'Your colleagues are annoyed',fx:{I:2,integ:2,party:-2}},
 {t:'Vote yes quietly',s:'It\u2019s public record',fx:{party:2,integ:-2,press:-1}},
 {t:'Vote yes and donate the raise to charity',s:'It’s classy, and a bit showy',fx:{rec:2,integ:1,party:-1}}]},
{id:'vote3',held:1,tag:'Tough vote',art:'act-hearing',h:'Emergency spending',p:'After a flood, there\u2019s a vote on emergency money. Your party wants to load it with unrelated projects.',c:[
 {t:'Vote yes on the whole package',s:'The flood towns get help fast',fx:{app:2,party:2,integ:-2}},
 {t:'Demand a clean bill',s:'Help is delayed a week',fx:{integ:3,I:2,party:-2,app:-1}}]},
{id:'vote4',held:1,tag:'Constituents',art:'act-constituent',h:'The angry letter campaign',p:'Your office got 2,000 identical form letters about a bill you haven\u2019t read yet.',c:[
 {t:'Read the bill and answer every letter',s:'It takes half a day next week',fx:{I:2,cred:2,en:-4},h:1},
 {t:'Send a form reply',s:'It’s fast and forgettable',fx:{en:2,rec:-1}},
 {t:'Vote the way the letters ask',s:'It’s easy, but you never read it',fx:{app:1,cred:-2}}]},

{id:'dogpark',lv:'loc',tag:'Issue',art:'house',h:'The off-leash dog park fight',p:'Half the neighborhood wants an off-leash dog park in the empty lot. The other half wants to sleep past 6 a.m.',c:[
 {t:'Back the dog park',s:'Dog owners vote',fx:{I:2,rec:2,party:-1}},
 {t:'Side with the neighbors who hate barking',s:'They’re quiet, older and reliable voters',fx:{R:2,rec:1,I:-1}},
 {t:'Propose a six-month study',s:'Nobody loves a study',fx:{en:2,cred:-2}}]},
{id:'teachq',lv:'loc',tag:'Endorsement',art:'card-endorsement',h:'The forty-question survey',p:'The teachers union sends a forty-question survey. Their endorsement depends on it, and it\u2019s due Friday.',c:[
 {t:'Answer every question honestly',s:'It costs half a day next week',fx:{D:3,R:-2,en:-6},h:1},
 {t:'Skip it',s:'They notice who skips',fx:{D:-3,R:1,en:3}},
 {t:'Have staff copy last cycle\u2019s winning answers',s:'It’s fast, but someone might compare them',fx:{D:2,integ:-6}}]},
{id:'mega',lv:'loc',tag:'Invitation',art:'mic',h:'Sunday at the big church',p:'The pastor of the biggest church in town invites you to say a few words at Sunday service.',c:[
 {t:'Accept and talk about faith and family',s:'A big crowd and a clear message',fx:{R:3,rec:3,D:-2,en:-4}},
 {t:'Decline politely',s:'Some members take it personally',fx:{R:-2,integ:1,en:2}},
 {t:'Accept, but only talk about potholes',s:'It’s safe, but a little awkward',fx:{R:1,rec:2,cred:-1,en:-4}}]},
{id:'wind',lv:'loc',tag:'Crisis',art:'card-flood',h:'The windstorm',p:'A windstorm knocks out power to half the district overnight. Trees are down everywhere.',c:[
 {t:'Help the crews clear branches',s:'You get great photos and a sore back',fx:{rec:4,app:2,en:-10,fam:-3}},
 {t:'Post updates online all night',s:'It’s useful, but exhausting',fx:{I:2,press:1,en:-6}},
 {t:'Stay home with your family',s:'It isn\u2019t your job yet',fx:{fam:5,en:3,app:-2,press:-1}}]},
{id:'signs',lv:'loc',tag:'Dirty tricks',art:'boom',h:'Your yard signs keep vanishing',p:'Forty of your yard signs disappeared this week, all from the same two streets.',c:[
 {t:'Blame your opponent\u2019s campaign publicly',s:'No proof',fx:{party:2,opp:-1,press:-3,integ:-3}},
 {t:'Put up a trail camera',s:'It costs a little and might catch someone',fx:{funds:-200,en:-2,rec:1}},
 {t:'Shrug and reprint them',s:'It’s classy and expensive',fx:{funds:-600,integ:1}}]},
{id:'neighbor',lv:'loc',tag:'Neighbors',art:'house',h:'The sign next door',p:'Your next-door neighbor just put up a big sign for your opponent.',c:[
 {t:'Bring over cookies and introduce yourself',s:'It takes an evening',fx:{I:2,fam:1,en:-3}},
 {t:'Put up a bigger sign',s:'The street notices',fx:{party:2,I:-1,fam:-1}},
 {t:'Ignore it',s:'It’s awkward every morning',fx:{en:1,rec:-1}}]},
{id:'printer',lv:'loc',tag:'Money',art:'card-money',h:'The printer wants to be paid',p:'The print shop says you owe $1,800 for mailers. You think they printed the wrong address on half of them.',c:[
 {t:'Pay it in full',s:'It keeps the peace',fx:{funds:-1800,integ:2}},
 {t:'Negotiate it down',s:'It takes a few hours and ends fairly',fx:{funds:-900,en:-3,integ:1}},
 {t:'Stall until after Election Day',s:'It’s one less headache this week, but small business owners talk',fx:{integ:-5,press:-2,en:2}}]},
{id:'camp',lv:'loc',tag:'Issue',art:'house',h:'The camp by the river',p:'A homeless camp along the river has doubled since spring. Neighbors want it gone. Advocates want shelter beds.',c:[
 {t:'Push for shelter beds and services',s:'It costs money the city doesn\u2019t have',fx:{D:3,R:-2,cred:-1}},
 {t:'Back a camping ban',s:'It’s popular with homeowners, but hard on the people there',fx:{R:3,I:1,D:-3}},
 {t:'Visit the camp and listen first',s:'It takes a day, and both sides wait',fx:{I:2,cred:1,en:-5,party:-1}}]},
{id:'aptschool',lv:'loc',tag:'Issue',art:'policy-housing',h:'Apartments next to the school',p:'A developer wants to build 200 apartments next to an elementary school. Parents worry about traffic.',c:[
 {t:'Support the apartments',s:'You get housing now, and angry parents',fx:{I:2,D:1,R:-2}},
 {t:'Oppose them',s:'Parents cheer, and renters notice',fx:{R:2,D:-1,I:-1}},
 {t:'Ask for a traffic study first',s:'It sounds like a dodge',fx:{en:2,app:-1,cred:-1}}]},
{id:'parades',lv:'loc',tag:'Events',art:'mic',h:'Two parades, one Saturday',p:'The farmers\u2019 parade and the arts festival parade are on the same morning, across town from each other.',c:[
 {t:'March with the farmers',s:'Tractors and handshakes',fx:{R:2,rec:2,D:-1,en:-6}},
 {t:'March with the arts festival',s:'Drums and glitter',fx:{D:2,rec:2,R:-1,en:-6}},
 {t:'Run between both',s:'You get twice the photos and half the energy',fx:{rec:4,en:-14,fam:-3}}]},
{id:'play',lv:'loc',tag:'Family',art:'house',h:'The school play',p:'Your kid\u2019s school play is the same night as the chamber of commerce dinner.',c:[
 {t:'Go to the play',s:'You’re in the front row, with your phone off',fx:{fam:6,funds:-800,rec:-1}},
 {t:'Go to the dinner',s:'Checks get written',fx:{funds:2000,fam:-6}},
 {t:'Leave each one halfway',s:'Everyone notices you leaving',fx:{fam:2,funds:800,en:-8}}]},
{id:'tiktok',lv:'loc',tag:'Viral',art:'card-hotmic',h:'Your ad got roasted',p:'A local TikToker with 80,000 followers is mocking your campaign ad frame by frame.',c:[
 {t:'Film a reply and laugh along',s:'It could go either way',fx:{rec:5,I:1,cred:-2}},
 {t:'Ask them to take it down',s:'That never works',fx:{rec:2,press:-3}},
 {t:'Ignore it',s:'It fades slowly',fx:{en:1,rec:-1}}]},
{id:'trash',lv:'loc',tag:'Crisis',art:'card-strike',h:'Garbage strike, day five',p:'Trash collectors are on strike over wages and safety. The bins are overflowing and it\u2019s warm out.',c:[
 {t:'Stand with the workers',s:'Unions remember',fx:{D:3,vol:2,R:-2}},
 {t:'Call for temporary crews',s:'You get clean streets and angry unions',fx:{R:2,I:1,D:-3}},
 {t:'Offer to host both sides',s:'It costs you a day',fx:{I:2,cred:2,en:-6,party:-1}}]},
{id:'exmayor',lv:'loc',tag:'Endorsement',art:'card-endorsement',h:'An endorsement with baggage',p:'A popular former mayor wants to endorse you. He also paid an ethics fine three years ago.',c:[
 {t:'Accept it',s:'You get name recognition, and his old headlines',fx:{rec:4,app:2,integ:-3,press:-1}},
 {t:'Decline politely',s:'He won\u2019t forget',fx:{integ:2,rec:-1,party:-1}}]},
{id:'pushpoll',lv:'loc',tag:'Dirty tricks',art:'card-phone',h:'Somebody\u2019s calling for you',p:'Voters report calls \u201cfrom your campaign\u201d asking if they knew your opponent was sued twice. You didn\u2019t pay for them.',c:[
 {t:'Denounce the calls publicly',s:'It’s clean, but it helps your opponent',fx:{integ:4,press:2,opp:1}},
 {t:'Say nothing',s:'The calls keep working',fx:{opp:-2,integ:-4}}]},
{id:'boil',lv:'loc',tag:'Crisis',art:'policy-water',h:'Boil-water notice',p:'The water utility issues a boil-water notice for the whole district. Nobody will say why.',c:[
 {t:'Demand answers at the utility\u2019s office',s:'It’s good TV, and it makes bad blood',fx:{press:2,app:2,en:-4,party:-1}},
 {t:'Hand out bottled water',s:'It costs money, but people remember',fx:{rec:3,funds:-800,en:-6}},
 {t:'Leave it to the officials',s:'It’s sensible and invisible',fx:{integ:1,en:2,rec:-2}}]},
{id:'smoke',lv:'loc',tag:'Weather',art:'card-wildfire',h:'Smoke season',p:'Wildfire smoke turns the sky orange. The air quality index hits 220.',c:[
 {t:'Cancel outdoor events this week',s:'It’s safe and quiet',fx:{en:4,fam:2,rec:-2}},
 {t:'Keep canvassing in masks',s:'Volunteers grumble',fx:{rec:2,en:-8,vol:-2}}]},
{id:'lobby',lv:'fed',nogov:1,tag:'Money',art:'char-lobbyist',h:'A friendly lobbyist',p:'A drug industry lobbyist offers to host a fundraiser in Washington. \u201cNo strings,\u201d he says.',c:[
 {t:'Accept and promise nothing',s:'There are strings anyway',fx:{funds:15000,integ:-2,cred:-2}},
 {t:'Accept and hint you\u2019ll be helpful',s:'You get more money and more trouble',fx:{funds:25000,integ:-8,D:-1}},
 {t:'Decline loudly',s:'Party donors wince',fx:{integ:5,press:2,party:-1}}]},
{id:'cablebait',lv:'fed',tag:'Press',art:'char-anchor',h:'The cable bait',p:'A cable host invites you on, but only if you\u2019ll criticize your own party\u2019s leadership.',c:[
 {t:'Do it',s:'Independents love it, but your party doesn\u2019t',fx:{I:3,rec:4,party:-4}},
 {t:'Turn it down',s:'It’s loyal, but invisible',fx:{party:2,rec:-1}},
 {t:'Go on and dodge the question',s:'It looks evasive on national TV',fx:{rec:2,cred:-3}}]},
{id:'wave',lv:'fed',tag:'National mood',art:'card-wave',h:'A wave is building',p:'National polls show a wave building for the other party this year.',c:[
 {t:'Run toward the middle',s:'Your base grumbles',fx:{I:3,party:-3}},
 {t:'Rally your base harder',s:'You bet on turnout over persuasion',fx:{party:3,I:-2,en:-4}}]},
{id:'hotmic',lv:'fed',tag:'Gaffe',art:'card-hotmic',h:'Caught on a hot mic',p:'A microphone caught you calling a big donor \u201ca walking ATM.\u201d',c:[
 {t:'Apologize to the donor',s:'Money walks anyway',fx:{integ:3,press:1,funds:-2000}},
 {t:'Make a joke out of it',s:'Some people laugh, and some don\u2019t',fx:{rec:3,cred:-2}},
 {t:'Say it was taken out of context',s:'It wasn\u2019t',fx:{party:1,integ:-6,press:-3}}]},
{id:'shutdown',lv:'fed',nogov:1,tag:'National',art:'race-congress',h:'Shutdown talk',p:'Congress may shut down the government next week. Reporters want your take.',c:[
 {t:'Blame the other party loudly',s:'It pleases your base',fx:{party:3,I:-1,press:-1}},
 {t:'Say both parties are failing',s:'Independents nod, and your party frowns',fx:{I:3,party:-2}}]},
{id:'tariff',lv:'fed',tag:'Issue',art:'policy-agriculture',h:'Farmers and tariffs',p:'Valley farmers say new tariffs are killing their export business.',c:[
 {t:'Stand with farmers against the tariffs',s:'It breaks with some of your union allies',fx:{R:2,I:2,D:-1}},
 {t:'Back the tariffs to protect factory jobs',s:'Farm country notices',fx:{D:1,R:1,I:-2}},
 {t:'Promise a farm aid bill',s:'It sounds good, but it costs money nobody has',fx:{R:1,I:1,cred:-2}}]},
{id:'vawait',lv:'fed',nogov:1,tag:'Issue',art:'policy-veterans',h:'The VA waitlist',p:'Veterans at the Bend VA clinic wait an average of 47 days for an appointment.',c:[
 {t:'Visit the clinic and make it a theme',s:'It takes a day of travel',fx:{rec:3,I:2,en:-6}},
 {t:'Release a costed plan',s:'It’s wonky, credible and ignored by TV',fx:{cred:3,press:2,rec:-1,en:-4}},
 {t:'Promise to fix it on day one',s:'Nobody believes day-one promises',fx:{app:2,cred:-3}}]},
{id:'superpac',lv:'fed',tag:'Money',art:'card-pac',h:'A super PAC wants to help',p:'A super PAC you\u2019ve never heard of plans $400,000 in ads attacking your opponent.',c:[
 {t:'Say nothing and let it run',s:'You can\u2019t control the ads',fx:{opp:-3,integ:-4,I:-1}},
 {t:'Denounce outside money',s:'The ads run anyway, but smaller',fx:{integ:5,I:2,opp:-1,party:-1}}]},
{id:'hecklers',lv:'fed',tag:'Rally',art:'card-protest',h:'Protesters at your rally',p:'A dozen protesters start chanting during your speech.',c:[
 {t:'Invite one of them on stage',s:'It’s risky and memorable',fx:{I:3,cred:2,press:2,en:-4,party:-1}},
 {t:'Have security walk them out',s:'Bad video',fx:{party:2,press:-3,I:-1}},
 {t:'Talk over them',s:'Nobody hears either side',fx:{rec:1,cred:-1}}]},
{id:'memo',lv:'fed',tag:'Opportunity',art:'card-leakfolder',h:'Your opponent\u2019s memo',p:'An anonymous email contains your opponent\u2019s internal strategy memo.',c:[
 {t:'Use what\u2019s in it',s:'It works, but these things always get out',fx:{opp:-4,integ:-6,press:-2}},
 {t:'Send it back unread',s:'It\u2019s classy, but they\u2019ll keep their edge',fx:{integ:6,press:2,opp:1}},
 {t:'Leak it to a reporter anonymously',s:'Dirty',fx:{opp:-3,integ:-10},dirty:1}]},
{id:'bendfire',lv:'fed',tag:'Crisis',art:'card-wildfire',h:'Fire near Bend',p:'A wildfire forces evacuations west of Bend.',c:[
 {t:'Drive over with relief supplies',s:'It costs money and two days',fx:{rec:4,R:2,funds:-3000,en:-8}},
 {t:'Stay away so you\u2019re not a distraction',s:'It’s responsible, but invisible',fx:{integ:2,press:1,rec:-2}},
 {t:'Call for federal disaster aid',s:'Your party\u2019s budget hawks object',fx:{I:2,cred:1,party:-1}}]},
{id:'comp',tag:'Scandal',art:'newspaper',h:'The workers\u2019 comp memo',p:'A leaked memo from Timberline Mutual, the insurer that covers workers\u2019 comp for most employers in the state, shows adjusters earned bonuses for closing injured workers\u2019 claims fast. The same quarter, executives held a retreat at a coast resort. Timberline\u2019s PAC gave $1,000 to your campaign last spring.',c:[
 {t:'Call for an independent audit',s:'Workers cheer, and insurers don\u2019t forget',fx:{D:3,I:3,R:-1,press:3,en:-5}},
 {t:'Return the $1,000 and say why',s:'You have clean hands and a lighter wallet',fx:{funds:-1000,integ:6,I:2,press:2}},
 {t:'\u201cThe system works for most people\u201d',s:'Businesses like it, but workers don\u2019t',fx:{R:3,D:-3,I:-2,integ:-4,press:-2}},
 {t:'\u201cThat\u2019s a state issue, not a city one\u201d',s:'It’s technically true, but it sounds like a dodge',fx:{cred:-2,integ:-2,en:2}}]},
{id:'dev',tag:'Donor',art:'house',h:'A developer wants a friend',p:'Brightline Homes offers $5,000 if you go easy on the Ward 2 rezoning fight.',c:[
 {t:'Take the money',s:'Your funds go up, and your integrity goes down',fx:{funds:5000,integ:-12,app:-1}},
 {t:'Turn it down',s:'You’re clean, but broke',fx:{integ:5,app:1,opp:2}},
 {t:'Take it, and tell reporters you refused',s:'It’s a big lie for big money',fx:{funds:5000,integ:-22,app:2}}]},
{id:'tix',tag:'Press',art:'mic',h:'About those parking tickets',p:'A Statesman reporter found $340 in unpaid parking tickets from 2019 with your name on them.',c:[
 {t:'"Guilty. I paid them this morning."',s:'It’s a small hit, but an honest one',fx:{app:-2,integ:5,funds:-340,press:3}},
 {t:'"Those aren\u2019t mine."',s:'They are yours',fx:{integ:-12,app:1,press:-4}}]},
{id:'pot',tag:'Crisis',art:'cone',h:'The pothole that ate a Prius',p:'A sinkhole-sized pothole on Commercial Street swallows a car on live TV.',c:[
 {t:'Show up with a shovel',s:'It’s a great photo op',fx:{rec:5,app:2,en:-5,press:2}},
 {t:'Blame the city manager',s:'Your base likes a villain',fx:{party:3,other:-2}},
 {t:'Promise every pothole fixed in 90 days',s:'You can\u2019t deliver that',fx:{app:5,integ:-8,cred:-3}}]},
{id:'atk1',tag:'Attack',art:'boom',h:'Pruitt swings first',p:'Dale Pruitt tells the paper you "have never signed the front of a paycheck."',c:[
 {t:'Ignore it',s:'It lingers for a while',fx:{app:-2,en:3}},
 {t:'Rebut with your record',s:'It’s solid, if it’s true',fx:{app:2,en:-4}},
 {t:'Counterattack: his store failed inspection',s:'Your party cheers',fx:{party:3,other:-2,opp:-3,integ:-2}},
 {t:'Claim you ran a 40-person company',s:'You ran a lemonade stand',fx:{opp:-4,integ:-14,app:2}}]},
{id:'slate',tag:'Party',art:'flag',h:'Join the slate?',p:'The county party chair wants you to endorse their whole slate of candidates.',c:[
 {t:'Endorse the slate',s:'Your party is happier, and the other side isn’t',fx:{party:7,other:-4,cred:2}},
 {t:'Stay independent',s:'It annoys the chair',fx:{party:-4,other:5}}]},
{id:'brew',tag:'Donor',art:'mug',h:'Pints for the candidate',p:'A local brewery offers to host a fundraiser night.',c:[
 {t:'Book it',s:'You get money and buzz',fx:{funds:1500,rec:3,en:-5}},
 {t:'Book it, and keep the bar tab off the books',s:'That’s an unreported donation',fx:{funds:3200,integ:-10}}]},
{id:'deb',off:1,tag:'Debate',art:'mic',h:'Neighborhood debate night',p:'The Ward 2 neighborhood association invites both candidates to a debate.',c:[
 {t:'Prep hard and show up',s:'It uses some of your energy',fx:{app:4,rec:3,en:-12,press:2}},
 {t:'Skip it',s:'They’ll take a photo of your empty chair',fx:{app:-4,opp:2,en:6,press:-2}}]},
{id:'union',tag:'Endorsement',art:'flag',h:'The union wants a promise',p:'Electricians Local 280 will endorse you if you back their city contract.',c:[
 {t:'Promise your support',s:'You get volunteers, but the other side notices',fx:{party:4,vol:5,other:-3,cred:2}},
 {t:'Stay noncommittal',s:'No endorsement',fx:{party:-1,app:1}}]},
{id:'viral',tag:'Viral',art:'phone',h:'You said it wrong',p:'On TV you mispronounce Willamette. The clip has 200,000 views.',c:[
 {t:'Laugh it off on video',s:'People like a good sport',fx:{rec:6,app:2,press:2,en:-3,party:-1,cred:-3}},
 {t:'Blame the teleprompter',s:'There was no teleprompter',fx:{rec:3,integ:-6,cred:-6}}]},
{id:'camp2',tag:'Issue',art:'cone',h:'The camp under the bridge',p:'Residents demand the city clear a homeless camp near Riverfront Park.',c:[
 {t:'Back the sweep',s:'',fx:{},pos:['police',1]},
 {t:'Oppose the sweep',s:'',fx:{},pos:['police',-1]},
 {t:'Push for 50 shelter beds first',s:'Middle ground',fx:{app:3,party:1,other:1,en:-6}}]},
{id:'pac',tag:'Money',art:'money',h:'A PAC with a cute name',p:'"Citizens for Freedom and Puppies" wants to run ads for you. Nobody knows who funds it.',c:[
 {t:'Let them',s:'The ads are free, but it smells shady',fx:{rec:8,opp:-2,integ:-7}},
 {t:'Ask them to stop',s:'Clean hands',fx:{integ:4,party:-2}}]},
{id:'coord',tag:'Staff',art:'phone',h:'Your volunteer lead quits',p:'Your volunteer coordinator got a paying job across town.',c:[
 {t:'Pay someone $800',s:'It keeps the machine running',fx:{funds:-800,vol:2}},
 {t:'Run it yourself',s:'Volunteers drift off',fx:{vol:-2,en:-8,rec:1}}]},
{id:'rumor',tag:'Rumor',art:'boom',h:'Pruitt\u2019s nephew',p:'A tipster says Pruitt\u2019s nephew got a city paving contract without a bid.',c:[
 {t:'Leak it today',s:'It might not be true',fx:{opp:-5,integ:-6},risk:.4,dirty:1},
 {t:'Request the documents first',s:'It’s slower and safer',fx:{integ:3,opp:-2,en:-4}},
 {t:'Leave it alone',s:'',fx:{en:2,party:-1}}]},
{id:'favor',tag:'Favor',art:'flag',h:'A school board member calls',p:'She’ll knock on doors for you if you show up at her budget rally.',c:[
 {t:'Show up',s:'She owes you, and you owe her',fx:{vol:3,party:2,en:-8}},
 {t:'Politely decline',s:'',fx:{en:4,party:-2}}]}];

const BELIEFS=[
{k:'a1',g:'Bill of Rights',n:'1st: speech, religion, press',ic:'amend-1'},
{k:'a2',n:'2nd: keep and bear arms',ic:'amend-2'},
{k:'a4',n:'4th: searches and seizures',ic:'amend-4'},
{k:'a5',n:'5th: due process, right to silence',ic:'amend-5'},
{k:'a6',n:'6th: speedy, fair trial',ic:'amend-6'},
{k:'a7',n:'7th: jury in civil cases',ic:'amend-7'},
{k:'a8',n:'8th: no cruel or unusual punishment',ic:'amend-8'},
{k:'a9',n:'9th: rights not listed',ic:'amend-9'},
{k:'a10',n:'10th: powers left to the states',ic:'amend-10'},
{k:'a14',n:'14th: equal protection',ic:'amend-14'},
{k:'safety',g:'Issues',n:'Social safety net',lo:'Cut back',hi:'Expand',ic:'issue-safetynet'},
{k:'abort',n:'Abortion',lo:'More restrictions',hi:'Fewer restrictions',ic:'issue-abortion'},
{k:'tax',n:'Taxes',lo:'Cut taxes',hi:'Raise for services',ic:'issue-taxes'},
{k:'health',n:'Healthcare',lo:'Market-based',hi:'Government-run',ic:'issue-healthcare'},
{k:'immig',n:'Immigration',lo:'Tighter limits',hi:'More open',ic:'issue-immigration'},
{k:'police',n:'Policing',lo:'Reform and redirect',hi:'Fund and expand',ic:'issue-policing'},
{k:'climate',n:'Climate',lo:'Light touch',hi:'Aggressive action',ic:'issue-climate'}];
BELIEFS.forEach(x=>{x.lo??='Narrow reading';x.hi??='Broad protection';x.w=x.k[0]==='a'&&x.k.length<4?.5:1});
const BTOPIC={a1:'Free speech',a2:'Gun rights',a4:'Police searches',a5:'Due process',a6:'Fair trials',a7:'Jury trials',a8:'Cruel and unusual punishment',a9:'Unlisted rights',a10:'States\u2019 rights',a14:'Equal protection'},BNAME=Object.fromEntries(BELIEFS.map(x=>[x.k,BTOPIC[x.k]||x.n.replace(/:.*/,'')]));
const mk=a=>Object.fromEntries(BELIEFS.map((x,i)=>[x.k,a[i]]));
const PRESET={D:mk([8,3,8,7,7,6,8,6,4,9, 8,8,6,7,7,4,8]),R:mk([8,9,6,7,6,7,5,6,9,6, 3,3,2,3,3,8,3]),I:mk([8,6,7,7,7,7,7,7,6,8, 5,5,4,5,5,6,5])};
const WARD=mk([7,6,7,7,7,7,7,7,6,8, 5,5,4,5,5,6,5]);
CARDS.push(
{id:'gun',tag:'Issue',art:'amend-2',h:'A ribbon-cutting at the gun shop',p:'A new sporting goods and gun store on Lancaster Drive asks you to cut the ribbon.',c:[
 {t:'Cut the ribbon',s:'Gun owners notice',fx:{rec:3},pos:['a2',1]},
 {t:'Send a polite no',s:'',fx:{},pos:['a2',-1]},
 {t:'"I need to study it more."',s:'Dodging',fx:{app:-1,integ:-1,en:2,cred:-1}}]},
{id:'levy',tag:'Issue',art:'issue-taxes',h:'A parks levy',p:'The city wants a small property tax levy to fix parks and the public pool.',c:[
 {t:'Endorse the levy',s:'',fx:{},pos:['tax',1]},
 {t:'Oppose it',s:'',fx:{},pos:['tax',-1]},
 {t:'Stay out of it',s:'It looks like dodging',fx:{app:-1,integ:-1,en:2}}]},
{id:'pd',tag:'Issue',art:'issue-policing',h:'The police budget hearing',p:'The chief asks council candidates where they stand on next year\u2019s police budget.',c:[
 {t:'Back a bigger budget',s:'',fx:{},pos:['police',1]},
 {t:'Shift money to mental health responders',s:'',fx:{},pos:['police',-1]},
 {t:'"I need to study it more."',s:'Dodging',fx:{app:-1,integ:-1,en:2,cred:-1}}]},
{id:'bus',tag:'Issue',art:'issue-climate',h:'Electric buses',p:'The transit district wants electric buses. They cost more up front and less to run.',c:[
 {t:'Champion the buses',s:'',fx:{},pos:['climate',1]},
 {t:'Too expensive for now',s:'',fx:{},pos:['climate',-1]},
 {t:'"I need to study it more."',s:'Dodging',fx:{app:-1,integ:-1,en:2,cred:-1}}]},
{id:'rally',tag:'Issue',art:'issue-abortion',h:'Dueling rallies on the steps',p:'Rallies for and against abortion rights fill the City Hall steps. Reporters want your stance.',c:[
 {t:'Speak at the abortion-rights rally',s:'',fx:{rec:2,en:-5},pos:['abort',1]},
 {t:'Speak at the rally for limits',s:'',fx:{rec:2,en:-5},pos:['abort',-1]},
 {t:'"That\u2019s a state issue, not a council issue."',s:'It’s safe, but a little slippery',fx:{app:1,integ:-1}}]},
{id:'welcome',tag:'Issue',art:'issue-immigration',h:'A welcome center',p:'The county proposes a downtown welcome center for newly arrived immigrant families.',c:[
 {t:'Support it',s:'',fx:{},pos:['immig',1]},
 {t:'Oppose it',s:'',fx:{},pos:['immig',-1]},
 {t:'"I need to study it more."',s:'Dodging',fx:{app:-1,integ:-1,en:2,cred:-1}}]},
{id:'clinic',tag:'Issue',art:'issue-healthcare',h:'The clinic is closing',p:'A neighborhood urgent care is shutting down. A county health program could take it over.',c:[
 {t:'Push for the county takeover',s:'',fx:{},pos:['health',1]},
 {t:'Back a private buyer',s:'',fx:{},pos:['health',-1]},
 {t:'"I need to study it more."',s:'Dodging',fx:{app:-1,integ:-1,en:2,cred:-1}}]},
{id:'food',tag:'Issue',art:'issue-safetynet',h:'The food bank runs short',p:'The Marion-Polk food bank is short going into winter.',c:[
 {t:'Push for city money',s:'',fx:{},pos:['safety',1]},
 {t:'Rally churches and charities instead',s:'',fx:{vol:1},pos:['safety',-1]},
 {t:'"I need to study it more."',s:'Dodging',fx:{app:-1,integ:-1,en:2,cred:-1}}]});
const FLIP={id:'flipflop',tag:'Attack',art:'flipflop',h:'"Flip-flopper"',p:'Pruitt\u2019s new mailer puts your old quotes next to your new ones, with a pair of sandals on top.',c:[
 {t:'"I listened to voters and changed my mind."',s:'Own it',fx:{app:-1,integ:3}},
 {t:'"I never said that."',s:'You did, on video',fx:{app:1,integ:-10}},
 {t:'Hit back: Pruitt has changed his mind too',s:'It turns into a mud fight',fx:{opp:-2,party:2,other:-2}}]};
const CW={council:.08,mayor:.16,house:.15,congress:.18,governor:.2,senate:.2,nomination:.2,president:.24,reelect:.24};
const RACES={
 council:{ic:'app-icon',even:1.3,tv:.35,title:'Salem City Council, Ward 2',short:'Ward 2',opp:'Dale Pruitt',os:'Pruitt',oic:'char-pruitt',win:'Councilmember',opp0:58,pw:.06,rw:.15},
 mayor:{even:1.3,tv:1,title:'Mayor of Salem',short:'Salem',opp:'Gail Ostrander',os:'Ostrander',oic:'char-ostrander',win:'Mayor',opp0:64,pw:.06,rw:.22,ic:'race-mayor',d:'Citywide race. Needs a lot more name recognition, and your volunteers matter more.'},
 nomination:{even:1,tv:1.5,title:'President: the primaries',short:'the primaries',opp:'Eleanor Whitcomb',os:'Whitcomb',oic:'char-rival-nat1',win:'Nominee',opp0:56,pw:.35,rw:.15,fed:true,nat:1,regs:'nomination',mapn:'The calendar',fin:'the convention',ic:'race-president',d:''},
 president:{even:1,tv:1.6,title:'President of the United States',short:'the country',opp:'Dominic Calder',os:'Calder',oic:'char-opp-president',win:'President',opp0:62,pw:.2,rw:.2,fed:true,nat:1,regs:'general',mapn:'The map',ic:'race-president',d:''},
 reelect:{even:1,tv:1.6,title:'Reelection',short:'the country',opp:'Dominic Calder',os:'Calder',oic:'char-opp-president',win:'President',opp0:62,pw:.2,rw:.1,fed:true,nat:1,regs:'general',mapn:'The map',ic:'race-president',d:''},
 governor:{even:1,tv:1.5,title:'Governor of Oregon',short:'Oregon',opp:'Margaret Ashford',os:'Ashford',oic:'char-opp-governor',win:'Governor',opp0:66,pw:.2,rw:.2,primary:true,fed:true,statewide:true,ic:'race-governor',d:'22 weeks across all six regions of the state. You run the state if you win.'},
 senate:{even:1,tv:1.5,title:'U.S. Senate, Oregon',short:'Oregon',opp:'Clayton Burke',os:'Burke',oic:'char-opp-senate',win:'Senator',opp0:70,pw:.2,rw:.2,primary:true,fed:true,statewide:true,ic:'race-senate',d:'22 weeks statewide against a senator who has held the seat for 24 years.'},
 congress:{even:1,tv:1.3,title:'U.S. House, Oregon\u2019s 5th District',short:'the 5th District',opp:'Rex Hollander',os:'Hollander',oic:'char-opp-congress',win:'Congress member',opp0:62,pw:.2,rw:.2,primary:true,fed:true,ic:'race-congress',d:'Your first federal race: 20 weeks, a crowded primary in week 8, and a district too big to cover on foot.'},
 house:{even:1,tv:1.1,title:'Oregon State House, Mid-Valley district',short:'the Mid-Valley district',opp:'Mark Delancey',os:'Delancey',oic:'char-delancey',win:'Representative',opp0:61,pw:.18,rw:.16,primary:true,ic:'race-statehouse',d:'Partisan race with a primary in week 8. Your party has to love you before the general.'}};
const MGRS={
 fixer:{n:'Vince',t:'The Fixer',ic:'char-vince',cost:600,d:'Unlocks dirty tricks and finds money. Scandals stick to you harder.'},
 straight:{n:'Rosa',t:'The Straight Shooter',ic:'char-rosa',cost:300,d:'Integrity slowly recovers every week. Dirty options disappear and call time raises less.'},
 nerd:{n:'Priya',t:'The Data Nerd',ic:'char-priya',cost:400,d:'Shows exact numbers on every choice and narrows the odds on your actions and ads.'},
 insider:{n:'Hal',t:'The Party Insider',ic:'char-hal',cost:0,d:'Brings $400 a week in party money, but wants you on the party line.'}};
const MW={fixer:{funds:.002,opp:-1.5,integ:.05,press:.1},straight:{integ:1,app:.5,opp:-.2,en:.3,press:.3},nerd:{app:1,rec:.3,party:.3,other:.3,integ:.4,funds:.0005,opp:-.8,vol:.3,en:.15,press:.2},insider:{party:1.5,funds:.001,other:-.2,app:.3}};
const FIXCARDS=[
{id:'oppo',tag:'Dirt',art:'boom',h:'Opposition research',p:'Vince found court records from Pruitt\u2019s messy business dispute in 2011.',c:[
 {t:'Feed it to a blogger',s:'It’s hard to trace back to you',fx:{opp:-7,integ:-8},risk:.3,dirty:1},
 {t:'Shred it',s:'Vince sighs',fx:{integ:2,funds:-200}}]},
{id:'push',tag:'Dirt',art:'phone',h:'A push poll',p:'For $1,000, a call center will ask voters, "Would you still vote for Pruitt if you knew..."',c:[
 {t:'Run it',s:'It spreads doubt',fx:{funds:-1000,opp:-5,integ:-6},dirty:1},
 {t:'Pass',s:'',fx:{opp:1,integ:1}}]},
{id:'bag',tag:'Money',art:'money',h:'Cash in a gym bag',p:'A contractor\u2019s cousin drops off $6,000 in cash. No paperwork.',c:[
 {t:'Take it',s:'It’s very illegal',fx:{funds:6000,integ:-15},risk:.35,dirty:1},
 {t:'Send it back',s:'',fx:{integ:3,opp:1}}]}];
const MESSAGE={id:'message',tag:'Party',art:'flag',h:'Hal wants you on message',p:'"The caucus is getting calls. Some of your positions are way off the party line. Fix it and the money keeps coming."',c:[
 {t:'Move closer to the party line',s:'It counts as changing your positions',fx:{party:3,integ:-1},party:1},
 {t:'Tell Hal no',s:'Party money pauses',fx:{party:-5,integ:2},nomoney:1}]};
const QUIT={id:'quit',tag:'Staff',art:'boom',h:'Your manager quit',p:'After being overruled one too many times, your manager walked out.',c:[
 {t:'Wish them well',s:'',fx:{app:-1,funds:300}}]};
const LEAK={id:'leak',tag:'Scandal',art:'boom',h:'Vince talks',p:'Your old fixer gives the paper a long interview about how your campaign really works.',c:[
 {t:'Deny everything',s:'',fx:{app:-3,integ:-6,party:2}},
 {t:'Admit the parts that are true',s:'',fx:{app:-5,integ:5}}]};
const ANSWER={id:'answer',tag:'Attack',art:'boom',h:'Pruitt answers your ad',p:'Pruitt\u2019s campaign fires back with its own ad calling yours a lie.',c:[
 {t:'Fire back with a new ad',s:'$800',fx:{funds:-800,opp:-2,integ:-2}},
 {t:'Let it go',s:'',fx:{app:-2,en:2}},
 {t:'Pull your ad and take the high road',s:'',fx:{integ:4,app:-1}}]};
function calloutCard(){const k=(S.co||{}).k||'tax',nm=BNAME[k];return {id:'callout',tag:'Attack',art:BELIEFS.find(x=>x.k===k).ic,h:[`Pruitt runs an ad on your ${nm.toLowerCase()} stance`,`A mailer about you and ${nm.toLowerCase()}`,`Your words on ${nm.toLowerCase()}, in slow motion`][(S.cov||0)%3],p:[`\u201c${S.name} picked a side on ${nm.toLowerCase()}. Can you trust ${PR[S.gen]||'them'}?\u201d The ad runs all week.`,`Pruitt mailed every house a card with your worst photo and one line you said about ${nm.toLowerCase()}.`,`Pruitt cut your answer on ${nm.toLowerCase()} into a 15-second clip with scary music. It\u2019s on every phone.`][(S.cov||0)%3],c:[
 {t:'Stand by it',s:'Your base cheers',fx:{integ:3,party:2,other:-3}},
 {t:'Say you were misunderstood',s:'It counts as a soft flip',fx:{integ:-5,other:1}},
 {t:'Ignore it',s:'',fx:{app:-2,en:3}}]}}
CARDS.push(
{id:'excl',tag:'Press',art:'card-newspaper',h:'The paper wants an exclusive',p:'A Statesman reporter asks for a sit-down interview this week.',c:[
 {t:'Give them the hour',s:'It takes half a day next week, and you can\u2019t control the quotes',fx:{press:6,rec:3,en:-6},h:1},
 {t:'"Send me your questions in writing."',s:'',fx:{press:-3,en:3}},
 {t:'Give it to a friendly blogger instead',s:'',fx:{press:-6,party:3,rec:1}}]},
{id:'story',tag:'Press',art:'char-reporter',h:'An unflattering story',p:'The paper runs a story saying your campaign overstated your record.',c:[
 {t:'Call it fake news',s:'It fires up some voters and angers others',fx:{press:-12,R:4,D:-3,I:-2}},
 {t:'Correct the record politely',s:'',fx:{press:4,integ:1,en:-3,cred:2}},
 {t:'Ignore it',s:'',fx:{app:-1,en:2}}]},
{id:'scoop',tag:'Press',art:'card-phone',h:'Leak a scoop?',p:'You have a juicy detail about the city budget. A friendly reporter would love it first.',c:[
 {t:'Leak it to them',s:'They owe you one',fx:{press:6,opp:-2,integ:-3}},
 {t:'Save it for a press conference',s:'',fx:{rec:3,en:-5}}]});
const PROFILE={id:'profile',tag:'Press',art:'card-newspaper',h:'"Is anyone this perfect?"',p:'The Statesman is writing a deep profile. They found an old r\u00e9sum\u00e9 of yours that rounded up a job title.',c:[
 {t:'Own it with a laugh',s:'',fx:{integ:-3,press:5,app:1}},
 {t:'Deny it',s:'They have the document',fx:{integ:-10,press:-8,party:1}}]};

const ILLS=[
 {k:'cold',n:'a head cold',wt:40,w:1,lose:2,en:6,p:'You wake up sounding like a foghorn. Your nose is the color of a campaign sign.'},
 {k:'flu',n:'the flu',wt:20,w:2,lose:4,en:10,p:'Fever, chills and a cough that scares the dogs. The doctor says it\u2019s the flu.'},
 {k:'food',n:'food poisoning',wt:12,w:1,lose:3,en:8,p:'The chili at the Grange cook-off was a mistake. Everyone in the photo line knows it.'},
 {k:'noro',n:'a stomach bug',wt:10,w:1,lose:3,en:8,p:'Half the church potluck went down with a stomach bug, and so did you.'},
 {k:'strep',n:'strep throat',wt:8,w:1,lose:2,en:6,p:'Your throat feels like you swallowed a yard sign. Strep, says the urgent care.'},
 {k:'pink',n:'pinkeye',wt:6,w:1,lose:1,en:2,p:'Pinkeye, probably from all the hand-shaking. You look like you\u2019ve been crying on camera.'},
 {k:'oak',n:'poison oak',wt:6,w:1,lose:1,en:4,p:'You cut through a vacant lot while canvassing. Now both arms itch like crazy.'},
 {k:'back',n:'a thrown-out back',wt:6,w:2,lose:2,en:6,p:'You lifted a box of yard signs the wrong way. Your back has filed a formal complaint.'},
 {k:'shingles',n:'shingles',wt:3,w:3,lose:2,en:8,p:'A painful rash and a doctor who says \u201cstress\u201d twice. It\u2019s shingles.'},
 {k:'lep',n:'Hansen\u2019s disease',wt:.4,w:3,lose:2,en:6,p:'The rash from your Texas road trip turns out to be Hansen\u2019s disease, the illness once called leprosy. It\u2019s curable with antibiotics and barely contagious, but you know which word the headline will use.'}];
function sickCard(){const x=S.sick||{k:'cold',n:'a cold',p:''};const lep=x.k==='lep';return {id:'sick',tag:'Health',art:'card-sick',h:lep?'The word nobody wants in a headline':`You\u2019re sick: ${x.n}`,p:x.p+(lep?'':` Expect to lose about ${x.lose/2} day${x.lose>2?'s':''} a week for ${x.w} week${x.w>1?'s':''}.`),c:lep?[
 {t:'Hold a press conference with your doctor',s:'It’s honest, and it teaches people something',fx:{integ:6,press:4,cred:2,rec:4,en:-4}},
 {t:'Call it \u201ca skin thing\u201d',s:'It buys time until someone checks',fx:{integ:-8,cred:-3}},
 {t:'Joke about it on the radio',s:'Some people laugh, and some wince',fx:{rec:5,I:2,cred:-2,press:1}}]:[
 {t:'Cancel events and rest',s:'You get well faster, but you lose ground this week',fx:{en:6,fam:3,rec:-1,opp:1}},
 {t:'Power through',s:'Keep your schedule and risk making it worse',fx:{en:-10,cred:1,vol:-1}},
 {t:'Keep it quiet',s:'Nobody needs to know',fx:{integ:-3,en:-4}}]}}
const MH={id:'mh',tag:'Health',art:'card-phone',h:'Something isn\u2019t right',p:'You haven\u2019t slept a full night in weeks. You stopped calling your sister back. This morning you sat in the car outside the office for an hour and couldn\u2019t go in. Your doctor uses the word depression.',c:[
 {t:'Get treatment and say so publicly',s:'You lose two weeks and gain a lot of respect',fx:{integ:8,cred:3,D:3,I:3,R:1,press:4,fam:8,en:15}},
 {t:'Get treatment quietly and call it the flu',s:'You keep your privacy, with a small lie',fx:{integ:-4,fam:6,en:12}},
 {t:'Push through to Election Day',s:'Nobody sees it, until they do',fx:{en:-8,fam:-6,cred:-2}}]};
const OMH={id:'omh',tag:'Opportunity',art:'card-newspaper',h:'A tip about your opponent',p:'A consultant says he can prove your opponent spent time in a psychiatric hospital years ago. He wants $2,000 to put it in a mailer.',c:[
 {t:'Throw him out of the office',s:'It’s the decent thing, and people hear about it',fx:{integ:6,press:3,I:2}},
 {t:'Pay for the mailer',s:'It’s a low blow, and a backlash is likely',fx:{funds:-2000,opp:-3,integ:-15,press:-6,D:-3,I:-4}},
 {t:'Say publicly that mental health is off-limits',s:'It’s classy, but it costs you a day of news coverage',fx:{integ:4,cred:2,D:2,I:2,opp:1}}]};
const GAFFES=[['Running on fumes','Exhausted, you snapped at a voter on camera.'],['Wrong town','You thanked the crowd in the wrong town. Twice.'],['The long pause','You lost your place mid-speech and stared at the podium for eleven seconds. It\u2019s a clip now.'],['Asleep in the front row','A photographer caught you asleep at a veterans\u2019 breakfast.'],['Reply all','At 1 a.m. you sent a note complaining about a volunteer to every volunteer.'],['Wrong name','You introduced your own host by your opponent\u2019s name.']];
const gaffeCard=()=>{const g=GAFFES[(S.gv||0)%GAFFES.length];return {...GAFFE,h:g[0],p:g[1]}};
const GAFFE={id:'gaffe',tag:'Gaffe',art:'card-boom',h:'Running on fumes',p:'Exhausted, you snapped at a voter on camera.',c:[
 {t:'Apologize right away',s:'',fx:{app:-2,integ:2,press:2,cred:-2}},
 {t:'Blame a long day',s:'',fx:{app:-3,press:-2,en:3,cred:-4}}]};
const BGCARDS={
 state:{id:'bureau',tag:'Attack',art:'card-boom',h:'\u201cA career bureaucrat\u201d',p:'Pruitt says you\u2019ve spent your whole life inside government and don\u2019t understand real jobs.',c:[
  {t:'Own it: "I know how to make government work"',s:'',fx:{cred:3,party:1,I:-2}},
  {t:'Talk up your side job instead',s:'A stretch',fx:{integ:-3,I:1}}]},
 doc:{id:'clinic2',tag:'Background',art:'issue-healthcare',h:'A patient needs you',p:'Your clinic calls. One of your longtime patients is in trouble, on a big campaign day.',c:[
  {t:'Go to the clinic',s:'',fx:{en:-8,integ:3,cred:2,rec:-1}},
  {t:'Send a colleague',s:'',fx:{en:2,integ:-2,app:1}}]},
 plumb:{id:'novelty',tag:'Press',art:'card-newspaper',h:'\u201cThe plumber candidate\u201d',p:'A TV segment treats your campaign as a quirky human-interest story.',c:[
  {t:'Lean into it with a toolbox photo',s:'',fx:{rec:5,cred:-3,I:2}},
  {t:'Insist on talking policy',s:'',fx:{cred:3,rec:-1,en:-3}}]}};
const FAMCARDS=[
 {id:'recital',tag:'Family',art:'night-win',h:'The recital',p:'Your kid\u2019s recital is tonight, at the same time as a donor dinner.',c:[
  {t:'Go to the recital',s:'',fx:{fam:10,funds:-800,en:2}},
  {t:'Go to the dinner',s:'',fx:{fam:-10,funds:1500,en:-4}}]},
 {id:'ultimatum',tag:'Family',art:'card-boom',h:'An ultimatum at home',p:'\u201cI barely see you anymore. Something has to change.\u201d',c:[
  {t:'Take next weekend off',s:'It costs a day next week',fx:{fam:12,en:4},hd:2},
  {t:'\u201cAfter the election, I promise.\u201d',s:'',fx:{fam:-8,integ:-1,en:-3}}]},
 {id:'neverhome',tag:'Press',art:'char-reporter',h:'\u201cWhere\u2019s your family?\u201d',p:'A reporter asks why your family never shows up at your events.',c:[
  {t:'Bring them to the next event',s:'',fx:{fam:-3,I:2,press:2}},
  {t:'Keep them out of it',s:'',fx:{fam:3,press:-2}}]}];
const ECHO={
 'excl:0':[{g:0,h:'The quote you\u2019ll regret',p:'The Statesman interview ran. The headline is the one sentence you wish you could take back.',c:[{t:'Clarify what you meant',fx:{cred:-1,press:1,en:-3}},{t:'Stand by it',fx:{party:2,I:-2,cred:1}}]},{g:1,h:'A flattering profile',p:'The sit-down ran as a warm two-page profile, with your family photo on the front.',c:[{t:'Share it everywhere',fx:{rec:3,fam:-1}},{t:'Thank the reporter quietly',fx:{press:3}}]}],
 'printer:2':[{g:0,h:'The unpaid printer',p:'The print shop owner tells the paper you still owe her $1,800.',c:[{t:'Pay it with an apology',fx:{funds:-1800,integ:2,press:1}},{t:'Call it a billing dispute',fx:{integ:-3,press:-2}}]}],
 'pushpoll:1':[{g:0,h:'The calls traced back',p:'A reporter traces the calls to a consultant who once worked for you.',c:[{t:'Fire him publicly and apologize',fx:{integ:3,press:1,opp:2}},{t:'\u201cI\u2019ve never heard of him.\u201d',fx:{integ:-8,cred:-3}}]}],
 'lobby:1':[{g:0,h:'The lobbyist calls in the favor',p:'The lobbyist asks you to sign a letter opposing drug price limits.',c:[{t:'Sign it',fx:{funds:5000,integ:-6,D:-3,I:-2}},{t:'Refuse',fx:{integ:4,funds:-5000}}]}],
 'memo:0':[{g:0,h:'Where did you get that?',p:'A reporter asks how your campaign got hold of the other side\u2019s internal memo.',c:[{t:'Tell the truth',fx:{integ:2,press:-1,opp:2}},{t:'\u201cNo comment.\u201d',fx:{integ:-4,cred:-2}}]}],
 'mh:0':[{g:1,h:'Back, in shorts',p:'You return to the trail in gym shorts and a hoodie. A voter says it\u2019s the first time a politician looked like her husband.',c:[{t:'Keep the shorts',fx:{rec:4,I:3,cred:-1,R:-1}},{t:'Back to the suit',fx:{cred:2,rec:1}}]},
  {g:1,h:'The letter',p:'A high school student writes that your announcement got her to ask for help. She gave permission to share it.',c:[{t:'Read it at a town hall',fx:{press:3,D:2,I:2,en:-3}},{t:'Write back privately',fx:{integ:3,fam:2}}]}],
 'mh:1':[{g:0,h:'\u201cThe flu,\u201d again',p:'A reporter asks your old staffer how the flu went. The staffer pauses too long.',c:[{t:'Tell the truth now',fx:{integ:4,cred:-2,press:2}},{t:'Repeat the flu story',fx:{integ:-6,cred:-3}}]}],
 'mh:2':[{g:0,h:'The meltdown clip',p:'Someone films you staring at a podium for a full minute without speaking.',c:[{t:'Explain what\u2019s been going on',fx:{integ:5,cred:-2,D:2,I:2}},{t:'Blame a bad microphone',fx:{integ:-5,cred:-4}}]}],
 'omh:1':[{g:0,h:'The mailer leaks',p:'The consultant\u2019s invoice, with your campaign\u2019s name on it, ends up at the Statesman.',c:[{t:'Apologize to your opponent',fx:{integ:5,press:2,opp:1}},{t:'Blame a rogue staffer',fx:{integ:-8,cred:-4}}]}],
 'comp:0':[{g:0,h:'Timberline returns fire',p:'Timberline\u2019s lobbyist tells business groups you\u2019re \u201cbad for the climate.\u201d Two donors stop returning calls.',c:[{t:'Hold a press call with injured workers',fx:{D:2,I:2,press:2,en:-6}},{t:'Soften your tone',fx:{integ:-3,R:1,cred:-2}}]},
  {g:1,h:'The injured roofer',p:'A roofer whose claim was closed early thanks you on the evening news. His story goes everywhere.',c:[{t:'Stand beside him at a rally',fx:{rec:4,D:2,I:2,en:-5}},{t:'Thank him privately',fx:{integ:3,fam:2,rec:1}}]}],
 'comp:1':[{g:1,h:'The only one who gave it back',p:'The Statesman lists every candidate who took Timberline money. You\u2019re the one who returned it.',c:[{t:'Challenge your opponent to do the same',fx:{opp:-2,press:2,integ:-1}},{t:'Let the story speak for itself',fx:{integ:3,I:2}}]}],
 'comp:2':[{g:0,h:'\u201cWorks for most people\u201d',p:'A union local prints your quote on a flyer next to a photo of a man in a back brace.',c:[{t:'Say you misspoke',fx:{cred:-3,D:1,press:1}},{t:'Stand by it',fx:{R:2,D:-2,I:-2,integ:2}}]}],
 'comp:3':[{g:0,h:'Not your issue?',p:'A reporter notes the city buys its own workers\u2019 comp coverage from Timberline.',c:[{t:'Admit you didn\u2019t know',fx:{cred:-3,integ:3}},{t:'Promise a review of the city contract',fx:{D:2,I:2,en:-4,party:-1}}]}],
 'pot:0':[{g:0,h:'Remember the shovel?',p:'The city workers\u2019 union says your photo op got in the paving crew\u2019s way.',c:[{t:'Apologize to the crew',fx:{party:-1,integ:2,en:-3}},{t:'Say you were just helping',fx:{press:-2,cred:-2,party:1}}]},
  {g:0,h:'The price tag',p:'Someone zoomed in on your shovel photo. The price tag is still on the handle.',c:[{t:'Laugh at yourself',fx:{cred:-3,press:2}},{t:'Claim it was borrowed',fx:{integ:-5,cred:-2,app:1}}]},
  {g:1,h:'The paving crew calls',p:'The crew you helped posts a photo thanking you and invites you back.',c:[{t:'Go back out with them',fx:{rec:3,party:2,en:-6}},{t:'Thank them and stay on schedule',fx:{app:1,en:2,press:-1}}]}],
 'pot:2':[{g:0,h:'Day 91',p:'A reporter counts the potholes still open after your 90-day promise.',c:[{t:'Admit you overpromised',fx:{integ:3,cred:-4}},{t:'Blame the city budget',fx:{integ:-3,cred:-2,party:1}}]}],
 'dev:0':[{g:0,h:'Brightline wants its favor',p:'The developer calls. The rezoning vote is next week.',c:[{t:'Deliver the favor',fx:{funds:2000,integ:-8,app:-2}},{t:'Refuse and return the money',fx:{funds:-5000,integ:6,press:2}}]}],
 'dev:1':[{g:0,h:'Brightline strikes back',p:'Brightline quietly pays for a mailer against you.',c:[{t:'Expose who paid for it',fx:{opp:-2,press:2,en:-4}},{t:'Let it slide',fx:{app:-2,en:2}}]},
  {g:1,h:'The developer who tried to buy a seat',p:'The paper runs a story on Brightline\u2019s offers to candidates. You\u2019re the one who said no.',c:[{t:'Give the paper a quote',fx:{press:4,integ:2,en:-2}},{t:'Stay humble and quiet',fx:{integ:3,rec:-1}}]}],
 'dev:2':[{g:0,h:'The check stub',p:'A copy of Brightline\u2019s $5,000 check to your campaign surfaces.',c:[{t:'Come clean',fx:{integ:4,app:-4,press:2}},{t:'Call it a forgery',fx:{integ:-12,press:-6,party:2}}]}],
 'tix:0':[{g:0,h:'\u201cThe scofflaw candidate\u201d',p:'A talk radio host spends a whole segment mocking your parking tickets.',c:[{t:'Call in to the show',fx:{rec:3,cred:1,en:-4,press:1}},{t:'Ignore him',fx:{app:-1,en:2}}]},
  {g:1,h:'Owning it',p:'Letters to the editor praise a candidate who owns their mistakes.',c:[{t:'Share the letters',fx:{integ:1,press:2,party:-1}},{t:'Move on',fx:{app:1,rec:-1}}]}],
 'tix:1':[{g:0,h:'The ticket records',p:'The city posts its ticket records. Your name is on every one.',c:[{t:'Apologize',fx:{integ:3,cred:-4,app:-2}},{t:'Blame a staffer',fx:{integ:-8,cred:-3,party:1}}]}],
 'viral:0':[{g:1,h:'The clip comes back',p:'Your laugh-it-off video goes viral again, this time as a model of handling a slip.',c:[{t:'Post a follow-up',fx:{rec:4,press:1,en:-2}},{t:'Let it ride',fx:{rec:2,en:1,cred:-1}}]},
  {g:0,h:'\u201cNot taking it seriously\u201d',p:'A columnist says your joking shows you don\u2019t take the job seriously.',c:[{t:'Answer with a policy speech',fx:{cred:3,en:-6}},{t:'Joke about that too',fx:{cred:-3,rec:2}}]}],
 'viral:1':[{g:0,h:'There was no teleprompter',p:'The station posts the raw footage. No teleprompter in sight.',c:[{t:'Admit it',fx:{integ:3,cred:-3}},{t:'Insist there was one',fx:{integ:-8,cred:-4,party:1}}]}],
 'union:0':[{g:0,h:'The contract vote',p:'The union\u2019s contract comes up, and business groups are watching your vote.',c:[{t:'Keep your promise',fx:{party:3,other:-3,integ:3}},{t:'Break it',fx:{integ:-8,vol:-4,other:2}}]}],
 'brew:1':[{g:0,h:'The bar tab',p:'An elections auditor asks about an unreported in-kind donation.',c:[{t:'Report it and pay the fine',fx:{funds:-1500,integ:3,press:1}},{t:'Say it was a personal tab',fx:{integ:-8,press:-3,funds:200}}]}],
 'pac:0':[{g:0,h:'Who funds the puppies?',p:'Reporters trace the PAC\u2019s money to an out-of-state oil company.',c:[{t:'Denounce the PAC',fx:{integ:2,rec:-2,press:2}},{t:'Shrug it off',fx:{integ:-5,press:-3,party:1}}]}],
 'favor:0':[{g:0,h:'She calls in the favor',p:'The school board member wants your public support for her bond measure.',c:[{t:'Endorse the bond',fx:{party:2,other:-2,en:-3}},{t:'Decline',fx:{vol:-3,integ:1}}]}],
 'slate:0':[{g:0,h:'A slate member stumbles',p:'One of the candidates you endorsed is caught in a scandal.',c:[{t:'Withdraw your endorsement',fx:{party:-3,integ:2}},{t:'Stand by them',fx:{party:2,integ:-3,press:-2}}]}],
 'coord:1':[{g:0,h:'You dropped a ball',p:'Running volunteers yourself, you double-booked a canvass and a town hall.',c:[{t:'Hire help now',fx:{funds:-800,vol:1}},{t:'Push through',fx:{en:-10,cred:-1,funds:200}}]}],
 'excl:0':[{g:0,h:'The quote',p:'The exclusive runs with your most awkward quote as the headline.',c:[{t:'Clarify online',fx:{cred:-1,press:-1,en:-2}},{t:'Let it go',fx:{cred:-2,en:1}}]},
  {g:1,h:'A glowing profile',p:'The interview runs as a warm, fair profile.',c:[{t:'Share it everywhere',fx:{rec:3,press:1,party:-1}},{t:'Thank the reporter',fx:{press:3,en:-1}}]}],
 'story:0':[{g:0,h:'The paper doubles down',p:'The Statesman publishes the documents behind its story.',c:[{t:'Admit the story was fair',fx:{integ:3,cred:-3,R:-2}},{t:'Keep calling it fake',fx:{press:-6,R:2,D:-2,I:-2,integ:-3}}]}],
 'scoop:0':[{g:0,h:'Who leaked it?',p:'Rival reporters figure out where the scoop came from.',c:[{t:'Own it',fx:{press:-3,integ:2}},{t:'Deny it',fx:{integ:-6,press:-4,party:1}}]}],
 'donor:1':[{g:0,h:'Your donor wants the favor',p:'The donor who backed you calls about that promise.',c:[{t:'Lean their way',fx:{funds:1000,integ:-5,app:-1}},{t:'Back out of the promise',fx:{integ:2,party:-1,opp:2,rel:-40}}]}],
 'debinv:1':[{g:0,h:'The empty chair',p:'Pruitt\u2019s new mailer shows an empty chair with your name on it.',c:[{t:'Challenge him to a rematch',fx:{cred:1,en:-4,press:1}},{t:'Ignore it',fx:{app:-2,cred:-2,en:2}}]},
  {g:1,h:'Glad you skipped it',p:'The debate turned into a shouting match. Nobody came out looking good.',c:[{t:'Say you were busy serving voters',fx:{app:1,integ:-1}},{t:'Say nothing',fx:{en:1,rec:-1}}]}],
 'debate:win':[{g:1,h:'Your debate moment',p:'A clip of your best answer is still making the rounds.',c:[{t:'Fundraise off it',fx:{funds:1500,en:-4,press:-1}},{t:'Stay on message',fx:{rec:3,cred:1,en:-2}}]}],
 'debate:lose':[{g:0,h:'The debate clip',p:'Pruitt\u2019s campaign turned your worst debate moment into an ad.',c:[{t:'Answer it head on',fx:{cred:1,en:-5,press:1}},{t:'Ignore it',fx:{app:-2,cred:-2,en:2}}]}]};
const DEBINV={id:'debinv',tag:'Debate',art:'debate-stage',h:'You\u2019re invited to debate',p:'The neighborhood associations are hosting a candidate debate. Pruitt already said yes.',c:[
 {t:'Accept',s:'Ten rapid-fire questions on stage',fx:{cred:1,en:-4}},
 {t:'Decline',s:'The empty chair will be there',fx:{opp:2,press:-3,en:3}}]};
const OSTY={council:{n:'folksy',l:['\u201cI\u2019ve run a hardware store for forty years. I know what this town needs.\u201d','\u201cWith respect, that\u2019s a lot of words for not much.\u201d','\u201cFolks here want somebody who answers the phone. That\u2019s me.\u201d','\u201cI don\u2019t do fancy. I do fixed.\u201d']},
 mayor:{n:'polished',l:['\u201cI\u2019ve voted on this eleven times. Here\u2019s my record.\u201d','\u201cMy opponent means well, but good intentions don\u2019t balance a budget.\u201d','\u201cI have a five-point plan, and it\u2019s on my website.\u201d','\u201cExperience matters. This is a city, not a practice round.\u201d']},
 nomination:{n:'veteran',l:['“I’ve done this before. Twice. I know what it takes.”','“That’s a lovely idea. Who’s paying?”','“I passed a version of that in the Senate.”','“When you’ve been to all 99 counties, call me.”']},
 president:{n:'smooth',l:['“Folks, we can do better, and you know it.”','“I like my opponent. I just don’t want them near the economy.”','“When I was governor, we fixed that by lunch.”','“That’s a fine answer to a different question.”']},
 reelect:{n:'rematch',l:['“Four years ago I told you this would happen.”','“Are you better off? Be honest.”','“I’ve had time to think about that one.”','“The president had a chance to fix it.”']},
 governor:{n:'polished',l:['\u201cI\u2019ve balanced eight state budgets. My opponent has balanced none.\u201d','\u201cLet\u2019s keep this about the numbers.\u201d','\u201cThat sounds nice. Who pays for it?\u201d','\u201cI\u2019ve heard that speech before.\u201d']},
 senate:{n:'old lion',l:['\u201cI was passing bills when you were in grade school.\u201d','\u201cAsk any county in this state what I\u2019ve brought home.\u201d','\u201cExperience matters, and I have it.\u201d','\u201cMy opponent means well. Washington will eat them alive.\u201d']},
 congress:{n:'disciplined',l:['\u201cI spent twenty years keeping this county safe. That\u2019s my answer.\u201d','\u201cMy opponent has a lot of plans. I have a record.\u201d','\u201cI\u2019ll keep it short, because voters are busy.\u201d','\u201cThat\u2019s a talking point, not a plan.\u201d']},
 house:{n:'showman',l:['\u201cLet me tell you a story about a kid on my old football team\u2026\u201d','\u201cThat\u2019s exactly the kind of answer that\u2019s wrong with politics!\u201d','\u201cI\u2019m fired up about this one, folks.\u201d','\u201cWin or lose, I\u2019ll always tell you where I stand.\u201d']}};
const TONES=[['aggr','Aggressive'],['asrt','Assertive'],['meas','Measured'],['pand','Pander'],['dodge','Dodge']];


const ABSENTS=[['\u201cWhere were you?\u201d','A new ad from your opponent shows an empty chair at the vote you skipped. \u201cWe pay them to show up. They didn\u2019t.\u201d'],['The milk carton','Your opponent mailed out milk cartons with your face on them. \u201cHave you seen this official?\u201d'],['The attendance chart','The paper printed everyone\u2019s attendance record. Yours is at the bottom, in red.'],['An empty chair on tour','Your opponent now brings an empty chair to every event and debates it.']];
const absentCard=()=>{const a=ABSENTS[((S.absentHits||1)-1)%ABSENTS.length];return {...ABSENT,h:a[0],p:a[1]}};
const ABSENT={id:'absent',tag:'Attack ad',art:'card-hotmic',h:'\u201cWhere were you?\u201d',p:'A new ad from your opponent shows an empty chair at the vote you skipped. \u201cWe pay them to show up. They didn\u2019t.\u201d',c:[
 {t:'Promise to make every vote from now on',s:'It costs half a day next week',fx:{cred:1,I:1,en:-2},h:1},
 {t:'\u201cI\u2019m out listening to voters, not sitting in meetings.\u201d',s:'Some voters buy it',fx:{party:1,cred:-2,I:-1}},
 {t:'Point to the votes you did make',s:'It’s wonky and mostly ignored',fx:{integ:1,rec:-1}}]};
const SCRIPTED={id:'scripted',tag:'Press',art:'char-reporter',h:'\u201cDoes the candidate ever think for themself?\u201d',p:'A columnist notices you\u2019ve taken your campaign manager\u2019s advice on every call for weeks. The headline calls you \u201cthe most scripted candidate in the race.\u201d',c:[
 {t:'Go off-script at your next event',s:'It’s fresh, and anything can happen',fx:{press:2,I:1,cred:-1,en:-3}},
 {t:'\u201cI hire good people and listen to them.\u201d',s:'It’s reasonable, but a little dull',fx:{cred:1,press:-2,rec:-1}},
 {t:'Fire back at the columnist',s:'Your base likes the fight',fx:{party:2,press:-4}}]};
const SCANDAL={id:'scandal',tag:'Scandal',art:'boom',h:'The fact-checkers found it',p:'The Statesman runs a story on your claims. They do not hold up.',c:[
 {t:'Apologize and own it',s:'It hurts now and heals later',fx:{app:-5,integ:8,press:3}},
 {t:'Double down',s:'Your base sticks with you',fx:{app:-3,party:3,integ:-8,press:-5}}]};
const BACKFIRE={id:'backfire',tag:'Backfire',art:'boom',h:'The rumor was false',p:'The nephew\u2019s contract was bid properly. The story turns on you.',c:[
 {t:'Apologize to Pruitt',s:'Ouch',fx:{app:-4,integ:4,opp:3}},
 {t:'Say you were misquoted',s:'You were not',fx:{app:-2,integ:-8,opp:3,party:2}}]};
const ATTACK={id:'attack',tag:'Offense',art:'boom',h:'Go after Pruitt',p:'Your manager has three scripts ready. Pick the tone.',c:[
 {t:'Fair: his voting record',s:'It’s a modest hit',fx:{opp:-3,other:1,en:-2}},
 {t:'Sharp: he skipped 9 of 12 meetings',s:'It lands, and your base cheers',fx:{opp:-5,party:2,other:-1}},
 {t:'Dirty: imply he\u2019s in the pocket of developers',s:'No proof',fx:{opp:-8,party:3,integ:-10},dirty:1}]};

const ART={
house:'<svg viewBox="0 0 120 100"><path d="M10 92h100" stroke="#1f4bd8" stroke-width="4"/><path d="M24 50l36-30 36 30v42H24z" fill="#ffd84a"/><path d="M18 52l42-36 42 36" fill="none" stroke="#ef233c" stroke-width="8" stroke-linejoin="round"/><rect x="50" y="64" width="20" height="28" fill="#1f4bd8"/><rect x="32" y="58" width="12" height="12" fill="#fff"/><rect x="76" y="58" width="12" height="12" fill="#fff"/></svg>',
mic:'<svg viewBox="0 0 120 100"><rect x="46" y="8" width="28" height="48" rx="14" fill="#ef233c"/><path d="M36 42c0 14 10 24 24 24s24-10 24-24" fill="none" stroke="#1f4bd8" stroke-width="6"/><path d="M60 66v20M42 90h36" stroke="#1f4bd8" stroke-width="6" stroke-linecap="round"/><path d="M52 20h16M52 30h16M52 40h16" stroke="#fff" stroke-width="3"/></svg>',
cone:'<svg viewBox="0 0 120 100"><ellipse cx="60" cy="88" rx="44" ry="8" fill="#0003"/><path d="M50 12h20l18 72H32z" fill="#ff7a1a"/><path d="M45 34h30l4 14H41zM39 58h42l4 14H35z" fill="#fff"/><rect x="24" y="82" width="72" height="8" rx="3" fill="#1f4bd8"/></svg>',
boom:'<svg viewBox="0 0 120 100"><path d="M60 6l10 24 24-12-8 26 26 6-24 14 14 24-26-8-8 24-10-22-20 18 2-26-26-2 20-18L12 30l28 4z" fill="#ffd84a" stroke="#ef233c" stroke-width="4" stroke-linejoin="round"/><path d="M48 44h24M48 56h18" stroke="#ef233c" stroke-width="6" stroke-linecap="round"/></svg>',
flag:'<svg viewBox="0 0 120 100"><path d="M30 8v86" stroke="#1f4bd8" stroke-width="6" stroke-linecap="round"/><path d="M33 12h64l-10 18 10 18H33z" fill="#ef233c"/><path d="M33 22h52M33 38h52" stroke="#fff" stroke-width="5"/><rect x="33" y="12" width="20" height="18" fill="#1f4bd8"/></svg>',
mug:'<svg viewBox="0 0 120 100"><rect x="32" y="26" width="44" height="62" rx="6" fill="#ffb81c"/><path d="M76 40h12a10 10 0 0 1 0 20H76" fill="none" stroke="#1f4bd8" stroke-width="7"/><path d="M28 28c0-12 10-18 18-14 6-8 20-8 26 0 8-2 14 6 10 14z" fill="#fff"/><path d="M44 42v36M56 42v36" stroke="#fff8" stroke-width="4"/></svg>',
phone:'<svg viewBox="0 0 120 100"><rect x="38" y="6" width="44" height="88" rx="10" fill="#1f4bd8"/><rect x="43" y="16" width="34" height="62" rx="4" fill="#fff"/><path d="M54 36l14 11-14 11z" fill="#ef233c"/><circle cx="60" cy="86" r="4" fill="#fff"/></svg>',
money:'<svg viewBox="0 0 120 100"><rect x="14" y="30" width="80" height="44" rx="6" fill="#22b573" transform="rotate(-8 54 52)"/><rect x="26" y="34" width="80" height="44" rx="6" fill="#2fd287"/><circle cx="66" cy="56" r="13" fill="#fff"/><text x="66" y="62" text-anchor="middle" font-size="18" font-weight="800" fill="#22b573" font-family="Inter,sans-serif">$</text></svg>'};

const MGR='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#ffd84a"/><circle cx="20" cy="16" r="7" fill="#7a4a2e"/><path d="M8 36c2-8 7-11 12-11s10 3 12 11" fill="#ef233c"/><circle cx="17" cy="16" r="1.4"/><circle cx="23" cy="16" r="1.4"/></svg>';

let S;
const fresh=()=>({phase:'splash',name:'',party:'D',bg:'biz',week:1,picks:[],queue:[],seen:[],used:{},tips:{},step:1,b:null,nb:null,bt:{},flips:0,mflips:0,ffHit:false,edit:false,flash:'',office:'council',mgr:null,loy:100,quit:false,msgHit:false,nomoney:0,primDone:false,gen:'w',va:{canvass:0,phone:0,lit:0,events:0,recruit:0},vs:0,wx:{},later:[],co:null,ms:{},mom:0,adb:null,recap:[],pop:'',snd:false,
 m:{app:42,D:44,R:40,I:42,integ:70,funds:800,rec:15,vol:2,opp:55,en:100,press:50,fam:70,cred:50},hdebt:0,hnext:0,cst:{lead:2,mgmt:2,fin:2,spk:2,grass:2},echo:[],deb:null,debDone:false,prep:false,famHit:0,forced:false,pool:14000,lastCall:-9,rel:{magoo:50,bev:50,hollis:50},dn:null,rev:{},dos:false,clean:0,profHit:false,month:null,log:[],result:null});

const KEYS=[['app','Overall','%'],['D','Democrats','%'],['R','Republicans','%'],['I','Independents','%'],['funds','Funds',''],['rec','Name rec','%'],['vol','Volunteers',''],['en','Energy','%'],['press','Press','%']];
const own=()=>S.party==='I'?'I':S.party,rivals=()=>S.party==='D'?['R']:S.party==='R'?['D']:['D','R'];
const A=m=>{const x=MIX[S.office]||MIX.council;return x.D*m.D+x.R*m.R+x.I*m.I};
function toB(fx){const o={};const add=(k,v)=>o[k]=(o[k]||0)+v;for(const k in fx){const v=fx[k];if(k==='app'){add('D',v);add('R',v);add('I',v)}else if(k==='party')add(own(),v);else if(k==='other'){const r=rivals();r.forEach(b=>add(b,r.length>1?v*.7:v))}else add(k,v)}return o}

function apply(fx0){
 const m=S.m,fx=toB(fx0);delete fx.rel;
 for(const k in fx){let d=fx[k];
  if(['D','R','I','rec'].includes(k)){if(d>0)d=d*(1-m[k]/115);m[k]=cl(m[k]+d)}
  else if(['en','press','fam','cred'].includes(k))m[k]=cl((m[k]??50)+d);
  else if(k==='integ')m.integ=cl(m.integ+d);
  else if(k==='opp')m.opp=cl(m.opp+d,25,85);
  else m[k]=Math.max(0,(m[k]||0)+d);
 }
 m.app=A(m);
}
function addB(d){for(const b of ['D','R','I'])S.m[b]=cl(S.m[b]+(d[b]||0));S.m.app=A(S.m)}
const dist=(a,b)=>{let t=0,w=0;for(const x of BELIEFS){t+=Math.abs(a[x.k]-b[x.k])*x.w;w+=x.w}return t/w};
const rivalOf=()=>S.party==='R'?'D':'R';
const partyFx=b=>({D:(2.2-dist(b,PRESET.D))*3,R:(2.2-dist(b,PRESET.R))*3,I:(1.8-dist(b,PRESET.I))*3});
const diffB=(n,o)=>({D:n.D-o.D,R:n.R-o.R,I:n.I-o.I});
function flipCost(nb){let app=0,integ=0,moved=[];
 for(const x of BELIEFS){const d=Math.abs(nb[x.k]-S.b[x.k]);if(!d)continue;
  const rec=S.week-(S.bt[x.k]??-99)<4?2:1;app+=d*.8*rec*x.w;if(d>=3)integ+=d*1.5*rec*x.w;moved.push(x.k)}
 return{app,integ,moved}}
const HARD={congress:5,governor:12,senate:15,president:15,reelect:10};
function reachPts(){if(!RC().fed||!S.reg)return 0;let t=0;const G=REGF();for(const k in G)t+=G[k].w*((S.reg[k]??25)-35);return t*.16}
function share(r=0){
 const m=S.m;
 let v=50+(m.app-50)*.45+(m.rec-50)*RC().rw+Math.min(m.vol,30)*.18+Math.min(m.funds/1000,6)*.35+(m[own()]-50)*RC().pw-(m.opp-50)*.5-Math.max(0,45-m.integ)*.2+((m.cred??50)-50)*(CW[S.office]||.08)-(S.b?(dist(S.b,WARD)-1.5)*1.2:0)+reachPts()-(HARD[S.office]||0)+(S.office==='president'?(S.mood||0)*.5:S.office==='reelect'?(S.wh.st.app-50)*.3:0)+r;
 return cl(v,15,85);
}

const wkDate=w=>{const d=new Date((RSTART[S.office]||RSTART.council)+'T12:00:00');{const y=RC().nat?pyr():S.yoff||0;if(y){const g=d.getDay();d.setFullYear(d.getFullYear()+y);let k=(g-d.getDay()+7)%7;if(k>3)k-=7;d.setDate(d.getDate()+k)}}d.setDate(d.getDate()+7*(w-1));return d};
const fmtD=(d,y)=>d.toLocaleDateString('en-US',y?{month:'short',day:'numeric',year:'numeric'}:{month:'short',day:'numeric'});
function holiday(w){const a=wkDate(w),a0=new Date(a.getFullYear(),a.getMonth(),a.getDate()),b=new Date(a0);b.setDate(b.getDate()+7);const y=a.getFullYear();
 const ld=new Date(y,8,1);while(ld.getDay()!==1)ld.setDate(ld.getDate()+1);
 for(const [d,n] of [[new Date(y,6,4),'Fourth of July week'],[ld,'Labor Day week'],[new Date(y,9,31),'Halloween week']])if(d>=a0&&d<b)return n;return ''}
function wx(){if(!S.wx[S.week]){const m=wkDate(S.week).getMonth(),p={6:.05,7:.06,8:.2,9:.5,10:.65}[m]??.3;S.wx[S.week]=Math.random()<p?'Rain':'Clear'}return S.wx[S.week]}
function wxText(){const h=holiday(S.week);return `${wx()==='Rain'?'Rain this week':'Clear skies'}${h?' \u00b7 '+h:''}`}
function mods(id){let k=1;const why=[];const h=holiday(S.week);
 if(wx()==='Rain'&&['doors','canvass','lit'].includes(id)){k*=.6;why.push('rain')}
 if(h&&['doors','vols','canvass','town'].includes(id)){k*=.65;why.push(h.replace(/ week$/,'').toLowerCase().replace('fourth','Fourth').replace('labor','Labor').replace('halloween','Halloween'))}
 if(h&&id==='call')k*=.85;
 if(S.mom>4&&['vols','call','recruit'].includes(id)){k*=1.15;why.push('momentum')}
 if(S.month&&S.month.big==='scandal'&&['vols','call','recruit'].includes(id)){k*=.75;why.push('scandal')}
 k*=1+.08*({vols:sk('lead'),recruit:sk('lead'),call:sk('fin'),fund:sk('fin'),town:sk('spk'),doors:sk('grass'),canvass:sk('grass')}[id]||0);
 if(id==='insider'&&S.bg==='state')k*=2;
 return{k,why}}
const roll=()=>{let q=Math.random();if(S.mgr==='nerd')q=.25+q*.5;return S.m.en<40?q*.78:q};
const cov=()=>(.7+S.m.press*.006)*(S.clean>=6?.8:1);
const poolF=()=>Math.pow(Math.max(0,S.pool)/(POOL[S.office]||30000),.6);
const tier=q=>q<.22?0:q>.8?2:1;
const pickLine=(id,t)=>{const a=LINES[id][t];S.usedL=S.usedL||{};const key=id+t,u=S.usedL[key]||(S.usedL[key]=[]);let free=a.map((_,i)=>i).filter(i=>!u.includes(i));if(!free.length){u.length=0;free=a.map((_,i)=>i)}const i=free[Math.random()*free.length|0];u.push(i);return a[i]};
function adFx(med,msg,tgt,q){const M=MEDIA[med],r=M.reach*(med==='tv'?RC().tv:1)*q*cov(),fx={funds:-costOf(med)};
 const tb=(()=>{const l=(OPPS[S.office]||{}).lean;const L=l==='X'?(S.party==='R'?'D':'R'):l;return L==='O'||L===own()?rivals()[0]:L})();
 if(tgt==='their'){fx.rec=r*.3;if(msg==='pos'){fx[tb]=r*.35;fx.party=-r*.06}if(msg==='contrast'){fx.opp=-r*.25;fx[tb]=r*.05}if(msg==='attack'){fx.opp=-r*.45*(knownHot().length?1.4:1);fx[tb]=-r*.18;fx.integ=-3}return fx}
 if(tgt==='base'){fx.party=r*.5;fx.rec=r*.4}else{fx.rec=r*.6;if(msg==='pos')fx.app=r*.3}
 if(msg==='contrast'){fx.app=(fx.app||0)+(tgt==='swing'?r*.15:0);fx.opp=-r*.15}
 if(msg==='attack'){fx.opp=-r*.35*(knownHot().length?1.4:1);fx.integ=-3;if(tgt==='swing')fx.other=-r*.12}
 return fx}
const vaTot=()=>Object.values(S.va).reduce((a,b)=>a+b,0);
function vaFix(){let over=vaTot()-Math.floor(S.m.vol);for(const j of [...JOBS].reverse()){while(over>0&&S.va[j.k]>0){S.va[j.k]--;over--}}}
function volWork(note){vaFix();const v=S.va,fx={};
 if(v.canvass){const k=mods('canvass').k;fx.app=.1*v.canvass*k;fx.rec=.18*v.canvass*k}
 if(v.phone){fx.funds=30*v.phone*mods('call').k*poolF();S.pool-=fx.funds}
 if(v.lit)fx.rec=(fx.rec||0)+.2*v.lit*(S.week>=11?1.6:1)*(wx()==='Rain'?.7:1);
 if(v.recruit)fx.vol=Math.round(v.recruit*.3*mods('recruit').k*(.5+Math.random()));
 const tot=vaTot();
 if(tot){apply(fx);note('meter-volunteers','Your volunteers',`${JOBS.filter(j=>v[j.k]).map(j=>`${v[j.k]} ${j.n.toLowerCase()}`).join(', ')}.`,fx,1)}
 if(tot>=.8*S.m.vol&&S.m.vol>=5)S.vs++;else S.vs=0;
 if(S.vs>=(sk('mgmt')>=3?4:3)){const lost=Math.ceil(S.m.vol*.12);S.m.vol-=lost;S.vs=0;vaFix();note('meter-volunteers','Burnout',`${lost} volunteers quit after three heavy weeks in a row. Give them a lighter week.`,{vol:-lost},0)}}
let LM=null;
function hud(){
 const h=$('#hud');h.hidden=['setup','splash','intro','platform','term','climb','mgr','contest','conv','story','oval','midterm','ovyear','inaug','foot','boom','finale','pnight'].includes(S.phase);
 if(h.hidden)return;
 const m=S.m;
 const lp=S.lastPoll,wl=Math.max(0,WEEKS-S.week+1);
 const glance=`<div class="gl"><div class="cd${wl<=3?' hot':''}"><b>${wl}</b><small>week${wl===1?'':'s'} to ${RC().fin||'Election Day'}</small></div><div class="lp">${lp==null?'<small>First poll after week 4</small>':`<small>Poll \u00b7 week ${S.lastPollWk||4}${S.prevPoll!=null?(Math.round(lp)>Math.round(S.prevPoll)?' <b style="color:#22b573">\u25b2</b>':Math.round(lp)<Math.round(S.prevPoll)?' <b style="color:var(--red)">\u25bc</b>':''):''}</small><div class="lpb"><u style="width:${lp}%"></u></div><small>You <b>${Math.round(lp)}%</b> \u00b7 ${esc(RC().os)} <b>${Math.round(100-lp)}%</b></small>`}</div></div>`;
 const strip=`<div class="ofc">${img(RC().ic,'oi')}<div><small>Running for</small><b>${esc(RC().title)}</b><small>${fmtD(wkDate(Math.min(S.week,WEEKS)))} \u00b7 ${wxText()}</small></div>${glance}<button class="opp" data-go="dos" aria-label="Open your opponent’s profile">${img(RC().oic)}<small>vs. ${esc(RC().os)}<br>Tap for profile</small></button><button class="snd" data-go="mus" aria-pressed="${musOn()}">${musOn()?'Music on':'Music off'}</button><button class="snd" data-go="snd" aria-pressed="${!!S.snd}">${S.snd?'Sound on':'Sound off'}</button></div>`;
 const fl=k=>{if(!LM)return '';const d=(m[k]??0)-(LM[k]??0);return (k==='funds'?Math.abs(d)>=50:Math.abs(d)>=.5)?`<em class="fl ${d>0?'up':'dn'}">${d>0?'+':'\u2212'}${k==='funds'?kmoney(Math.abs(d)):Math.round(Math.abs(d))}</em>`:''};
 const cell=(k,l)=>{const v=m[k]??50;const sh={D:'Dem',R:'Rep',I:'Ind',cred:'Cred'}[k];return `<div class="m">${img(MICON[k])}<span>${sh?`<em class="lf">${l}</em><em class="ls">${sh}</em>`:l}${k===own()?' \u2605':''}</span><b>${Math.round(v)}%</b><i><u style="width:${v}%"></u></i>${fl(k)}</div>`};
 h.innerHTML=strip+`<div class="hg">Voters</div>`+[['app','Overall'],['D','Democrats'],['R','Republicans'],['I','Independents']].map(([k,l])=>cell(k,l)).join('')+
 `<div class="hg">You</div>`+[['en','Energy'],['cred','Credibility'],['fam','Family'],['press','Press']].map(([k,l])=>cell(k,l)).join('')+
 `<div class="integ"><div class="tr"><span>Liar</span><span style="display:flex;align-items:center;gap:6px">${img('meter-integrity').replace('<img','<img style="width:22px;height:22px"')}Integrity ${Math.round(m.integ)}</span><span>Truthful</span></div><div class="bar"><u style="left:${m.integ}%"></u></div></div>`+
 `<div class="hl"><span>Funds <b>${kmoney(m.funds)}</b>${fl('funds').replace('class="fl','style="position:relative;right:auto;top:auto" class="fl')}</span><span>Name rec <b>${Math.round(m.rec)}%</b></span><span>Volunteers <b>${Math.floor(m.vol)}</b></span><span>Week <b>${Math.min(S.week,WEEKS)} of ${WEEKS}</b></span></div>`;
 LM={...m};
}

function tip(key,text){
 if(S.tips[key])return '';
 S.tips[key]=1;
 return `<div class="mgr">${img('char-rosa')||MGR}<div><b>Rosa, campaign manager</b><br>${text}</div></div>`;
}


(function(){const a=document.createElement('div');a.id='amb';const g=['\u2605','\u2605','\u2726','\u2022'];for(let i=0;i<16;i++){const e=document.createElement('i');e.textContent=g[i%4];e.style.left=(Math.random()*100)+'%';e.style.fontSize=(8+Math.random()*12)+'px';e.style.setProperty('--o',(.08+Math.random()*.14).toFixed(2));e.style.animationDuration=(18+Math.random()*22)+'s';e.style.animationDelay=(-Math.random()*40)+'s';a.appendChild(e)}document.body.appendChild(a)})();
const TICKF=['Ward 2 pothole count climbs again','City budget hearing runs past 11 p.m.','Local diner unveils the \u201cRecount Reuben\u201d','Library extends weekend hours','Bridge repaint delayed by birds','High school band wins regional title','Yard sign theft reported on three blocks','Farmers market adds Thursday nights','Council debates leaf-blower ordinance, again','Coffee shop poll: 62% want more parking, 38% want more coffee','Transit board approves new bus shelters','Minor-league team announces dollar hot dog night'];
let TICKT='';
function ticker(){const t=$('#tick');if(!t)return;const on=['plan','card','report'].includes(S.phase);t.hidden=!on;if(!on)return;const os=RC().os,lp=S.lastPoll;
 const items=[`${RC().title}: ${Math.max(0,WEEKS-S.week+1)} weeks to ${RC().fin||'Election Day'}`,lp!=null?`Latest poll: ${S.name} ${Math.round(lp)}%, ${os} ${100-Math.round(lp)}%`:`${os} and ${S.name} both say they\u2019re \u201cfocused on the voters\u201d`,`Weather: ${wxText()}`,isNat()?`${os} seen eating a corn dog with a fork`:`${os} spotted at chamber of commerce breakfast`,...(isNat()?NTICK:TICKF).slice(S.week%5,S.week%5+5)];
 const txt=items.join(' \u2022 ');if(txt===TICKT)return;TICKT=txt;const h=items.map(x=>esc(x)).join('<em>\u2605</em>');const sp=t.querySelector('span');sp.innerHTML=h+'<em>\u2605</em>'+h+'<em>\u2605</em>';sp.style.setProperty('--dur',Math.round(txt.length*0.28)+'s')}


globalThis.__tvScope=c=>eval(c);const MUS={theme:'music/01_main_theme.mp3',camp:'music/02_campaign_loop.mp3',tense:'music/03_tension_loop.mp3',win:'music/04_victory_sting.mp3',lose:'music/05_defeat_sting.mp3'};
let MX=null,MB={},MCUR=null,MWANT=null,MSTING=false;
function musOn(){try{return localStorage.getItem('wtwh-mus')!=='0'}catch(e){return true}}
function musFor(){const p=S.phase;return ['debate','debres','night','pnight','contest'].includes(p)||(p==='foot'&&S.ft&&S.ft.stage!=='look')?'tense':['splash','setup','intro','climb','mgr','end','platform','term','conv','inaug','finale','story'].includes(p)?'theme':'camp'}
function mctx(){if(!MX){try{MX=new (window.AudioContext||window.webkitAudioContext)();MX.out=MX.createGain();MX.out.gain.value=.45;MX.out.connect(MX.destination)}catch(e){MX=null}}return MX}
function mload(k){if(MB[k])return MB[k];return MB[k]=fetch(MUS[k]).then(r=>r.arrayBuffer()).then(a=>new Promise((ok,no)=>mctx().decodeAudioData(a,ok,no))).then(b=>{const d=b.getChannelData(0);let i=0,j=d.length-1;while(i<d.length&&Math.abs(d[i])<.0015)i++;while(j>i&&Math.abs(d[j])<.0015)j--;b._s=i/b.sampleRate;b._e=(j+1)/b.sampleRate;return b}).catch(e=>{delete MB[k];throw e})}
function mstop(f=1){if(!MCUR)return;const c=MCUR;MCUR=null;try{const t=MX.currentTime;c.g.gain.cancelScheduledValues(t);c.g.gain.setValueAtTime(c.g.gain.value,t);c.g.gain.linearRampToValueAtTime(0,t+f);c.src.stop(t+f+.05)}catch(e){}}
function mplay(k,loop,onend){const x=mctx();if(!x)return;mload(k).then(b=>{if(loop&&(MWANT!==k||MSTING||!musOn()))return;const src=x.createBufferSource(),g=x.createGain();src.buffer=b;if(loop){src.loop=true;src.loopStart=b._s;src.loopEnd=b._e}g.gain.value=0;src.connect(g);g.connect(x.out);const t=x.currentTime;g.gain.linearRampToValueAtTime(1,t+(loop?1.2:.05));src.start(t,b._s);if(onend)src.onended=onend;if(loop)MCUR={k,src,g};}).catch(()=>{})}
function music(k){MWANT=k;if(!MX||MSTING)return;if(!musOn()){mstop(.4);return}if(MCUR&&MCUR.k===k)return;mstop(1);if(k)mplay(k,true)}
function sting(win){if(!MX||!musOn())return;MSTING=true;mstop(.4);mplay(win?'win':'lose',false,()=>{MSTING=false;MCUR=null;music(musFor())});setTimeout(()=>{if(MSTING){MSTING=false;music(musFor())}},12000)}
document.addEventListener('pointerdown',()=>{if(!musOn())return;const x=mctx();if(!x)return;if(x.state==='suspended')x.resume();if(!MCUR&&!MSTING)music(musFor())},true);

document.addEventListener('visibilitychange',()=>{if(!MX)return;document.hidden?MX.suspend():MX.resume()});

const REGSETS={dist:{sub:{n:'Portland suburbs',ic:'region-portland',w:.45,b:'D',d:'The most voters. Leans Democrat.'},valley:{n:'Mid-Valley',ic:'region-valley',w:.35,b:'I',d:'Salem and farm towns. The swing region.'},central:{n:'Central Oregon',ic:'region-central',w:.2,b:'R',d:'Bend and ranch country. Leans Republican.'}},
 state:{portland:{n:'Portland metro',ic:'region-portland',w:.42,b:'D',d:'Half the state\u2019s voters. Deep blue.'},valley:{n:'Willamette Valley',ic:'region-valley',w:.22,b:'I',d:'Salem, Eugene and farm towns. Swing country.'},coast:{n:'The Coast',ic:'region-coast',w:.07,b:'I',d:'Fishing towns and retirees. Independent streak.'},central:{n:'Central Oregon',ic:'region-central',w:.1,b:'R',d:'Bend and ranch country. Leans Republican.'},eastern:{n:'Eastern Oregon',ic:'region-eastern',w:.09,b:'R',d:'Wheat, cattle and long drives. Deep red.'},southern:{n:'Southern Oregon',ic:'region-southern',w:.1,b:'R',d:'Medford and the rivers. Leans Republican.'}}};
REGSETS.nomination={iowa:{n:'Iowa',ic:'state-iowa',w:.2,b:'party',wk:3,del:40,day:'The Iowa caucuses',d:'First, cold and fond of eye contact.'},newhampshire:{n:'New Hampshire',ic:'state-newhampshire',w:.15,b:'party',wk:4,del:25,day:'The New Hampshire primary',d:'Wants to meet you. Twice.'},nevada:{n:'Nevada',ic:'state-nevada',w:.15,b:'party',wk:6,del:35,day:'The Nevada caucuses',d:'Unions and night shifts.'},southcarolina:{n:'South Carolina',ic:'state-southcarolina',w:.15,b:'party',wk:8,del:60,day:'The South Carolina primary',d:'Church, lunch and long memories.'},super:{n:'Super Tuesday',ic:'card-supertuesday',w:.2,b:'party',wk:10,del:440,day:'Super Tuesday',d:'Fifteen states in one day.'},rest:{n:'The final states',ic:'map-usa',w:.15,b:'party',wk:12,del:400,day:'The last primaries',d:'Everyone who’s left.'}};
REGSETS.general=Object.fromEntries([['pennsylvania','Pennsylvania',19,'Steel, farms and two big cities.',0],['michigan','Michigan',15,'Auto country.',-.5],['northcarolina','North Carolina',16,'Banks, beaches and barbecue.',1.2],['georgia','Georgia',16,'Atlanta against everywhere else.',.8],['arizona','Arizona',11,'Hot, growing and unpredictable.',.6],['wisconsin','Wisconsin',10,'Decided by a stadium’s worth of people.',0],['nevada','Nevada',6,'Works nights.',-.3]].map(([k,n,ev,d,lean])=>[k,{n,ic:'state-'+k,w:1/7,b:'I',ev,d,lean}]));
const REGF=()=>RC().regs?REGSETS[RC().regs]:RC().statewide?REGSETS.state:REGSETS.dist;
const ENDS=[{n:'the Oregon teachers union',fx:{D:2,I:1}},{n:'the state firefighters association',fx:{I:2,R:1,D:1}},{n:'the Farm Bureau',fx:{R:2,I:1}},{n:'a popular former governor',fx:{party:2,rec:2}},{n:'the building trades council',fx:{D:1,I:1,R:1}},{n:'the Oregon Ledger editorial board',fx:{I:2,press:2}}];
const RIV={gloria:{n:'Gloria Vance',ic:'char-rival-gloria',t:'the establishment favorite'},tanner:{n:'Tanner Price',ic:'char-rival-tanner',t:'the startup founder'},walt:{n:'Walt Romero',ic:'char-rival-walt',t:'the union man'},renee:{n:'Renee Okafor',ic:'char-rival-renee',t:'the activist'},state1:{n:'Marcus Hale',ic:'char-rival-state1',t:'the big-city mayor'},state2:{n:'Tasha Reyes',ic:'char-rival-state2',t:'the rising state senator'},nat1:{n:'Eleanor Whitcomb',ic:'char-rival-nat1',t:'the longtime senator'},nat2:{n:'Rafael Dupree',ic:'char-rival-nat2',t:'the southern governor'},nat3:{n:'Buck Tolliver',ic:'char-rival-nat3',t:'the radio host'},nat4:{n:'Nadia Voss',ic:'char-rival-nat4',t:'the tech executive'}};
const POL={
 housing:{n:'Housing',ic:'policy-housing',a:{n:'Build more, faster',d:'Rezone for apartments near transit and cut permit times.',fx:{I:3,D:1,R:-1},rel:{magoo:10,bev:10},win:'Permits doubled and rents leveled off for the first time in a decade.',fail:'Neighbors sued, the rezoning stalled, and rents kept climbing.'},b:{n:'Protect neighborhoods',d:'Slow growth and keep single-family zoning.',fx:{R:2,I:1,D:-2},rel:{magoo:-5},win:'Longtime residents threw you a block party.',fail:'Rents jumped 18% and young families moved out of town.'}},
 roads:{n:'Roads and transit',ic:'policy-roads',a:{n:'Fix-it-first road bond',d:'Borrow to repave and fix bridges before anything new.',fx:{I:2,R:1},rel:{magoo:8},win:'Two hundred blocks repaved on time and under budget.',fail:'The bond money ran out halfway, and the potholes are famous again.'},b:{n:'Bus and bike lanes',d:'Shift road money to frequent buses and protected bike lanes.',fx:{D:3,R:-3},rel:{bev:10,magoo:-10},win:'Bus ridership is up 30% and commutes got shorter.',fail:'The bike lanes sit empty and drivers are furious about the lost lanes.'}},
 schools:{n:'Schools',ic:'policy-schools',a:{n:'Raise teacher pay',d:'A pay bump to stop teachers leaving for other districts.',fx:{D:3,I:1,R:-1},rel:{},win:'Teacher turnover fell by half.',fail:'The raise came with a tax increase nobody had warned about.'},b:{n:'School choice pilot',d:'Let families move their school funding to other schools.',fx:{R:3,D:-3},rel:{magoo:5},win:'Waitlists are long and parents love it.',fail:'Two of the pilot schools closed mid-year and families scrambled.'}},
 safety:{n:'Public safety',ic:'policy-safety',a:{n:'Hire more police',d:'Fill every open officer position and add a downtown patrol.',fx:{R:3,I:1,D:-2},rel:{},win:'Response times dropped and downtown businesses are back.',fail:'Overtime blew the budget and complaints against officers rose.'},b:{n:'Mental health responders',d:'Send counselors, not officers, to mental health calls.',fx:{D:3,I:1,R:-2},rel:{bev:5},win:'Police calls fell and nobody got hurt on a crisis call.',fail:'A responder team was overwhelmed on a violent call, and it made the news.'}},
 jobs:{n:'Jobs',ic:'policy-jobs',a:{n:'Tax breaks to land a chip plant',d:'Offer a big tax deal to bring a factory and its jobs.',fx:{R:2,I:2,D:-1},rel:{magoo:10,bev:10},win:'The plant broke ground and hired 1,200 people.',fail:'The company took the deal, then built in Arizona anyway.'},b:{n:'Union apprenticeships',d:'Pay for trade training with the building unions.',fx:{D:2,I:1},rel:{},win:'Four hundred new electricians and plumbers graduated.',fail:'Half the slots went unfilled and the money sat in an account.'}},
 environment:{n:'Environment',ic:'policy-environment',a:{n:'Wildfire-ready forests',d:'Thin overgrown forests and clear brush near towns.',fx:{R:2,I:2},rel:{hollis:15},win:'A big fire stopped at the thinned line, and a town was saved.',fail:'Crews thinned the wrong areas and the logging company got the profit.'},b:{n:'Climate action plan',d:'Electric buses, solar on city buildings and a carbon target.',fx:{D:3,R:-3},rel:{bev:15,hollis:-15},win:'Energy bills for city buildings fell by a third.',fail:'The plan cost twice the estimate and missed its first target.'}}};

const FPOL={
 veterans:{n:'Veterans',ic:'policy-veterans',a:{n:'Fix the VA waitlist',d:'Pay private doctors when the VA can\u2019t see veterans in 30 days.',fx:{R:2,I:2,D:-1},rel:{},win:'Wait times at Oregon VA clinics fell by half.',fail:'Private clinics overbilled and the program ran out of money in month eight.'},b:{n:'Expand the VA itself',d:'Hire more VA doctors and build two new clinics.',fx:{D:2,I:1,R:-1},rel:{},win:'Two new clinics opened on time.',fail:'The clinics are built but half the doctor jobs are still empty.'}},
 trade:{n:'Trade',ic:'policy-trade',a:{n:'Open export markets',d:'Push trade deals that help Oregon farms and ports.',fx:{R:2,I:2,D:-2},rel:{magoo:5,hollis:10},win:'Port of Portland exports hit a record.',fail:'A factory in Albany moved overseas the month the deal passed.'},b:{n:'Protect Oregon jobs',d:'Back tariffs on goods that compete with Oregon factories.',fx:{D:2,R:1,I:-2},rel:{bev:-5},win:'Two mills reopened and hired back 600 workers.',fail:'Retaliation hit Oregon wheat and hazelnut farmers hard.'}},
 energy:{n:'Energy',ic:'policy-energy',a:{n:'All of the above',d:'Gas, hydro, solar, wind: whatever keeps bills low.',fx:{R:2,I:2,D:-2},rel:{hollis:5},win:'Power bills dropped 8% across the district.',fail:'A gas pipeline leak in Coos County became a national story.'},b:{n:'Clean energy jobs',d:'Tax credits for wind, solar and transmission lines.',fx:{D:3,I:1,R:-2},rel:{bev:15},win:'A solar plant near Bend hired 900 people.',fail:'The tax credits mostly went to out-of-state companies.'}},
 childcare:{n:'Childcare',ic:'policy-childcare',a:{n:'Childcare tax credit',d:'Let parents keep more of what they earn.',fx:{R:2,I:2},rel:{},win:'Families got an average of $2,400 back.',fail:'The credit was too small to change anything, and it cost billions.'},b:{n:'Fund childcare centers',d:'Federal grants to open and staff more centers.',fx:{D:3,I:1,R:-2},rel:{},win:'3,000 new childcare slots opened in Oregon.',fail:'Centers opened but couldn\u2019t hire staff at the pay allowed.'}},
 seniors:{n:'Seniors',ic:'policy-seniors',a:{n:'Cap drug prices',d:'Limit what Medicare pays for the most common drugs.',fx:{D:2,I:3,R:-1},rel:{},win:'Insulin costs for seniors fell to $35 a month.',fail:'Two drug makers pulled a popular medicine off the market in protest.'},b:{n:'Protect Social Security as is',d:'No cuts, no changes, no new taxes.',fx:{I:2,R:1,D:1},rel:{},win:'Seniors trust you, and it shows in every poll.',fail:'The trust fund report got worse, and young voters noticed you did nothing.'}},
 tech:{n:'Tech',ic:'policy-tech',a:{n:'Rural broadband',d:'Federal money to wire every town in the district.',fx:{I:2,R:2,D:1},rel:{bev:5},win:'40 small towns got fast internet for the first time.',fail:'The contractor wired half the towns and went bankrupt.'},b:{n:'Rein in big tech',d:'Privacy rules and limits on how apps target kids.',fx:{D:2,I:2,R:-1},rel:{bev:-10},win:'The bill passed with votes from both parties.',fail:'The rules were so vague that courts threw them out.'}}};
const SPOL={
 wildfire:{n:'Wildfire',ic:'policy-wildfire',a:{n:'Thin the forests',d:'Clear overgrown forest near towns before fire season.',fx:{R:2,I:2},rel:{hollis:15},win:'Two big fires stopped at the thinned lines.',fail:'Crews cleared the wrong areas and a town still burned.'},b:{n:'Fund fire crews and warnings',d:'Year-round crews, cameras and evacuation alerts.',fx:{D:2,I:2,R:-1},rel:{},win:'Every town got its alerts in time. Nobody died.',fail:'The alert system failed during the biggest fire of the year.'}},
 water:{n:'Water',ic:'policy-water',a:{n:'Protect farm water rights',d:'Put farmers first when the rivers run low.',fx:{R:3,I:1,D:-2},rel:{hollis:5},win:'Farms in the Klamath basin got through the drought.',fail:'The salmon run collapsed and the state got sued.'},b:{n:'Fix aging water systems',d:'Replace old pipes in towns with boil notices.',fx:{I:2,D:2,R:-1},rel:{},win:'Thirty towns lifted boil-water notices for good.',fail:'The work ran three years late and twice the cost.'}},
 transit:{n:'Transportation',ic:'policy-transit',a:{n:'Widen I-5',d:'Add lanes through the valley to cut commute times.',fx:{R:2,I:2,D:-2},rel:{magoo:10},win:'The Salem-to-Portland drive got 20 minutes shorter.',fail:'Construction snarled I-5 for three years and traffic is the same.'},b:{n:'Valley commuter rail',d:'Trains between Eugene, Salem and Portland every hour.',fx:{D:3,I:1,R:-3},rel:{bev:10,magoo:-10},win:'The trains are full every morning.',fail:'Ridership is a third of the forecast.'}},
 agriculture:{n:'Agriculture',ic:'policy-agriculture',a:{n:'Cut farm regulations',d:'Fewer permits and inspections for family farms.',fx:{R:3,I:1,D:-2},rel:{hollis:5},win:'Small farms report record sales.',fail:'A pesticide spill traced to a skipped inspection made the news.'},b:{n:'Farmworker housing and pay',d:'State money for housing and an overtime rule for farmworkers.',fx:{D:3,R:-2},rel:{},win:'Farms kept their workers through harvest for the first time in years.',fail:'Some farms cut hours to avoid paying overtime.'}},
 stschools:{n:'Schools',ic:'policy-schools',a:{n:'Smaller class sizes',d:'Hire 2,000 teachers statewide.',fx:{D:3,I:1,R:-1},rel:{},win:'Third-grade reading scores rose for the first time in a decade.',fail:'The state couldn\u2019t find 2,000 teachers, and the money sat unspent.'},b:{n:'Trades and career tech',d:'Welding, nursing and coding programs in every high school.',fx:{I:2,R:2,D:-1},rel:{magoo:5},win:'Graduates walked straight into paying jobs.',fail:'Half the programs had no instructors by fall.'}},
 sthousing:{n:'Housing',ic:'policy-housing',a:{n:'Statewide zoning reform',d:'Allow duplexes and apartments in every city.',fx:{I:2,D:1,R:-2},rel:{magoo:10,bev:10},win:'Housing construction hit a 20-year high.',fail:'Cities sued, and three years later little has been built.'},b:{n:'Rent stabilization',d:'Cap yearly rent increases statewide.',fx:{D:3,R:-3},rel:{magoo:-10},win:'Renters got their first stable year in a decade.',fail:'Landlords pulled units off the market and rents rose anyway.'}}};
const POLSET=o=>['congress','senate'].includes(o)?FPOL:['governor','house'].includes(o)?SPOL:POL;
const POLANY=k=>POL[k]||FPOL[k]||SPOL[k];
const HELDN={vp:'the vice president\u2019s office',president:'the White House',council:'City Hall',mayor:'City Hall',house:'the Capitol in Salem',congress:'the U.S. Capitol',governor:'the governor\u2019s office',senate:'the U.S. Senate'};
const TERMY={council:'two',mayor:'two',house:'two',congress:'two',governor:'four',senate:'six'};
const pickBase=p=>p.split(':')[0];
function regPanel(){if(!RC().fed||!S.reg)return '';return `<div class="vp"><b>${RC().mapn||(RC().statewide?'State map':'District map')}</b> <span class="mute">This is your reach in each region. Field offices keep it up while you\u2019re elsewhere.${isNat()&&S.office!=='nomination'?` You start with ${EVB()} safe electoral votes and need 270.`:''}</span>${S.office==='nomination'?delBar():''}<div class="regs">${Object.entries(REGF()).map(([k,r])=>`<div class="reg">${img(r.ic,'ic')}<b>${r.n}</b><small>${r.d}</small><div class="bar"><u style="width:${Math.round(S.reg[k])}%"></u></div><small>Reach ${Math.round(S.reg[k])}%${S.fo[k]?' \u00b7 \u2605 field office':''}</small>${regTag(k)}</div>`).join('')}</div></div>`}
function regChooser(){const a=ACT.find(x=>x.id===S.rsel);if(!a)return '';const taken=S.picks.filter(p=>p.startsWith('office:')).map(p=>p.split(':')[1]);
 return `<div class="adbw" role="dialog" aria-label="Choose a region"><div class="adb"><b>${a.id==='swing'?'Where are you going?':'Where should the office go?'}</b><p class="mute" style="margin:4px 0 8px">${a.id==='swing'?'A full day of stops in one region. Raises your reach there.':'Costs '+money(offC())+' to open and '+money(offC()/8)+' a week. Adds reach in that region every week.'}</p>${Object.entries(REGF()).map(([k,r])=>`<button class="mopt" data-reg="${k}" ${(a.id==='office'&&(S.fo[k]||taken.includes(k)))||(S.office==='nomination'&&S.ct[k])?'disabled':''}>${img(r.ic)}<span><b>${r.n}</b><small>Reach ${Math.round(S.reg[k])}%${S.fo[k]?' \u00b7 office already open':''}</small><small>${r.d}</small></span></button>`).join('')}<button class="sec" data-go="cancelreg" style="margin-top:8px">Cancel</button></div></div>`}
function fedStart(){S.reg=RC().statewide?{portland:20,valley:26,coast:14,central:14,eastern:9,southern:13}:{sub:22,valley:34,central:18};S.fo={};S.ends=[];S.rv={};S.pend=[];const loc=['gloria','tanner','walt','renee'].sort(()=>Math.random()-.5);const ks=RC().statewide?['state1','state2',loc[0]]:loc.slice(0,3);S.rivals=ks;}
function fedWeek(note){
 let fc=0;for(const k in REGF()){if(S.office==='nomination'&&S.ct[k])continue;S.reg[k]=cl(S.reg[k]-1.2+(S.fo[k]?2.5+Math.min(S.m.vol,40)*.05:0),0,100);if(S.fo[k])fc+=offC()/8}
 if(fc){apply({funds:-fc});note('act-fieldoffice','Field offices',`${Object.keys(S.fo).length} office${Object.keys(S.fo).length>1?'s':''} kept knocking on doors and making calls without you.`,{funds:-fc},1)}
 for(const k in (S.rv||{}))if(S.rv[k].st==='attack'){apply({party:-.6,I:-.3});note(RIV[k].ic,`${RIV[k].n} keeps swinging`,`${RIV[k].n} is still telling anyone who\u2019ll listen that you bought the primary.`,{party:-.6,I:-.3},0)}}
function rivalCard(k){const r=RIV[k],st=(S.rv[k]||{}).st;
 if(st==='endorse')return {id:'rival:'+k,tag:'Primary',art:r.ic,h:`${r.n} is on board`,p:`${r.n}, ${r.t}, calls to concede and offers to campaign with you.`,c:[{t:'Campaign together this week',s:'Their voters follow them',fx:{party:3,I:1,rec:2,en:-6}},{t:'Thank them and keep your distance',s:'It’s polite, but a little cold',fx:{party:1,integ:1}}]};
 if(st==='attack')return {id:'rival:'+k,tag:'Primary',art:r.ic,h:`${r.n} won\u2019t let it go`,p:`${r.n}, ${r.t}, refuses to concede and tells reporters you bought the primary.`,c:[{t:'Meet for coffee and make peace',s:'It might work, or it might not',fx:{en:-4},risk:1},{t:'Hit back in public',s:'Your base cheers, and the party winces',fx:{party:-2,press:-1,R:0,cred:1}},{t:'Ignore it',s:'They keep going',fx:{en:1}}]};
 return {id:'rival:'+k,tag:'Primary',art:r.ic,h:`${r.n} is sulking`,p:`${r.n}, ${r.t}, won\u2019t return your calls. Their supporters are talking about staying home.`,c:[{t:'Ask for their endorsement in person',s:'It costs a day, and the odds are decent',fx:{en:-5},risk:1},{t:'Offer them a job in your office',s:'It’s guaranteed, but it looks like a deal',fx:{integ:-5,party:3}},{t:'Let it go',s:'Some of their voters stay home',fx:{party:-1.5}}]}}
function recCard(k){const x=(S.record||[]).slice().reverse().find(r=>r.k===k);if(!x)return GAFFE;const P=POLANY(k),st=P[x.st];
 if(x.res==='win')return {id:'rec:'+k,tag:'Your record',art:P.ic,h:`Your ${P.n.toLowerCase()} record`,p:`Back home, people remember: ${st.win}`,c:[{t:'Put it in your ads',s:'It costs money and reaches everyone',fx:{rec:2,app:2,funds:-2500}},{t:'Bring it up at every stop',s:'It’s cheaper, but slower',fx:{I:2,en:-4}}]};
 if(x.res==='mixed')return {id:'rec:'+k,tag:'Your record',art:P.ic,h:`Mixed reviews on ${P.n.toLowerCase()}`,p:`A reporter asks about your ${st.n.toLowerCase()} plan. Some of it worked. ${st.fail.split('.')[0]}, at least for a while.`,c:[{t:'Own the mixed results',s:'Honest',fx:{integ:3,cred:1,I:1}},{t:'Call it a total success',s:'It’s easy to fact-check',fx:{integ:-5,cred:-2,party:1}}]};
 return {id:'rec:'+k,tag:'Attack ad',art:P.ic,h:`${RC().os} goes after your record`,p:`A new ad from ${RC().os}: \u201c${st.fail}\u201d It\u2019s running in every market.`,c:[{t:'Take responsibility',s:'It hurts now, but it builds trust',fx:{integ:4,I:-1,cred:1}},{t:'Blame the other side of the aisle',s:'Your base buys it',fx:{integ:-3,party:1,I:-1}},{t:'Change the subject',s:'The ad keeps running',fx:{cred:-2,app:-1}}]}}
function platformView(){const n=Object.keys(S.plat||{}).length,PS=POLSET(S.office);
 return `<section class="panel setup"><h2>Take office: your platform</h2><p class="mute">You\u2019re the new ${RC().win.toLowerCase()}. Pick three policies to push during your ${TERMY[S.office]}-year term, and how you\u2019ll do each one. Every choice wins some voters and loses others, and what happens becomes the record you run on next time.</p>
 ${Object.entries(PS).map(([k,P])=>`<div class="pol${S.plat&&S.plat[k]?' on':''}"><div class="polh">${img(P.ic,'ic')}<b>${P.n}</b>${S.plat&&S.plat[k]?`<button class="chip" data-plat="${k}" data-v="">Remove \u00d7</button>`:''}</div><div class="polo">${['a','b'].map(v=>{const o=P[v],on=S.plat&&S.plat[k]===v;return `<button class="opt" data-plat="${k}" data-v="${v}" aria-pressed="${on}" ${!on&&n>=3&&!(S.plat&&S.plat[k])?'disabled':''}><b>${o.n}</b><small>${o.d}</small><span class="arr">${arrows(o.fx)}</span></button>`}).join('')}</div>${glRow([P.a.n+' '+P.a.d,P.b.n+' '+P.b.d],new Set(),1)}</div>`).join('')}
 <button class="big" data-go="term" ${n===3?'':'disabled'} style="margin-top:10px">${n===3?'Serve your term':`Pick ${3-n} more`}</button></section>`}
function runTerm(){const pr=.52+.05*(sk('mgmt')-2)+.04*(sk('lead')-2)+(S.m.press-50)/400;S.record=S.record||[];S.lastTerm=[];
 for(const [k,v] of Object.entries(S.plat)){const st=POLANY(k)[v],r=Math.random(),res=r<pr?'win':r<pr+.22?'mixed':'fail';const e={k,st:v,res,o:S.office};S.record.push(e);S.lastTerm.push(e);
  const m=res==='win'?1.4:res==='mixed'?.7:-.6;const fx={};for(const b in st.fx)fx[b]=st.fx[b]*(st.fx[b]>0?m:1);apply(fx);apply({rec:res==='win'?4:1,cred:res==='win'?3:res==='fail'?-3:0});
  for(const d in st.rel)S.rel[d]=cl((S.rel[d]??50)+st.rel[d],0,100)}
 S.held=S.office;S.phase='term'}
function termView(){const T0=S.lastTerm||[],g=T0.filter(r=>r.res==='win').length,b=T0.filter(r=>r.res==='fail').length,ttl=RC().win;
 const head=g>=2?`${ttl} ${S.name}: promises kept`:b>=2?`${ttl} ${S.name}\u2019s rocky term`:`${ttl} ${S.name}: a mixed report card`;
 const top=['governor','senate'].includes(S.office),nxt=S.office==='council'?['climb','Choose your next race']:S.office==='congress'?['climb','Choose your next race']:top?['roadgo','Think about the presidency']:['tocongress','Run for Congress'];
 return `<section class="panel rep">${newspaper(head,'card-newspaper',`${TERMY[S.office][0].toUpperCase()+TERMY[S.office].slice(1)} years in, ${S.name} pushed three big changes. ${T0.map(r=>{const st=POLANY(r.k)[r.st];return `${st.n}: ${r.res==='win'?st.win:r.res==='fail'?st.fail:'Some progress, some trouble.'}`}).join(' ')}`,'A look back at the term','',`${HELDN[S.office][0].toUpperCase()+HELDN[S.office].slice(1)}, ${TERMY[S.office]} years on`)}
 <div style="margin-top:10px">${T0.map(r=>{const P=POLANY(r.k),st=P[r.st];return `<div class="rc tm-${r.res}">${img(P.ic,'ic')}<div><b>${st.n}</b><p>${r.res==='win'?st.win:r.res==='fail'?st.fail:'Some of it worked, some of it didn\u2019t. Expect questions.'}</p></div></div>`}).join('')}</div>
 <p class="mute">${top?`There\u2019s one job left above this one. Your record goes with you.`:'Your record goes with you. Opponents will run ads on what failed, and voters will remember what worked. You keep this job while you campaign for the next one, so leave time for it each week.'}</p>
 ${nxt?`<button class="big" data-go="${nxt[0]}">${nxt[1]}</button><button class="sec" data-go="retire">Retire from politics</button>`:'<button class="big" data-go="again">Play again</button>'}</section>`}

const BADGES={boom:['badge-boom','Well, that’s that','Found the briefcase and used it.'],president:['badge-president','President','Won the White House.'],kingmaker:['badge-kingmaker','Power behind the throne','Finished as vice president or in the cabinet.'],firstwin:['badge-firstwin','First win','You won your first election.'],landslide:['badge-landslide','Landslide','Won with 60% or more, or 310 electoral votes.'],comeback:['badge-comeback','Comeback','Won after trailing in the last poll.'],clean:['badge-clean','Clean campaign','Finished with integrity of 85 or higher.'],dirty:['badge-dirty','Mud on your shoes','Finished with integrity of 25 or lower.'],undefeated:['badge-undefeated','Undefeated','Won three races without a loss.'],ironman:['badge-ironman','Iron candidate','Won without ever taking time off.']};
function earnBadges(){(S.career=S.career||[]).push({o:S.office,w:S.result.win,y:S.result.you,ev:S.result.ev});S.badges=S.badges||[];S.cw=(S.cw||0)+(S.result.win?1:0);S.cl=(S.cl||0)+(S.result.win?0:1);const got=[],add=k=>{if(!S.badges.includes(k)){S.badges.push(k);got.push(k)}};const w=S.result.win,y=S.result.you;
 if(w&&S.office==='president')add('president');if(w&&S.cw===1)add('firstwin');if(w&&(y>=60||S.result.ev>=310))add('landslide');if(w&&(S.lastPoll??50)<50)add('comeback');if(S.m.integ>=85)add('clean');if(S.m.integ<=25)add('dirty');if(w&&S.cw>=3&&!S.cl)add('undefeated');if(w&&!S.rested)add('ironman');S.newBadges=got;S.rested=false}
const WM=[
['rail','card-strike','The rail strike','Rail workers walk out at midnight. Half the country’s grain and all of its road salt moves by train.',[
 ['Order them back to work',{eco:7,par:-5,con:2},'Trains rolled by morning. Union halls took your picture down.'],
 ['Lean on the companies for a better deal',{par:5,eco:-4,app:2},'It took nine days and a lot of coffee. The deal held.'],
 ['Stay out of it',{con:3,eco:-7,app:-3},'It lasted three weeks. Somebody will write a book called “Where Was the President?”']]],
['chips','policy-tech','The chip factory','A chipmaker will build in America if you cover a third of the cost. Its last three factories came in late.',[
 ['Write the check',{eco:7,sec:3,bud:-8},'The foundation is poured and 4,000 people have jobs.','They took the money and paused the project for “market conditions.”'],
 ['Offer loans, not cash',{eco:3,bud:-2,con:2},'They grumbled and took it.'],
 ['Pass',{bud:4,sec:-4,eco:-3},'They built it in a country that says yes faster.']]],
['strait','policy-defense','A ship in the Strait of Varro','The island nation of Karsia seized an American cargo ship and its crew of 22. It says they were fishing. They weren’t.',[
 ['Send the Navy to sit nearby',{sec:6,wor:-4,bud:-3},'The crew came home in eleven days.','A collision at 2 a.m. nearly started a war. The crew came home in three months.'],
 ['Negotiate quietly',{wor:5,sec:-3,par:-2},'You traded two fishing licenses and an apology for 22 people.'],
 ['Announce sanctions tonight',{par:4,eco:-3,wor:-2},'Karsia shrugged. The crew spent the winter there.']]],
['drug','policy-seniors','The $900 pill','A company raised the price of an old heart drug from $30 to $900. It’s legal. The CEO has a boat named after the drug.',[
 ['Cap the price by executive order',{app:5,eco:-3,con:-4},'The price dropped, the lawsuits came, and the boat was sold.'],
 ['Fast-track competitors',{eco:4,con:2,app:-2},'It took fourteen months. Then it cost $18.'],
 ['Shame him on television',{par:3,app:2,wor:-1,con:-2},'He cut it to $700 and called it courage.']]],
['bridge','policy-roads','Forty thousand bridges','Engineers hand you a list of bridges that need replacing. It’s alphabetical, and it’s long.',[
 ['Borrow and fix them all',{eco:7,bud:-10,app:2},'Orange cones from coast to coast. Things started working again.','Three states spent it on stadium ramps.'],
 ['Fix the worst five hundred',{eco:3,bud:-4,con:2},'Nobody noticed, which is what a good bridge does.'],
 ['Ask the states to pay',{bud:4,eco:-3,con:-2},'The states formed a task force.']]],
['spy','card-leakfolder','Our spy, their prison','A friendly country caught one of ours going through its trade minister’s desk.',[
 ['Apologize to their leader yourself',{wor:6,sec:-4,par:-2},'It was an awkward call. Things were fixed by spring.'],
 ['Deny everything',{sec:3,wor:-6},'They released the hallway video.'],
 ['Swap a prisoner',{wor:2,sec:2,app:-2,con:-3},'Two people crossed a bridge in the fog, going opposite ways.']]],
['court','act-govern','A seat on the Supreme Court','A justice is retiring. Your list has three names, and everyone in town has already picked a fight over one of them.',[
 ['The favorite of your party',{par:9,con:-7,app:-2},'Confirmed by a single vote. Your party named babies after you.'],
 ['The respected moderate',{con:7,par:-7,app:2},'Confirmed 81 to 19. Your party sent a very short thank-you note.'],
 ['The brilliant unknown',{wor:2,app:2,par:-2,con:-2},'Nobody knew what to attack. Confirmed.','Someone found a law school essay. You had to withdraw and start again.']]],
['flu','card-sick','A new virus in two cities','Sixty cases. Your health chief says it could be nothing, or it could be the only thing anyone remembers about you.',[
 ['Move fast and tell everyone',{sec:7,eco:-6,app:-2},'It fizzled, and half the country says you overreacted. That’s what success looks like.'],
 ['Prepare quietly',{sec:4,eco:1,con:-3},'Shelves were full when it mattered.','It leaked. “What aren’t they telling us?” ran for a month.'],
 ['Wait for better data',{eco:4,sec:-8},'The better data was bad.']]],
['tariffw','policy-trade','A trade war over dishwashers','An ally put a tax on American soybeans because of your tax on its dishwashers.',[
 ['Raise yours again',{par:5,eco:-6,wor:-4},'Soybeans piled up in silos. So did dishwashers.'],
 ['Call it off',{eco:5,wor:4,par:-5},'Farmers cheered. The dishwasher town in Ohio didn’t.'],
 ['Pay the farmers instead',{par:2,bud:-6,app:2},'Expensive, popular, and it solved nothing.']]],
['grid','policy-energy','Eleven hours in the dark','A heat wave knocks out power to nine states. The grid was built for a country with fewer air conditioners.',[
 ['Rebuild the grid',{sec:5,eco:4,bud:-9},'It took years. The lights stayed on through the next one.'],
 ['Order power companies to fix it',{bud:2,eco:-3,con:-2,sec:2},'They did, and put it on everyone’s bill.'],
 ['Hand out generators and hope',{app:3,bud:-2,sec:-5},'Great photos. It happened again in August.']]],
['border','card-secretservice','The crossing','Two thousand families are waiting at a border station built for two hundred.',[
 ['Send judges and beds',{wor:4,sec:2,bud:-5,par:-1},'The line moved. The arguments didn’t.'],
 ['Send troops',{sec:5,wor:-6,par:2},'The line stopped, and so did a lot of allies’ phone calls.'],
 ['Work with their neighbors',{wor:5,sec:-2,con:-2},'Slow, but fewer families made the trip.','The neighbors took the money and changed governments.']]],
['bank','card-economy','The bank with the friendly logo','The country’s ninth-largest bank will run out of money on Thursday. It’s Tuesday.',[
 ['Rescue it',{eco:7,bud:-7,app:-4},'Nobody lost a paycheck. The CEO kept his bonus, and you’ll hear about it forever.'],
 ['Protect the customers and let it fail',{eco:-3,bud:-2,app:4,con:3},'A bad week, then a normal month.'],
 ['Get a bigger bank to buy it',{eco:4,bud:1,par:-4},'Now there are eight.']]],
['storm','card-flood','The storm they named after your aunt','A category 5 hurricane is 40 hours out. Your disaster chief has had the job for six days.',[
 ['Put the military in charge',{sec:6,bud:-4,con:-2},'Trucks were rolling before the rain stopped.'],
 ['Trust your new chief',{con:3,sec:3,bud:-2},'She was ready. She’d been reading the manual since the day you hired her.','He’d been reading the manual since Tuesday. It showed.'],
 ['Go there yourself',{app:5,sec:-4},'You blocked the only runway for three hours.']]],
['pandaz','policy-foreign','The panda ambassador','A rival power offers two pandas as a goodwill gift. Your intelligence chief thinks one of the crates is listening.',[
 ['Accept the pandas',{wor:5,app:3,sec:-4},'They’re adorable. The meeting rooms near the zoo have been moved.'],
 ['Accept them, and X-ray everything',{sec:3,wor:1,con:-2},'It was the crate, the feeding bowl, and the smaller panda’s collar.'],
 ['Politely decline',{sec:4,wor:-5},'Children wrote letters. So many letters.']]],
['asteroid','policy-tech','A one-in-ninety asteroid','Scientists give a mid-sized asteroid a 1-in-90 chance of hitting somewhere near Portugal in nine years.',[
 ['Build something to push it',{sec:5,wor:5,bud:-7},'It worked. Nobody will ever know if it needed to.'],
 ['Pay for better telescopes first',{bud:-2,wor:2,sec:-1},'It’s going to miss. Probably.'],
 ['Leave it to the next president',{bud:3,wor:-5},'Portugal remembers.']]],
['water','policy-water','Two states, one river','Arizona and its neighbors have promised each other more water than the river has. By quite a lot.',[
 ['Impose cuts on everyone',{sec:4,eco:-3,con:-5},'Everyone is furious, and the river reaches the sea.'],
 ['Pay farmers not to plant',{eco:2,bud:-5,con:2},'It bought ten years.'],
 ['Tell them to work it out',{con:3,eco:-5},'They’re in court. They’ll be in court when you’re a statue.']]],
['vets','policy-veterans','The burn pit bill','Veterans exposed to toxic smoke want care for life. It’s the right thing to do, and it costs $280 billion.',[
 ['Sign it all',{sec:4,par:2,app:3,bud:-9},'A man who couldn’t breathe came to the signing with his daughters.'],
 ['Phase it in over ten years',{bud:-3,con:3,app:-2},'Cheaper. Some of them don’t have ten years.'],
 ['Order another study',{bud:4,app:-5,sec:-2},'It’s the fourth study. It says what the first one said.']]],
['ally','policy-foreign','An ally asks for help','Little Estavia says its large neighbor is moving tanks. The neighbor says it’s a parade.',[
 ['Send weapons',{sec:3,wor:5,bud:-6,con:-1},'The parade went home.','The parade didn’t go home. You’re in it now.'],
 ['Call a summit',{wor:6,sec:-2,par:-2},'It took four days, nine drafts and one handshake.'],
 ['Stay out',{bud:4,eco:2,wor:-9},'Estavia has a new flag. Other allies are doing math.']]],
['taxes','issue-taxes','Everyone’s favorite subject','Your economists have three tax plans. Each one is described as “simple” and each is 900 pages.',[
 ['Cut them',{eco:6,bud:-9,app:3},'People spent it. The debt clock got a new digit.'],
 ['Raise them at the top',{bud:8,eco:-3,con:-4},'The money came in. So did the lobbyists.'],
 ['Close the loopholes',{bud:5,eco:2,con:-6},'It turns out every loophole has a senator.']]],
['ai','policy-tech','The machine that writes laws','A company’s AI wrote a bill that three senators introduced without reading. It’s pretty good. That’s the problem.',[
 ['Require a human to sign for every AI decision',{sec:5,eco:-4,con:2},'Slower. Someone is always to blame now, which helps.'],
 ['Let it run and watch closely',{eco:7,sec:-5},'Growth jumped. So did your national security adviser.'],
 ['Set up a commission',{con:3,eco:1,sec:-2},'The commission’s report was written by the machine.']]],
['whistle','char-editor','The whistleblower','A clerk says your own agency has been hiding a safety report about baby formula.',[
 ['Release it today',{integ:6,sec:4,con:2,app:-3},'A terrible week. The clerk got a medal.'],
 ['Fix it first, then tell people',{sec:4,integ:-5},'It got fixed. Then it got out.'],
 ['Fire the person who hid it',{par:3,integ:2,con:-3},'Satisfying. The next person was more careful, in both ways.']]],
['shutz','race-congress','The government runs out of money Friday','Congress wants cuts you hate. Without a deal, parks close and paychecks stop.',[
 ['Take the deal',{con:7,eco:3,par:-7},'The lights stayed on. Your party stopped answering your texts.'],
 ['Hold out',{par:7,eco:-6,app:-2},'Nineteen days. You mostly won. Nobody remembers what.'],
 ['Sign a six-week extension',{con:2,eco:-2,bud:-2},'See you in six weeks.']]],
['rocket','card-jet','The new bomber doesn’t fly in rain','It cost $80 billion. It’s made in 44 states. It can’t get wet.',[
 ['Cancel it',{bud:9,con:-8,sec:-2},'You saved a fortune and lost 44 friends.'],
 ['Fix it',{sec:4,con:4,bud:-7},'It flies in rain now, but not in snow.'],
 ['Buy fewer, and sell some to allies',{wor:2,bud:3,sec:-4},'A desert ally is thrilled.']]],
['wildf','card-wildfire','Six states on fire','There aren’t enough fire crews. There’s a trained crew of 900 across the northern border, and a very proud governor who won’t ask.',[
 ['Ask on the governor’s behalf',{sec:6,wor:3,con:-4},'The crews came. The governor’s still mad.'],
 ['Send the National Guard',{sec:3,bud:-4,app:3},'They dug lines for 31 days.'],
 ['Let the state run it',{con:5,sec:-6},'It rained, eventually.']]],
['school','policy-schools','The reading scores','A third of fourth graders can’t read a paragraph. Every expert agrees, and none of them agree on why.',[
 ['Pay for tutors everywhere',{eco:4,app:2,bud:-6},'Scores moved. You’ll be out of office when it pays off.'],
 ['Tie money to results',{bud:2,eco:2,par:-5},'Scores rose where someone checked, and even more where someone cheated.'],
 ['Leave it to local boards',{con:4,eco:-4},'Local boards were pleased. Fourth graders weren’t polled.']]],
['pardon','act-govern','Pardon season','Your old friend is in prison for something small and stupid. So are 3,000 people who aren’t your friend.',[
 ['Pardon all of them, friend included',{wor:2,app:2,par:-3,integ:1},'Most got jobs. One robbed a bank, and that’s the one on TV.'],
 ['Pardon everyone except your friend',{integ:6,par:-2},'Your friend’s wife no longer speaks to you.'],
 ['Pardon only your friend',{par:2,integ:-9,con:-3},'He sent a fruit basket. It’s evidence now.']]],
['farm','policy-agriculture','Eggs are $14','Bird flu wiped out a tenth of the hens. Breakfast has become political.',[
 ['Import eggs',{eco:4,app:3,par:-4},'Eggs came down. Farmers mailed you some of theirs.'],
 ['Pay farmers to rebuild flocks',{par:4,bud:-4,eco:1},'By summer the hens were back.'],
 ['Tell people to eat oatmeal',{bud:2,app:-6,con:-1},'You were right about the cholesterol. Nobody has forgiven you.']]],
['space','policy-tech','The astronauts are stuck','Two astronauts’ ride home is broken. The backup belongs to a billionaire who’d like a favor.',[
 ['Take the ride and owe the favor',{sec:3,app:3,integ:-5},'They’re home. He wants a launchpad in a wildlife refuge.'],
 ['Ask a rival country',{wor:6,par:-4},'The hatch opened and somebody handed them soup.'],
 ['Fix ours, however long it takes',{sec:2,bud:-5,wor:1},'Eight months. They’ve finished every book on board.']]],
['unionv','char-unionleader','Four million government workers','They want a 9% raise. The last raise was a pizza party.',[
 ['Give them 9%',{par:5,bud:-7},'Morale rose. So did the phone hold times, somehow.'],
 ['Offer 4% and more days off',{bud:-2,con:3,par:-1},'They took it. Fridays are quiet.'],
 ['Freeze pay',{bud:6,par:-5,sec:-3},'The best ones left first.']]],
['port','policy-trade','Something in container 4471','Port scanners found something warm in a shipping container. It could be medical equipment.',[
 ['Close every port for a day',{sec:7,eco:-6},'It was a hospital scanner. The hospital would like it back.'],
 ['Open it quietly',{sec:4,eco:1,integ:-2},'It was not a hospital scanner. You sleep a little worse now.'],
 ['Follow it',{sec:6,con:-3},'It led to a warehouse and eleven arrests.','You lost it on the freeway for six hours. You found it in a mall.']]],
['house2','policy-housing','Nobody under 40 owns a house','The average first home now costs nine years of pay. Your youngest speechwriter lives with a roommate named Gary.',[
 ['Build three million homes',{eco:6,bud:-8,app:2},'Gary moved out.','Two million are “in permitting.”'],
 ['Help with down payments',{app:4,bud:-4,eco:-2},'Everyone had more money, so houses cost more.'],
 ['Cut the rules on building',{eco:5,con:-3,par:-3},'Cranes everywhere. Some of them near things people liked.']]],
['summit','policy-foreign','A handshake with a tyrant','The ruler of Karsia will free 300 political prisoners if you shake his hand on camera.',[
 ['Shake it',{wor:3,par:-5,integ:1},'300 people went home. The photo will be in every book about you.'],
 ['Refuse',{par:4,integ:2,wor:-4},'You kept your hand clean. They’re still there.'],
 ['Send the vice president',{wor:1,sec:1,con:-2},'He freed 150. “Half a handshake,” he said.']]],
['meds','policy-childcare','Childcare costs more than college','Parents are quitting jobs to stay home. Employers are begging you to do something, and they’d like it to be free.',[
 ['National childcare program',{eco:5,par:3,bud:-9},'Two million parents went back to work.'],
 ['Tax credit for employers',{eco:3,con:3,bud:-3,par:-2},'Big companies built daycares with rock walls. Small ones got a form.'],
 ['Say it’s a family matter',{bud:3,eco:-4,app:-3},'Families agreed that it mattered.']]],
['cyber','card-phone','The hospitals are locked','Hackers froze 212 hospitals and want $40 million. A patient is on the table in Tulsa right now.',[
 ['Pay',{sec:-6,eco:2,app:2},'Unlocked in an hour. Eleven more groups took notes.'],
 ['Refuse and restore from backup',{sec:5,app:-3,eco:-2},'Four days on paper charts. Tulsa made it.'],
 ['Hack them back',{sec:7,wor:-5,con:-2},'Their screens all show a cartoon eagle now.','You hacked a dental school by mistake.']]],
['statue','card-protest','The general’s statue','Protesters want a statue in Washington gone. Counter-protesters want it bigger.',[
 ['Move it to a museum',{con:-3,wor:1,app:1,par:2},'It’s in a good room with a long plaque.'],
 ['Leave it',{con:3,par:-3},'It has been there a long time, and so have the arguments.'],
 ['Put another statue next to it',{app:3,bud:-1,con:1,par:-1},'They face each other. Tourists love it.']]],
['oil','policy-energy','Gas hits $6','A refinery fire and a war somewhere else push gas past six dollars. You have a national reserve and a choice.',[
 ['Open the reserve',{eco:6,sec:-6,app:2},'Prices fell. The tanks are a third empty.'],
 ['Drill more',{eco:3,wor:-5,par:1},'It’ll help in about four years.'],
 ['Ride it out',{sec:3,wor:2,eco:-5,app:-4},'Prices came down in March. Memories didn’t.']]],
['robot','policy-transit','Robot trucks','Driverless trucks are ready. Two million truckers have questions, and horns.',[
 ['Approve them',{eco:7,par:-6},'Shipping is cheaper. The truck stop in Tulsa closed.'],
 ['Approve them with a driver on board',{eco:3,con:2,par:-1},'He mostly naps. He’s very safe.'],
 ['Ban them for five years',{par:5,eco:-5},'Truckers named a pie after you.']]],
['adviser','char-chiefofstaff','Your two best people hate each other','Your chief of staff and your national security adviser won’t share an elevator. One has to go.',[
 ['Keep the chief',{con:5,sec:-5},'Congress returns calls. The Situation Room is quieter than you’d like.'],
 ['Keep the adviser',{sec:5,con:-5},'You know everything that’s happening, and none of your bills move.'],
 ['Make them share an office',{sec:2,con:2,integ:-1,app:-1},'It worked. They found someone to hate together. It’s the vice president.','The fish tank incident ended it.']]],
['treaty','policy-environment','The world’s longest meeting','190 countries have a climate deal. It costs jobs in three of your states and it’s the best offer anyone will ever make.',[
 ['Sign it',{wor:8,eco:-4,con:-4},'You signed at 4 a.m. with a borrowed pen.'],
 ['Sign with exceptions for those states',{wor:3,eco:-1,con:2},'France used the word “alas.”'],
 ['Walk out',{eco:4,par:1,wor:-9},'The deal went ahead. The chair was empty, and labeled.']]],
['birthday','card-convention','A very expensive parade','Your staff planned a parade for the nation’s birthday. There are tanks, and a horse that knows you.',[
 ['Full parade',{app:3,par:2,bud:-4,wor:-2},'The horse was the highlight. The tanks cracked Constitution Avenue.'],
 ['Fireworks and a concert',{app:2,wor:2,bud:-2},'Nice night. Two people got engaged near the generator.'],
 ['Cancel and fix a school',{integ:3,eco:1,par:-3},'A school in Dayton has a roof. The horse went home.']]],
['prom','char-policydirector','The promise','Your policy director found a list of everything you promised in Iowa. It’s eleven pages. You’ve done two.',[
 ['Pick the biggest one and do it',{par:6,bud:-5,con:-1},'It passed. Someone in Iowa took down your sign, finally happy.'],
 ['Explain why you can’t',{integ:5,par:-5},'It was honest. Iowa took down your sign, and wasn’t happy about it.'],
 ['Lose the list',{con:1,integ:-6},'Iowa kept a copy.']]],
['late1','char-pollster','The poll on your desk','Your pollster says a popular bill would win you Wisconsin. Your economists say it’s nonsense.',[
 ['Sign the popular nonsense',{app:7,eco:-6},'Wisconsin sent cheese.'],
 ['Veto it and explain',{eco:5,integ:3,app:-5},'You explained it well. It took eleven minutes, and people had four.'],
 ['Let it become law without signing',{eco:-2,app:2,con:1},'Nobody got a photo.']],4],
['late2','card-pac','The donor and the merger','A huge donor’s company wants to buy its only rival. Your party needs his money by Friday.',[
 ['Approve it',{par:7,eco:-4,integ:-6},'The check cleared. So did his prices, upward.'],
 ['Block it',{eco:5,integ:4,par:-7},'He funds Dominic Calder now.'],
 ['Decide after the election',{par:1,con:-3,app:-1},'Everybody knew what that meant.']],4],
['late3','policy-defense','Bring them home?','You could end a small, old deployment now and have the homecoming before the election. The generals want until spring.',[
 ['Home by October',{app:7,sec:-7},'Balloons at the airport. The outpost fell in December.'],
 ['Wait for spring',{sec:5,app:-4,wor:2},'Nobody thanked you. The outpost held.'],
 ['Bring half home',{app:3,sec:-2,con:-1},'You got half the balloons.']],4],
['late4','card-economy','One more round of checks','A $500 check to every household, two months before people vote. Your name would be on it.',[
 ['Send them, with your name and all',{app:7,bud:-8,integ:-3},'People spent them on tires and one very nice dinner.'],
 ['Send them without your name',{app:3,bud:-7,integ:3},'People thanked the mail carrier.'],
 ['Don’t',{bud:5,app:-4},'You were correct, and your next rally was very quiet.']],4]];
const WMAP=Object.fromEntries(WM.map(m=>[m[0],m]));
Object.assign(WMAP,{
midcamp:['midcamp','card-wave','The midterms','Every House seat and a third of the Senate is up in six weeks. If your party loses Congress, your next two years get very long.',[
 ['Campaign everywhere yourself',{par:6,app:-3,sec:-3},'Thirty-one cities. You lost your voice in Toledo.'],
 ['Raise money and stay out of sight',{par:3,app:1,con:-2},'Some of your own candidates thanked you for not visiting.'],
 ['Stay presidential, and let them fend for themselves',{sec:3,wor:2,par:-7},'You looked great. They noticed.']]],
recess:['recess','card-economy','The word starts with R','Two bad quarters in a row. Economists have stopped saying “soft patch.”',[
 ['Spend big, right now',{eco:12,bud:-12},'It worked, and your grandchildren would like a word.'],
 ['Cut spending and wait',{bud:7,eco:3,par:-7},'Slow, grim and steady.'],
 ['Say the word “resilient” a lot',{par:2,eco:-3,app:-4},'People were resilient. They were also laid off.']]],
shut:['shut','race-congress','Congress has stopped returning calls','Nothing moves. Your own bill to name a post office died in committee.',[
 ['Invite the leaders to dinner, weekly',{con:12,par:-5},'By week six they were bringing wine.'],
 ['Govern by executive order',{par:6,con:-5,sec:2},'Things got done. Half of it’s in court.'],
 ['Take it to the public',{app:4,con:-3},'Good speech. The post office still has no name.']]],
chall:['chall','char-rival-nat1','A challenge from your own side','Senator Eleanor Whitcomb says your party deserves better, and she’s renting offices in Iowa.',[
 ['Give the party what it wants',{par:12,con:-5,app:-4},'She closed the offices. You signed three things you didn’t love.'],
 ['Offer her a job',{par:7,integ:-4,con:1},'Madam Ambassador looks happy in Lisbon.'],
 ['“Let her run.”',{app:4,par:-4,integ:2},'She ran a while. It got expensive, and then it got quiet.']]],
impeach:['impeach','card-subpoena','Articles of impeachment','The House has voted. The Senate trial starts Monday. Your lawyers have stopped making jokes.',[
 ['Fight it in the Senate',{par:5,con:-6},'Acquitted. You kept the job and the nickname.'],
 ['Admit mistakes and ask for censure',{integ:8,con:6,par:-6,app:-5},'A long, bad speech that worked.'],
 ['Resign',{},'']]]});

/* ===== PRESIDENTIAL RUN ===== */
const CONT={3:'iowa',4:'newhampshire',6:'nevada',8:'southcarolina',10:'super',12:'rest'};
const NATCARD=['lobby','cablebait','hotmic','shutdown','superpac','hecklers','memo','wave'];
const EVB=()=>S.party==='D'?226:S.party==='R'?219:223;
const offC=()=>({nomination:30000,president:80000,reelect:80000}[S.office]||4000);
const NENDS=[{n:'the national teachers union',fx:{D:2,I:1}},{n:'the firefighters',fx:{I:2,R:1,D:1}},{n:'the farmers’ federation',fx:{R:2,I:1}},{n:'two former secretaries of state',fx:{cred:3,I:1}},{n:'the building trades',fx:{D:1,I:1,R:1}},{n:'the nation’s biggest newspaper',ed:1,fx:{I:2,press:2}},{n:'a country singer everyone likes',fx:{rec:3,I:1}},{n:'forty retired generals',fx:{cred:3,R:1}}];
const NTICK=['Senate cafeteria raises soup price, blames other party','Capitol tour group accidentally votes on amendment','Poll: 71% tired of polls','Bald eagle steals reporter’s sandwich on live TV','Lobbyist shortage reported, then denied by lobbyists','Pentagon loses spreadsheet of lost spreadsheets','Mint considers $3 coin nobody asked for','Weather service: outside again today','Filibuster enters second day, topic now birds','National park bear declines to comment'];
const isNat=()=>!!RC().nat;
const pyr=()=>S.pyoff||0;
function natStart(o,m0){const m=S.m,O=own();
 S.rel=S.rel||{};S.fo={};S.ends=[];S.pend=[];S.sick=null;
 if(o==='nomination'){S.reg={iowa:20,newhampshire:20,nevada:16,southcarolina:16,super:12,rest:8};S.ct={};S.del={you:0,nat1:0,nat2:0,nat3:0,nat4:0};S.out=[];S.rv={};S.rivals=['nat1','nat2','nat3','nat4'];S.lastC=null;
  S.rst={nat1:42+(S.heir?8:0),nat2:37+Math.random()*4,nat3:37+Math.random()*4,nat4:36+Math.random()*4};
  m.funds=Math.round(420000+Math.min(m0.funds,200000)*.8);m.rec=Math.max(S.vp?70:30,m0.rec*.6);m[O]=cl(48+(m0[O]-50)*.35+(S.vp?8:0),30,75);m.vol=Math.max(m.vol,8);m.opp=RACES[o].opp0+(S.heir?4:0)-(S.vp?6:0)}
 else{const re=o==='reelect',t=['pennsylvania','michigan','wisconsin','arizona','georgia','northcarolina','nevada'];S.reg={};t.forEach(k=>S.reg[k]=(re?34:24)+Math.random()*8|0);
  m.funds=re?6000000:Math.round(2500000+Math.min(m0.funds,1000000)*.6);m.rec=re?96:Math.max(65,m0.rec*.95);m.vol=Math.max(m.vol,20);
  if(re){const w=S.wh.st;m[O]=cl(40+w.par*.45,30,85);if(O!=='I')m.I=cl(w.app,15,80);rivals().forEach(b=>m[b]=cl(w.app*.5+4,8,45));m.cred=cl(35+(w.sec+w.wor)*.2,20,80);m.en=80}
  else{m[O]=cl(58+(m0[O]-50)*.4,50,82);if(O!=='I')m.I=cl(44+(m0.I-42)*.5,35,62);rivals().forEach(b=>m[b]=cl(27+(m0[b]-30)*.3,20,42))}
  if(!re)S.rv=S.rv||{}}
 apply({})}
const natFlash=o=>o==='nomination'?`${MGRS[S.mgr].n} is on board. Six rounds of voting, 1,000 delegates, and you need the most. ${S.vp?'Being vice president helps with the name.':'You start with '+money(S.m.funds)+'.'}`:o==='reelect'?`${MGRS[S.mgr].n} is back. You have ten weeks, the plane, and a country to run.`:`The general election starts now: seven swing states, and 270 electoral votes wins. You have ${money(S.m.funds)}.`;
/* contests */
function cScore(k){return S.reg[k]*.42+S.m[own()]*.42+(S.m.cred-50)*.15+(S.nmom||0)+3}
const AFF={iowa:{nat3:7,nat1:2},newhampshire:{nat3:5,nat4:3},nevada:{nat4:8,nat2:2},southcarolina:{nat2:10},super:{nat1:6},rest:{nat1:3}};
function runContest(k){const G=REGSETS.nomination[k],inr=S.rivals.filter(r=>!S.out.includes(r));
 const w={you:Math.pow(cl(cScore(k)+Math.random()*8-4,10,99)/40,2.3)};inr.forEach(r=>w[r]=Math.pow(cl(S.rst[r]+((AFF[k]||{})[r]||0)+Math.random()*10-5,10,99)/40,2.3));
 const t=Object.values(w).reduce((a,b)=>a+b,0),res=Object.keys(w).map(r=>({r,p:w[r]/t*100})).sort((a,b)=>b.p-a.p);
 let left=G.del;const el=res.filter(x=>x.p>=12),et=el.reduce((a,x)=>a+x.p,0);res.forEach(x=>{x.d=el.includes(x)?Math.round(G.del*x.p/et):0});
 res.forEach(x=>S.del[x.r]+=x.d);const won=res[0].r==='you',pl=res.findIndex(x=>x.r==='you')+1;
 S.nmom=won?5:pl===2?1:-2;apply({rec:won?5:2,party:won?2:pl>3?-2:0});S.ct[k]=res;S.lastC={k,res,pl,drop:null};
 if(k!=='iowa'&&k!=='rest'){const alive=S.rivals.filter(r=>!S.out.includes(r));if(alive.length>1){const d=alive.sort((a,b)=>S.del[a]-S.del[b])[0];S.out.push(d);S.lastC.drop=d;alive.filter(r=>r!==d).forEach((r,i,a)=>S.rst[r]+=S.del[r]===Math.max(...a.map(x=>S.del[x]))?6:3);
  const e=.35+(S.m.integ-50)/200,x=Math.random();S.rv[d]={st:x<e?'endorse':x<e+.25?'attack':'sulk'};if(S.rv[d].st==='endorse')S.nmom+=2;S.pend=(S.pend||[]).concat('rival:'+d)}}
 S.month&&(S.month.head=headline());S.phase='contest'}
const rn=r=>r==='you'?S.name:RIV[r].n;
const lead=()=>S.rivals.slice().sort((a,b)=>S.del[b]-S.del[a])[0];
function delBar(){const a=Object.entries(S.del).filter(([k,v])=>v>0||k==='you').sort((x,y)=>y[1]-x[1]);
 return `<div class="dels">${img('meter-delegates')}<div><b>Delegates</b>${a.map(([k,v])=>`<div class="dl2${k==='you'?' me':''}"><span>${esc(rn(k).split(' ').pop())}${S.out.includes(k)?' <small>(out)</small>':''}</span><i><u style="width:${Math.min(100,v/5.01)}%"></u></i><b>${v}</b></div>`).join('')}</div></div>`}
function contestView(){const C=S.lastC,G=REGSETS.nomination[C.k],w=C.pl===1,last=C.k==='rest',win=S.del.you>S.del[lead()];
 return `<section class="panel night">${img(G.ic,'big2')}<span class="mute">${esc(G.day)}</span><h2>${w?`You win ${esc(G.n)}!`:C.pl===2?`Second in ${esc(G.n)}`:`${['','','','Third','Fourth','Fifth'][C.pl]} in ${esc(G.n)}`}</h2>
 ${C.res.map(x=>`<div class="row ${x.r==='you'?'you':'them'}"><span>${esc(rn(x.r).split(' ').pop())}</span><div class="b"><u style="width:${x.p}%${x.r==='you'?'':';background:#7c849e'}"></u></div><span>${Math.round(x.p)}%</span></div>`).join('')}
 <p class="mute">${G.del} delegates up for grabs. You got ${C.res.find(x=>x.r==='you').d}.${C.drop?` <b>${esc(RIV[C.drop].n)} is dropping out.</b>`:''}</p>${delBar()}
 ${last?`<p><b>${win?'You have the most delegates. The nomination is yours.':`${esc(RIV[lead()].n)} has the most delegates.`}</b></p>`:''}
 <button class="big" data-go="contnext">${last?(win?'On to the convention':'Take the phone call'):'Back on the road'}</button>
 ${!last&&Object.keys(S.ct).length>=2&&!w?'<button class="sec" data-go="dropout">Drop out of the race</button>':''}</section>`}
function regTag(k){const G=REGF()[k];if(S.office==='nomination'){const r=S.ct&&S.ct[k];if(r){const p=r.findIndex(x=>x.r==='you')+1;return `<small class="rt ${p===1?'g':'x'}">${p===1?'Won':'Done, '+['','','2nd','3rd','4th','5th'][p]}</small>`}return `<small class="rt">Votes week ${G.wk}<br>${G.del} delegates</small>`}
 if(isNat()){const m=stM(k);return `<small class="rt ${m>2.5?'g':m<-2.5?'b':'x'}">${m>2.5?'Leaning you':m<-2.5?'Leaning '+esc(RC().os):'Toss-up'}<br>${G.ev} votes</small>`}return ''}
const avgReg=()=>{const v=Object.values(S.reg);return v.reduce((a,b)=>a+b,0)/v.length};
function stM(k,sh=share()){const G=REGF()[k];return (sh-50)*.5+(S.reg[k]-avgReg())*.2+(S.party==='R'?G.lean:S.party==='D'?-G.lean:0)}
/* convention */
const MATES={steady:{n:'Harold Penn',ic:'char-vp-steady',t:'The safe choice',d:'Thirty years in government and not one interesting quote.',fx:{cred:6,I:2,party:-2}},star:{n:'Lucia Marsh',ic:'char-vp-star',t:'The exciting choice',d:'Fills arenas. Also once live-streamed a closed meeting.',fx:{party:5,vol:12,cred:-4}},general:{n:'Gen. Ruth Kessler',ic:'char-vp-general',t:'The retired general',d:'Respected by the other side. Your own side has questions.',fx:{other:4,I:2,party:-3}}};
const SPCH={unity:{n:'“We’re all in this together”',fx:{I:4,party:-2}},fight:{n:'“They broke it. We’ll fix it.”',fx:{party:5,I:-3}},plain:{n:'Eleven plain minutes, no slogans',fx:{integ:4,cred:3,press:-2}}};
function convView(){const c=S.cv||{};return `<section class="panel setup">${img('card-convention','big2')}<h2 style="text-align:center">The convention</h2><p class="mute" style="text-align:center">You’re your party’s nominee for president. Pick a running mate and a speech before the balloons drop.</p>
 <h3 class="grp">Running mate</h3>${Object.entries(MATES).map(([k,m])=>`<button class="mopt" data-cv="mate:${k}" aria-pressed="${c.mate===k}">${img(m.ic)}<span><b>${m.n}</b><small>${m.t}. ${m.d}</small><span class="arr">${arrows(m.fx)}</span></span></button>`).join('')}
 <h3 class="grp">Your speech</h3>${Object.entries(SPCH).map(([k,m])=>`<button class="mopt" style="grid-template-columns:1fr" data-cv="sp:${k}" aria-pressed="${c.sp===k}"><span><b>${m.n}</b><span class="arr">${arrows(m.fx)}</span></span></button>`).join('')}
 <button class="big" data-go="accept" ${c.mate&&c.sp?'':'disabled'} style="margin-top:10px">Accept the nomination</button></section>`}
/* story beats */
function story(o){S.st=o;S.phase='story';save();render();window.scrollTo(0,0)}
function storyView(){const gs=new Set(),o=S.st;return `<section class="panel ev"><span class="tag">${o.tag}</span><div class="art" style="margin-top:10px">${img(o.art)||ART.flag}</div><h2>${esc(o.h)}</h2>${o.p.map(x=>`<p>${gl(esc(x),1,gs)}</p>`).join('')}
 <div class="choices">${o.c.map(x=>`<button class="choice" data-st="${x.go}">${esc(x.t)}${x.s?`<small>${esc(x.s)}</small>`:''}${x.fx?`<span class="arr">${arrows(x.fx)}</span>`:''}</button>`).join('')}</div></section>`}
const jobN=()=>S.office==='senate'?'senator':'governor';
function vpCall(){S.vpd=1;S.vpw=Math.random()<.5;S.vpp=(S.vpw?50:47)+(Math.random()*4|0);const y=2036+pyr();
 story({tag:`Summer ${y}`,art:'card-call',h:'The phone rings at 6:40 a.m.',p:[`It’s Diane Holloway. Last night she won your party’s nomination for president. She wants you on the ticket as vice president, and she needs an answer by Friday.`,`You’ve been ${jobN()} for eighteen months. Say yes too early and you’re a trivia answer. Say no and somebody else becomes the heir.`,`The latest poll has her at ${S.vpp}%. Polls have been wrong before.`],c:[
  {go:'vpyes',t:'Say yes',s:'If she wins, you’re first in line. If she loses, you’re half the reason.'},{go:'vpno',t:'Say no and keep your job',s:'You finish what you started. She won’t ask twice.'},{go:'vpother',t:'Suggest Eleanor Whitcomb instead',s:'The party owes you one. So does Whitcomb.',fx:{party:3,rec:-2}}]})}
function newMood(){S.mood=Math.round(Math.random()*12-6)}
const MOODT=()=>S.mood>=3?'It looks like a good year for your party. Everyone else has noticed too.':S.mood<=-3?'It looks like a rough year for your party. The nomination might not be worth much.':'Nobody can tell whose year it is.';
function road(){if(S.mood==null)newMood();const y=2040+pyr(),w=S.waits||0;
 story({tag:`${y-1}`,art:'race-president',h:w>2?'You’re still here?':w?'Is it now or never?':'Is it your turn?',p:[`The ${y} presidential race starts in a few months. ${S.vp?'You’re the vice president, so everybody assumes you’re running. That includes the people who’d like you not to.':S.heir?'President Holloway isn’t running again. Eleanor Whitcomb is vice president now, in the job you turned down, and she’s the front-runner.':'The field is open, and at least four people think it’s theirs.'}`,MOODT(),w>2?'You’ve done this a few times now. A columnist called you “a tradition.” The airport in Des Moines knows your order.':w?'You’ve seen one of these go by already. The young staffers have started calling you “a respected figure.”':'Go too early and you’ll look hungry. Wait too long and you’ll look like furniture.'],c:[
  {go:'run',t:'Run for president',s:'Iowa votes first. Pack a coat.'},...(w<2?[{go:'wait',t:'Wait four years',s:'A new mood, more experience and less name recognition',fx:{cred:4,rec:-6}}]:[]),{go:'retire',t:'Retire from politics',s:'End your career here and see how it adds up'}]})}
function lostNom(q){const L=S.leadr=lead(),n=RIV[L].n;(S.career=S.career||[]).push({o:'nomination',w:false,y:S.del.you,yr:2040+pyr()});
 story({tag:'The phone call',art:RIV[L].ic,h:`${n} is on the line`,p:[q?`You’re out. ${n} is calling anyway, which is either gracious or a victory lap.`:`${n} won the nomination. ${S.del.you>S.del[L]*.7?'You came close enough that it stings.':'It wasn’t close, and they’re being polite about it.'}`,`For months you called each other unfit for office. Now there’s a pause, and then: “So. Are you going to help me or not?”`],c:[
  {go:'lnend',t:'Endorse them warmly at the convention',s:'Swallow it. Everybody else does.',fx:{party:4,integ:-2}},{go:'lnargue',t:'Keep arguing',s:'You meant what you said in March',fx:{rec:4,party:-4}},{go:'lnhome',t:'Go home and say nothing',s:'It’s quiet, and people read into it',fx:{fam:6,rec:-3}}]})}
function generalNews(kind){const n=RIV[S.leadr].n,won=Math.random()<.5+S.mood/30;S.lnw=won;
 if(!won||kind==='home')return story({tag:'November',art:won?'card-convention':'end-concession',h:won?`${n} wins the White House`:`${n} loses in November`,p:[won?`You watched from your couch. ${n} thanked forty people by name, and you weren’t one of them.`:`Your party lost, and within an hour three columnists wrote that it should have been you. You read all three.`],c:[{go:'road4',t:won?'Eight years is a long time':'Think about next time',s:won?'You’d have to wait out two terms':''},{go:'retire',t:'Retire from politics'}]});
 story({tag:'The offer',art:'race-cabinet',h:'“About those things I said in March”',p:[kind==='argue'?`${n} won without your help. In March you called them “a danger to the republic.” On Tuesday they offered you a cabinet job. Nobody in Washington finds this strange.`:`${n} won, and they remember who stood on that stage. There’s a seat at the table with your name on it.`,'You’d run a big department and serve someone else’s agenda. If something goes wrong in there, it’s yours.'],c:[
  {go:'cab:transport',t:'Secretary of Transportation',s:'Bridges, trains and one very angry airline'},{go:'cab:interior',t:'Secretary of the Interior',s:'Parks, water and a bear with a lawyer'},{go:'cab:commerce',t:'Secretary of Commerce',s:'Nobody knows what it does. That’s the appeal.'},{go:'cabno',t:'Turn it down',s:'Keep your independence and lose the platform',fx:{integ:4,rec:-3}}]})}
const CABS={transport:['Transportation',['You opened 400 bridges and cut every ribbon yourself.','An airline lost 9,000 suitcases in one weekend, and you became the face of it.']],interior:['the Interior',['You settled a forty-year water fight and got a trail named after you.','A bear got into a gift shop on your watch. The hearing lasted six hours.']],commerce:['Commerce',['Exports hit a record, and you finally learned what the department does.','A deputy rounded up the jobs numbers. You found out from a reporter.']]};
function storyDo(c){const o=S.st.c.find(x=>x.go===c);if(!o)return;if(o.fx)apply(o.fx);snd('stamp');const y=2036+pyr();
 if(c==='vpyes'){(S.career=S.career||[]).push({o:'vp',w:S.vpw,yr:y});
  if(S.vpw){S.vp=1;S.held='vp';S.pyoff=pyr()+4;apply({rec:25,party:5,fam:-6});S.plat=null;S.lastTerm=[];newMood();return story({tag:`${y} to ${y+4}`,art:'race-vp',h:`Vice President ${S.name}`,p:['You won. In four years you attended eleven funerals, broke two tied votes and cut the ribbon on a submarine.','You had lunch with the president every Tuesday. She asked your opinion twice.','Then President Holloway surprised everybody: one term was enough. She’s going home, and every camera in the country swung around to you.'],c:[{go:'road',t:'Think about what’s next'}]})}
  S.stain=1;apply({rec:14,party:-4,cred:-2});return story({tag:`November ${y}`,art:'end-concession',h:'The ticket loses',p:['You lost by a point and a half. By midnight two of Holloway’s aides had told reporters it was your debate answer.','More people know your name now. They know it from a losing sign.'],c:[{go:'vpback',t:`Go back to being ${jobN()}`}]})}
 if(c==='vpno'||c==='vpother'){S.heir=S.vpw?1:0;return story({tag:`November ${y}`,art:S.vpw?'card-convention':'card-newspaper',h:S.vpw?'She won without you':'She lost without you',p:[S.vpw?'Holloway won, with Senator Eleanor Whitcomb beside her. That was your spot on the balcony. Whitcomb is first in line now.':'Holloway lost by two points, and Whitcomb went down with her. You look like a genius. You’re careful not to smile about it.'],c:[{go:'vpback',t:`Finish your term as ${jobN()}`}]})}
 if(c==='vpback'){runTerm();save();render();window.scrollTo(0,0);return}
 if(c==='road')return road();
 if(c==='road4'){S.pyoff=pyr()+(S.lnw?8:4);S.waits=(S.waits||0)+1;S.heir=0;newMood();return road()}
 if(c==='wait'){S.pyoff=pyr()+4;S.waits=(S.waits||0)+1;S.heir=0;newMood();return road()}
 if(c==='retire')return finale(S.cabin?'cabinet':S.vp?'vp':'retire');
 if(c==='run'){S.next='nomination';S.pmgr=S.mgr;S.phase='mgr';save();render();window.scrollTo(0,0);return}
 if(c==='lnend')return generalNews('endorse');if(c==='lnargue')return generalNews('argue');if(c==='lnhome')return generalNews('home');
 if(c==='cabno')return story({tag:'January',art:'card-movingboxes',h:'You stay out of it',p:['The job went to a man who’d never seen the building. Reporters still call you first when it goes wrong.'],c:[{go:'road4',t:'Wait for your next chance'},{go:'retire',t:'Retire from politics'}]});
 if(c.startsWith('cab:')){const [n,t]=CABS[c.slice(4)],g=Math.random()<.45+(sk('mgmt')-2)*.08;S.cabin=1;S.lnw=true;apply({rec:g?10:7,cred:g?8:-6,party:3});(S.career=S.career||[]).push({o:'cab',w:g,n,yr:2041+pyr()});
  return story({tag:`${2041+pyr()} to ${2049+pyr()}`,art:g?'race-cabinet':'act-hearing',h:g?'A good run in the cabinet':'A long run in the cabinet',p:[`You ran the Department of ${n} for eight years. ${t[g?0:1]}`,'You served someone else’s agenda and defended things you wouldn’t have done. You also know every world leader’s coffee order. The next race is open.'],c:[{go:'road4',t:'Take another shot at the presidency'},{go:'retire',t:'Retire from politics'}]})}
 if(c==='reel'){S.wh.run=1;S.phase='oval';whQ();save();render();window.scrollTo(0,0);return}
 if(c==='stepdown'){S.wh.run=0;S.wh.st.con=cl(S.wh.st.con+8);S.wh.st.par=cl(S.wh.st.par-8);S.phase='oval';whQ();save();render();window.scrollTo(0,0);return}}
/* election night, 270 */
function presResult(){const nat=share(Math.random()*5-2.5),G=REGF(),st=Object.keys(G).map(k=>({k,m:stM(k,nat)+Math.random()*4-2,ev:G[k].ev})),ev=EVB()+st.reduce((a,x)=>a+(x.m>0?x.ev:0),0);
 S.result={you:50+(nat-50)*.45,win:ev>=270,ev,st:st.sort(()=>Math.random()-.5)}}
function pnightView(){const G=REGF();return `<section class="panel night">${img('map-usa','big2')}<span class="mute">Election night</span><h2>First to 270</h2>
 <div class="evb"><u id="evy" style="width:${EVB()/5.38}%"></u><s id="evt" style="width:${(445-EVB())/5.38}%"></s><i></i></div><div class="evn"><b id="evyn">${EVB()}</b><span>270 to win</span><b id="evtn">${445-EVB()}</b></div>
 <div class="sts">${S.result.st.map(x=>`<div id="s-${x.k}">${img(G[x.k].ic)}<b>${G[x.k].n}</b><small>${x.ev} · too close</small></div>`).join('')}</div><p class="mute" id="pcall">The safe states are in. Seven to go.</p></section>`}
function runPnight(){const red=matchMedia('(prefers-reduced-motion:reduce)').matches,R=S.result,G=REGF();let y=EVB(),t=445-y,i=0;
 const step=()=>{if(S.phase!=='pnight'||!$('#evy'))return;const x=R.st[i++],w=x.m>0;w?y+=x.ev:t+=x.ev;const e=$('#s-'+x.k);e.className=w?'y':'t';e.querySelector('small').textContent=`${x.ev} · ${w?'yours':RC().os}`;
  $('#evy').style.width=y/5.38+'%';$('#evt').style.width=t/5.38+'%';$('#evyn').textContent=y;$('#evtn').textContent=t;$('#pcall').textContent=`${G[x.k].n} goes to ${w?S.name:RC().os}${Math.abs(x.m)<1?' by a hair':''}.`+(y>=270&&y-(w?x.ev:0)<270?` That’s it. ${S.name} wins.`:t>=269&&t-(w?0:x.ev)<269?` ${RC().os} has it.`:'');
  if(i<R.st.length)setTimeout(step,red?0:1500);else setTimeout(()=>{if(S.phase!=='pnight')return;S.phase='end';earnBadges();save();render();if(R.win){confetti();snd('win')}else snd('bad');sting(R.win)},red?0:2400)};
 setTimeout(step,red?0:1500)}
/* ===== THE WHITE HOUSE ===== */
const WHL={eco:['Economy','📈'],sec:['Safety','🛡️'],wor:['World','🌍'],bud:['Budget','💵'],con:['Congress','🏛️'],par:['Your party','🎈'],app:['Voters','🗳️']};
const SEAS=['Winter','Spring','Summer','Fall'];
const whY=()=>Math.ceil(S.wh.q/4),whBase=()=>2041+pyr()+(S.wh.t===2?4:0);
const whW=()=>S.wh.t===2?.5:[.25,.7,.9,1.5][whY()-1];
const whN=()=>S.wh.t===2?['You’re not on a ballot again. Voters still have opinions, but history is the harsher grader.','Midterms are this fall. Your party would like you to remember that.','People have started saying “legacy” to your face.','Your last year. Everyone’s being very nice to you.'][whY()-1]:['You have four years. Voters aren’t watching yet, so do what you think is right.','Midterms are this fall. Your party is counting votes, and Congress is on the line.','The midterms are over. The next campaign has quietly started.','Election year. Voters are watching everything, and they remember the state of the country.'][whY()-1];
function whStart(){const a=S.result?S.result.you:52,M=S.mate;S.wh={t:1,q:1,days:0,st:{eco:46+Math.random()*10|0,sec:50,wor:50,bud:48,con:52,par:cl(Math.round(S.m[own()]),45,80),app:cl(Math.round(50+(a-50)*1.4),42,66)},used:[],fol:[],done:[],yr0:null};
 const w=S.wh.st;if(M==='general')w.sec+=8;if(M==='steady')w.con+=8;if(M==='star')w.par=cl(w.par+8);S.wh.yr0={...w};S.held='president';whQ()}
function whQ(){const W=S.wh,y=whY(),n=W.t===2?1:2,L=[];W.res=null;
 if(W.q===8)L.push('midcamp');
 const sp=(k,c)=>{if(c&&!W.used.includes(k+W.t)&&L.length<n){W.used.push(k+W.t);L.push(k)}};
 sp('impeach',y>=2&&(S.m.integ<32||W.st.con<14)&&Math.random()<.6);sp('recess',W.st.eco<28);sp('shut',W.st.con<24);sp('chall',W.t===1&&y===3&&W.st.par<34);
 while(L.length<n){let pool=WM.filter(m=>!W.used.includes(m[0])&&(m[5]?W.t===1&&y===m[5]:1));if(!pool.length){W.used=W.used.filter(k=>!WM.some(m=>m[0]===k));pool=WM.filter(m=>!m[5])}
  const late=pool.filter(m=>m[5]);const m=late.length&&Math.random()<.6?late[Math.random()*late.length|0]:pool[Math.random()*pool.length|0];W.used.push(m[0]);L.push(m[0])}
 W.list=L;W.tot=L.length}
function whChips(fx,y1){return Object.entries(fx).filter(([k,v])=>v&&(WHL[k]||k==='integ')).map(([k,v])=>k==='app'&&y1?`<i>Voters ${v>0?'▲':'▼'}, barely</i>`:`<i class="${v>0?'g':'b'}">${k==='integ'?'Integrity':WHL[k][0]} ${v>0?'▲':'▼'}</i>`).join('')||'<i>Hard to say</i>'}
function whPanel(){const W=S.wh,y1=whY()===1&&W.t===1;return `<div class="wst">${Object.entries(WHL).map(([k,[n,e]])=>{const v=Math.round(W.st[k]),p=W.pv?Math.round(v-W.pv[k]):0,q=k==='app'&&y1;return `<div class="${q?'dim':''}"><span>${e} ${n}</span><b>${q?'…':v}</b>${!q&&p?`<em class="${p>0?'up':'dn'}">${p>0?'+':''}${p}</em>`:''}<i><u style="width:${q?0:v}%;background:${v<30?'var(--red)':v<50?'#e0a100':'#22a565'}"></u></i></div>`}).join('')}</div>`}
function ovalView(){const gs=new Set(),W=S.wh,y1=whY()===1&&W.t===1,m=WMAP[W.res?W.res.id:W.list[0]];
 return `<section class="panel oval"><div class="ovh"><div><small>President ${esc(S.name)}${W.t===2?' · second term':''}</small><h2>${SEAS[(W.q-1)%4]} ${whBase()+whY()-1}</h2></div><button class="chip" data-go="mus">${musOn()?'Music on':'Music off'}</button></div>
 <div class="yrs">${[1,2,3,4].map(i=>`<i class="${i<whY()?'on':i===whY()?'now':''}">Year ${i}</i>`).join('')}</div><p class="ovn">${gl(whN(),1)}</p>${whPanel()}</section>
 <section class="panel ev" style="margin-top:12px"><span class="tag">On your desk${W.tot>1?` · ${W.tot-W.list.length+1} of ${W.tot}`:''}</span><div class="art" style="margin-top:10px">${img(m[1])||img('card-oath')}</div><h2>${esc(m[2])}</h2>
 ${W.res?`<p class="mute">You chose: ${esc(W.res.t)}</p><p><b>${gl(esc(W.res.txt),1)}</b></p><span class="arr">${whChips(W.res.fx,y1)}</span><button class="big" data-go="whnext" style="margin-top:14px">OK</button>`
 :`<p>${gl(esc(m[3]),2,gs)}</p><div class="choices">${m[4].map((o,i)=>`<button class="choice" data-wh="${i}">${esc(o[0])}<span class="arr">${whChips(o[1],y1)}${o[3]?'<i class="b">Could go wrong</i>':''}</span></button>`).join('')}</div>${glRow([m[2]].concat(m[4].map(o=>o[0])),gs)}`}</section>
 <button class="fbl" data-go="foot">Where did that briefcase go, anyway?</button>`}
function whApply(fx){const w=S.wh.st;for(const k in fx){if(k==='integ')S.m.integ=cl(S.m.integ+fx[k]);else if(k==='app')w.app=cl(w.app+fx[k]*whW());else w[k]=cl(w[k]+fx[k]*(fx[k]>0?1.12-w[k]/130:.35+w[k]/90))}}
function whPick(i){const W=S.wh,id=W.list[0],m=WMAP[id],o=m[4][i];let fx={...o[1]},txt=o[2],bad=false;W.pv={...W.st};
 if(o[3]&&Math.random()<.38){bad=true;txt=o[3];for(const k in fx)fx[k]=fx[k]>0?-Math.round(fx[k]*.6)||-1:fx[k]}
 if(id==='impeach'){if(i===2){S.wh.st.app=cl(W.st.app-5);return finale('resigned')}if(i===0&&Math.random()>.35+W.st.con/200+W.st.par/200)return finale('removed')}
 if(id==='midcamp')W.camp=i;
 whApply(fx);W.res={id,t:o[0],txt,fx,bad};W.done.push({id,i,bad,y:whBase()+whY()-1});snd(bad?'bad':'stamp');save();render();window.scrollTo(0,0)}
function whNext(){const W=S.wh;W.res=null;W.pv=null;W.list.shift();
 if(W.list.length){save();render();window.scrollTo(0,0);return}
 const w=W.st,k=W.t===2?.08:[.03,.08,.12,.22][whY()-1];
 w.eco=cl(w.eco+Math.random()*7-3.5+(w.bud<25?-2:0));w.bud=cl(w.bud+1+(w.eco-50)*.05);w.con=cl(w.con-.6);w.sec=cl(w.sec+Math.random()*4-2.2);w.wor=cl(w.wor+Math.random()*4-2.2);w.par=cl(w.par+(52-w.par)*.05);
 w.app=cl(w.app+((w.eco*.5+w.sec*.3+w.wor*.2)-w.app)*k);
 if(W.q===8){midterm();S.phase='midterm'}else if(W.q%4===0)S.phase='ovyear';else return whAdv();
 save();render();window.scrollTo(0,0)}
function whAdv(){const W=S.wh;W.q++;if(W.q%4===1)W.yr0={...W.st};
 if(W.q>16)return finale(W.t===2?'twoterm':'stepdown');
 if(W.t===1&&W.q===13&&W.run==null)return story({tag:`January ${whBase()+3}`,art:'char-chiefofstaff',h:'“Are we doing this again?”',p:[`Your chief of staff closes the door. Dominic Calder has already hired a team in Pennsylvania, and he wants a rematch.`,W.st.app>=52?`Voters are at ${Math.round(W.st.app)}. She thinks you’d win.`:`Voters are at ${Math.round(W.st.app)}. She looks at the carpet when she says it.`],c:[{go:'reel',t:'Run for a second term',s:'From here on, every decision is also a campaign ad'},{go:'stepdown',t:'One term is enough',s:'You finish the year as a lame duck with nothing to lose'}]});
 if(W.t===1&&W.q===15&&W.run){S.next='reelect';S.pmgr=S.mgr||'straight';S.held='president';startRace2();save();render();window.scrollTo(0,0);return}
 whQ();S.phase='oval';save();render();window.scrollTo(0,0)}
function midterm(){const W=S.wh,w=W.st,c=[3,2,-4][W.camp??2],h=cl(Math.round(-24+(w.app-46)*.9+(w.par-50)*.25+(w.eco-50)*.35+c+Math.random()*14-7),-68,34),s=cl(Math.round(-1.5+(w.app-48)*.09+(w.par-50)*.03+Math.random()*4-2),-9,6);
 W.mid={h,s,H:223+h,Z:52+s,kh:223+h>=218,ks:52+s>=50};const n=(W.mid.kh?1:0)+(W.mid.ks?1:0);w.con=cl(w.con+[-20,-9,12][n]);w.par=cl(w.par+[-5,-1,6][n])}
function midView(){const M=S.wh.mid,n=(M.kh?1:0)+(M.ks?1:0),f=v=>v>0?'+'+v:v<0?'−'+-v:'0';
 return `<section class="panel rep">${newspaper(n===2?`${S.name}’s party holds Congress`:n===1?`Split decision: ${M.kh?'House holds, Senate flips':'Senate holds, House flips'}`:`Voters hand Congress to the other side`,n===2?'card-convention':'race-congress',n===2?'It almost never happens. The president’s party kept both chambers, and the next two years just got easier.':n===1?'The president will have to share. Half of Congress now has other plans.':'It was a long night at the White House. The next two years will involve a lot of meetings with people who enjoyed it.','The midterm results','','The Capitol, late Tuesday.')}
 <div class="mids"><div class="${M.kh?'y':'t'}"><small>House</small><b>${M.H}</b><small>${f(M.h)} seats · 218 to control</small></div><div class="${M.ks?'y':'t'}"><small>Senate</small><b>${M.Z}</b><small>${f(M.s)} seats · 50 to control</small></div></div>
 <button class="big" data-go="midok">Back to work</button></section>`}
function ovyearView(){const W=S.wh,y=whY(),d=Object.keys(WHL).map(k=>[k,Math.round(W.st[k]-(W.yr0||W.st)[k])]).filter(x=>x[0]!=='app'),b=d.slice().sort((a,c)=>c[1]-a[1]),up=b[0],dn=b[b.length-1],nm={eco:'economy',sec:'security',wor:'standing in the world',bud:'budget',con:'relations with Congress',par:'support in the party'};
 const last=W.done.filter(x=>x.y===whBase()+y-1).slice(-1)[0];
 return `<section class="panel rep">${newspaper(up[1]<=2?`Year ${y}: ${S.name} treads water`:dn[1]>=-3?`Year ${y}: a good one for ${S.name}`:`Year ${y}: ${nm[up[0]]} up, ${nm[dn[0]]} down`,CAND[S.gen],`${['One year in','Halfway through','Three years in','At the end of the term'][y-1]}, the country’s ${nm[up[0]]} ${up[1]>0?'improved the most':'held steadiest'}, and its ${nm[dn[0]]} ${dn[1]<0?'took the hit':'moved the least'}.${last?` People are still talking about “${WMAP[last.id][2].toLowerCase()}.”`:''}`,'The president’s report card','',`President ${S.name} this winter.`)}
 ${(()=>{W.pv=W.yr0;const h=whPanel();W.pv=null;return h})()}
 <button class="big" data-go="whadv" style="margin-top:12px">${W.q>=16?'Leave the White House':'Start year '+(y+1)}</button></section>`}
function inaugView(){const t2=S.wh&&S.wh.t===1&&S.office==='reelect';return `<section class="panel setup"><div style="text-align:center">${img('card-oath','big2')}<h2>${t2?'Four more years':`President ${esc(S.name)}`}</h2><p>${t2?'Same oath, colder wind. The Constitution says this is your last one.':'You started in a city council race with a clipboard. Now a man with a briefcase follows you everywhere.'}</p></div>
 <button class="mopt" data-go="${t2?'term2':'serve'}">${img('race-president')}<span><b>${t2?'Serve your second term':'Get to work'}</b><small>${t2?'No more elections. Just the job, the midterms and the history books.':'Four years of decisions. Nobody’s voting on you for a long time, and then suddenly everybody is.'}</small></span></button>
 <button class="mopt" data-go="foot">${img('card-football')}<span><b>Find the nuclear football</b><small>The man with the briefcase just went to the bathroom. He says he put it down “for one second.” This can end your career, and everyone else’s.</small></span></button></section>`}
/* ===== THE FOOTBALL ===== */
const ROOMS=[['Oval Office','You check under the desk. There’s gum. Presidential gum.'],['Kitchen','The chef hasn’t seen it. She has seen you at 2 a.m., and she’d like to talk about the cheese.'],['Bowling alley','Someone’s bowling with it? No. That’s just a very square ball.'],['Press room','Forty reporters look up. You say “nothing’s lost” and back out slowly.'],['Situation Room','It’s full of generals who are also looking. Everyone pretends they aren’t.'],['Lincoln Bedroom','Nothing here but a cold draft and a feeling of being judged.'],['Movie theater','It’s dark. You find eleven dollars and a senator.'],['Laundry room','You open a dryer. It’s towels. They’re warm, though, so you take a minute.']];
function footStart(){S.ft={from:S.wh?'oval':'inaug',loc:Math.random()*8|0,tried:[],msg:'Major Dave Plunkett has carried the nuclear football for six years. He is sweating. “It’s in the building,” he says. “Probably.”',stage:'look'};S.phase='foot';save();render();window.scrollTo(0,0)}
const rd=(a,b)=>Math.abs(a%4-b%4)+Math.abs((a/4|0)-(b/4|0));
function footView(){const F=S.ft,w=S.wh;
 if(F.stage==='look')return `<section class="panel setup"><div class="ftb">${img('char-dave')}</div><h2 style="text-align:center">Find the football</h2><p>${esc(F.msg)}</p><div class="rooms">${ROOMS.map((r,i)=>`<button data-rm2="${i}" ${F.tried.includes(i)?'disabled':''}>${r[0]}</button>`).join('')}</div><button class="sec" data-go="footback">Let Dave deal with it</button></section>`;
 if(F.stage==='got')return `<section class="panel setup"><div class="ftb">${img('card-football')}</div><h2 style="text-align:center">There it is</h2><p>It was in the ${ROOMS[F.loc][0].toLowerCase()}, behind a fern. Inside: a laminated menu, a card labeled “Biscuit,” and half a turkey sandwich.</p><p>Dave holds out his hands. “I’ll take that now.”</p><button class="big" data-go="footback">Give it back to Dave</button><button class="sec" data-go="footcode">Keep reading the menu</button></section>`;
 if(F.stage==='code')return `<section class="panel setup"><div class="ftb">${img('card-football')}</div><h2 style="text-align:center">It wants a code</h2><p>Dave has gone pale. “Nobody’s ever gotten this far. There’s usually a meeting.”</p><div class="choices">${['1-2-3-4-5','Your birthday','The word “password”'].map(t=>`<button class="choice" data-go="footarm">${t}</button>`).join('')}</div><button class="sec" data-go="footback">Close it. Close it right now</button></section>`;
 return `<section class="panel setup"><div class="ftb">${img('card-redbutton')}</div><h2 style="text-align:center">That worked</h2><p>All three would have worked. Somebody should look into that.</p><p>There’s one button left. It’s red, a little sticky, and it ends the world. ${w?`You’d also miss the ${SEAS[w.q%4].toLowerCase()} legislative session.`:'You’ve been president for nine minutes.'}</p><button class="big" data-go="footboom">Press the button</button><button class="sec" data-go="footback">Go wash your hands</button></section>`}
function boomView(){const w=S.wh,d=w?((w.t-1)*16+w.q-1)*91+12:0;return `<section class="panel rep boom">${newspaper('Well, that’s that','end-boom',`${w?`After ${d} days in office`:'Nine minutes into the job'}, President ${S.name} pressed the button. The end came at 4:15 p.m. Eastern, 3:15 Central. Markets closed down 100 percent. Classes are canceled.`,'Final edition. We mean it this time.','','')}
 <div class="wst" style="margin-top:12px"><div><span>🗳️ Approval</span><b>0</b><i></i></div><div><span>🪳 Cockroaches</span><b>94</b><i><u style="width:94%;background:#22a565"></u></i></div><div><span>📉 Taxes</span><b>None</b><i></i></div><div><span>⏳ Term limits</span><b>Moot</b><i></i></div></div>
 <p class="mute" style="text-align:center">You went from the ward to the White House to a fine powder. Dave says it wasn’t his fault.</p>
 <button class="big" data-go="footback">It was a drill. Go back to work</button><button class="sec" data-go="footend">No, that’s how it ends</button></section>`}
/* ===== ENDINGS ===== */
const FINS={twoterm:['end-whitehouse','Two terms','You served eight years, which is all the Constitution allows and most of what your knees allow. Someone else’s name is on the mailbox now.'],stepdown:['end-retire','One term, on purpose','You walked away from the most powerful job on earth while people still wanted you to stay. Half of Washington suspects a trick.'],onelost:['end-concession','One term','The voters thanked you for your service and picked the other guy. You left him a note. It’s nicer than he deserves.'],resigned:['card-movingboxes','Resigned','You left on a Friday, by helicopter, and waved. The wave is the part they’ll show.'],removed:['card-subpoena','Removed from office','The Senate voted. You packed your own desk. You’re in every textbook now, on a page nobody wants.'],vp:['race-vp','A heartbeat away','You were vice president. You came one job short of the top, and you’ll be a very good answer on game shows.'],cabinet:['race-cabinet','A seat at the table','You never got the big chair, but you ran a big department and got into every photo of it.'],retire:['end-retire','Home again','You retired on your own terms. The phone rings less, and the dogs are thrilled.'],boom:['end-boom','The shortest legacy','There’s nobody left to write the history, so you get to say how it went.']};
function finale(k){S.fin={k,sc:null};if(S.wh&&!['vp','cabinet','retire'].includes(k)){const w=S.wh.st;let v=w.eco*.24+w.sec*.18+w.wor*.16+w.bud*.1+w.con*.1+w.app*.14+S.m.integ*.08+(S.wh.t===2?7:0)-(k==='removed'?28:k==='resigned'?18:k==='boom'?99:0);S.fin.sc=cl(Math.round(v),0,99);S.fin.rk=k==='boom'?51:cl(Math.round(50-(S.fin.sc-22)*1.02),1,50)}
 S.badges=S.badges||[];if(['vp','cabinet'].includes(k)&&!S.badges.includes('kingmaker'))S.badges.push('kingmaker');if(k==='boom'&&!S.badges.includes('boom'))S.badges.push('boom');
 S.phase='finale';save();render();window.scrollTo(0,0);if(['twoterm','stepdown'].includes(k)){confetti();sting(true)}}
const CARN={council:'City council',mayor:'Mayor',house:'State house',congress:'U.S. House',governor:'Governor',senate:'U.S. Senate',nomination:'Presidential primaries',president:'President',reelect:'Reelection',vp:'Vice president'};
function finaleView(){const F=S.fin,f=FINS[F.k],C=S.career||[],R=S.record||[],g=R.filter(r=>r.res==='win').length;
 return `<section class="panel night fin">${F.k==='boom'?'<div class="ftb">'+img('end-boom')+'</div>':img(f[0],'big2')}<h2>${f[1]}</h2><p>${esc(f[2])}</p>
 ${F.sc!=null?`<div class="rank"><small>Historians rank you</small><b>${F.rk===51?'Last':'#'+F.rk}</b><small>${F.rk===51?'and also most recent':F.rk<=5?'of 50 presidents. They’re arguing about which mountain.':F.rk<=15?'of 50 presidents. You’ll get an airport.':F.rk<=30?'of 50 presidents. You’ll get a highway rest stop.':F.rk<=44?'of 50 presidents. You’ll get a footnote.':'of 50 presidents. They checked twice.'}</small></div>${S.wh?whPanel2():''}`:''}
 <h3 class="grp">Your career</h3><div class="car">${C.map(x=>`<div><i class="${x.w?'g':'b'}">${x.w?'✓':'✗'}</i><span>${x.o==='cab'?'Secretary of '+x.n:CARN[x.o]}</span><b>${x.o==='nomination'?Math.round(x.y)+' delegates':x.ev?x.ev+' electoral votes':x.y!=null?x.y.toFixed(1)+'%':x.w?'Served':'Lost'}</b></div>`).join('')||'<p class="mute">You never made it to an election. Brave start, though.</p>'}</div>
 ${R.length?`<p class="mute">${g} of ${R.length} policies worked before you got to Washington’s top job. ${S.wh?S.wh.done.length+' decisions crossed your desk as president. ':''}Final integrity: ${Math.round(S.m.integ)}.</p>`:''}
 ${(S.badges||[]).length?`<h3 class="grp">Badges</h3><div class="bdg">${S.badges.filter(k=>BADGES[k]).map(k=>`<div>${img(BADGES[k][0])}<b>${BADGES[k][1]}</b></div>`).join('')}</div>`:''}
 <button class="big" data-go="again">Start a new career</button></section>`}
function whPanel2(){const W=S.wh,y=W.q;W.pv=null;const t=W.t;W.q=16;const h=whPanel();W.q=y;W.t=t;return h}
/* buttons */
function presGo(g){const go=p=>{S.phase=p;save();render();window.scrollTo(0,0)};
 if(g==='contnext'){if(S.lastC.k==='rest'){if(S.del.you>S.del[lead()]){(S.career=S.career||[]).push({o:'nomination',w:true,y:S.del.you});S.cv={};return go('conv')}return lostNom()}afterWeek();return go(S.phase)}
 if(g==='dropout')return lostNom(1);
 if(g==='accept'){apply(MATES[S.cv.mate].fx);apply(SPCH[S.cv.sp].fx);S.mate=S.cv.mate;S.next='president';S.pmgr=S.mgr||'straight';if(!['vp','governor','senate'].includes(S.held))S.held=null;startRace2();return go('intro')}
 if(g==='vptest')return vpCall();
 if(g==='roadgo')return road();if(g==='retire')return finale(S.office==='reelect'?'onelost':S.vp?'vp':'retire');
 if(g==='again4'){S.pyoff=pyr()+4;S.waits=(S.waits||0)+1;S.heir=0;newMood();return road()}
 if(g==='rerun'){S.next=S.office;S.pmgr=S.mgr;S.yoff=(S.yoff||0)+({governor:4,senate:2}[S.office]||2);S.pyoff=Math.max(pyr(),Math.ceil(S.yoff/4)*4);return go('mgr')}
 if(g==='inaug')return go('inaug');
 if(g==='serve'){whStart();return go('oval')}
 if(g==='term2'){const W=S.wh;W.t=2;W.q=1;W.run=null;W.st.app=cl(W.st.app+4);W.st.par=cl(W.st.par+6);W.st.con=cl(W.st.con+10);W.mid=null;W.yr0={...W.st};S.office='president';whQ();return go('oval')}
 if(g==='whnext')return whNext();if(g==='whadv')return whAdv();if(g==='midok')return go('ovyear');
 if(g==='foot')return footStart();
 if(g==='footback'){const f=S.ft.from;S.ft=null;return go(f)}
 if(g==='footcode'){S.ft.stage='code';return go('foot')}if(g==='footarm'){S.ft.stage='arm';return go('foot')}
 if(g==='footboom'){if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const e=document.createElement('div');e.className='flashw';document.body.appendChild(e);setTimeout(()=>e.remove(),1600)}snd('bad');sting(false);setTimeout(()=>go('boom'),matchMedia('(prefers-reduced-motion:reduce)').matches?0:500);return}
 if(g==='footend')return finale('boom')}
const PGO=['contnext','dropout','accept','roadgo','retire','again4','rerun','inaug','serve','term2','whnext','whadv','midok','foot','footback','footcode','footarm','footboom','footend'];
document.addEventListener('click',e=>{const b=e.target.closest('[data-st],[data-wh],[data-cv],[data-rm2],[data-go]');if(!b||b.disabled)return;const d=b.dataset;
 if(d.st){storyDo(d.st)}else if(d.wh!=null){whPick(+d.wh)}else if(d.cv){const [k,v]=d.cv.split(':');S.cv={...(S.cv||{}),[k]:v};const y=scrollY;render();window.scrollTo(0,y)}
 else if(d.rm2!=null){const F=S.ft,i=+d.rm2;if(i===F.loc)F.stage='got';else{const p=F.tried.slice(-1)[0],a=rd(i,F.loc);F.tried.push(i);F.msg=ROOMS[i][1]+' '+(a===1?'Dave’s earpiece crackles. You’re close.':p==null?'Dave shrugs.':a<rd(p,F.loc)?'Dave perks up a little. Warmer.':'Dave winces. Colder.')}save();render();window.scrollTo(0,0)}
 else if(PGO.includes(d.go)){presGo(d.go)}});

/* ===== 1.1: YOUR PAST, AND MORE FOR CONGRESS ===== */
CARDS.push(
{id:'p_toga',past:1,tag:'Your past',art:'card-toga',h:'The toga photo',p:'A college photo of you is going around. You’re wearing a bedsheet and a traffic cone. The cone was city property.',c:[
 {t:'“That’s me. I looked great.”',s:'Voters laugh, and the public works department doesn’t',fx:{integ:4,rec:4,cred:-3}},
 {t:'Say it isn’t you',s:'It’s very clearly you',fx:{cred:2,integ:-8}},
 {t:'Return the cone, with an apology',s:'It takes a morning and one very old cone',fx:{app:2,press:2,en:-6}}]},
{id:'p_sheet',past:1,tag:'Your past',art:'card-sheet',h:'A post from 2011',p:'Years ago you posted, “Nobody should hold office until they can fold a fitted sheet.” A reporter is at your door with a fitted sheet.',c:[
 {t:'Try to fold it',s:'It ends up as a ball, on live TV',fx:{rec:5,I:2,cred:-3}},
 {t:'“It was a joke.”',s:'It’s true, and it’s the boring answer',fx:{integ:2,rec:-2}},
 {t:'Delete the post and say nothing',s:'Someone saved it. Someone always saves it.',fx:{en:3,press:-4}}]},
{id:'p_clip',past:1,tag:'Your past',art:'card-hotmic',h:'Half of a sentence',p:'A clip shows you saying, “I would raise everyone’s taxes.” It cuts off before “...is what my opponent wants you to think.”',c:[
 {t:'Post the full video',s:'It’s forty minutes long, and people watch nine seconds',fx:{integ:3,press:2,app:-2}},
 {t:'Cut a clip of your opponent the same way',s:'It works, and now you both do it',fx:{opp:-4,integ:-6}},
 {t:'Buy ads to explain it',s:'You’re paying to repeat it',fx:{app:3,funds:-1200}}]},
{id:'p_year',past:1,tag:'Your past',art:'card-yearbook',h:'Most Likely to Be Indicted',p:'That’s what your high school yearbook voted you. It was a joke. The kid who wrote it is now a reporter, and she’d like a comment.',c:[
 {t:'Pose with the yearbook',s:'It’s a charming photo with a bad caption',fx:{rec:4,press:3,cred:-3}},
 {t:'“Not so far.”',s:'It gets a laugh, and it makes your lawyer nervous',fx:{I:3,cred:-2}},
 {t:'Ask her not to run it',s:'Now it’s a bigger story',fx:{press:-5,fam:2}}]},
{id:'p_band',past:1,tag:'Your past',art:'act-radio',h:'The band',p:'Your college band’s only album is online. Track four is called “I Hate Your Lawn,” and it’s about the suburbs.',c:[
 {t:'Play it at your next event',s:'Young voters sing along, and lawn owners listen closely',fx:{rec:5,vol:2,I:-2}},
 {t:'Apologize to lawns',s:'It’s oddly sincere',fx:{app:2,cred:-2}},
 {t:'Blame the drummer',s:'The drummer votes here',fx:{integ:-4,party:1}}]},
{id:'p_room',past:1,tag:'Your past',art:'card-mic',h:'Your old roommate is talking',p:'He’s doing interviews about your college years. He remembers everything, and some of it correctly.',c:[
 {t:'Call him and catch up',s:'It takes a long dinner, but he calms down',fx:{press:3,en:-6}},
 {t:'Correct him point by point',s:'You confirm more than you meant to',fx:{integ:4,app:-2}},
 {t:'Say you barely knew him',s:'You lived together for three years',fx:{app:1,integ:-7}}]},
{id:'p_review',past:1,tag:'Your past',art:'card-mug',h:'The one-star review',p:'In 2014 you wrote 900 angry words about a local diner’s hash browns. The diner is your next campaign stop.',c:[
 {t:'Go, and order the hash browns',s:'They’re still not good, and everybody’s watching',fx:{rec:3,app:2,integ:-2}},
 {t:'Apologize to the cook',s:'She remembers every word',fx:{integ:3,press:2,en:-4}},
 {t:'Stand by the review',s:'Half the town agrees with you, quietly',fx:{cred:3,app:-3}}]},
{id:'p_kara',past:1,tag:'Your past',art:'card-karaoke',h:'The karaoke video',p:'Someone found a video of you singing a power ballad at a cousin’s wedding. You miss every note, with your whole heart.',c:[
 {t:'Sing it again at a fundraiser',s:'People pay you to stop',fx:{funds:1500,rec:3,cred:-4}},
 {t:'Share it yourself',s:'It’s hard to embarrass someone who goes first',fx:{I:3,rec:3,press:-1,cred:-2}},
 {t:'Ask your cousin to take it down',s:'Your cousin tells the whole family',fx:{cred:1,fam:-5}}]},
{id:'p_letter',past:1,tag:'Your past',art:'act-mailers',h:'A letter to the editor',p:'When you were nineteen, you wrote to the paper saying the voting age should be 40. The paper just reprinted it.',c:[
 {t:'“I was nineteen and wrong about everything.”',s:'Older voters liked the old idea',fx:{integ:4,vol:2,app:-2}},
 {t:'Debate your nineteen-year-old self',s:'You win, barely',fx:{rec:4,en:-6}},
 {t:'Say someone else wrote it',s:'It’s signed, in cursive',fx:{vol:1,integ:-7}}]},
{id:'p_job',past:1,tag:'Your past',art:'card-minigolf',h:'Fired from the mini-golf course',p:'Your first boss says he let you go at sixteen for closing the windmill hole “on principle.”',c:[
 {t:'Explain the principle',s:'It was a safety issue, and it takes ten minutes to explain',fx:{integ:4,cred:-2}},
 {t:'Hold a press event at the windmill',s:'Everyone plays a round, and you miss the putt',fx:{rec:5,press:2,en:-7}},
 {t:'“I resigned.”',s:'He kept the paperwork',fx:{cred:1,integ:-6}}]},
{id:'p_ex',past:1,tag:'Your past',art:'card-call',h:'Your ex has a bumper sticker',p:'It’s your opponent’s. A reporter noticed. Your ex says it’s “nothing personal,” twice.',c:[
 {t:'Wish them well and move on',s:'It’s the grown-up answer, and it makes no news',fx:{integ:3,cred:2,rec:-2}},
 {t:'Send over a yard sign with a bow on it',s:'It’s funny to everyone who isn’t at home with you',fx:{rec:4,I:2,fam:-5}},
 {t:'“That explains a lot.”',s:'You regret it by dinner',fx:{party:2,app:-3}}]},
{id:'p_costume',past:1,tag:'Your past',art:'card-otter',h:'You were the mascot',p:'It turns out you spent two years inside your college’s otter costume. There’s footage of the otter falling down some stairs.',c:[
 {t:'Put the costume back on',s:'It still fits, and it still smells',fx:{rec:6,vol:2,cred:-5}},
 {t:'Tell the story yourself',s:'You make it about getting back up',fx:{app:3,press:2,en:-5}},
 {t:'Say you were “in athletics”',s:'It’s true, in a way',fx:{cred:2,integ:-4}}]},
/* Congress and up */
{id:'f_carpet',lv:'fed',tag:'Attack',art:'card-movingboxes',h:'“You’re not from here”',p:'Your opponent calls you a carpetbagger because you live eleven minutes outside your old neighborhood.',c:[
 {t:'Name every high school in the district',s:'You forget one, and it’s the big one',fx:{rec:3,app:2,cred:-2}},
 {t:'Walk reporters through your old street',s:'It takes the whole afternoon',fx:{press:4,app:2,en:-7}},
 {t:'Ask where your opponent’s second home is',s:'It’s a fair question and a cheap shot',fx:{opp:-3,integ:-3}}]},
{id:'f_earmark',lv:'fed',nogov:1,tag:'Issue',art:'policy-roads',h:'The bridge nobody asked for',p:'Leaders offer an earmark for a $40 million bridge back home. The two towns it connects aren’t speaking.',c:[
 {t:'Take the bridge',s:'You get jobs, a ribbon, and a lot of jokes',fx:{app:4,rec:2,cred:-4}},
 {t:'Turn it down',s:'Your party thinks you’re showing off',fx:{integ:5,party:-3}},
 {t:'Ask to fix three old bridges instead',s:'It’s sensible, and it takes a week of meetings',fx:{cred:4,I:2,en:-8}}]},
{id:'f_post',lv:'fed',nogov:1,tag:'Issue',art:'act-mailers',h:'They’re closing the post office',p:'A town of 300 is losing its post office. It’s also where people vote, gossip and pick up their pills.',c:[
 {t:'Fight to keep it open',s:'300 people will never forget you',fx:{app:3,integ:2,en:-7}},
 {t:'Offer a mail truck twice a week',s:'It’s practical, and nobody claps',fx:{cred:3,rec:-1}},
 {t:'Say it’s out of your hands',s:'It’s honest, but it’s cold',fx:{en:3,app:-4}}]},
{id:'f_call',lv:'fed',tag:'Party',art:'act-calltime',h:'Four hours a day',p:'The national party sends a schedule. It has four hours of fundraising calls a day, and “family” is listed as optional.',c:[
 {t:'Follow the schedule',s:'The money’s great, and your ear hurts',fx:{funds:12000,en:-10,fam:-7}},
 {t:'Do one hour a day',s:'They sigh loudly on the phone',fx:{funds:3000,party:-2}},
 {t:'Post the schedule online',s:'Voters are horrified, and so is the party',fx:{I:4,press:3,party:-6}}]},
{id:'f_map',lv:'fed',nogov:1,tag:'Rumor',art:'card-lizard',h:'The shape of the district',p:'A leaked redistricting map would cut your best neighborhood in half. The new district looks like a lizard.',c:[
 {t:'Put the lizard on a T-shirt',s:'The shirts sell out, and the mapmakers are offended',fx:{funds:3000,rec:3,party:-3}},
 {t:'Sue',s:'It’s slow, and lawyers aren’t cheap',fx:{party:3,cred:2,funds:-4000}},
 {t:'Start campaigning in the lizard’s tail',s:'New voters meet you, and old ones notice you left',fx:{I:3,app:-2,en:-4}}]},
{id:'f_town',lv:'fed',tag:'Crowd',art:'act-townhall',h:'The town hall got loud',p:'You planned for 80 people. There are 600, and most of them have a sign.',c:[
 {t:'Stay until the last question',s:'It ends at 1 a.m.',fx:{integ:4,cred:4,en:-11}},
 {t:'Move it outside and use a megaphone',s:'It’s chaos, but it’s friendly chaos',fx:{rec:4,app:1,press:-2}},
 {t:'Take written questions only',s:'They write some very short ones',fx:{en:3,app:-3,press:-2}}]},
{id:'f_medic',lv:'fed',tag:'Issue',art:'policy-seniors',h:'A letter from Medicare',p:'A confusing letter makes thousands of seniors think they’ve lost their coverage. They haven’t. They’re calling you.',c:[
 {t:'Set up a phone bank to explain it',s:'Your volunteers learn more than they wanted to',fx:{app:4,cred:2,vol:-2,en:-4}},
 {t:'Blame whoever wrote the letter',s:'It feels good, and the phones keep ringing',fx:{party:3,cred:-3}},
 {t:'Mail everyone a one-page answer',s:'It’s clear, and stamps add up',fx:{app:3,rec:2,funds:-3500}}]},
{id:'f_consult',lv:'fed',tag:'Staff',art:'card-plane',h:'The consultant from Washington',p:'He flew in this morning, and he wants to change your slogan, your hair and the word “Oregon,” which he can’t pronounce.',c:[
 {t:'Take the advice, but keep the hair',s:'The ads get better, and you sound like everyone else',fx:{rec:5,app:1,integ:-3,funds:-2500}},
 {t:'Send him home',s:'The party already paid for his hotel',fx:{integ:3,I:2,party:-4}},
 {t:'Teach him to say “Willamette” on camera',s:'It’s a hit, and he quits',fx:{rec:4,press:2,cred:-2}}]});
Object.assign(ECHO,{
 'p_toga:1':[{g:0,h:'The second toga photo',p:'There’s another one. You’re facing the camera, holding a sign with your full name on it.',c:[{t:'“Okay. That one’s me.”',fx:{integ:4,cred:-3,rec:2}},{t:'Say it’s a different person with your name',fx:{party:1,integ:-8,cred:-4}}]}],
 'p_toga:2':[{g:1,h:'The cone is in a museum',p:'City Hall put your cone in the lobby, with a little plaque. Attendance is up.',c:[{t:'Visit the cone',fx:{rec:3,press:2,en:-3}},{t:'Let it have its moment',fx:{en:2,rec:1,app:-1}}]}],
 'p_sheet:0':[{g:1,h:'The sheet people',p:'A linen company wants you in an ad. The slogan is “Nobody can.”',c:[{t:'Do it, and give the money to a shelter',fx:{app:3,integ:2,cred:-2}},{t:'Say no thank you',fx:{cred:2,rec:-1}}]}],
 'p_sheet:2':[{g:0,h:'The screenshot',p:'The deleted post is back, now with the word DELETED across it in red.',c:[{t:'Laugh and repost it yourself',fx:{rec:3,integ:2,cred:-2}},{t:'Say your account was hacked in 2011',fx:{party:1,integ:-6}}]}],
 'p_clip:1':[{g:0,h:'They found your editing software',p:'A reporter shows how your clip was cut. The missing half makes your opponent look pretty reasonable.',c:[{t:'Take it down and apologize',fx:{integ:4,opp:2}},{t:'“Everybody does it.”',fx:{party:2,integ:-5,press:-3}}]}],
 'p_room:2':[{g:0,h:'Three years of rent checks',p:'Your roommate found the lease. Both of your names are on it, along with a chore wheel.',c:[{t:'Admit it and do the dishes on camera',fx:{rec:3,integ:3,cred:-3}},{t:'Say the lease is out of context',fx:{en:2,cred:-5}}]}],
 'p_review:1':[{g:1,h:'The hash browns are better',p:'The cook changed the recipe and named it after you. It’s the most popular thing on the menu.',c:[{t:'Hold your next event there',fx:{app:3,rec:2,funds:-500}},{t:'Leave a five-star review',fx:{press:2,integ:1,cred:-1}}]}],
 'p_letter:2':[{g:0,h:'A handwriting expert',p:'The paper hired one. She says it’s you, and she’d also like you to work on your lowercase r.',c:[{t:'Come clean',fx:{integ:4,cred:-3}},{t:'Question her credentials',fx:{party:1,press:-4,cred:-3}}]}],
 'p_job:2':[{g:0,h:'The paperwork',p:'Your old boss brought the form. Under “reason for leaving,” it says “the windmill.”',c:[{t:'Sign it, frame it, and hang it in the office',fx:{rec:3,integ:2,cred:-2}},{t:'Say sixteen-year-olds have a right to privacy',fx:{I:1,cred:-3}}]}],
 'p_costume:2':[{g:0,h:'The head of the otter',p:'Your opponent’s ad shows the otter falling, over and over, with the words “In athletics.”',c:[{t:'Show up to the next event with the otter',fx:{rec:4,app:1,cred:-3}},{t:'Demand they take the ad down',fx:{party:2,app:-3}}]}],
 'f_carpet:0':[{g:0,h:'You forgot Lincoln High',p:'The marching band from the school you left out is playing outside your office. They’re pretty good.',c:[{t:'Go out and conduct',fx:{rec:3,app:2,en:-4}},{t:'Close the window',fx:{en:2,app:-3}}]}],
 'f_earmark:0':[{g:0,h:'The bridge opens',p:'A national show does six minutes on your bridge. They counted eleven cars, and four of them were lost.',c:[{t:'Drive across it on the show',fx:{rec:4,cred:-3}},{t:'Explain the long-term plan',fx:{cred:2,app:-2}}]}],
 'f_earmark:2':[{g:1,h:'Three boring bridges',p:'The first repair finished early. A trucker sent you a thank-you note on the back of a weigh slip.',c:[{t:'Read the note at your next stop',fx:{app:3,rec:1,en:-3}},{t:'Write back and keep it private',fx:{integ:3,rec:-1}}]}],
 'f_post:0':[{g:1,h:'The post office stays',p:'It’s open three days a week now. They named the bulletin board after you.',c:[{t:'Go see the bulletin board',fx:{app:3,rec:2,en:-5}},{t:'Send a postcard',fx:{integ:2,press:1,rec:-1}}]}]});
/* ===== WORDS TO KNOW ===== */
const GLO=[
['levy','levy|levies','A property tax voters approve for one purpose, like parks or schools. It usually lasts a set number of years.'],
['bond','bond measure|road bond|bond deal|bond money|the bond|bond','Money a government borrows for a big project and pays back over many years. When voters approve one, property taxes often cover the payments.'],
['push poll','push poll','A fake poll. The caller pretends to ask your opinion but is really there to spread something bad about a candidate.'],
['in-kind donation','in-kind donation','A gift of goods or services instead of money, like free food or a free room. Campaigns have to report it.'],
['slate','slate','A group of candidates who are backed together as a set.'],
['rezoning','rezoning|rezone|zoning','Zoning is the set of rules for what can be built where. Rezoning changes those rules for a piece of land.'],
['no-bid contract','no-bid|without a bid|bid properly','A contract handed to one company without letting others compete for it.'],
['censure','censure','A formal scolding by Congress. It goes on the record, but you keep your job.'],
['impeachment','impeachment|impeached','When the House formally charges a president with wrongdoing. The Senate then holds a trial and decides whether to remove them.'],
['sanctions','sanctions','Penalties one country puts on another, like cutting off trade or freezing bank accounts.'],
['executive order','executive orders?','An order the president gives to government agencies without waiting for Congress. Courts can block it, and the next president can undo it.'],
['filibuster','filibuster','A way for senators to block a vote by keeping the debate going.'],
['tariff','tariffs?','A tax on goods that come in from another country.'],
['super PAC','super PAC','A group that can raise and spend unlimited money on elections, as long as it doesn’t coordinate with a candidate.'],
['PAC','PAC','Short for political action committee. It’s a group that collects money to help or hurt candidates.'],
['caucuses','caucuses','Meetings where party members gather in person to pick a candidate, instead of voting at a regular polling place.'],
['caucus','caucus','Here, it means all the lawmakers from one party, meeting and planning as a group.'],
['delegates','delegates?','People who vote for the nominee at the party’s convention. Candidates win delegates in each state, and the most delegates wins.'],
['plurality','plurality','Getting more votes than anyone else, even if it’s less than half.'],
['electoral votes','electoral votes?','Each state gets a set number of votes for president. Win a state and you usually get all of them. It takes 270 to win.'],
['midterms','midterms?','The elections halfway through a president’s term. Every House seat and about a third of the Senate are up for a vote.'],
['lame duck','lame duck','Someone who’s still in office but on the way out, so people start to ignore them.'],
['earmark','earmarks?','Money a lawmaker puts into a big bill for one project back home.'],
['carpetbagger','carpetbagger','An insult for someone who moves to a place mostly to run for office there.'],
['redistricting','redistricting','Redrawing the lines that decide who votes in which district. It usually happens every ten years.'],
['Medicare','Medicare','The government health insurance for people 65 and older, and some people with disabilities.'],
['phone bank','phone bank','A room full of volunteers making calls for a campaign.'],
['clean bill','clean bill','A bill with nothing unrelated tucked inside it.'],
['costed plan','costed plan','A plan that says what each part would cost and who would pay.'],
['stump speech','stump speech','The standard speech a candidate gives again and again at every stop.'],
['picket line','picket line','Striking workers standing outside their workplace. Crossing it means going in anyway, which unions take personally.'],
['workers’ comp','workers’ comp','Insurance that pays for medical care and lost wages when someone gets hurt at work.'],
['adjuster','adjusters?','The insurance company employee who decides how much a claim is worth.'],
['independent audit','independent audit|elections auditor','A check of the books by someone who doesn’t work for the people being checked.'],
['arbitration','arbitration','Settling a dispute with a private decision-maker instead of a judge and jury.'],
['double jeopardy','double jeopardy','Being tried twice for the same crime. The Constitution doesn’t allow it.'],
['due process','due process','The government has to follow fair steps before it takes away your freedom or property.'],
['public defenders','public defenders?','Lawyers the government pays for when someone can’t afford one.'],
['birthright citizenship','birthright citizenship','If you’re born in the United States, you’re a citizen.'],
['bail','bail','Money someone pays to stay out of jail until trial. They get it back if they show up.'],
['boil-water notice','boil-water notices?|boil notices','A warning that tap water may not be safe until you boil it.'],
['scofflaw','scofflaw','Someone who ignores the law, usually small things like parking tickets.'],
['bundler','bundler','A supporter who collects donations from lots of friends and hands them in together.'],
['maxed out','maxed out','Gave the most money the law allows one person to give a campaign.'],
['precinct','precinct captain','The party’s volunteer organizer for one small voting area.'],
['grange hall','grange hall|Grange cook-off','A rural community hall run by a local farm group.'],
['voice vote','voice vote','A vote where people call out yes or no together, so nobody’s name is recorded.'],
['burn pit','burn pits?','A hole where the military burned its trash. The smoke made many service members sick.'],
['the reserve','national reserve|the reserve','Oil the government stores underground for emergencies.'],
['deployment','deployment','Troops sent to serve somewhere away from home.'],
['recession','recession','When the economy shrinks for months. Businesses sell less and people lose jobs.'],
['shutdown','shut down the government|government runs out of money','When Congress doesn’t pass a budget in time, many government offices close and workers stop getting paid.'],
['loophole','loopholes?','A gap in a law that lets people follow the words and dodge the point.'],
['pardon','pardon','When the president officially forgives a crime and cancels the punishment.'],
['cabinet','cabinet','The people who run the big government departments and advise the president.'],
['running mate','running[- ]mate','The person who runs for vice president alongside you.'],
['wedge','crop insurance','Insurance that pays farmers when bad weather or low prices ruin a harvest.'],
['dredging','dredging','Digging sand and mud off the bottom so boats can get through.'],
['transit district','transit district','The local agency that runs the buses and trains.'],
['hawk','budget hawks?','A politician who cares most about cutting spending.'],
['bird flu','bird flu','A virus that spreads fast through chickens and other birds.'],
['constituent','constituents?','Someone who lives in the area you represent.'],
['field office','field offices?','A local campaign office where staff and volunteers work.'],
['canvassing','canvassing|canvassed|canvass|canvassers','Going door to door to talk with voters.'],
['oppo','opposition research','Digging through an opponent’s record for things to use against them.'],
['independents','independents','Voters who don’t belong to either party.'],
['name recognition','name recognition','How many voters know who you are.'],
['your base','your base','Your most loyal voters, the ones who’ll back you almost no matter what.']
];
const GLT={wedge:'crop insurance',hawk:'budget hawk',oppo:'opposition research',precinct:'precinct captain'};
const GRX=GLO.map(g=>new RegExp('(^|[^\\w\\u2019-])('+g[1]+')(?![\\w-]|\\u2019s\\b)','i'));
/* link up to max known words in a piece of text that is already safe HTML */
function gl(h,max=2,skip){let n=0,hits=[];h=String(h);
 for(let i=0;i<GLO.length&&n<max;i++){if(skip&&skip.has(i))continue;const parts=h.split(/(<button class="gw".*?<\/button>|<[^>]*>)/);let done=false;
  for(let j=0;j<parts.length&&!done;j+=2){const m=parts[j].match(GRX[i]);if(!m||(GLO[i][0]==='PAC'&&!/PAC/.test(m[2])))continue;const a=m.index+m[1].length;
   parts[j]=parts[j].slice(0,a)+`<button class="gw" data-gw="${i}" aria-label="${m[2]}, what does this mean?">${m[2]}</button>`+parts[j].slice(a+m[2].length);done=true}
  if(done){h=parts.join('');n++;hits.push(i);if(skip)skip.add(i)}}
 return h}
/* words that only show up inside the answer buttons get a row underneath */
function glRow(texts,skip,max=2){const j=texts.join(' | '),o=[];
 for(let i=0;i<GLO.length&&o.length<max;i++){if(skip.has(i)||/^(your base|independents|name recognition)$/.test(GLO[i][0]))continue;const m=j.match(GRX[i]);if(m&&!(GLO[i][0]==='PAC'&&!/PAC/.test(m[2]))){o.push(i);skip.add(i)}}
 return o.length?`<p class="gr">What\u2019s this? ${o.map(i=>`<button class="gw" data-gw="${i}">${GLT[GLO[i][0]]||GLO[i][0]}</button>`).join(' ')}</p>`:''}
let GWF=null;
function glClose(){const w=document.querySelector('.gwo');if(w){w.remove();if(GWF&&GWF.isConnected)GWF.focus({preventScroll:true})}}
document.addEventListener('click',e=>{const w=document.querySelector('.gwo');
 if(w){if(e.target===w||e.target.closest('[data-gx]'))glClose();e.stopPropagation();e.preventDefault();return}
 const b=e.target.closest('[data-gw]');if(!b)return;e.stopPropagation();e.preventDefault();GWF=b;const g=GLO[+b.dataset.gw];const t=GLT[g[0]]||g[0];
 document.body.insertAdjacentHTML('beforeend',`<div class="gwo"><div class="gwb" role="dialog" aria-modal="true" aria-labelledby="gwt"><h3 id="gwt">${t.charAt(0).toUpperCase()+t.slice(1)}</h3><p>${g[2]}</p><button class="big" data-gx="1">Got it</button></div></div>`);
 document.querySelector('.gwo .big').focus({preventScroll:true})},true);
document.addEventListener('keydown',e=>{if(!document.querySelector('.gwo'))return;e.stopPropagation();if(e.key==='Escape')glClose();else if(e.key!=='Enter'&&e.key!==' ')e.preventDefault()},true);
const PC={D:'#1f4bd8',R:'#ef233c',I:'#8b3fd9'};
function oppParty(){const l=(OPPS[S.office]||{}).lean;return l==='O'?S.party:l==='X'?(S.party==='R'?'D':'R'):l}
function render(){
 WEEKS=WKS[S.office]||16;
 {const y=PC[S.party]||PC.D,o=PC[oppParty()]||PC.R,rs=document.documentElement.style;rs.setProperty('--you',y);rs.setProperty('--them',o===y?'#7c849e':o)}
 document.body.classList.toggle('splash',S.phase==='splash');
 hud();ticker();const M=$('#main');
 if(S.phase==='splash')M.innerHTML=splashView();
 if(S.phase==='setup')M.innerHTML=setupView();
 if(S.phase==='plan')M.innerHTML=S.edit?editView():planView();
 if(S.phase==='card')M.innerHTML=cardView();
 if(S.phase==='report')M.innerHTML=reportView();
 if(S.phase==='night'){M.innerHTML=nightView();runNight()}
 if(S.phase==='end')M.innerHTML=endView();
 if(S.phase==='climb')M.innerHTML=climbView();
 if(S.phase==='mgr')M.innerHTML=mgrView();
 if(S.phase==='primary')M.innerHTML=primaryView();
 if(S.phase==='recap')M.innerHTML=recapView();
 if(S.phase==='intro')M.innerHTML=introView();
 if(S.phase==='platform')M.innerHTML=platformView();
 if(S.phase==='term')M.innerHTML=termView();
 {const V={contest:contestView,conv:convView,story:storyView,oval:ovalView,midterm:midView,ovyear:ovyearView,inaug:inaugView,foot:footView,boom:boomView,finale:finaleView}[S.phase];if(V)M.innerHTML=V()}
 if(S.phase==='pnight'){if(!S.result||!S.result.st)presResult();M.innerHTML=pnightView();runPnight()}
 if(S.phase==='debate'){M.innerHTML=debateView();if(!S.deb.last)debStart()}
 if(S.phase==='debres')M.innerHTML=debResult();
 bindSwipe();music(musFor());
 if(S.flash){M.insertAdjacentHTML('afterbegin',`<div class="flash">${S.flash}</div>`);S.flash=''}
 if(S.pop){const t=S.pop,k=S.popk||'',D=POPDEK[k]||['The race takes a turn','Campaign watchers say the week\u2019s news could shape the weeks ahead.'];S.pop='';S.popk='';
  const me=CAND[S.gen],os=RC().os,P={scandal:[me,`${S.name} leaves ${isNat()?'a hotel':'City Hall'} Tuesday.`],backfire:[RC().oic,`${os} speaks to reporters Monday.`],flipflop:['flipflop',`From ${os}\u2019s new campaign mailer.`],leak:['char-vince','The former aide, photographed last spring.'],callout:[RC().oic,`${os} at a campaign event.`],viral:['card-phone','A still from the clip, shared online.'],debate:['debate-stage','The candidates take the stage Thursday night.']}[k]||[me,`${S.name} on the campaign trail.`];
  document.querySelector('.pop')?.remove();document.body.insertAdjacentHTML('beforeend',`<div class="pop" role="dialog" aria-label="Breaking news">${newspaper(t,P[0],D[1].replace('The opponent',RC().os).replace('the opponent',RC().os),D[0],'<button class="big" data-go="popok" style="margin-top:12px">OK</button>',P[1])}</div>`)}
 milestones();
 document.querySelector('.dosw')?.remove();if(S.dos)document.body.insertAdjacentHTML('beforeend',dosView());
 document.querySelector('.adbw')?.remove();if(S.phase==='plan'&&S.rsel&&!S.adb&&!S.edit)document.body.insertAdjacentHTML('beforeend',regChooser());if(S.phase==='plan'&&S.adb&&!S.edit)document.body.insertAdjacentHTML('beforeend',`<div class="adbw" role="dialog" aria-label="Build an ad">${adBuilder(S.m.funds-S.picks.reduce((a,p)=>a+pickCost(p),0))}</div>`);
}
function paperName(){return isNat()||S.wh?'The National Courier':['congress','governor','senate'].includes(S.office)?'The Oregon Ledger':S.office==='house'?'The Mid-Valley Times':'The Salem Statesman'}
const npD=()=>S.wh&&['ovyear','midterm','boom','oval'].includes(S.phase)?new Date(whBase()+whY()-1,S.phase==='midterm'?10:S.phase==='boom'?((S.wh.q-1)%4)*3+1:11,S.phase==='midterm'?5:20):S.phase==='boom'?new Date(2041+pyr(),0,20):null;
function newspaper(h,ic,lead,dek,btn,cap){const d=npD()||wkDate(S.phase==='term'?WEEKS+1:Math.min(S.week,WEEKS));if(S.phase==='term')d.setFullYear(d.getFullYear()+({four:4,six:6}[TERMY[S.office]]||2));const dl=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
 return `<article class="np"><div class="mast">${paperName()}</div><div class="dl"><span>${esc(dl)}</span><span>Late edition</span><span>75\u00a2</span></div>
 <h3 class="hed">${esc(h)}</h3>${dek?`<p class="dek">${esc(dek)}</p>`:''}
 <div class="cols"><figure>${img(ic||'card-newspaper')}<figcaption>${esc(cap||'Staff photo')}</figcaption></figure><p class="lede"><b>${isNat()||S.wh?'WASHINGTON':S.office==='congress'?'PORTLAND':S.office==='house'?'MID-VALLEY':'SALEM'} \u2014</b> ${esc(lead)}</p></div>${btn||''}</article>`}
const POPDEK={scandal:['Fact-checkers say key claims don\u2019t hold up','The campaign is scrambling to respond, and opponents are already quoting the story.'],
 backfire:['A claim against the opponent falls apart','The story turned on the campaign that pushed it. Expect it to come up again.'],
 flipflop:['Opponent seizes on changing positions','The attack mailer puts old quotes beside new ones. Voters say consistency matters.'],
 leak:['A former aide goes on the record','The interview describes tactics the campaign would rather keep quiet.'],
 callout:['A new ad targets a public stance','The opponent is spending to make the issue stick through Election Day.'],
 viral:['A slip turns into a moment','The candidate\u2019s good-humored response is getting shared around town.'],
 debate:['Instant poll weighs in on debate night','Both campaigns spent the morning spinning the result.']};
function milestones(){if(!['plan','recap','report','card'].includes(S.phase))return;const m=S.m,L=[['vol25',m.vol>=25,'A volunteer army: 25 strong'],['cash10',m.funds>=10000&&!RC().fed,'Your first $10,000 in the bank'],['rec50',m.rec>=50,'Half the voters know your name'],['poll50',S.phase==='report'&&Math.round(S.lastPoll??0)>50,'You\u2019re leading in the polls!']];
 for(const [k,ok,t] of L)if(ok&&!S.ms[S.office+k]){S.ms[S.office+k]=1;celebrate(t);break}}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=['#ef233c','#1f4bd8','#ffd84a','#fff','#22b573'];
 document.body.insertAdjacentHTML('beforeend',`<div class="cf">${Array.from({length:70},()=>`<i style="left:${Math.random()*100}%;background:${c[Math.random()*5|0]};animation-delay:${Math.random()*.8}s;animation-duration:${2+Math.random()*1.4}s"></i>`).join('')}</div>`);setTimeout(()=>document.querySelector('.cf')?.remove(),3800)}
function celebrate(t){confetti();snd('win');document.body.insertAdjacentHTML('beforeend',`<div class="ms" role="status">${esc(t)}</div>`);setTimeout(()=>document.querySelector('.ms')?.remove(),2600)}
let AC=null;
function snd(kind){if(!S.snd)return;try{AC=AC||new AudioContext();const t0=AC.currentTime;
 const tone=(f,st,d,type='triangle',v=.12,f2)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t0+st);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+st+d);g.gain.setValueAtTime(Math.min(.5,v*2.2),t0+st);g.gain.exponentialRampToValueAtTime(.001,t0+st+d);o.connect(g).connect(AC.destination);o.start(t0+st);o.stop(t0+st+d+.02)};
 if(kind==='cash'){tone(1318,0,.08,'square',.06);tone(1760,.09,.18,'square',.06)}
 if(kind==='good'){tone(523,0,.12);tone(659,.1,.12);tone(784,.2,.22)}
 if(kind==='bad'){tone(400,0,.45,'sawtooth',.07,90)}
 if(kind==='win'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.3))}
 if(kind==='stamp'){tone(110,0,.15,'square',.12,55)}}catch(e){}}

function sliders(b,ref){let last='';
 return BELIEFS.map(x=>{const h=x.g&&x.g!==last?(last=x.g,`<h3 class="grp">${x.g}</h3>`):'';
  const mv=ref&&ref[x.k]!==b[x.k];
  return h+`<div class="sl${mv?' moved':''}" id="r-${x.k}"><div class="slh">${img(x.ic)||'<span></span>'}<b>${x.n}</b><output id="o-${x.k}">${b[x.k]}</output></div><input type="range" min="1" max="10" step="1" id="b-${x.k}" data-b="${x.k}" value="${b[x.k]}" aria-label="${x.n}"><div class="sle"><span>${x.lo}</span><span>${x.hi}</span></div>${EX[x.k]?`<details class="ex"><summary>Explain this</summary>${gl(`<p>${EX[x.k][0]}</p><p><b>Near 1:</b> ${EX[x.k][1]}</p><p><b>Near 10:</b> ${EX[x.k][2]}</p>`,2)}<p><b>Comes up in:</b> ${EX[x.k][3]}</p></details>`:''}</div>`}).join('')}
function beliefsStep(){
 return tip('beliefs','Start from your party\u2019s usual positions and move what you really believe. Ward 2 rewards candidates near the middle, and changing your mind later costs you.')+
 `<section class="panel setup"><h2>What you stand for</h2><p class="mute">1 to 10 on each. Your party\u2019s typical stance is filled in.</p>${sliders(S.b)}
 <button class="big" data-go="start" style="margin-top:16px">File the paperwork</button><button class="sec" data-go="back1">Back</button></section>`}
function editView(){
 return tip('edit','You can change a position any time. Small moves look like your views evolving. Big jumps, or moving the same thing twice in a month, get you called a flip-flopper.')+
 `<section class="panel setup"><h2>Your positions</h2>${sliders(S.nb,S.b)}
 <div class="cost">${img('flipflop')}<div id="fc">${costText()}</div></div>
 <button class="big" data-go="commit" style="margin-top:12px">Lock in changes</button><button class="sec" data-go="cancel">Cancel</button></section>`}
function costText(){const c=flipCost(S.nb);if(!c.moved.length)return 'No changes yet.';
 return `${c.moved.length} position${c.moved.length>1?'s':''} moved. Cost: about ${c.app.toFixed(1)} approval${c.integ?` and ${c.integ.toFixed(1)} integrity`:''}.${c.moved.length>=2||c.integ?' Expect Pruitt to call you a flip-flopper.':''}`}
function splashView(){
 return `<div class="spl" data-go="skip"><div class="studio"><p>Powered by</p><img src="icons/orcritters-logo-v3.webp" alt="The Oregon Critter &amp; Travel Co. logo"><b>The Oregon Critter &amp; Travel Co.</b></div>
 <div class="title"><h1>Ward to the<br>White House</h1><img class="ai" src="icons/app-icon-lg.webp" alt="Ward to the White House app icon"><button class="go" data-go="play">Start game</button>${saved()?'<button class="sec" data-go="cont" style="max-width:260px;background:#fff3;color:#fff">Continue your campaign</button>':''}
 <div class="pw"><img src="icons/orcritters-logo-v3.webp" alt="">Powered by The Oregon Critter &amp; Travel Co.</div><div class="lk"><a href="https://www.orcritters.com/games/ward-to-the-white-house/ward-privacy" target="_blank" rel="noopener">Privacy</a><a href="https://www.orcritters.com/games/ward-to-the-white-house" target="_blank" rel="noopener">Support</a></div></div></div>`}
function portrait(sz){const i=img(CAND[S.gen]);return i?i.replace('<img',`<img style="width:${sz}px;height:${sz}px"`):`<span class="av" style="width:${sz}px;height:${sz}px">${esc((S.name||'?').trim()[0]||'?').toUpperCase()}</span>`}
function setupView(){
 if(S.step===2)return beliefsStep();
 const stv=st=>st?`<span class="stt">${STATS.map(([k,n])=>`<span><em>${n}</em><span class="dots" aria-label="${st[k]} of 4">${[0,1,2,3].map(i=>`<i class="${i<st[k]?'on':''}"></i>`).join('')}</span></span>`).join('')}</span>`:'';
 const op=(list,sel,key)=>list.map(o=>`<button class="opt" data-set="${key}" data-v="${o.id}" aria-pressed="${sel===o.id}">${key==='bg'?img(BGIC[o.id],'ic'):''}<b>${o.n}</b>${o.d?`<small>${o.d}</small>`:''}${o.minus?`<span class="minus">Minus: ${o.minus}</span>`:''}${key==='bg'?stv(o.st):''}</button>`).join('');
 const left=10-STATS.reduce((a,[k])=>a+S.cst[k],0);
 return `<div class="banner">${img('app-icon')}<div><small>Running for</small><b>Salem City Council, Ward 2</b></div></div><section class="panel setup"><div style="display:flex;gap:12px;align-items:center">${portrait(72)}<h2>Build your candidate</h2></div><p class="mute">The Ward 2 seat is open and the filing deadline is Friday.</p>
 <label class="field" for="cname">Name</label><input id="cname" maxlength="28" placeholder="Pat Morales" value="${esc(S.name)}">
 <div class="field">Gender</div><div class="opts" style="grid-template-columns:repeat(3,minmax(0,1fr))">${op(GEN,S.gen,'gen')}</div>
 <div class="field">Party</div><div class="opts">${op(PARTY,S.party,'party')}</div>
 <div class="field">Background</div><div class="opts">${op(BG,S.bg,'bg')}</div>
 ${S.bg==='custom'?`<div class="cus"><b>Spend your points</b> <span class="mute">${left} of 10 left, up to 4 in each</span>${STATS.map(([k,n])=>`<div class="vj"><span><b>${n}</b><small>${{lead:'Recruiting, manager loyalty',mgmt:'Burnout, an extra day at 4',fin:'Fundraising, lower costs',spk:'Town halls, debates, press',grass:'Doors, name recognition'}[k]}</small></span><button data-st="${k}" data-d="-1" aria-label="Less ${n}" ${S.cst[k]?'':'disabled'}>\u2212</button><output>${S.cst[k]}</output><button data-st="${k}" data-d="1" aria-label="More ${n}" ${left&&S.cst[k]<4?'':'disabled'}>+</button></div>`).join('')}</div>`:''}
 <p class="mute">${img('char-pruitt','ic')}Your opponent: Dale Pruitt, retired hardware store owner. Everyone in town knows him.</p>
 <button class="big" data-go="beliefs" ${S.bg==='custom'&&left?'disabled':''}>${S.bg==='custom'&&left?`Spend ${left} more point${left>1?'s':''}`:'Next: what you stand for'}</button></section>`;
}

const pickCost=p=>p.startsWith('ads:')?costOf(p.split(':')[1]):actCost(pickBase(p));
const pickName=p=>{if(p.startsWith('ads:')){const [,m,g,t]=p.split(':');return `${MEDIA[m].n} ${MSGN[g].toLowerCase()} ad`}if(/^(swing|office):/.test(p)){const [i,r]=p.split(':');return (i==='swing'?'Swing: ':'Field office: ')+REGF()[r].n}return ACT.find(x=>x.id===p).n};
const baseH=()=>Math.max(0,(BG.find(x=>x.id===S.bg)||{blk:10}).blk+(sk('mgmt')>=4?1:0)-S.hdebt-(S.forced?6:0));
const usedH=()=>S.picks.reduce((a,p)=>a+ACT.find(x=>x.id===p.split(':')[0]).h,0);
function hoursLeft(){return baseH()+LATE-usedH()}
const enCost=()=>S.picks.reduce((a,p)=>a+ACT.find(x=>x.id===p.split(':')[0]).e,0)+Math.max(0,usedH()-baseH())*8;
const dlab=h=>h===1?'\u00bd day':h/2+(h===2?' day':' days');
const costOf=med=>Math.round(MEDIA[med].cost*(ADK[S.office]||1));
const actCost=id=>id==='office'?offC():id==='oppo'&&S.mgr==='fixer'?0:(ACT.find(x=>x.id===id).cost||0);
function rangeText(a){const e=a.e>0?` \u00b7 \u2212${a.e} energy`:'';if(a.id==='rest')return '+20 energy, family time';if(a.id==='duty'||a.id==='casework'||a.id==='hearing')return ({duty:'Builds credibility',casework:'Wins over independents',hearing:'Builds press and credibility'})[a.id]+' \u00b7 day job'+e;if(a.id==='swing')return 'Pick a region for a big gain in reach'+e;if(a.id==='office')return `${kmoney(offC())} + ${kmoney(offC()/8)}/week. Reach grows on its own`+e;if(a.id==='trip')return `${money(1500*(FUNDK[S.office]||1))}\u2013${money(5000*(FUNDK[S.office]||1)).slice(1)}. Home voters notice you\u2019re gone`+e;if(a.id==='cable')return '2\u20135 name recognition. Fires up your party and turns off the other side'+e;if(a.id==='poll')return `$600. A fresh read on the race`+e;if(a.id==='prep')return (S.prep?'Ready for your next debate':'More time per answer in your next debate')+e;if(a.id==='oppo')return `${S.mgr==='fixer'?'Free with Vince':'$1,500'}. Dig up a hot button`+e;if(a.id==='ads')return 'Mailers, radio or TV'+e;if(a.id==='attack')return 'Pick a fight with '+esc(RC().os)+e;if(a.id==='attack')return 'Pick a fight with '+esc(RC().os);
 return a.r.map(([lo,hi,k])=>{if(S.mgr==='nerd'){const d=(hi-lo)*.25;lo+=d;hi-=d}if(k==='funds'&&(a.id==='call'||a.id==='fund')){const f=FUNDK[S.office]||1;lo*=f;hi*=f}return k==="funds"?`${money(lo)}\u2013${money(hi).slice(1)}`:`${Math.round(lo)}\u2013${Math.round(hi)} ${FXN[k]}`}).join(' \u00b7 ')+(a.cost?` \u00b7 costs ${money(a.cost)}`:'')+e}
function adBuilder(cash){const b=S.adb,seg=(k,o)=>`<div class="seg">${o.map(([v,n])=>`<button data-adb="${k}" data-v="${v}" aria-pressed="${b[k]===v}">${n}</button>`).join('')}</div>`,M=MEDIA[b.med];
 const os=RC().os,mn={mail:'A mailer',radio:'A radio spot',tv:'A TV ad'}[b.med],ms={pos:'about you and your plans',contrast:`comparing your record with ${os}\u2019s`,attack:`going after ${os}`}[b.msg],au={base:'sent to your own supporters',swing:'aimed at undecided swing voters',their:`aimed at ${os}\u2019s own supporters`}[b.tgt];
 const what={base:{pos:'It fires up your base, but it changes few minds.',contrast:'Gives your base talking points.',attack:'Your base loves it. Barely moves anyone else.'},swing:{pos:'It can win over the middle, a lot or a little.',contrast:'A balanced pitch to the middle.',attack:`Hurts ${os} with the middle, but swing voters dislike negativity.`},their:{pos:`Slowly wins some of ${os}\u2019s voters. Your base may grumble.`,contrast:`Plants doubts among ${os}\u2019s voters.`,attack:`Keeps ${os}\u2019s voters home. They\u2019ll like you less.`}}[b.tgt][b.msg];
 return `<div class="adb"><b>Build an ad</b><div class="adl">How you reach them</div>${seg('med',[['mail','Mailers '+money(costOf('mail'))],['radio','Radio '+money(costOf('radio'))],['tv','TV '+money(costOf('tv'))]])}<div class="adl">What it says</div>${seg('msg',[['pos','Positive'],['contrast','Contrast'],['attack','Attack']])}<div class="adl">Who sees it</div>${seg('tgt',[['base','Your base'],['swing','Swing voters'],['their','Their base']])}
 <p class="ads"><b>${mn} ${ms}, ${au}.</b> ${what}${b.msg==='attack'?' Costs integrity, and '+os+' may answer.':''}${b.med==='tv'&&S.office==='council'?' TV is mostly wasted on a council race.':''}</p>
 <button class="big" data-go="addad" ${costOf(b.med)>cash?'disabled':''}>Add ad (${money(costOf(b.med))}, \u00bd day)</button><button class="sec" data-go="cancelad">Cancel</button></div>`}
function volPanel(){const tot=Math.floor(S.m.vol),as=vaTot();
 if(!tot)return `<div class="vp"><b>Your volunteers</b><p class="mute" style="margin:4px 0">No volunteers yet. Recruit some.</p></div>`;
 return `<div class="vp"><b>Assign your volunteers</b> <span class="mute">${as} of ${tot} working${as<tot?`, ${tot-as} idle`:''}</span>${JOBS.map(j=>`<div class="vj"><span><b>${j.n}</b><small>${j.d}</small></span><button data-va="${j.k}" data-d="-1" aria-label="Fewer on ${j.n}" ${S.va[j.k]?'':'disabled'}>\u2212</button><output>${S.va[j.k]}</output><button data-va="${j.k}" data-d="1" aria-label="More on ${j.n}" ${as<tot?'':'disabled'}>+</button></div>`).join('')}<button class="sec" data-go="autova">Spread them evenly</button>${S.vs>=2?'<p class="mute" style="margin:6px 0 0">Your team is getting tired. Give some of them the week off.</p>':''}</div>`}
const dn=h=>(h>1||h===0?Math.floor(h/2)||(h?'':'0'):'')+(h%2?'\u00bd':'');
function planView(){
 vaFix();const left=hoursLeft(),cash=S.m.funds-S.picks.reduce((a,p)=>a+pickCost(p),0);
 const dis=a=>a.h>left||(a.id==='office'&&(cash<offC()||Object.keys(REGF()).every(k=>S.fo&&S.fo[k]||S.picks.includes('office:'+k)||(S.office==='nomination'&&S.ct[k]))))||(a.id==='trip'&&S.picks.includes('trip'))||(['attack','oppo','fund','prep','poll'].includes(a.id)&&S.picks.includes(a.id))||(a.id==='prep'&&S.prep)||(a.id==='ads'&&cash<costOf('mail'))||(actCost(a.id)>cash)||(a.id==='oppo'&&!hiddenHot().length),bh=baseH(),ec=enCost();
 return tip('plan','Each week is 14 half-days. A normal week is about 5 days of campaigning. You can work nights and weekends for up to 2 more days, but it drains your energy and your family. Results vary with weather, holidays, momentum and how tired you are.')+
 `<section class="panel plan"><div class="wkbar"><h2>Plan week ${S.week}</h2>
 <div class="pips">${Array.from({length:bh+LATE},(_,i)=>`<i class="${i>=bh?'late':''}${i<usedH()?' on':''}"></i>`).join('')}</div>
 <div class="wks"><span><b>${dn(Math.max(0,bh-usedH()))}</b> days left</span><span class="${usedH()>bh?'lt':''}"><b>+${dn(Math.max(0,Math.min(LATE,bh+LATE-usedH())))}</b> overtime</span><span class="${S.m.en-ec<25?'lt':''}">Energy <b>${Math.round(S.m.en)}${ec?`\u2192${Math.round(Math.max(0,Math.min(100,S.m.en-ec)))}`:''}</b></span><span class="${cash<0?'lt':''}"><b>${money(cash)}</b></span></div></div>
 <p class="mute" style="margin:0">${bh/2} regular days this week. Overtime is nights and weekends, and it costs energy and family.${S.hdebt?` \u00b7 ${S.hdebt/2} day${S.hdebt>2?'s':''} lost to ${S.sickWk===S.week&&S.sick?S.sick.n:S.mhWk===S.week?'treatment':S.sickWk===S.week?'being sick':'a donor lunch'}`:''}${S.forced?' \u00b7 Too exhausted for a full week':''}${bh<10?' \u00b7 Your day job takes the rest':''}${S.mgr?` \u00b7 ${MGRS[S.mgr].n} (${MGRS[S.mgr].t}), loyalty ${Math.max(0,S.loy)}%`:''}</p>
 ${S.m.en-ec<25?'<p class="enw"><b>You\u2019ll be running on fumes.</b></p>':''}

 ${regPanel()}<div class="acts">${ACT.filter(a=>(!a.lv||a.lv===(RC().fed?'fed':'loc'))&&!(a.nonat&&isNat())&&(!a.held||(S.held&&(S.held!=='president'||a.id==='duty')&&(a.held<2||['congress','senate','governor'].includes(S.held))))).map(a=>`<button class="act" data-act="${a.id}" ${dis(a)?'disabled':''}><em>${dlab(a.h)}</em>${img(AICON[a.id],'ic')}<b>${a.n}</b><small>${rangeText(a)}</small></button>`).join('')}</div>
 ${S.picks.length?'<button class="sec" data-go="clearplan" style="margin:0 0 8px">Clear plan</button>':''}<div class="chosen">${S.picks.map((p,i)=>`<button class="chip" data-rm="${i}" aria-label="Remove ${pickName(p)}">${pickName(p)} \u00d7</button>`).join('')||'<span class="mute">Tap actions to fill your week.</span>'}</div>
 ${volPanel()}
 <button class="big" data-go="week" style="margin-top:14px" ${S.picks.length?'':'disabled'}>Run the week</button><button class="sec" data-go="edit">Your positions${S.flips?` \u00b7 ${S.flips} change${S.flips>1?'s':''} so far`:''}</button></section>`;
}
function recapView(){
 return `<section class="panel rep"><div style="text-align:center;margin:4px 0 10px"><span class="stamp">Week ${S.week} on the trail</span></div>${S.recap.map(r=>`<div class="rc t${r.tr}">${img(r.ic,'ic')||'<span class="ph"></span>'}<div><b>${esc(T(r.t))}</b><p>${gl(esc(T(r.line)),1)}</p><small>${esc(r.fx)}</small></div></div>`).join('')||'<p class="mute">A quiet week.</p>'}
 <button class="big" data-go="cards" style="margin-top:12px">Deal this week\u2019s cards</button>${undoBtn('Undo and change my plan')}</section>`}
function introView(){const r=RC();
 return `<section class="panel intro">${img(r.ic,'big2')}<span class="mute">Now running for</span><h2>${esc(r.title)}</h2>
 <div class="vs">${portrait(64)}<b>${esc(S.name)}</b><span class="mute">vs.</span><b>${esc(r.opp)}</b>${img(r.oic)}</div>
 <p class="mute">${S.office==='nomination'?'Last primaries':'Election Day'}: ${fmtD(new Date(wkDate(WEEKS).getTime()+8*864e5),1)}${r.primary?'. Primary in week 8.':S.office==='nomination'?'. Iowa votes in week 3.':r.nat?'. First to 270 electoral votes wins.':''}</p>
 <button class="big" data-go="go">Let\u2019s go</button>${S.preStart?'<button class="sec" data-go="unstart" style="margin-top:8px;width:100%">Go back and change my candidate</button>':''}</section>`}

function cardView(){
 const gs=new Set(),c=byId(S.queue[0]),vis=visible(c),two=vis.length===2,sug=suggest(c,vis),M2=S.mgr&&MGRS[S.mgr];
 return tip('card','Each choice moves your meters. The honest answer usually costs you something today.')+
 `<section class="panel ev" id="ev"><span class="tag">${c.tag}</span><div class="art" style="margin-top:10px">${(/^(char|policy|region|act|race|map|card|issue|state|meter)-/.test(c.art||'')?img(c.art):'')||(WHO[c.id]==='char-pruitt'?img(RC().oic):img(WHO[c.id]))||img(CICON[c.art])||img(c.art)||ART[c.art]||''}</div>
 <h2>${T(c.h)}</h2><p>${gl(T(c.p),2,gs)}</p><div class="choices">${vis.map(([o,i])=>`<button class="choice${i===sug?' sug':''}" data-pick="${i}">${i===sug?`<span class="st">${M2.n} suggests</span>`:''}${T(o.t)}${o.s?`<small>${T(o.s)}</small>`:''}${S.mgr==='nerd'?`<small class="fx">${fxText(allFx(o))}${o.risk?' \u00b7 might backfire':''}</small>`:`<span class="arr">${arrows(allFx(o))}${o.risk?'<i class="b">Risky</i>':''}${o.pos?'<i class="b">Ad against you later</i>':''}${o.h?`<i class="b">\u2212${o.h/2} day next week</i>`:''}</span>`}</button>`).join('')}</div>${glRow([c.h].concat(vis.map(([o])=>o.t+' | '+(o.s||''))),gs)}</section>
 ${S.lastPick&&S.undo&&!S.undoUsed?`<div style="margin-top:8px">${undoBtn('Undo last choice')}</div>`:''}
 ${two?`<div class="hint"><span>\u2190 swipe: ${T(vis[0][0].t).slice(0,22)}</span><span>${T(vis[1][0].t).slice(0,22)} \u2192</span></div>`:''}`;
}

function reportView(){
 const r=S.month,m=S.m,d=k=>{const v=Math.round(m[k]-r.start[k]);return `<b class="${v>0?'up':v<0?'dn':''}">${v>0?'+':''}${k==='funds'?money(v).replace('$-','-$'):v}</b>`};
 const you=share(),them=100-you;
 return tip('report','Monthly check-in. Watch the poll. Pruitt gets a little stronger every week whether you like it or not.')+
 `<section class="panel rep"><span class="mute">Month ${S.week/4|0} report</span>
 ${newspaper(r.head,CAND[S.gen],`A month into the race, ${S.name} and ${RC().os} are each looking for an edge. Here is how the campaign stands.`,'','',`${S.name} greets voters this week.`)}
 <div class="deltas"><div><span class="mute">Approval</span>${d('app')}</div><div><span class="mute">Integrity</span>${d('integ')}</div><div><span class="mute">Funds</span>${d('funds')}</div><div><span class="mute">Name rec</span>${d('rec')}</div><div><span class="mute">Volunteers</span>${d('vol')}</div><div><span class="mute">Pruitt</span>${d('opp')}</div></div>
 ${r.best?`<div class="best"><b>Best moment:</b> ${esc(T(r.best))}</div>`:''}${r.worst?`<div class="best"><b>Worst moment:</b> ${esc(T(r.worst))}</div>`:''}
 <div class="poll"><b>Latest ${esc(RC().short.replace(/^the /,''))} poll</b>
 <div class="row you"><span>${esc(S.name)}</span><div class="b"><u style="width:${S.lastPoll??you}%"></u></div><span>${Math.round(S.lastPoll??you)}%</span></div>
 <div class="row them"><span>${esc(RC().os)}</span><div class="b"><u style="width:${100-(S.lastPoll??you)}%"></u></div><span>${Math.round(100-(S.lastPoll??you))}%</span></div>
 <p class="mute">Margin of error \u00b13 points</p></div>
 <button class="big" data-go="next">${S.week>WEEKS?'Election night':'Next month'}</button></section>`;
}

function nightView(){
 return `<section class="panel night">${img('night-ballot','ic').replace('class="ic"','style="display:block;width:96px;height:96px;margin:0 auto 4px"')}<span class="mute">Election night</span><h2>${RC().short==='Ward 2'?'Ward 2':esc(RC().short[0].toUpperCase()+RC().short.slice(1))} returns</h2>
 <div class="row you"><span>${esc(S.name)}</span><div class="b"><u id="yb" style="width:0"></u></div><span id="yp">0%</span></div>
 <div class="row them"><span>${esc(RC().os)}</span><div class="b"><u id="tb" style="width:0"></u></div><span id="tp">0%</span></div>
 <div class="prec" id="prec">${Array.from({length:12},()=>'<i></i>').join('')}</div>
 <p class="mute" id="pr">0 of 12 precincts reporting</p></section>`;
}

function endView(){
 const w=S.result.win,y=S.result.you;
 return `<section class="panel night"><div class="art" style="height:auto;background:none">${w?(img('night-win')||ART.flag):(img('end-concession')||img('night-lose')||ART.boom)}</div>
 <h2>${w?RC().win+' '+esc(S.name)+'!':S.result.prim?'Out in the primary':esc(RC().os)+' wins'}</h2>
 ${(S.newBadges||[]).length?`<div class="bdg">${S.newBadges.map(k=>`<div>${img(BADGES[k][0])}<b>${BADGES[k][1]}</b><small>${BADGES[k][2]}</small></div>`).join('')}</div>`:''}
 <p>${S.result.ev?`You won ${S.result.ev} electoral votes and ${y.toFixed(1)}% of the vote.`:S.result.prim?`You got ${y.toFixed(1)}% of your party\u2019s primary vote.`:w?`You took ${y.toFixed(1)}% of the vote.`:`You finished with ${y.toFixed(1)}%.`}${isNat()?'</p><p>':''} Final integrity: ${Math.round(S.m.integ)}. Money raised and kept: ${money(S.m.funds)}.</p>
 <p class="mute">${S.office==='reelect'?(w?'Voters gave you four more years.':'You had one term. It was a real one.'):S.office==='president'?(w?'You did it. From the ward to the White House.':'You came closer than almost anyone ever does. You can try again in four years.'):w?`You\u2019re the new ${RC().win.toLowerCase()}. Now you have to govern: pick a platform, serve your term, and your record goes with you into the next race.`:'You can run again and keep part of your name recognition, or call it a career.'}${S.quit?' Your manager quit along the way.':''}</p>
 ${w?(isNat()?`<button class="big" data-go="inaug">Take the oath</button>`:'<button class="big" data-go="platform">Take office</button>'):S.office==='reelect'?'<button class="big" data-go="retire">Leave the White House</button>':S.office==='president'?'<button class="big" data-go="again4">Think about next time</button><button class="sec" data-go="retire">Retire from politics</button>':'<button class="big" data-go="rerun">Run again</button><button class="sec" data-go="retire">Retire from politics</button>'}<button class="sec" data-go="again">Start over</button></section>`;
}

function draw(n){
 const lvl=RC().fed?'fed':'loc',deck=isNat()?CARDS.filter(c=>(c.lv==='nat'&&(!c.only||c.only===S.office))||NATCARD.includes(c.id)||c.past):CARDS.filter(c=>!c.off&&(!c.lv||c.lv===lvl)&&(!c.held||S.held)&&(!c.sw||RC().statewide)&&!(c.nogov&&S.office==='governor')).concat(BGCARDS[S.bg]?[BGCARDS[S.bg]]:[]);
 S.past=S.past||[];for(let i=deck.length;i--;)if(deck[i].past&&S.past.includes(deck[i].id))deck.splice(i,1);
 const pool=deck.filter(c=>!S.seen.includes(c.id));
 if(pool.length<n)S.seen=[];
 const p=deck.filter(c=>!S.seen.includes(c.id));
 const out=[];
 while(out.length<n&&p.length){const c=p.splice(Math.random()*p.length|0,1)[0];if(c.past){if(out.some(x=>x.startsWith('p_'))||S.seen.filter(x=>x.startsWith('p_')).length>2)continue;S.past.push(c.id)}out.push(c.id);S.seen.push(c.id)}
 return out;
}
const byId=id=>id==='sick'?sickCard():id==='gaffe'?gaffeCard():id==='absent'?absentCard():id.startsWith('rival:')?rivalCard(id.slice(6)):id.startsWith('rec:')?recCard(id.slice(4)):id.startsWith('echo:')?echoCard(id):id==='debinv'?(RC().fed?{...DEBINV,p:isNat()?'Ninety minutes, live, on every network. Pruitt already said yes.':'A statewide TV station is hosting a candidate debate. Pruitt already said yes.'}:DEBINV):FAMCARDS.find(c=>c.id===id)||Object.values(BGCARDS).find(c=>c.id===id)||(id==='callout'?calloutCard():id==='attack'?attackCard():id==='donor'?donorCard():({absent:ABSENT,scripted:SCRIPTED,message:MESSAGE,quit:QUIT,leak:LEAK,answer:ANSWER,profile:PROFILE,gaffe:GAFFE,mh:MH,omh:OMH})[id]||FIXCARDS.find(c=>c.id===id)||(id==='flipflop'?FLIP:id==='scandal'?SCANDAL:id==='backfire'?BACKFIRE:id==='attack'?ATTACK:CARDS.find(c=>c.id===id)));

function posFx(o){const [k,dir]=o.pos,v=S.b[k],nm=BNAME[k],fx={};const add=(a)=>{for(const q in a)fx[q]=(fx[q]||0)+a[q]};
 const ev=RC().even||1;for(const b of ['D','R']){const l=Math.sign(PRESET[b][k]-5.5)||0;if(l)add({[b]:l===dir?3.5:-3*ev})}add({I:-.6*ev});let msg='';
 if((dir>0&&v<=3)||(dir<0&&v>=8)){add({integ:-6,app:-2});msg=`Voters noticed: that doesn\u2019t match your stated position on ${nm}.`}
 else if((dir>0&&v>=7)||(dir<0&&v<=4)){add({integ:2});msg=`That matches your platform on ${nm}. Integrity up a little.`}
 return{fx,msg}}
const allFx=o=>{const f={...o.fx};if(o.pos){const z=posFx(o).fx;for(const q in z)f[q]=(f[q]||0)+z[q]}return f};
const ARN={cred:'Credibility',fam:'Family',rel:'Donor relationship',D:'Democrats',R:'Republicans',I:'Independents',press:'Press',integ:'Integrity',en:'Energy',funds:'Money',rec:'Name rec',vol:'Volunteers',opp:'Opponent'};
const AORD=['D','R','I','cred','press','integ','fam','en','funds','rec','vol','opp','rel'];
function arrows(fx0){const fx=toB(fx0);return AORD.filter(k=>fx[k]&&Math.abs(fx[k])>=(k==='funds'?100:.5)).map(k=>[k,fx[k]]).map(([k,v])=>`<i class="${(k==='opp'?v<0:v>0)?'g':'b'}">${ARN[k]} ${v>0?'\u25b2':'\u25bc'}</i>`).join('')||'<i class="g">No change</i>'}
function OPP(){const o=OPPS[S.office];if(o.lean!=='X')return o;const p=S.party==='R'?'D':'R';
 const top=BELIEFS.filter(x=>x.w===1).map(x=>[x.k,PRESET[p][x.k]]).sort((a,b)=>Math.abs(b[1]-5.5)-Math.abs(a[1]-5.5)).slice(0,3);
 return {...o,lean:p,party:p==='R'?'Republican':'Democrat',issues:top}}
const knownHot=()=>OPP().hot.filter(h=>h[2]||S.rev[S.office+h[0]]);
const hiddenHot=()=>OPP().hot.filter(h=>!(h[2]||S.rev[S.office+h[0]]));
function dosView(){const o=OPP(),r=RC(),nm=x=>BELIEFS.find(b=>b.k===x).n;
 return `<div class="dosw" data-go="dosx"><section class="panel" data-stop="1"><div class="dh">${img(r.oic)}<div><h2>${esc(r.opp)}</h2><small class="mute">${esc(o.party)}</small></div></div>
 <p>${esc(o.bio)}</p><h3 class="grp">Big issues</h3><div class="key"><span><i style="background:var(--them)"></i>${esc(r.os)}</span><span><i style="background:var(--you)"></i>You</span></div>
 ${o.issues.map(([k,v])=>`<div class="iss"><b>${esc(nm(k))}</b><div class="ln"><u style="left:${(v-1)/9*100}%"></u><s style="left:${(S.b[k]-1)/9*100}%"></s></div><div class="sle"><span>${BELIEFS.find(b=>b.k===k).lo}</span><span>${BELIEFS.find(b=>b.k===k).hi}</span></div></div>`).join('')}
 <h3 class="grp">Strengths (don\u2019t attack these)</h3><ul class="hb">${o.str.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
 <h3 class="grp">Hot buttons</h3><ul class="hb">${o.hot.map(h=>(h[2]||S.rev[S.office+h[0]])?`<li>${esc(h[1])}</li>`:'<li class="hid">Hidden. Run opposition research to dig it up.</li>').join('')}</ul>
 <p class="mute">Attacks and attack ads land harder when you hit a known hot button. Going after a strength backfires.</p>
 <button class="big" data-go="dosx">Close</button></section></div>`}
function attackCard(){const o=OPPS[S.office],k=knownHot().slice(0,2),pr=OPP().pr;
 return {id:'attack',tag:'Offense',art:'boom',h:`Go after ${RC().os}`,p:'Your team has a few lines of attack ready. Pick one.',c:[
  ...k.map(h=>({t:`Hit ${pr} on: ${h[1].charAt(0).toLowerCase()+h[1].slice(1)}`,s:'A real weak spot',fx:{opp:-6,party:2,en:-2}})),
  {t:'Contrast your records on the issues',s:'It’s a modest hit',fx:{opp:-3,other:1,en:-2}},
  {t:`Go after ${pr} on: ${OPP().str[0].charAt(0).toLowerCase()+OPP().str[0].slice(1)}`,s:'It looks petty',fx:{opp:1,app:-2,press:-2,party:2}},
  {t:'Dirty: imply corruption with no proof',s:'No proof',fx:{opp:-8,party:3,integ:-10,press:-3},dirty:1}]}}
function donorCard(){const d=DONORS[S.dn],amt=d.amt[S.office],r=S.rel[S.dn],issue=BNAME[d.ask].toLowerCase();
 return {id:'donor',tag:'Big donor',art:HAVE.has(d.ic)?d.ic:'money',h:`${d.n} is on the line`,p:`${d.n}, who ${d.d}, is good for about ${money(amt*(.6+r/250))}. ${['Taking the call means a long lunch next week.','There\u2019s a golf game attached to this one.','The check comes with a tour of the business.','You\u2019d be the guest at a very long dinner.'][(S.dv||0)%4]} It costs a day and some energy.${r<35?` ${d.pr} sounds annoyed you didn\u2019t take the last call.`:''}`,c:[
  {t:'Take the call',s:'2 hours next week',fx:{funds:Math.round(amt*(.6+r/250)),en:-10,rel:10}},
  {t:`Take it, and promise to look at ${issue} his way`.replace(' his ',d.pr==='She'?' her ':' his '),s:'Strings attached',fx:{funds:Math.round(amt*(.9+r/170)),en:-10,integ:-5,rel:20}},
  {t:'Decline politely',s:r<=30?`${d.pr} may stop calling`:'',fx:{en:3,rel:-30}}]}}
function echoCard(id){const j=id.lastIndexOf(':'),k=id.slice(5,j),n=id.slice(j+1),e=(ECHO[k]||[])[+n]||ECHO['tix:0'][0];
 return {id,tag:e.g?'Callback: good news':'Callback',art:e.g?'night-win':'card-boom',h:e.h,p:e.p,c:e.c.map(x=>({s:'',...x}))}}
function newDebate(){const o=OPP(),keys=[...new Set([...o.issues.map(x=>x[0]),...BELIEFS.filter(x=>x.w===1).map(x=>x.k).sort(()=>Math.random()-.5)])].slice(0,6);
 const qs=keys.map(k=>{const r=Math.random(),n=BNAME[k].toLowerCase();return r<.34?{k,yn:1,want:['asrt'],t:`On ${n}: yes or no, would you vote for stricter rules than we have today? The moderator wants a straight answer.`}:r<.67?{k,want:['meas'],t:`Walk us through the trade-offs on ${n}. Who gets hurt by your approach, and why is it still worth it?`}:{k,want:['aggr'],t:`${RC().os} says your position on ${n} would hurt ${isNat()?'the country':RC().statewide?'the state':'this district'}. Make the contrast: why is ${RC().os} wrong?`}});
 qs.splice(2,0,Math.random()<.5?{k:'local',want:['asrt'],t:`What is the single biggest problem in this ${isNat()?'country':'community'}, and what would you do about it in your first year?`}:{k:'own',want:['meas'],t:`What is something your own side gets wrong about this ${isNat()?'country':'community'}? Be honest.`});
 qs.splice(4,0,S.flips?{k:'flip',t:`You\u2019ve changed your positions ${S.flips} time${S.flips>1?'s':''} this campaign. Why should voters trust where you stand today?`}:{k:'money',t:'Who is funding your campaign, and what do they expect in return?'});
 if(knownHot().length)qs.splice(6,0,{k:'hot',t:`Your opponent has faced questions about this: ${knownHot()[0][1].toLowerCase()}. Is that fair game?`});
 qs.push({k:'close',t:'You have thirty seconds. Why should people vote for you?'});
 return {i:0,qs:qs.slice(0,10),tot:{},last:null,t0:0}}
function toneText(tone,q){const os=RC().os,nm=q.k in BNAME?BNAME[q.k].toLowerCase():'',side=q.k in S.b?(S.b[q.k]>=6?BELIEFS.find(b=>b.k===q.k).hi:BELIEFS.find(b=>b.k===q.k).lo).toLowerCase():'';
 const L0={aggr:`\u201cMy side\u2019s fine. The problem is people like ${os}.\u201d`,asrt:'\u201cWe\u2019ve ignored small businesses for too long. I\u2019ll fix that.\u201d',meas:'\u201cHonestly? We talk about renters and forget homeowners on fixed incomes. I\u2019ve had to learn that.\u201d',pand:'\u201cMy side is perfect, just like you folks.\u201d',dodge:'\u201cBoth sides have a lot of great people.\u201d'};if(q.k==='own')return L0[tone];
 const L={aggr:{close:`\u201c${os} has had years and delivered nothing. I\u2019m done waiting, and so are you.\u201d`,hot:`\u201cIt\u2019s more than fair game. Voters deserve to know.\u201d`,flip:`\u201cAt least I can admit when I\u2019m wrong. ${os} never has.\u201d`,local:`\u201cThe biggest problem is people like ${os} who\u2019ve let it rot.\u201d`,money:`\u201cAsk ${os} about his donors before you ask about mine.\u201d`,d:`\u201c${os} is flat wrong on ${nm}, and everybody in this room knows it.\u201d`},
  asrt:{close:'\u201cI\u2019ll show up, I\u2019ll tell you the truth, and I\u2019ll get the work done.\u201d',hot:'\u201cIt\u2019s on the record. Voters can judge it.\u201d',flip:'\u201cI listened and I learned. Here\u2019s where I stand, and I\u2019m not moving.\u201d',local:'\u201cHousing costs. Here\u2019s my plan for year one.\u201d',money:'\u201cNeighbors and small businesses. Every name is public.\u201d',d:`\u201cOn ${nm}, my answer is: ${side}. Here\u2019s my plan, and I\u2019ll stand by it.\u201d`},
  meas:{close:'\u201cI\u2019ll work with anyone who wants to solve problems. Look at the details and decide.\u201d',hot:'\u201cLet\u2019s focus on the issues. Voters can read the record.\u201d',flip:'\u201cIt\u2019s fair to ask. Here\u2019s exactly what changed my mind.\u201d',local:'\u201cIt\u2019s complicated. Here\u2019s what the numbers say, and where I\u2019d start.\u201d',money:'\u201cHere\u2019s the breakdown, and I support stricter disclosure rules.\u201d',d:`\u201cOn ${nm}, there are trade-offs. Here\u2019s what the evidence says and where I\u2019d start.\u201d`},
  pand:{close:'\u201cYou folks are the best people in the state, and I\u2019ll never forget it.\u201d',hot:'\u201cWhatever this crowd thinks, I think too.\u201d',flip:'\u201cI\u2019ll stand wherever you want me to stand.\u201d',local:'\u201cWhatever you just said. That\u2019s the biggest problem.\u201d',money:'\u201cMy donors are people just like you, every one.\u201d',d:`\u201cWhatever you folks want on ${nm}, I\u2019m with you.\u201d`},
  dodge:{close:'\u201cThat\u2019s a great question. Let me get back to you.\u201d',hot:'\u201cI\u2019m not going to get into that.\u201d',flip:'\u201cLet\u2019s talk about the future.\u201d',local:'\u201cThere are a lot of problems. All of them matter.\u201d',money:'\u201cAll of that is on file somewhere.\u201d',d:'\u201cLet me get back to what voters really care about.\u201d'}};
 return L[tone][q.k]||L[tone].d}
function wantTone(q){if(q.want)return q.want;const k=q.k;if(k==='close'||k==='local')return ['asrt'];if(k==='flip'||k==='money')return ['meas'];if(k==='hot')return knownHot().length?['aggr','asrt']:['meas'];
 if(q.yn)return ['asrt'];const b=BELIEFS.find(x=>x.k===k);const split=b?Math.abs(PRESET.D[k]-PRESET.R[k]):5;return split>=5?['meas']:['asrt']}
function toneFx(tone,q,prev){const o=own(),rv=rivals(),f={},add=(k,v)=>f[k]=(f[k]||0)+v,hot=q.k==='hot';
 if(tone==='aggr'){add(o,3);rv.forEach(b=>add(b,-2));if(o!=='I')add('I',-2);add('press',-1);add('opp',hot?-4:-2)}
 if(tone==='asrt'){if((S.m.cred??50)>=45){['D','R','I'].forEach(b=>add(b,.8));add('cred',.5)}else{add('I',-1);add('cred',-1)}}
 if(tone==='meas'){add('I',2.5);add('press',1.5);if(o!=='I')add(o,-1);add('cred',1.5)}
 if(tone==='pand'){['D','R','I'].forEach(b=>add(b,1));add('cred',-3);add('integ',-2)}
 if(tone==='dodge'){add('integ',-1.5);add('cred',-1)}
 if(tone==='freeze'){['D','R','I'].forEach(b=>add(b,-1));add('cred',-4)}
 if(tone!=='freeze'){const w=wantTone(q),hit=w.includes(tone),bad=(tone==='dodge'||tone==='pand')||(!hit&&((w.includes('meas')&&tone==='aggr')||(w.includes('asrt')&&tone==='meas'&&q.yn)));
  if(hit){['D','R','I'].forEach(b=>add(b,1.5));add('cred',1.5)}
  else{for(const k of ['D','R','I'])if(f[k]>0)f[k]*=.2;if(bad){add('cred',-2.5);add('I',-1)}else add('cred',-1.5)}
  if(!hit&&prev&&prev.length>=2&&prev[prev.length-1]===tone&&prev[prev.length-2]===tone){for(const k of ['D','R','I'])f[k]=-1.5;add('cred',-3.5);add('press',-1)}}
 return f}
function toneVerdict(tone,q,prev){if(tone==='freeze')return 'You froze.';const w0=wantTone(q);if(!w0.includes(tone)&&prev&&prev.length>=2&&prev[prev.length-1]===tone&&prev[prev.length-2]===tone)return 'Third answer in a row in the same voice, and this one didn\u2019t fit the question. You sounded rehearsed.';
 const w=wantTone(q);if(w.includes(tone))return 'That landed. It was the kind of answer the question called for.';if(tone==='dodge')return 'The moderator noted you didn\u2019t answer.';if(tone==='pand')return 'The crowd could tell you were telling them what they wanted to hear.';
 return w.includes('meas')?'Too simple for this one. Voters wanted the trade-offs.':w.includes('aggr')?'Too soft. That was an opening to go after your opponent.':'Too much hedging. They wanted a straight answer.'}
let DT=null;
function debLimit(){return 15+(S.prep?6:0)+sk('spk')*.8-(S.m.en<40?3:0)}
function debateView(){const d=S.deb,q=d.qs[d.i],r=RC();
 if(d.last)return `<section class="panel dbt"><div class="qn"><span>Question ${d.i+1} of ${d.qs.length}</span><span>vs. ${esc(r.os)}</span></div><h2>${esc(q.t)}</h2>
  <div class="reply" style="border-left-color:var(--red)"><b>You (${d.last.tone==='freeze'?'froze':TONES.find(t=>t[0]===d.last.tone)[1].toLowerCase()}):</b> ${esc(d.last.txt)}</div>
  <div class="reply"><b>${esc(r.os)}:</b> ${esc(d.last.opp)}</div>${d.last.vd?`<p class="vd"><b>${esc(d.last.vd)}</b></p>`:''}<span class="arr">${arrows(d.last.fx)}</span>
  <button class="big" data-go="dnext" style="margin-top:12px">${d.i+1<d.qs.length?'Next question':'See who won'}</button></section>`;
 return `<section class="panel dbt"><div class="qn"><span>Question ${d.i+1} of ${d.qs.length}</span><span>vs. ${esc(r.os)}</span></div><div class="mod">${img('char-moderator')}<h2>${esc(q.t)}</h2></div><div class="clock"><u id="clk" style="width:100%"></u></div>
 ${TONES.map(([k,n])=>`<button class="tone" data-tone="${k}"><b>${n}</b>${esc(toneText(k,q))}</button>`).join('')}</section>`}
function debAnswer(tone){clearInterval(DT);const d=S.deb,q=d.qs[d.i];d.hist=d.hist||[];const fx=toneFx(tone,q,d.hist),vd=toneVerdict(tone,q,d.hist);d.hist.push(tone);for(const k in fx)d.tot[k]=(d.tot[k]||0)+fx[k];
 const st=OSTY[S.office];d.last={tone,vd,txt:tone==='freeze'?'(Silence. You lost your train of thought.)':toneText(tone,q),opp:st.l[Math.random()*st.l.length|0],fx};snd(tone==='freeze'?'bad':'stamp');save();render()}
function debStart(){clearInterval(DT);const el=$('#clk');if(!el)return;const lim=debLimit()*1000,t0=Date.now();
 DT=setInterval(()=>{const f=1-(Date.now()-t0)/lim;const e=$('#clk');if(!e){clearInterval(DT);return}e.style.width=Math.max(0,f*100)+'%';if(f<=0)debAnswer('freeze')},100)}
function debResult(){const d=S.deb,t=d.tot,x=MIX[S.office];const sc=x.D*(t.D||0)+x.R*(t.R||0)+x.I*(t.I||0)+(t.cred||0)*.6+(t.press||0)*.3-(t.opp||0)*.4+(Math.random()*6-3);
 const you=cl(50+sc*1.15,20,80),win=you>=50;
 return `<section class="panel rep night">${img('debate-stage','ic').replace('class="ic"','style="display:block;width:120px;height:120px;margin:0 auto"')}<span class="mute">Debate night</span><h2>${win?'You won the debate':'You lost the debate'}</h2>
 <div class="poll"><b>Who won? Instant poll</b><div class="row you"><span>${esc(S.name)}</span><div class="b"><u style="width:${you}%"></u></div><span>${Math.round(you)}%</span></div>
 <div class="row them"><span>${esc(RC().os)}</span><div class="b"><u style="width:${100-you}%"></u></div><span>${Math.round(100-you)}%</span></div></div>
 <span class="arr">${arrows(t)}</span><button class="big" data-go="debdone" data-win="${win?1:0}" style="margin-top:12px">Back to the campaign</button></section>`}
function visible(c){return c.c.map((o,i)=>[o,i]).filter(([o])=>!(S.mgr==='straight'&&o.dirty))}
function suggest(c,vis){if(!S.mgr||vis.length<2)return -1;const w=MW[S.mgr];let best=-1,bs=-1e9;
 for(const [o,i] of vis){let sc=0;const af=toB(allFx(o)),x=MIX[S.office];const vk={...af,app:x.D*(af.D||0)+x.R*(af.R||0)+x.I*(af.I||0),party:af[own()]||0,other:rivals().reduce((a,b)=>a+(af[b]||0),0)};for(const k in w)sc+=(w[k]||0)*(vk[k]||0);if(o.risk)sc-=S.mgr==='fixer'?0:3;if(o.pos&&S.mgr==='insider'){const l=Math.sign(PRESET[S.party][o.pos[0]]-5.5);sc+=l===o.pos[1]?4:-4}
  if(sc>bs){bs=sc;best=i}}return best}
const FXN={cred:'credibility',fam:'family',app:'approval',D:'Democrats',R:'Republicans',I:'Independents',press:'press',en:'energy',party:'with your party',other:'other party',integ:'integrity',funds:'funds',rec:'name rec',vol:'volunteers',opp:'opponent'};
function fxText(fx0){const fx=toB(fx0);delete fx.rel;const a=Object.entries(fx).filter(([k,v])=>Math.abs(v)>=(k==='funds'?1:.5));if(!a.length)return 'No change';
 return a.map(([k,v])=>`${v>0?'+':''}${k==='funds'?kmoney(Math.abs(v)).replace('$',v<0?'-$':'$').replace(/^\+-/,'-'):Math.round(v)} ${k==='opp'?RC().os:FXN[k]}`).join(' \u00b7 ')}
function climbView(){
 const lv2=S.office==='congress';return `<section class="panel setup"><h2>What\u2019s next?</h2><p class="mute">${lv2?'Two years into your House term, the whole state is in play.':'Halfway through your council term, two doors open.'}</p>
 ${(lv2?['governor','senate']:['mayor','house']).map(k=>{const r=RACES[k];return `<button class="mopt" data-race="${k}" aria-pressed="${S.next===k}">${img(r.ic)||'<span class="ph"></span>'}<span><b>${r.title}</b><small>vs. ${r.opp}</small><small>${r.d}</small></span></button>`}).join('')}
 <button class="big" data-go="tomgr" ${S.next?'':'disabled'} style="margin-top:10px">Hire a campaign manager</button></section>`}
function mgrView(){
 return `<section class="panel setup"><h2>Hire your manager</h2><p class="mute">Your manager suggests an answer on every card. Overrule them too often and they quit.</p>
 ${Object.entries(MGRS).map(([k,m])=>`<button class="mopt" data-mgr="${k}" aria-pressed="${S.pmgr===k}">${img(m.ic)||'<span class="ph"></span>'}<span><b>${m.n}, ${m.t}</b><small>${m.cost?money(m.cost)+' a week':'Free'}</small><small>${m.d}</small></span></button>`).join('')}
 <button class="big" data-go="race2" ${S.pmgr?'':'disabled'} style="margin-top:10px">Launch the campaign</button></section>`}
function primaryView(){const pass=S.pfield?S.pfield.every(r=>S.prim>r.v):S.prim>=50;
 return `<section class="panel night">${img(RC().ic,'ic').replace('class="ic"','style="display:block;width:96px;height:96px;margin:0 auto 4px"')}<span class="mute">Week 8</span><h2>Primary night</h2>
 <p>Your party\u2019s voters picked their nominee. Approval with ${BN[own()]} going in: ${Math.round(S.m[own()])}%.</p>
 <div class="row you"><span>${esc(S.name)}</span><div class="b"><u style="width:${S.prim}%"></u></div><span>${Math.round(S.prim)}%</span></div>
 ${S.pfield?S.pfield.map(r=>`<div class="row them"><span>${RIV[r.k].n.split(' ')[0]}</span><div class="b"><u style="width:${r.v}%;background:#7c849e"></u></div><span>${Math.round(r.v)}%</span></div>`).join(''):`<div class="row them"><span>Challenger</span><div class="b"><u style="width:${100-S.prim}%"></u></div><span>${Math.round(100-S.prim)}%</span></div>`}
 <p><b>${pass?'You\u2019re the nominee. On to the general.':'You lost the primary.'}</b>${S.pfield&&pass?' A crowded field means a plurality wins. Now the losers decide what to do about you.':''}</p>
 <button class="big" data-go="${pass?'postprim':'primlose'}">${pass?'Keep going':'See the result'}</button></section>`}
function startRace2(){
 const o=S.next,m=S.m;S.office=o;S.mgr=S.pmgr;S.loy=100;S.quit=false;S.nomoney=0;S.primDone=false;S.msgHit=false;
 S.m={D:cl(44+(m.D-44)*.4),R:cl(40+(m.R-40)*.4),I:cl(42+(m.I-42)*.4),integ:m.integ,funds:m.funds,rec:m.rec*.6,vol:Math.round(m.vol*.5),opp:RACES[o].opp0,en:Math.max(70,m.en),press:50+(m.press-50)*.5,fam:Math.max(50,m.fam??70),cred:(m.cred??50)+4};S.debDone=false;S.prep=false;S.echo=[];S.famHit=0;apply({});S.pool=POOL[o];S.hdebt=0;S.hnext=0;S.forced=false;S.dos=false;S.clean=0;S.profHit=false;
 Object.assign(S,{usedL:{},lastPoll:null,prevPoll:null,lastPollWk:0,week:1,picks:[],queue:[],seen:[],bt:{},mflips:0,ffHit:false,month:null,result:null,phase:'intro',wx:{},later:[],vs:0,mom:0});vaFix();
 S.seen=[];S.sugRun=0;S.gw=S.dwl=S.cow=undefined;S.dw={};S.absent=0;S.pend=[];S.recq=(o==='reelect'?[]:S.lastTerm||[]).map((r,i)=>({w:[3,8,14][i]||15,k:r.k}));WEEKS=WKS[o]||16;if(RACES[o].nat)natStart(o,m);else if(RACES[o].fed){const sw=RACES[o].statewide;const keep=o==='senate'&&S.held==='congress';S.m.funds=Math.round((sw?25000:10000)+(keep?Math.min(m.funds,80000)*.7:Math.min(m.funds,sw?60000:25000)*.2));S.m.rec=Math.max(sw?18:12,m.rec*(sw?.45:.35));S.absent=0;fedStart()}
 S.flash=RACES[o].nat?natFlash(o):`${MGRS[S.mgr].n} is on board. ${RACES[o].title} starts now.`+(RACES[o].fed?(o==='senate'&&S.held==='congress'?` House campaign money can move to a Senate race, so most of yours comes along: ${money(S.m.funds)}.`:` Campaign money can\u2019t move between state and federal races, so you\u2019re starting with ${money(S.m.funds)}.`):'')+(S.held?` You still hold your job at ${HELDN[S.held]}, so set aside time for it each week.`:'')}
const snap=()=>{const c={...S};delete c.undo;S.undo=JSON.stringify(c)};
const undoBtn=t=>S.undo&&!S.undoUsed?`<button class="sec" data-go="undo">${t}</button>`:'';
function runWeek(){let restN=0;
 snap();
 if(S.week%4===1)S.month={start:{...S.m},big:null,best:null,worst:null};
 const q=[],rc=[];
 const note=(ic,t,line,fx,tr)=>{rc.push({ic,t,line,fx:fxText(fx),tr});if(tr===2&&!S.month.best)S.month.best=line;if(tr===0&&!S.month.worst)S.month.worst=line};
 for(const p of S.picks){const [id,...o]=p.split(':'),a=ACT.find(x=>x.id===id);
  if(id==='attack'){q.push('attack');continue}
  if(id==='oppo'){apply({funds:-actCost('oppo')});const h=hiddenHot()[0];if(h){S.rev[S.office+h[0]]=1;note('card-boom','Opposition research',`Your researcher found something: ${h[1]}.`,{funds:-actCost('oppo')},2)}continue}
  if(id==='rest'){restN++;S.rested=true;const qv=roll(),tr=tier(qv),g=Math.round((14+qv*12)/restN),fm=Math.max(2,Math.round(8/restN));apply({en:g,fam:fm});note(AICON.rest,restN>1?'More time off':'Time off',pickLine('rest',tr),{en:g,fam:fm},tr);continue}
  if(id==='swing'){const rg=o[0],R0=REGF()[rg],qv=roll(),tr=tier(qv),md=mods('doors'),g=Math.round((6+qv*9)*md.k);S.reg[rg]=cl(S.reg[rg]+g,0,100);const fx={rec:1+qv*1.5,[R0.b]:.5+qv*1.5};apply(fx);note(AICON.swing,`${isNat()?'On the road':'Regional swing'}: ${R0.n}`,pickLine(isNat()?'natswing':'swing',tr)+` Reach in ${R0.n} +${g}.`+(md.why.length?` Slowed or boosted by: ${md.why.join(', ')}.`:''),fx,tr);continue}
  if(id==='office'){const rg=o[0];apply({funds:-offC()});S.fo[rg]=1;S.reg[rg]=cl(S.reg[rg]+4,0,100);note(AICON.office,`Field office: ${REGF()[rg].n}`,'You signed a lease, hung a banner and ordered too many pizzas. The office opens Monday.',{funds:-offC()},1);continue}
  if(id==='poll'){apply({funds:-600});note('card-newspaper','Commissioned poll','Your pollster fielded a quick survey. Results are in the box at the top.',{funds:-600},1);S.wantPoll=true;continue}
  if(id==='prep'){S.prep=true;note('card-mic','Debate prep','Mock questions, a tough practice moderator and flash cards. You\u2019ll have more time on every answer.',{en:-8},1);continue}
  const qv=roll(),tr=tier(qv);
  if(id==='ads'){const [med,msg,tgt]=o,M=MEDIA[med],fx=adFx(med,msg,tgt,.3+qv*1.3);apply(fx);
   note(M.ic,`${M.n}: ${MSGN[msg].toLowerCase()} ad, ${tgt==='base'?'your base':tgt==='their'?'their base':'swing voters'}`,(l=>l[Math.random()*l.length|0])(ADL[med][tr]),fx,tr);
   if(msg==='attack'&&Math.random()<.35)q.push('answer');continue}
  const md=mods(id),fx={};
  for(const [lo,hi,k] of a.r){let v=(lo+qv*(hi-lo))*md.k;if(id==='town')v*=1+Math.min(.5,S.va.events*.05);if(id==='call'&&S.mgr==='straight')v*=.7;
   if(id==='call'||id==='fund'){const pf=poolF(),fat=id==='call'&&S.lastCall===S.week-1?.65:1;v*=pf*fat*(id==='fund'?.5+S.m.rec/100:1);if(pf<.6)md.why.push('tapped-out donors');if(fat<1)md.why.push('donor fatigue');S.pool-=v;if(id==='call')S.lastCall=S.week}
   if(k==='rec'&&(id==='town'))v*=cov();
   if(k==='funds'&&(id==='call'||id==='fund'||id==='trip'))v*=FUNDK[S.office]||1;if(k==='vol')v=Math.round(v);fx[k]=(fx[k]||0)+v}
  if(id==='cable')fx.other=-(1+qv*2);if(id==='trip'){for(const r in REGF())S.reg[r]=cl(S.reg[r]-3,0,100);fx.I=(fx.I||0)-.8}
  let extra='';if((id==='endorse'&&Math.random()<.18+qv*.3)||(id==='edboard'&&Math.random()<.12+qv*.2)){const left=(isNat()?NENDS:ENDS).filter(x=>!S.ends.includes(x.n)&&(id==='edboard')===(!!x.ed||/Ledger/.test(x.n)));if(left.length){const E=left[Math.random()*left.length|0];S.ends.push(E.n);for(const q2 in E.fx)fx[q2]=(fx[q2]||0)+E.fx[q2];extra=` Endorsed by ${E.n}!`;S.flash=`New endorsement: ${E.n}.`}}
  if(id==='trip')extra+=' Back home, people noticed you were gone.';
  if(a.cost)fx.funds=(fx.funds||0)-a.cost;
  if(id==='town'&&tr===2)fx.cred=2;if(id==='town'&&tr===0)fx.cred=-1;
  apply(fx);note(AICON[id],a.n,pickLine(id,tr)+extra+(md.why.length?` Slowed or boosted by: ${md.why.join(', ')}.`:''),fx,tr)}
 volWork(note);
 if(RC().fed&&S.reg)fedWeek(note);
 if(S.held){if(!S.picks.some(p=>/^(duty|casework|hearing)/.test(p))){S.absent=(S.absent||0)+1;apply({cred:-1});note('act-govern','Missed work',`You skipped votes and meetings at ${HELDN[S.held]} this week to campaign. People keep count.`,{cred:-1},0);if(S.absent>=3){S.pend=(S.pend||[]).concat('absent');S.absent=0;apply({app:-2,opp:2});S.absentHits=(S.absentHits||0)+1}}}
 {const used=usedH(),bh=baseH(),late=Math.max(0,used-bh),spent=enCost(),rec=Math.round((22+Math.max(0,bh-used)*4)*(S.m.fam<30?.7:1));apply({en:-spent});apply({en:rec});
  const ff=-late*4-(used>=bh&&!S.picks.includes('rest')?2:0)+(holiday(S.week)&&used<=8?5:0)+(used<bh-2?3:0);if(ff)apply({fam:ff});
  if(ff)note('meter-family','Home life',ff<0?(late?`You worked ${late/2} extra day${late>2?'s':''} of nights and weekends. Home noticed.`:'Another full week with no time off.'):'Some real time at home this week.',{fam:ff},ff<-5?0:1);
  if(S.m.fam>=75){apply({vol:1,press:.5,I:.3})}
  note('act-insiders','Energy',`${late?`${late} late-night hour${late>1?'s':''} on top of a full week. `:''}Spent ${spent}, recovered ${rec}.`,{en:rec-spent},spent>rec+15?0:1)}
 if(S.m.en<=0){S.forced=true;S.flash='You hit empty. Next week you can only manage a few hours.'}else S.forced=false;
 {const b=Math.round((BURN[S.office]||150)*(1-.05*sk('fin')));apply({funds:-b});note('meter-funds','Office, staff and gas',`The weekly bills came due.`,{funds:-b},1)}
 if(!S.picks.some(p=>/^(doors|town|ads|fund|swing|rally|cable|casework)/.test(p))&&!S.va.canvass&&!S.va.lit){apply({app:-1.2,rec:-1});note('card-boom','Out of sight','No doors, ads, events or canvassers this week. Voters forget fast.',{app:-1.2,rec:-1},0)}
 S.pool=Math.min(POOL[S.office]||30000,S.pool+(POOL[S.office]||30000)*.01*(1+S.m.rec/100));
 S.clean=S.m.integ>=85?S.clean+1:0;
 if(S.mgr){const g=MGRS[S.mgr];apply({funds:-g.cost});
  if(S.mgr==='straight')apply({integ:.8});
  if(S.mgr==='insider'&&!S.nomoney)apply({funds:400,party:.5});
  if(S.mgr==='fixer'&&Math.random()<.45){const f=FIXCARDS.filter(c=>!S.seen.includes(c.id));if(f.length){const c=f[Math.random()*f.length|0];q.push(c.id);S.seen.push(c.id)}}
  if(S.mgr==='insider'&&!S.msgHit&&dist(S.b,PRESET[S.party])>1.6){q.push('message');S.msgHit=true}}
 if(S.nomoney)S.nomoney--;
 q.push(...draw(isNat()&&(S.week%3===0||S.office==='nomination'&&CONT[S.week])?1:2));
 {const due=S.echo.filter(x=>x.w<=S.week);if(due.length){q.push('echo:'+due[0].k+':'+due[0].n);S.echo=S.echo.filter(x=>x!==due[0])}}
 if(S.m.fam<30&&S.famHit<3&&Math.random()<.3){q.push(FAMCARDS[S.famHit%3].id);S.famHit++}
 if(!S.debDone&&S.week>=6&&(S.m.press>=55||S.m.rec>=35||S.week>=11)){q.push('debinv');S.debDone=true}
 if(S.m.en<25&&S.week-(S.gw??-9)>=4&&Math.random()<.45){q.push('gaffe');S.gw=S.week;S.gv=(S.gv??-1)+1}
 if(S.sick&&S.sick.left>0){S.hnext+=S.sick.lose;S.sickWk=S.week+1;apply({en:-S.sick.en});S.sick.left--;if(S.sick.left<=0)S.sick=null}
 else if(!S.sick&&S.week>1&&Math.random()<.04+(S.m.en<40?.06:0)+(wx()==='Rain'?.01:0)){let r=Math.random()*ILLS.reduce((a,x)=>a+x.wt,0);const x=ILLS.find(x=>(r-=x.wt)<0)||ILLS[0];S.sick={...x,left:x.w};S.sickWk=S.week+1;S.hnext+=x.lose;S.sick.left--;if(S.sick.left<=0)S.sick.done=1;q.unshift('sick')}
 if(S.mhRest){S.hnext+=6;S.mhRest--;S.mhWk=S.week+1}
 if(!S.mhHit&&S.m.en<40&&S.m.fam<50&&Math.random()<.35){q.push('mh');S.mhHit=true}
 if(!S.omhHit&&S.week>=5&&Math.random()<.07){q.push('omh');S.omhHit=true}
 if(S.clean>=6&&!S.profHit){q.push('profile');S.profHit=true}
 {const ds=Object.keys(DONORS).filter(k=>DONORS[k].amt[S.office]>0&&S.rel[k]>0&&S.week-((S.dw||{})[k]??-9)>=6);if(ds.length&&S.week-(S.dwl??-9)>=3&&Math.random()<.4){S.dn=ds[Math.random()*ds.length|0];S.dw={...(S.dw||{}),[S.dn]:S.week};S.dwl=S.week;S.dv=(S.dv??-1)+1;q.push('donor')}}
 const due=S.later.filter(x=>x.w<=S.week);if(due.length&&S.week-(S.cow??-9)>=3){S.co=due[0];S.cow=S.week;S.cov=(S.cov??-1)+1;q.push('callout');S.later=S.later.filter(x=>x.w>S.week)}
 if(S.mflips>=2&&!S.ffHit){q.unshift('flipflop');S.ffHit=true}
 if(S.recq){const d=S.recq.filter(x=>x.w<=S.week);if(d.length){q.push('rec:'+d[0].k);S.recq=S.recq.filter(x=>x!==d[0])}}
 if(S.pend&&S.pend.length){q.unshift(...S.pend);S.pend=[]}
 if(S.m.integ<65&&Math.random()<(65-S.m.integ)/70*(S.mgr==='fixer'?1.4:1)*(S.m.press<30?1.5:S.m.press>70?.8:1))q.push('scandal');
 S.queue=q;S.picks=[];S.adb=null;apply({opp:1.8*16/WEEKS});
 if(S.wantPoll||S.week>=WEEKS-3){S.prevPoll=S.lastPoll;S.lastPoll=cl(share()+(Math.random()*4-2),5,95);S.lastPollWk=S.week;S.wantPoll=false}
 S.lastPick=false;S.recap=rc;S.phase='recap';save();render();window.scrollTo(0,0);
 if(rc.some(r=>r.tr===2))snd('good');else if(rc.some(r=>r.fx.includes('funds')))snd('cash');
}

function pick(i){
 snap();
 const c=byId(S.queue[0]),o=c.c[i],sg=suggest(c,visible(c));
 apply(o.fx);if(o.h)S.hnext+=o.h;
 if(sg>=0){S.sugRun=i===sg?(S.sugRun||0)+1:0;if(S.sugRun>=4){S.sugRun=0;S.queue.push('scripted')}}
 if(c.id==='scripted'){S.scriptedHits=(S.scriptedHits||0)+1}
 if(c.id==='scandal'&&S.mgr==='fixer')apply({app:-2});
 if(o.party){const nb={...S.b};for(const x of BELIEFS){const t=PRESET[S.party][x.k];nb[x.k]+=Math.sign(t-nb[x.k])*Math.min(2,Math.abs(t-nb[x.k]))}
  const fc=flipCost(nb),a=partyFx(S.b),z=partyFx(nb);apply({app:-fc.app*.6,integ:-fc.integ*.6});addB(diffB(z,a));fc.moved.forEach(k=>S.bt[k]=S.week);S.flips+=fc.moved.length;S.mflips+=2;S.b=nb;S.flash='You moved toward the party line. Hal is happy. Voters noticed the shift.'}
 if(o.nomoney)S.nomoney=4;
 if(o.hd)S.hnext+=o.hd;
 {const base=c.id.startsWith('echo:')?null:c.id+':'+i;if(base&&ECHO[base]&&Math.random()<(/^(p_\w+|f_\w+|mh|omh|comp|excl|printer|pushpoll|lobby|memo):/.test(base)?.75:.34))S.echo.push({w:S.week+1+(Math.random()*4|0),k:base,n:Math.random()*ECHO[base].length|0})}
 if(c.id==='sick'&&S.sick){if(i===0&&S.sick.k!=='lep'){S.sick.left=Math.max(0,S.sick.left-1)}if(i===1&&S.sick.k!=='lep'){S.sick.left++}if(S.sick.done||S.sick.left<=0)S.sick=null}
 if(c.id==='mh'&&i<2)S.mhRest=2;
 if(c.id.startsWith('rival:')){const k=c.id.slice(6),v=S.rv[k],nm=RIV[k].n;
  if(v.st==='sulk'){if(i===0){if(Math.random()<.55){v.st='endorse';apply({party:3,I:1});S.flash=`${nm} agreed to endorse you.`}else{apply({party:-1});S.flash=`${nm} said no, politely.`}}else if(i===1){v.st='endorse';S.flash=`${nm} endorsed you and starts on your staff Monday.`}else v.st='done'}
  else if(v.st==='attack'){if(i===0){if(Math.random()<.5){v.st='done';S.flash=`${nm} agreed to stop. Not an endorsement, but quiet.`}else S.flash=`${nm} left the coffee shop angrier than before.`}else if(i===1&&Math.random()<.4){v.st='done';S.flash=`${nm} finally backed off.`}}
  else v.st='done'}
 if(c.id==='debinv'&&i===0){S.queue.shift();S.deb=newDebate();S.phase='debate';save();render();window.scrollTo(0,0);return}
 if(c.id==='donor'){const d=DONORS[S.dn];if(i<2){S.hnext+=2;S.rel[S.dn]=Math.min(100,S.rel[S.dn]+(i?20:10));if(i)S.flash=`${d.n} will expect you to lean ${d.pr==='She'?'her':'his'} way on ${BNAME[d.ask].toLowerCase()}.`}
  else{S.rel[S.dn]-=30;if(S.rel[S.dn]<=0){apply({opp:3});S.flash=`${d.n} is writing checks to ${RC().os} now.`}}}
 if(sg>=0&&i!==sg&&S.mgr){S.loy-=12-2*Math.min(3,sk('lead'));if(S.loy<=0){S.queue.push('quit');if(S.mgr==='fixer')S.queue.push('leak');S.mgr=null;S.quit=true}}
 if(o.pos){const z=posFx(o);apply(z.fx);if(z.msg)S.flash=z.msg;S.later.push({w:S.week+2+(Math.random()*2|0),k:o.pos[0]})}
 {const af=toB(allFx(o)),sc=((af.D||0)+(af.R||0)+(af.I||0))/3+(af.integ||0)*.5-(af.opp||0)*.5;snd(sc>1?'good':sc<-1?'bad':'stamp')}
 if(['scandal','backfire','leak'].includes(c.id)&&S.m.vol>=5){const l=Math.ceil(S.m.vol*.1);S.m.vol-=l;vaFix();S.flash=`${l} volunteers quit over the story.`}
 {const n=S.name,os=RC().os,H={scandal:`${n} campaign stumbles after fact-check`,backfire:`${n} retracts claim about ${os}`,flipflop:`${os} hammers ${n} as a flip-flopper`,leak:`Former aide: ${n} campaign played dirty`,callout:`${os} ad targets ${n} on ${BNAME[(S.co||{}).k||'tax'].toLowerCase()}`};if(H[c.id]){S.pop=H[c.id];S.popk=c.id}if(c.id==='viral'&&i===0){S.pop=`${n} laughs off on-air slip, wins the internet`;S.popk='viral'}}
 S.log.push(c.h);
 if(o.risk&&Math.random()<o.risk)S.queue.push('backfire');
 if(c.id==='flipflop')S.month&&(S.month.big='flip');
 if(c.id==='scandal'||c.id==='backfire')S.month&&(S.month.big='scandal');
 S.queue.shift();S.lastPick=true;
 if(!S.queue.length)endWeek();
 else{S.phase='card'}
 save();render();
}

function endWeek(){
 S.week++;S.undoUsed=false;S.undo=null;S.hdebt=S.hnext;S.hnext=0;
 if(S.office==='nomination'&&CONT[S.week-1]){runContest(CONT[S.week-1]);return}
 afterWeek()}
function afterWeek(){
 if(RC().primary&&S.week===9&&!S.primDone){S.primDone=true;S.prim=cl(S.m[own()]*.9+8+(Math.random()*8-4)-Math.max(0,dist(S.b,PRESET[S.party])-1.5)*4,10,90);if(RC().fed){const x=cl(S.prim*(RC().statewide?.5:.55)+(S.ends.length*1.5),8,70),ws=S.rivals.map(()=>.35+Math.random()*1.15),t=ws.reduce((a,b)=>a+b,0);S.prim=x;S.pfield=S.rivals.map((k,i)=>({k,v:(100-x)*ws[i]/t}))}else S.pfield=null;S.month.head=headline();S.phase='primary';return}
 if((S.week-1)%4===0){S.month.head=headline();S.mom=share()-50;S.prevPoll=S.lastPoll;S.lastPoll=cl(share()+(Math.random()*4-2),5,95);S.lastPollWk=S.week-1;S.phase='report'}
 else S.phase='plan';
}

function headline(){
 const r=S.month,m=S.m,n=S.name;
 if(r.big==='scandal')return `${n} campaign stumbles after fact-check`;
 if(r.big==='flip'||S.mflips>=2)return `${n} changes positions again`;
 const da=m.app-r.start.app,dr=m.rec-r.start.rec,di=m.integ-r.start.integ;
 if(di<-15)return `Questions swirl around ${n}\u2019s money`;
 if(da>6)return T(`${n} gaining ground in Ward 2`);
 if(dr>10)return `Who is ${n}? More voters are finding out`;
 if(da<-3)return T(`Pruitt pulls ahead as ${n} struggles`);
 return T(`The race in Ward 2 stays tight`);
}

function runNight(){
 const final=share((Math.random()*6)-3),fin={you:final,them:100-final};
 S.result={you:final,win:final>50};save();
 const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let k=0;
 const step=()=>{k++;
  const f=k/12,jit=k<12?(Math.random()*6-3)*(1-f):0;
  const y=cl(fin.you+jit,0,100),t=100-y;
  $('#yb').style.width=y*f+'%';$('#tb').style.width=t*f+'%';
  $('#yp').textContent=Math.round(y)+'%';$('#tp').textContent=Math.round(t)+'%';
  const cells=document.querySelectorAll('#prec i');
  cells[k-1].className=Math.random()<y/100?'y':'t';
  $('#pr').textContent=`${k} of 12 precincts reporting`;
  if(k<12)setTimeout(step,red?0:650);else setTimeout(()=>{S.phase='end';earnBadges();if(S.result.win)S.held=S.office;save();render();if(S.result.win){confetti();snd('win')}else snd('bad');sting(S.result.win)},red?0:1600);
 };
 setTimeout(step,red?0:500);
}

function bindSwipe(){
 const ev=$('#ev');if(!ev)return;
 const c=byId(S.queue[0]),vis=visible(c);if(vis.length!==2)return;
 let x0=null,dx=0;
 ev.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;x0=e.clientX;ev.style.transition='none'});
 ev.addEventListener('pointermove',e=>{if(x0===null)return;dx=e.clientX-x0;ev.style.transform=`translateX(${dx}px) rotate(${dx/20}deg)`});
 const up=()=>{if(x0===null)return;ev.style.transition='';x0=null;
  if(Math.abs(dx)>90){const i=vis[dx<0?0:1][1];dx=0;pick(i)}else{ev.style.transform='';dx=0}};
 ev.addEventListener('pointerup',up);ev.addEventListener('pointercancel',up);
}

let BUSY=0;
document.addEventListener('pointerdown',()=>{if(S&&S.snd){try{AC=AC||new AudioContext();if(AC.state==='suspended')AC.resume()}catch(e){}}},true);
document.addEventListener('click',e=>{
 if(e.target.classList&&e.target.classList.contains('adbw')){S.adb=null;S.rsel=null;render();return}
 if(e.target.closest('.dealo'))return;
 if(S.dos&&e.target.closest('[data-stop]')&&!e.target.closest('[data-go=dosx]'))return;
 if(e.target.closest('[data-go=dosx]')){S.dos=false;render();return}
 if(e.target.closest('[data-go=dos]')){S.dos=true;render();return}
 if(e.target.closest('[data-go=popok]')){e.target.closest('.pop').remove();return}
 if(e.target.closest('.pop'))return;
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.set){S[b.dataset.set]=b.dataset.v;const n=$('#cname');if(n)S.name=n.value;render();return}
 if(b.dataset.act){const A=ACT.find(x=>x.id===b.dataset.act);if(b.dataset.act==='ads')S.adb={med:'mail',msg:'pos',tgt:'swing'};else if(A&&A.reg)S.rsel=A.id;else S.picks.push(b.dataset.act);save();render();return}
 if(b.dataset.reg){S.picks.push(S.rsel+':'+b.dataset.reg);S.rsel=null;save();render();return}
 if(b.dataset.plat){S.plat=S.plat||{};if(b.dataset.v)S.plat[b.dataset.plat]=b.dataset.v;else delete S.plat[b.dataset.plat];render();return}
 if(b.dataset.adb){S.adb[b.dataset.adb]=b.dataset.v;render();return}
 if(b.dataset.va){const k=b.dataset.va,d=+b.dataset.d;if(d<0&&S.va[k]>0)S.va[k]--;if(d>0&&vaTot()<Math.floor(S.m.vol))S.va[k]++;save();render();return}
 if(b.dataset.rm){S.picks.splice(+b.dataset.rm,1);save();render();return}
 if(b.dataset.pick){if(BUSY)return;const ev=$('#ev'),i=+b.dataset.pick;if(ev&&!matchMedia('(prefers-reduced-motion:reduce)').matches){BUSY=1;ev.classList.add('out');setTimeout(()=>{BUSY=0;pick(i)},200)}else pick(i);return}
 if(b.dataset.st){const k=b.dataset.st,d=+b.dataset.d,tot=STATS.reduce((a,[x])=>a+S.cst[x],0);if(d<0&&S.cst[k]>0)S.cst[k]--;if(d>0&&tot<10&&S.cst[k]<4)S.cst[k]++;render();return}
 if(b.dataset.tone){if(S.deb&&!S.deb.last)debAnswer(b.dataset.tone);return}
 if(b.dataset.race){S.next=b.dataset.race;render();return}
 if(b.dataset.mgr){S.pmgr=b.dataset.mgr;render();return}
 const g=b.dataset.go;
 if(g==='beliefs'){S.name=($('#cname').value.trim()||'Pat Morales').slice(0,28);if(!S.b||S.bp!==S.party){S.b={...PRESET[S.party]};S.bp=S.party}S.step=2;save();render();window.scrollTo(0,0)}
 if(g==='back1'){S.step=1;render();window.scrollTo(0,0)}
 if(g==='edit'){S.edit=true;S.nb={...S.b};render();window.scrollTo(0,0)}
 if(g==='cancel'){S.edit=false;S.nb=null;render();window.scrollTo(0,0)}
 if(g==='commit'){const c=flipCost(S.nb),o=partyFx(S.b),n=partyFx(S.nb);
  if(c.moved.length){apply({app:-c.app,integ:-c.integ,cred:-c.moved.length});addB(diffB(n,o));
   c.moved.forEach(k=>S.bt[k]=S.week);S.flips+=c.moved.length;S.mflips+=c.moved.length+(c.integ?1:0);
   S.flash=`Positions updated. ${costText().replace(/^.*?Cost: /,'Cost: ')}`}
  S.b=S.nb;S.nb=null;S.edit=false;save();render();window.scrollTo(0,0)}
 if(g==='start'){S.preStart=JSON.stringify({...S,preStart:null});
  const bg=BG.find(x=>x.id===S.bg);apply(bg.fx);apply({rec:sk('grass')*2,press:sk('spk')*2-4,cred:S.bg==='custom'?sk('spk')*2+sk('mgmt')-6:0});
  addB(S.party==='I'?{I:6,D:-2,R:-2}:{[own()]:8,[rivals()[0]]:-6});addB(partyFx(S.b));S.pool=POOL.council;
  S.phase='intro';save();render();window.scrollTo(0,0)}
 if(g==='unstart'&&S.preStart){S=JSON.parse(S.preStart);S.phase='setup';S.step=2;save();render();window.scrollTo(0,0)}
 if(g==='play'){S.phase='setup';render();window.scrollTo(0,0)}
 if(g==='cont'){const d=saved();if(d){S=migrate({...fresh(),...d});LM=null;render();window.scrollTo(0,0)}}
 if(g==='go'){S.preStart=null;S.phase='plan';save();render();window.scrollTo(0,0)}
 if(g==='cards'){const go=()=>{document.querySelector('.dealo')?.remove();if(S.phase!=='recap')return;S.phase='card';save();render();window.scrollTo(0,0)};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return go();
  const n=S.queue.length,step=260;
  document.body.insertAdjacentHTML('beforeend',`<div class="dealo" data-go="dealskip"><div><div class="deck"><div class="cb s2"></div><div class="cb s1"></div>${Array.from({length:n},(_,i)=>`<div class="cb fly" style="--x:${(i-(n-1)/2)*70}px;--y:240px;--r:${(i-(n-1)/2)*9}deg;animation-delay:${i*step}ms"></div>`).join('')}<div class="cb"></div></div><b>Week ${S.week}: ${n} card${n>1?'s':''}</b></div></div>`);
  for(let i=0;i<n;i++)setTimeout(()=>snd('stamp'),i*step);
  setTimeout(go,n*step+650)}
 if(g==='addad'){const a=S.adb;S.picks.push(`ads:${a.med}:${a.msg}:${a.tgt}`);S.adb=null;save();render()}
 if(g==='cancelad'){S.adb=null;render()}
 if(g==='autova'){const t=Math.floor(S.m.vol);JOBS.forEach((j,i)=>S.va[j.k]=Math.floor(t/5)+(i<t%5?1:0));save();render()}
 if(g==='mus'){const on=!musOn();try{localStorage.setItem('wtwh-mus',on?'1':'0')}catch(e){}if(on){mctx();MX&&MX.resume();MCUR=null;music(musFor())}else mstop(.4);render();return}
 if(g==='snd'){S.snd=!S.snd;try{localStorage.setItem('wtwh-snd',S.snd?'1':'')}catch(e){}render();snd('good')}
 if(g==='undo'&&S.undo&&!S.undoUsed){const d=JSON.parse(S.undo);S=migrate({...fresh(),...d});S.undoUsed=true;S.undo=null;S.lastPick=false;LM=null;S.flash='Undone. You can only undo once a week.';save();render();window.scrollTo(0,0);return}
 if(g==='clearplan'){S.picks=[];S.adb=null;save();render();return}
 if(g==='week')runWeek();
 if(g==='dnext'){const d=S.deb;d.last=null;d.i++;if(d.i>=d.qs.length)S.phase='debres';save();render();window.scrollTo(0,0)}
 if(g==='debdone'){const d=S.deb,w=b.dataset.win==='1';apply(d.tot);apply({opp:w?-3:3,en:-6});S.prep=false;S.pop=w?`${S.name} wins the debate, instant poll says`:`${RC().os} gets the better of ${S.name} on debate night`;S.popk='debate';
  if(Math.random()<.5)S.echo.push({w:S.week+1+(Math.random()*2|0),k:w?'debate:win':'debate:lose',n:0});S.deb=null;
  if(S.queue.length)S.phase='card';else endWeek();save();render();window.scrollTo(0,0)}
 if(g==='climb'){S.phase='climb';S.next=null;save();render();window.scrollTo(0,0)}
 if(g==='tomgr'){S.phase='mgr';S.pmgr=null;render();window.scrollTo(0,0)}
 if(g==='race2'){startRace2();save();render();window.scrollTo(0,0)}
 if(g==='platform'){S.phase='platform';S.plat={};save();render();window.scrollTo(0,0)}
 if(g==='term'&&['governor','senate'].includes(S.office)&&!S.vpd){vpCall();return}
 if(g==='term'){runTerm();save();render();window.scrollTo(0,0)}
 if(g==='tocongress'){S.next='congress';S.phase='mgr';S.pmgr=S.mgr||S.pmgr;save();render();window.scrollTo(0,0)}
 if(g==='cancelreg'){S.rsel=null;render();return}
 if(g==='postprim'){if(S.pfield){S.pend=[];for(const r of S.pfield){const e=.3+(S.m.integ-50)/200+(S.prim-r.v)/100,a=.25;const x=Math.random();S.rv[r.k]={st:x<e?'endorse':x<e+a?'attack':'sulk'};S.pend.push('rival:'+r.k)}}S.phase='report';save();render()}
 if(g==='primlose'){S.result={you:S.prim,win:false,prim:true,pf:!!S.pfield};S.phase='end';save();render();sting(false)}
 if(g==='next'){S.mflips=0;S.ffHit=false;S.phase=S.week>WEEKS?(isNat()?'pnight':'night'):'plan';if(S.phase==='pnight')presResult();save();render()}
 if(g==='again'){S={...fresh(),phase:'setup',name:S.name,gen:S.gen,snd:S.snd,party:S.party,bg:S.bg,tips:S.tips,b:{...PRESET[S.party]},bp:S.party};save();render()}
});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='cname')S.name=t.value;
 if(t.dataset.b){const o=S.edit?S.nb:S.b,k=t.dataset.b;o[k]=+t.value;$('#o-'+k).textContent=t.value;
  if(S.edit){$('#r-'+k).classList.toggle('moved',S.nb[k]!==S.b[k]);$('#fc').textContent=costText()}}});

function save(){try{localStorage.setItem('wtwh-save',JSON.stringify(S))}catch(e){}}
function saved(){try{const d=JSON.parse(localStorage.getItem('wtwh-save')||'null');return d&&d.m&&!['splash','setup'].includes(d.phase)?d:null}catch(e){return null}}
function migrate(x){const m=x.m;if(m&&m.D==null){const a=m.app??45;Object.assign(m,{D:a,R:a,I:a,en:100,press:50})}if(!x.lastTerm&&x.record)x.lastTerm=x.record;return x}
const start=d=>{S=d&&d.phase&&d.phase!=='splash'?migrate({...fresh(),...d}):fresh();try{if(S.snd===false&&localStorage.getItem('wtwh-snd'))S.snd=true}catch(e){}if(S.phase==='night')S.phase='report';render()};
window.claude?.hot?.snapshot(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
