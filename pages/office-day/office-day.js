(function(){
'use strict';

/* ---------- Content. Every rule and figure comes from the fines study guide (3,461 fines, GDPR Enforcement Tracker list of 3 December 2026),
   Practical Privacy, Practical AI Act Advice or, where a card's src says so, one of the three digests.
   The Cyber bureau adds the GDPR and the NIS2 Directive as read on EUR-Lex on 16 December 2026, and each of its cards names the real
   case its scene was built from (real): only what the official source says, as recorded in the source register of that day.
   Inka's quips are jokes, not rules; her hints only ask questions; her facts (fact) repeat a rule or a figure of the same card and add nothing to it. Each desk object (slot) holds several situations; a day draws one per slot. ---------- */
var NPCS={
  expert:{name:"Privacy expert",hello:"Easy. I have had worse days than being three centimetres tall. Show me what you have got.",none:"Nothing open. Good. Let the coffee go cold in peace."},
  manager:{name:"Manager",hello:"I have a board call at two and I am three centimetres tall. What do you need?",none:"Nothing for me? Good. Go and have a coffee."}
};
var LEVELS={
privacy:{
  name:"Privacy desk",about:"GDPR situations from the fines study guide and Practical Privacy",
  intro:"Six things on the desk need you today. They all wait, so take them in any order and play around on the way.",
  link:["Read Practical Privacy","https://simeonatanasov.com/practical-privacy.html"],
  notes:["1 MONTH","72 H"],desk:"#d9a066",here:"On the desk",
  slots:[
  {id:"request",prop:"intercom",at:[5,3],who:"The desk phone",vars:[
    {key:"walkin",short:"Request",dshort:"Clock: 1 month",pattern:"Rights requests",median:5000,title:"A walk-in request",
     call:"The desk phone is flashing. That is the front desk. Go!",
     text:"The desk phone lights up. It is the front desk: a former customer is downstairs and wants a copy of everything you hold about her, including the recordings of her calls. Reception is about to send her home: \"Use the web form and upload a copy of your ID, or it does not count.\"",
     data:"1 request received. Channel: in person. Owner: nobody yet. Clock: one month from today.",
     options:[
      {grade:"good",label:"Take the request now. Log it with today's date, tell her she will have an answer within one month, and check who she is with what you already know about her.",
       out:"The request is in the register with an owner and a deadline. She leaves knowing when to expect her copy, recordings included.",fx:{trust:8,risk:-6}},
      {grade:"bad",label:"Back reception up: web form and ID copy first.",
       out:"She leaves angry and writes to the authority the same afternoon. A request counts through any reasonable channel, and a routine ID copy is more data than you need.",fx:{trust:-10,att:10,risk:4},flag:true},
      {grade:"bad",label:"Promise to look into it and get back to her. No need to write it down.",
       out:"Nobody owns the request and no deadline is in anyone's diary. This is how a month passes in silence.",fx:{trust:-6,risk:10},flag:true}],
     quip:{good:"Logged, dated, owned. I do love a date.",bad:"A request walked in. Nothing useful happened to it. A classic."},
     rule:"Accept a request through any reasonable channel, give it one owner and a deadline, and answer within one month. Ask only for what you need to be sure who the person is.",
     stat:"261 fines on the list have a mishandled rights request as the main failure, and 297 more as a secondary one. Median fine EUR 5,000.",
     src:"Fines study guide, pattern 4.13",complaint:"an access request that got no proper answer",
     fact:"A rights request needs no form: it counts through any reasonable channel, and the answer is due within one month.",
     hint:"Two questions. Does a request have to arrive on a form to count? And how much proof do you really need of who she is? Then ask who owns the deadline.",
     expert:"A request counts through any reasonable channel: at the desk, by phone, in a letter. Log it today, because the month starts now. Ask only for what you need to be sure who she is, and not for an ID copy as a matter of routine.",
     manager:"Do not send a customer away angry. A copy of her data costs me an afternoon. A complaint costs me a great deal more."},
    {key:"latecopy",short:"Late reply",dshort:"Received: 7 weeks ago",pattern:"Rights requests",median:5000,title:"Seven weeks and one contract",
     call:"The desk phone again. Customer service has an old request and a short answer.",
     text:"Customer service is on the desk phone. A customer asked seven weeks ago for a copy of all the data you hold on him. Nobody told him about any delay. The agent wants to email him his contract today and close the ticket.",
     data:"Request received: 7 weeks ago. Extension notified in the first month: no. Systems searched so far: 1 of 5.",
     options:[
      {grade:"good",label:"Send a complete copy now: search every system, including emails, call recordings and customer notes, apologise for the delay, and put requests on a register with one owner.",
       out:"He gets everything, late but complete, with an apology. The next request has an owner and a date before anyone has to remember it.",fx:{trust:6,risk:-6}},
      {grade:"part",label:"Send the contract today and the rest when someone has time.",
       out:"The answer is still late and still incomplete, and now he has it in writing. He forwards your email to the authority.",fx:{trust:-5,risk:6,att:8},flag:true},
      {grade:"bad",label:"Close the ticket. After seven weeks he has probably lost interest.",
       out:"He had not lost interest. He complains, and the authority's first question is why nobody answered at all.",fx:{trust:-10,risk:8,att:12},flag:true}],
     quip:{good:"Late, complete and honest. Two out of three would not have done it.",part:"Half an answer is a whole complaint.",bad:"He lost interest. He found a regulator."},
     rule:"Answer within one month, or tell the person within that month why you need up to two more. Give a complete copy, including recordings and footage, with other people in them protected where needed, from every system you can reach.",
     stat:"261 fines on the list have a mishandled rights request as the main failure, with a median fine of EUR 5,000. 173 of the 261 concern access.",
     src:"Fines study guide, pattern 4.13",complaint:"an access request answered late and incomplete",
     fact:"One month to answer a rights request. Up to two more are possible, but only if the person is told why inside that month.",
     hint:"How many weeks has it been? And how many systems did the agent actually search?",
     expert:"The month is long gone and nobody told him inside it that more time was needed. All that is left is to answer in full, now: every system, recordings included, not just the contract.",
     manager:"I do not want tickets closed to make a dashboard green. I want this customer to stop having a reason to complain."},
    {key:"impostor",short:"Caller",dshort:"Verified: no",pattern:"Identity checks",median:70000,title:"Change my bank details",
     call:"The desk phone is flashing. Somebody is in a hurry.",
     text:"Customer service is on the desk phone with a caller on hold. He says he is a customer, gives a name and a customer number, and wants the bank account for his refunds changed and a new email address put on the account. He is in a hurry and getting louder.",
     data:"Caller verified: no. He knows: a name and a customer number. Changes requested: bank account and email, both at once.",
     options:[
      {grade:"good",label:"Treat it as a high-risk change: verify him strongly, send a notice to the contact details already on file, and hold the change for a short delay.",
       out:"The real customer gets the notice, calls back within the hour and says he asked for nothing. The refund stays where it belongs.",fx:{trust:8,risk:-8}},
      {grade:"part",label:"Ask for his date of birth as well, then make the change.",
       out:"He has the date of birth too: it was in the same leaked list as the customer number. The account now belongs to him.",fx:{trust:-8,risk:10,att:6},flag:true},
      {grade:"bad",label:"Make the change. He knew the customer number.",
       out:"The refund goes to the new account and the password reset to the new email. The real customer finds out when his money is gone.",fx:{trust:-12,risk:12,att:8},flag:true}],
     quip:{good:"A notice to the old address. Cheap, boring, devastating to fraudsters.",part:"A date of birth. The best kept secret on every leaked list.",bad:"He knew a number. So does the invoice in his recycling bin."},
     rule:"Treat changes of SIM, address, email and bank account as high-risk: strong verification, a notice to the existing contact details and, where possible, a delay. A photocopy or an ID number alone is not proof of identity for a high-risk change.",
     stat:"88 fines on the list are for identity checks that let impostors in. Median fine EUR 70,000, far above most patterns.",
     src:"Fines study guide, pattern 4.6",complaint:"a customer whose account was changed by an impostor",
     fact:"88 fines on the list are for identity checks that let impostors in. Median fine EUR 70,000, far above most patterns.",
     hint:"What does he know that a stranger could not? And who would notice first if this were not him?",
     expert:"Bank account and email together are two high-risk changes at once. Verify strongly, tell the contact details you already hold and, where you can, add a delay. A name and a customer number are things an impostor can look up, so they are no proof of identity for a change like this.",
     manager:"Speed is good. Paying a refund to a fraudster and then paying it again to the customer is not speed."}
  ]},
  {id:"notetaker",prop:"phone",at:[10,3],who:"The phone on the desk",vars:[
    {key:"review",short:"Notetaker",dshort:"Summary to whole invite",pattern:"Meetings and AI notetakers",median:0,title:"An uninvited notetaker",
     call:"A call is starting on the phone. Something uninvited just joined it.",
     text:"On the phone lying on the desk, a video call is starting: a manager and someone on her team, for a performance conversation. An AI notetaker has joined on its own and is transcribing. The employee has not been told, and the summary will go to everyone on the invite.",
     data:"Audio → transcript → summary. Summary goes to: everyone on the invite. People told it is running: 0.",
     options:[
      {grade:"good",label:"Tell the manager to remove the notetaker and take notes by hand. If a meeting like this ever needs a recording, it is signed off first and everyone is told.",
       out:"The conversation stays between the two of them. The manager's own notes go in the HR file, and nothing else exists to leak, share or disclose later.",fx:{trust:8,risk:-5}},
      {grade:"part",label:"Let it run, but have the manager tell the employee it is recording.",
       out:"The employee says it is fine, because saying no to your manager is hard. A full transcript of an HR conversation now exists, and a summary goes to the whole invite list.",fx:{trust:-4,risk:8}},
      {grade:"bad",label:"Leave it. The summary saves everyone time.",
       out:"By lunch the summary, performance rating included, has reached two people who were only optional on the invite. The employee hears about it from a colleague.",fx:{trust:-12,risk:10}}],
     quip:{good:"Pen and paper. Never once emailed itself to the whole department.",part:"She said yes. To her manager. In her own review. Hm.",bad:"The bot never forgets. That is exactly the problem."},
     rule:"Before turning on recording, transcription or an AI notetaker, ask if it is needed and who will get the output. HR matters, investigations and legal advice generally should not be recorded, or need sign-off first.",
     stat:"This one is not from the fines list. It is an everyday situation from Practical Privacy: one meeting can leave a recording, a transcript and an AI summary behind, and each of them can hold personal data.",
     src:"Practical Privacy, situation 4",
     fact:"One meeting can leave a recording, a transcript and an AI summary behind, and each of them can hold personal data.",
     hint:"What kind of meeting is this? And who is on that invite list?",
     expert:"A performance review is an HR conversation. Those generally should not be recorded or transcribed at all, unless that was signed off first and everyone knows. Handwritten notes do the job.",
     manager:"I want a clear record of what was agreed in that review. How it gets written down is up to you."},
    {key:"summary",short:"AI summary",dshort:"Reviewed by a person: no",pattern:"Meetings and AI notetakers",median:0,title:"Minutes nobody read",
     call:"The call on the phone just ended. The summary wrote itself.",
     text:"A client call on the phone has just ended and the AI summary is ready. It lists a price decision nobody made, and it mentions a colleague's sick leave from the small talk at the start. The organiser is about to send it to the client as the minutes.",
     data:"Summary reviewed by a person: no. Personal detail in it: a colleague's sick leave. Recipients: the client, 6 people outside the company.",
     options:[
      {grade:"good",label:"Review it first: correct what is wrong, take out the sick leave, and send it as reviewed minutes once sending it outside is approved.",
       out:"The client gets minutes that match the meeting. The sick leave stays where it was said, and nobody has to explain a price that was never agreed.",fx:{trust:7,risk:-5}},
      {grade:"part",label:"Delete the line about the sick leave and send the rest as it is.",
       out:"The personal detail is gone. The invented price decision is not, and the client quotes it back to you a week later as agreed.",fx:{trust:-4,risk:6}},
      {grade:"bad",label:"Send it. The AI was in the meeting, so it knows what was said.",
       out:"Six people outside the company now know about your colleague's sick leave, and the client holds written minutes of a decision nobody made.",fx:{trust:-12,risk:10}}],
     quip:{good:"A human read it. Radical. Effective.",part:"Half reviewed is a polite way of saying not reviewed.",bad:"It was in the meeting. So was the plant."},
     rule:"Always review AI-generated summaries and action items before treating them as accurate, remove unnecessary personal data, and do not share them outside without approval.",
     stat:"This one is not from the fines list. It is an everyday situation from Practical Privacy: treat transcripts and AI outputs as records, not as throwaway notes.",
     src:"Practical Privacy, situation 4",
     fact:"An AI summary is a draft until a person has reviewed it. Transcripts and AI outputs are records, not throwaway notes.",
     hint:"How many different things are wrong with that summary? Does fixing one of them fix the other?",
     expert:"An AI summary is a draft until someone has reviewed it. The organiser checks it against what was said, the sick leave comes out because nobody needs it, and nothing goes outside without approval.",
     manager:"If those minutes say we agreed a price, the client will hold me to it. Read them before they leave the building."}
  ]},
  {id:"email",prop:"laptop",at:[18,4],who:"The laptop",vars:[
    {key:"toline",short:"Send key",dshort:"240 visible to all",pattern:"Misdirected email",median:8200,title:"240 addresses in the To line",
     call:"Someone is about to press Send. Run across the keyboard!",
     text:"A colleague has sat down at the laptop to email 240 customers who are on a payment plan because they fell behind on their bills. All 240 addresses sit in the To line, and he is about to press Send.",
     data:"To: 240 addresses. Each recipient will see all 240. What the list says about every one of them: behind on payments.",
     options:[
      {grade:"good",label:"Stop him. The message goes out through the mailing tool, one recipient each.",
       out:"Each customer gets their own message. Nobody learns who else is behind on their bills.",fx:{trust:6,risk:-8}},
      {grade:"bad",label:"Move the addresses to CC and send. They are only email addresses.",
       out:"CC is as visible as To. 240 people can now see who else is on a payment plan. That is a personal data breach, and the clock has started.",fx:{trust:-15,risk:15},breach:true},
      {grade:"bad",label:"Let it go. He can apologise afterwards if anyone minds.",
       out:"Sent. 240 people can now see who else is on a payment plan, and three reply to all within minutes. That is a personal data breach, and the clock has started.",fx:{trust:-15,risk:15},breach:true}],
     breach:{what:"The email is out and cannot be recalled.",who:"the 240 people",shrug:"They were only email addresses. Tell nobody and record nothing.",
       never:"The list showed who is behind on their bills, so it was never only addresses.",
       out:"The notification goes in on day one with what you know, and the rest follows in phases. You judge the risk high, because the list shows who is behind on payments, so the customers hear it from you first, with practical advice."},
     quip:{good:"One recipient each. Boring. Beautiful.",bad:"And there goes the first reply to all. I can hear it from here."},
     rule:"Use a mailing tool or blind copy for messages to many people, and block or warn on large visible recipient lists. A visible list can itself reveal something sensitive.",
     stat:"162 fines on the list are for misdirected letters, email and parcels. Median fine EUR 8,200. In Italy in 2024, an email to hundreds of users of a diabetes app with every address visible cost EUR 300,000 in all (ETid-2245).",
     src:"Fines study guide, pattern 4.3. Practical Privacy, situations 16 and 17",
     fact:"To and CC show every address to every recipient, and a visible list can itself reveal something sensitive.",
     hint:"Who can see what once it is sent? And what changes if the addresses move to CC?",
     expert:"To and CC show every address to every recipient, and this list says who is behind on their bills. Messages to many people go through the mailing tool or blind copy.",
     manager:"Those customers need that notice today. I do not mind which tool sends it, as long as it goes out today."},
    {key:"attachment",short:"Attachment",dshort:"Attached: customer export",pattern:"Misdirected email",median:8200,title:"The wrong attachment",
     call:"There is an email on the laptop with something heavy attached.",
     text:"A colleague is about to email the new price list to 180 customers. The file he attached is not the price list. Autocomplete picked the full customer export: 2,300 customers with names, addresses and contract values.",
     data:"Attachment: customers_export.xlsx, 2,300 rows. Meant to attach: pricelist.pdf. Recipients: 180. Second check before sending: none.",
     options:[
      {grade:"good",label:"Stop him and check the attachment. The price list goes out, the export stays in, and mailings to many people get a second pair of eyes from now on.",
       out:"180 customers get a price list and nothing else. The export goes back behind its login, and the next mass mailing gets checked before it leaves.",fx:{trust:6,risk:-8}},
      {grade:"bad",label:"Send it, and recall the message if it turns out to be wrong.",
       out:"The recall goes out twenty minutes later. By then nine customers have opened the file. 180 customers hold the data of 2,300. That is a personal data breach, and the clock has started.",fx:{trust:-15,risk:15},breach:true},
      {grade:"bad",label:"Let it go. Nobody opens attachments anyway.",
       out:"Eleven of them open it before lunch. 180 customers hold the data of 2,300. That is a personal data breach, and the clock has started.",fx:{trust:-15,risk:15},breach:true}],
     breach:{what:"The email with the customer export is out and cannot be recalled.",who:"the 2,300 customers in the file",shrug:"It went to our own customers, not to strangers. Tell nobody and record nothing.",
       never:"Your own customers are still 180 people who had no business seeing 2,300 names, addresses and contract values.",
       out:"The notification goes in on day one with what you know, and the rest follows in phases. You ask the 180 recipients to delete the file, record who confirmed, and decide from the risk who among the 2,300 must be told directly."},
     quip:{good:"A second pair of eyes. The oldest security tool there is.",bad:"Sent. That export is now very well travelled."},
     rule:"Add a second-person check or a tool check before sensitive data leaves the organisation, and do not let a single click decide where it goes. Treat a misdirected message as a breach: assess it and record it.",
     stat:"162 fines on the list are for misdirected letters, email and parcels. In Austria in 2021 a spreadsheet with data on 5,971 customers was attached by mistake to an email to 234 customers: fined EUR 4m, cut by a court to EUR 50,000 in 2024 (ETid-872).",
     src:"Fines study guide, pattern 4.3. Practical Privacy, situation 17",
     fact:"A misdirected message is treated as a breach: assess it and record it. 162 fines on the list are for misdirected letters, email and parcels.",
     hint:"Never mind the message. What is the name of the file under it?",
     expert:"One click attached the wrong file, and nothing stands between that click and 180 inboxes. Check the attachment, and give mass mailings a second check as a rule.",
     manager:"The price list has to go out today. It can wait the two minutes it takes someone to open the attachment first."},
    {key:"banner",short:"Go-live",dshort:"Tags before consent: 7",pattern:"Cookies and tracking",median:50000,title:"The new website goes live",
     call:"The new website is on the laptop. It goes live at noon, and it is very friendly to trackers.",
     text:"The new website is open on the laptop and goes live at noon. Analytics and advertising tags load on the first page view, before anyone has chosen anything. The banner offers \"Accept\" and \"Settings\", and nothing else.",
     data:"Tags firing before consent: 7. Buttons on the first layer: Accept, Settings. Refuse on the first layer: missing.",
     options:[
      {grade:"good",label:"Hold the go-live until every non-essential tag is blocked before consent and \"Refuse all\" sits next to \"Accept all\". Then test that refusing really blocks them.",
       out:"The site goes live a day later. A visitor who refuses gets no trackers, and the test proves it.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Add a Refuse button, but leave the tags loading. The agency says they are needed for statistics.",
       out:"The banner looks right and does nothing: the tags have already fired before anyone clicks. A scan of the page shows it in seconds.",fx:{trust:-4,risk:6,att:8},flag:true},
      {grade:"bad",label:"Go live. Everybody's banner looks like that.",
       out:"A visitor who works in privacy opens the developer tools on day one, counts seven tags before consent and sends the screenshot to the authority.",fx:{trust:-8,risk:8,att:12},flag:true}],
     quip:{good:"Refuse all, and it actually refuses. I may cry.",part:"A Refuse button wired to nothing. Modern art.",bad:"Everybody's banner looks like that. Everybody's screenshot does too."},
     rule:"Block every non-essential cookie and tag until the visitor consents, and make refusing as easy as accepting, on the first layer. Retest the banner after every release and tag change.",
     stat:"Only 29 fines on the list are mainly for cookies and tracking without consent, but the sums are large: the nine of EUR 1m or more on the list were all imposed in France. The same consent rule bites elsewhere too: in November 2026 Italy fined an app operator EUR 805m for reading photo galleries without consent. Median fine on the list EUR 50,000.",
     src:"Fines study guide, pattern 4.8. Practical Privacy, situation 15. Cookie Digest (the Italian decision of 13 November 2026)",complaint:"tracking tags set on your website before consent",
     fact:"Nothing non-essential may load before consent, and refusing has to be as easy as accepting, on the first layer.",
     hint:"What loads before anyone clicks? And what does the banner let people click?",
     expert:"Nothing non-essential may load before consent, and refusing has to be as easy as accepting, on the first layer. Then test it: refuse, reload, and look at what still fires.",
     manager:"I want the site live and I want the numbers. I do not want to be the case study in next year's cookie report."}
  ]},
  {id:"snoop",prop:"tablet",at:[6,11],who:"The tablet",vars:[
    {key:"neighbour",short:"Record",dshort:"Work reason: none",pattern:"Insiders browsing records",median:6700,title:"Just curious",
     call:"Somebody is reading a record on the tablet. Slowly. With interest.",
     text:"On the tablet, a colleague has a customer record open under the magnifier and is reading through it. It is his neighbour. \"Just curious,\" he says. \"I am not going to tell anyone.\"",
     data:"Look-up by a customer service account. Work reason on file: none. The system logged it, whether anyone reads the log or not.",
     options:[
      {grade:"good",label:"Stop it now, tell him that looking without a work reason is misconduct, and report it so the access log gets checked.",
       out:"The log shows this was the first time. It is recorded and handled as a disciplinary matter, and if the neighbour ever asks who viewed her record, you have the answer.",fx:{trust:6,risk:-6}},
      {grade:"part",label:"Tell him to close it and leave it there. No harm done.",
       out:"He closes it. Nothing is recorded, so when the neighbour later says someone at your company knew about her account, nobody can tell her what happened.",fx:{trust:-5,risk:8},flag:true},
      {grade:"bad",label:"Not your business. He has access to the system, so he is allowed to look.",
       out:"Access to a system is not a reason to open a record. He mentions what he saw at home, and the neighbour hears it at the school gate.",fx:{trust:-12,risk:12,att:6},flag:true}],
     quip:{good:"Curiosity, logged. The log never blinks.",part:"Closed is good. Recorded would have been better.",bad:"He had access. He also had a neighbour."},
     rule:"Access is for a work reason, by role. Log look-ups in systems that hold sensitive data, review the logs, and check the log when someone complains that their record was viewed.",
     stat:"121 fines on the list are for insiders browsing records, and 56 of them went to the employee personally. Median fine EUR 6,700.",
     src:"Fines study guide, pattern 4.5. Practical Privacy, situation 17",complaint:"a customer who says a member of staff read her record without a reason",
     fact:"Access to a system is not a reason to open a record. 56 of the 121 fines for insiders browsing records went to the employee personally.",
     hint:"He has access. Does he have a reason? And if she asks later who looked, what will you be able to tell her?",
     expert:"Access to the system is not a reason to open a record. Stop it, get the access log checked and put it on file, so there is an answer if she ever asks who looked.",
     manager:"He is one of my best agents. Handle it properly, but I want to hear about it from you before I hear it from a customer."},
    {key:"shared",short:"Login",dshort:"Users on one account: 14",pattern:"Insiders browsing records",median:6700,title:"One login for everyone",
     call:"The tablet is logged in. As whom is an excellent question.",
     text:"The customer system is open on the tablet under \"service1\", the account the whole team shares. The password is on a sticky note on the back. \"It saves time when someone is off sick,\" a colleague says.",
     data:"Account: service1. People using it: 14. Look-ups this month: 3,912. Look-ups that can be traced to one person: 0.",
     options:[
      {grade:"good",label:"Give everyone their own account, with access by role, switch the shared one off, and start reviewing the access log.",
       out:"Every look-up now has a name on it. The first log review finds nothing worrying, and for once that means something.",fx:{trust:6,risk:-7}},
      {grade:"part",label:"Change the shared password and take the sticky note down.",
       out:"The note is gone. Fourteen people still share one name in the log, so when a customer asks who opened her record, the honest answer is still \"one of us\".",fx:{trust:-3,risk:7},flag:true},
      {grade:"bad",label:"Leave it. It works, and it saves time.",
       out:"A customer complains that someone looked her up. The log says service1 did it, at 14:02. That narrows it down to the whole department.",fx:{trust:-9,risk:11,att:6},flag:true}],
     quip:{good:"One person, one name. The log can finally tell a story.",part:"New password, same fourteen authors.",bad:"The culprit is service1. Arrest the sticky note."},
     rule:"Do not give generic or shared accounts to staff. Grant access by role and need, review it at least yearly, and log every look-up in systems holding sensitive data.",
     stat:"121 fines on the list are for insiders browsing records. Organisations are fined when access was open to everyone and nobody reviewed the logs. Median fine EUR 6,700.",
     src:"Fines study guide, pattern 4.5",complaint:"records opened through a shared account that nobody can trace",
     fact:"On a shared account no log entry can be traced to a person. Access goes by role and need, and is reviewed at least yearly.",
     hint:"Imagine a customer asks who opened her record last Tuesday. What does this system let you answer?",
     expert:"A shared account means no log entry can be traced to a person. Personal accounts, access by role, and someone who actually reads the log.",
     manager:"I need cover when people are off sick. I do not need fourteen people who can each say it was not them."},
    {key:"cvs",short:"CV folder",dshort:"Oldest CV: 2012",pattern:"Article 5 principles",median:30000,title:"Every CV since 2012",
     call:"The tablet shows a folder that has never, ever been tidied.",
     text:"The recruitment folder is open on the tablet. It holds every CV the company has received since 2012: 4,800 of them, with home addresses, photos and salary expectations. \"In case a suitable job comes up,\" says the recruiter.",
     data:"CVs on file: 4,800. Oldest: 2012. Retention period set: none. Candidates told how long you keep them: no.",
     options:[
      {grade:"good",label:"Set a retention period for applicants, tell candidates what it is, delete what is older, and ask for consent to keep a CV for future openings.",
       out:"4,300 old CVs are deleted. The 500 recent ones have an end date, and the candidates who want to stay on file have said so.",fx:{trust:6,risk:-7}},
      {grade:"part",label:"Move everything older than two years into an archive folder.",
       out:"The CVs have changed folder, not status. Nothing was deleted, and an archive nobody looks at is still a file about 4,800 people.",fx:{trust:-3,risk:6},flag:true},
      {grade:"bad",label:"Keep them. Storage is cheap, and you never know.",
       out:"A candidate rejected in 2015 asks what you hold on her. The honest answer is her address, her photo and her old salary, eleven years on.",fx:{trust:-8,risk:9,att:6},flag:true}],
     quip:{good:"4,300 fewer things that can leak. I call that a good morning.",part:"An archive. Where data goes to be kept too long in peace.",bad:"\"You never know.\" The motto of every data hoard."},
     rule:"Set retention periods per purpose and delete on schedule, in old systems too. For applicants that commonly means months, not years, told to the candidates, with consent to keep a CV for future openings.",
     stat:"181 fines on the list are for the Article 5 principles: too much data, kept too long, wrong or reused, and 199 more include them. Median fine EUR 30,000.",
     src:"Fines study guide, pattern 4.15 and Part 8, scenario 20",complaint:"a rejected applicant whose CV you still hold many years later",
     fact:"A CV on file needs an end date. For applicants that commonly means months, not years, and they need to be told.",
     hint:"\"In case\" is a reason to keep everything forever. What would a reason with an end date look like?",
     expert:"A CV on file needs an end date. For applicants that is commonly months, not years: they need to be told, and anything kept longer for future jobs needs their consent.",
     manager:"I like a talent pool. I like it better when the people in it know they are in it."}
  ]},
  {id:"marketing",prop:"planes",at:[19,11],who:"The launch ramp",vars:[
    {key:"newsletter",short:"Newsletter",dshort:"Consent: not checked",pattern:"Marketing without consent",median:10000,title:"Launch in ten minutes",
     call:"Paper planes on the ramp. That is a newsletter about to fly.",
     text:"Marketing's newsletter is folded and waiting on the launch ramp: it goes in ten minutes. The list is last year's customer export merged with 3,000 contacts from a partner. Nobody has checked it against the unsubscribe list, and nobody has seen the partner's consents.",
     data:"Checked against the unsubscribe list: no. Contacts from the partner: 3,000. Proof of their consent: none seen.",
     options:[
      {grade:"good",label:"Hold the launch. Run the list against the one suppression list and drop the partner contacts until there is proof of consent for your brand.",
       out:"The send goes out an hour late to a smaller list. Nobody who said stop hears from you.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Remove the unsubscribers, keep the partner contacts. The partner said they are fine.",
       out:"Unsubscribers are spared. Some of the partner's contacts never agreed to hear from you, and it takes only one of them to complain. The brand pays for its list providers.",fx:{trust:-3,risk:6,att:6},flag:true},
      {grade:"bad",label:"Send to everyone. There is an unsubscribe link at the bottom.",
       out:"People who unsubscribed months ago get the newsletter. One of them writes to the authority before the day is over.",fx:{trust:-10,risk:6,att:12},flag:true,planes:true}],
     quip:{good:"An hour late and nobody angry. I would frame that.",part:"\"The partner said they are fine.\" Ah. The partner said.",bad:"An unsubscribe link is not a time machine."},
     rule:"Keep one suppression list that every channel and partner checks before each campaign, and act on an objection at once. Do not use a bought or borrowed list without proof of consent for your brand and channel.",
     stat:"264 fines on the list are for marketing without consent or after an objection. Median fine EUR 10,000. One complaint from one annoyed person is often enough.",
     src:"Fines study guide, pattern 4.7. Practical Privacy, situation 18",complaint:"marketing sent to people who had unsubscribed or never agreed",
     fact:"264 fines on the list are for marketing without consent or after an objection. One complaint from one annoyed person is often enough.",
     hint:"Who on that list said stop? And who on it was never asked?",
     expert:"Check the list against the one suppression list before anything goes out. And a partner saying so is not proof of consent: no proof, no send.",
     manager:"This campaign matters for the quarter. An hour of delay I can live with. A letter from the regulator I cannot."},
    {key:"calls",short:"Call list",dshort:"Opt-out register: not checked",pattern:"Marketing without consent",median:10000,title:"Two thousand calls tomorrow",
     call:"The ramp is loaded with a call list. Somebody bought it. Nobody checked it.",
     text:"A sales partner will start calling 2,000 numbers tomorrow in your company's name. It bought the list from a broker. Nobody has screened it against the national opt-out register, and the contract with the partner says nothing about where its lists come from.",
     data:"Numbers on the list: 2,000. Screened against the opt-out register: no. Proof of consent for your brand: none. Who the callers say they are: you.",
     options:[
      {grade:"good",label:"Stop the calls until the list is screened against the opt-out register and the partner shows consent for your brand. Put both duties in the contract, with the right to audit.",
       out:"The campaign starts three days later on a list one third smaller. The contract now says who checks what, and you can ask for samples.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Let them call, but only the numbers the broker marked as recent.",
       out:"Recent is not the same as agreed. Forty of the people called had registered with the opt-out register, and every one of them heard your company's name.",fx:{trust:-5,risk:6,att:8},flag:true},
      {grade:"bad",label:"It is the partner's list, so it is the partner's problem.",
       out:"The calls are made in your name, so the complaints name you. Authorities usually fine the brand in whose name the calls were made, and the partner may be fined too.",fx:{trust:-10,risk:8,att:12},flag:true}],
     quip:{good:"A contract that says who checks the list. Poetry.",part:"\"Marked as recent.\" By the people selling it.",bad:"Their list. Your name. Your letter from the regulator."},
     rule:"Screen call lists against the national opt-out register where one exists, and do not buy or rent lists without proof of consent for your brand and channel. Put partners and lead sellers under contract with audit rights.",
     stat:"264 fines on the list are for marketing without consent or after an objection. A vendor or partner is a root cause in 46 of them: the brand pays for its call centres and list providers.",
     src:"Fines study guide, pattern 4.7 and Part 8, scenario 2",complaint:"sales calls made in your name to people on the opt-out register",
     fact:"Calls in your name are your campaign, whoever dials. A vendor or partner is a root cause in 46 of the 264 marketing fines on the list.",
     hint:"Whose name will the caller say when someone picks up?",
     expert:"Calls in your name are your campaign, whoever dials. Screen against the opt-out register, ask the partner for proof of consent for your brand, and write both into the contract.",
     manager:"I pay that partner to bring me customers, not complaints. If the list is dirty, I want to know before the first call."},
    {key:"sms",short:"SMS offer",dshort:"SMS tool reads unsubscribe list: no",pattern:"Marketing without consent",median:10000,title:"She only unsubscribed from email",
     call:"An SMS campaign is sitting on the ramp. It has not read the unsubscribe list.",
     text:"An SMS offer is queued on the ramp for 6,000 customers. The SMS tool keeps its own list and has never read the email unsubscribe list. 410 of the 6,000 have unsubscribed from your newsletter in the last year.",
     data:"Recipients: 6,000. Unsubscribed from email: 410 of them. Suppression lists in the company: 2, and they do not talk to each other.",
     options:[
      {grade:"good",label:"Hold the SMS until every channel reads the same suppression list. An objection counts in all of them.",
       out:"The SMS goes to 5,590 people who have not said stop. From now on, one list tells every channel who that is.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Send it, and take anyone who complains off both lists.",
       out:"Most of the 410 delete the SMS and sigh. One does not. Acting on an objection after the next message is not acting on it at once.",fx:{trust:-5,risk:6,att:8},flag:true},
      {grade:"bad",label:"Send it. They unsubscribed from email, not from SMS.",
       out:"They said stop to your marketing, and your marketing found another way in. A customer forwards the SMS and her old unsubscribe confirmation to the authority.",fx:{trust:-10,risk:6,att:12},flag:true,planes:true}],
     quip:{good:"One list. Everyone reads it. Was that so hard? Apparently.",part:"Removing them after they complain is called an apology, not a process.",bad:"They left by the door. You came back through the window."},
     rule:"Keep one suppression list that every marketing channel and every partner reads. An objection to direct marketing must be honoured at once and in every channel (Article 21(3)).",
     stat:"264 fines on the list are for marketing without consent or after an objection, and in 79 of them the authority cited Article 21, the right to object. Median fine EUR 10,000.",
     src:"Fines study guide, pattern 4.7",complaint:"an SMS offer sent to someone who had unsubscribed",
     fact:"An objection to direct marketing must be honoured at once and in every channel (Article 21(3)).",
     hint:"What exactly did those 410 people say no to: a channel, or you?",
     expert:"An objection to direct marketing covers the marketing, not one tool. Until the SMS system reads the same suppression list, it should not send.",
     manager:"I did not know we had two lists. I would like to stop having two lists."}
  ]},
  {id:"camera",prop:"camera",at:[21,2],who:"The camera",vars:[
    {key:"scope",short:"Camera",dshort:"In frame: the street",pattern:"Video surveillance",median:1250,title:"A new camera at the door",
     call:"New camera. It is looking at rather a lot.",
     text:"After two bike thefts, the office manager has put up a new camera at the entrance. Its twin sits here on the desk, showing the same feed: the bike rack, the pavement, the street and the corner where staff take their breaks. There is no sign, and footage is kept for six months \"just in case\".",
     data:"In frame: bike rack, pavement, street, staff break corner. Sign at the entrance: none. Footage kept: 6 months.",
     options:[
      {grade:"good",label:"Keep the camera and fix the rest: film only your own entrance and bike rack, mask the street and the break corner, put up a sign saying who films and how to reach them, and keep footage for days.",
       out:"The bikes are still covered. Passers-by and colleagues on their break are not, and anyone filmed can see who to ask.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Add a sign and leave everything else.",
       out:"People now know they are filmed, on the public pavement and on their break, for six months. A sign does not make that proportionate.",fx:{trust:-4,risk:5,att:6},flag:true},
      {grade:"bad",label:"Leave it. Security comes first.",
       out:"A neighbour notices the lens pointing at the street and complains. Staff start taking their breaks where the camera cannot see them.",fx:{trust:-8,risk:6,att:10},flag:true}],
     quip:{good:"Bikes: watched. Coffee break: not. Everyone exhales.",part:"A sign. Lovely. It now says \"we film your coffee break\".",bad:"A camera on the break corner mostly films people avoiding it."},
     rule:"Film only your own space, put up a sign with who is filming, why and how to contact them, and keep footage for days, not months. Monitoring staff needs its own basis, a proportionality check and notice.",
     stat:"438 fines on the list are for video surveillance, the largest pattern by number of cases. Most are small: the median is EUR 1,250.",
     src:"Fines study guide, patterns 4.17 and 4.18. Practical Privacy, situation 1",complaint:"a camera that films the street and the staff break corner",
     fact:"Three questions for any camera: what does it film, who is told, how long is it kept? Footage is kept for days, not months.",
     hint:"What does it film, who is told, and how long is it kept? Does fixing one of those fix the others?",
     expert:"Three questions for any camera: what does it film, who is told, how long is it kept? Your own entrance and bike rack only, a sign with a contact, days and not months. The break corner comes out of the picture: rest areas are not filmed, and any other monitoring of staff needs its own basis, a proportionality check and notice.",
     manager:"Two bikes were stolen and I need that entrance covered. I have no interest in watching people drink their coffee."},
    {key:"thief",short:"Footage",dshort:"Faces in the clip: 3",pattern:"Video surveillance",median:1250,title:"Post the thief",
     call:"The camera caught something last night. Somebody wants to share it.",
     text:"The camera caught last night's bike thief, face and all. The office manager wants to post the clip in the neighbourhood group online and play it in the canteen, \"so people keep their eyes open\". Two passers-by are in the clip as well.",
     data:"People identifiable in the clip: 3, one of them the suspect. Planned audience: a public group with 4,000 members, and the canteen.",
     options:[
      {grade:"good",label:"Report the theft, keep that clip because the incident needs it, restrict who can watch it, and post nothing.",
       out:"The police get the clip the same day. Nobody else does, including the two passers-by's neighbours.",fx:{trust:6,risk:-7}},
      {grade:"part",label:"Do not post it, but play it in the canteen in case someone recognises him.",
       out:"Forty colleagues watch three identifiable people on a big screen. One of them films the screen with her phone, and by evening the clip is in the group anyway.",fx:{trust:-4,risk:7,att:6},flag:true},
      {grade:"bad",label:"Post it. He stole a bike; he gave up his privacy.",
       out:"The post is shared two hundred times. One of the passers-by is named in the comments as the thief, and it is not him.",fx:{trust:-10,risk:10,att:10},flag:true}],
     quip:{good:"Evidence went to the people whose job is evidence.",part:"A private screening, said nobody who has met a smartphone.",bad:"The internet found the thief. The wrong one, but with great confidence."},
     rule:"Do not post footage online or show it to third parties who ask, however good the reason seems. The police get what an investigation needs, and a filmed person who asks for their own images is making an access request. Keep footage for days unless an incident needs it, and limit who can watch it.",
     stat:"438 fines on the list are for video surveillance. Footage kept for months, shown on a screen others can see, or posted online are all in the pattern. Median fine EUR 1,250.",
     src:"Fines study guide, patterns 4.17 and 4.10. EDPB Digest (right of access)",complaint:"camera footage of identifiable people posted online",
     fact:"A filmed person who asks for their own images is making an access request. Footage is not posted online, however good the reason seems.",
     hint:"How many people are in the clip? And whose job is it to find a thief?",
     expert:"The clip is evidence, so it is kept for the police and locked down. Publishing it, or screening it for the office, is a new use with no basis, and it exposes two people who did nothing.",
     manager:"I want the bike back and the thief caught. I do not want my company named in a story about accusing the wrong man."},
    {key:"fingers",short:"Door",dshort:"Alternative to a fingerprint: none",pattern:"Sensitive data",median:25000,title:"Fingerprints at the door",
     call:"The camera is fine today. Have a look at what they want to put next to it.",
     text:"The office manager wants to replace the entrance badges with fingerprint readers, and use the same readers to record working time. Everyone would have to enrol. \"Cards get lost. Fingers do not.\"",
     data:"Data: fingerprint templates of 60 staff. Purpose: door and time recording. Alternative offered: none. Assessment done: none.",
     options:[
      {grade:"good",label:"Keep badges or codes. If biometrics are ever really needed, find the Article 9 condition first, run a DPIA and offer a real alternative.",
       out:"The lost-card problem is solved with a 20-euro replacement fee and a code. Nobody's fingerprint is in a database.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Install them and have every employee sign a consent form.",
       out:"Everyone signs, because it is their employer asking and the door will not open otherwise. Consent given like that is not free, and it is all the system rests on.",fx:{trust:-5,risk:8,att:6},flag:true},
      {grade:"bad",label:"Install them. Fingerprints are more secure than cards.",
       out:"Sixty fingerprints are enrolled with no condition, no assessment and no alternative. An employee who refuses is told to use the back door, and calls the authority.",fx:{trust:-10,risk:10,att:10},flag:true}],
     quip:{good:"A badge and a code. You cannot leak a finger you never scanned.",part:"Sign here or stand outside. Very voluntary.",bad:"You can change a password. Try changing a thumb."},
     rule:"Do not use biometrics for time and attendance where a badge or PIN does the job. Employee consent is rarely valid for sensitive data, because saying no to an employer is hard. Find the Article 9(2) condition and run a DPIA before you start.",
     stat:"137 fines on the list are for sensitive data: health, biometrics, other special categories and children, and the pattern's share of all cases is growing. 29 of the 137 are about biometrics. Median fine EUR 25,000.",
     src:"Fines study guide, pattern 4.16. EDPB Digest (consent)",complaint:"fingerprint readers for staff with no alternative",
     fact:"A fingerprint used to identify someone is special category data. Employee consent is rarely valid for it: saying no to an employer is hard.",
     hint:"What happens to the employee who says no? And could a badge do the same job?",
     expert:"A fingerprint used to identify someone is special category data. An employer can rarely rely on consent, and a badge does the job, so the answer is almost always no.",
     manager:"I want fewer lost cards. If a code solves that for the price of nothing, I am not attached to the fingerprints."}
  ]}
  ],
  breach:{prop:"clock",at:[13,9],who:"The alarm clock",short:"Breach clock",dshort:"72 h to notify",pattern:"Breach notification",median:7500,title:"The breach clock",
    call:"Hear that ticking? That clock is yours now.",
    data:"Aware since {aware}. Time to notify the authority: 72 hours. Entry in the breach register: none yet.",
    late:{label:"Wait until IT has finished the full investigation, then decide.",out:"The investigation takes two weeks. The authority hears about it from a customer first. Late notification is now a second failure on top of the first."},
    quip:{good:"On the clock and in the register. Stamped it myself.",bad:"The authority heard about it anyway. Just not from you."},
    rule:"Unless a risk to people is unlikely, notify the authority within 72 hours of becoming aware, with what you know, and send the rest in phases. Tell the people affected when the risk to them is high. Record every breach, including the ones you do not notify.",
    stat:"56 fines on the list are mainly for late or missing breach notification, and 83 more include it. Median fine EUR 7,500.",
    src:"Fines study guide, pattern 4.20 and Part 8, scenario 4. Practical Privacy, situation 16",complaint:"a breach it heard about from a customer and not from you",
    fact:"The 72 hours to notify the authority run from the moment you became aware. Every breach is recorded, including the ones you do not notify.",
    hint:"Two questions: when did the clock start, and what was really in that message?",
    expert:"The 72 hours run from the moment you knew. Notify with what you have and send the rest later, write it in the register, and tell the people themselves if the risk to them is high.",
    manager:"Tell me straight who has to know and by when. I would rather sign a notification this week than explain a silence next month."},
  inspect:{prop:"envelope",at:[14,12],who:"The envelope",short:"Letter",dshort:"Deadline: set",pattern:"Cooperating with the authority",median:2850,title:"A letter from the authority",
    call:"Incoming post. Stand clear. It has a seal on it.",
    lead:"An envelope the size of a tennis court lands on the desk. The data protection authority has written to you. ",
    clean:"It asks about a complaint from a member of the public that, as far as you can tell, has no basis. It wants an answer, with evidence, by a set date.",
    data:"Letter logged with its deadline: not yet. Owner for contact with the authority: you. Complaints behind it: {n}.",
    options:[
      {grade:"good",label:"Answer by the deadline, completely and truthfully, with the records you have. If you need more time, ask for it before the deadline.",out:"",fx:{trust:4,att:-6}},
      {grade:"part",label:"Send a quick answer today from memory. Checking takes too long.",
       out:"Part of your answer turns out to be wrong. The authority now doubts the rest of it too.",fx:{att:12}},
      {grade:"bad",label:"Ignore it. The complaint has no basis.",
       out:"The original issue might have ended in a warning. The silence is what gets fined.",fx:{trust:-6,att:25}}],
    goodDirty:"You answer on time and say plainly what went wrong and what you have fixed since. Cooperation counts in your favour. It does not undo the day.",
    goodClean:"You answer in two days with the register entry and the records behind it. There is nothing more to ask.",
    quip:{good:"On time, complete, true. In that order, all three.",part:"Fast and wrong. Half of that was a good idea.",bad:"Silence. The authority heard it loud and clear."},
    rule:"Name one owner for contact with the authority, log every letter with its deadline, and answer on time, completely and truthfully.",
    stat:"205 fines on the list are for not cooperating with the authority, and the share has doubled: 3.9% of cases in 2019 to 2021, 8.3% in 2024 to 2026. Median fine EUR 2,850.",
    src:"Fines study guide, pattern 4.23. Practical Privacy, situation 14",
    fact:"205 fines on the list are for not cooperating with the authority, and the share has doubled: 3.9% of cases in 2019 to 2021, 8.3% in 2024 to 2026.",
    hint:"What do you have on file that you can actually check? And what date is on that letter?",
    expert:"Answer on time, in full, and only with what you have checked. If you need more time, ask before the deadline, not after it.",
    manager:"Whatever we send goes out under my name. Make sure every line of it is true."}
},
ai:{
  name:"AI office",about:"AI Act situations from Practical AI Act Advice, as the page stood in December 2026",
  intro:"Welcome inside the laptop. This is the AI governance office, and everything in it is an app. Six of them need you, in any order.",
  link:["Read Practical AI Act Advice","https://simeonatanasov.com/practical-ai-act-advice.html"],
  notes:["IS IT AI?","WHO CHECKS?"],desk:"#e9f0ff",expert:"AI governance lead",here:"In the office",
  slots:[
  {id:"request",prop:"intercom",at:[5,3],who:"The procurement line",vars:[
    {key:"vendor",short:"Vendor",dshort:"Documentation received: none",pattern:"AI vendor due diligence",median:0,title:"Sign today",
     call:"A call is coming in on the procurement line. Somebody has a pen in their hand.",
     text:"Procurement is on the line. A vendor's offer for an AI tool that scores incoming customer requests expires today, and they want your yes. The vendor has not said what the model was trained on, whether it will train on your data, or which other companies' models sit underneath. \"They told us it is AI Act compliant.\"",
     data:"Instructions for use received: no. Training data described: no. Your data used to train their model: unknown. Evidence of compliance: a sentence in an email.",
     options:[
      {grade:"good",label:"Ask the due-diligence questions in writing before anyone signs: training data, use of your data, the models underneath, instructions for use, and evidence of compliance, not assurance.",
       out:"The vendor answers four questions well and one badly: your data would train their model by default. That clause changes before the contract is signed.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Sign today and add a clause that the vendor will supply the documentation later.",
       out:"The discount is saved. The documentation arrives in pieces over five months, and until it does you are running a system you cannot describe.",fx:{trust:-3,risk:7,att:4},flag:true},
      {grade:"bad",label:"Sign. The vendor says it is compliant, and that is their job.",
       out:"The vendor's compliance covers the vendor. Whatever duties fall on you as the user of the system rest on documents you never asked for.",fx:{trust:-8,risk:10,att:8},flag:true}],
     quip:{good:"Five questions, in writing. The discount survived. Remarkable.",part:"\"Documentation to follow.\" The three saddest words in procurement.",bad:"They said it is compliant. I say I am two metres tall."},
     rule:"Ask every AI vendor about its governance, training data, use of your data, sub-dependencies, documentation and instructions for use, and ask for evidence of compliance. Vendor selection is a compliance decision, not only a procurement one.",
     stat:"This desk has no fines list behind it: the fines in this game are GDPR fines. The point from Practical AI Act Advice: where a system is high-risk, a deployer cannot meet its own duties (oversight, monitoring, logs, transparency) on a system the provider has not documented. So ask before you sign, whatever the risk tier.",
     src:"Practical AI Act Advice, sections 5 and 11",complaint:"the documents you hold for an AI system you bought this year",
     fact:"Where an AI system is high-risk, the company using it cannot meet its own duties on a system the provider has not documented.",
     hint:"Whose obligations does the vendor's compliance cover? And what would you need from them to meet yours?",
     expert:"You will be the deployer. If the system turns out to be high-risk, your duties need the provider's instructions for use, and in every case you need real answers about training data, your data and what sits underneath. Evidence, not a sentence in an email.",
     manager:"I like the discount. I like it less than I dislike buying something nobody here can explain to me."}
  ]},
  {id:"notetaker",prop:"phone",at:[10,3],who:"The support chat app",vars:[
    {key:"chatbot",short:"Chatbot",dshort:"Tells people it is AI: no",pattern:"Transparency",median:0,title:"Emma from support",
     call:"There is a chat window open. One side of it is not a person.",
     text:"In the support chat app, the website's new chat is live. Customers talk to \"Emma from support\", who has a friendly photo and types with little pauses. Emma is an AI system from a vendor. Nothing on the screen says so, and sales likes it that way: \"People are nicer to Emma.\"",
     data:"Conversations today: 312. Customers told they are talking to AI: 0. Customers who asked \"are you a real person?\": 9. Emma's answer: \"Of course!\"",
     options:[
      {grade:"good",label:"Have the chat say at the start that it is an AI assistant, drop the human photo, and offer a way to reach a person.",
       out:"The chat opens with one honest line. Fewer people ask Emma about her weekend, and the ones who need a human find one.",fx:{trust:8,risk:-7}},
      {grade:"part",label:"Mention it in the terms of use and leave the chat as it is.",
       out:"The information exists, three clicks away, where nobody in a chat will ever look. Emma still answers \"Of course!\"",fx:{trust:-4,risk:6,att:5},flag:true},
      {grade:"bad",label:"Keep Emma human. It converts better.",
       out:"A customer who shared a family problem with \"Emma\" learns it was a machine. She posts the conversation, and the authority asks the vendor, and then you, how the chat came to say that.",fx:{trust:-12,risk:8,att:10},flag:true}],
     quip:{good:"Hello, I am a machine. See? Nobody died.",part:"Disclosed in clause 14.3. Very brave.",bad:"\"Of course!\" said the algorithm, with a photo."},
     rule:"Systems that interact directly with people must be designed so that those people know they are dealing with AI, unless that is obvious. That design duty sits with the provider. For the company using the system, keeping the notice on is good practice.",
     stat:"The Article 50 transparency obligations have applied since 2 August 2026. For chatbots the duty is the provider's design duty; for the company using the chat, keeping the notice on is good practice and not a duty the advice page states. This desk has no fines list behind it: the fines in this game are GDPR fines.",
     src:"Practical AI Act Advice, sections 7 and 8",complaint:"a support chat that tells customers it is a person",
     fact:"A system that talks to people must be designed so that they know it is AI, unless that is obvious. Article 50 has applied since 2 August 2026.",
     hint:"Nine people asked the same question today. What did they deserve to hear?",
     expert:"The provider has to build a chat like this so that people know they are dealing with AI, unless it is obvious, and a name, a photo and typing pauses make it the opposite of obvious. So the chat says it at the start, and nobody takes that line out because people are nicer to Emma.",
     manager:"I want customers who trust us next year as well. If honesty costs me a few friendly chats, I will pay that."}
  ]},
  {id:"email",prop:"laptop",at:[18,4],who:"The workspace app",vars:[
    {key:"paste",short:"AI tool",dshort:"Tool approved: no",pattern:"AI literacy",median:0,title:"Pasted into a chatbot",
     call:"Somebody in the workspace app has found a very helpful free AI tool.",
     text:"A colleague's session is open in the workspace app. He is pasting this week's customer complaints, with names, addresses and account details, into a free public AI chat tool to draft the replies. The tool is not one the company has approved. \"It writes better than I do, and it is free.\"",
     data:"Tool: public, free, not approved. Pasted so far: 23 complaints with names and account details. Contract with the tool's provider: none. Training on what you type: on by default.",
     options:[
      {grade:"good",label:"Stop it, move the work to the approved tool, report what was pasted so it can be assessed, and use it as a case in the AI training for staff.",
       out:"The replies get written with the approved tool. What left the company is assessed and recorded, and the next training session has a real example in it.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Tell him to delete the chat history and not do it again.",
       out:"The history is gone from his screen. Nobody knows what the provider kept, nobody assessed it, and the colleague at the next desk is doing the same thing.",fx:{trust:-3,risk:7},flag:true},
      {grade:"bad",label:"Let him. Everyone uses these tools, and the replies are better.",
       out:"23 customers' details now sit with a provider you have no contract with. Next week it is 200, and the first customer who finds out asks who allowed it.",fx:{trust:-10,risk:12,att:8},flag:true}],
     quip:{good:"A real example for the training. He will never live it down.",part:"Deleted the history. The provider thanks you for the data.",bad:"Free tool. You were the price."},
     rule:"Only approved AI tools should touch company information: never paste customer or meeting content into an unapproved one. Providers and deployers of AI must also take measures to support the AI literacy of their staff.",
     stat:"The AI literacy duty in Article 4 has applied since 2 February 2025. The wording was softened in 2026: measures to support AI literacy, with no fixed level to guarantee for each person.",
     src:"Practical AI Act Advice, section 12. Practical Privacy, situations 4 and 13",complaint:"customer data pasted into an unapproved public AI tool",
     fact:"Only approved AI tools should touch company information. The AI literacy duty in Article 4 has applied since 2 February 2025.",
     hint:"Follow the data: where is it now, and who agreed to that?",
     expert:"Customer data went to a provider with no contract and no approval. Stop, assess what left, and give people an approved tool and the training to know the difference.",
     manager:"If the approved tool is worse, tell me and I will fix that. Do not fix it by sending my customers' details to a stranger."}
  ]},
  {id:"snoop",prop:"tablet",at:[6,11],who:"The HR app",vars:[
    {key:"ranking",short:"CV ranking",dshort:"Human looks at the ranking: no",pattern:"High-risk AI",median:0,title:"The top ten",
     call:"The HR app is ranking people. Quickly. Nobody is watching it do it.",
     text:"In the HR app, the team has started using an AI tool that ranks job applicants. The recruiter invites the top ten and rejects the rest without opening them. Candidates are not told. \"The vendor says it is all compliant.\"",
     data:"Applicants ranked this month: 640. Rankings a person looked at: 0. Candidates told an AI system is used: 0. Vendor's instructions for use on file: no.",
     options:[
      {grade:"good",label:"Treat it as a high-risk system: get the provider's instructions for use, put a trained person with the authority to overrule in charge, tell the candidates, and keep the logs.",
       out:"A recruiter who understands the tool now reviews what it does, and overrules it twice in the first week. Candidates know a system is involved.",fx:{trust:8,risk:-8}},
      {grade:"part",label:"Add a line to the job advert that AI is used, and carry on.",
       out:"Candidates are told. The ranking still decides alone: nobody with the training or the authority looks at what it rejects.",fx:{trust:-3,risk:7,att:4},flag:true},
      {grade:"bad",label:"Leave it. It is the vendor's product, so the vendor's compliance covers you.",
       out:"The vendor's compliance work does not do yours. A rejected applicant asks who decided, and the honest answer is that nobody did.",fx:{trust:-10,risk:10,att:8},flag:true}],
     quip:{good:"A human who can say no to the machine. Collect them all.",part:"It now rejects people transparently.",bad:"Who decided? The top ten decided. Nobody decided."},
     rule:"Recruitment and hiring tools are on the high-risk list. From 2 December 2027 a deployer of such a system follows the provider's instructions for use, assigns oversight to people with the competence, training and authority to exercise it, informs the people affected and keeps the logs. A tool already on the market or in use before that date is caught once its design changes significantly.",
     stat:"The duties for these high-risk systems apply from 2 December 2027, and a system already on the market or in use before that date is caught only if its design changes significantly afterwards. Data protection law applies today: a decision made by a system alone, with a legal or similarly significant effect on a person, is prohibited outside three narrow exceptions, and even then the person can ask for a human to step in and can contest it.",
     src:"Practical AI Act Advice, sections 3, 5 and 8. Fines study guide, pattern 4.22. EDPB Digest (automated decisions)",complaint:"job applicants rejected by an AI ranking that no person reviewed",
     fact:"Recruitment and hiring tools are on the AI Act's high-risk list. The duties for these systems apply from 2 December 2027.",
     hint:"Who, by name, can overrule the ranking? And do the candidates know it exists?",
     expert:"Hiring is a high-risk use and you are the deployer. The AI Act duties start on 2 December 2027, and for a tool already in use only once its design changes significantly: oversight by a competent person with real authority, information for candidates and the provider's instructions are then yours to arrange. Data protection law wants a human in that decision already. The vendor cannot do any of it for you.",
     manager:"I bought it to save the recruiters time, not to stop them thinking. I want a person able to say why someone was rejected."}
  ]},
  {id:"marketing",prop:"planes",at:[19,11],who:"The publishing queue",vars:[
    {key:"ceo",short:"CEO video",dshort:"Recorded by the CEO: no",pattern:"Transparency",median:0,title:"The CEO never said that",
     call:"A video is waiting in the publishing queue. The star of it has not seen it.",
     text:"Marketing's launch video sits in the publishing queue, ready to post. In it the CEO announces the new product, warmly and convincingly. The CEO never recorded it: the face and the voice were generated with an AI tool from old interviews. Nothing in the video says so.",
     data:"Footage recorded by the CEO: 0 seconds. Generated face and voice: 94 seconds. Label saying it is AI-generated: none. CEO's approval: not asked.",
     options:[
      {grade:"good",label:"Hold the post. The video is clearly disclosed as AI-generated, and it goes nowhere without the CEO's own approval.",
       out:"The CEO watches it, laughs, changes one sentence and approves. It goes out with a clear label, and nobody feels tricked.",fx:{trust:7,risk:-7}},
      {grade:"part",label:"Post it, and mention on the website's legal page that some content is made with AI.",
       out:"The disclosure exists where no viewer of the video will see it. A journalist asks when the CEO recorded it, and the answer takes a long time to write.",fx:{trust:-5,risk:6,att:5},flag:true},
      {grade:"bad",label:"Post it as it is. It looks real, and that is the point.",
       out:"It looks real until someone notices the CEO was on a flight at the time of the \"recording\". The story is no longer about the product.",fx:{trust:-12,risk:8,att:10},flag:true,planes:true}],
     quip:{good:"Labelled, approved, posted. The CEO even liked the hair.",part:"Disclosed on the legal page. Next to the cookie policy nobody read either.",bad:"It looks real. So did the flight manifest."},
     rule:"Deployers must disclose deep fakes, such as a generated video of a real person that looks authentic. Artistic and satirical works get a lighter disclosure, not none.",
     stat:"The Article 50 transparency obligations have applied since 2 August 2026. This desk has no fines list behind it: the fines in this game are GDPR fines.",
     src:"Practical AI Act Advice, sections 1, 7 and 8",complaint:"an AI-generated video of a real person published without disclosure",
     fact:"A generated video of a real person that looks authentic is a deep fake, and whoever uses it has to disclose that.",
     hint:"Who has not been told something here? Is it only the viewer?",
     expert:"A generated video of a real person that looks authentic is a deep fake, and whoever uses it has to disclose that. A line on a legal page does not reach the person watching the video. Asking the person whose face it is comes on top: that is not from the AI Act, but you will want it.",
     manager:"I am fine with clever. I am not fine with the CEO finding out from the press what the CEO said."}
  ]},
  {id:"camera",prop:"camera",at:[21,2],who:"The meeting app",vars:[
    {key:"emotion",short:"Emotions",dshort:"Purpose: engagement score",pattern:"Prohibited practices",median:0,title:"The engagement score",
     call:"The meeting app has learned a new trick. Somebody should ask whether it may.",
     text:"A team lead wants to switch on a new feature in the video meeting tool: the webcam reads each person's face and produces an \"engagement score\" per employee, so managers can see who is paying attention. There is no medical or safety purpose. \"It is only a productivity feature.\"",
     data:"What it reads: faces, to infer emotion and attention. Where: at work. Purpose: productivity. Medical or safety purpose: none.",
     options:[
      {grade:"good",label:"Say no. Reading emotions at work is a prohibited practice, and nothing you add to it makes it allowed. If engagement matters, ask people.",
       out:"The feature stays off. The team lead runs a short anonymous survey and learns more from it than a score would have told her.",fx:{trust:8,risk:-9}},
      {grade:"bad",label:"Run a pilot with employee consent and a risk assessment.",
       out:"A prohibited practice has no proportionality dial: consent and an assessment do not bring it back. The pilot is the infringement.",fx:{trust:-8,risk:10,att:10},flag:true},
      {grade:"bad",label:"Allow it, as long as managers only see team averages.",
       out:"To make an average, the system still reads every face. The practice is what is banned, not the dashboard.",fx:{trust:-10,risk:10,att:10},flag:true}],
     quip:{good:"No. A complete sentence. My favourite kind.",bad:"Still a webcam on every face. Only the wrapping changed."},
     rule:"Emotion inference in the workplace is a prohibited practice, with a narrow carve-out for medical or safety purposes. No mitigation brings a prohibited practice back, so screen every new AI use against the prohibited list first.",
     stat:"This prohibition has applied since 2 February 2025 and carries the Act's harshest exposure: up to 7% of global annual turnover.",
     src:"Practical AI Act Advice, sections 2 and 8",complaint:"emotion recognition used on employees in meetings",
     fact:"Inferring emotions of people at work is a prohibited practice, unless the purpose is medical or safety. The ban has applied since 2 February 2025.",
     hint:"Before asking how to do this safely, ask a simpler question first: may anyone do this at all?",
     expert:"Inferring emotions of people at work is on the prohibited list unless the purpose is medical or safety. A productivity score is neither. There is no version of this to approve.",
     manager:"If it is banned, it is off, and I want to know which other features in that tool nobody has read about."}
  ]}
  ],
  inspect:{prop:"envelope",at:[14,12],who:"The sealed message",short:"Letter",dshort:"Deadline: set",pattern:"Cooperating with the authority",median:0,title:"A letter about your AI",
    call:"Incoming post. Stand clear. It has a seal on it.",
    lead:"A sealed message the size of a tennis court drops into the office. The national market surveillance authority for AI has written to you, with the data protection authority in copy. ",
    clean:"It is checking how companies in your sector use AI and asks which systems you use and who is responsible for them. It wants an answer by a set date.",
    data:"Letter logged with its deadline: not yet. List of the AI systems you use: not checked yet. Points raised in the letter: {n}.",
    options:[
      {grade:"good",label:"Answer by the deadline, completely and truthfully, with your list of AI systems and what you did about each. If you need more time, ask before the deadline.",out:"",fx:{trust:4,att:-6}},
      {grade:"part",label:"Send a quick answer today from memory. Checking takes too long.",
       out:"Your answer leaves out a system the authority already knew about. It now doubts the rest of it too.",fx:{att:12}},
      {grade:"bad",label:"Ignore it. The AI Act is for the companies that build AI, not for you.",
       out:"The Act puts duties on those who use AI as well, and the authority has had the power to check since 2 August 2026. The silence becomes the case.",fx:{trust:-6,att:25}}],
    goodDirty:"You answer on time, list every system and say plainly what went wrong and what you have changed since. A straight answer is the best move left. It does not undo the day.",
    goodClean:"You answer in two days with the list of systems, who oversees each one and the vendor documents behind them. There is nothing more to ask.",
    quip:{good:"A list of your own AI systems. You would be amazed how rare that is.",part:"From memory. The least reliable AI system in the building.",bad:"\"That law is for other people.\" It never is."},
    rule:"National market surveillance authorities have had their powers since 2 August 2026, and those powers reach companies that use AI as well as those that build it. The duties specific to deployers of high-risk systems start on 2 December 2027. Keep an inventory of the AI systems you build or use, with who is responsible for each, and keep it current.",
    stat:"Enforcement is mostly national: every member state had to designate at least one market surveillance authority by 2 August 2025, and the Commission publishes the list, with some designations still waiting for national law. Their enforcement powers have applied since 2 August 2026. The AI Office supervises general-purpose AI models and, since the 2026 amendment, AI systems built on a provider's own general-purpose model and AI inside very large online platforms and search engines.",
    src:"Practical AI Act Advice, sections 5, 8 and 9. AI Act Digest, Articles 70, 74, 75 and 75a",
    fact:"Market surveillance authorities have had their powers since 2 August 2026, and those powers reach companies that use AI as well as those that build it.",
    hint:"Could you list, right now, every AI system this company uses?",
    expert:"Answer on time and in full. The inventory is the backbone: which systems, what for, who oversees them, which documents you hold from the provider.",
    manager:"Whatever we send goes out under my name. Make sure every line of it is true."}
},
cyber:{
  name:"Cyber bureau",about:"Security situations built on real cases. The case and its official source are named after your decision",
  intro:"Six lamps are lit on the console, one for each station. Each is a case that waits for you, so take them in any order.",
  link:["Open the assessment tools","https://simeonatanasov.com/privacy-ai-assessment.html"],
  notes:["24 H","72 H"],desk:"#6f8798",expert:"Archivist",manager:"Duty officer",here:"On the console",back:"Back to the console",
  hello:"That tiny thing in the teal overalls is you. Mind the stamps.",
  slots:[
  {id:"request",prop:"intercom",at:[5,3],who:"The red phone",vars:[
    {key:"threats",short:"Respond",dshort:"Unhandled warnings: 5 days",pattern:"Outside attack through missing basics",median:49000,title:"Restart and see",
     call:"The red phone is ringing. Nobody rings the red phone to say that things are fine.",
     text:"The red phone rings. It is your antivirus provider: for five days its tool has flagged threats on nine of your servers, and nobody has handled them. The server team has an answer ready: restart the nine servers tonight and see whether the warnings stop. It is Thursday evening, and the people who know the incident plan have gone home.",
     data:"Servers with unhandled threat warnings: 9. First warning: 5 days ago. Incident declared: no. Last time the incident plan was practised: never.",
     options:[
      {grade:"good",label:"Call it an incident now. Isolate the nine servers, bring in the response team tonight, and find out how far it has spread before anything is restarted.",
       out:"The nine servers come off the network. The response team finds an intruder who has been inside for weeks and was hours from the last step. It is a long night, and it is the cheap version of this story.",fx:{trust:8,risk:-8,att:2}},
      {grade:"part",label:"Restart them, and open a ticket for the security team for the morning.",
       out:"The warnings stop, because the servers are busy starting up. By morning they are back, on eleven servers. The ticket is number 214 in the queue.",fx:{risk:9}},
      {grade:"bad",label:"Restart the servers and see. No need to wake anyone.",
       out:"The warnings stop for an hour. A restart removes nothing: the intruder's access is in the accounts, not in the memory. At one in the morning the ransomware runs everywhere at once.",fx:{trust:-12,risk:16,att:8},flag:true}],
     quip:{good:"You woke people up. They will forgive you. Around Tuesday.",part:"Ticket number 214. The intruder does not use the ticket system. I checked.",bad:"Turn it off and on again. The attacker did. It worked fine for him."},
     rule:"A warning that repeats for days is an incident until somebody has shown that it is not. Declare it, isolate, and bring in the people whose job it is. Under NIS2 a significant incident then needs an early warning to the national response team or the authority within 24 hours of becoming aware of it.",
     stat:"190 fines on the list are for outside attacks that got in through a missing basic, and warnings that were ignored are a root cause in 8 of them. Median fine EUR 49,000.",
     src:"Fines study guide, pattern 4.1. NIS2 Directive, Articles 21(2)(b) and 23(4)",complaint:"threat warnings that were answered with a restart",
     fact:"Under NIS2 a significant incident needs an early warning to the national response team or the authority within 24 hours of becoming aware.",
     hint:"What does a restart remove, and what does it leave? And who decides, tonight, that this is an incident?",
     expert:"Five days of the same warning on nine servers is not a glitch. Somebody is in. Do not restart anything: you would be wiping the footprints and leaving the burglar.",
     manager:"If you tell me it is an incident, I will back you, tonight. What I cannot do is explain tomorrow why we knew for five days and restarted a server.",
     real:{org:"Health Service Executive, Ireland, 2021",
      text:"A malicious email was opened on 18 March 2021. On 31 March antivirus software detected the attackers' tools on that workstation, but it was set to monitor only and blocked nothing. On 13 May the health service's security provider wrote that threats had gone unhandled on at least 16 systems since 7 May, and the security team asked for the servers to be restarted. The ransomware ran the next day. All servers were decrypted by 21 September 2021.",
      src:"PwC, independent post incident review for the HSE, 3 December 2021",url:"https://www.hse.ie/eng/services/publications/conti-cyber-attack-on-the-hse-full-report.pdf"}},
    {key:"clock",short:"Respond",dshort:"Clock started: 9 days ago",pattern:"Breach notification",median:7500,title:"When did we know?",
     call:"The red phone is ringing, and the card next to it says NOTIFY 72 H. Those two are related.",
     text:"Partner support is on the red phone. Nine days ago a hotel emailed them: a guest had been phoned by somebody who knew her booking and wanted her card number. Four days later the hotel wrote again about a second guest. Support answered both politely and told nobody. Security heard this morning and wants three weeks to investigate before anyone tells the authority: \"We are not aware of a breach until we have confirmed one.\"",
     data:"First report from the hotel: 9 days ago. Second report: 5 days ago. Passed to the security team: today. Policy on suspected incidents: tell security at once.",
     options:[
      {grade:"good",label:"Notify the authority now with what you know, say why it is late, and add the rest in phases. Warn the guests at risk. Then fix how reports reach security.",
       out:"The notification goes in today, late and honest, with the reason for the delay. The details follow as the investigation finds them. Guests are warned before the callers reach more of them.",fx:{trust:8,risk:-6,att:2}},
      {grade:"part",label:"Take one week to investigate, then notify with the full picture.",
       out:"The picture is fuller in a week. It is also a week later, on top of the nine days. The law asked for 72 hours and allowed the details to follow.",fx:{risk:4,att:10}},
      {grade:"bad",label:"Security is right. Investigate first, and notify when the breach is confirmed.",
       out:"The investigation takes three weeks and confirms what the hotel told you twice. The authority counts from the day the company could be reasonably sure, and the company is everyone in it, the support desk included.",fx:{trust:-8,risk:6,att:16},flag:true}],
     quip:{good:"Late and honest beats later and thorough. I have stamped both.",part:"A week to make the report prettier. The clock is not a fan of pretty.",bad:"\"We were not aware.\" The support desk was. It had the emails."},
     rule:"The 72 hours start when the organisation can be reasonably sure that there has been a breach, and front-line staff are the organisation. Notify with what you know and give the reason if you are late. A breach notification may be sent in phases. An investigation does not stop the clock.",
     stat:"56 fines on the list are mainly for late or missing breach notification, and 83 more include it. Median fine EUR 7,500.",
     src:"Fines study guide, pattern 4.20. GDPR Article 33(1) and 33(4)",complaint:"a breach reported weeks after staff first heard of it",
     fact:"A breach notification may be sent in phases: what you know within 72 hours, and the rest as you find it.",
     hint:"Who in this company knew first, and on which day? And does the law ask for a finished investigation, or for what you know?",
     expert:"The clock does not wait for the security team. It started when somebody here had good reason to think data was out, and that was the support desk, days ago. Notify now, explain the delay, and keep adding to it.",
     manager:"I would sooner sign a late notification than explain a missing one. What do we know for certain today? Send that.",
     real:{org:"Booking.com, the Netherlands, 2019",
      text:"Criminals phoned 40 accommodations in the United Arab Emirates and obtained their logins to the platform's partner system: data of 4,109 guests, with card details of 283. One accommodation told the company on 9 January 2019, and again on 13 January, that a guest had been asked for card details by somebody who knew the booking. The company's security team began to investigate on 31 January, and the authority was notified on 7 February. The Dutch authority counted from 13 January, when the company could be reasonably sure of an incident: 22 days late, EUR 475,000.",
      src:"Autoriteit Persoonsgegevens, decision of 10 December 2020",url:"https://edpb.europa.eu/system/files/2021-11/nl_2020-12_personal_data_breach_decisionpublic_final.pdf"}}
  ]},
  {id:"notetaker",prop:"phone",at:[10,3],who:"The key cabinet",vars:[
    {key:"portal",short:"Protect",dshort:"Second factor: 8 of 9 doors",pattern:"Outside attack through missing basics",median:49000,title:"One door without a second lock",
     call:"The key cabinet is rattling. One hook has a key on it and nothing else. Have a look.",
     text:"The key cabinet shows every way into the network from outside. All of them ask for a password and a code from your phone, except one: an old remote desktop portal that came with a company you bought two years ago. Turning on the second factor there means a weekend of work and forty unhappy users. The project lead's note says: \"Next quarter. Nobody knows it exists anyway.\"",
     data:"Ways in from outside: 9. With a second factor: 8. Accounts on the old portal: 40. Passwords on it that are also on old breach lists: 6.",
     options:[
      {grade:"good",label:"Do it this weekend. Until then, take the portal off the internet.",
       out:"The portal is unreachable from Friday evening and back on Monday with a second factor. Forty people complain. Six of their passwords were already for sale, and now they open nothing.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Make all forty users change their passwords today, and do the second factor next quarter.",
       out:"Forty new passwords, some of them the old one with a 1 on the end. A password is still the only lock on that door, and a stolen one works exactly as well as it did yesterday.",fx:{risk:6}},
      {grade:"bad",label:"Next quarter is fine. Nobody knows it exists.",
       out:"Attackers do not need to know that it exists. They try every door, and this one opens with a password that was on a list. From one desktop to everything is then a matter of days.",fx:{trust:-8,risk:14,att:6},flag:true}],
     quip:{good:"Eight locks out of nine was never a score. Nine it is.",part:"New passwords. Somewhere an attacker updates a spreadsheet.",bad:"\"Nobody knows it exists.\" The scanner that found it this morning sends its regards."},
     rule:"Every way into the network from outside needs a second factor, the forgotten ones first. A door that cannot have one yet comes off the internet until it can.",
     stat:"190 fines on the list are for outside attacks that got in through a missing basic, such as an account with no second factor. Median fine EUR 49,000, and the share is growing: 2.8% of cases in 2019 to 2021, 9.7% in 2024 to 2026.",
     src:"Fines study guide, pattern 4.1. NIS2 Directive, Article 21(2)(j)",complaint:"a remote access door with a password and nothing else",
     fact:"Outside attacks through a missing basic were 2.8% of the fines in 2019 to 2021 and 9.7% in 2024 to 2026.",
     hint:"How many of the nine doors does an attacker need? And whose passwords are already on a list somewhere?",
     expert:"Count the doors, not the locks. Eight good ones do not help if the ninth takes a password alone. The old systems that came with a purchase are where I would look first, every time.",
     manager:"Forty unhappy users for a weekend, against everything else we run. That is not a hard sum. What do you need from me to do it now?",
     real:{org:"Change Healthcare, United States, 2024",
      text:"On 12 February 2024 criminals used compromised credentials to get into a remote access portal that had no multi-factor authentication. Nine days later they deployed ransomware. The company later told the health authority that about 192.7 million people were affected. The missing second factor is in the written testimony that the parent company's chief executive gave to Congress.",
      src:"Written testimony to the US House Energy and Commerce Committee, 1 May 2024; US Department of Health and Human Services",url:"https://docs.house.gov/meetings/IF/IF02/20240501/117242/HHRG-118-IF02-Wstate-WittyS-20240501-U5.pdf"}},
    {key:"caller",short:"Protect",dshort:"Calling from: not the number on file",pattern:"Identity checks that let impostors in",median:70000,title:"It is me, I am locked out",
     call:"The key cabinet has a visitor on the line. Charming voice. Knows everybody's name.",
     text:"The service desk has a caller on hold. He gives the name of a regional manager, her staff number, her date of birth and the name of her boss. He is locked out before a board presentation and wants the password reset and the codes sent to a new phone, now. The desk's script asks for three details, and he has given four.",
     data:"Details the caller gave: 4, all correct. Where each can be found: the company website and one old data leak. Number he is calling from: not the one on file. Reset requests like this last month: 3.",
     options:[
      {grade:"good",label:"Reset nothing on this call. Ring her back on the number on file, or check through her manager, and report the call.",
       out:"The real manager answers on the second ring. She is at her desk, logged in, and has called nobody. The report goes round, and the next desk that gets the same charming voice is ready for it.",fx:{trust:6,risk:-7}},
      {grade:"part",label:"Reset the password, but send the codes to the old phone only.",
       out:"He does not get the codes. He does get a reset that locks the real manager out an hour before her meeting, and he now knows exactly which three questions your desk asks.",fx:{trust:-2,risk:6}},
      {grade:"bad",label:"He passed the checks. Reset it and register the new phone.",
       out:"He passed a quiz, and the answers were public. He now has her account, her mail and a phone that receives her codes. Everything the company trusts her with, it now trusts him with.",fx:{trust:-10,risk:14,att:6},flag:true}],
     quip:{good:"You rang the number you already had. He hated that. I checked.",part:"Half a reset. He got less than he wanted and more than he should.",bad:"Four correct answers. All four are on the internet. So, now, is he."},
     rule:"Knowing things about a person is not proof of being that person. Before you reset access or move a number, check through a channel you already hold, and stop when the check fails or the request is unusual. Then report it.",
     stat:"88 fines on the list are for identity checks that let impostors in. Median fine EUR 70,000, the highest of the security patterns on the list.",
     src:"Fines study guide, pattern 4.6. NIS2 Directive, Article 21(2)(i) and (j)",complaint:"access handed to a caller nobody checked",
     fact:"Identity checks that let impostors in: 88 fines on the list, with a median of EUR 70,000.",
     hint:"Where could somebody have found those four details? And which phone number do you already have for her?",
     expert:"He knows things about her. That proves he can read, not that he is her. The desk has one number on file that he cannot answer. Use it.",
     manager:"If it really is her, she loses five minutes. If it is not, we lose her account. Make the call back and tell me which it was.",
     real:{org:"Marks & Spencer, United Kingdom, 2025, and Vodafone España",
      text:"The retailer's chairman told a parliamentary committee that the attackers got in on 17 April 2025 through \"sophisticated impersonation\": they appeared as an individual, with that person's details, and a third party was part of the way in. He said they did not simply ask for a password to be changed. He put the cost at about GBP 300 million in lost profit before insurance. In Spain, the data protection authority fined Vodafone España EUR 3.94 million after duplicate SIM cards were issued to people posing as the customer.",
      src:"House of Commons, Business and Trade Sub-Committee, oral evidence of 8 July 2025; AEPD, PS/00001/2021",url:"https://committees.parliament.uk/oralevidence/16268/html"}}
  ]},
  {id:"email",prop:"laptop",at:[18,4],who:"The watch screen",vars:[
    {key:"alarm",short:"Detect",dshort:"Alert age: 6 hours",pattern:"Outside attack through missing basics",median:49000,title:"The alert nobody owns",
     call:"One line on the watch screen has stopped flowing and gone red. It has been red for a while.",
     text:"It is Saturday. The watch screen has shown the same red line for six hours: \"High priority: malicious file on a staff laptop.\" The tool raised it eight minutes after the download. The response target is thirty minutes. The duty analyst is alone, has forty other alerts in the queue, and suggests: \"It is one laptop. Monday, when the team is in?\"",
     data:"Alert raised: 8 minutes after the download. Target to isolate the device: 30 minutes. Time since the alert: 6 hours. Analysts on duty: 1 of the 4 the rota asks for.",
     options:[
      {grade:"good",label:"Isolate the laptop now, from the console. Then call in help and find out what the file did in six hours.",
       out:"The laptop is off the network in a minute. The file had started to look around but had not got far. On Monday the rota gets fixed, because the alert worked and the half hour after it did not.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Leave the laptop on, but watch it closely until Monday.",
       out:"You watch it. It behaves until Sunday night, and then you watch it copy a great deal of data to somewhere you have never heard of. Watching was never the missing part.",fx:{risk:8,att:2}},
      {grade:"bad",label:"Monday. One laptop is not an emergency.",
       out:"By Monday it is not one laptop. The attacker had a whole weekend inside, and the alert that could have ended it within the half hour is now exhibit one.",fx:{trust:-10,risk:14,att:8},flag:true}],
     quip:{good:"The alarm rang and somebody got up. This is the whole secret.",part:"You watched. The attacker also watched. Only one of you was working.",bad:"Eight minutes to raise the alert. Two days to read it. I have stamped faster."},
     rule:"An alert needs an owner and a time limit at every hour of every day. Isolate first and investigate after: a machine taken off the network by mistake costs an afternoon, and one left on can cost the network.",
     stat:"Warnings that were ignored are a root cause in 20 of the 952 security and breach fines on the list, 8 of them outside attacks through a missing basic. The median of all 190 fines for such attacks is EUR 49,000.",
     src:"Fines study guide, pattern 4.1. NIS2 Directive, Article 21(2)(b)",complaint:"an alert that waited two days for somebody to act",
     fact:"Warnings that were ignored are a root cause in 20 of the 952 security and breach fines on the list.",
     hint:"What does it cost to take one laptop off the network for an hour? And what is the thirty-minute target for?",
     expert:"The tool did its job in eight minutes. Everything after that is people and rotas. Isolate the machine: you can apologise to its owner on Monday.",
     manager:"Who is on duty tonight, and can they pull a machine off the network without asking anyone? If the answer is no, that is the first thing we fix.",
     real:{org:"Capita, United Kingdom, 2023",
      text:"On 22 March 2023 a malicious file was downloaded onto an employee's device. A high-priority alert was raised within 10 minutes. The device was not quarantined for 58 hours, against a target of one hour. Data of 6.6 million people was stolen. In October 2025 the Information Commissioner's Office fined the parent company GBP 8 million and its pensions business GBP 6 million, in a settlement the company accepted.",
      src:"Information Commissioner's Office, 15 October 2025",url:"https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/10/capita-fined-14m-for-data-breach-affecting-over-6m-people"}},
    {key:"second",short:"Detect",dshort:"Phones on the account: 2",pattern:"Detection",median:0,title:"A second phone",
     call:"The numbers on the watch screen hiccup. One line is not like the others. It is very polite about it.",
     text:"A low-priority line scrolls past on the watch screen: \"New device registered for sign-in codes. User: a colleague in finance.\" People get new phones every week, and the system files this under routine. The analyst is about to tick it off with the other two hundred. The colleague is at her desk, thirty steps away.",
     data:"Devices now registered for her codes: 2. Her old phone: still active. Request for a new phone on the IT list: none. Place the new one was registered from: unknown.",
     options:[
      {grade:"good",label:"Check it now. Ask her, through a channel you know is hers, whether she registered a new phone. If she did not, treat her account as taken over.",
       out:"She did not. Somebody else's phone has been receiving her codes since Tuesday. The account is locked and the device removed, and what looked like one routine line turns out to be the first thread of something much larger.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Tick it off, but put her account on a watch list for a month.",
       out:"Her account is watched. The second phone goes on receiving her codes, and whoever holds it goes on signing in as her, very quietly, well inside what a watch list calls normal.",fx:{risk:8}},
      {grade:"bad",label:"Routine. Tick it off with the rest.",
       out:"It was the only visible sign. Everything else the intruder did looked like her, because to every system it was her: her password, her codes, her permissions. The line scrolls off the screen and takes the last chance with it.",fx:{trust:-8,risk:14,att:4},flag:true}],
     quip:{good:"Thirty steps and one question. Cheapest investigation on record.",part:"A watch list. The intruder is flattered and otherwise unaffected.",bad:"Two hundred routine lines and one that mattered. You ticked two hundred and one."},
     rule:"A new device for sign-in codes changes who can get in. Confirm it with the person through a channel you already trust. If they did not do it, the account is compromised: lock it and investigate.",
     stat:"This card has no fine behind it. In the real case one unusual alert about one employee's account was followed up, and that is how the intrusion was found.",
     src:"Prepared statement to the US Senate Select Committee on Intelligence, 23 February 2021. NIS2 Directive, Article 21(2)(b) and (j)",complaint:"a second phone on an account that nobody asked about",
     fact:"In the real case one unusual alert about one employee's account was followed up, and that is how the intrusion was found.",
     hint:"Who would know for certain whether that phone is hers? And how far away is she sitting?",
     expert:"Most lines on that screen are noise, and this one looks like noise too. But it changes who can sign in as her. That kind of line gets a question, every time. It costs thirty steps.",
     manager:"If we check and it is nothing, what have we lost? A minute of her time. Then check.",
     real:{org:"FireEye, United States, 2020",
      text:"A security company looked into an alert that an employee's account had registered a second phone to receive sign-in codes. It followed up and established that the employee had not registered a new device. The investigation that began there uncovered an intrusion that had arrived through a supplier's software update.",
      src:"Prepared statement of the company's chief executive to the US Senate Select Committee on Intelligence, 23 February 2021",url:"https://www.intelligence.senate.gov/wp-content/uploads/2024/08/sites-default-files-documents-os-kmandia-022321.pdf"}}
  ]},
  {id:"snoop",prop:"tablet",at:[6,11],who:"The card index",vars:[
    {key:"patch",short:"Identify",dshort:"Systems with an owner: 428 of 1,340",pattern:"Outside attack through missing basics",median:49000,title:"Patch within three days",
     call:"A drawer of the card index has slid open by itself. It is the one marked URGENT.",
     text:"A critical flaw in a common piece of web software was announced last night. The alert lies on top of the card index, with your own policy stapled to it: patch a critical flaw within three days. IT has forwarded the alert to a mailing list of 250 people and scanned the systems that face the internet. The scan found nothing. \"So we are done,\" says the note.",
     data:"Cards in the index: 1,340 systems. Cards that say which software a system runs: 610. Cards with an owner's name: 428. Mailing list last updated: three years ago.",
     options:[
      {grade:"good",label:"Do not close it. Find every system that runs the software from the inventory, not from the scan alone, name an owner for each, and confirm each patch by hand.",
       out:"The inventory turns up one more system: an old customer portal that the scan had missed and that nobody on the mailing list owns. It is patched on day two. Nobody will ever know how much that card was worth.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Run the scan again tomorrow, to be sure.",
       out:"The second scan finds what the first one found: nothing. A scan can only see what it knows how to look for, and the system it misses is the one that nobody listed.",fx:{risk:7}},
      {grade:"bad",label:"Close it. The alert went out and the scan is clean.",
       out:"The alert reached 250 inboxes and not the one person who runs the old customer portal. The portal stays as it is, facing the internet, with a flaw the whole world read about last night.",fx:{trust:-6,risk:14,att:4},flag:true}],
     quip:{good:"An inventory with owners in it. I have waited years to stamp one.",part:"You asked the same scanner the same question twice. It was consistent.",bad:"\"Sent to the list.\" The four most dangerous words on this console."},
     rule:"You can only patch what you know you have. Keep an inventory that says which software each system runs and who owns it, send a critical alert to owners and not to a list, and check the patch on each system.",
     stat:"190 fines on the list are for outside attacks that got in through a missing basic, such as an update that was never installed. Median fine EUR 49,000, and 32 of them are of EUR 1m or more.",
     src:"Fines study guide, pattern 4.1. NIS2 Directive, Article 21(2)(e) and (i)",complaint:"a critical update that never reached the system that needed it",
     fact:"190 fines on the list are for outside attacks that got in through a missing basic. 32 of them are of EUR 1m or more.",
     hint:"Who exactly received that alert? And what does a clean scan tell you about a system the scanner has never heard of?",
     expert:"An alert sent to two hundred and fifty people is owned by nobody. Go by the cards: which systems run this software, and whose name is on each. The one without a name is the one to worry about.",
     manager:"I was told we patch within three days. Can anyone show me that we did, system by system? If not, I want a name and a time for each.",
     real:{org:"Equifax, United States, 2017",
      text:"A critical flaw in a web framework was made public on 7 March 2017, and the company was alerted the next day. One internet-facing system, a portal for consumer disputes, was not patched. Attackers took data for about 76 days. Nobody saw the traffic, because a certificate on the device that inspected it had expired; when it was replaced on 29 July 2017, suspicious traffic was seen at once.",
      src:"US House Committee on Oversight and Government Reform, December 2018; US Government Accountability Office, GAO-18-559",url:"https://www.gao.gov/assets/700/694347.pdf"}},
    {key:"link",short:"Identify",dshort:"Login needed: no",pattern:"Misconfiguration and public exposure",median:24050,title:"Change one digit",
     call:"A card is sticking out of the index. Somebody has written on it in pencil: \"try the next number\".",
     text:"A customer has phoned the front desk. The link in her quote email ends in a number. She changed two digits out of curiosity, and somebody else's policy documents opened: name, address, health questions, the lot. No login. The front desk has written it up as \"customer confused about website\" and filed it under feedback.",
     data:"Document links sent since the system went live: about 40,000. Login needed to open one: no. Numbers in the links: easy to guess. Log of who opened what: kept for 30 days.",
     options:[
      {grade:"good",label:"Treat the call as an incident now. Take the documents offline until every link needs a login, check the logs for what was opened, and record it as a possible breach.",
       out:"The links go dark within the hour and come back behind a login the next day. The logs show a handful of strangers' documents opened. It goes in the breach register, and the customer who phoned gets a thank-you.",fx:{trust:8,risk:-7}},
      {grade:"part",label:"Ask IT to make the numbers in the links longer and random.",
       out:"The links are harder to guess now. They still open without a login for anyone who has one, and forwarded emails carry them everywhere. Nobody has checked what was opened before today.",fx:{risk:6}},
      {grade:"bad",label:"Leave it under feedback. She had to change the link on purpose.",
       out:"So can anybody. The documents stay open to whoever tries the next number, for as long as the system runs, and the one person who told you was filed under feedback.",fx:{trust:-10,risk:12,att:8},flag:true}],
     quip:{good:"She phoned to tell you. You listened. The index nearly fell over.",part:"A longer number. The door is still open, but now it is a longer door.",bad:"\"Customer confused.\" She was the least confused person in the building."},
     rule:"A document with personal data needs a check of who is opening it, not an address that is hard to guess. Test what happens when a link is changed before a system goes live, and treat a report from outside as a possible incident.",
     stat:"132 fines on the list are for misconfiguration and public exposure. Median fine EUR 24,050, and 11 of them are of EUR 1m or more.",
     src:"Fines study guide, pattern 4.2. GDPR Articles 5(1)(f) and 32(1)",complaint:"customer documents that anyone could open by changing a number",
     fact:"132 fines on the list are for misconfiguration and public exposure. 11 of them are of EUR 1m or more.",
     hint:"What stood between a stranger and those documents? And what is a customer who phones to say so: confused, or your best alert of the year?",
     expert:"Nobody attacked anything here. The documents were simply open, and guessing a number is not breaking in. The file will ask how long, how many, and what you did on the day somebody told you.",
     manager:"How many customers could this touch, and since when? I need those two numbers today, and I need the documents closed before I have them.",
     real:{org:"Trygg-Hansa, Sweden, for a flaw at Moderna Försäkringar",
      text:"A link in an email led to a page of price quotes with links to insurance documents. Changing a few digits in a link opened other customers' documents, with no login: health information, financial details and personal identity numbers. Data of about 650,000 customers was exposed from October 2018 to February 2021. The Swedish authority found the flaw so basic that it should have been caught before the system went live, and fined the company SEK 35 million. The flaw was at Moderna Försäkringar, which merged into Trygg-Hansa in 2022.",
      src:"Integritetsskyddsmyndigheten (IMY), decision DI-2021-1905, 28 August 2023",url:"https://www.imy.se/en/news/administrative-fine-of-sek-35-million-against-trygg-hansa/"}}
  ]},
  {id:"marketing",prop:"planes",at:[19,11],who:"The tape deck",vars:[
    {key:"paper",short:"Recover",dshort:"Servers that still start: 0",pattern:"Business continuity",median:0,title:"Two weeks on paper",
     call:"The tape deck has stopped. So has everything else. That is rather the point.",
     text:"Every screen in the building went dark at eleven this morning. It is not ransom, it is wreckage: the machines will have to be rebuilt from nothing, and that takes days. Orders are still arriving by phone. The operations lead is at the tape deck: \"Tell customers we are closed until IT is back. We cannot work without the system.\"",
     data:"Servers that still start: 0. Days to rebuild, best guess: 14. Orders that arrive by phone each day: 300. Continuity plan for a total loss of IT: one page, never practised.",
     options:[
      {grade:"good",label:"Stay open by hand: paper order forms, a phone tree, and one list of what gets rebuilt first. Tell customers plainly what works and what does not.",
       out:"It is slow and it is ugly. Most of the orders still go out, written by hand and checked twice. IT rebuilds in the order the business needs, sign-in first, and customers know where they stand every day.",fx:{trust:8,risk:-6}},
      {grade:"part",label:"Close for three days and put every hand on the rebuild.",
       out:"Three days become six. The people sent to help IT cannot help IT, and the customers who phoned on day one have found someone who answered.",fx:{trust:-6,risk:4}},
      {grade:"bad",label:"Close until IT is back. Without the system there is no business.",
       out:"Two weeks of silence. The rebuild goes as fast as it would have gone anyway, the orders go elsewhere, and the one-page plan turns out to have been a wish.",fx:{trust:-14,risk:8,att:4},flag:true}],
     quip:{good:"Pen, paper and a phone tree. The 1990s send their regards, and the orders went out.",part:"Everyone helped IT. IT would like you to know how that went.",bad:"Closed until further notice. The notice was the customers leaving."},
     rule:"Plan for the day with no IT at all: which work can go on by hand, who decides what is rebuilt first, and how customers are told. Then practise it once before you need it. NIS2 lists business continuity, backup management, disaster recovery and crisis management among its minimum measures.",
     stat:"This card has no fine behind it. In the real case the cost was the company's own estimate: USD 200 to 300 million.",
     src:"NIS2 Directive, Article 21(2)(c). A.P. Moller - Maersk, Interim Report Q2 2017",complaint:"a business with no way to work when the screens went dark",
     fact:"NIS2 lists business continuity, backup management, disaster recovery and crisis management among its minimum measures.",
     hint:"Which of today's orders could be taken with a pen? And who decides what IT rebuilds first: IT, or the business?",
     expert:"The machines are gone, and no patch would have saved them this time. What is left to decide is whether the company stops with them. The files I keep say it need not.",
     manager:"I can live with slow. I cannot live with silent. What can we do by hand from tomorrow morning, and what do I tell customers tonight?",
     real:{org:"A.P. Moller - Maersk, Denmark, 2017",
      text:"On 27 June 2017 the shipping group was hit by malware that arrived through the update of a tax accounting program used in Ukraine. Its own report says that current patches and antivirus were no protection in this case. The attack was contained the next day, and the company estimated the cost at USD 200 to 300 million. Its chairman later said that 4,000 servers, 45,000 PCs and 2,500 applications were reinstalled in ten days, while the business ran by hand.",
      src:"A.P. Moller - Maersk, Interim Report Q2 2017; the chairman's remarks at the World Economic Forum, 24 January 2018, as reported",url:"https://investor.maersk.com/static-files/c95cbb9d-bc4d-4394-9664-67d5ba39e4e9"}},
    {key:"restore",short:"Recover",dshort:"Test restores, ever: 0",pattern:"Recovery",median:0,title:"Backed up, and then?",
     call:"The tape deck is humming. A green light says BACKUP OK. It has said so for nine years.",
     text:"The yearly report lies on the tape deck: every backup ran, every light is green. The storage lead wants it signed. You ask the dull question: when did we last restore something? He looks at the reels. \"Why would we? They all ran. And the old order system only runs on a server we cannot buy any more.\"",
     data:"Backups completed last year: 365 of 365. Test restores, ever: 0. Copies kept off the network: 0. Systems that only run on hardware no longer sold: 3.",
     options:[
      {grade:"good",label:"Do not sign yet. Restore one whole system onto clean machines this month, keep one copy where the network cannot reach it, and list the old systems that could not come back.",
       out:"The test restore takes four days instead of four hours, and the old order system does not come back at all. Now you know, in a quiet month, with nothing lost. The list of systems to replace has three names and a budget line.",fx:{trust:6,risk:-8}},
      {grade:"part",label:"Sign it, and ask for one file to be restored as a spot check.",
       out:"One file comes back in a minute. Whether the whole order system would come back, and onto what, is exactly as unknown as it was this morning.",fx:{risk:6}},
      {grade:"bad",label:"Sign it. 365 out of 365 is a perfect score.",
       out:"It is a perfect score for copying. On the day the copies are needed there is nothing clean to put them on, and three systems that no machine you can buy will run.",fx:{trust:-6,risk:14,att:4},flag:true}],
     quip:{good:"You asked for a restore. The tapes have not been this nervous in years.",part:"One file restored. The other nine million send their regards.",bad:"Green lights for nine years. Nobody ever asked what the green was for."},
     rule:"A backup counts on the day it is restored. Test a full restore onto clean machines, keep one copy that the network cannot reach, and know which old systems could not come back at all.",
     stat:"Old systems are a root cause in 12 of the 952 security and breach fines on the list. GDPR Article 32 names the ability to restore access to personal data in a timely manner after an incident.",
     src:"GDPR Article 32(1)(c). NIS2 Directive, Article 21(2)(c). Fines study guide, root causes of the security fines",complaint:"backups with nothing to restore them onto",
     fact:"GDPR Article 32 names the ability to restore access to personal data in a timely manner after an incident.",
     hint:"What do 365 green lights prove? And if every server were gone tomorrow, what would you put the copies on?",
     expert:"Copies are half of it. The other half is somewhere clean to put them, and systems that still run on something you can buy. The files are full of places that had the first half.",
     manager:"I have signed that report nine years running. Before I sign the tenth, show me one system that came back.",
     real:{org:"British Library, United Kingdom, 2023",
      text:"A ransomware attack became clear on 28 October 2023. The first unauthorised access that was detected was at a remote access server that had no multi-factor authentication. About 600 GB of data was copied and later published, and no ransom was paid. The Library had secure copies of all its digital collections but, by its own account, no workable infrastructure to restore them onto, and it says its old systems made the impact worse.",
      src:"British Library, \"Learning lessons from the cyber-attack\", 8 March 2024",url:"https://www.bl.uk/home/british-library-cyber-incident-review-8-march-2024.pdf"}}
  ]},
  {id:"camera",prop:"camera",at:[21,2],who:"The rulebook",vars:[
    {key:"supplier",short:"Govern",dshort:"Supplier logins with an owner: 3 of 14",pattern:"Outside attack through missing basics",median:49000,title:"A login for the supplier",
     call:"The lamp over the rulebook is on. Somebody wants a signature. Go and read first.",
     text:"The lamp over the rulebook swings round to you. Facilities has a new heating contractor, and the contractor wants a login to your network to send invoices and service reports. The form on the rulebook is already filled in: \"Standard network account, same as staff. Needed today.\"",
     data:"Supplier accounts on the network: 14. With a named owner inside the company: 3. With a second factor: 0. What this one needs to reach: the invoice portal.",
     options:[
      {grade:"good",label:"Give access to the invoice portal only, from a separate supplier zone, with a second factor, and write down who in the company owns the account.",
       out:"The contractor can send invoices and reach nothing else. The account has an owner, an end date and a second factor. If the contractor is ever broken into, the damage stops at the portal.",fx:{trust:6,risk:-7}},
      {grade:"part",label:"A standard account, but with a long password and a clause in the contract.",
       out:"The password is long and the clause is firm. The account still reaches everything a member of staff can reach, and a contract clause has never yet stopped a stolen login.",fx:{risk:6}},
      {grade:"bad",label:"Sign it. It is only invoices, and they need it today.",
       out:"The contractor now has the run of the staff network. Its own security is whatever a small heating firm can afford, and from today that is your security too.",fx:{trust:-6,risk:12,att:6},flag:true}],
     quip:{good:"A supplier with one door and a name on it. The rulebook purred.",part:"A stern clause. Attackers fear nothing more. Nothing, also, is what it stops.",bad:"You gave the heating firm the keys to everything. At least it will be warm."},
     rule:"A supplier gets the access the job needs and no more: its own zone, a second factor, a named owner on your side and an end date. Otherwise the supplier's weakest login is yours.",
     stat:"A supplier is a root cause in 39 of the 952 security and breach fines on the list, 17 of them outside attacks through a missing basic. The median of all 190 fines for such attacks is EUR 49,000.",
     src:"Fines study guide, pattern 4.1. NIS2 Directive, Article 21(2)(d), (i) and (j)",complaint:"a supplier login with the run of your network",
     fact:"A supplier is a root cause in 39 of the 952 security and breach fines on the list.",
     hint:"What does a heating contractor need to reach to send an invoice? And what else could that login reach?",
     expert:"Read the form before you sign it. A supplier needs one door, not the building: its own zone, a second factor, an owner on our side. When a supplier is broken into, the attacker arrives with a valid login.",
     manager:"Facilities needs the heating serviced this week, and the contractor needs to be paid. Neither of those needs a login to our whole network. Give me the smallest thing that works by Friday.",
     real:{org:"Target, United States, 2013",
      text:"Attackers got into the retailer's gateway server with credentials stolen from a third-party vendor, reached a customer service database and installed malware that captured card data: more than 41 million payment card accounts, and contact details of more than 60 million customers. The settlement with 47 states and the District of Columbia required the company, among other things, to separate its card data environment from the rest of its network and to use two-factor authentication for certain accounts.",
      src:"Attorneys general of 47 US states and the District of Columbia, settlement of 23 May 2017",url:"https://portal.ct.gov/ag/press-releases-archived/2017-press-releases/ag-jepsen-conn-leads-185m-settlement-with-target-corporation-over-2013-data-breach"}},
    {key:"bounty",short:"Govern",dshort:"Regulator's inquiry: open",pattern:"Breach notification",median:7500,title:"A bounty for silence",
     call:"The lamp over the rulebook is on, and somebody is whispering under it. Never a good sign.",
     text:"An email has arrived: \"We have your customer database. Pay us and it goes away.\" The security lead has checked, and it is true: an access key was left in source code. He has a plan, and he explains it under the lamp: pay them through the bug bounty programme, have them sign a non-disclosure agreement, and tell nobody. A regulator has been asking about your security for months.",
     data:"Records copied: all customers. Way in: an access key left in source code. Regulator's open inquiry into your security: yes, since last year. People told so far: 4.",
     options:[
      {grade:"good",label:"Stop the plan. Tell legal and privacy today, record the breach, and notify the regulator and the people affected as the law requires. Replace the key now.",
       out:"The key is dead within the hour and the breach is in the register. The notification goes in with what you know. It is an uncomfortable week, and it is the last uncomfortable week this breach causes.",fx:{trust:8,risk:-6,att:2}},
      {grade:"part",label:"Pay nothing and sign nothing, but keep it inside the security team until you know more.",
       out:"No money changes hands. No notification goes out either, and the regulator that is asking about your security hears nothing. Knowing more takes three weeks. The deadline took three days.",fx:{risk:6,att:8}},
      {grade:"bad",label:"Approve it. A bounty and an agreement, and the problem is gone.",
       out:"The intruders sign. The data is still copied, the regulator is still asking, and now there is a payment and a paper trail that call a theft \"research\". When it comes out, and it does, the breach is the smaller problem.",fx:{trust:-12,risk:8,att:14},flag:true}],
     quip:{good:"You told the people whose job it is to know. Radical.",part:"A secret kept by a whole security team. I give it a fortnight.",bad:"You bought silence. It comes with a receipt. Receipts talk."},
     rule:"A breach is recorded and reported, never bought off. Tell legal and privacy at once, notify the authority within 72 hours of becoming aware unless a risk to people is unlikely, and keep the record. A bounty rewards a finder who reports a weakness, not an intruder who took the data.",
     stat:"56 fines on the list are mainly for late or missing breach notification, and 83 more include it. Median fine EUR 7,500.",
     src:"Fines study guide, pattern 4.20. GDPR Article 33(1) and 33(5)",complaint:"a breach that was paid off and kept quiet",
     fact:"56 fines on the list are mainly for late or missing breach notification, and 83 more include it.",
     hint:"Who is asking about your security right now, and what would they call this plan? And does a signature un-copy a database?",
     expert:"A bounty is for somebody who finds a weakness and tells you. These people took the data and named a price. The law does not ask what you called the payment. It asks when you knew and whom you told.",
     manager:"I do not want to read about this in the papers. I want even less to read that we hid it. Who has to be told, and by when?",
     real:{org:"Uber, United States, 2016",
      text:"Intruders used an access key left in the company's source code to copy records of about 57 million users. The company paid them USD 100,000 through its bug bounty programme and had them sign non-disclosure agreements, while the Federal Trade Commission was investigating its security. The breach came out about a year later, under new management. The former security chief was convicted of obstructing the Commission's proceedings and of concealing a felony, and sentenced to three years' probation. The conviction was upheld on appeal, and in June 2026 the Supreme Court declined to review it.",
      src:"US Department of Justice, 5 October 2022 and 5 May 2023; Federal Trade Commission, 12 April 2018",url:"https://www.justice.gov/usao-ndca/pr/former-chief-security-officer-uber-convicted-federal-charges-covering-data-breach"}}
  ]}
  ],
  inspect:{prop:"envelope",at:[14,12],who:"The case folder",short:"Final report",dshort:"Due: this week",pattern:"Cooperating with the authority",median:2850,title:"The final report",chip:"The final report is due",
    call:"Incoming post. Stand clear. It is a case folder, and it is not thin.",
    lead:"A case folder the size of a tennis court lands on the console. The national response team that took your early warning last month wants the final report on that incident. ",
    clean:"It asks for three things: what happened, the likely root cause, and what you have changed since. The month for it ends this week.",
    asks:"It has also heard about ",wants:". It wants the report, with the evidence behind it, by the date.",
    data:"Final report: not started. Owner for contact with the response team: you. Things that went wrong today: {n}.",
    options:[
      {grade:"good",label:"Send the report by the date, complete and true, from the records you kept: the timeline, the likely root cause and every fix with its owner. If you need more time, ask before the date.",out:"",fx:{trust:4,att:-6}},
      {grade:"part",label:"Send a short report today from memory. Checking takes too long.",
       out:"Part of your timeline turns out to be wrong. The response team now doubts the rest of it too.",fx:{att:12}},
      {grade:"bad",label:"Ignore it. The incident is over.",
       out:"The incident might have ended as a closed file. The missing report is what keeps it open.",fx:{trust:-6,att:25}}],
    goodDirty:"You send the report on time and add, plainly, what went wrong today and what you have fixed since. An honest report counts in your favour. It does not undo the day.",
    goodClean:"You send the report with two days to spare: the timeline, the root cause and the fixes, each with an owner. There is nothing more to ask.",
    quip:{good:"On time, complete, true. In that order, all three.",part:"Fast and wrong. Half of that was a good idea.",bad:"Silence. The response team heard it loud and clear."},
    rule:"Under NIS2 a significant incident ends with a final report, not later than one month after the incident notification: a detailed description, the likely root cause, and the measures applied and under way. Keep the record as you go, name one owner for contact with the authority, and answer on time, completely and truthfully.",
    stat:"205 fines on the list are for not cooperating with the authority, and the share has doubled: 3.9% of cases in 2019 to 2021, 8.3% in 2024 to 2026. Median fine EUR 2,850.",
    src:"NIS2 Directive, Article 23(4)(d). Fines study guide, pattern 4.23",
    fact:"Under NIS2 the final report on a significant incident is due not later than one month after the incident notification.",
    hint:"What did you write down while it was happening? And what date is on that folder?",
    expert:"A final report is three things: what happened, why, and what is different now. Send only what the records show. If you need more time, ask before the date, not after it.",
    manager:"Whatever we send goes out under my name. Make sure every line of it is true."}
}
};
/* The visitor: once or twice a day somebody walks up with a message that is not what it says. Shared by the desk and the AI office;
   the Cyber bureau has its own six (PHISH.cyber). */
var PHISH={
  /* The impostor of the Cyber bureau: the same visitor in six disguises. The scenes are invented; the rule is the visitor's own. */
  cyber:{
   call:"Somebody is walking over. Very friendly. No badge. Hm.",pattern:"Impersonation",dshort:"Unverified visitor",
   rule:"Before you act on a request, be sure who is asking: check through a channel you already hold, never one the request gives you. Then report it at once through your organisation's incident-reporting channel. You do not need to be certain: when in doubt, report, and do not investigate alone.",
   stat:"88 fines on the list are for identity checks that let impostors in, with a median of EUR 70,000. 190 more are for outside attacks that got in through a missing basic.",
   src:"Fines study guide, patterns 4.1 and 4.6. Practical Privacy, situations 5 and 16",
   fact:"You do not need to be certain to report a suspicious request: when in doubt, report, and do not investigate alone.",
   partOut:"You said no and went back to work. Nobody else was warned, and the next person he asks may be in more of a hurry.",
   quip:{good:"Checked, refused, reported. The impostor has had better days.",part:"You said no. And the next desk he tries?",bad:"Friendly, urgent and wrong. The full set."},
   pool:[
   {key:"tailgate",claim:"A new colleague",title:"Hold the door?",
    text:"A friendly figure with a laptop bag and a coffee in each hand: \"First day! My badge is not ready yet. Could you let me into the server room corridor? IT said to ask anyone.\"",
    data:"Name on today's visitor list: none like it. Badge: none. New starters announced by IT this week: 0. Door asked for: the one with the servers behind it.",
    good:"Do not open the door. Walk the visitor to reception to be signed in, and tell security that somebody asked for that door.",
    goodOut:"Reception has never heard of a new starter. The visitor remembers an urgent call and leaves. Security checks the cameras and warns the other floors.",
    part:"Say no and go back to your desk.",
    bad:"Hold the door. Everyone has a first day.",
    badOut:"The first day lasts eleven minutes. That is how long it takes to plug a small box into a network socket behind the servers and walk out with both coffees.",
    hint:"Who told you that this person works here? The person?"},
   {key:"helpdesk",claim:"The help desk",title:"Read me the code",
    text:"A figure with a headset: \"Help desk. We are moving your account to the new sign-in system. You will get a six-digit code on your phone in a second. Just read it to me and you are done.\"",
    data:"Ticket for an account move: none. The help desk's rule on codes: it never asks for one. Sign-in attempt on your account right now: yes, from another country.",
    good:"Read out nothing. Say that you will call the help desk yourself on the number on the intranet, and report the request.",
    goodOut:"The real help desk knows of no such move. It blocks the sign-in attempt that was waiting for your code and warns everyone the same afternoon.",
    part:"Refuse and hang up.",
    bad:"Read out the code. It is the help desk.",
    badOut:"The code was the last thing between a stranger and your account. He already had the password. Now he has the session, and to every system it looks exactly like you.",
    hint:"Who started this conversation? And what is that code for?"},
   {key:"usb",claim:"A courier",title:"Found in the car park",
    text:"A figure in a courier jacket holds up a memory stick: \"This was lying in your car park. The label says Salaries Q4. Probably one of yours. Shall I leave it with you? Just plug it in and see whose it is.\"",
    data:"Label: Salaries Q4, handwritten. Memory sticks the company issues: none since 2022. Sticks found in the car park this week: 3, all with interesting labels.",
    good:"Take it, plug it into nothing, and hand it to security with a note of where it was found.",
    goodOut:"Security opens it on a machine built for the purpose. No salaries: one file that installs remote access the moment it runs. Three sticks, three labels, one author.",
    part:"Tell him to keep it and send him away.",
    partOut:"He leaves with the stick. There are two more in the car park, and nobody has been told to look out for them.",
    bad:"Plug it in and see whose it is.",
    badOut:"The file named Salaries opens a blank sheet and, behind it, a door. Your laptop now answers to somebody who never came nearer than the car park.",
    hint:"Why would a salary file be on a stick in a car park, with a label that makes you want to look?"},
   {key:"voice",claim:"The boss, by phone",title:"A transfer before five",
    text:"A figure holds out a phone. The voice is the finance director's, down to the cough: \"I am boarding. The supplier in Rotterdam must be paid before five or we lose the contract. The new account details are in your inbox. Do not hold this up with paperwork.\"",
    data:"Voice: sounds exactly right. Number calling: withheld. Bank details: new this morning. Payments process: two people, and a call back when details change.",
    good:"Pay nothing on this call. Follow the process: a second approver, and a call back to the supplier and to the director on numbers already on file. Report it.",
    goodOut:"The director is not boarding anything. The supplier's bank details have not changed in six years. Finance now has a story to tell at the next team meeting.",
    part:"Say that you will do it later, and leave it.",
    partOut:"You pay nothing. Nobody is warned either, and the same voice rings a colleague in accounts ten minutes later.",
    bad:"Make the transfer. It is the director, and there is no time.",
    badOut:"The voice was a copy. The money leaves at 16:52 and is moved on three times before the real director has landed anywhere.",
    hint:"What does the payments process say about new bank details? And who gains if you skip it?"},
   {key:"auditor",claim:"An auditor",title:"A list of accounts",
    text:"A figure with a clipboard and a lanyard: \"External audit. I need the list of administrator accounts and when their passwords were last changed. Today, please. Your manager has approved it, you can check with him later.\"",
    data:"Audit announced for this week: none. Lanyard: a firm you have not heard of. Asks for: every administrator account. Asks you to check: later.",
    good:"Hand over nothing. Ask for the engagement letter, check with your manager and the audit owner now, on your own channels, and report the visit.",
    goodOut:"There is no audit this week and no such firm on the supplier list. Security walks the visitor out and sends the description round.",
    part:"Tell him to come back tomorrow.",
    bad:"Print the list. Auditors are best kept happy.",
    badOut:"The list is the map every intruder wants: which accounts run everything, and which passwords are oldest. It leaves the building on a clipboard.",
    hint:"Check later, he said. What is wrong with now?"},
   {key:"sticker",claim:"A notice on the machine",title:"Scan for free coffee",
    text:"A figure in overalls is sticking a notice on the coffee machine: \"New! Staff rewards. Scan the code and sign in with your work account for free coffee all week.\" He smiles, offers you the first scan, and has more stickers in his bag.",
    data:"Notice from facilities about coffee rewards: none. Where the code leads: a sign-in page on a domain registered yesterday. Stickers already up: on 4 floors.",
    good:"Do not scan it. Tell facilities and security, and have the stickers taken down.",
    goodOut:"Facilities has no rewards scheme. Security finds the stickers on four floors and has the fake sign-in page blocked before lunch. Eleven people had scanned it, and none of their accounts was used.",
    part:"Do not scan it, and walk on.",
    bad:"Scan it and sign in. Free coffee is free coffee.",
    badOut:"The page looks like your sign-in page and passes your password straight on to the real one, so everything seems to work. The coffee, sadly, is not free.",
    hint:"Who put that there? And why does coffee need your work password?"}
   ]},
  call:"Somebody is walking over with a message for you. Very friendly. Hm.",
  rule:"Report phishing, suspicious links and suspicious logins at once through your organisation's incident-reporting channel. You do not need to be certain: when in doubt, report, and do not investigate alone.",
  stat:"The fines list does not count phishing as such. It counts what the attacker finds behind the click: 190 fines are for outside attacks that got in through a missing basic, such as an account with no second factor. Median fine EUR 49,000, and the share is growing: 2.8% of cases in 2019 to 2021, 9.7% in 2024 to 2026.",
  src:"Fines study guide, pattern 4.1. Practical Privacy, situations 5 and 16",
  fact:"You do not need to be certain to report a suspicious message: when in doubt, report, and do not investigate alone.",
  partOut:"It is gone from your inbox. Nobody else was warned, and the same message is sitting in fifty-nine other inboxes.",
  quip:{good:"Did not click. Did report. The attacker hates that.",part:"Deleted. And the next person who gets it?",bad:"And that, children, is how a friendly message gets expensive."},
  pool:[
   {key:"mailbox",claim:"IT support",title:"Your mailbox is full",
    text:"A cheerful figure with an \"IT support\" badge hands you a message: \"Your mailbox is 98% full. Sign in within 2 hours to keep receiving email.\" Underneath is a big button: KEEP MY MAILBOX.",
    data:"From: it-support at a helpdesk domain that is not your company's. Button leads to: a sign-in page on a third domain. Deadline: 2 hours. Your real mailbox: 31% full.",
    good:"Do not click. Report it through the incident channel so others are warned, and leave the message for IT to remove.",
    goodOut:"IT blocks the sender within minutes and warns everyone. Three colleagues had already opened it, and none of them signs in.",
    bad:"Sign in. Two hours is not long.",
    badOut:"The page looks exactly like your sign-in page. It now has your password, and within the hour your mailbox is sending the same message to everyone you know.",
    hint:"Who is asking, how fast do they want it, and where does that button really go?"},
   {key:"ceo",claim:"The CEO's assistant",title:"A quick favour for the CEO",
    text:"A smartly dressed figure hands you a note \"from the CEO\": \"I am in a board meeting and cannot talk. I need the full customer list for the investors, right now. Do not call, just reply to this message.\"",
    data:"From: the CEO's name, at a free webmail address. Replies go to: a different address again. Asks for: the whole customer list. Asks you not to: call.",
    good:"Send nothing and report the message. If the request has to be checked, security asks the CEO's office on a number the company already has.",
    goodOut:"Security asks the CEO's office, which has never heard of it. The report goes round before lunch, and the next person who gets the note recognises it.",
    partOut:"It is gone from your inbox. Nobody was warned, and the next person who gets the same note may not stop to think.",
    bad:"Reply with the customer list. It is the CEO, and it is urgent.",
    badOut:"The customer list is now with a stranger. That is a personal data breach, sent by you, with an attachment, and it has to be reported and assessed like any other.",
    hint:"Why would the one person who can call anyone ask you not to call?"},
   {key:"regulator",claim:"A courier from the authority",title:"Complaint against your company",
    text:"A figure in a courier's cap holds out a message with an official-looking crest: \"A complaint has been filed against your company. Open the attached file within 24 hours or a fine will be imposed.\" The attachment is called complaint_details.zip.",
    data:"From: a domain one letter away from the authority's real one. Attachment: a zip holding a program, not a document. Reference number of the complaint: none.",
    good:"Do not open it. Report it through the incident channel. If the authority has to be asked, that is done through the contact details the company already holds.",
    goodOut:"The authority confirms it sent nothing. A real letter from it may well reach you later today.",
    bad:"Open the attachment. A fine in 24 hours sounds serious.",
    badOut:"The file is not a complaint. It installs something that starts reading mailboxes, quietly, beginning with yours.",
    hint:"Who else could you ask whether this letter is real?"},
   {key:"invoice",claim:"A supplier",title:"Our bank details have changed",
    text:"A figure with a supplier's lanyard hands you a message: \"Please note our new bank account for all future payments. The attached invoice for EUR 18,400 is due today.\"",
    data:"From: the supplier's name at a look-alike domain, with rn where the m should be. New account: in another country. Phone number in the message: not the one in your supplier file.",
    good:"Pay nothing and report the message. If the change has to be checked, finance calls the supplier on the number already in your files.",
    goodOut:"The supplier has changed nothing. Finance blocks the account number, and the real invoice arrives next week for a third of the amount.",
    part:"Reply to the message and ask them to confirm the change.",
    partOut:"They confirm it, warmly and at once. You have asked the forger whether the signature is genuine.",
    bad:"Update the bank details and pay. It is due today.",
    badOut:"EUR 18,400 goes to an account that is emptied within the hour. The real supplier sends a reminder a month later.",
    hint:"If the bank details are fake, who will answer when you reply to that message?"},
   {key:"salary",claim:"HR",title:"Your new salary statement",
    text:"A figure with an \"HR\" folder hands you a message: \"The 2027 salary adjustments are ready. Sign in to view yours.\" The link says it leads to the intranet.",
    data:"From: an hr-portal domain registered three days ago. Link text: your intranet. Link target: somewhere else. Sent to: all 60 staff at the same minute.",
    good:"Do not sign in. Report it through the incident channel, and look for the real statement on the intranet you already use.",
    goodOut:"The report reaches IT before most people have opened the message. The real salary letters, it turns out, come in March.",
    bad:"Sign in. Everybody wants to know.",
    badOut:"Curiosity cost one password. By the afternoon your account has been used to send the same message to the whole company, this time from a real colleague.",
    hint:"Where does that link really go, whatever its text says?"}
  ]
};
/* The end of a day that the authority closes without measures: a hero and a badge. Invented, like the desk. */
var HERO={
  privacy:{name:"Super Privacy Hero",line:"You are the Super Privacy Hero",
    sub:"Cape on, file closed. The people behind the data never had to notice you.",
    clean:"Every call right, and nothing for the regulator to find. The cape suits you.",
    alt:"A caped hero with a square jaw and a padlock on the chest, drawn like a comic book cover, facing you."},
  ai:{name:"AI Hero",line:"You are the AI Hero",
    sub:"The night watch of the AI office. No rogue system gets past you.",
    clean:"Every call right. The night watch of the AI office, and no rogue system got past you.",
    alt:"A caped hero with red-tinted glasses and a node emblem on the chest, drawn like a comic book cover, facing you."},
  cyber:{name:"Cyber Defender",line:"You are the Cyber Defender",
    sub:"Half mortal, half firewall. Nothing got past the gate today.",
    clean:"Every call right. Half mortal, half firewall, and nothing got past the gate.",
    alt:"A caped figure with a copper braid, a wreath of light and a keyhole shield on the chest, drawn like a comic book cover, facing you."},
  locked:"Badge not earned today. Close the day without measures and the cape is yours.",
  spotless:"spotless day"
};
/* The badges in the bottom right corner (engine.js, "The badges of closed days"): what a medal says when it is pressed.
   And the one line Inka has for each of the two screens that answer to steps on their keys (engine.js, "The screens
   above the keys"). No rule and no figure here; the two lines are jokes. */
var SHELF={
  where:{privacy:"on the privacy desk",ai:"in the AI office",cyber:"in the Cyber bureau"},
  line:"{name}: earned {where} on {date}.",star:" The star is for a spotless day.",
  count:" {k} of 3 badges.",all:" That is all 3 badges."
};
var KEYS_SAID={
  privacy:"That is you on the laptop, in squares. Pixelated by default. I approve.",
  ai:"The workspace has drawn you in points and lines. It is very sure about your knees."
};
var RING_QUIPS={
  clock:["Ring ring. Mind your ankles, tiny cyclist coming through.","It is an alarm clock. It believes it is a bicycle. Let it dream."],
  deskphone:["Nobody picks up. At your size the receiver weighs more than you do.","Still ringing. Somebody tall will have to answer that."],
  mobile:["It rang. Somewhere a very large pocket is being patted.","Do not answer it. You would fall in."]
};
var SHARP_QUIPS={push:"On it goes. Now hold E and keep turning. Well, keep holding.",half:"Half a pencil. Sharp enough to sign anything. Keep going?",
  gone:"A whole pencil, gone. Data minimisation, applied to stationery.",back:"Out rolls the old one, in drops the new. The stationery budget has noticed."};
/* Anon, the llama that follows the player. Its lines are jokes; its facts repeat a figure or a date from the stat or rule
   of a card above and add nothing to it (the card is named after each one). Its hints are the cards' own hints. */
var LLAMA={
  name:"Anon",animal:"llama",sheds:"wool",young:"lamb", /* the words the knitter uses for it */
  /* In the AI office the llama is an electric sheep. Same animal, same facts and hints; its own name and lines. */
  sheep:{name:"Bit",
    hello:"Bzzt. I am Bit, the electric sheep. On the desk I am a llama. Stop, walk up to me and press E to pet me, and I will tell you what I know.",
    pet:["Bzzt. Petting registered. Petting appreciated.","Wool: synthetic. Affection: real.","That purring is a fan. It is a happy fan.","Yes, I dream. No, not of androids."]},
  /* In the Cyber bureau the animal is Patch, a small dragon. His facts repeat a figure or a rule from the bureau's cards. */
  dragon:{name:"Patch",
    hello:"Hrrm. I am Patch, the bureau dragon. I follow you. Stop, walk up to me and press E to pet me, and I will tell you what I know.",
    pet:["Prrr. That is a smoke ring. It means yes.","A dragon keeps a hoard. Mine is copies, and I keep them somewhere else.","Warm. I am always warm. It is the tail.","Report it and I will toast it. That is the deal."],
    fire:["Hrrm. Sorry. That was a sneeze. The sprinkler has it.","Toasted. The sprinkler disagrees, as usual.","It was only one sheet. There are more sheets.","I breathe fire. The console breathes water. We have an understanding."],
    toast:"Reported, so I toasted his note. That is the deal."},
  portal:{ai:"Through the portal and into the laptop. Whatever you left elsewhere is waiting as it was.",
    privacy:"Back on the desk. Gravity, coffee, paper. Whatever you left elsewhere is waiting as it was.",
    cyber:"Down the tube and out onto the console. Steel, lamps, paper. Whatever you left elsewhere is waiting as it was."},
  hello:"Hmm. I am Anon, the office llama. I follow you. Stop, walk up to me and press E to pet me, and I will tell you what I know.",
  about:"About \"{what}\":",
  pet:["Hmmm. Llamas hum when they are content. I am humming.","Yes. There. Pet me again and I will think of something useful.","Prrr. That is the spot.","Soft, warm, and in nobody's database. That is me."],
  facts:{
   privacy:[
    "The list behind this desk holds 3,461 GDPR fines. Hmm. That is a lot of letters.",                                              /* the start card */
    "Video surveillance is the largest pattern on the list: 438 fines. Most are small. The median is EUR 1,250.",                     /* scope */
    "56 of the 121 fines for insiders browsing records went to the employee personally.",                                             /* neighbour */
    "Only 29 fines on the list are mainly for cookies and tracking, but all nine of EUR 1m or more were imposed in France.",          /* banner */
    "In November 2026 Italy fined an app operator EUR 805m for reading photo galleries without consent.",                             /* banner */
    "Identity checks that let impostors in: 88 fines on the list. Median EUR 70,000, far above most patterns.",                       /* impostor */
    "Fines for not cooperating with the authority doubled their share: 3.9% of cases in 2019 to 2021, 8.3% in 2024 to 2026.",        /* inspect */
    "Italy, 2024: an email to hundreds of users of a diabetes app, every address visible. EUR 300,000 in all.",                      /* toline */
    "Austria, 2021: a spreadsheet with 5,971 customers attached by mistake. Fined EUR 4m, cut by a court to EUR 50,000 in 2024.",    /* attachment */
    "Marketing without consent: 264 fines on the list. A vendor or partner is a root cause in 46 of them.",                          /* calls */
    "190 fines on the list are for outside attacks that got in through a missing basic, such as an account with no second factor.",  /* phishing */
    "Outside attacks were 2.8% of the cases in 2019 to 2021 and 9.7% in 2024 to 2026.",                                              /* phishing */
    "Sensitive data: 137 fines on the list, 29 of them about biometrics. Median EUR 25,000.",                                        /* fingers */
    "Rights requests: 261 fines with a mishandled request as the main failure. 173 of them concern access.",                         /* latecopy */
    "56 fines on the list are mainly for late or missing breach notification, and 83 more include it. Median EUR 7,500."            /* breach */
   ],
   ai:[
    "Inferring emotions at work is prohibited, and has been since 2 February 2025. Exposure: up to 7% of global annual turnover.",   /* emotion */
    "The AI literacy duty has applied since 2 February 2025: measures to support it, with no fixed level for each person.",          /* paste */
    "The Article 50 transparency obligations have applied since 2 August 2026.",                                                     /* chatbot, ceo */
    "Recruitment and hiring tools are on the high-risk list. The duties for those systems apply from 2 December 2027.",              /* ranking */
    "Every member state had to designate at least one market surveillance authority by 2 August 2025.",                              /* the letter */
    "Market surveillance authorities have had their enforcement powers since 2 August 2026. Hmm. They can ask you things."           /* the letter */
   ]
   ,cyber:[
    "The bureau's cards rest on 952 security and breach fines, out of the 3,461 on the list. Hrrm. I counted twice.",              /* the start card */
    "190 fines on the list are for outside attacks that got in through a missing basic. 32 of them are of EUR 1m or more.",        /* patch */
    "Outside attacks through a missing basic were 2.8% of the fines in 2019 to 2021 and 9.7% in 2024 to 2026.",                    /* portal */
    "Identity checks that let impostors in: 88 fines on the list, with a median of EUR 70,000.",                                   /* caller */
    "A supplier is a root cause in 39 of the 952 security and breach fines on the list.",                                          /* supplier */
    "Warnings that were ignored are a root cause in 20 of the 952 security and breach fines on the list.",                         /* alarm */
    "132 fines on the list are for misconfiguration and public exposure. 11 of them are of EUR 1m or more.",                       /* link */
    "NIS2: an early warning within 24 hours of becoming aware of a significant incident.",                                         /* threats */
    "NIS2: the final report is due not later than one month after the incident notification.",                                     /* the final report */
    "A breach notification may be sent in phases: what you know within 72 hours, and the rest as you find it.",                    /* clock */
    "56 fines on the list are mainly for late or missing breach notification, and 83 more include it.",                            /* bounty, clock */
    "Old systems are a root cause in 12 of the 952 security and breach fines on the list."                                         /* restore */
   ]
  }
};
var NEXT_NONE=["Nothing is waiting yet. Give it a second.","Nothing left to fly to. Enjoy the desk."];
var FACT_NONE=["Nothing is waiting right now. Ask me again when something blinks.","No open situation, no fact. I only stamp what is on the desk."];
var GRADE_LABEL={good:"Handled",part:"Half fixed",bad:"Went wrong",missed:"Missed"};
/* A second try at an answer that was not the best one (engine.js, "A second try"). It is a rehearsal, and these lines say so:
   the day keeps the first answer. No rule and no figure here. The last line is Inka's, and a joke. */
var REDO={
  one:"Redo this one",again:"Try again",next:"Next one",back:"Back to the day's end",
  eyebrow:"second try",was:"Your first answer:",tag:"second try: ",
  note:"A second try. The day keeps your first answer ({first}): the meters and the day's result do not change.",
  ask1:"1 answer was not the best one. You can take it again. It is a rehearsal: you see what the better answer does, and the day's result stays as it is.",
  askN:"{n} answers were not the best ones. You can take them again. It is a rehearsal: you see what the better answers do, and the day's result stays as it is.",
  btn1:"Redo that answer",btnN:"Redo the {n} answers",
  some:"Second try: {k} of {n} handled.",left1:"Redo the one that is left",leftN:"Redo the {m} that are left",
  all1:"Second try: handled. With that answer the authority would have closed the file. The day's result above stays: it was earned with the first answer.",
  allN:"Second try: all {n} handled. With these answers the authority would have closed the file. The day's result above stays: it was earned with the first answers.",
  quip:"Second time lucky. I have stamped \"corrected\" beside it. The first stamp stays where it is. I do not unstamp."
};
/* Pacing. TIMED=false: a situation waits until the player walks up to it, nothing is ever missed, and the day clock
   moves with progress. With TIMED=true each situation gets a countdown again. */
var TIMED=false,LIMIT=24;
var NUDGES=["No rush. It is still waiting for you.","Take your time. Privacy problems are patient. Sadly.","Still there. Still blinking. Whenever you are ready.","Enjoy the desk. The paperwork is not going anywhere."];
var SIP_QUIPS=["That mug is four times your height. Respect.","Careful. At your size that is roughly forty espressos.","You are vibrating slightly. It suits you.","Last drops. Make them count."];
var MISSED_QUIP="Small legs. I know. Run anyway.";

/* The pets a player can choose in place of the animal of each place (the Pet button, P, or the row on the start card). A
   chosen pet goes along to all three places and says the hints and facts of Anon. What is its own is here: a name, a
   greeting, what it says when it is petted and what colleagues say about it. All of it is jokes: nothing here is a rule,
   a figure or a hint. animal: the word for it. sheds: what the knitter collects from it. young: what joins it in the AI
   office. */
var PETS={
  parrot:{name:"Echo",animal:"parrot",sheds:"fluff",young:"chick",
    hello:"Hello. Hello. I am Echo, the office parrot. I follow you. Stop, walk up to me and press E to pet me, and I will tell you what I know.",
    pet:["Pretty bird. Pretty bird. I said it first.","I repeat everything I hear. So in meetings I hear nothing.","Echo keeps a secret. Echo keeps a secret. Oh.","The head, please. Scratch the head, please."],
    ask:["What a parrot! Can I pet it? Can I pet it?","Nice parrot. Does it talk?"],
    petted:["It said thank you. Twice.","So soft. And so well informed."]},
  penguin:{name:"Ping",animal:"penguin",sheds:"down",young:"chick",
    hello:"Ping. I am Ping, the office penguin. I follow you, at a waddle. Stop, walk up to me and press E to pet me, and I will tell you what I know.",
    pet:["Ping. Reply received. Thank you.","I am dressed for a meeting at all times.","Cold feet? Never. These are the feet.","Pet me again. I answer in under a second."],
    ask:["A penguin! Can I pet it?","Smart suit, that penguin. May I?"],
    petted:["It answered at once. Ping.","Cool. Properly cool."]},
  redpanda:{name:"Cookie",animal:"red panda",sheds:"fur",young:"cub",
    hello:"Hi. I am Cookie, the office red panda. I follow you. Stop, walk up to me and press E to pet me, and I will tell you what I know.",
    pet:["I am Cookie. I am strictly necessary.","Accept me or reject me. I am just as soft either way.","The tail is for balance. And for showing off.","Mmm. Pet me again and I will remember your choice."],
    ask:["Is that a red panda? Can I pet it?","What a tail. May I pet it?"],
    petted:["Softest thing in the building.","I accept. I accept all of it."]},
  capybara:{name:"Cache",animal:"capybara",sheds:"fur",young:"pup",
    hello:"Hm. I am Cache, the office capybara. I follow you, calmly. Stop, walk up to me and press E to pet me, and I will tell you what I know.",
    pet:["Hm. Nice. I will keep that for later.","I am calm. I am always calm. It is the orange.","Everyone gets along with a capybara. It is in the minutes.","Pet stored. I will not keep it longer than I need it."],
    ask:["A capybara. So calm. Can I pet it?","Is that an orange on its head? May I pet it?"],
    petted:["I feel calmer already.","It did not even blink."]},
  hedgehog:{name:"Hash",animal:"hedgehog",sheds:"fluff",young:"hoglet",
    hello:"Snf. I am Hash, the office hedgehog. I follow you. Stop, walk up to me and press E to pet me, with the spines and not against them, and I will tell you what I know.",
    pet:["Snf. With the spines. Yes. Like that.","I am Hash. I only go one way.","Prickly outside, soft underneath. Do not tell anyone.","Snf snf. Ask me for my password and I roll into a ball."],
    ask:["A hedgehog! Can I pet it? Carefully?","So small. Does it prick?"],
    petted:["Not prickly at all, if you go the right way.","It sniffed my hand. I am honoured."]},
  otter:{name:"Token",animal:"otter",sheds:"fur",young:"pup",
    hello:"Eep. I am Token, the office otter. I follow you, and I bring my pebble. Stop, walk up to me and press E to pet me, and I will tell you what I know.",
    pet:["Eep. This is my pebble. There is only one, and it is mine.","I keep it in a pocket under my arm. Otters have those.","You may pet me. You may not hold the pebble.","Eep eep. One otter, one pebble. It never leaves my paws."],
    ask:["An otter! Can I pet it?","What is it holding? May I pet it?"],
    petted:["It showed me the pebble. Only showed.","Sleek. Very sleek."]}
};
var PET_ORDER=["parrot","penguin","redpanda","capybara","hedgehog","otter"];
/* the words of the choice itself */
var PET_UI={row:"Your pet:",eyebrow:"Company",title:"Who comes along?",
  intro:"Whoever you choose goes with you to all three places and knows the same hints and facts. You can change your mind at any time.",
  place:"Anon, Bit and Patch",placeShort:"Anon, Bit, Patch",placeSub:"the animal of each place: a llama, an electric sheep and a dragon",
  now:"With you now",stay:"Keep it as it is"};

/* A day: one situation drawn for every slot of the chosen desk. */
var level="privacy",picks={},SITS={},SIX=[],ORDER=[];
/* Life around the player: colleagues who walk by, the knitter on the privacy desk, the lambs in the AI office. It is small
   talk and decoration. Nothing here is a rule, a figure or a hint, and nothing here is on a card. */
var LIFE={
  footer:"A colleague: ",
  hello:{all:["You can do it!","Privacy is important.","How do you do?","Did you try the coffee?","Keep going. You are doing fine.","Good luck with the next one."],
    privacy:["Six things on one desk. Rather you than me."],
    ai:["I asked the chatbot. It said to ask you."],
    cyber:["Quiet shift so far. Do not say that out loud."]},
  pet:{privacy:["Ohh, nice llama. Can I pet it?","What a llama. May I pet it?"],
    ai:["Cool sheep. Does it do \"bip bop\"?","Nice sheep. Does it beep if I pet it?"],
    cyber:["Cool, fearless dragon you have. Can I pet it?","A dragon! Does it mind a pat?"]},
  petted:{privacy:["So soft. Thank you.","Best llama on this desk."],
    ai:["It does! Bip bop.","It beeped. I am keeping that."],
    cyber:["Warm. Very warm.","It purrs. Like a small server."]},
  /* in the Cyber bureau Patch wants to know who is walking about, and a colleague has a badge to show */
  ask:["Are you an impostor?","Are you trying to hack us?","Who are you?","Show me your badge.","What is your name?","Where do you work? Which department?"],
  badge:["No. Here is my badge. Finance.","Only the coffee machine. Facilities, see the badge.","Legal. It says so on my badge.","Here it is. My badge, my photo.","It is on my badge. Have a look.","Payroll, second floor. See the badge?"], /* the answer to the question with the same number */
  knitter:{name:"Knitter",says:"The knitter: ",
    /* {name}, {animal}, {Animal}, {sheds} and {Sheds} stand for whoever is with the player: Anon the llama and its wool, or a chosen pet */
    none:"I am waiting for {sheds}. Your {animal} sheds, you know, and I pick it up.",
    scarf:"A scarf is on the needles. Handle three or four of those things on your desk and it will be done.",
    more:"Gloves next, and a cap by the end of your day. {Sheds} permitting.",
    done:"All knitted. The {sheds} is gone, and so is my afternoon.",
    made:["One scarf. {Animal}-sized.","Gloves. Mind the thumbs.","A cap. With a bobble."],
    say:["The knitter has left a scarf by the plant. It is made of {name}, more or less.","Gloves, by the plant. Knitted from what your {animal} left lying about.","And a cap. That is the whole set, and the day is nearly done."],
    worn:["{name} is wearing the scarf. {name} is very pleased with {name}.","Gloves on. You can no longer feel the keys, but you look warm.","Cap on. The bobble is not up for discussion."]},
  lambs:["A lamb! Three things done, and Bit has company.","A second lamb. They run on excitement and a very small battery.","Three lambs. That is a flock, and you have done all six."],
  /* the same three moments with a chosen pet: small ones of its kind */
  young:["A {young}! Three things done, and {name} has company.","A second {young}. They run on excitement and very little sleep.","Three of them. That is a crowd, and you have done all six."]
};
function npcName(who){if(who==="knitter")return level==="privacy"?LIFE.knitter.name:"";return (NPCS[who]&&LEVELS[level][who])||(NPCS[who]?NPCS[who]["name"]:"")||"";} /* a place may give the expert or the manager its own title */
function buildDay(lv,pk){
  if(typeof document!=="undefined"&&document.body)document.body.classList.toggle("ai",lv==="ai");document.body.classList.toggle("cyber",lv==="cyber");
  var L=LEVELS[lv]||LEVELS.privacy;level=LEVELS[lv]?lv:"privacy";picks={};SITS={};SIX=[];
  L.slots.forEach(function(sl){
    var i=pk&&pk[sl.id]|0;if(i<0||i>=sl.vars.length)i=0;
    var v=sl.vars[i],s={},k;for(k in v)s[k]=v[k];
    s.prop=sl.prop;s.at=sl.at;s.who=v.who||sl.who;s.limit=LIMIT;
    picks[sl.id]=i;SITS[sl.id]=s;SIX.push(sl.id);
  });
  ORDER=SIX.concat(["inspect"]);
  var ph=(pk&&pk._p&&pk._p.length===2)?pk._p:[0,1];picks._p=[ph[0]|0,ph[1]|0];
  var PH=(level==="cyber"&&PHISH.cyber)?PHISH.cyber:PHISH; /* the bureau's visitor is the impostor */
  picks._p.forEach(function(pi,n){
    var q=PH.pool[pi]||PH.pool[0];
    SITS["phish"+(n+1)]={key:q.key,phish:true,who:"\""+q.claim+"\"",claim:q.claim,short:q.claim,dshort:PH.dshort||"Unverified sender",pattern:PH.pattern||"Phishing",median:0,title:q.title,
      call:PH.call,text:q.text,data:q.data,hint:q.hint,fact:PH.fact,at:[10,7],limit:LIMIT,quip:PH.quip,rule:PH.rule,stat:PH.stat,src:PH.src,
      options:[
        {grade:"good",label:q.good,out:q.goodOut,fx:{trust:5,risk:-5}},
        {grade:"part",label:q.part||"Delete it and get on with your day.",out:q.partOut||PH.partOut,fx:{risk:5}},
        {grade:"bad",label:q.bad,out:q.badOut,fx:{trust:-8,risk:13,att:4},storm:true}]};
  });
  var I=L.inspect,ins={},k2;for(k2 in I)ins[k2]=I[k2];ins.limit=LIMIT+12;ins.text="";SITS.inspect=ins;
  if(L.breach){
    var B=L.breach,src=null;SIX.forEach(function(id){if(SITS[id].breach)src=SITS[id].breach;});
    if(src){
      var b={},k3;for(k3 in B)b[k3]=B[k3];b.limit=LIMIT+2;b.from=src;
      b.options=[
        {grade:"good",label:"Record it in the breach register, assess the risk to "+src.who+" today, notify the authority within 72 hours with what you know, and tell the people affected if the risk to them is high.",out:src.out,fx:{trust:8,risk:-6,att:2}},
        {grade:"bad",label:B.late.label,out:B.late.out,fx:{trust:-6,att:16},flag:true},
        {grade:"bad",label:src.shrug,out:src.never+" A customer complains, and the authority finds no notification and no entry in any register.",fx:{trust:-8,risk:8,att:20},flag:true}];
      SITS.breach=b;
    }
  }
  /* The order of the choices is drawn anew for every day, so that the first one is not always the best one. */
  Object.keys(SITS).forEach(function(id){
    var o=SITS[id].options.slice(),i,j,t;
    for(i=o.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=o[i];o[i]=o[j];o[j]=t;}
    SITS[id].options=o;
  });
}
/* Draw this day's situations: the ones played least on this device come first, so two days in a row differ. */
function drawPicks(lv,seen){
  var pk={},L=LEVELS[lv];seen=seen||{};
  L.slots.forEach(function(sl){
    var best=[],low=1e9;
    sl.vars.forEach(function(v,i){var n=seen[lv+"."+v.key]|0;if(n<low){low=n;best=[i];}else if(n===low)best.push(i);});
    pk[sl.id]=best[Math.floor(Math.random()*best.length)];
  });
  var n=((lv==="cyber"&&PHISH.cyber)?PHISH.cyber:PHISH).pool.length,a=Math.floor(Math.random()*n),b=(a+1+Math.floor(Math.random()*(n-1)))%n;pk._p=[a,b];
  return pk;
}
/* ---------- The desk ---------- */
var T=48,COLS=26,ROWS=16,W=COLS*T,H=ROWS*T;
var SOLIDS=[ /* c, r, w, h in tiles */
  [2,2,3,2],   /* intercom */
  [6,1,1,1],   /* service bell */
  [8,1,2,3],   /* phone */
  [13,1,6,2],  /* laptop screen (the keyboard deck below it is walkable) */
  [20,4,1,2],  /* mouse */
  [22,1,2,2],  /* camera */
  [22,5,2,2],  /* mug */
  [8,7,1,1],   /* Inka */
  [11,8,2,2],  /* alarm clock */
  [15,8,4,1],  /* pencil */
  [3,10,3,3],  /* tablet */
  [8,12,3,1],  /* stapler */
  [20,10,3,2], /* launch ramp */
  [23,13,2,2]  /* plant */
];
var solid=new Uint8Array(COLS*ROWS);
(function(){
  for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++)if(r===0||c===0||r===ROWS-1||c===COLS-1)solid[r*COLS+c]=1;
  SOLIDS.forEach(function(f){for(var r=f[1];r<f[1]+f[3];r++)for(var c=f[0];c<f[0]+f[2];c++)solid[r*COLS+c]=1;});
})();

/* ---------- State ---------- */
var $=function(id){return document.getElementById(id);};
var canvas=$('c'),ctx=canvas.getContext('2d'),overlay=$('overlay'),card=$('card'),tasksEl=$('tasks'),hintEl=$('hint'),footEl=$('foot'),HINT_HTML=footEl.innerHTML;
var reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var state='start',clock=0,meters,flags,active,queue,log,parts,player,keys={},target=null,path=null,dialog=null,awareAt='';
var view={s:1,ox:0,oy:0,cw:0,ch:0,dpr:1,init:false},tAnim=0,lastChip='',shake=0,flip=0,flipTo=0,MODE='desk',NEON='#3df2ff';
var env=null,inkaHop=0,toastT=0,dustT=0,pending=null,hints=0,paused=false,saveT=0,readOn=false;
var advice={expert:{},manager:{}},coffee=5,caf=0,refillT=0,sips=0,bellT=0,rings=0,nearAct=null,actLabel='';
var SHARP_HOME=15*T+230,SHARP_Y=8*T+24,bikes=0,clockT=0,phoneRings=0,phoneT=0,mobRings=0,factN=0,pencil=1,idleSharp=0,roll=null,dropT=0,bounceT=0,sharp={on:false,x:SHARP_HOME},actHeld=false,grindT=0,sharpSaid=0,sharpHold=false,bounceI=-1,footFace=false;
var auto=null,autoLast='',nextShown=null; /* the flight the Next button started, and where it last went */
var stash={},PORTAL={x:1.900*T,y:7.500*T}; /* the day that waits on the other side of the portal, by place; where the portal is */
var llama={x:0,y:0,dir:1,step:0,moving:false,pts:[],rt:0,pet:0,pets:0,z:0,vz:0,hopT:0,talk:0,factT:40,factN:0,hintN:0,hi:false};
var visitor=null,phishPlan=[],phishDone=0,phishCool=0;
var playT=0,clips=[],kickT=0,planesT=0,pushes=0,bites=0,cookieT=0,mouseT=0,clicks=0,masked=false,maskSaid=false;

var INKA_SVG='<svg viewBox="0 0 54 62" width="100%" height="100%" aria-hidden="true"><ellipse cx="27" cy="58" rx="20" ry="3.500" fill="rgba(59,36,24,.25)"/><circle cx="27" cy="11" r="9" fill="#ef6a4c" stroke="#3b2418" stroke-width="3"/><rect x="22" y="18" width="10" height="9" fill="#b5482f" stroke="#3b2418" stroke-width="3"/><rect x="8" y="25" width="38" height="24" rx="8" fill="#f2b632" stroke="#3b2418" stroke-width="3"/><rect x="5" y="46" width="44" height="10" rx="4" fill="#2b2540" stroke="#3b2418" stroke-width="3"/><circle cx="20" cy="35" r="4.500" fill="#fff" stroke="#3b2418" stroke-width="2"/><circle cx="34" cy="35" r="4.500" fill="#fff" stroke="#3b2418" stroke-width="2"/><circle cx="21" cy="36" r="1.900" fill="#3b2418"/><circle cx="35" cy="36" r="1.900" fill="#3b2418"/><path d="M22 43q5 3 10 0" fill="none" stroke="#3b2418" stroke-width="2.200" stroke-linecap="round"/></svg>';
var FACES={
  expert:'<svg viewBox="0 0 54 62" width="100%" height="100%" aria-hidden="true"><path d="M6 60q0-18 21-18t21 18z" fill="#23232b" stroke="#3b2418" stroke-width="3" stroke-linejoin="round"/><path d="M16 45l5-9 6 9zM38 45l-5-9-6 9z" fill="#34343f" stroke="#3b2418" stroke-width="2.200" stroke-linejoin="round"/><path d="M19 40q8 5 16 0l2 5q-10 6-20 0z" fill="#ef6a4c" stroke="#3b2418" stroke-width="2.200" stroke-linejoin="round"/><path d="M35 44l9 10-6 2-6-9z" fill="#ef6a4c" stroke="#3b2418" stroke-width="2.200" stroke-linejoin="round"/><circle cx="27" cy="25" r="14" fill="#e9b98d" stroke="#3b2418" stroke-width="3"/><path d="M12 27q-3-19 15-19 13 0 15 11-6-5-13-4-4 9-12 9-1 5-5 3z" fill="#1d1b26" stroke="#3b2418" stroke-width="2.500" stroke-linejoin="round"/><path d="M20 10q-4 7-3 14" fill="none" stroke="#f4f1ea" stroke-width="2.600" stroke-linecap="round"/><circle cx="22.500" cy="28.500" r="4.300" fill="#2b2540" stroke="#3b2418" stroke-width="1.800"/><circle cx="33.500" cy="28.500" r="4.300" fill="#2b2540" stroke="#3b2418" stroke-width="1.800"/><path d="M26.800 28h2.400" stroke="#3b2418" stroke-width="1.800"/><path d="M20.800 27.200l2-1.400M31.800 27.200l2-1.400" stroke="#7fd6d0" stroke-width="1.300" stroke-linecap="round"/><path d="M24 35.500q4 1.500 8-1.500" fill="none" stroke="#3b2418" stroke-width="2" stroke-linecap="round"/></svg>',
  manager:'<svg viewBox="0 0 54 62" width="100%" height="100%" aria-hidden="true"><path d="M7 60q0-19 20-19t20 19z" fill="#2b3a67" stroke="#3b2418" stroke-width="3" stroke-linejoin="round"/><path d="M27 42l-4 5 4 12 4-12z" fill="#ef6a4c" stroke="#3b2418" stroke-width="2" stroke-linejoin="round"/><circle cx="27" cy="24" r="14" fill="#c9825b" stroke="#3b2418" stroke-width="3"/><path d="M13 23q0-14 14-14t14 14q-3-6-7-7-8 3-15 1-4 1-6 6z" fill="#2a1d14" stroke="#3b2418" stroke-width="2.500" stroke-linejoin="round"/><circle cx="21.500" cy="26" r="1.800" fill="#3b2418"/><circle cx="32.500" cy="26" r="1.800" fill="#3b2418"/><path d="M22 33h10" stroke="#3b2418" stroke-width="2.200" stroke-linecap="round"/></svg>'
};
var LLAMA_SVG='<svg viewBox="0 0 54 62" width="100%" height="100%" aria-hidden="true"><ellipse cx="27" cy="58" rx="18" ry="3.500" fill="rgba(59,36,24,.25)"/>'
  +'<path d="M15 21 L11 4 L23 14 Z M39 21 L43 4 L31 14 Z" fill="#f3dcb4" stroke="#3b2418" stroke-width="2.600" stroke-linejoin="round"/>'
  +'<rect x="17" y="38" width="20" height="20" rx="8" fill="#fff7e6" stroke="#3b2418" stroke-width="2.800"/>'
  +'<ellipse cx="27" cy="29" rx="15" ry="15.500" fill="#fff7e6" stroke="#3b2418" stroke-width="2.800"/>'
  +'<g fill="#fff7e6" stroke="#3b2418" stroke-width="2.400"><circle cx="20" cy="15" r="5.500"/><circle cx="34" cy="15" r="5.500"/><circle cx="27" cy="12.500" r="6.500"/></g><ellipse cx="27" cy="17" rx="10" ry="4" fill="#fff7e6"/>'
  +'<ellipse cx="27" cy="36" rx="8.500" ry="6.500" fill="#f3dcb4" stroke="#3b2418" stroke-width="2.400"/>'
  +'<circle cx="20.500" cy="27" r="2.300" fill="#3b2418"/><circle cx="33.500" cy="27" r="2.300" fill="#3b2418"/><circle cx="16" cy="32" r="2.600" fill="#ff9ec2" opacity=".6"/><circle cx="38" cy="32" r="2.600" fill="#ff9ec2" opacity=".6"/>'
  +'<path d="M24.500 34 L27 36 L29.500 34 M27 36 v3" fill="none" stroke="#3b2418" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var SHEEP_SVG='<svg viewBox="0 0 54 62" width="100%" height="100%" aria-hidden="true"><ellipse cx="27" cy="58" rx="18" ry="3.500" fill="rgba(59,36,24,.25)"/>'
  +'<path d="M8 33 C7 6 47 6 46 33" fill="none" stroke="#0b1120" stroke-width="6.500" stroke-linecap="round"/><path d="M8 33 C7 6 47 6 46 33" fill="none" stroke="#5b6fb5" stroke-width="3.400" stroke-linecap="round"/>'
  +'<g fill="#eef2fb" stroke="#0b1120" stroke-width="2.400"><circle cx="14" cy="21" r="7.500"/><circle cx="40" cy="21" r="7.500"/><circle cx="27" cy="15" r="9"/><circle cx="12" cy="42" r="7"/><circle cx="42" cy="42" r="7"/><circle cx="19" cy="49" r="7"/><circle cx="35" cy="49" r="7"/><circle cx="27" cy="51" r="7"/></g>'
  +'<ellipse cx="27" cy="35" rx="15.500" ry="15.500" fill="#eef2fb"/>'
  +'<ellipse cx="27" cy="36" rx="12.500" ry="12" fill="#f6dfc0" stroke="#0b1120" stroke-width="2.400"/>'
  +'<g fill="#eef2fb" stroke="#0b1120" stroke-width="2.200"><circle cx="19.500" cy="25.500" r="5"/><circle cx="34.500" cy="25.500" r="5"/><circle cx="27" cy="24" r="5.600"/></g><ellipse cx="27" cy="23" rx="11" ry="4" fill="#eef2fb"/>'
  +'<rect x="16" y="14.500" width="22" height="7" rx="3.500" fill="#7ee7dd" stroke="#0b1120" stroke-width="2.200" transform="rotate(-5 27 18)"/><path d="M20.500 17.500 h6" fill="none" stroke="#eafffb" stroke-width="1.600" stroke-linecap="round" transform="rotate(-5 27 18)"/>'
  +'<ellipse cx="8" cy="35" rx="4.800" ry="7" fill="#5ad1c5" stroke="#0b1120" stroke-width="2.400"/><ellipse cx="46" cy="35" rx="4.800" ry="7" fill="#5ad1c5" stroke="#0b1120" stroke-width="2.400"/><circle cx="46" cy="35" r="1.800" fill="#eafffb"/>'
  +'<path d="M46 42 C46 49 40 50 35 47.500" fill="none" stroke="#0b1120" stroke-width="2" stroke-linecap="round"/><circle cx="34.500" cy="47.300" r="2.100" fill="#0b1120"/>'
  +'<circle cx="21.500" cy="35" r="2.900" fill="#0b1120"/><circle cx="32.500" cy="35" r="2.900" fill="#0b1120"/><circle cx="22.500" cy="33.900" r="1" fill="#fff"/><circle cx="33.500" cy="33.900" r="1" fill="#fff"/>'
  +'<ellipse cx="17" cy="40.500" rx="3" ry="2.200" fill="#ff8caa" opacity=".65"/><ellipse cx="37" cy="40.500" rx="3" ry="2.200" fill="#ff8caa" opacity=".65"/>'
  +'<path d="M24.500 40.500 q2.500 2.800 5 0" fill="none" stroke="#0b1120" stroke-width="1.900" stroke-linecap="round"/></svg>';
var DRAGON_SVG='<svg viewBox="0 0 54 62" width="100%" height="100%" aria-hidden="true"><ellipse cx="27" cy="58" rx="18" ry="3.500" fill="rgba(30,42,53,.25)"/>'
  +'<path d="M10 41 L2 24 L16 33 Z M44 41 L52 24 L38 33 Z" fill="#ffcf6b" stroke="#1e2a35" stroke-width="2.400" stroke-linejoin="round"/>'
  +'<path d="M44 52 q9 0 7 -10" fill="none" stroke="#1e2a35" stroke-width="6.400" stroke-linecap="round"/><path d="M44 52 q9 0 7 -10" fill="none" stroke="#6a93b4" stroke-width="3.400" stroke-linecap="round"/>'
  +'<path d="M51 42.500 q-4.500 -3.500 0 -9.500 q4.500 6 0 9.500 z" fill="#ff8a3c" stroke="#1e2a35" stroke-width="1.700" stroke-linejoin="round"/><ellipse cx="51" cy="39.500" rx="1.300" ry="2.100" fill="#ffe08a"/>'
  +'<rect x="16" y="38" width="22" height="20" rx="9" fill="#6a93b4" stroke="#1e2a35" stroke-width="2.800"/><ellipse cx="27" cy="50.500" rx="7" ry="6" fill="#f3ead2"/>'
  +'<path d="M22.500 49 q4.500 1.600 9 0 M23 52.500 q4 1.400 8 0" fill="none" stroke="#1e2a35" stroke-width="1" opacity=".35" stroke-linecap="round"/>'
  +'<path d="M18 14 L14.500 4 L24 10 Z M36 14 L39.500 4 L30 10 Z" fill="#dbb556" stroke="#1e2a35" stroke-width="2.300" stroke-linejoin="round"/>'
  +'<ellipse cx="27" cy="26" rx="16" ry="15" fill="#6a93b4" stroke="#1e2a35" stroke-width="2.800"/>'
  +'<ellipse cx="27" cy="33.500" rx="9.500" ry="6.300" fill="#8fb3cf" stroke="#1e2a35" stroke-width="2.200"/>'
  +'<circle cx="23.500" cy="31.800" r="1.100" fill="#1e2a35"/><circle cx="30.500" cy="31.800" r="1.100" fill="#1e2a35"/>'
  +'<path d="M22.500 35.800 q4.500 2.800 9 0" fill="none" stroke="#1e2a35" stroke-width="1.900" stroke-linecap="round"/>'
  +'<path d="M29.300 36.900 l1.100 2.700 l1.300 -3.100 z" fill="#fff" stroke="#1e2a35" stroke-width="1" stroke-linejoin="round"/>'
  +'<circle cx="20" cy="22.500" r="4.300" fill="#fff" stroke="#1e2a35" stroke-width="1.800"/><circle cx="34" cy="22.500" r="4.300" fill="#fff" stroke="#1e2a35" stroke-width="1.800"/>'
  +'<circle cx="20.800" cy="23" r="2.400" fill="#1e2a35"/><circle cx="34.800" cy="23" r="2.400" fill="#1e2a35"/><circle cx="21.700" cy="22" r=".85" fill="#fff"/><circle cx="35.700" cy="22" r=".85" fill="#fff"/>'
  +'<ellipse cx="14.300" cy="29" rx="2.600" ry="1.900" fill="#ff8caa" opacity=".6"/><ellipse cx="39.700" cy="29" rx="2.600" ry="1.900" fill="#ff8caa" opacity=".6"/></svg>';
/* The faces of the six pets, for the footer beside what they say and for the list they are chosen from. */
var PET_SH='<svg viewBox="0 0 54 62" width="100%" height="100%" aria-hidden="true"><ellipse cx="27" cy="58" rx="18" ry="3.500" fill="rgba(59,36,24,.25)"/>';
var PARROT_SVG=PET_SH
  +'<path d="M21 18 L16 3 L28 13 Z M28 14 L34 1 L37 16 Z" fill="#ef6a4c" stroke="#3b2418" stroke-width="2.400" stroke-linejoin="round"/>'
  +'<rect x="17" y="39" width="20" height="19" rx="8" fill="#3fbf8f" stroke="#3b2418" stroke-width="2.800"/><ellipse cx="27" cy="52" rx="6" ry="5" fill="#ffe08a"/>'
  +'<ellipse cx="27" cy="29" rx="15.500" ry="15" fill="#3fbf8f" stroke="#3b2418" stroke-width="2.800"/>'
  +'<ellipse cx="27" cy="31.500" rx="11.500" ry="10.500" fill="#fff7e6"/>'
  +'<path d="M22.500 31 Q27 26.500 31.500 31 Q31 39.500 27 43 Q23 39.500 22.500 31 Z" fill="#ef6a4c" stroke="#3b2418" stroke-width="2.200" stroke-linejoin="round"/>'
  +'<circle cx="19.500" cy="27.500" r="2.400" fill="#3b2418"/><circle cx="34.500" cy="27.500" r="2.400" fill="#3b2418"/><circle cx="20.300" cy="26.600" r=".8" fill="#fff"/><circle cx="35.300" cy="26.600" r=".8" fill="#fff"/>'
  +'<circle cx="16.500" cy="34" r="2.600" fill="#ff9ec2" opacity=".6"/><circle cx="37.500" cy="34" r="2.600" fill="#ff9ec2" opacity=".6"/></svg>';
var PENGUIN_SVG=PET_SH
  +'<rect x="15" y="37" width="24" height="21" rx="9" fill="#2b4474" stroke="#3b2418" stroke-width="2.800"/><ellipse cx="27" cy="50" rx="8" ry="7" fill="#fff7e6"/>'
  +'<path d="M26 14 Q23 8 19.500 9 M28 14 Q29 6 33.500 6.500" fill="none" stroke="#3b2418" stroke-width="2.400" stroke-linecap="round"/>'
  +'<ellipse cx="27" cy="28" rx="15.500" ry="15" fill="#2b4474" stroke="#3b2418" stroke-width="2.800"/>'
  +'<circle cx="21" cy="29" r="7.500" fill="#fff7e6"/><circle cx="33" cy="29" r="7.500" fill="#fff7e6"/><ellipse cx="27" cy="34" rx="9.500" ry="6.500" fill="#fff7e6"/>'
  +'<path d="M23 32.500 L31 32.500 L27 38.500 Z" fill="#f2a23a" stroke="#3b2418" stroke-width="2.200" stroke-linejoin="round"/>'
  +'<circle cx="20.500" cy="28" r="2.400" fill="#3b2418"/><circle cx="33.500" cy="28" r="2.400" fill="#3b2418"/><circle cx="21.300" cy="27.100" r=".8" fill="#fff"/><circle cx="34.300" cy="27.100" r=".8" fill="#fff"/>'
  +'<circle cx="16.500" cy="34.500" r="2.500" fill="#ff9ec2" opacity=".6"/><circle cx="37.500" cy="34.500" r="2.500" fill="#ff9ec2" opacity=".6"/></svg>';
var REDPANDA_SVG=PET_SH
  +'<rect x="17" y="40" width="20" height="18" rx="8" fill="#4a2a1c" stroke="#3b2418" stroke-width="2.800"/>'
  +'<path d="M13 22 L9 6 L23 13 Z M41 22 L45 6 L31 13 Z" fill="#d8672f" stroke="#3b2418" stroke-width="2.600" stroke-linejoin="round"/><path d="M14.500 17 L12.500 9.500 L19 13 Z M39.500 17 L41.500 9.500 L35 13 Z" fill="#fff7e6"/>'
  +'<ellipse cx="27" cy="29" rx="16" ry="14.500" fill="#d8672f" stroke="#3b2418" stroke-width="2.800"/>'
  +'<ellipse cx="16.500" cy="34" rx="5.500" ry="5" fill="#fff7e6"/><ellipse cx="37.500" cy="34" rx="5.500" ry="5" fill="#fff7e6"/><ellipse cx="27" cy="36" rx="7" ry="5.500" fill="#fff7e6"/>'
  +'<ellipse cx="20" cy="21.500" rx="2.600" ry="1.700" fill="#fff7e6"/><ellipse cx="34" cy="21.500" rx="2.600" ry="1.700" fill="#fff7e6"/>'
  +'<path d="M19.500 29 L17 36 M34.500 29 L37 36" fill="none" stroke="#a8431c" stroke-width="2.400" stroke-linecap="round"/>'
  +'<circle cx="20.500" cy="27" r="2.300" fill="#3b2418"/><circle cx="33.500" cy="27" r="2.300" fill="#3b2418"/><circle cx="21.300" cy="26.100" r=".8" fill="#fff"/><circle cx="34.300" cy="26.100" r=".8" fill="#fff"/>'
  +'<ellipse cx="27" cy="33.500" rx="2.600" ry="1.900" fill="#3b2418"/><path d="M27 35.500 v2 M23.500 38.500 Q27 40.500 30.500 38.500" fill="none" stroke="#3b2418" stroke-width="1.900" stroke-linecap="round"/></svg>';
var CAPYBARA_SVG=PET_SH
  +'<rect x="16" y="41" width="22" height="17" rx="8" fill="#b98a5a" stroke="#3b2418" stroke-width="2.800"/>'
  +'<circle cx="13" cy="19" r="4" fill="#8a6240" stroke="#3b2418" stroke-width="2.400"/><circle cx="41" cy="19" r="4" fill="#8a6240" stroke="#3b2418" stroke-width="2.400"/>'
  +'<rect x="11" y="15" width="32" height="30" rx="13" fill="#b98a5a" stroke="#3b2418" stroke-width="2.800"/>'
  +'<rect x="17.500" y="29" width="19" height="14.500" rx="7" fill="#a37548"/>'
  +'<circle cx="27" cy="9.500" r="6.300" fill="#f2a23a" stroke="#3b2418" stroke-width="2.400"/><ellipse cx="30.500" cy="3.800" rx="3.600" ry="1.800" transform="rotate(-28 30.500 3.800)" fill="#3fbf8f" stroke="#3b2418" stroke-width="1.800"/>'
  +'<path d="M16.500 26.500 h6 M31.500 26.500 h6" fill="none" stroke="#3b2418" stroke-width="2.400" stroke-linecap="round"/><path d="M17.200 27 a2.400 2.400 0 0 0 4.600 0 Z M32.200 27 a2.400 2.400 0 0 0 4.600 0 Z" fill="#3b2418"/>'
  +'<ellipse cx="23.500" cy="33" rx="1.300" ry="1.900" fill="#3b2418"/><ellipse cx="30.500" cy="33" rx="1.300" ry="1.900" fill="#3b2418"/>'
  +'<path d="M23.500 39 Q27 41 30.500 39" fill="none" stroke="#3b2418" stroke-width="1.900" stroke-linecap="round"/>'
  +'<circle cx="15.500" cy="33" r="2.400" fill="#ff9ec2" opacity=".6"/><circle cx="38.500" cy="33" r="2.400" fill="#ff9ec2" opacity=".6"/></svg>';
var HEDGEHOG_SVG=PET_SH
  +'<path d="M8 42 L3 33 L9 32 L4 23 L11 23.500 L8 14 L15.500 17 L15 7.500 L21.500 13 L24 4 L28.500 12 L33 4.500 L35 13.500 L41.500 8.500 L40.500 17.500 L47.500 15.500 L44 24 L51 24.500 L45.500 32 L51 34 L46 42 Z" fill="#7a5638" stroke="#3b2418" stroke-width="2.400" stroke-linejoin="round"/>'
  +'<rect x="16" y="42" width="22" height="16" rx="8" fill="#f6dfc0" stroke="#3b2418" stroke-width="2.800"/>'
  +'<circle cx="13.500" cy="27" r="3.600" fill="#e6c8a0" stroke="#3b2418" stroke-width="2.200"/><circle cx="40.500" cy="27" r="3.600" fill="#e6c8a0" stroke="#3b2418" stroke-width="2.200"/>'
  +'<path d="M27 20 Q41 20 41.500 34 Q41 46 27 47 Q13 46 12.500 34 Q13 20 27 20 Z" fill="#f6dfc0" stroke="#3b2418" stroke-width="2.800" stroke-linejoin="round"/>'
  +'<circle cx="20.500" cy="32" r="2.400" fill="#3b2418"/><circle cx="33.500" cy="32" r="2.400" fill="#3b2418"/><circle cx="21.300" cy="31.100" r=".8" fill="#fff"/><circle cx="34.300" cy="31.100" r=".8" fill="#fff"/>'
  +'<ellipse cx="27" cy="38" rx="3" ry="2.300" fill="#3b2418"/><path d="M23.500 42 Q27 44 30.500 42" fill="none" stroke="#3b2418" stroke-width="1.900" stroke-linecap="round"/>'
  +'<circle cx="16.500" cy="38" r="2.500" fill="#ff9ec2" opacity=".6"/><circle cx="37.500" cy="38" r="2.500" fill="#ff9ec2" opacity=".6"/></svg>';
var OTTER_SVG=PET_SH
  +'<rect x="17" y="40" width="20" height="18" rx="8" fill="#8a5a3c" stroke="#3b2418" stroke-width="2.800"/><ellipse cx="27" cy="52" rx="6" ry="5" fill="#f0d9b5"/>'
  +'<circle cx="12.500" cy="19" r="3.600" fill="#6b452b" stroke="#3b2418" stroke-width="2.400"/><circle cx="41.500" cy="19" r="3.600" fill="#6b452b" stroke="#3b2418" stroke-width="2.400"/>'
  +'<ellipse cx="27" cy="28" rx="16.500" ry="14" fill="#8a5a3c" stroke="#3b2418" stroke-width="2.800"/>'
  +'<ellipse cx="27" cy="34.500" rx="10.500" ry="7" fill="#f0d9b5"/>'
  +'<circle cx="19.500" cy="25.500" r="2.300" fill="#3b2418"/><circle cx="34.500" cy="25.500" r="2.300" fill="#3b2418"/><circle cx="20.300" cy="24.600" r=".8" fill="#fff"/><circle cx="35.300" cy="24.600" r=".8" fill="#fff"/>'
  +'<ellipse cx="27" cy="31.500" rx="3.200" ry="2.300" fill="#3b2418"/><path d="M27 33.800 v2 M23 37.500 Q27 39.800 31 37.500" fill="none" stroke="#3b2418" stroke-width="1.900" stroke-linecap="round"/>'
  +'<path d="M17.500 34 L10 32.500 M17.500 36.500 L10.500 38 M36.500 34 L44 32.500 M36.500 36.500 L43.500 38" fill="none" stroke="#3b2418" stroke-width="1.400" stroke-linecap="round"/>'
  +'<circle cx="14.500" cy="30.500" r="2.400" fill="#ff9ec2" opacity=".6"/><circle cx="39.500" cy="30.500" r="2.400" fill="#ff9ec2" opacity=".6"/></svg>';
var PET_SVG={llama:LLAMA_SVG,sheep:SHEEP_SVG,dragon:DRAGON_SVG,parrot:PARROT_SVG,penguin:PENGUIN_SVG,redpanda:REDPANDA_SVG,capybara:CAPYBARA_SVG,hedgehog:HEDGEHOG_SVG,otter:OTTER_SVG};
var petKey=''; /* the pet the player chose: a key of PETS, or '' for the animal of each place */
function fillInka(root){var n=(root||document).querySelectorAll('[data-inka]');for(var i=0;i<n.length;i++)n[i].innerHTML=INKA_SVG;}
fillInka();

function reset(){
  clock=0;meters={trust:60,risk:25,att:10};flags={};active=[];log=[];parts=[];dialog=null;redo=null;target=null;path=null;keys={};env=null;pending=null;
  queue=ORDER.map(function(id,i){return {id:id,time:10+i*60};});
  player={x:10.5*T,y:6.5*T,face:Math.PI/2,step:0,moving:false,z:0,vz:0,fly:false,fuel:1,drift:false,flew:false};
  flip=0;flipTo=0;$('flip').setAttribute('aria-pressed','false');shake=0;view.init=false;hints=0;paused=false;saveT=0;introT=0;quietT=0;advice={expert:{},manager:{}};visitor=null;phishDone=0;phishCool=5;phishPlan=[1+Math.floor(Math.random()*2)];if(Math.random()<.6)phishPlan.push(3+Math.floor(Math.random()*2));
  playT=0;coffee=5;caf=0;refillT=0;sips=0;bellT=0;rings=0;nearAct=null;planesT=0;pushes=0;bites=0;cookieT=0;mouseT=0;clicks=0;masked=false;maskSaid=false;keysSaid=false;RAIN.kick=0;
  bikes=0;clockT=0;phoneRings=0;phoneT=0;mobRings=0;factN=0;pencil=1;idleSharp=0;roll=null;dropT=0;bounceT=0;sharp={on:false,x:SHARP_HOME};actHeld=false;grindT=0;sharpSaid=0;sharpHold=false;bounceI=-1;pencilSolid();trail=[];auto=null;autoLast='';
  llama={x:player.x-42,y:player.y+10,dir:1,step:0,moving:false,pts:[],rt:0,pet:0,pets:0,z:0,vz:0,hopT:0,talk:0,factT:40,factN:Math.floor(Math.random()*20),hintN:0,hi:false};
  clips=[[12.300,5.800,.5],[17.300,11.200,-.8],[4.300,8.300,1.200],[9.600,10.300,.2],[19.500,2.600,2.100],[15.500,6.900,-.3]].map(function(c){return {x:c[0]*T,y:c[1]*T,rot:c[2],vx:0,vy:0,vr:0};});
  fire=null;fireCool=40+Math.random()*25;fireN=0;RAIN.kick=0;lifeReset();
  paintMeters();
}

/* ---------- Saved game: this browser only ---------- */
var KEY_SAVE='officeDay.save.v1',KEY_LAST='officeDay.last.v1',KEY_SET='officeDay.settings.v1',KEY_SEEN='officeDay.seen.v1';
function sget(k){try{var v=localStorage.getItem(k);return v?JSON.parse(v):null;}catch(e){return null;}}
function sset(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function sdel(k){try{localStorage.removeItem(k);}catch(e){}}
function num(v,d){v=+v;return isFinite(v)?v:d;}
function saveGame(){
  if(state!=='play'&&state!=='dialog')return;
  var act=active.map(function(a){return {id:a.id,left:a.left,seen:a.seen};}),aw=awareAt,fl={},ended=false,k;
  for(k in flags)fl[k]=flags[k];
  if(dialog&&dialog.done){ /* an outcome is on screen: save the day as it will be once that card is closed */
    act=act.filter(function(a){return a.id!==dialog.id;});
    if(dialog.breach){act.push({id:'breach',left:SITS.breach.limit,seen:false});aw=fmtClock(clock);}
    if(dialog.planes)fl.marketingSent=true;
    if(dialog.id==='inspect')ended=true;
  }
  var o={v:1,clock:clock,meters:meters,flags:fl,log:log,queue:queue.map(function(q){return q.id;}),active:act,
    level:level,picks:picks,px:player.x,py:player.y,face:player.face,aware:aw,env:!!env,hints:hints,advice:advice,phish:[phishPlan,phishDone+((dialog&&dialog.done&&visitor&&visitor.id===dialog.id)?1:0)],ended:ended,at:Date.now()};
  /* the days that wait in the other places are kept with this one. other: the first of them, as the game stored it when it had two places */
  o.others=Object.keys(stash).filter(function(k){return k!==level&&stash[k];}).map(function(k){return stash[k];});o.other=o.others[0]||null;
  if(level==='privacy')o.knit=[knit.wool,knit.made,knit.worn]; /* what the knitter has made of Anon's wool, and who wears it */
  sset(KEY_SAVE,o);return o;
}
function saveSettings(){var o={muted:muted,read:readOn};if(petKey)o.pet=petKey;sset(KEY_SET,o);}
function resume(given,quiet){ /* given: a day handed over by the portal, and not the one in storage */
  var s=given||sget(KEY_SAVE);
  if(!s||s.v!==1||!s.meters||!Array.isArray(s.log)){sdel(KEY_SAVE);start();return;}
  initAudio();stopSpeech();buildDay(typeof s.level==='string'?s.level:'privacy',(s.picks&&typeof s.picks==='object')?s.picks:{});reset();
  try{
    clock=Math.max(0,Math.min(480,num(s.clock,0)));
    meters={trust:clamp(num(s.meters.trust,60)),risk:clamp(num(s.meters.risk,25)),att:clamp(num(s.meters.att,10))};
    flags=(s.flags&&typeof s.flags==='object')?s.flags:{};
    log=s.log.filter(function(l){return l&&SITS[l.id]&&GRADE_LABEL[l.grade];});
    queue=(s.queue||[]).filter(function(id){return SITS[id];}).map(function(id){return {id:id,time:10+Math.max(0,ORDER.indexOf(id))*60};});
    active=(s.active||[]).filter(function(a){return a&&SITS[a.id];}).map(function(a){var lim=SITS[a.id].limit;return {id:a.id,left:Math.max(1,Math.min(lim,num(a.left,lim))),limit:lim,seen:!!a.seen};});
    if(s.advice&&typeof s.advice==='object')['expert','manager'].forEach(function(w){var o=s.advice[w];if(o&&typeof o==='object')Object.keys(o).forEach(function(k){if(SITS[k])advice[w][k]=true;});});
    if(Array.isArray(s.phish)&&Array.isArray(s.phish[0])){phishPlan=s.phish[0].filter(function(n){return n>0&&n<6;}).slice(0,2);phishDone=Math.max(0,Math.min(2,num(s.phish[1],0)));}
    awareAt=typeof s.aware==='string'?s.aware:'';hints=Math.max(0,num(s.hints,0));env=s.env?{t:9,landed:true}:null;
    if(!blocked(num(s.px,-1),num(s.py,-1))){player.x=+s.px;player.y=+s.py;}
    player.face=num(s.face,0);
    llama.x=player.x-30;llama.y=player.y+8;llama.hi=true;
    if(level==='privacy'&&Array.isArray(s.knit)&&Array.isArray(s.knit[1])&&Array.isArray(s.knit[2])){
      knit.wool=Math.max(0,Math.min(9,Math.floor(num(s.knit[0],0))));
      for(var ki=0;ki<3;ki++){knit.made[ki]=s.knit[1][ki]?1:0;knit.worn[ki]=(s.knit[1][ki]&&s.knit[2][ki])?1:0;}
    }
    if(!given){ /* others: the waiting days of all places; a save from before the third place has one, in other */
      var ws=Array.isArray(s.others)?s.others:(s.other?[s.other]:[]);stash={};
      ws.forEach(function(w){if(w&&typeof w==='object'&&w.v===1&&LEVELS[w.level]&&w.level!==level){delete w.other;delete w.others;stash[w.level]=w;}});
    }
  }catch(e){sdel(KEY_SAVE);start();return;}
  paintMeters();overlay.hidden=true;$('ask').hidden=true;lastChip='';$('clock').textContent=fmtClock(clock);state='play';
  if(s.ended){endDay();return;}
  canvas.focus();if(!quiet)say('Welcome back. The clock waited for you. I would not count on that at work.');
}
function paintStart(){
  var row=$('start-row'),note=$('save-note');if(!row||!note)return;
  var old=row.querySelectorAll('.dyn'),i;for(i=0;i<old.length;i++)row.removeChild(old[i]);
  var s=sget(KEY_SAVE),last=sget(KEY_LAST),ends={closed:'case closed',reprimand:'a reprimand',fine:'a fine'};
  if(s&&s.v===1){
    var nm=(LEVELS[s.level]||LEVELS.privacy).name;
    var c=el('button','primary dyn','Continue: '+nm+', '+(s.ended?'17:00':fmtClock(num(s.clock,0))));c.type='button';c.style.background='var(--coral)';c.addEventListener('click',resume);row.insertBefore(c,row.firstChild);
  }
  var t='Your progress is saved in this browser only, on this device.';
  if(last&&ends[last.level])t+=' Your last finished day'+(last.desk?' ('+last.desk+')':'')+' ended with '+ends[last.level]+'.';
  note.textContent=t;
  if(s||last||sget(KEY_SEEN)||sget(KEY_SET)){var d=el('button','ghost dyn','Delete saved data');d.type='button';
    d.addEventListener('click',function(){sdel(KEY_SAVE);sdel(KEY_LAST);sdel(KEY_SET);sdel(KEY_SEEN);memBadges=null;petKey='';paintShelf();paintStart();$('start').focus();});row.appendChild(d);}
  paintPetRow();
}

/* ---------- Read aloud: the browser's own speech, and only with a voice that runs on this device.
   A voice that is rendered on its maker's servers would send the text of every card there, so those are not used,
   and where the browser offers no local English voice the Read buttons stay hidden. ---------- */
var TTS={synth:('speechSynthesis' in window&&'SpeechSynthesisUtterance' in window)?window.speechSynthesis:null,voice:null,busy:false,tok:0,keep:null};
function pickVoice(){
  if(!TTS.synth)return;var vs=[];try{vs=TTS.synth.getVoices()||[];}catch(e){}
  var i,gb=null,en=null;for(i=0;i<vs.length;i++){if(vs[i].localService!==true)continue;if(!gb&&/^en[-_]GB/i.test(vs[i].lang))gb=vs[i];if(!en&&/^en/i.test(vs[i].lang))en=vs[i];}
  TTS.voice=gb||en||null;
  document.body.classList.toggle('no-tts',!TTS.voice);
  if(!TTS.voice&&TTS.busy)stopSpeech();
}
pickVoice();if(TTS.synth){try{TTS.synth.addEventListener('voiceschanged',pickVoice);}catch(e){}}
if(!TTS.synth)document.body.classList.add('no-tts');
function paintReadBtns(){
  var n=document.querySelectorAll('[data-read]'),i;
  for(i=0;i<n.length;i++){n[i].textContent=TTS.busy?'Stop reading':'Read aloud';n[i].setAttribute('aria-pressed',TTS.busy?'true':'false');}
}
function speechDone(tok){if(tok!==TTS.tok)return;TTS.busy=false;TTS.keep=null;paintReadBtns();}
function stopSpeech(){
  TTS.tok++;
  try{if(TTS.synth)TTS.synth.cancel();}catch(e){}
  TTS.busy=false;TTS.keep=null;paintReadBtns();
}
function speakSynth(lines,tok){
  if(!TTS.synth||!TTS.voice){speechDone(tok);return;}
  try{
    var us=lines.map(function(l){var u=new SpeechSynthesisUtterance(l.text);u.voice=TTS.voice;u.lang=TTS.voice.lang;u.rate=1;u.pitch=l.who==='inka'?1.300:l.who==='expert'?1.120:l.who==='manager'?.800:1;return u;});
    var lastU=us[us.length-1];lastU.onend=lastU.onerror=function(){speechDone(tok);};
    TTS.keep=us;us.forEach(function(u){TTS.synth.speak(u);});
  }catch(e){speechDone(tok);}
}
function speakLines(lines){
  stopSpeech();
  lines=lines.filter(function(l){return l&&l.text;}).map(function(l){return {text:l.text.replace(/→/g,', then ').replace(/\s+/g,' ').trim().slice(0,1900),who:l.who};});
  if(!lines.length||!TTS.synth||!TTS.voice)return;
  var tok=TTS.tok;TTS.busy=true;paintReadBtns();
  speakSynth(lines,tok);
}
function cardLines(){
  var out=[],each=Array.prototype.forEach;
  each.call(card.children,function(n){
    if(n.hasAttribute('data-read')||n.tagName==='BUTTON'||n.classList.contains('row'))return;
    if(n.classList.contains('split')){out.push({text:LEVELS[level].here+'. '+n.children[0].lastChild.textContent});out.push({text:'In the data. '+n.children[1].lastChild.textContent});return;}
    if(n.classList.contains('opts')){each.call(n.querySelectorAll('.opt'),function(b,i){out.push({text:'Option '+(i+1)+'. '+b.lastChild.textContent});});return;}
    if(n.classList.contains('say')){out.push({text:n.textContent,who:n.getAttribute('data-who')||'inka'});return;}
    if(n.classList.contains('answers')){each.call(n.children,function(c){out.push({text:c.textContent,who:c.getAttribute('data-who')||undefined});});return;}
    if(n.classList.contains('result')){var bits=[];each.call(n.children,function(c){if(c.classList.contains('fx')){each.call(c.children,function(f){bits.push(f.textContent);});}else bits.push(c.textContent);});out.push({text:bits.map(function(t){return t.replace(/[.\s]+$/,'');}).join('. ')+'.'});return;}
    if(n.classList.contains('block')){out.push({text:n.children[0].textContent+'. '+n.children[1].textContent});return;}
    if(n.classList.contains('hero')){out.push({text:n.children[1].textContent+'. '+n.children[2].textContent});return;}
    if(n.classList.contains('badge')){out.push({text:n.children[1].children[0].textContent+'. '+n.children[1].children[1].textContent});return;}
    if(n.classList.contains('final')){var f=[];each.call(n.children,function(c){f.push(c.textContent);});out.push({text:f.join(', ')+'.'});return;}
    if(n.classList.contains('log')){each.call(n.children,function(li){var h=li.querySelector('.head'),ag=h.querySelector('.again');out.push({text:h.children[0].textContent+': '+h.children[1].textContent+(ag?', '+ag.textContent:'')+'.'});});return;}
    if(n.tagName==='UL'){each.call(n.children,function(li){out.push({text:li.textContent});});return;}
    out.push({text:n.textContent});
  });
  return out;
}
function readCard(){if(overlay.hidden)return;speakLines(cardLines());}
function addReadBtn(){var b=el('button','mini','Read aloud');b.type='button';b.setAttribute('data-read','');b.setAttribute('aria-pressed','false');card.insertBefore(b,card.firstChild);}
card.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.hasAttribute||!t.hasAttribute('data-read'))return;
  if(TTS.busy)stopSpeech();else readCard();
});
function paintRead(){var b=$('read');b.textContent='Read: '+(readOn?'on':'off');b.setAttribute('aria-pressed',readOn?'true':'false');}
$('read').addEventListener('click',function(){
  readOn=!readOn;paintRead();saveSettings();
  if(!readOn)stopSpeech();else if(!overlay.hidden)readCard();else speakLines([{text:'Read aloud is on. I will read every card to you.',who:'inka'}]);
  if(state==='play'&&!paused)canvas.focus();
});

/* ---------- Inside the site page: one button asks the page to give the game the whole window ----------
   On a phone the page does more (office-day-page.js): it shows a cover with a Play button in place of the frame, and
   Play gives the game the whole screen. The page says so with phone:true in its message. The game then shows Exit in
   place of Full, and while the cover is up (a phone, not filled) it stands still: nobody can see it. */
var fillBtn=$('fill'),exitBtn=$('exit'),filled=false,onPhone=false,held=false;
/* Is the frame around the game the site's own page? Another site's frame would not answer, so it gets no Full.
   Opened from a folder there is no origin to compare, and Full shows as it always did. */
var inPage=(function(){
  if(window.parent===window)return false;
  if(!location.origin||location.origin==='null')return true;
  try{return window.parent.location.origin===location.origin;}catch(e){return false;}
})();
function paintFill(){
  fillBtn.textContent=filled?'Small':'Full';fillBtn.setAttribute('aria-pressed',filled?'true':'false');fillBtn.title=filled?'Back to the page':'Fill the window';
  fillBtn.hidden=!inPage||onPhone;exitBtn.hidden=!(onPhone&&filled);document.body.classList.toggle('app',onPhone&&filled);
}
function sameOrigin(){return location.origin&&location.origin!=='null'?location.origin:'*';}
function tellPage(what){try{window.parent.postMessage({officeDay:what},sameOrigin());}catch(e){}}
function hold(on){
  if(on===held)return;held=on;
  if(on){keys={};actHeld=false;pointerDown=false;target=null;stopSpeech();saveGame();}
  else if(state==='play'&&!paused)canvas.focus();
}
if(inPage){
  paintFill();
  fillBtn.addEventListener('click',function(){
    filled=!filled;paintFill();tellPage(filled?'fill':'small');
    if(state==='play'&&!paused)canvas.focus();
  });
  exitBtn.addEventListener('click',function(){tellPage('small');});
  window.addEventListener('message',function(e){
    if(e.source!==window.parent||(location.origin!=='null'&&e.origin!==location.origin)||!e.data)return;
    if(e.data.officeDay==='small'||e.data.officeDay==='fill'){
      filled=e.data.officeDay==='fill';onPhone=e.data.phone===true;paintFill();hold(onPhone&&!filled);
      if(onPhone&&filled)tellPage('shown'); /* the page keeps an Exit of its own until it hears this */
    }
  });
  tellPage('ready'); /* the page answers with how the game is shown */
}

/* ---------- Sound ---------- */
var ac=null,muted=false;
function tone(f,d,type,when,f2){
  if(!ac||muted)return;
  try{
    var o=ac.createOscillator(),g=ac.createGain(),t0=ac.currentTime+(when||0);
    o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);
    g.gain.setValueAtTime(0.06,t0);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);
    o.connect(g);g.connect(ac.destination);o.start(t0);o.stop(t0+d+0.02);
  }catch(e){}
}
/* A struck bell: a quick soft attack and a long quiet tail. Two voices a few hertz apart give it a slow, warm shimmer. */
function chime(f,d,when,vol){
  if(!ac||muted)return;
  try{
    var o=ac.createOscillator(),g=ac.createGain(),t0=ac.currentTime+(when||0);
    o.type='sine';o.frequency.setValueAtTime(f,t0);
    g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+.014);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);
    o.connect(g);g.connect(ac.destination);o.start(t0);o.stop(t0+d+0.03);
  }catch(e){}
}
var sfx={
  spawn:function(){tone(660,.1,'triangle');tone(880,.1,'triangle',.1);tone(1175,.16,'triangle',.2);},
  good:function(){tone(523,.12,'triangle');tone(659,.12,'triangle',.1);tone(784,.12,'triangle',.2);tone(1047,.25,'triangle',.3);},
  part:function(){tone(440,.15,'triangle');tone(392,.22,'triangle',.14);},
  bad:function(){tone(220,.3,'sawtooth',0,110);tone(147,.35,'sawtooth',.2,80);},
  flip:function(){tone(300,.22,'sine',0,1200);},
  flop:function(){tone(1200,.22,'sine',0,300);},
  jump:function(){tone(320,.16,'triangle',0,660);},
  click:function(){tone(2100,.02,'square');tone(1300,.03,'square',.07);},
  tick:function(){tone(2600,.015,'square');},
  munch:function(){tone(190,.06,'square');tone(150,.07,'square',.09);tone(170,.06,'square',.19);},
  sip:function(){tone(720,.12,'sine',0,330);tone(520,.13,'sine',.15,230);},
  bell:function(){tone(1568,.9,'sine');tone(2349,.7,'sine');tone(3136,.35,'sine');},
  wrap:function(){tone(520,.14,'sine',0,980);},
  key:function(k){tone(1500+(k%6)*90,.022,'square');tone(k===11?150:230+(k%6)*18+Math.floor(k/6)*30,.07,'triangle',.004);},
  thud:function(){tone(110,.3,'sine',0,45);},
  bike:function(){[0,.32].forEach(function(w,i){var v=i?.8:1;chime(1175,1.050,w,.034*v);chime(1181,1.050,w,.017*v);chime(2350,.55,w,.011*v);chime(3525,.26,w,.004*v);});}, /* ding, ding */
  phone:function(){for(var r=0;r<2;r++)for(var i=0;i<10;i++)tone(i%2?1400:1150,.05,'triangle',r*.55+i*.04);},
  mobile:function(){[0,.16,.32,.62,.78,.94].forEach(function(w,i){tone([1319,1568,1976][i%3],.13,'sine',w);});},
  boop:function(){chime(880,.1,0,.03);chime(1320,.12,.09,.026);chime(1760,.2,.18,.02);},
  hum:function(){chime(196,.5,0,.05);chime(247,.6,.13,.04);chime(294,.75,.27,.034);},
  mlem:function(){chime(660,.12,0,.018);chime(880,.15,.1,.016);},
  clink:function(i){var v=[.05,.034,.021,.012,.007][i]||.006;chime(2900-i*130,.05,0,v);chime(1750+i*40,.085,0,v*.6);},
  grind:function(){tone(95+Math.random()*40,.05,'sawtooth');tone(1700+Math.random()*900,.018,'square',.012);},
  hero:function(){[523,659,784,1047,1319,1568].forEach(function(f,i){tone(f,.22,'triangle',i*.09);});tone(2093,.5,'triangle',.6);},
  purr:function(){chime(110,.5,0,.05);chime(147,.55,.12,.04);chime(98,.7,.25,.032);},
  whoosh:function(){tone(170,.3,'sawtooth',0,560);tone(90,.32,'triangle',.02,260);},
  hiss:function(){for(var i=0;i<13;i++)chime(2700+Math.random()*2500,.1,i*.14,.007);},
  bipbop:function(){chime(988,.1,0,.03);chime(659,.16,.13,.03);},
  squawk:function(){[0,.3].forEach(function(w,i){var v=i?.7:1;chime(1397,.08,w,.03*v);chime(1047,.14,w+.09,.03*v);});}, /* the parrot says it twice */
  honk:function(){chime(392,.16,0,.045);chime(330,.26,.15,.04);},
  twit:function(){chime(1568,.07,0,.022);chime(1865,.07,.08,.022);chime(2093,.12,.16,.02);},
  hmm:function(){chime(165,.6,0,.05);chime(175,.7,.2,.035);},
  snf:function(){chime(740,.05,0,.02);chime(784,.05,.1,.02);chime(740,.05,.2,.02);},
  eep:function(){chime(1175,.09,0,.026);chime(1568,.16,.08,.026);},
  puff:function(){chime(392,.14,0,.02);},
  hi:function(){chime(784,.1,0,.022);chime(988,.14,.09,.02);}
};
$('mute').addEventListener('click',function(){
  muted=!muted;paintMute();saveSettings();
});
function paintMute(){var b=$('mute');b.textContent='Sound: '+(muted?'off':'on');b.setAttribute('aria-pressed',muted?'true':'false');}
function initAudio(){if(!ac){try{var AC=window.AudioContext||window.webkitAudioContext;if(AC)ac=new AC();}catch(e){ac=null;}}}
function toggleFlip(){
  flipTo=flipTo?0:1;$('flip').setAttribute('aria-pressed',flipTo?'true':'false');
  if(flipTo)sfx.flip();else sfx.flop();
}
$('flip').addEventListener('click',function(){toggleFlip();canvas.focus();});

/* ---------- Meters and guide ---------- */
function clamp(v){return Math.max(0,Math.min(100,v));}
function paintMeters(){
  [['trust',true],['risk',false],['att',false]].forEach(function(m){
    var el=$('m-'+m[0]),v=Math.round(meters[m[0]]),goodness=m[1]?v:100-v;
    el.querySelector('i').style.width=v+'%';
    el.querySelector('i').style.backgroundColor=goodness>=60?'var(--leaf)':goodness>=35?'var(--mustard)':'var(--coral)';
    el.querySelector('b').textContent=v;
  });
}
function applyFx(fx){
  var out=[];
  [['trust','Trust',true],['risk','Risk',false],['att','Regulator attention',false]].forEach(function(m){
    var d=fx&&fx[m[0]];if(!d)return;
    var before=meters[m[0]];meters[m[0]]=clamp(before+d);
    var real=Math.round(meters[m[0]]-before);if(!real)return;
    out.push({text:m[1]+' '+(real>0?'+':'')+real,cls:(m[2]?real>0:real<0)?'up':'down'});
    var el=$('m-'+m[0]);el.classList.add('bump');setTimeout(function(){el.classList.remove('bump');},500);
  });
  paintMeters();
  return out;
}
function fmtClock(min){
  var m=Math.floor(min),h=9+Math.floor(m/60),mm=m%60;
  return (h<10?'0':'')+h+':'+(mm<10?'0':'')+mm;
}
/* The footer keeps its height. A line too long for it grows upwards over the picture, and the two round buttons move up
   by as much, so that it never covers them. */
function footLift(){var over=hintEl.classList.contains('talk')?Math.max(0,footEl.offsetHeight+10-hintEl.offsetHeight):0;canvas.parentNode.style.setProperty('--lift',over+'px');}
function footIs(l){var f=l?(petKey||(level==='ai'?2:level==='cyber'?3:1)):0;if(footFace===f)return;footFace=f;var s=$('inka-btn').firstChild;if(s)s.innerHTML=typeof f==='string'?PET_SVG[f]:f===3?DRAGON_SVG:f===2?SHEEP_SVG:f===1?LLAMA_SVG:INKA_SVG;} /* whose face is beside the line in the footer */
function say(text,long,who){
  footEl.textContent=text;hintEl.classList.add('talk');toastT=long?Math.max(7,text.length/12):6;
  if(who==='llama'){footIs(true);llama.talk=toastT;}else{footIs(false);llama.talk=0;inkaHop=0.800;}
  footLift();
  if(readOn&&state==='play')speakLines([{text:text,who:who||'inka'}]);
}
function hush(){if(!hintEl.classList.contains('talk'))return;hintEl.classList.remove('talk');footEl.innerHTML=HINT_HTML;toastT=0;footIs(false);llama.talk=0;shelfFit();footLift();}

/* ---------- Situations ---------- */
function spawn(id,silent){
  queue=queue.filter(function(q){return q.id!==id;});
  active.push({id:id,left:SITS[id].limit,limit:SITS[id].limit,seen:false,wait:0,nudge:35});
  if(id==='breach')awareAt=fmtClock(clock);
  if(id==='inspect')env={t:0,landed:false};
  if(id==='inspect'&&!TIMED)clock=390;
  if(!silent){sfx.spawn();say(SITS[id].call);}
}
var introT=0,quietT=0;
function lowerFirst(s){return s.replace(/^[A-Z](?=[a-z])/,function(ch){return ch.toLowerCase();});} /* "AI governance lead" keeps its capitals */
function isDone(id){return log.some(function(l){return l.id===id;});}
function doneCount(){return SIX.filter(isDone).length;}
function complaintList(){return SIX.concat(['breach']).filter(function(id){return flags[id]&&SITS[id]&&SITS[id].complaint;}).map(function(id){return SITS[id].complaint;});}
function sitText(id){
  var s=SITS[id];
  if(id==='breach')return s.from.what+' You became aware at '+awareAt+', and from that moment you have 72 hours to notify the authority, unless a risk to people is unlikely. The alarm clock on the desk has started to tick. What do you do?';
  if(id==='inspect'){
    var list=complaintList();
    if(!list.length)return s.lead+s.clean;
    var joined=list.length===1?list[0]:list.slice(0,-1).join('; ')+'; and '+list[list.length-1];
    return s.lead+(s.asks||'It asks about ')+joined+(s.wants||'. It wants an answer, with evidence, by a set date.');
  }
  return s.text;
}
function sitData(id){return SITS[id].data.replace('{aware}',awareAt).replace('{n}',String(complaintList().length));}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function sayBlock(text,who){
  var d=el('div','say'),s=el('span','inka');d.setAttribute('data-who',who||'inka');d.appendChild(s);
  if(who&&FACES[who]){s.innerHTML=FACES[who];var p=el('p');p.appendChild(el('strong',null,npcName(who)+': '));p.appendChild(document.createTextNode(text));d.appendChild(p);}
  else{s.setAttribute('data-inka','');d.appendChild(el('p',null,text));fillInka(d);}
  return d;
}

function openDialog(id){
  var s=SITS[id],a=active.filter(function(x){return x.id===id;})[0]||((visitor&&visitor.id===id)?visitor:null);
  state='dialog';dialog={id:id};keys={};target=null;path=null;hush();
  card.innerHTML='';
  card.appendChild(el('div','eyebrow',s.who+', '+fmtClock(clock)));
  var h=el('h2',null,s.title);h.id='card-title';card.appendChild(h);
  var sp=el('div','split'),l=el('div','side-desk'),r=el('div','side-data');
  l.appendChild(el('strong',null,LEVELS[level].here));l.appendChild(el('span',null,sitText(id)));
  r.appendChild(el('strong',null,'In the data'));
  if(a&&a.seen)r.appendChild(el('span',null,sitData(id)));
  else{r.classList.add('locked');r.appendChild(el('span',null,'Not looked. Flip to the data world while a situation is waiting (F, or the Flip world button) and its clue shows up here.'));}
  sp.appendChild(l);sp.appendChild(r);card.appendChild(sp);
  ['expert','manager'].forEach(function(w){if(advice[w][id]&&SITS[id][w]){var b=sayBlock(SITS[id][w],w);b.style.marginBottom='10px';card.appendChild(b);}});
  var opts=el('div','opts');
  s.options.forEach(function(o,i){
    var b=el('button','opt');b.type='button';
    b.appendChild(el('kbd',null,String(i+1)));b.appendChild(el('span',null,o.label));
    b.addEventListener('click',function(){choose(i);});
    opts.appendChild(b);
  });
  card.appendChild(opts);
  var hr=el('div','row hintrow'),hb=el('button','ghost','Ask Inka for a hint (H)');hb.type='button';hb.setAttribute('data-hint','');hb.addEventListener('click',showHint);
  var lb=el('button','ghost','Decide later');lb.type='button';lb.addEventListener('click',leaveCard);
  hr.style.marginTop='12px';hr.appendChild(hb);hr.appendChild(lb);card.appendChild(hr);
  addReadBtn();overlay.hidden=false;card.scrollTop=0;
  card.focus({preventScroll:true});card.scrollTop=0; /* the card itself takes the focus: a ring around the first choice would look like the answer */
  if(readOn)readCard();
}
function showHint(){
  if(state!=='dialog'||!dialog||!dialog.id||dialog.done||dialog.hint)return;
  dialog.hint=true;hints++;
  var row=card.querySelector('.hintrow'),blk=sayBlock(SITS[dialog.id].hint);blk.style.margin='12px 0 0';
  if(row){card.insertBefore(blk,row);var hb=row.querySelector('[data-hint]');if(hb)row.removeChild(hb);}else card.appendChild(blk);
  var fact=SITS[dialog.id].fact;
  if(fact){var fp=el('p','fact');fp.appendChild(el('strong',null,'Fact: '));fp.appendChild(document.createTextNode(fact));if(row)card.insertBefore(fp,row);else card.appendChild(fp);}
  if(readOn)speakLines([{text:SITS[dialog.id].hint+(fact?' Fact: '+fact:''),who:'inka'}]);
}
/* Leave a card without deciding: a task stays open, and opens again only after the player has walked away from it. */
function leaveCard(){
  if(!dialog||dialog.done)return;
  stopSpeech();
  var a=dialog.id?isActive(dialog.id):null;if(a)a.away=false;
  if(visitor&&dialog.id===visitor.id){visitor.away=false;visitor.state='waiting';visitor.t=0;}
  dialog=null;overlay.hidden=true;state='play';saveGame();canvas.focus();
}
function openNpc(who){
  state='dialog';dialog={npc:who};keys={};target=null;path=null;hush();
  card.innerHTML='';
  card.appendChild(el('div','eyebrow','The '+lowerFirst(npcName(who))+', '+fmtClock(clock)));
  var h=el('h2',null,active.length?'What do you want to ask about?':'Nothing to ask about');h.id='card-title';card.appendChild(h);
  card.appendChild(sayBlock(NPCS[who][active.length?'hello':'none'],who));
  var opts=el('div','opts');
  active.forEach(function(a,i){
    var b=el('button','opt');b.type='button';
    b.appendChild(el('kbd',null,String(i+1)));b.appendChild(el('span',null,SITS[a.id].title));
    b.addEventListener('click',function(){askNpc(who,a.id);});
    opts.appendChild(b);
  });
  card.appendChild(el('div','answers'));
  card.appendChild(opts);
  var row=el('div','row'),c=el('button','primary',LEVELS[level].back||'Back to the desk');c.type='button';c.addEventListener('click',leaveCard);row.style.marginTop='12px';row.appendChild(c);card.appendChild(row);
  addReadBtn();overlay.hidden=false;card.scrollTop=0;
  var first=opts.querySelector('button')?card:c;first.focus({preventScroll:true});card.scrollTop=0;
  if(readOn)readCard();
}
function askNpc(who,id){
  if(!dialog||dialog.npc!==who||!SITS[id]||!SITS[id][who])return;
  advice[who][id]=true;
  var box=card.querySelector('.answers'),blk=sayBlock(SITS[id][who],who);blk.style.marginBottom='0';
  box.appendChild(el('strong',null,SITS[id].title));box.appendChild(blk);
  blk.scrollIntoView({block:'nearest'});saveGame();
  if(readOn)speakLines([{text:npcName(who)+': '+SITS[id][who],who:who}]);
}
function adviceCount(){return Object.keys(advice.expert).length+Object.keys(advice.manager).length;}
function choose(i){
  if(!dialog||dialog.done||!dialog.id)return;
  var s=SITS[dialog.id],o=s.options[i];if(!o)return;
  stopSpeech();
  var out=o.out;
  if(dialog.id==='inspect'&&o.grade==='good')out=complaintList().length?s.goodDirty:s.goodClean;
  resolve(dialog.id,o.grade,o.label,out,o);
}
function timeoutSit(id){
  state='dialog';dialog={id:id};keys={};target=null;path=null;hush();
  var os=SITS[id].options,o=os.filter(function(x){return x.grade==='bad';})[0]||os[os.length-1];
  resolve(id,'missed','You did not get there in time.',o.out,o);
}
function resolve(id,grade,label,out,o){
  var s=SITS[id];dialog.done=true;dialog.grade=grade;
  var fxParts=applyFx(o.fx);
  if(o.flag)flags[id]=true;
  if(o.breach)dialog.breach=true;
  if(o.planes)dialog.planes=true;
  if(o.storm)dialog.storm=true;
  log.push({id:id,grade:grade,label:label,hint:!!dialog.hint});
  if(grade==='good')sfx.good();else if(grade==='part')sfx.part();else sfx.bad();

  paintOutcome(id,grade,out,fxParts,null);
  var c=el('button','primary',id==='inspect'?'See how the day ended':(LEVELS[level].back||'Back to the desk'));c.type='button';
  c.addEventListener('click',closeDialog);
  if(grade==='good')card.appendChild(c);
  else{ /* not the best answer: it can be taken again here, as a rehearsal (see "A second try") */
    var rw=el('div','row'),rb=el('button','ghost',REDO.one);rb.type='button';rb.setAttribute('data-redo','');
    rb.addEventListener('click',function(){startRedo([id],'card');});
    rw.appendChild(c);rw.appendChild(rb);card.appendChild(rw);
  }
  addReadBtn();overlay.hidden=false;c.focus({preventScroll:true});card.scrollTop=0;
  saveGame();if(readOn)readCard();
}
/* The card after a decision, without its buttons. first: the log entry of the first answer, when this is a second try. */
function paintOutcome(id,grade,out,fxParts,first){
  var s=SITS[id];
  card.innerHTML='';
  card.appendChild(el('div','eyebrow',s.who+', '+(first?REDO.eyebrow:fmtClock(clock))));
  var h=el('h2',null,s.title);h.id='card-title';card.appendChild(h);
  var res=el('div','result');
  res.appendChild(el('span','grade '+grade,GRADE_LABEL[grade]));
  var p=el('p',null,out);p.style.margin='8px 0 0';res.appendChild(p);
  if(fxParts.length){var fx=el('div','fx');fxParts.forEach(function(f){fx.appendChild(el('span',f.cls,f.text));});res.appendChild(fx);}
  if(first)res.appendChild(el('p','again-note',REDO.note.replace('{first}',GRADE_LABEL[first.grade])));
  card.appendChild(res);
  var quip=grade==='missed'?MISSED_QUIP:(s.quip[grade]||s.quip.bad);
  card.appendChild(sayBlock(quip));
  var b1=el('div','block');b1.appendChild(el('strong',null,'The rule'));b1.appendChild(el('span',null,s.rule));card.appendChild(b1);
  var b2=el('div','block');b2.appendChild(el('strong',null,s.median?'On the fines list':'Where this comes from'));b2.appendChild(el('span',null,s.stat));card.appendChild(b2);
  card.appendChild(el('p','note',s.src+'.'));
  if(s.real){ /* shown after the decision, never before: the case the scene was built from, in the words of its official source */
    var b3=el('div','block real');b3.appendChild(el('strong',null,'The real case: '+s.real.org));b3.appendChild(el('span',null,s.real.text));card.appendChild(b3);
    var np=el('p','note');np.appendChild(document.createTextNode('Source: '+s.real.src+'. '));
    var lk=el('a',null,'Open the source');lk.href=s.real.url;lk.target='_blank';lk.rel='noopener noreferrer';np.appendChild(lk);card.appendChild(np);
  }
}
function closeDialog(){
  if(!dialog)return;
  stopSpeech();
  var id=dialog.id,d=dialog,s=SITS[id];
  active=active.filter(function(a){return a.id!==id;});
  dialog=null;
  if(id==='inspect'){endDay();return;}
  overlay.hidden=true;state='play';
  var px=(s.at[0]+.5)*T,py=(s.at[1]+.5)*T;
  if(!reduceMotion){
    if(d.grade==='good')confetti(px,py);
    else if(d.grade!=='part'&&!d.fixed)shake=12;
    if(d.planes)flyPlanes();
  }
  if(d.planes){flags.marketingSent=true;planesT=6;}
  if(d.breach)spawn('breach');
  if(visitor&&visitor.id===id){phishDone++;visitor.state='leaving';visitor.t=0;visitor.pts=null;visitor.happy=!!d.storm;if(d.storm)mailStorm();
    if(level==='cyber'&&!petKey&&d.grade==='good'&&!fire&&!reduceMotion){startFire(-1,visitor.x,visitor.y+6);say(LLAMA.dragon.toast,false,'llama');}} /* reported: Patch toasts the note he left */
  saveGame();canvas.focus();
}

/* ---------- A second try ----------
   An answer that was not the best one can be taken again: from its own card (Redo this one), and from the day's end for all
   of them. It is a rehearsal. The day keeps its first answers: the meters, the complaints, the letter and the day's result
   do not change, and nothing that followed from a first answer is taken back. The log entry only notes how the last
   second try went (again). After the day's end nothing of it is saved: that day is over. */
var redo=null; /* {list: the situations to take again, at: which of them is up, from: 'card' or 'end', id, done, hint} */
function entryOf(id){for(var i=log.length-1;i>=0;i--)if(log[i].id===id)return log[i];return null;}
function redoLeft(){return log.filter(function(l){return l.grade!=='good'&&l.again!=='good';});}
function startRedo(ids,from){
  ids=ids.filter(function(id){return SITS[id]&&entryOf(id);});if(!ids.length)return;
  redo={list:ids,at:0,from:from,id:null,done:false,hint:false};openRedo();
}
function openRedo(){
  if(!redo)return;
  var id=redo.list[redo.at],s=SITS[id],l=entryOf(id);
  stopSpeech();redo.id=id;redo.done=false;redo.hint=false;keys={};
  card.innerHTML='';
  card.appendChild(el('div','eyebrow',s.who+', '+REDO.eyebrow+(redo.list.length>1?' '+(redo.at+1)+' of '+redo.list.length:'')));
  var h=el('h2',null,s.title);h.id='card-title';card.appendChild(h);
  var sp=el('div','split'),sd=el('div','side-desk'),sr=el('div','side-data');
  sd.appendChild(el('strong',null,LEVELS[level].here));sd.appendChild(el('span',null,sitText(id)));
  sr.appendChild(el('strong',null,'In the data'));sr.appendChild(el('span',null,sitData(id))); /* on a second try the clue is there, looked for or not */
  sp.appendChild(sd);sp.appendChild(sr);card.appendChild(sp);
  ['expert','manager'].forEach(function(w){if(advice[w][id]&&s[w]){var b=sayBlock(s[w],w);b.style.marginBottom='10px';card.appendChild(b);}});
  var opts=el('div','opts');
  s.options.forEach(function(o,i){
    var b=el('button','opt'),t=el('span');b.type='button';
    if(o.label===l.label){b.className='opt was';t.appendChild(el('b','was-tag',REDO.was));t.appendChild(document.createTextNode(' '));}
    t.appendChild(document.createTextNode(o.label));
    b.appendChild(el('kbd',null,String(i+1)));b.appendChild(t);
    b.addEventListener('click',function(){redoChoose(i);});
    opts.appendChild(b);
  });
  card.appendChild(opts);
  var hr=el('div','row hintrow'),hb=el('button','ghost','Ask Inka for a hint (H)');hb.type='button';hb.setAttribute('data-hint','');hb.addEventListener('click',redoHint);
  var lb=el('button','ghost',redo.from==='end'?REDO.back:(LEVELS[level].back||'Back to the desk'));lb.type='button';lb.addEventListener('click',redoBack);
  hr.style.marginTop='12px';hr.appendChild(hb);hr.appendChild(lb);card.appendChild(hr);
  addReadBtn();overlay.hidden=false;card.scrollTop=0;
  card.focus({preventScroll:true});card.scrollTop=0;
  if(readOn)readCard();
}
function redoHint(){ /* the card's own hint and fact again; it is not counted as a hint used */
  if(!redo||redo.done||redo.hint)return;
  redo.hint=true;
  var s=SITS[redo.id],row=card.querySelector('.hintrow'),blk=sayBlock(s.hint);blk.style.margin='12px 0 0';
  card.insertBefore(blk,row);var hb=row.querySelector('[data-hint]');if(hb)row.removeChild(hb);
  if(s.fact){var fp=el('p','fact');fp.appendChild(el('strong',null,'Fact: '));fp.appendChild(document.createTextNode(s.fact));card.insertBefore(fp,row);}
  if(readOn)speakLines([{text:s.hint+(s.fact?' Fact: '+s.fact:''),who:'inka'}]);
}
function redoChoose(i){
  if(!redo||redo.done)return;
  var id=redo.id,s=SITS[id],o=s.options[i],l=entryOf(id);if(!o||!l)return;
  stopSpeech();redo.done=true;l.again=o.grade;
  var out=o.out;
  if(id==='inspect'&&o.grade==='good')out=complaintList().length?s.goodDirty:s.goodClean;
  if(o.grade==='good')sfx.good();else if(o.grade==='part')sfx.part();else sfx.bad();
  paintOutcome(id,o.grade,out,[],l);
  var last=redo.at>=redo.list.length-1,more=redo.from==='end'&&!last,row=el('div','row');
  var c=el('button','primary',redo.from==='end'?(last?REDO.back:REDO.next):(id==='inspect'?'See how the day ended':(LEVELS[level].back||'Back to the desk')));c.type='button';
  c.addEventListener('click',more?redoNext:redoBack);row.appendChild(c);
  if(o.grade!=='good'){var tb=el('button','ghost',REDO.again);tb.type='button';tb.setAttribute('data-redo','');tb.addEventListener('click',function(){openRedo();});row.appendChild(tb);}
  if(more){var eb=el('button','ghost',REDO.back);eb.type='button';eb.addEventListener('click',redoBack);row.appendChild(eb);}
  card.appendChild(row);
  addReadBtn();overlay.hidden=false;c.focus({preventScroll:true});card.scrollTop=0;
  saveGame();if(readOn)readCard();
}
function redoNext(){if(!redo)return;redo.at++;if(redo.at>=redo.list.length){redoBack();return;}openRedo();}
function redoBack(){ /* leave the second tries: back to the day's end, or back to the desk as the first card would have gone */
  if(!redo)return;
  var from=redo.from,l=entryOf(redo.id);redo=null;stopSpeech();
  if(from==='end'){paintEnd(verdict(),false);return;}
  if(dialog&&l&&l.again==='good')dialog.fixed=true; /* put right on the second try: the desk does not shake on the way back */
  closeDialog();
}

/* ---------- End of day ---------- */
function verdict(){
  var insp=log.filter(function(l){return l.id==='inspect';})[0];
  var n=complaintList().length,score=meters.att+meters.risk*0.5+n*5;
  var silent=!!(insp&&(insp.grade==='bad'||insp.grade==='missed'));
  var level=silent?'fine':score<20?'closed':score<80?'reprimand':'fine';
  var sum=0;
  log.forEach(function(l){if((l.grade==='bad'||l.grade==='missed')&&SITS[l.id].median)sum+=SITS[l.id].median;});
  return {level:level,score:Math.round(score),complaints:n,sum:sum,silent:silent};
}
/* The hero of a closed day and the badge under it. Both are drawn here as comic-book busts, facing the viewer, and both are
   people of the game's own: on the privacy desk a square-jawed hero in teal with an amber cape and a padlock on the chest; in the
   AI office a woman with red-tinted glasses, a teal cape and a node in a hexagon; in the Cyber bureau a figure with a copper braid, a wreath of light and a keyhole shield. No figure, emblem or colours of an existing hero. */
function heroSvg(kind){
  function dots(col,op){var s='';for(var y=8;y<190;y+=12)for(var x=(y/12%2?8:14);x<360;x+=12)s+='<circle cx="'+x+'" cy="'+y+'" r="'+(1.2+1.6*(y/190)).toFixed(2)+'"/>';return '<g fill="'+col+'" opacity="'+op+'">'+s+'</g>';}
  function rays(cx,cy,col,op){var s='',n=14;for(var i=0;i<n;i++){var a=i/n*Math.PI*2,b=a+Math.PI/n*.9;s+='<path d="M'+cx+' '+cy+' L'+(cx+Math.cos(a)*330).toFixed(1)+' '+(cy+Math.sin(a)*330).toFixed(1)+' L'+(cx+Math.cos(b)*330).toFixed(1)+' '+(cy+Math.sin(b)*330).toFixed(1)+' Z"/>';}return '<g class="hrays" fill="'+col+'" opacity="'+op+'">'+s+'</g>';}
  var k,L;
  if(kind==='ai'){
    k='#070b16';L='stroke="'+k+'" stroke-linejoin="round" stroke-linecap="round"';
    return '<svg viewBox="0 0 360 190" role="img" aria-label="'+HERO.ai.alt+'">'
      +'<rect width="360" height="190" fill="#0d1428"/>'+rays(180,70,'#1b2743',.9)+dots('#34436f',.55)
      +'<g class="hdrift" fill="#151e34" stroke="#34436f" stroke-width="1.5"><rect x="14" y="30" width="58" height="36" rx="6"/><rect x="292" y="22" width="54" height="34" rx="6"/></g>'
      +'<g class="hdrift" fill="#6f7da6"><rect x="22" y="40" width="30" height="3" rx="1.5"/><rect x="22" y="48" width="42" height="3" rx="1.5"/><rect x="300" y="32" width="36" height="3" rx="1.5"/><rect x="300" y="40" width="24" height="3" rx="1.5"/></g>'
      +'<g class="hin"><g class="hbob">'
      /* cape */
      +'<path class="hcape" d="M124 112 C84 126 58 162 40 196 L320 196 C302 162 276 126 236 112 Z" fill="#3aa79c" '+L+' stroke-width="3.5"/>'
      +'<path d="M124 112 C100 136 86 166 80 196 L40 196 C58 162 84 126 124 112 Z M236 112 C260 136 274 166 280 196 L320 196 C302 162 276 126 236 112 Z" fill="#23756d"/>'
      /* shoulders and chest */
      +'<path d="M102 196 L106 156 C106 134 122 120 146 114 L166 106 Q180 114 194 106 L214 114 C238 120 254 134 254 156 L258 196 Z" fill="#55689f" '+L+' stroke-width="3.5"/>'
      +'<path d="M106 156 C106 172 105 186 102 196 L128 196 C126 180 128 166 133 154 C124 146 110 146 106 156 Z M254 156 C254 172 255 186 258 196 L232 196 C234 180 232 166 227 154 C236 146 250 146 254 156 Z" fill="#3c4a7c"/>'
      +'<path d="M112 140 C118 128 132 120 146 117 M248 140 C242 128 228 120 214 117" fill="none" stroke="#7ea6ff" stroke-width="3" stroke-linecap="round"/>'
      +'<path d="M128 196 C126 180 128 166 133 154 M232 196 C234 180 232 166 227 154 M150 158 Q166 170 180 163 Q194 170 210 158" fill="none" '+L+' stroke-width="2.6"/>'
      /* emblem: a node in a hexagon */
      +'<path d="M180 136 l15 8.500 v17 l-15 8.500 l-15 -8.500 v-17 z" fill="#151e34" stroke="#a593ff" stroke-width="3" stroke-linejoin="round"/><circle cx="180" cy="153" r="5" fill="#5ad1c5" class="hvis"/>'
      /* collar and neck */
      +'<path d="M165 88 L164 108 Q180 118 196 108 L195 88 Z" fill="#b8744f" '+L+' stroke-width="3"/>'
      +'<path d="M160 102 L158 116 Q180 130 202 116 L200 102 Q180 114 160 102 Z" fill="#2a3358" '+L+' stroke-width="3"/>'
      /* hair behind, face, hair in front */
      +'<path d="M146 60 C140 24 160 6 182 6 C206 6 222 26 214 60 C214 76 212 88 206 96 L196 90 L164 90 L154 96 C148 88 146 76 146 60 Z" fill="#3a2a5c" '+L+' stroke-width="3.2"/>'
      +'<path d="M155 50 C155 30 166 20 180 20 C194 20 205 30 205 50 L205 62 C205 78 194 91 180 94 C166 91 155 78 155 62 Z" fill="#c9825b" '+L+' stroke-width="3"/>'
      +'<path d="M205 46 C204 62 201 74 194 82 C202 76 205 66 205 54 Z" fill="#9c5f3f"/>'
      +'<path d="M153 54 C150 34 160 18 180 16 C200 16 210 32 207 52 C202 40 196 32 186 28 C176 36 164 42 153 54 Z" fill="#3a2a5c" '+L+' stroke-width="2.6"/>'
      +'<path d="M162 30 C168 24 176 21 184 21" fill="none" stroke="#a593ff" stroke-width="2.4" stroke-linecap="round"/>'
      /* her eyes, and over them the glasses: one red-tinted pane in a thin frame, with a glint */
      +'<path d="M160.500 46.500 L174 49 M199.500 46.500 L186 49" fill="none" '+L+' stroke-width="3.400"/>'
      +'<path d="M161 56 Q167.500 51.500 174.500 56 Q167.500 60 161 56 Z M199 56 Q192.500 51.500 185.500 56 Q192.500 60 199 56 Z" fill="#fff" '+L+' stroke-width="1.800"/>'
      +'<circle cx="168" cy="55.800" r="2.900" fill="#3a2a5c"/><circle cx="192" cy="55.800" r="2.900" fill="#3a2a5c"/><circle cx="168.900" cy="54.900" r=".9" fill="#fff"/><circle cx="192.900" cy="54.900" r=".9" fill="#fff"/>'
      +'<path d="M153 51.500 L147.500 49.500 M207 51.500 L212.500 49.500" fill="none" stroke="#ff8a8f" stroke-width="2.200" stroke-linecap="round"/>'
      +'<path d="M152.500 50 Q180 46.500 207.500 50 L206 60 Q197.500 66 188.500 62.800 L180 60 L171.500 62.800 Q162.500 66 154 60 Z" fill="#ff3348" fill-opacity=".34" stroke="#ff8a8f" stroke-width="2.200" stroke-linejoin="round"/>'
      +'<path class="hvis" d="M158.500 53 L171 51.800 M161 56.300 L165.500 55.800" fill="none" stroke="#ffe1e3" stroke-width="1.600" stroke-linecap="round"/>'
      +'<path d="M180 66 L178.500 73 Q180 75 183 74" fill="none" '+L+' stroke-width="2"/>'
      +'<path d="M172 81 Q180 85.500 188 81" fill="none" '+L+' stroke-width="2.6"/><path d="M175 85.500 Q180 87.500 185 85.500" fill="none" stroke="#9c5f3f" stroke-width="2" stroke-linecap="round"/>'
      +'</g></g></svg>';
  }
  if(kind==='cyber'){ /* The Cyber Defender. A demigod of the game's own: copper hair in a braid, a wreath of light,
     seams of light on one cheek and the shoulders, an ink-blue cloak held by a key, a keyhole shield on the chest. */
    k='#162029';L='stroke="'+k+'" stroke-linejoin="round" stroke-linecap="round"';
    var lv='',q,side;
    for(side=0;side<2;side++)for(q=0;q<6;q++){
      var u=.04+q*.184,A=[150.500,51],Cc=[146,22],B=[176,11.500],
        px=(1-u)*(1-u)*A[0]+2*u*(1-u)*Cc[0]+u*u*B[0],py=(1-u)*(1-u)*A[1]+2*u*(1-u)*Cc[1]+u*u*B[1],
        tx=2*(1-u)*(Cc[0]-A[0])+2*u*(B[0]-Cc[0]),ty=2*(1-u)*(Cc[1]-A[1])+2*u*(B[1]-Cc[1]),
        ang=Math.atan2(ty,tx)*180/Math.PI-(q%2?34:-30);
      if(side){px=360-px;ang=180-ang;}
      lv+='<ellipse cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" rx="5.6" ry="2.3" transform="rotate('+ang.toFixed(1)+' '+px.toFixed(1)+' '+py.toFixed(1)+')"/>';
    }
    var braid='',bq;for(bq=0;bq<6;bq++)braid+='<ellipse cx="'+(149-bq*3.1).toFixed(1)+'" cy="'+(80+bq*11.5).toFixed(1)+'" rx="'+(8.6-bq*.45).toFixed(1)+'" ry="7.2" transform="rotate('+(bq%2?24:-24)+' '+(149-bq*3.1).toFixed(1)+' '+(80+bq*11.5).toFixed(1)+')"/>';
    return '<svg viewBox="0 0 360 190" role="img" aria-label="'+HERO.cyber.alt+'">'
      +'<rect width="360" height="190" fill="#40586c"/>'+rays(180,70,'#4c657a',.9)+dots('#6a8499',.5)
      /* two index cards drifting behind */
      +'<g class="hdrift" fill="#f3ead2" stroke="#162029" stroke-width="1.5"><rect x="14" y="28" width="60" height="38" rx="3"/><rect x="290" y="20" width="56" height="36" rx="3"/></g>'
      +'<g class="hdrift"><rect x="14" y="37" width="60" height="2" fill="#cf4a30"/><rect x="290" y="29" width="56" height="2" fill="#cf4a30"/>'
      +'<g fill="#8399a8"><rect x="22" y="46" width="34" height="3" rx="1.5"/><rect x="22" y="54" width="44" height="3" rx="1.5"/><rect x="298" y="38" width="38" height="3" rx="1.5"/><rect x="298" y="46" width="26" height="3" rx="1.5"/></g></g>'
      +'<g class="hin"><g class="hbob">'
      /* the cloak */
      +'<path class="hcape" d="M112 110 C74 126 50 162 34 196 L326 196 C310 162 286 126 248 110 Z" fill="#2a4062" '+L+' stroke-width="3.5"/>'
      +'<path d="M112 110 C90 136 78 166 72 196 L34 196 C50 162 74 126 112 110 Z M248 110 C270 136 282 166 288 196 L326 196 C310 162 286 126 248 110 Z" fill="#1b2b45"/>'
      /* shoulders and chest: a tunic of slate under the cloak */
      +'<path d="M96 196 L100 154 C100 131 118 117 145 111 L165 103 Q180 112 195 103 L215 111 C242 117 260 131 260 154 L264 196 Z" fill="#5d7689" '+L+' stroke-width="3.5"/>'
      +'<path d="M100 154 C100 172 99 186 96 196 L124 196 C122 180 124 166 130 153 C120 145 104 145 100 154 Z M260 154 C260 172 261 186 264 196 L236 196 C238 180 236 166 230 153 C240 145 256 145 260 154 Z" fill="#445a6c"/>'
      +'<path d="M124 196 C122 180 124 166 130 153 M236 196 C238 180 236 166 230 153 M146 156 Q165 171 180 162 Q195 171 214 156" fill="none" '+L+' stroke-width="2.7"/>'
      /* the cloak over both shoulders, and the seams of light in it */
      +'<path d="M145 111 C124 116 106 128 100 150 C112 140 128 134 146 132 L160 118 Z M215 111 C236 116 254 128 260 150 C248 140 232 134 214 132 L200 118 Z" fill="#2a4062" '+L+' stroke-width="3"/>'
      +'<g class="hvis" fill="none" stroke="#ffcf6b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M108 144 l11 -9 l12 1 l9 -9"/><path d="M252 144 l-11 -9 l-12 1 l-9 -9"/></g>'
      +'<g fill="#ffe7a8"><circle cx="119" cy="135" r="2"/><circle cx="131" cy="136" r="2"/><circle cx="241" cy="135" r="2"/><circle cx="229" cy="136" r="2"/></g>'
      /* the chain of the cloak and its clasp, a key */
      +'<path d="M150 124 Q180 140 210 124" fill="none" stroke="#162029" stroke-width="5.4" stroke-linecap="round"/><path d="M150 124 Q180 140 210 124" fill="none" stroke="#d6ae52" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 5.2"/>'
      +'<g transform="translate(151.500 123.500) rotate(27)" '+L+' stroke-width="2.1" fill="#d6ae52"><rect x="5" y="-2" width="23" height="4" rx="1.6"/><rect x="18.500" y="2" width="3.400" height="5.600" rx=".8"/><rect x="24" y="2" width="3.400" height="4.200" rx=".8"/><circle cx="0" cy="0" r="6.400"/><circle cx="0" cy="0" r="2.400" fill="#2a4062" stroke-width="1.600"/></g>'
      /* the emblem: a round shield with a keyhole in its boss */
      +'<circle cx="180" cy="158" r="20" fill="#d6ae52" '+L+' stroke-width="3"/><circle cx="180" cy="158" r="14.500" fill="#33495c" '+L+' stroke-width="2.4"/>'
      +'<path d="M180 150 a4.200 4.200 0 0 1 2.300 7.700 l2 8.300 h-8.600 l2 -8.300 a4.200 4.200 0 0 1 2.300 -7.700 z" fill="#f3ead2" '+L+' stroke-width="1.8"/>'
      +'<path class="hvis" d="M167 150 a15 15 0 0 1 9 -6" fill="none" stroke="#fff1c9" stroke-width="2" stroke-linecap="round"/>'
      /* neck and collar */
      +'<path d="M162 86 L161 108 Q180 120 199 108 L198 86 Z" fill="#c08a64" '+L+' stroke-width="3"/>'
      +'<path d="M162.500 100 Q180 111 197.500 100 L197.500 90 L162.500 90 Z" fill="#94623f"/>'
      +'<path d="M157 103 L155 117 Q180 131 205 117 L203 103 Q180 116 157 103 Z" fill="#f3ead2" '+L+' stroke-width="3"/>'
      /* hair behind, the braid over one shoulder */
      +'<path d="M147 58 C141 22 161 4 182 4 C206 4 222 24 213 58 C213 72 211 82 207 90 L197 85 L163 85 L153 92 C148 82 147 70 147 58 Z" fill="#8c3f26" '+L+' stroke-width="3.2"/>'
      +'<g fill="#a24a2b" '+L+' stroke-width="2.4">'+braid+'</g><rect x="127" y="141" width="13" height="6" rx="2.5" transform="rotate(-14 133 144)" fill="#d6ae52" '+L+' stroke-width="2"/>'
      /* the face */
      +'<path d="M154 48 C154 28 166 18 180 18 C194 18 206 28 206 48 L206 64 C206 80 195 92 180 95 C165 92 154 80 154 64 Z" fill="#c9926b" '+L+' stroke-width="3"/>'
      +'<path d="M206 46 C205 62 202 76 195 84 C203 77 206 66 206 54 Z" fill="#a06e4b"/>'
      +'<path d="M151.500 54 C148 31 160 15 180 14 C200 14 212 31 208.500 54 C204 41 197 32 188 27.500 C178 34 165 41 151.500 54 Z" fill="#8c3f26" '+L+' stroke-width="2.6"/>'
      +'<path d="M162 28 C168 22 176 19 185 19" fill="none" stroke="#c8693f" stroke-width="2.4" stroke-linecap="round"/>'
      /* the wreath of light */
      +'<g class="hvis"><path d="M150.500 51 Q146 22 176 11.500 M209.500 51 Q214 22 184 11.500" fill="none" stroke="#ffcf6b" stroke-opacity=".4" stroke-width="8" stroke-linecap="round"/></g>'
      +'<g fill="#ffd77e" stroke="#8a5a06" stroke-width="1.1">'+lv+'</g>'
      /* brows, eyes with amber in them, the seam of light on the cheek, nose, mouth */
      +'<path d="M160 45.500 L174 48.500 M200 45.500 L186 48.500" fill="none" '+L+' stroke-width="3.6"/>'
      +'<path d="M160.500 55.500 Q167.500 51 175 55.500 Q167.500 59.500 160.500 55.500 Z M199.500 55.500 Q192.500 51 185 55.500 Q192.500 59.500 199.500 55.500 Z" fill="#fff" '+L+' stroke-width="1.9"/>'
      +'<circle cx="168" cy="55.300" r="2.900" fill="#f2a41c"/><circle cx="192" cy="55.300" r="2.900" fill="#f2a41c"/><circle cx="168" cy="55.300" r="1.200" fill="'+k+'"/><circle cx="192" cy="55.300" r="1.200" fill="'+k+'"/><circle cx="168.900" cy="54.400" r=".8" fill="#fff"/><circle cx="192.900" cy="54.400" r=".8" fill="#fff"/>'
      +'<g class="hvis"><path d="M159.500 63 l4.500 5.500 l-2 6.500 l5.500 5.500" fill="none" stroke="#ffcf6b" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="164" cy="68.500" r="1.500" fill="#ffe7a8"/><circle cx="162" cy="75" r="1.500" fill="#ffe7a8"/></g>'
      +'<path d="M180 57 L178.500 67.500 Q180 70 184 68.500" fill="none" '+L+' stroke-width="2.1"/>'
      +'<path d="M172 80.500 Q180 84.500 188 80.500" fill="none" '+L+' stroke-width="2.6"/><path d="M175.500 85.500 Q180 87.500 184.500 85.500" fill="none" stroke="#a06e4b" stroke-width="2" stroke-linecap="round"/>'
      +'</g></g></svg>';
  }
  k='#24160f';L='stroke="'+k+'" stroke-linejoin="round" stroke-linecap="round"';
  return '<svg viewBox="0 0 360 190" role="img" aria-label="'+HERO.privacy.alt+'"><defs><linearGradient id="hsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd6cf"/><stop offset="1" stop-color="#fff4dc"/></linearGradient></defs>'
    +'<rect width="360" height="190" fill="url(#hsk)"/>'+rays(180,70,'#fff',.28)+dots('#2fa7a0',.2)
    +'<g class="hin"><g class="hbob">'
    /* cape */
    +'<path class="hcape" d="M116 108 C76 124 52 162 36 196 L324 196 C308 162 284 124 244 108 Z" fill="#f2b632" '+L+' stroke-width="3.5"/>'
    +'<path d="M116 108 C92 134 80 166 74 196 L36 196 C52 162 76 124 116 108 Z M244 108 C268 134 280 166 286 196 L324 196 C308 162 284 124 244 108 Z" fill="#c98a06"/>'
    /* shoulders and chest */
    +'<path d="M92 196 L96 152 C96 128 114 114 142 108 L164 100 Q180 110 196 100 L218 108 C246 114 264 128 264 152 L268 196 Z" fill="#2fa7a0" '+L+' stroke-width="3.5"/>'
    +'<path d="M96 152 C96 170 95 186 92 196 L122 196 C120 178 122 164 128 150 C118 142 100 142 96 152 Z M264 152 C264 170 265 186 268 196 L238 196 C240 178 238 164 232 150 C242 142 260 142 264 152 Z" fill="#23807a"/>'
    +'<path d="M104 136 C110 124 126 116 142 112 M256 136 C250 124 234 116 218 112" fill="none" stroke="#7fd6cf" stroke-width="3.2" stroke-linecap="round"/>'
    +'<path d="M122 196 C120 178 122 164 128 150 M238 196 C240 178 238 164 232 150 M144 152 Q164 168 180 159 Q196 168 216 152" fill="none" '+L+' stroke-width="2.8"/>'
    /* emblem: a padlock on a round plate */
    +'<circle cx="180" cy="150" r="19" fill="#fff4dc" '+L+' stroke-width="3"/><rect x="170" y="148" width="20" height="15" rx="3.500" fill="#f2b632" '+L+' stroke-width="2.600"/><path d="M174 148 v-5 a6 6 0 0 1 12 0 v5" fill="none" '+L+' stroke-width="2.600"/><circle cx="180" cy="155.500" r="2.300" fill="'+k+'"/>'
    /* neck */
    +'<path d="M160 84 L159 106 Q180 119 201 106 L200 84 Z" fill="#e0ae82" '+L+' stroke-width="3"/>'
    +'<path d="M160.500 101 Q180 112 199.500 101 L199.500 88 L160.500 88 Z" fill="#b98157"/>'
    /* ears, head */
    +'<path d="M153 52 c-7 -3 -10 5 -6 13 c2 4 5 4 6 2 z M207 52 c7 -3 10 5 6 13 c-2 4 -5 4 -6 2 z" fill="#f3c79e" '+L+' stroke-width="2.800"/>'
    +'<path d="M152 46 C152 26 164 16 180 16 C196 16 208 26 208 46 L208 74 Q207 86 198 92 Q190 98 184 98 L176 98 Q170 98 162 92 Q153 86 152 74 Z" fill="#f3c79e" '+L+' stroke-width="3.200"/>'
    +'<path d="M208 46 L208 74 Q207 86 198 92 Q193 96 188 97.500 C197 90 202 76 203 60 Z" fill="#d79f73"/>'
    /* mouth, chin and hair */
    +'<path d="M170 79 Q180 84.500 190 79" fill="none" '+L+' stroke-width="2.800"/><path d="M176 85 h8" fill="none" stroke="#d79f73" stroke-width="2.200" stroke-linecap="round"/>'
    +'<path d="M174.500 91 Q180 94 185.500 91" fill="none" stroke="#b98157" stroke-width="2" stroke-linecap="round"/>'
    +'<path d="M150 50 C144 24 160 6 182 6 C204 6 216 24 210 50 C208 40 204 33 197 29 C186 33 172 33 162 28 C156 33 152 41 150 50 Z" fill="#6b3f22" '+L+' stroke-width="3"/>'
    +'<path d="M164 20 C170 14 178 12 187 13" fill="none" stroke="#a9744a" stroke-width="2.600" stroke-linecap="round"/>'
    /* brows, eyes, nose */
    +'<path d="M158.500 44 L174 47.500 M201.500 44 L186 47.500" fill="none" '+L+' stroke-width="4.200"/>'
    +'<path d="M160 54 Q167 49.500 175 54 Q167 58 160 54 Z M200 54 Q193 49.500 185 54 Q193 58 200 54 Z" fill="#fff" '+L+' stroke-width="2"/>'
    +'<circle cx="168" cy="53.800" r="2.800" fill="#1f6d68"/><circle cx="192" cy="53.800" r="2.800" fill="#1f6d68"/><circle cx="168" cy="53.800" r="1.200" fill="'+k+'"/><circle cx="192" cy="53.800" r="1.200" fill="'+k+'"/>'
    +'<path d="M180 55 L178 66 Q180 69 184 67.500" fill="none" '+L+' stroke-width="2.200"/>'
    +'</g></g></svg>';
}
function badgeSvg(kind){
  if(kind==='cyber')return '<svg viewBox="0 0 64 74" aria-hidden="true"><path d="M20 40 l-8 30 l11 -7 l6 9 l5 -26 z M44 40 l8 30 l-11 -7 l-6 9 l-5 -26 z" fill="#2a4062" stroke="#162029" stroke-width="2.500" stroke-linejoin="round"/>'
    +'<circle cx="32" cy="27" r="24" fill="#d6ae52" stroke="#162029" stroke-width="3"/><circle cx="32" cy="27" r="17" fill="#33495c" stroke="#162029" stroke-width="2"/>'
    +'<path d="M32 17 a5 5 0 0 1 2.800 9.200 l2.400 9.800 h-10.400 l2.400 -9.800 a5 5 0 0 1 2.800 -9.200 z" fill="#f3ead2" stroke="#162029" stroke-width="2" stroke-linejoin="round"/></svg>';
  if(kind==='ai')return '<svg viewBox="0 0 64 74" aria-hidden="true"><path d="M20 40 l-8 30 l11 -7 l6 9 l5 -26 z M44 40 l8 30 l-11 -7 l-6 9 l-5 -26 z" fill="#7ea6ff" stroke="#0b1120" stroke-width="2.500" stroke-linejoin="round"/>'
    +'<circle cx="32" cy="27" r="24" fill="#151e34" stroke="#5ad1c5" stroke-width="3"/><circle cx="32" cy="27" r="18" fill="none" stroke="#34436f" stroke-width="1.500"/>'
    +'<path d="M32 13 l11 6.500 v13 l-11 6.500 l-11 -6.500 v-13 z" fill="#1b2743" stroke="#a593ff" stroke-width="2.200" stroke-linejoin="round"/><circle cx="32" cy="26" r="4" fill="#5ad1c5"/></svg>';
  return '<svg viewBox="0 0 64 74" aria-hidden="true"><path d="M20 40 l-8 30 l11 -7 l6 9 l5 -26 z M44 40 l8 30 l-11 -7 l-6 9 l-5 -26 z" fill="#ef6a4c" stroke="#3b2418" stroke-width="2.500" stroke-linejoin="round"/>'
    +'<circle cx="32" cy="27" r="24" fill="#f2b632" stroke="#3b2418" stroke-width="3"/><circle cx="32" cy="27" r="17" fill="#fff4dc" stroke="#3b2418" stroke-width="2"/>'
    +'<rect x="23" y="25" width="18" height="14" rx="3.500" fill="#2fa7a0" stroke="#3b2418" stroke-width="2.500"/><path d="M27 25 v-4.500 a5 5 0 0 1 10 0 v4.500" fill="none" stroke="#3b2418" stroke-width="2.500"/><circle cx="32" cy="32" r="2" fill="#3b2418"/></svg>';
}
function heroBlock(kind,clean){
  var H=HERO[kind],d=el('div','hero '+kind),pic=el('div','hero-pic');pic.innerHTML=heroSvg(kind);d.appendChild(pic);
  d.appendChild(el('p','hero-line',H.line));d.appendChild(el('p','hero-sub',clean?H.clean:H.sub));
  return d;
}
function badgeBlock(kind,won,clean){
  var H=HERO[kind],d=el('div','badge '+kind+(won?'':' locked')),pic=el('span','badge-pic'),tx=el('span','badge-text');pic.innerHTML=badgeSvg(kind);
  d.appendChild(pic);
  if(won){
    var when=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
    tx.appendChild(el('strong',null,'Badge: '+H.name));tx.appendChild(el('span',null,LEVELS[level].name+', '+when+(clean?', '+HERO.spotless:'')));
  }else{tx.appendChild(el('strong',null,H.name));tx.appendChild(el('span',null,HERO.locked));}
  d.appendChild(tx);return d;
}
/* ---------- The badges of closed days ----------
   A day that the authority closes without measures earns the badge of the place where it was played. Earned badges are
   kept with the last result (KEY_LAST), so that Reset and Delete saved data remove them with it, and they are shown as
   medals at the right end of the footer: the bottom right corner of the game, at every size. A star on a medal is for a
   spotless day. A day that was closed before badges were kept counts if it is still the last result. Second tries do
   not earn a badge: they do not change the day's result (see "A second try"). */
var KINDS=['privacy','ai','cyber'],shelfEl=$('shelf'),shelfKey=null,memBadges=null;
var STAR_SVG='<svg class="star" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5L12.23 6.93L18.08 7.37L13.61 11.17L15 16.88L10 13.8L5 16.88L6.39 11.17L1.92 7.37L7.77 6.93Z" fill="#ffd95a" stroke="#3b2418" stroke-width="1.800" stroke-linejoin="round"/></svg>';
function badgesOf(last){
  var b={},s=last&&last.badges&&typeof last.badges==='object'?last.badges:null;
  KINDS.forEach(function(k){var e=s&&s[k];if(e&&num(e.at,0)>0){b[k]={at:num(e.at,0)};if(num(e.star,0)>0)b[k].star=num(e.star,0);}});
  if(last&&!s&&last.level==='closed')KINDS.forEach(function(k){if(LEVELS[k].name===last.desk)b[k]={at:num(last.at,0)||Date.now()};});
  return b;
}
function badgesNow(){var l=sget(KEY_LAST);return l?badgesOf(l):(memBadges||{});} /* memBadges: only where the browser stores nothing */
function badgeText(k,e,n){
  var when=new Date(e.at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  return SHELF.line.replace('{name}',HERO[k].name).replace('{where}',SHELF.where[k]).replace('{date}',when)+(e.star?SHELF.star:'')+(n>=KINDS.length?SHELF.all:SHELF.count.replace('{k}',n));
}
/* How large the medals are, and how far apart (width and gap in pixels): as large as the window allows, and then smaller
   and closer together until the standing help beside them is whole again. Inka's line is a bubble that may be as wide as
   the footer: it is told how much of the footer the medals take (--shelf). */
var SHELF_SIZES=[[52,6],[40,6],[30,-7],[30,-18],[26,-20]];
function shelfFit(){
  if(!shelfEl)return;
  if(!shelfEl.hidden&&!hintEl.classList.contains('talk')){
    var lv=(window.innerWidth<=560||window.innerHeight<=480)?2:(window.innerWidth<=820?1:0);
    for(;;){
      shelfEl.style.setProperty('--mw',SHELF_SIZES[lv][0]+'px');shelfEl.style.setProperty('--mg',SHELF_SIZES[lv][1]+'px');
      if(lv>=SHELF_SIZES.length-1||footEl.scrollHeight<=footEl.clientHeight+6)break;
      lv++;
    }
  }
  hintEl.style.setProperty('--shelf',shelfEl.hidden?'0px':(shelfEl.offsetWidth+10)+'px');
}
function paintShelf(fresh){ /* fresh: the badge that was earned, or got its star, just now */
  if(!shelfEl)return;
  var b=badgesNow(),ks=KINDS.filter(function(k){return b[k];}),key=ks.map(function(k){return k+(b[k].star?'*':'');}).join(' ');
  if(key===shelfKey&&!fresh)return;
  shelfKey=key;shelfEl.innerHTML='';
  ks.forEach(function(k){
    var t=badgeText(k,b[k],ks.length),bt=el('button','medal '+k+(b[k].star?' starred':'')+(fresh===k?' fresh':''));
    bt.type='button';bt.innerHTML=badgeSvg(k)+(b[k].star?STAR_SVG:'');bt.title=t;bt.setAttribute('aria-label',t);
    bt.addEventListener('click',function(){say(t,true);if(state==='play')canvas.focus();});
    bt.addEventListener('animationend',function(){bt.classList.remove('fresh');});
    shelfEl.appendChild(bt);
  });
  shelfEl.hidden=!ks.length;shelfFit();footLift();
}
function endDay(){
  state='end';hush();var v=verdict();
  /* this day is over: a day that waits in another place becomes the saved one, and carries the third with it */
  var waitK=Object.keys(stash).filter(function(k){return k!==level&&stash[k];});
  if(waitK.length){var w0=stash[waitK[0]];w0.others=waitK.slice(1).map(function(k){return stash[k];});w0.other=w0.others[0]||null;sset(KEY_SAVE,w0);delete w0.others;delete w0.other;}else sdel(KEY_SAVE);
  /* the badge of this place: earned by a closed day, and its star by a spotless one. Kept with the last result. */
  var bd=badgesNow(),now=Date.now(),fresh='';
  if(v.level==='closed'){
    if(!bd[level]){bd[level]={at:now};fresh=level;}
    if(!bd[level].star&&log.every(function(l){return l.grade==='good';})){bd[level].star=now;fresh=level;}
  }
  memBadges=sset(KEY_LAST,{desk:LEVELS[level].name,level:v.level,trust:Math.round(meters.trust),risk:Math.round(meters.risk),att:Math.round(meters.att),hints:hints,at:now,badges:bd})?null:bd;
  paintEnd(v,true);paintShelf(fresh);
}
/* The card of the day's end. first: shown for the first time. After second tries it is painted again: the verdict is
   the same, because it is made of the first answers, and the list says how the second tries went. */
function paintEnd(v,first){
  card.innerHTML='';
  card.appendChild(el('div','eyebrow','17:00, end of the day'));
  /* What the day's end says depends on the place (the AI Act knows no reprimand), on whether anything went wrong at all,
     and on what happened to the letter. */
  var office=level==='ai'||level==='cyber',clean=log.every(function(l){return l.grade==='good';}), /* the bureau words its day's end as the AI office does */
    insp=log.filter(function(l){return l.id==='inspect';})[0],ig=insp?insp.grade:'missed';
  var titles=office?{closed:'File closed',reprimand:'Findings and a date to fix them',fine:'A formal case is opened'}
    :{closed:'Case closed',reprimand:'Reprimand and an order to fix',fine:'A fine is on its way'};
  var texts={
    closed:clean?'The authority found nothing to act on. A quiet day like this is what good '+(level==='cyber'?'security work':office?'AI governance':'privacy work')+' looks like from the outside.'
      :'The authority closes the file without measures. Not everything went right today, but what went wrong was limited.',
    reprimand:(office?'No penalty this time.':'No fine this time.')+' The authority sets a date for the fixes and will check that they were made.',
    fine:v.silent?(v.complaints?'The authority opens a formal case. What decided it was the letter you did not answer, as much as the day itself.'
        :'The authority opens a formal case. The day gave it nothing to act on: what decided it was the letter you did not answer.')
      :ig==='part'?'The authority opens a formal case. Too much was left unfixed during the day, and part of your answer to its letter turned out to be wrong.'
      :'The authority opens a formal case. You answered its letter properly, but too much was left unfixed during the day.'
  };
  if(level==='cyber')texts.fine=texts.fine.replace('the letter you did not answer','the final report you did not send').replace('part of your answer to its letter turned out to be wrong','part of your final report turned out to be wrong').replace('You answered its letter properly','You sent the final report properly');
  var quips={closed:clean?'A spotless day. The machine that shrank you is being unplugged as we speak. Probably.'
      :'Closed. Not spotless, but closed. I stamped it before anyone could look again.',
    reprimand:'Not a disaster. Not a triumph. I have stamped "could do better" on your forehead. It will wash off.',
    fine:office?'Well. On the bright side, you are very small, so the case file looks enormous from every angle.'
      :'Well. On the bright side, you are very small, so the fine looks enormous from every angle.'};
  var h=el('h2','verdict '+v.level,titles[v.level]);h.id='card-title';card.appendChild(h);
  card.appendChild(el('p',null,texts[v.level]));
  var kind=level==='cyber'?'cyber':(office?'ai':'privacy'),won=v.level==='closed';
  if(won){card.appendChild(heroBlock(kind,clean));if(first)sfx.hero();}
  card.appendChild(sayBlock(quips[v.level]));
  card.appendChild(badgeBlock(kind,won,clean));
  var fin=el('div','final');
  fin.appendChild(el('span',null,'Trust '+Math.round(meters.trust)));
  fin.appendChild(el('span',null,'Risk '+Math.round(meters.risk)));
  fin.appendChild(el('span',null,'Regulator attention '+Math.round(meters.att)));
  fin.appendChild(el('span',null,'Hints used '+hints));
  fin.appendChild(el('span',null,'Advice asked '+adviceCount()));
  card.appendChild(fin);
  if(v.sum){
    card.appendChild(el('p','note','If each situation that went wrong were fined at the median for its pattern on the list, the total would be EUR '+v.sum.toLocaleString('en-GB')+'. This is an illustration and not a prediction: a real fine depends on the facts, the data and the organisation.'));
  }
  /* second tries: what was not the best answer can be taken again, as a rehearsal */
  var wrong=log.filter(function(l){return l.grade!=='good';}),left=redoLeft(),rbtn=null,rnote='';
  if(wrong.length){
    var nW=wrong.length,nL=left.length,nK=nW-nL;
    rnote=!nL?(nW===1?REDO.all1:REDO.allN.replace('{n}',nW)):nK?REDO.some.replace('{k}',nK).replace('{n}',nW):(nW===1?REDO.ask1:REDO.askN.replace('{n}',nW));
    card.appendChild(el('p','redo-note',rnote));
    if(!nL)card.appendChild(sayBlock(REDO.quip));
    else{
      var rrow=el('div','row redo-row');rbtn=el('button','primary',nK?(nL===1?REDO.left1:REDO.leftN.replace('{m}',nL)):(nW===1?REDO.btn1:REDO.btnN.replace('{n}',nW)));rbtn.type='button';rbtn.setAttribute('data-redo','');
      rbtn.addEventListener('click',function(){startRedo(redoLeft().map(function(l){return l.id;}),'end');});rrow.appendChild(rbtn);card.appendChild(rrow);
    }
  }
  var ul=el('ul','log');
  log.forEach(function(l){
    var s=SITS[l.id],li=el('li'),head=el('div','head');
    head.appendChild(el('span',null,s.title));head.appendChild(el('span','grade '+l.grade,GRADE_LABEL[l.grade]));
    if(l.hint)head.appendChild(el('span','tag','hint used'));
    if(l.again&&GRADE_LABEL[l.again])head.appendChild(el('span','tag again '+l.again,REDO.tag+GRADE_LABEL[l.again].toLowerCase()));
    li.appendChild(head);li.appendChild(el('div',null,s.rule));li.appendChild(el('div','note',s.src+'.'));
    ul.appendChild(li);
  });
  card.appendChild(ul);
  var row=el('div','row');
  var again=el('button','primary','Play the day again');again.type='button';again.addEventListener('click',function(){start(level);});row.appendChild(again);
  Object.keys(LEVELS).filter(function(k){return k!==level;}).forEach(function(other){
    var ob=el('button','ghost',(stash[other]?'Back to the ':'Switch to the ')+LEVELS[other].name);ob.type='button';ob.addEventListener('click',function(){var s=stash[other];if(s){delete stash[other];resume(s);}else start(other);});row.appendChild(ob);});
  var a=el('a',null,LEVELS[level].link[0]);a.href=LEVELS[level].link[1];row.appendChild(a);
  card.appendChild(row);
  addReadBtn();overlay.hidden=false;((!first&&rbtn)?rbtn:again).focus({preventScroll:true});card.scrollTop=0;
  if(!first){var rn=card.querySelector('.redo-note');if(rn)card.scrollTop+=rn.getBoundingClientRect().top-card.getBoundingClientRect().top-card.clientHeight/3;} /* back from second tries: to the line that says how they went. The card is moved by hand: scrollIntoView would move the site page around the game as well */
  if(readOn){if(first)readCard();else if(rnote)speakLines([{text:rnote}]);}
}

/* ---------- Input ---------- */
var KEYMAP={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r',W:'u',S:'d',A:'l',D:'r'};
window.addEventListener('keydown',function(e){
  if(paused){if(e.key==='Escape')askClose();return;}
  if(redo){ /* a second try has the card: its keys, and no others */
    if(e.key==='Escape'){redoBack();e.preventDefault();}
    else if(!redo.done&&(e.key==='1'||e.key==='2'||e.key==='3')){redoChoose(+e.key-1);e.preventDefault();}
    else if(!redo.done&&(e.key==='h'||e.key==='H')){redoHint();e.preventDefault();}
    return;
  }
  if(state==='dialog'&&dialog&&!dialog.done&&e.key==='Escape'){leaveCard();e.preventDefault();return;}
  if(state==='dialog'&&dialog&&(dialog.npc||dialog.travel||dialog.pets)&&/^[1-9]$/.test(e.key)){var nb=card.querySelectorAll('.opt')[+e.key-1];if(nb)nb.click();e.preventDefault();return;}
  if(state==='dialog'&&dialog&&dialog.id&&!dialog.done&&(e.key==='1'||e.key==='2'||e.key==='3')){choose(+e.key-1);e.preventDefault();return;}
  if(state==='dialog'&&dialog&&!dialog.done&&(e.key==='h'||e.key==='H')){showHint();e.preventDefault();return;}
  if(state!=='play')return;
  if(e.key==='f'||e.key==='F'){if(!e.repeat)toggleFlip();e.preventDefault();return;}
  if(e.key==='n'||e.key==='N'){if(!e.repeat)goNext();e.preventDefault();return;}
  if(e.key==='p'||e.key==='P'){if(!e.repeat)openPets();e.preventDefault();return;}
  if(e.key==='e'||e.key==='E'){actHeld=true;if(!e.repeat)doAct();e.preventDefault();return;}
  if(e.key===' '){if(document.activeElement.tagName!=='BUTTON'){if(!e.repeat)doJump();e.preventDefault();}return;}
  var k=KEYMAP[e.key];if(k){keys[k]=true;target=null;e.preventDefault();}
});
window.addEventListener('keyup',function(e){var k=KEYMAP[e.key];if(k)keys[k]=false;if(e.key==='e'||e.key==='E')actHeld=false;});
window.addEventListener('blur',function(){keys={};actHeld=false;});
var pointerDown=false;
function toWorld(e){
  var r=canvas.getBoundingClientRect();
  return {x:((e.clientX-r.left)*view.dpr-view.ox)/view.s,y:((e.clientY-r.top)*view.dpr-view.oy)/view.s};
}
canvas.addEventListener('pointerdown',function(e){if(state!=='play'||paused)return;auto=null;pointerDown=true;target=toWorld(e);try{canvas.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();});
canvas.addEventListener('pointermove',function(e){if(pointerDown&&state==='play')target=toWorld(e);});
canvas.addEventListener('pointerup',function(){pointerDown=false;});
canvas.addEventListener('pointercancel',function(){pointerDown=false;});
canvas.tabIndex=0;canvas.style.outline='none';

/* ---------- Movement ---------- */
function blocked(x,y){
  var R=11,pts=[[-R,-R],[R,-R],[-R,R],[R,R]];
  for(var i=0;i<4;i++){
    var c=Math.floor((x+pts[i][0])/T),r=Math.floor((y+pts[i][1])/T);
    if(c<0||r<0||c>=COLS||r>=ROWS||solid[r*COLS+c])return true;
  }
  return false;
}
function freeTile(c,r){return c>=0&&r>=0&&c<COLS&&r<ROWS&&!solid[r*COLS+c];}
function nearestFree(c,r){
  c=Math.max(0,Math.min(COLS-1,c));r=Math.max(0,Math.min(ROWS-1,r));
  for(var d=0;d<6;d++)for(var dr=-d;dr<=d;dr++)for(var dc=-d;dc<=d;dc++){
    if(Math.max(Math.abs(dr),Math.abs(dc))===d&&freeTile(c+dc,r+dr))return [c+dc,r+dr];
  }
  return null;
}
/* Tap movement walks a route around the giant objects: breadth-first search on the tile grid. */
function route(tx,ty){return routeFrom(player.x,player.y,tx,ty);}
function routeFrom(fx,fy,tx,ty){
  var goal=nearestFree(Math.floor(tx/T),Math.floor(ty/T));if(!goal)return null;
  var sn=nearestFree(Math.floor(fx/T),Math.floor(fy/T))||[1,1],sc=sn[0],sr=sn[1],st=sr*COLS+sc,end=goal[1]*COLS+goal[0];
  var prev=new Int16Array(COLS*ROWS).fill(-1),q=[st],head=0;prev[st]=st;
  var dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
  while(head<q.length){
    var cur=q[head++];if(cur===end)break;
    var cc=cur%COLS,cr=(cur-cc)/COLS;
    for(var i=0;i<8;i++){
      var nc=cc+dirs[i][0],nr=cr+dirs[i][1];
      if(!freeTile(nc,nr))continue;
      if(i>3&&(!freeTile(nc,cr)||!freeTile(cc,nr)))continue;
      var k=nr*COLS+nc;if(prev[k]!==-1)continue;
      prev[k]=cur;q.push(k);
    }
  }
  if(prev[end]===-1)return null;
  var pts=[];
  for(var n=end;n!==st;n=prev[n])pts.unshift({x:(n%COLS+.5)*T,y:(Math.floor(n/COLS)+.5)*T});
  var direct=freeTile(Math.floor(tx/T),Math.floor(ty/T));
  if(direct&&pts.length)pts[pts.length-1]={x:tx,y:ty};
  else if(direct&&!pts.length)pts.push({x:tx,y:ty});
  return {goal:end,pts:pts};
}
/* Low objects can be hopped over; everything can be flown over. */
var LOW=new Uint8Array(COLS*ROWS);
[[20,4,1,2],[15,8,4,1],[8,12,3,1]].forEach(function(f){for(var r=f[1];r<f[1]+f[3];r++)for(var c=f[0];c<f[0]+f[2];c++)LOW[r*COLS+c]=1;});
function passable(x,y){
  if(player.fly||player.drift)return x>T+11&&y>T+11&&x<W-T-11&&y<H-T-11;
  var R=11,pts=[[-R,-R],[R,-R],[-R,R],[R,R]],hop=player.z>14;
  for(var i=0;i<4;i++){
    var c=Math.floor((x+pts[i][0])/T),r=Math.floor((y+pts[i][1])/T);
    if(c<0||r<0||c>=COLS||r>=ROWS)return false;
    var k=r*COLS+c;if(solid[k]&&!(hop&&LOW[k]))return false;
  }
  return true;
}
function doJump(){
  if(state!=='play'||paused)return;
  auto=null; /* Space takes the flight back from the Next button */
  if(player.fly){player.fly=false;player.vz=0;sfx.flop();return;}
  if(player.z<=0.500&&!player.drift){player.vz=280;player.z=1;sfx.jump();llama.hopT=.16;return;}
  if(player.fuel>0.200){
    player.fly=true;sfx.flip();
    if(!player.flew){player.flew=true;say('A paper plane. Of course. Hold on to something.');}
  }
}
function air(dt){
  var wasDrift=player.drift;player.drift=false;
  if(player.fly){
    player.fuel-=dt/3;player.z+=(46-player.z)*Math.min(1,dt*9);player.vz=0;
    if(player.fuel<=0){player.fuel=0;player.fly=false;}
  }else if(player.z>0){
    if(player.z<=8&&blocked(player.x,player.y)){ /* coming down on top of something: slide off to the nearest free spot */
      player.z=8;player.vz=0;
      if(!wasDrift&&Math.floor(player.x/T)===6&&Math.floor(player.y/T)===1)ringBell();
      if(!wasDrift&&Math.floor(player.x/T)===20&&(Math.floor(player.y/T)===4||Math.floor(player.y/T)===5))clickMouse();
      if(!wasDrift){var lc=Math.floor(player.x/T),lr=Math.floor(player.y/T);
        if((lc===11||lc===12)&&(lr===8||lr===9)&&!isActive('breach'))ringClock();
        else if(level!=='ai'&&lc>=2&&lc<=4&&(lr===2||lr===3))ringPhone();
        else if(level==='privacy'&&(lc===8||lc===9)&&lr>=1&&lr<=3)ringMobile();}
      player.drift=true;
      var nf=nearestFree(Math.floor(player.x/T),Math.floor(player.y/T));
      if(nf){var dx=(nf[0]+.5)*T-player.x,dy=(nf[1]+.5)*T-player.y,d=Math.hypot(dx,dy)||1,st=Math.min(d,300*dt);player.x+=dx/d*st;player.y+=dy/d*st;}
    }else{
      player.vz-=900*dt;player.z+=player.vz*dt;
      if(player.z<=8&&blocked(player.x,player.y)){player.z=8;player.vz=0;}
      else if(player.z<=0){
        player.z=0;player.vz=0;
        if(!reduceMotion)for(var i=0;i<5;i++)parts.push({k:'dust',x:player.x+(Math.random()-.5)*18,y:player.y+7,vx:(Math.random()-.5)*60,vy:-10,life:.4,max:.4,size:5});
      }
    }
  }else player.fuel=Math.min(1,player.fuel+dt/3);
}
var EDGE={x0:T+12,x1:W-T-12,y0:T+12,y1:H-T-12};
function wrapTo(x,y){
  if(player.z<=0&&blocked(x,y)){ /* something stands at the far edge: come out beside it */
    var nf=nearestFree(Math.floor(x/T),Math.floor(y/T));if(!nf)return;
    x=(nf[0]+.5)*T;y=(nf[1]+.5)*T;
  }
  player.x=x;player.y=y;target=null;path=null;view.init=false;sfx.wrap();
}
function move(dt){
  stepAuto();air(dt);
  var up=player.z>0,vx=(keys.r?1:0)-(keys.l?1:0),vy=(keys.d?1:0)-(keys.u?1:0);
  if(vx||vy){path=null;}
  else if(target&&up){ /* in the air: straight to the point */
    path=null;var tx=target.x-player.x,ty=target.y-player.y,td=Math.hypot(tx,ty);
    if(td<8)target=null;else{vx=tx/td;vy=ty/td;}
  }
  else if(target){
    if(!path||path.tx!==target.x||path.ty!==target.y){path=route(target.x,target.y);if(path){path.tx=target.x;path.ty=target.y;}}
    if(!path||!path.pts.length){target=null;path=null;}
    else{
      var wp=path.pts[0],dx=wp.x-player.x,dy=wp.y-player.y,d=Math.hypot(dx,dy);
      if(d<6){path.pts.shift();if(!path.pts.length){target=null;path=null;}}
      else{vx=dx/d;vy=dy/d;}
    }
  }else path=null;
  var len=Math.hypot(vx,vy);player.moving=false;
  if(!len)return;
  vx/=len;vy/=len;
  var sp=(player.fly?320:200)*(caf>0?1.400:1)*(auto?1.500:1)*dt,moved=false,nx=player.x+vx*sp,ny=player.y+vy*sp,wx=null,wy=null;
  /* off one edge of the desk, back in on the opposite side: only in flight. On foot, and in a jump, the edge is the edge. */
  if(player.fly){
    if(nx<EDGE.x0&&vx<0)wx=EDGE.x1;else if(nx>EDGE.x1&&vx>0)wx=EDGE.x0;
    if(ny<EDGE.y0&&vy<0)wy=EDGE.y1;else if(ny>EDGE.y1&&vy>0)wy=EDGE.y0;
  }
  if(wx!==null||wy!==null){wrapTo(wx===null?player.x:wx,wy===null?player.y:wy);moved=true;}
  else{
    if(passable(nx,player.y)){player.x=nx;moved=true;}
    if(passable(player.x,ny)){player.y=ny;moved=true;}
  }
  player.face=Math.atan2(vy,vx);player.moving=moved;
  if(moved){
    player.step+=dt*10;dustT-=dt;
    if(dustT<=0&&!reduceMotion&&(!up||player.fly)){dustT=player.fly?.05:.11;parts.push({k:'dust',x:player.x-vx*10,y:player.y-vy*10+(up?-player.z*.9:6),vx:-vx*(player.fly?70:12),vy:-vy*(player.fly?70:12),life:.45,max:.45,size:player.fly?4:5});}
  }
}

/* ---------- The visitor: comes over once or twice a day with a message that is not what it says ---------- */
function visitorDue(){
  return !TIMED&&!visitor&&phishDone<phishPlan.length&&phishDone<2&&doneCount()>=phishPlan[phishDone]&&doneCount()<SIX.length&&!isActive('inspect');
}
function spawnVisitor(){
  var left=player.x>W/2,y=(2+Math.floor(Math.random()*11)+.5)*T,x=left?T*1.500:W-T*1.500;
  var nf=nearestFree(Math.floor(x/T),Math.floor(y/T));if(nf){x=(nf[0]+.5)*T;y=(nf[1]+.5)*T;}
  visitor={id:'phish'+(phishDone+1),x:x,y:y,sx:x,sy:y,state:'coming',t:0,seen:false,face:0,step:0,pts:null,rt:0,away:true};
  sfx.spawn();say(SITS[visitor.id].call);
}
function walkVisitor(dt,tx,ty,speed){
  var v=visitor;v.rt-=dt;
  if(v.rt<=0||!v.pts){v.rt=.5;var r=routeFrom(v.x,v.y,tx,ty);v.pts=r?r.pts:null;}
  if(!v.pts||!v.pts.length)return true;
  var wp=v.pts[0],dx=wp.x-v.x,dy=wp.y-v.y,d=Math.hypot(dx,dy);
  if(d<6){v.pts.shift();return !v.pts.length;}
  v.x+=dx/d*speed*dt;v.y+=dy/d*speed*dt;v.face=Math.atan2(dy,dx);v.step+=dt*9;
  return false;
}
function stepVisitor(dt){
  if(!visitor){if(visitorDue()){phishCool-=dt;if(phishCool<=0)spawnVisitor();}return;}
  var v=visitor,d=Math.hypot(player.x-v.x,player.y-v.y);v.t+=dt;
  if(flip>.6)v.seen=true;
  if(v.state==='leaving'){if(walkVisitor(dt,v.sx,v.sy,v.happy?210:150)||v.t>14){visitor=null;phishCool=6;}return;}
  if(v.away===false){if(d>84)v.away=true;}
  else if(d<52&&player.z<3&&!player.fly){SITS[v.id].at=[v.x/T-.5,v.y/T-.5];openDialog(v.id);return;}
  if(v.state==='coming'){
    if(d>44)walkVisitor(dt,player.x,player.y,118);else v.face=Math.atan2(player.y-v.y,player.x-v.x);
    if(v.t>32){v.state='waiting';v.t=0;} /* not a chase: after a while he just stands there */
  }else{
    v.face=Math.atan2(player.y-v.y,player.x-v.x);
    if(v.t>75){v.state='leaving';v.t=0;v.pts=null;phishDone++;say('He got bored and left. Nobody reported him, mind you.');}
  }
}
function mailStorm(){
  if(reduceMotion||level==='cyber')return; /* the bureau's visitor brings no email */
  for(var i=0;i<16;i++){var a=Math.random()*Math.PI*2;parts.push({k:'plane',x:16*T,y:2.500*T,vx:Math.cos(a)*(180+Math.random()*160),vy:Math.sin(a)*(180+Math.random()*160),life:2,max:2,size:11,delay:i*.05});}
}
function drawVisitor(){
  var v=visitor;if(!v)return;
  if(MODE==='data'){ /* in the data world the disguise does not work */
    var j=reduceMotion?0:(Math.random()-.5)*3;
    ctx.strokeStyle='#ff3b5c';ctx.fillStyle='rgba(255,59,92,.3)';ctx.lineWidth=2;P([v.x+j,v.y-15,v.x+15,v.y,v.x-j,v.y+15,v.x-15,v.y])();ctx.fill();ctx.stroke();
    ctx.font='800 13px '+ff();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ffd0d8';ctx.fillText('?',v.x,v.y+1);
    return;
  }
  ctx.fillStyle='rgba(70,35,10,.3)';ctx.beginPath();ctx.ellipse(v.x+3,v.y+8,14,8,0,0,7);ctx.fill();
  var b=(v.state!=='waiting'&&!reduceMotion)?Math.sin(v.step*2)*.08:0;
  ctx.save();ctx.translate(v.x,v.y);ctx.rotate(v.face);ctx.scale(1.250*(1+b),1.250*(1-b));
  S(E(0,0,10,13.500),'#6d7780',{flat:1,lw:2.500});
  S(R(8,-6,11,12,2),'#fffaf0',{flat:1,lw:2});
  S(C(1,0,11.500),'#3d3350',{flat:1,lw:2.500});
  S(C(1,0,6.500),'#55476e',{flat:1,lw:2});
  S(R(-1.500,-6.500,5,13,2),'#ef6a4c',{flat:1,noline:1,deskOnly:1});
  ctx.restore();
}

/* ---------- Things to do on the desk: ask, drink, ring ---------- */
var ACTS=[
  {id:'expert',x:6.500*T,y:8.500*T,r:44,label:'Ask'},
  {id:'manager',x:17.500*T,y:10.500*T,r:44,label:'Ask'},
  {id:'mug',x:23*T,y:6*T,r:76,label:'Drink'},
  {id:'bell',x:6.500*T,y:1.500*T,r:62,label:'Ring'},
  {id:'mouse',x:20.500*T,y:5*T,r:62,label:'Click'},
  {id:'ramp',x:21.500*T,y:11*T,r:94,label:'Push'},
  {id:'cookie',x:21.200*T,y:7.200*T,r:38,label:'Eat'},
  {id:'inka',x:8.500*T,y:7.500*T,r:58,label:'Fact',pill:'E: ask Inka for a fact'},
  {id:'clock',x:12*T,y:9*T,r:86,label:'Ring',py:62},
  {id:'deskphone',x:3.500*T,y:3*T,r:96,label:'Ring',py:62},
  {id:'mobile',x:9*T,y:2.500*T,r:96,label:'Ring',py:84},
  {id:'walker',x:-999,y:-999,r:46,label:'Chat',pill:'E: say hello',py:36}, /* the nearest colleague who is walking by */
  {id:'knitter',x:17.600*T,y:13.750*T,r:48,label:'Ask',py:38},
  {id:'sharpener',x:SHARP_HOME,y:SHARP_Y,r:64,label:'Push',pill:'E: push'},
  {id:'portal',x:PORTAL.x,y:PORTAL.y,r:50,label:'Go',py:46},
  {id:'llama',x:0,y:0,r:36,label:'Pet',pill:'E: pet '+LLAMA.name,py:42}
];
var SHARP_ACT=ACTS[ACTS.length-3],LLAMA_ACT=ACTS[ACTS.length-1];
function findAct(){
  if(player.z>3||player.fly)return null;
  var best=null,bd=1e9;
  ACTS.forEach(function(a){
    if(a.id==='cookie'&&bites>=3)return;
    if(a.id==='clock'&&isActive('breach'))return;
    if((a.id==='deskphone'||a.id==='mobile')&&level==='ai')return;
    if(a.id==='mobile'&&level==='cyber')return; /* a key cabinet stands where the mobile phone lies on the desk */
    if(a.id==='knitter'&&level!=='privacy')return; /* she sits on the privacy desk only */
    if(a.id==='walker')return; /* a colleague who walks by comes last: see below */
    if(a.id==='sharpener'&&(pencil<=0||dropT>0||roll))return;
    var d=Math.hypot(player.x-a.x,player.y-a.y);if(d<a.r&&d/a.r<bd){bd=d/a.r;best=a;}
  });
  /* a thing on the desk comes first: E next to the bell rings the bell, also when a colleague happens to stand there */
  if(!best&&Math.hypot(player.x-WALK_ACT.x,player.y-WALK_ACT.y)<WALK_ACT.r)best=WALK_ACT;
  return best;
}
function drink(){
  if(coffee<=0){say('Empty. Somebody will blame the intern.');return;}
  coffee--;sips++;caf=12;refillT=0;sfx.sip();say(coffee?SIP_QUIPS[(sips-1)%3]:SIP_QUIPS[3]);
  if(!reduceMotion)for(var i=0;i<8;i++)parts.push({k:'dust',x:player.x+(Math.random()-.5)*20,y:player.y-8,vx:(Math.random()-.5)*50,vy:-40-Math.random()*40,life:.6,max:.6,size:4});
}
function ringBell(){
  rings++;bellT=1;sfx.bell();
  if(!reduceMotion)for(var i=0;i<3;i++)parts.push({k:'ring',x:6.500*T,y:1.500*T,vx:0,vy:0,life:.9,max:.9,size:0,delay:i*.12});
  if(rings===1)say('Ding. Nobody is coming. They are all far too large to hear it.');
  else if(rings===4)say('Service! No? Worth a try.');
  else if(rings===8)say('The bell has asked me to ask you to stop.');
}
function ringSpot(x,y){if(!reduceMotion)for(var i=0;i<3;i++)parts.push({k:'ring',x:x,y:y,vx:0,vy:0,life:.9,max:.9,size:0,delay:i*.12});}
function ringClock(){
  bikes++;clockT=.8;sfx.bike();ringSpot(12*T,9*T);
  if(bikes===1)say(RING_QUIPS.clock[0]);else if(bikes===4)say(RING_QUIPS.clock[1]);
}
function ringPhone(){
  phoneRings++;phoneT=1.200;sfx.phone();ringSpot(3.500*T,3*T);
  if(phoneRings===1)say(RING_QUIPS.deskphone[0]);else if(phoneRings===4)say(RING_QUIPS.deskphone[1]);
}
function ringMobile(){
  mobRings++;sfx.mobile();ringSpot(9*T,2.500*T);
  if(mobRings===1)say(RING_QUIPS.mobile[0]);else if(mobRings===4)say(RING_QUIPS.mobile[1]);
}
/* Inka's facts: one line from the rule or the figures of a situation that is waiting. Asked for on the desk (E next to her),
   by tapping her in the footer, and once per situation in place of a reminder. */
function inkaFact(){
  if(state!=='play'||paused)return '';
  var ids=active.map(function(a){return a.id;});if(visitor)ids.push(visitor.id);
  ids=ids.filter(function(id){return SITS[id]&&SITS[id].fact;});
  if(!ids.length){var t=FACT_NONE[log.length?1:0];say(t);return t;}
  var id=ids[factN++%ids.length],f='Fact: '+SITS[id].fact;
  active.forEach(function(a){if(a.id===id)a.fact=true;});
  say(f,true);return f;
}
/* The pencil and its sharpener. Pushed, the sharpener slides onto the point; held, it eats the pencil, down to the eraser. */
function pencilEnd(){return 15*T+62+124*pencil;}
function pencilSolid(){var end=pencilEnd();for(var c=15;c<19;c++)solid[8*COLS+c]=(c*T+14<end)?1:0;}
function pushSharp(){
  if(sharp.on||pencil<=0||dropT>0||roll)return;
  sharp.on=true;sfx.wrap();SHARP_ACT.label='Sharpen';SHARP_ACT.pill='Hold E: sharpen';
  if(!sharpSaid){sharpSaid=1;say(SHARP_QUIPS.push);}
}
/* A pencil left below half its length is replaced: the stub rolls off the bottom of the desk and a new pencil drops
   into its place. SWAP_AFTER seconds without sharpening, less once nothing but the eraser is left. */
var SWAP_AFTER=12,DROP=.5;
function onPencilSpot(){return player.x>15*T-13&&player.x<19*T+13&&player.y>8*T-13&&player.y<9*T+13;}
function startSwap(){
  roll={len:pencil,y:0,vy:50};sharp.on=false;sharpHold=false;SHARP_ACT.label='Push';SHARP_ACT.pill='E: push';
  pencil=1;dropT=DROP+.35;idleSharp=0;sfx.wrap();
  for(var c=15;c<19;c++)solid[8*COLS+c]=0; /* nothing lies there until the new one lands */
}
function stepSharp(dt){
  var busy=dropT>0||!!roll,tx=sharp.on?pencilEnd()+8:SHARP_HOME,dx=tx-sharp.x;
  if(dx){var st=Math.min(Math.abs(dx),420*dt);sharp.x+=dx<0?-st:st;}
  SHARP_ACT.x=sharp.x;
  /* once the grinding has started it goes on for as long as E is held, without having to follow the sharpener along the pencil */
  if(busy||!actHeld||!sharp.on||pencil<=0||Math.hypot(player.x-sharp.x,player.y-SHARP_Y)>230)sharpHold=false;
  if(sharpHold)nearAct=SHARP_ACT;
  if(!busy&&!sharp.on&&pencil>0&&player.z<6&&!player.fly&&player.moving&&Math.abs(player.x-sharp.x)<27&&Math.abs(player.y-SHARP_Y)<23)pushSharp();
  if(grindT>0)grindT-=dt;
  if(bounceT>0){
    bounceT=Math.max(0,bounceT-dt);var bi=bounceNow()[2];
    if(bi!==bounceI){bounceI=bi;sfx.clink(bi<0?BOUNCE.length:bi);} /* every touch of the desk is a clink, each one quieter */
  }
  if(!busy&&actHeld&&sharp.on&&pencil>0&&nearAct===SHARP_ACT&&Math.abs(dx)<3){
    sharpHold=true;idleSharp=0;pencil=Math.max(0,pencil-dt/6);pencilSolid();
    /* the player pushes: a place right behind the sharpener, which is never on a tile the pencil still covers */
    var gx=sharp.x+44,mx=gx-player.x,my=SHARP_Y-player.y,md=Math.hypot(mx,my),ms=Math.min(md,330*dt);
    if(md>.5){player.x+=mx/md*ms;player.y+=my/md*ms;}
    player.face=Math.PI;player.moving=true;player.step+=dt*9;target=null;path=null;
    if(grindT<=0){
      grindT=.085;sfx.grind();
      if(!reduceMotion)parts.push({k:'conf',x:sharp.x+8,y:SHARP_Y,vx:30+Math.random()*90,vy:-90+Math.random()*150,life:.7,max:.7,size:5,col:Math.random()<.5?'#f2b632':'#f3d9b0',rot:Math.random()*6,vr:10});
    }
    if(pencil<.5&&sharpSaid<2){sharpSaid=2;say(SHARP_QUIPS.half);}
    if(pencil<=0){sharp.on=false;SHARP_ACT.label='Push';SHARP_ACT.pill='E: push';sfx.good();say(SHARP_QUIPS.gone);idleSharp=SWAP_AFTER-4;}
  }else if(!busy&&pencil<.5){
    idleSharp+=dt;
    if(idleSharp>=SWAP_AFTER&&(!onPencilSpot()||idleSharp>=SWAP_AFTER+6))startSwap(); /* somebody standing where the new pencil goes is given six more seconds, then hopped off */
  }
  if(roll){roll.vy+=520*dt;roll.y+=roll.vy*dt;if(8*T+roll.y>H+70)roll=null;}
  if(dropT>0){
    dropT-=dt;
    if(dropT<=0){
      dropT=0;bounceT=reduceMotion?0:BOUNCE_ALL;bounceI=0;sharpSaid=1;pencilSolid();sfx.thud();sfx.clink(0);shake=Math.max(shake,3);say(SHARP_QUIPS.back);
      if(!reduceMotion)for(var i=0;i<9;i++)parts.push({k:'dust',x:15*T+10+i*21,y:8*T+38,vx:(Math.random()-.5)*50,vy:8+Math.random()*14,life:.45,max:.45,size:5});
      if(onPencilSpot()&&player.z<8){player.z=10;player.vz=170;} /* somebody walked under it: a hop, and the landing slides them off */
      llamaOffSolid();
    }
  }
}
/* ---------- Anon, the llama. It follows the player along the free tiles, hops when the player jumps, looks at the
   player when both stand still, and can be petted (E next to it). Every second pet it has a hint for something that
   is waiting, or a fact; now and then it says a fact by itself. Its lines appear in the footer beside its own face. ---------- */
var trail=[],TRAIL_LIFE=.55; /* where the player has just been, for the ribbon behind them */
var LS=.8; /* the llama's size: 1 is as drawn, about as tall as the player's label */
function llamaSay(text){sfx.mlem();say(text,true,'llama');}
function nextLlamaFact(){var f=LLAMA.facts[level]||LLAMA.facts.privacy;return f[llama.factN++%f.length];}
function llamaOffSolid(){
  var c=Math.floor(llama.x/T),r=Math.floor(llama.y/T);
  if(freeTile(c,r))return;
  var nf=nearestFree(c,r);if(nf){llama.x=(nf[0]+.5)*T;llama.y=(nf[1]+.5)*T;llama.pts=[];llama.vz=170;llama.z=1;}
}
function petLlama(){
  var L=llama,PT=petOf();L.pets++;L.pet=1.300;L.pts=[];petSound(false);
  if(!reduceMotion)for(var i=0;i<4;i++)parts.push({k:'heart',x:L.x+(Math.random()-.5)*22,y:L.y-34*LS,vx:(Math.random()-.5)*28,vy:-32-Math.random()*22,life:1.200,max:1.200,size:7+Math.random()*3,delay:i*.1,col:level==='ai'?'#5ad1c5':level==='cyber'?'#ffb648':'#ef6a4c'});
  if(level==='cyber'&&!petKey&&L.pets%3===0&&fireReady()){var bi=nearestBurn(1e9);if(bi>=0){startFire(bi);say(PT.fire[(fireN-1)%PT.fire.length],false,'llama');return;}} /* every third time: a happy flame */
  if(L.pets%2){say(PT.pet[Math.floor(L.pets/2)%PT.pet.length],false,'llama');return;}
  var ids=active.map(function(a){return a.id;}).filter(function(id){return SITS[id]&&SITS[id].hint;});
  if(ids.length){var id=ids[L.hintN++%ids.length];say(LLAMA.about.replace('{what}',SITS[id].title)+' '+SITS[id].hint,true,'llama');}
  else say(nextLlamaFact(),true,'llama');
}
function stepLlama(dt){
  var L=llama,dx=player.x-L.x,dy=player.y-L.y,d=Math.hypot(dx,dy),FOLLOW=48;
  if(L.pet>0)L.pet=Math.max(0,L.pet-dt);
  if(L.talk>0)L.talk=Math.max(0,L.talk-dt);
  if(L.hopT>0){L.hopT-=dt;if(L.hopT<=0&&L.z<=0){L.vz=200;L.z=1;}}
  if(L.z>0){L.vz-=900*dt;L.z+=L.vz*dt;if(L.z<=0){L.z=0;L.vz=0;}}
  llamaOffSolid();
  L.moving=false;
  if(L.pet<=0&&d>FOLLOW){
    L.rt-=dt;
    if(L.rt<=0||!L.pts.length){L.rt=.4;var r=routeFrom(L.x,L.y,player.x,player.y);L.pts=r?r.pts:[];}
    var sp=(d>300?340:d>130?250:185)*dt;
    while(sp>0&&L.pts.length){
      var p=L.pts[0],px=p.x-L.x,py=p.y-L.y,pd=Math.hypot(px,py);
      if(pd<=sp){L.x=p.x;L.y=p.y;sp-=pd;L.pts.shift();}
      else{L.x+=px/pd*sp;L.y+=py/pd*sp;sp=0;}
      if(Math.abs(px)>.5)L.dir=px>0?1:-1;
      L.moving=true;
      if(Math.hypot(player.x-L.x,player.y-L.y)<=FOLLOW-4){L.pts=[];break;}
    }
    if(L.moving)L.step+=dt*13;
  }else if(Math.abs(dx)>6)L.dir=dx>0?1:-1; /* standing: it looks at you */
  LLAMA_ACT.x=L.x;LLAMA_ACT.y=L.y;LLAMA_ACT.pill='E: pet '+petOf().name;
  if(state!=='play'||toastT>0)return;
  if(!L.hi&&playT>9){L.hi=true;llamaSay(petOf().hello);return;}
  if(level==='cyber'&&!petKey){fireCool-=dt;if(fireCool<=0){fireCool=70+Math.random()*50;var bi=nearestBurn(250);if(bi>=0&&fireReady()&&!L.moving){startFire(bi);llamaSay(petOf().fire[(fireN-1)%petOf().fire.length]);return;}}} /* now and then, near a loose sheet */
  L.factT-=dt;if(L.factT<=0){L.factT=55+Math.random()*30;llamaSay(nextLlamaFact());}
}
/* The ribbon behind the player: three thin stripes in the colours of the place (teal, mustard and coral on the desk; teal,
   blue and violet in the AI office; one green line in the data world). It is as long as the last half second of the way
   and fades from the far end. Nothing is drawn with reduced motion. */
function stepTrail(){
  var y=player.y-player.z*.9,n=trail.length,l=n?trail[n-1]:null;
  if(l&&Math.hypot(player.x-l.x,y-l.y)>90){trail.length=0;l=null;} /* came back in on the other side of the desk */
  if(!l||Math.hypot(player.x-l.x,y-l.y)>4)trail.push({x:player.x,y:y,t:tAnim});
  while(trail.length&&tAnim-trail[0].t>TRAIL_LIFE)trail.shift();
}
function drawTrail(){
  if(reduceMotion||trail.length<2)return;
  var cols=MODE==='data'?['#b6ff5a']:AI?[AC.teal,AC.blue,AC.vio]:level==='cyber'?['#f3ead2','#ffb648','#9fb8c8']:['#2fa7a0','#f2b632','#ef6a4c'],w=MODE==='data'?2:3.200,i,k;
  ctx.lineCap='round';
  for(i=1;i<trail.length;i++){
    var a=trail[i-1],b=trail[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,f=1-(tAnim-b.t)/TRAIL_LIFE;
    if(f<=0)continue;
    ctx.globalAlpha=(AI?.6:.85)*f*f;ctx.lineWidth=w*(.45+.55*f);
    for(k=0;k<cols.length;k++){
      var o=(k-(cols.length-1)/2)*w*.95*(.5+.5*f);
      ctx.strokeStyle=cols[k];ctx.beginPath();ctx.moveTo(a.x+nx*o,a.y+ny*o);ctx.lineTo(b.x+nx*o,b.y+ny*o);ctx.stroke();
    }
  }
  ctx.globalAlpha=1;
}
function drawPair(){if(llama.y<=player.y){drawLlama();drawPlayer();}else{drawPlayer();drawLlama();}} /* whoever stands further back is drawn first */
function llamaParts(L,walk,happy,o){
  var i;
  function legs(xs,ph){xs.forEach(function(lx,k){var up=walk?Math.max(0,Math.sin(L.step+ph+k*Math.PI))*3:0;ctx.fillStyle='#ecd9b4';ctx.strokeStyle=o;ctx.lineWidth=1.800;R(lx-1.900,-9,3.800,9-up,1.600)();ctx.fill();ctx.stroke();ctx.fillStyle='#8a6a4a';R(lx-1.900,-2.600-up,3.800,2.600,1.200)();ctx.fill();});}
  legs([-6.500,6.500],Math.PI/2);
  var wool=[[-7.500,-15,7.200],[-.5,-17,7.800],[6,-15,6.800],[-3,-12,7.200],[4,-12,6.300]];
  ctx.fillStyle=o;ctx.beginPath();ctx.arc(-14,-17,5.200,0,7);ctx.fill();
  for(i=0;i<wool.length;i++){ctx.beginPath();ctx.arc(wool[i][0],wool[i][1],wool[i][2]+2,0,7);ctx.fill();}
  ctx.strokeStyle=o;ctx.lineWidth=10.500;ctx.beginPath();ctx.moveTo(7,-17);ctx.lineTo(10,-31);ctx.stroke();
  ctx.fillStyle='#fff7e6';ctx.beginPath();ctx.arc(-14,-17,3.200,0,7);ctx.fill();
  for(i=0;i<wool.length;i++){ctx.beginPath();ctx.arc(wool[i][0],wool[i][1],wool[i][2],0,7);ctx.fill();}
  ctx.strokeStyle='#fff7e6';ctx.lineWidth=6.500;ctx.beginPath();ctx.moveTo(7,-17);ctx.lineTo(10,-31);ctx.stroke();
  /* the blanket */
  ctx.fillStyle='#ef6a4c';ctx.strokeStyle=o;ctx.lineWidth=1.600;R(-7.500,-23.500,11,9.500,2.500)();ctx.fill();
  ctx.fillStyle='#f2b632';ctx.fillRect(-4.500,-23.500,1.800,9.500);ctx.fillStyle='#2fa7a0';ctx.fillRect(-.9,-23.500,1.800,9.500);R(-7.500,-23.500,11,9.500,2.500)();ctx.stroke();
  legs([-3,3.500],0);
  if(knit.worn[0])scarfOnLlama(o);
  /* ears, head, muzzle */
  var ear=reduceMotion?0:Math.sin(tAnim*2.300)*.5+(happy?-1:0);
  ctx.fillStyle='#f3dcb4';ctx.strokeStyle=o;ctx.lineWidth=1.800;
  P([7.500,-36,6.500+ear,-43,10.500,-38.500])();ctx.fill();ctx.stroke();P([11,-37.500,12.500+ear,-44,14,-37])();ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff7e6';ctx.lineWidth=2;ctx.beginPath();ctx.arc(10.500,-33.500,5.400,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#f3dcb4';ctx.lineWidth=1.700;ctx.beginPath();ctx.ellipse(15.200,-31.800,4.300,3.300,0,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff7e6';ctx.beginPath();ctx.arc(8.800,-37.300,2.900,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(10.200,-35.300,3,0,7);ctx.fill();
  if(happy){ctx.strokeStyle=o;ctx.lineWidth=1.500;ctx.beginPath();ctx.arc(11.800,-33.300,1.700,Math.PI*1.100,Math.PI*1.900);ctx.stroke();}
  else{ctx.fillStyle=o;ctx.beginPath();ctx.arc(11.800,-33.800,1.350,0,7);ctx.fill();}
  ctx.fillStyle='rgba(255,158,194,.6)';ctx.beginPath();ctx.arc(12.800,-30.600,1.700,0,7);ctx.fill();
  ctx.strokeStyle=o;ctx.lineWidth=1.200;ctx.beginPath();ctx.moveTo(17.600,-32.200);ctx.lineTo(18.300,-31);ctx.moveTo(16.400,-29.800);ctx.quadraticCurveTo(17.600,-29.200,18.400,-30);ctx.stroke();
}
/* The electric sheep of the AI office, drawn to be liked: a round body of soft wool, a big head, an eye with a light in it
   and a blush, short legs. What makes it electric is what it wears and what it ends in: a headset with a lit ear cup and a
   microphone, a visor pushed up on the forehead, a plug for a tail. A figure of the game's own. */
function sheepParts(L,walk,happy){
  var o='#0b1120',wc='#eef2fb',i,t=reduceMotion?0:tAnim;
  function legs(xs,ph){xs.forEach(function(lx,k){var up=walk?Math.max(0,Math.sin(L.step+ph+k*Math.PI))*2.600:0;
    ctx.fillStyle='#3d4a78';ctx.strokeStyle=o;ctx.lineWidth=1.700;R(lx-2.400,-7.500,4.800,7.500-up,2)();ctx.fill();ctx.stroke();});}
  function fluff(list,col,grow){ctx.fillStyle=col;for(var k=0;k<list.length;k++){ctx.beginPath();ctx.arc(list[k][0],list[k][1],list[k][2]+grow,0,7);ctx.fill();}}
  legs([-7,4],Math.PI/2);
  ctx.strokeStyle=o;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-13,-13);ctx.lineTo(-17,-14.500);ctx.stroke();
  ctx.fillStyle='#f1bf6b';ctx.lineWidth=1.400;R(-21,-17,4.500,5,1.200)();ctx.fill();ctx.stroke();
  var wool=[[-9,-12.500,6.300],[-4.500,-16.500,6.800],[2,-16.500,6.600],[6.500,-12.500,5.800],[-5,-9.300,6],[1.500,-9,6.300]];
  fluff(wool,o,1.900);fluff(wool,wc,0);
  legs([-3.500,1.500],0);
  /* the head: as big as the body, a little forward */
  var hx=11.500,hy=-21;
  ctx.fillStyle='#f6dfc0';ctx.strokeStyle=o;ctx.lineWidth=1.600;P([hx-6.500,hy-1,hx-11.500,hy+2.500,hx-6,hy+3.500])();ctx.fill();ctx.stroke(); /* the ear */
  ctx.lineWidth=2;ctx.beginPath();ctx.arc(hx,hy,8.300,0,7);ctx.fill();ctx.stroke();
  var cap=[[hx-5.500,hy-6,4.600],[hx-.5,hy-8,5],[hx+4.500,hy-6.300,4.200]];
  fluff(cap,o,1.700);fluff(cap,wc,0);
  /* the headset: a band over the wool, an ear cup with a light in it, a microphone */
  ctx.strokeStyle=o;ctx.lineWidth=4.400;ctx.lineCap='round';ctx.beginPath();ctx.arc(hx-1,hy,11.200,Math.PI*1.070,Math.PI*1.640);ctx.stroke();
  ctx.strokeStyle='#5b6fb5';ctx.lineWidth=2.200;ctx.beginPath();ctx.arc(hx-1,hy,11.200,Math.PI*1.070,Math.PI*1.640);ctx.stroke();
  ctx.strokeStyle=o;ctx.lineWidth=1.500;ctx.beginPath();ctx.moveTo(hx-3.500,hy+4.500);ctx.quadraticCurveTo(hx+1,hy+8.500,hx+6,hy+6.300);ctx.stroke();
  ctx.fillStyle=o;ctx.beginPath();ctx.arc(hx+6.300,hy+6.200,1.500,0,7);ctx.fill();
  ctx.fillStyle='#5ad1c5';ctx.strokeStyle=o;ctx.lineWidth=1.700;ctx.beginPath();ctx.ellipse(hx-4.300,hy+.5,3.600,4.600,0,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle=(reduceMotion||Math.sin(t*3.500)>-.3)?'#eafffb':'#2f8f86';ctx.beginPath();ctx.arc(hx-4.300,hy+.5,1.300,0,7);ctx.fill();
  /* the visor, pushed up */
  ctx.save();ctx.translate(hx+3.500,hy-5.200);ctx.rotate(-.16);ctx.fillStyle='#7ee7dd';ctx.strokeStyle=o;ctx.lineWidth=1.500;R(-5,-2.100,10,4.200,2.100)();ctx.fill();ctx.stroke();
  ctx.strokeStyle='#eafffb';ctx.lineWidth=1.100;ctx.beginPath();ctx.moveTo(-2.800,-.6);ctx.lineTo(.6,-.6);ctx.stroke();ctx.restore();
  /* the face */
  ctx.fillStyle='rgba(255,140,170,.65)';ctx.beginPath();ctx.ellipse(hx+1.800,hy+3.600,2.100,1.500,0,0,7);ctx.fill();
  if(happy){ctx.strokeStyle=o;ctx.lineWidth=1.600;ctx.beginPath();ctx.arc(hx+3.700,hy+.6,1.900,Math.PI*1.100,Math.PI*1.900);ctx.stroke();}
  else{ctx.fillStyle=o;ctx.beginPath();ctx.arc(hx+3.700,hy+.2,1.900,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(hx+4.300,hy-.5,.7,0,7);ctx.fill();}
  ctx.strokeStyle=o;ctx.lineWidth=1.200;ctx.beginPath();ctx.arc(hx+6,hy+2.600,1.700,Math.PI*.15,Math.PI*.85);ctx.stroke();
}
function drawLlama(){
  var L=llama,x=L.x,y=L.y-L.z*.9,happy=L.pet>0,o=OUT,i;
  if(MODE==='data'){ctx.strokeStyle='#ffe66b';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y-8,9,0,7);ctx.stroke();ctx.globalAlpha=.25;ctx.lineWidth=7;ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle='#ffe66b';ctx.beginPath();ctx.arc(x,y-8,3.500,0,7);ctx.fill();return;}
  var sh=Math.max(.5,1-L.z/90),walk=L.moving&&!reduceMotion,bob=walk?Math.abs(Math.sin(L.step))*1.600:0,wig=happy&&!reduceMotion?Math.sin(tAnim*24)*.09:0;
  ctx.fillStyle='rgba(70,35,10,'+(.26*sh).toFixed(3)+')';ctx.beginPath();ctx.ellipse(x+1,L.y+1,14*sh*LS,5*sh*LS,0,0,7);ctx.fill();
  ctx.save();ctx.translate(x,y-bob);ctx.scale(L.dir*LS,LS);ctx.rotate(wig);
  ctx.lineJoin='round';ctx.lineCap='round';
  petParts(petKind(),L,walk,happy,o);
  ctx.restore();
  if(L.talk>0){ /* it is saying something: a small bubble over its head */
    var bx=x+L.dir*6*LS,by=y-PET_TOP[petKind()]*LS-bob,t3=reduceMotion?1:tAnim*5;
    ctx.fillStyle=AI?'#1b2743':'#fff';ctx.strokeStyle=o===OUT&&AI?'#5ad1c5':o;ctx.lineWidth=2;R(bx-11,by-7,22,13,6.500)();ctx.fill();ctx.stroke();
    ctx.fillStyle=AI?'#5ad1c5':o;for(i=0;i<3;i++){ctx.globalAlpha=reduceMotion?1:.35+.65*Math.max(0,Math.sin(t3-i*.9));ctx.beginPath();ctx.arc(bx-5+i*5,by-.5,1.500,0,7);ctx.fill();}ctx.globalAlpha=1;
  }
}
/* ---------- The pets a player can choose in place of the animal of each place: Echo the parrot, Ping the penguin, Cookie the
   red panda, Cache the capybara, Hash the hedgehog and Token the otter. Each is drawn in the llama's frame: the ground between
   its feet is the origin, it looks to the right, and it is about as tall as the llama. They are figures of the game's own,
   drawn to be liked: a big head, an eye with a light in it, a blush. Names and lines: PETS in content.js. ---------- */
function petEll(x,y,rx,ry,fill,o,lw,rot){ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();if(o){ctx.strokeStyle=o;ctx.lineWidth=lw||1.800;ctx.stroke();}}
function petLegs(L,walk,xs,ph,h,w,col,o,lift){xs.forEach(function(lx,k){var up=walk?Math.max(0,Math.sin(L.step+ph+k*Math.PI))*(lift||2.800):0;
  ctx.fillStyle=col;ctx.strokeStyle=o;ctx.lineWidth=1.700;R(lx-w/2,-h,w,h-up,Math.min(2.200,w/2))();ctx.fill();ctx.stroke();});}
function petEye(x,y,r,happy,o){
  if(happy){ctx.strokeStyle=o;ctx.lineWidth=1.500;ctx.beginPath();ctx.arc(x,y+.6,r,Math.PI*1.100,Math.PI*1.900);ctx.stroke();return;}
  ctx.fillStyle=o;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x+r*.36,y-r*.4,r*.38,0,7);ctx.fill();
}
function petBlush(x,y){ctx.fillStyle='rgba(255,140,170,.62)';ctx.beginPath();ctx.ellipse(x,y,2.100,1.450,0,0,7);ctx.fill();}
/* The knitter's scarf on a chosen pet: a band around the neck from a to b, one end hanging down to c. */
function petScarf(o,ax,ay,bx,by,cx,cy){
  if(!knit.worn[0]||level!=='privacy')return;
  ctx.lineCap='round';
  function band(){ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.moveTo(ax+(bx-ax)*.25,ay+(by-ay)*.25+.6);ctx.lineTo(cx,cy);}
  ctx.strokeStyle=o;ctx.lineWidth=6.600;band();ctx.stroke();
  ctx.strokeStyle='#2fa7a0';ctx.lineWidth=4;band();ctx.stroke();
  ctx.strokeStyle='#f2b632';ctx.lineWidth=4;ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(cx+(ax-cx)*.34,cy+(ay-cy)*.34);ctx.lineTo(cx+(ax-cx)*.2,cy+(ay-cy)*.2);ctx.stroke();ctx.lineCap='round';
}
/* Echo, the parrot: green, a yellow face, a coral beak, three tail feathers and a crest. Happy, it flaps. */
function parrotParts(L,walk,happy,o){
  var t=reduceMotion?0:tAnim,flap=happy?Math.sin(t*26)*.55:Math.sin(t*2.100)*.04,cr=Math.sin(t*2.600)*.6+(happy?-1.500:0);
  [['#2f8fd0',-21,-4.500],['#ef6a4c',-22,-9.500],['#f2b632',-18.500,-1]].forEach(function(f){ctx.fillStyle=f[0];ctx.strokeStyle=o;ctx.lineWidth=1.600;P([-4,-15,f[1],f[2],-6,-9])();ctx.fill();ctx.stroke();});
  petLegs(L,walk,[-2.500,3.500],0,6.500,2.600,'#f2a23a',o,3);
  petEll(-.5,-15.500,9.300,10.300,'#3fbf8f',o,2);
  petEll(3,-12.500,5.200,6.800,'#ffe08a');
  ctx.save();ctx.translate(-4.500,-21);ctx.rotate(.25-flap);petEll(-1,6,4.600,8.200,'#2a9d76',o,1.700);
  ctx.strokeStyle=o;ctx.lineWidth=1.100;ctx.beginPath();ctx.moveTo(-2.500,8);ctx.lineTo(-1.500,12);ctx.moveTo(.5,8.500);ctx.lineTo(.8,12.500);ctx.stroke();ctx.restore();
  petScarf(o,-2,-21.800,10.500,-20.300,-3.500,-14.500);
  ctx.fillStyle='#ef6a4c';ctx.strokeStyle=o;ctx.lineWidth=1.400; /* the crest */
  P([-.5,-35,-3.500+cr,-44,4.500,-37])();ctx.fill();ctx.stroke();P([3,-37,5+cr,-46.500,9.500,-36])();ctx.fill();ctx.stroke();
  petEll(5,-29,9.200,8.800,'#3fbf8f',o,2);
  petEll(8.200,-28,5.400,5.600,'#fff7e6');
  ctx.fillStyle='#ef6a4c';ctx.strokeStyle=o;ctx.lineWidth=1.600;ctx.beginPath();ctx.moveTo(11.800,-32);ctx.quadraticCurveTo(20,-31.500,16.200,-23.500);ctx.quadraticCurveTo(14,-26.500,11.500,-26.500);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#b5482f';ctx.beginPath();ctx.moveTo(11.500,-26.500);ctx.quadraticCurveTo(13.500,-23,15,-24.500);ctx.quadraticCurveTo(13.500,-26.500,11.500,-26.500);ctx.fill();ctx.stroke();
  petEye(8.300,-30,2,happy,o);petBlush(7.500,-24.800);
}
/* Ping, the penguin: navy and white, an orange beak and feet, a small tuft. It waddles, and happy it lifts its flippers. */
function penguinParts(L,walk,happy,o){
  var t=reduceMotion?0:tAnim,wad=walk?Math.sin(L.step)*.09:0,fl=happy?-.9+Math.sin(t*24)*.3:0;
  ctx.save();ctx.rotate(wad);
  [-4,4.500].forEach(function(fx,k){var up=walk?Math.max(0,Math.sin(L.step+k*Math.PI))*2.400:0;petEll(fx+1.500,-1.400-up,4.200,2.200,'#f2a23a',o,1.600);});
  ctx.save();ctx.translate(-7,-22);ctx.rotate(.35-fl*.5);petEll(-1.500,6.500,3.300,8,'#243a63',o,1.700);ctx.restore();
  petEll(0,-16.500,10.300,15,'#2b4474',o,2);
  petEll(2.800,-13.500,7,11,'#fff7e6');
  petScarf(o,-6.500,-24.300,9.500,-23.300,-4.500,-16.500);
  petEll(1.500,-31.500,9,8.600,'#2b4474',o,2);
  ctx.strokeStyle=o;ctx.lineWidth=1.700;ctx.beginPath();ctx.moveTo(.5,-39.500);ctx.quadraticCurveTo(-1.500,-42,-3,-41.500);ctx.moveTo(2,-39.800);ctx.quadraticCurveTo(2.500,-43.500,5,-43.500);ctx.stroke();
  petEll(4.800,-30.200,5.800,5.900,'#fff7e6');
  ctx.fillStyle='#f2a23a';ctx.strokeStyle=o;ctx.lineWidth=1.600;P([9.500,-31.500,16.500,-29,9.500,-26.800])();ctx.fill();ctx.stroke();
  ctx.strokeStyle=o;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(10,-29.200);ctx.lineTo(14.500,-29);ctx.stroke();
  petEye(6,-32,2,happy,o);petBlush(5,-26.800);
  ctx.save();ctx.translate(4.500,-22);ctx.rotate(-.2+fl);petEll(1,6,3.100,7.600,'#2b4474',o,1.700);ctx.restore();
  ctx.restore();
}
/* Cookie, the red panda: russet, a ringed tail carried high, white ears and cheeks, dark legs. */
function redpandaParts(L,walk,happy,o){
  var t=reduceMotion?0:tAnim,wag=Math.sin(t*(happy?16:2.200))*(happy?.22:.07),ear=Math.sin(t*2.400)*.4,i;
  petLegs(L,walk,[-8,5.500],Math.PI/2,8.500,4.200,'#4a2a1c',o);
  ctx.save();ctx.translate(-10,-14);ctx.rotate(wag); /* the tail: thick, ringed, curling up */
  ctx.lineCap='round';ctx.strokeStyle=o;ctx.lineWidth=11.600;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-13,-2,-11,-16);ctx.stroke();
  ctx.strokeStyle='#d8672f';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-13,-2,-11,-16);ctx.stroke();
  ctx.strokeStyle='#f6dfc0';ctx.lineWidth=8;ctx.lineCap='butt';
  for(i=0;i<3;i++){var u=.3+i*.26,u2=u+.1,ax=2*(1-u)*u*-13+u*u*-11,ay=2*(1-u)*u*-2+u*u*-16,bx=2*(1-u2)*u2*-13+u2*u2*-11,by=2*(1-u2)*u2*-2+u2*u2*-16;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();}
  ctx.lineCap='round';ctx.restore();
  petEll(-2,-13.500,12,8.200,'#d8672f',o,2);
  petEll(-1,-10.500,7.500,4.500,'#4a2a1c');
  petLegs(L,walk,[-4,9],0,8.500,4.200,'#4a2a1c',o);
  petScarf(o,2,-19.500,11.500,-15.500,1,-10.500);
  ctx.fillStyle='#d8672f';ctx.strokeStyle=o;ctx.lineWidth=1.700; /* the ears */
  P([2.500,-27,1.500+ear,-35.500,8,-30])();ctx.fill();ctx.stroke();P([11,-30.500,16.500-ear,-35.500,16.500,-26.500])();ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff7e6';P([3.800,-28.500,3.200+ear,-33,6.500,-30])();ctx.fill();P([12.500,-30,15.300-ear,-33,15.300,-28])();ctx.fill();
  petEll(9.500,-23,9.200,8.400,'#d8672f',o,2);
  petEll(6,-20,3.600,3.300,'#fff7e6');petEll(14,-20,3.600,3.300,'#fff7e6');petEll(10.500,-19.200,4.200,3.300,'#fff7e6');
  petEll(6.300,-26.800,1.500,1.100,'#fff7e6');petEll(13.300,-26.800,1.500,1.100,'#fff7e6');
  ctx.strokeStyle='#a8431c';ctx.lineWidth=1.500;ctx.beginPath();ctx.moveTo(6.200,-22.500);ctx.lineTo(4.800,-18.500);ctx.moveTo(13.600,-22.500);ctx.lineTo(15.200,-18.500);ctx.stroke();
  petEye(6.800,-24.200,1.800,happy,o);petEye(13.200,-24.200,1.800,happy,o);
  petEll(10.500,-20.600,1.500,1.100,o);
  ctx.strokeStyle=o;ctx.lineWidth=1.100;ctx.beginPath();ctx.moveTo(10.500,-19.600);ctx.lineTo(10.500,-18.600);ctx.moveTo(8.800,-17.800);ctx.quadraticCurveTo(10.500,-16.900,12.200,-17.800);ctx.stroke();
  petBlush(4.200,-19.500);
}
/* Cache, the capybara: a calm brick of an animal, sleepy eyes, and an orange it balances on its head. */
function capybaraParts(L,walk,happy,o){
  var t=reduceMotion?0:tAnim,ear=Math.sin(t*2)*.3,bal=walk?Math.sin(L.step)*.7:0;
  petLegs(L,walk,[-9,5],Math.PI/2,8,4.600,'#8a6240',o,2.200);
  ctx.fillStyle='#b98a5a';ctx.strokeStyle=o;ctx.lineWidth=2;R(-15,-23,26,16.500,8)();ctx.fill();ctx.stroke();
  petEll(-3,-9.500,9,3.200,'#d2a878');
  petLegs(L,walk,[-5,9],0,8,4.600,'#a37548',o,2.200);
  petScarf(o,3,-23.500,12,-18,2.500,-13);
  petEll(4.500,-31.800+ear,2.400,2.600,'#8a6240',o,1.600);
  ctx.fillStyle='#b98a5a';ctx.strokeStyle=o;ctx.lineWidth=2;R(2,-32,17,14,6)();ctx.fill();ctx.stroke();
  ctx.fillStyle='#a37548';R(12,-27.500,7.200,9.200,3.600)();ctx.fill();
  ctx.strokeStyle=o;ctx.lineWidth=2;R(2,-32,17,14,6)();ctx.stroke();
  petEll(17.200,-25.500,1,1.500,o);
  ctx.strokeStyle=o;ctx.lineWidth=1.200;ctx.beginPath();ctx.moveTo(14.500,-20.800);ctx.quadraticCurveTo(16.500,-19.800,18.300,-21);ctx.stroke();
  if(happy){petEye(9.500,-27.500,1.900,true,o);}
  else{ctx.fillStyle=o;ctx.beginPath();ctx.arc(9.500,-27.300,1.900,0,7);ctx.fill();ctx.fillStyle='#b98a5a';ctx.fillRect(7.300,-29.600,4.400,1.900);ctx.strokeStyle=o;ctx.lineWidth=1.200;ctx.beginPath();ctx.moveTo(7.400,-27.800);ctx.lineTo(11.600,-27.800);ctx.stroke();}
  petBlush(9,-23);
  petEll(9+bal,-35.600,3.700,3.500,'#f2a23a',o,1.600); /* the orange */
  ctx.fillStyle='#3fbf8f';ctx.strokeStyle=o;ctx.lineWidth=1.100;ctx.beginPath();ctx.ellipse(10.800+bal,-39.300,2.300,1.100,-.5,0,7);ctx.fill();ctx.stroke();
}
/* Hash, the hedgehog: a round back of spines, a cream face with a pointed nose, very small feet. Happy, the spines stand up. */
function hedgehogParts(L,walk,happy,o){
  var t=reduceMotion?0:tAnim,up=happy?2.200:Math.sin(t*2.300)*.4,i,a,n=11;
  petLegs(L,walk,[-7,4],Math.PI/2,4.500,3.600,'#e6c8a0',o,2);
  ctx.fillStyle='#7a5638';ctx.strokeStyle=o;ctx.lineWidth=1.400; /* the spines, back to front */
  for(i=0;i<n;i++){a=Math.PI*(1.020+i*.082);var cx=-2+Math.cos(a)*11.500,cy=-11+Math.sin(a)*10.500,tx=-2+Math.cos(a-.06)*(16+up),ty=-11+Math.sin(a-.06)*(15+up),w=.2;
    P([-2+Math.cos(a-w)*11,-11+Math.sin(a-w)*10,tx,ty,-2+Math.cos(a+w)*11,-11+Math.sin(a+w)*10])();ctx.fill();ctx.stroke();}
  ctx.beginPath();ctx.ellipse(-2,-11,12.500,11,0,Math.PI*.98,Math.PI*2.020);ctx.lineTo(10,-3.500);ctx.lineTo(-13,-3.500);ctx.closePath();ctx.fillStyle='#8f6844';ctx.lineWidth=1.800;ctx.fill();ctx.stroke();
  ctx.strokeStyle='#5d3f27';ctx.lineWidth=1.200;for(i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-9+i*3.600,-17+Math.abs(i-2)*1.300);ctx.lineTo(-10+i*3.600,-13.500+Math.abs(i-2)*1.300);ctx.stroke();}
  petLegs(L,walk,[-3,8],0,4.500,3.600,'#f6dfc0',o,2);
  petEll(5,-17.500,2.600,2.900,'#e6c8a0',o,1.500);
  ctx.fillStyle='#f6dfc0';ctx.strokeStyle=o;ctx.lineWidth=1.900;ctx.beginPath();ctx.moveTo(3,-15.500);ctx.quadraticCurveTo(12,-18,19,-8.500);ctx.quadraticCurveTo(13,-2.500,3.500,-4);ctx.quadraticCurveTo(-.5,-9.500,3,-15.500);ctx.closePath();ctx.fill();ctx.stroke();
  petScarf(o,1.800,-14.300,3.800,-6,-2.500,-8);
  petEll(18.800,-8.800,1.700,1.500,o);
  petEye(10.800,-11.500,1.900,happy,o);petBlush(9,-7.300);
  ctx.strokeStyle=o;ctx.lineWidth=1.100;ctx.beginPath();ctx.moveTo(13.500,-5.800);ctx.quadraticCurveTo(15.300,-5,16.800,-6.300);ctx.stroke();
}
/* Token, the otter: long and brown with a cream front, whiskers, a thick tail, and a pebble it never puts down. */
function otterParts(L,walk,happy,o){
  var t=reduceMotion?0:tAnim,wag=Math.sin(t*(happy?15:2))*(happy?.2:.06);
  ctx.save();ctx.translate(-11,-11);ctx.rotate(wag);ctx.lineCap='round'; /* the tail */
  ctx.fillStyle='#7d5234';ctx.strokeStyle=o;ctx.lineWidth=1.900;ctx.beginPath();ctx.moveTo(0,-5);ctx.quadraticCurveTo(-11,-6,-18,4.500);ctx.quadraticCurveTo(-8,5,1,4);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  petLegs(L,walk,[-8.500,5],Math.PI/2,6.500,4.400,'#6b452b',o,2.400);
  petEll(-2.500,-11.500,13,7,'#8a5a3c',o,2);
  petEll(3,-10,7,4.200,'#f0d9b5');
  petLegs(L,walk,[-4.500,8.500],0,6.500,4.400,'#7d5234',o,2.400);
  petScarf(o,4,-19.500,12,-15,3,-10);
  ctx.strokeStyle=o;ctx.lineWidth=9.500;ctx.beginPath();ctx.moveTo(6,-14);ctx.lineTo(9,-19);ctx.stroke();ctx.strokeStyle='#8a5a3c';ctx.lineWidth=5.800;ctx.beginPath();ctx.moveTo(6,-13.500);ctx.lineTo(9,-19);ctx.stroke();
  petEll(3.200,-27,1.800,1.900,'#6b452b',o,1.400);petEll(17.300,-26.500,1.800,1.900,'#6b452b',o,1.400);
  petEll(10.500,-22.500,9.300,7.300,'#8a5a3c',o,2);
  petEll(11.800,-19.600,6.400,4.300,'#f0d9b5');
  petEll(11.500,-21.300,1.900,1.400,o);
  ctx.strokeStyle=o;ctx.lineWidth=1.100;ctx.beginPath();ctx.moveTo(11.500,-20);ctx.lineTo(11.500,-18.800);ctx.moveTo(9.300,-17.800);ctx.quadraticCurveTo(11.500,-16.600,13.700,-17.800);
  ctx.moveTo(6.500,-19.500);ctx.lineTo(2.500,-20.300);ctx.moveTo(6.500,-18);ctx.lineTo(2.800,-17.300);ctx.moveTo(16.500,-19.500);ctx.lineTo(20.300,-20.300);ctx.moveTo(16.500,-18);ctx.lineTo(20,-17.300);ctx.stroke();
  petEye(7.300,-24.300,1.700,happy,o);petEye(14.600,-24.300,1.700,happy,o);
  petBlush(4.800,-20.800);petBlush(18.300,-20.800);
  if(!walk){petEll(13.500,-8.500+(happy?-1.500:0),3.300,2.900,'#9fb4c4',o,1.600);ctx.strokeStyle='#e8f0f5';ctx.lineWidth=1.100;ctx.beginPath();ctx.arc(13.500,-8.500+(happy?-1.500:0),1.600,Math.PI*1.100,Math.PI*1.600);ctx.stroke(); /* the pebble, held in front */
    ctx.fillStyle='#7d5234';ctx.strokeStyle=o;ctx.lineWidth=1.500;R(9.300,-9.500+(happy?-1.500:0),3.400,3.600,1.600)();ctx.fill();ctx.stroke();}
}
var PET_PARTS={parrot:parrotParts,penguin:penguinParts,redpanda:redpandaParts,capybara:capybaraParts,hedgehog:hedgehogParts,otter:otterParts};
/* how high the speech bubble sits over each animal, in its own frame */
var PET_TOP={llama:52,sheep:49,dragon:48,parrot:53,penguin:52,redpanda:45,capybara:48,hedgehog:38,otter:42};
/* what each one leaves on the privacy desk for the knitter, by colour */
var PET_TUFT={parrot:'#8fe0bd',penguin:'#dfe6f2',redpanda:'#e89a6a',capybara:'#d2a878',hedgehog:'#f6dfc0',otter:'#c79a78'};
/* ---------- The pet the player has chosen. petKey is '' while each place has its own animal (Anon, Bit, Patch) and otherwise a
   key of PETS: that animal then goes along to all three places. It says the hints and facts of Anon; its name, its greeting,
   its petting lines, its face, its sound and its drawing are its own. What it takes over from the animals of the places: the
   knitter knits from what it sheds, small ones of its kind join it in the AI office, and it asks for badges in the Cyber
   bureau. Fire stays with Patch. The choice is kept with the sound and read aloud settings (officeDay.settings.v1). ---------- */
var PET_SFX={parrot:'squawk',penguin:'honk',redpanda:'twit',capybara:'hmm',hedgehog:'snf',otter:'eep'};
function petKind(){return petKey||(level==='ai'?'sheep':level==='cyber'?'dragon':'llama');}
function petOf(){if(petKey)return PETS[petKey];return level==='ai'?LLAMA.sheep:(level==='cyber'?LLAMA.dragon:LLAMA);} /* the llama of the desk is an electric sheep in the AI office and a small dragon in the Cyber bureau */
function petInfo(){return petKey?PETS[petKey]:LLAMA;} /* the words for it in the knitter's lines and in the AI office */
function capFirst(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function petText(s){var p=petInfo();return String(s).replace(/\{name\}/g,p.name).replace(/\{animal\}/g,p.animal).replace(/\{Animal\}/g,capFirst(p.animal)).replace(/\{sheds\}/g,p.sheds).replace(/\{Sheds\}/g,capFirst(p.sheds)).replace(/\{young\}/g,p.young);}
function petSound(by){ /* by: a colleague or a small one, and not the player */
  var k=petKind();
  if(k==='sheep'){if(by)sfx.bipbop();else sfx.boop();}else if(k==='dragon')sfx.purr();else if(k==='llama')sfx.hum();else sfx[PET_SFX[k]]();
}
function petParts(k,L,walk,happy,o){
  if(k==='sheep')sheepParts(L,walk,happy);else if(k==='dragon')dragonParts(L,walk,happy);else if(k==='llama')llamaParts(L,walk,happy,o);else PET_PARTS[k](L,walk,happy,'#3b2418');
}
function petChoices(){return [''].concat(PET_ORDER);}
function petLabel(k){return k?PETS[k].name+' the '+PETS[k].animal:PET_UI.place;}
function setPet(k,greet){ /* greet: it is a change in the middle of a day, so the newcomer hops in and says hello */
  k=(typeof k==='string'&&PETS[k])?k:'';
  if(k===petKey)return false;
  petKey=k;saveSettings();
  if(greet&&state==='play'){
    var L=llama,i;L.pet=0;L.pts=[];L.hi=true;
    if(!reduceMotion){L.vz=210;L.z=1;for(i=0;i<10;i++)parts.push({k:'conf',x:L.x,y:L.y-12,vx:(Math.random()-.5)*150,vy:-60-Math.random()*90,life:.8,max:.8,size:4,col:i%2?'#f2b632':'#2fa7a0',rot:0,vr:7});}
    sfx.spawn();say(petOf().hello,true,'llama');
  }
  return true;
}
function paintPetRow(){ /* the row on the start card */
  var row=$('pet-row');if(!row)return;
  row.innerHTML='';row.appendChild(el('span','petlab',PET_UI.row));
  petChoices().forEach(function(k){
    var b=el('button','petchip');b.type='button';b.setAttribute('data-pet',k);b.setAttribute('aria-pressed',k===petKey?'true':'false');b.title=petLabel(k)+(k?'':': '+PET_UI.placeSub);
    var f=el('span','petface');f.innerHTML=PET_SVG[k||'llama'];b.appendChild(f);b.appendChild(el('span',null,k?PETS[k].name:PET_UI.placeShort));
    b.addEventListener('click',function(){setPet(k);paintStart();var again=$('pet-row').querySelector('[data-pet="'+k+'"]');if(again)again.focus();});
    row.appendChild(b);
  });
}
function openPets(){ /* the Pet button and P: the same choice in the middle of a day */
  if(state!=='play'||paused)return;
  state='dialog';dialog={pets:true};keys={};target=null;path=null;hush();
  card.innerHTML='';
  card.appendChild(el('div','eyebrow',PET_UI.eyebrow));
  var h=el('h2',null,PET_UI.title);h.id='card-title';card.appendChild(h);
  card.appendChild(el('p',null,PET_UI.intro));
  var opts=el('div','opts pets');
  petChoices().forEach(function(k,i){
    var b=el('button','opt'+(k===petKey?' was':''));b.type='button';b.setAttribute('data-pet',k);
    b.appendChild(el('kbd',null,String(i+1)));
    var f=el('span','petface');f.innerHTML=PET_SVG[k||petKindOfPlace()];b.appendChild(f);
    var s=el('span',null,petLabel(k)+(k?'':', '+PET_UI.placeSub));
    if(k===petKey){s.appendChild(document.createTextNode(' '));s.appendChild(el('span','was-tag',PET_UI.now));}
    b.appendChild(s);
    b.addEventListener('click',function(){dialog=null;overlay.hidden=true;state='play';stopSpeech();canvas.focus();setPet(k,true);saveGame();});
    opts.appendChild(b);
  });
  card.appendChild(opts);
  var row=el('div','row'),c=el('button','ghost',PET_UI.stay);c.type='button';c.addEventListener('click',leaveCard);row.style.marginTop='12px';row.appendChild(c);card.appendChild(row);
  addReadBtn();overlay.hidden=false;card.scrollTop=0;card.focus({preventScroll:true});
  if(readOn)readCard();
}
function petKindOfPlace(){return level==='ai'?'sheep':level==='cyber'?'dragon':'llama';}
/* The Next button (and N): for whoever would sooner decide than walk. The player takes off and flies straight to the next
   situation that is waiting, lands on it, and its card opens. A press while one was put off goes on to the one after it.
   An arrow key, a tap on the desk or Space takes the flight back. The flight costs no flying time. */
function nextStop(){
  var ids=active.filter(function(a){return !(a.id==='inspect'&&env&&!env.landed);}).map(function(a){return a.id;});
  if(visitor&&visitor.state!=='leaving')ids.push(visitor.id);
  if(!ids.length)return null;
  return ids[(ids.indexOf(autoLast)+1)%ids.length];
}
function goNext(){
  if(state!=='play'||paused)return;
  var id=nextStop();
  if(!id){say(NEXT_NONE[queue.length?0:1]);return;}
  auto={id:id};autoLast=id;sfx.flip();
  if(player.z<=.5)player.z=1;
  player.vz=0;player.drift=false;player.fly=true;
}
function stepAuto(){
  if(!auto)return;
  if(state!=='play'||keys.l||keys.r||keys.u||keys.d){auto=null;return;}
  var p=null,a=null;
  if(visitor&&visitor.id===auto.id&&visitor.state!=='leaving')p={x:visitor.x,y:visitor.y+28,r:16};
  else if((a=isActive(auto.id))){var s=SITS[auto.id];p={x:(s.at[0]+.5)*T,y:(s.at[1]+.5)*T,r:9};}
  if(!p){auto=null;player.fly=false;player.vz=0;return;} /* somebody else got there first, or it is gone */
  if(Math.hypot(p.x-player.x,p.y-player.y)<=p.r){ /* there: come down, and the card opens as it does for anyone who walks up */
    if(a)a.away=true;else visitor.away=true;
    auto=null;target=null;player.fly=false;player.vz=0;sfx.flop();return;
  }
  target={x:p.x,y:p.y};player.fly=true;if(player.fuel<.6)player.fuel=.6;
}
/* The portal: a round door on the left edge, on the desk and in the AI office. E on it takes the player to the
   other place. The day that is left waits there as it is and is picked up again on the way back. */
function usePortal(to){ /* to: a place; without one, the next place in order */
  if(state!=='play'||paused)return;
  var from=level,ks=Object.keys(LEVELS);if(typeof to!=='string'||!LEVELS[to]||to===from)to=ks[(ks.indexOf(from)+1)%ks.length];
  var cur=saveGame();
  if(cur){delete cur.other;delete cur.others;stash[from]=cur;}
  hush();sfx.flip();
  var s=stash[to];
  if(s){delete stash[to];resume(s,true);}else start(to,true);
  if(state!=='play')return; /* the day on the other side had ended: its last card is up */
  player.x=PORTAL.x+6;player.y=PORTAL.y+52;player.face=Math.PI/2;player.z=0;player.vz=0;player.fly=false;target=null;path=null;
  llama.x=player.x+40;llama.y=player.y+8;llama.pts=[];llama.dir=-1;trail=[];view.init=false;
  ringSpot(PORTAL.x,PORTAL.y);say(LLAMA.portal[to],true);saveGame();
}
/* With three places the portal asks where to go: a small card with the two other places on it. */
function doneIn(s){return (s&&Array.isArray(s.log))?s.log.filter(function(l){return l&&l.id!=='inspect'&&l.id!=='breach'&&String(l.id).indexOf('phish')!==0;}).length:0;}
function openTravel(){
  if(state!=='play'||paused)return;
  state='dialog';dialog={travel:true};keys={};target=null;path=null;hush();
  card.innerHTML='';
  card.appendChild(el('div','eyebrow',(level==='cyber'?'The tube':'The portal')+', '+fmtClock(clock)));
  var h=el('h2',null,'Where to?');h.id='card-title';card.appendChild(h);
  card.appendChild(el('p',null,'The day you leave waits for you as it is.'));
  var opts=el('div','opts');
  Object.keys(LEVELS).filter(function(k){return k!==level;}).forEach(function(k,i){
    var b=el('button','opt');b.type='button';
    b.appendChild(el('kbd',null,String(i+1)));b.appendChild(el('span',null,LEVELS[k].name+(stash[k]?': your day there is waiting, '+doneIn(stash[k])+' of 6 done':': a new day')));
    b.addEventListener('click',function(){dialog=null;overlay.hidden=true;state='play';usePortal(k);});
    opts.appendChild(b);
  });
  card.appendChild(opts);
  var row=el('div','row'),c=el('button','ghost','Stay here');c.type='button';c.addEventListener('click',leaveCard);row.style.marginTop='12px';row.appendChild(c);card.appendChild(row);
  addReadBtn();overlay.hidden=false;card.scrollTop=0;card.focus({preventScroll:true});
  if(readOn)readCard();
}
/* What the green button and the label say next to an object: two of the bureau's objects do something of their own. */
function actWord(a){if(level==='cyber'){if(a.id==='ramp')return 'Restore';if(a.id==='mouse')return 'Flip';}return a.label;}
function actPillText(a){if(level==='cyber'){if(a.id==='ramp')return 'E: run a test restore';if(a.id==='mouse')return 'E: flip the switch';}return a.pill||'E: '+a.label.toLowerCase()+(a.id==='ramp'?' the planes':'');}
function drawPortal(){
  var x=PORTAL.x,y=PORTAL.y,t=reduceMotion?.6:tAnim,toAI=level!=='ai',i;
  if(MODE==='data'){NEON='#b6ff5a';S(C(x,y,29),'#fff',{flat:1});S(C(x,y,17),'#fff',{flat:1});return;}
  if(level==='cyber'){cbTube();return;}
  if(AI)G(C(x,y,32),AC.amber);else S(C(x,y,32),'#5b6fb5',{sh:2});
  var g=ctx.createRadialGradient(x,y,2,x,y,26);
  if(toAI){g.addColorStop(0,'#2a3a6b');g.addColorStop(1,'#0b1120');}else{g.addColorStop(0,'#fff4dc');g.addColorStop(1,'#d9a066');}
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,26,0,7);ctx.fill();
  var cols=toAI?['#5ad1c5','#7ea6ff','#a593ff']:['#ef6a4c','#f2b632','#2fa7a0'];
  ctx.lineCap='round';ctx.lineWidth=3.200;
  for(i=0;i<3;i++){var a0=t*(1.700-i*.4)+i*2.100;ctx.strokeStyle=cols[i];ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(x,y,8+i*6.500,a0,a0+Math.PI*1.150);ctx.stroke();}
  ctx.globalAlpha=1;ctx.strokeStyle=AI?AC.amber:OUT;ctx.lineWidth=AI?1.600:2.500;ctx.beginPath();ctx.arc(x,y,26,0,7);ctx.stroke();
}
function clickMouse(){
  if(level==='cyber'){clicks++;mouseT=.9;sfx.click();if(clicks===1)say('Click. One machine is off the network. That is all the switch does, and it is enough.');return;}
  clicks++;mouseT=.22;sfx.click();
  if(clicks===1)say('Click. Somewhere, a very large cursor just moved.');
}
function pushPlanes(){
  if(planesT>0)return;
  if(level==='cyber'){pushes++;planesT=4.500;sfx.flip();if(pushes===1)say('A test restore. The reel came back, so the copy is real. There is no other test.');else if(pushes===3)say('Restored again. Patch approves. He has started a second hoard.');return;}
  pushes++;planesT=4.500;sfx.flip();if(!reduceMotion)flyPlanes();
  if(pushes===1)say(isDone('marketing')?'Wheee. Paper aviation at its finest.':(level==='ai'?'Those were only the test prints. The real video is still waiting for your decision.':'Those were only the test prints. The real list is still waiting for your decision.'));
}
function eatCookie(){
  if(bites>=3)return;
  bites++;sfx.munch();
  if(!reduceMotion)for(var i=0;i<9;i++)parts.push({k:'conf',x:21.200*T+(Math.random()-.5)*20,y:7.200*T+(Math.random()-.5)*20,vx:(Math.random()-.5)*120,vy:-40-Math.random()*70,life:.7,max:.7,size:3,col:i%3?'#b8803f':'#5a3418',rot:0,vr:6});
  if(bites===1)say('Crumbs next to a keyboard. I am logging this as an incident.');
  else if(bites===3){cookieT=25;say('Gone. No retention period ever worked this well.');}
}
function doAct(){
  if(state!=='play'||paused)return;
  var a=findAct();if(!a)return;
  if(a.id==='mug')drink();else if(a.id==='bell')ringBell();else if(a.id==='mouse')clickMouse();
  else if(a.id==='ramp')pushPlanes();else if(a.id==='cookie')eatCookie();else if(a.id==='inka')inkaFact();
  else if(a.id==='clock')ringClock();else if(a.id==='deskphone')ringPhone();else if(a.id==='mobile')ringMobile();
  else if(a.id==='sharpener')pushSharp();else if(a.id==='llama')petLlama();else if(a.id==='portal')openTravel();else if(a.id==='walker')chatWalker();else if(a.id==='knitter')chatKnitter();else openNpc(a.id);
}
/* Paper clips can be kicked around: they slide, spin and bounce off the big objects. */
function stepClips(dt){
  kickT-=dt;
  var kick=player.z<6&&!player.fly&&player.moving;
  clips.forEach(function(c){
    if(kick){
      var dx=c.x-player.x,dy=c.y-player.y,d=Math.hypot(dx,dy);
      if(d<20){
        if(d<1){dx=Math.cos(player.face);dy=Math.sin(player.face);d=1;}
        var mx=Math.cos(player.face),my=Math.sin(player.face);
        c.vx=(dx/d*.6+mx*.4)*330;c.vy=(dy/d*.6+my*.4)*330;c.vr=(Math.random()<.5?-1:1)*(6+Math.random()*8);
        if(kickT<=0){kickT=.08;sfx.tick();}
      }
    }
    if(!c.vx&&!c.vy)return;
    var nx=c.x+c.vx*dt,ny=c.y+c.vy*dt;
    if(nx<T+8||nx>W-T-8||solid[Math.floor(c.y/T)*COLS+Math.floor(nx/T)]){c.vx=-c.vx*.6;nx=c.x;}
    if(ny<T+8||ny>H-T-8||solid[Math.floor(ny/T)*COLS+Math.floor(c.x/T)]){c.vy=-c.vy*.6;ny=c.y;}
    c.x=nx;c.y=ny;c.rot+=c.vr*dt;
    var f=Math.max(0,1-3.200*dt);c.vx*=f;c.vy*=f;c.vr*=f;
    if(Math.hypot(c.vx,c.vy)<6){c.vx=0;c.vy=0;c.vr=0;}
  });
}
function inCameraView(){
  var cr=camReach(),dx=player.x-CAM.x,dy=player.y-CAM.y,d=Math.hypot(dx,dy);if(d>cr.L||d<30)return false;
  var a=Math.atan2(dy,dx)-camAngle();while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;
  return Math.abs(a)<cr.sp;
}

/* ---------- Particles ---------- */
var CONF=['#ef6a4c','#f2b632','#2fa7a0','#3f9e5c','#7b4b94','#5ab0e6','#fff'];
function confetti(x,y){
  for(var i=0;i<46;i++){
    var a=Math.random()*Math.PI*2,v=80+Math.random()*190;
    parts.push({k:'conf',x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,life:1.100+Math.random()*.6,max:1.700,size:4+Math.random()*4,col:CONF[i%CONF.length],rot:Math.random()*6,vr:(Math.random()-.5)*14});
  }
}
function flyPlanes(){
  for(var i=0;i<14;i++)parts.push({k:'plane',x:20.500*T+Math.random()*90,y:10.300*T+Math.random()*30,vx:240+Math.random()*200,vy:-60-Math.random()*130,life:2.400,max:2.400,size:11,delay:i*.07});
}
function stepParts(dt){
  for(var i=parts.length-1;i>=0;i--){
    var p=parts[i];
    if(p.delay>0){p.delay-=dt;continue;}
    p.life-=dt;if(p.life<=0){parts.splice(i,1);continue;}
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.k==='conf'){p.vx*=.96;p.vy=p.vy*.96+260*dt;p.rot+=p.vr*dt;}
    else if(p.k==='smoke'){p.vx+=16*dt;p.vy*=.985;}
    else if(p.k==='drop'){p.vy+=520*dt;}
  }
}

/* ---------- Update ---------- */
var lastKey=-1;
function keyClicks(){
  var c=Math.floor((player.x-DECK.x)/T),r=Math.floor((player.y-DECK.y)/T);
  var k=(player.z<3&&c>=0&&c<DECK.cols&&r>=0&&r<DECK.rows)?r*DECK.cols+c:-1;
  if(k!==lastKey){lastKey=k;if(k>=0)sfx.key(k);}
  if(k>=0){RAIN.kick=Math.max(RAIN.kick,player.moving?1:.55);RAIN.fx=(player.x-DECK.x)/(DECK.cols*T);} /* on the keys: the screen above them answers, in each place in its own way */
}
function update(dt){
  playT+=dt;move(dt);stepTrail();keyClicks();if(level==='cyber'){rainStep(dt);fireStep(dt);}else keysStep(dt);
  if(caf>0){caf-=dt;if(!reduceMotion&&Math.random()<dt*9)parts.push({k:'conf',x:player.x+(Math.random()-.5)*22,y:player.y-player.z*.9-12,vx:(Math.random()-.5)*40,vy:-50,life:.5,max:.5,size:3,col:'#f2b632',rot:0,vr:8});}
  if(coffee<5){refillT+=dt;if(refillT>30){coffee=5;refillT=0;}}
  stepLlama(dt);nearAct=findAct();stepSharp(dt);stepClips(dt);stepVisitor(dt);stepLife(dt);
  if(state!=='play')return;
  if(planesT>0)planesT-=dt;
  if(cookieT>0){cookieT-=dt;if(cookieT<=0)bites=0;}
  masked=level!=='cyber'&&inCameraView(); /* in the bureau it is a lamp, and a lamp blurs nobody */
  if(masked&&!maskSaid){maskSaid=true;say('The camera just blurred you. Somebody switched on masking. I am almost proud.');}
  if(TIMED){
    var quiet=active.length===0;
    if(quiet&&queue.length)clock=Math.min(clock+dt*26,queue[0].time);else clock+=dt*2.400;
    while(queue.length&&clock>=queue[0].time)spawn(queue[0].id);
  }else{ /* everything is on the desk from the start; the letter comes when the six are done */
    var open=queue.filter(function(q){return q.id!=='inspect';});
    if(open.length){
      introT+=dt;
      if(introT>1.200){open.forEach(function(q){spawn(q.id,true);});sfx.spawn();say(LEVELS[level].intro);}
    }else if(!active.length&&queue.length){quietT+=dt;if(quietT>2.500){quietT=0;spawn(queue[0].id);}}
    if(!isDone('inspect')&&!isActive('inspect'))clock=Math.min(385,doneCount()*64);
  }
  if(flip>.6)active.forEach(function(a){a.seen=true;});
  if(env){env.t+=dt;if(!env.landed&&env.t>=.5){env.landed=true;if(!reduceMotion)shake=14;sfx.thud();}}
  for(var i=0;i<active.length;i++){
    var a=active[i],s=SITS[a.id];
    if(a.id==='inspect'&&env&&!env.landed)continue;
    var dd=Math.hypot(player.x-(s.at[0]+.5)*T,player.y-(s.at[1]+.5)*T);
    if(a.away===false){if(dd>50)a.away=true;continue;}
    if(player.z<3&&!player.fly&&dd<30){openDialog(a.id);return;}
  }
  if(TIMED){
    for(var j=0;j<active.length;j++){
      active[j].left-=dt;
      if(active[j].left<=0){timeoutSit(active[j].id);return;}
    }
  }else if(active.length){ /* no timer: Inka only reminds, gently and rarely */
    var w=active[0];w.wait=(w.wait||0)+dt;
    if(w.wait>=(w.nudge||35)){w.nudge=(w.nudge||35)+50;if(active.some(function(q){return q.id==='breach';}))say('The alarm clock is the one thing on this desk that will not wait.');
      else if(SITS[w.id].fact&&!w.fact){w.fact=true;say('Fact: '+SITS[w.id].fact,true);}
      else say(NUDGES[Math.floor(w.wait/50)%NUDGES.length]);}
  }
}
function paintChips(){
  var list=[];
  if(TIMED){
    list=active.map(function(a){
      var s=SITS[a.id],sec=Math.max(0,Math.ceil(a.left));
      var txt=a.id==='breach'?'Breach clock: '+Math.max(0,Math.ceil(a.left/a.limit*72))+' h left. Run to the alarm clock':s.who+': '+s.short.toLowerCase()+', '+sec+' s';
      return (a.left<8?'U':'N')+txt;
    });
    if(state==='play'&&!active.length&&queue.length)list.push('QQuiet stretch. Time moves on.');
  }else if(state==='play'||state==='dialog'){ /* the whole to-do list, with what is done ticked off */
    var n=doneCount();
    list.push('S'+LEVELS[level].name+': '+n+' of '+SIX.length+' done');
    SIX.forEach(function(id){list.push((isDone(id)?'D✓ ':'O')+SITS[id].short);});
    if(isActive('breach'))list.push('UBreach clock');else if(isDone('breach'))list.push('D✓ Breach clock');
    if(isActive('inspect'))list.push('U'+(SITS.inspect.chip||'Letter from the authority'));
    else if(n>=SIX.length&&queue.length&&!isActive('breach'))list.push('QAll six done. Something is on its way.');
  }
  var key=list.join('|');if(key===lastChip)return;lastChip=key;
  var cls={U:' urgent',Q:' quiet',S:' sum',D:' done',O:' open',N:''};
  tasksEl.innerHTML='';
  list.forEach(function(p){tasksEl.appendChild(el('div','chip'+cls[p[0]],p.slice(1)));});
}

/* ---------- Drawing helpers: every shape is defined once and drawn in the skin of the current world ---------- */
var OUT='#3b2418',AI=false,HOLO=false;
/* The AI office (see drawScene): AC is its whole palette. Low on purpose: nothing white, one light per object. */
var AC={teal:'#5ad1c5',blue:'#7ea6ff',vio:'#a593ff',amber:'#f1bf6b',coral:'#ff8a8f',glass:'#151e34',face:'#1b2743',pit:'#0b1120',line:'#34436f',text:'#d6e0f6',dim:'#6f7da6'};
function ff(){if(level==='cyber'&&MODE==='desk')return MONO;return (level==='ai'&&MODE==='desk')?'"Segoe UI Variable Display","Segoe UI",system-ui,-apple-system,"Helvetica Neue",Roboto,sans-serif':'"Baloo 2",ui-rounded,system-ui,sans-serif';}
function hue(col){ /* which light of the office a desk colour becomes */
  var m=/^#([0-9a-f]{6})$/i.exec(col);if(!m)return AC.blue;
  var n=parseInt(m[1],16),r=n>>16,g=(n>>8)&255,b=n&255;
  if(Math.max(r,g,b)-Math.min(r,g,b)<40)return AC.blue;
  if(r>=g&&r>=b)return g>b+40?AC.amber:AC.coral;
  if(g>=r&&g>=b)return AC.teal;
  return r>g+20?AC.vio:AC.blue;
}
/* A panel of dark glass: a soft shadow on the floor, a thin body, and a rim lit in one colour. */
function G(build,ac,o){
  o=o||{};
  if(!o.flat){
    ctx.save();ctx.translate(0,9);build();ctx.fillStyle='rgba(0,0,0,.3)';ctx.fill();ctx.restore();
    ctx.save();ctx.translate(0,4);build();ctx.fillStyle=AC.pit;ctx.fill();ctx.restore();
    build();ctx.strokeStyle=ac;ctx.globalAlpha=.1;ctx.lineWidth=10;ctx.lineJoin='round';ctx.stroke();ctx.globalAlpha=1;
  }
  build();ctx.fillStyle=o.fill||(o.flat?AC.face:AC.glass);ctx.fill();
  if(!o.noline){build();ctx.strokeStyle=ac;ctx.globalAlpha=o.a==null?.85:o.a;ctx.lineWidth=o.lw||1.600;ctx.lineJoin='round';ctx.stroke();ctx.globalAlpha=1;}
}
function lamp(x,y,r,col,on){ctx.fillStyle=col;ctx.globalAlpha=on?1:.3;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();if(on){ctx.globalAlpha=.16;ctx.beginPath();ctx.arc(x,y,r*2.600,0,7);ctx.fill();}ctx.globalAlpha=1;}
function bar(x,y,w,h,col,al){ctx.globalAlpha=al==null?1:al;ctx.fillStyle=col;R(x,y,w,h,h/2)();ctx.fill();ctx.globalAlpha=1;}
function slow(f,ph){return reduceMotion?.5:.5+.5*Math.sin(tAnim*f+(ph||0));}
function R(x,y,w,h,r){return function(){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);};}
function C(x,y,r){return function(){ctx.beginPath();ctx.arc(x,y,r,0,7);};}
function E(x,y,rx,ry,rot){return function(){ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);};}
function P(p){return function(){ctx.beginPath();ctx.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.closePath();};}
var SHADES={};
function shade(col){
  if(SHADES[col])return SHADES[col];
  var m=/^#([0-9a-f]{6})$/i.exec(col),out='rgba(59,36,24,.55)';
  if(m){var n=parseInt(m[1],16),r=Math.round((n>>16)*.68),g=Math.round(((n>>8)&255)*.66),b=Math.round((n&255)*.7);out='rgb('+r+','+g+','+b+')';}
  SHADES[col]=out;return out;
}
/* Desk skin: cast shadow, a darker side wall under the shape, the top face, an outline and a soft highlight along the top edge.
   In the AI office the props are glass (HOLO); the people, Inka and the markers keep the desk skin so that they stand out. */
function S(build,col,o){
  o=o||{};
  if(MODE==='desk'){
    var lw=o.lw||3,d=o.flat?0:(o.d==null?(o.sh?Math.min(o.sh,6):7):o.d);
    if(HOLO){G(build,hue(col),{flat:o.flat,noline:o.noline});return;}
    if(!o.flat){
      ctx.save();ctx.translate(5,d+(o.sh||5)*1.200);build();ctx.fillStyle=AI?'rgba(0,0,0,.3)':(level==='cyber'?'rgba(16,26,36,.3)':'rgba(70,35,10,.24)');ctx.fill();ctx.restore();
      if(d>0){
        ctx.fillStyle=shade(col);ctx.strokeStyle=OUT;ctx.lineWidth=lw;ctx.lineJoin='round';
        ctx.save();ctx.translate(0,d);build();ctx.fill();ctx.stroke();ctx.restore();
        ctx.save();ctx.translate(0,d/2);build();ctx.fill();ctx.restore();
      }
    }
    build();ctx.fillStyle=col;ctx.fill();
    if(!o.flat&&!o.nolight&&d>0){ctx.save();build();ctx.clip();ctx.translate(0,3.500);build();ctx.strokeStyle='rgba(255,255,255,.38)';ctx.lineWidth=4.500;ctx.stroke();ctx.restore();}
    if(!o.noline){build();ctx.lineWidth=lw;ctx.strokeStyle=OUT;ctx.lineJoin='round';ctx.stroke();}
  }else{
    if(o.deskOnly)return;
    var n=o.neon||NEON;build();
    ctx.globalAlpha=o.da==null?.09:o.da;ctx.fillStyle=n;ctx.fill();ctx.globalAlpha=1;
    if(!o.noline||o.dline){ctx.lineJoin='round';ctx.strokeStyle=n;ctx.globalAlpha=.2;ctx.lineWidth=7;ctx.stroke();ctx.globalAlpha=1;ctx.lineWidth=1.800;ctx.stroke();}
  }
}
function txt(s,x,y,size,col,align){
  ctx.font='800 '+size+'px '+ff();ctx.textAlign=align||'center';ctx.textBaseline='middle';
  ctx.fillStyle=MODE==='desk'?col:NEON;ctx.fillText(s,x,y);
}
function isActive(id){for(var i=0;i<active.length;i++)if(active[i].id===id)return active[i];return null;}
function neonFor(id){NEON=isActive(id)?'#ff4fd8':'#3df2ff';}
function rnd(i){var x=Math.sin(i*127.100+311.700)*43758.545;return x-Math.floor(x);}

function drawGround(){
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle=MODE==='desk'?(level==='ai'?'#090d18':level==='cyber'?'#141d26':'#24160f'):'#0a0720';ctx.fillRect(0,0,view.cw,view.ch);
  ctx.setTransform(view.s,0,0,view.s,view.ox+view.sx,view.oy+view.sy);
  var slab=R(16,16,W-32,H-32,34);
  if(MODE==='desk'&&level==='ai'){ /* a dark room inside the computer: matt floor, faint grid, a dock under each app, slow traces */
    slab();ctx.fillStyle='#0f1626';ctx.fill();
    ctx.save();slab();ctx.clip();
    var lg2=ctx.createRadialGradient(600,360,60,600,360,760);lg2.addColorStop(0,'rgba(86,112,190,.17)');lg2.addColorStop(1,'rgba(86,112,190,0)');ctx.fillStyle=lg2;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(126,166,255,.05)';ctx.lineWidth=1;ctx.beginPath();
    for(var gc=1;gc<COLS;gc++){ctx.moveTo(gc*T,0);ctx.lineTo(gc*T,H);}
    for(var gr=1;gr<ROWS;gr++){ctx.moveTo(0,gr*T);ctx.lineTo(W,gr*T);}
    ctx.stroke();
    ctx.strokeStyle='rgba(126,166,255,.2)';ctx.beginPath();
    for(gc=2;gc<COLS;gc+=4)for(gr=2;gr<ROWS;gr+=4){ctx.moveTo(gc*T-5,gr*T);ctx.lineTo(gc*T+5,gr*T);ctx.moveTo(gc*T,gr*T-5);ctx.lineTo(gc*T,gr*T+5);}
    ctx.stroke();
    [[1.600,1.500,3.700,2.900],[7.700,.600,2.600,3.700],[12.600,.600,6.800,5.900],[2.600,9.700,3.700,3.600],[19.600,9.600,3.800,2.900],[21.900,.700,2.300,2.700]].forEach(function(z){
      R(z[0]*T,z[1]*T,z[2]*T,z[3]*T,18)();ctx.fillStyle='rgba(126,166,255,.035)';ctx.fill();ctx.strokeStyle='rgba(126,166,255,.13)';ctx.lineWidth=1;ctx.setLineDash([2,7]);ctx.stroke();ctx.setLineDash([]);});
    var TR=[[1,5,7,5,7,9,12,9],[25,7,19,7,19,4,13,4],[3,15,3,9,1,9],[11,15,11,12,17,12,17,15],[25,12,23,12,23,9,19,9],[9,1,9,5,12,5,12,7]];
    ctx.lineJoin='round';ctx.lineCap='round';
    TR.forEach(function(tr,ti){
      ctx.strokeStyle='rgba(90,209,197,.15)';ctx.lineWidth=2;ctx.beginPath();
      var len=0,seg=[];
      for(var q=0;q<tr.length;q+=2){var qx=tr[q]*T,qy=tr[q+1]*T;if(q){ctx.lineTo(qx,qy);var l=Math.hypot(qx-tr[q-2]*T,qy-tr[q-1]*T);seg.push([tr[q-2]*T,tr[q-1]*T,qx,qy,l]);len+=l;}else ctx.moveTo(qx,qy);}
      ctx.stroke();
      ctx.fillStyle='rgba(90,209,197,.3)';ctx.beginPath();ctx.arc(tr[0]*T,tr[1]*T,3.500,0,7);ctx.arc(tr[tr.length-2]*T,tr[tr.length-1]*T,3.500,0,7);ctx.fill();
      if(!reduceMotion){ /* one slow pulse of data along each trace */
        var at=((tAnim*55+ti*210)%len);
        for(var k=0;k<seg.length;k++){if(at<=seg[k][4]){var f=at/seg[k][4];ctx.fillStyle='rgba(120,225,214,.8)';ctx.beginPath();ctx.arc(seg[k][0]+(seg[k][2]-seg[k][0])*f,seg[k][1]+(seg[k][3]-seg[k][1])*f,3,0,7);ctx.fill();break;}at-=seg[k][4];}
      }
    });
    ctx.fillStyle='rgba(126,166,255,.06)';ctx.fillRect(0,16,W,24);
    [AC.coral,AC.amber,AC.teal].forEach(function(c,i){ctx.globalAlpha=.55;ctx.fillStyle=c;ctx.beginPath();ctx.arc(44+i*16,28,3.500,0,7);ctx.fill();});ctx.globalAlpha=1;
    ctx.font='600 12px '+ff();ctx.textAlign='right';ctx.textBaseline='middle';ctx.fillStyle=AC.dim;ctx.fillText('A I   G O V E R N A N C E   O F F I C E',W-76,29);
    ctx.restore();
    slab();ctx.lineWidth=9;ctx.strokeStyle='rgba(126,166,255,.07)';ctx.stroke();ctx.lineWidth=1.500;ctx.strokeStyle=AC.line;ctx.stroke();
  }else if(MODE==='desk'&&level==='cyber'){
    cbGround(slab);
  }else if(MODE==='desk'){
    ctx.fillStyle='rgba(0,0,0,.4)';R(30,40,W-40,H-40,40)();ctx.fill();
    var aiDesk=false;slab();ctx.fillStyle=LEVELS[level].desk;ctx.fill();
    ctx.save();slab();ctx.clip();
    for(var y=16,i=0;y<H;y+=96,i++){if(i%2){ctx.fillStyle='rgba(255,255,255,.07)';ctx.fillRect(0,y,W,96);}
      ctx.strokeStyle=aiDesk?'rgba(60,80,120,.2)':'rgba(120,70,30,.28)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    ctx.strokeStyle=aiDesk?'rgba(60,80,120,.1)':'rgba(120,70,30,.16)';ctx.lineWidth=2;
    for(var g=0;g<46;g++){var gx=rnd(g)*W,gy=rnd(g+50)*H,gl=40+rnd(g+90)*120;ctx.beginPath();ctx.moveTo(gx,gy);ctx.quadraticCurveTo(gx+gl/2,gy+(rnd(g+7)-.5)*10,gx+gl,gy);ctx.stroke();}
    var lg=ctx.createRadialGradient(540,300,40,540,300,700);lg.addColorStop(0,'rgba(255,246,205,.5)');lg.addColorStop(1,'rgba(255,246,205,0)');
    ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(110,60,25,.22)';ctx.lineWidth=5;
    [[19.300,8.700,30],[6.600,8.600,25],[16.200,12.700,22]].forEach(function(c){ctx.beginPath();ctx.arc(c[0]*T,c[1]*T,c[2],0.300,5.900);ctx.stroke();});
    ctx.restore();
    slab();ctx.lineWidth=6;ctx.strokeStyle=OUT;ctx.stroke();
  }else{
    slab();ctx.fillStyle='#120d33';ctx.fill();
    ctx.save();slab();ctx.clip();
    ctx.strokeStyle='#2a2170';ctx.lineWidth=1;ctx.beginPath();
    for(var c=1;c<COLS;c++){ctx.moveTo(c*T,0);ctx.lineTo(c*T,H);}
    for(var r=1;r<ROWS;r++){ctx.moveTo(0,r*T);ctx.lineTo(W,r*T);}
    ctx.stroke();
    if(!reduceMotion){var sy=(tAnim*90)%H;var sg=ctx.createLinearGradient(0,sy-60,0,sy);sg.addColorStop(0,'rgba(61,242,255,0)');sg.addColorStop(1,'rgba(61,242,255,.13)');ctx.fillStyle=sg;ctx.fillRect(0,sy-60,W,60);}
    ctx.restore();
    slab();ctx.lineWidth=2;ctx.strokeStyle='#3df2ff';ctx.globalAlpha=.6;ctx.stroke();ctx.globalAlpha=1;
  }
}
var CAM={x:23*T,y:2*T};
function camAngle(){return camTamed()?0.100+0.150*Math.sin(reduceMotion?0.500:tAnim*.7):0.600+0.800*Math.sin(reduceMotion?0.500:tAnim*.7);}
function camReach(){return camTamed()?{L:210,sp:.2}:{L:330,sp:.36};}
function drawCone(){
  var a=camAngle(),cr=camReach(),L=cr.L,sp=cr.sp,on=isActive('camera');
  var pts=[CAM.x,CAM.y,CAM.x+Math.cos(a-sp)*L,CAM.y+Math.sin(a-sp)*L,CAM.x+Math.cos(a+sp)*L,CAM.y+Math.sin(a+sp)*L];
  P(pts)();
  if(MODE==='desk'){ctx.fillStyle=AI?(on?'rgba(255,138,143,.12)':'rgba(126,166,255,.08)'):(level==='cyber'?(on?'rgba(255,196,110,.36)':'rgba(255,228,165,.26)'):(on?'rgba(239,106,76,.2)':'rgba(255,255,255,.16)'));ctx.fill();
    if(AI){ctx.strokeStyle=on?'rgba(255,138,143,.4)':'rgba(126,166,255,.28)';ctx.lineWidth=1;ctx.setLineDash([3,6]);ctx.stroke();ctx.setLineDash([]);}}
  else{ctx.fillStyle=on?'rgba(255,79,216,.2)':'rgba(61,242,255,.1)';ctx.fill();ctx.strokeStyle=on?'#ff4fd8':'#3df2ff';ctx.lineWidth=1.500;ctx.setLineDash([6,6]);ctx.stroke();ctx.setLineDash([]);}
}
function gradeOf(id){for(var i=log.length-1;i>=0;i--)if(log[i].id===id)return log[i].grade;return null;}
function wentWrong(id){var g=gradeOf(id);return g==='bad'||g==='missed';}
/* Inka stamps every finished task on the desk, and a few choices leave more behind. */
function drawStamps(){
  if(MODE!=='desk')return;
  SIX.concat(['breach']).forEach(function(id){
    var g=gradeOf(id);if(!g||!SITS[id])return;
    var s=SITS[id],x=(s.at[0]+.5)*T,y=(s.at[1]+.5)*T,col=AI?(g==='good'?'#7fdcaa':g==='part'?AC.amber:AC.coral):(g==='good'?'#2f8f55':g==='part'?'#c98a06':'#d2452a'),t=g==='good'?'DONE':g==='part'?'HALF':'OOPS';
    ctx.save();ctx.translate(x,y);ctx.rotate(-.24+rnd(s.at[0]*7+s.at[1])*.34);ctx.globalAlpha=.85;
    ctx.strokeStyle=col;ctx.lineWidth=3;R(-28,-14,56,28,6)();ctx.stroke();ctx.lineWidth=1.200;R(-24,-10,48,20,4)();ctx.stroke();
    ctx.font='800 15px '+ff();ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,0,1.500);
    ctx.restore();ctx.globalAlpha=1;
  });
}
function drawAftermath(){
  NEON='#ff4fd8';
  if(SITS.email&&SITS.email.breach&&wentWrong('email')){ /* the replies to all keep arriving */
    var n=Math.min(11,4+Math.floor(playT/5)%8);
    for(var i=0;i<n;i++){
      var ex=(13.300+rnd(i+3)*5.400)*T,ey=(6.500+rnd(i+41)*1.200)*T;
      ctx.save();ctx.translate(ex,ey);ctx.rotate((rnd(i+77)-.5)*1.200);
      S(R(-15,-10,30,20,3),'#fffaf0',{sh:2,d:2,lw:2});
      if(MODE==='desk'){ctx.strokeStyle=OUT;ctx.lineWidth=1.500;ctx.beginPath();ctx.moveTo(-15,-10);ctx.lineTo(0,2);ctx.lineTo(15,-10);ctx.stroke();}
      ctx.restore();
    }
  }
  if(wentWrong('marketing')){ /* what was sent cannot be called back */
    for(var k=0;k<7;k++){
      var px=(2.500+rnd(k+11)*20)*T,py=(1.800+rnd(k+29)*11.500)*T;
      ctx.save();ctx.translate(px,py);ctx.rotate(rnd(k+55)*6.280);
      S(P([-17,-11,19,0,-17,11,-9,0]),'#fff',{sh:2,d:0,lw:2});
      if(MODE==='desk'){ctx.strokeStyle=OUT;ctx.lineWidth=1.300;ctx.beginPath();ctx.moveTo(-9,0);ctx.lineTo(19,0);ctx.stroke();}
      ctx.restore();
    }
  }
}
function camTamed(){return level==='privacy'&&SITS.camera&&SITS.camera.key==='scope'&&gradeOf('camera')==='good';}
function drawFlat(){
  /* sticky notes, paperclips, crumbs: you can walk over these */
  NEON='#3df2ff';
  ctx.save();ctx.translate(5.900*T,5.700*T);ctx.rotate(-.12);
  S(R(-44,-44,88,88,4),'#ffd95a',{sh:2,d:0});
  if(MODE==='desk'){txt(LEVELS[level].notes[0],0,-12,LEVELS[level].notes[0].length>8?12:15,OUT);ctx.strokeStyle='rgba(59,36,24,.45)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-28,8);ctx.lineTo(28,8);ctx.moveTo(-28,22);ctx.lineTo(12,22);ctx.stroke();}
  ctx.restore();
  ctx.save();ctx.translate(7.100*T,4.500*T);ctx.rotate(.16);
  S(R(-36,-36,72,72,4),'#ff9ec2',{sh:2,d:0});
  if(MODE==='desk')txt(LEVELS[level].notes[1],0,0,LEVELS[level].notes[1].length>5?10:18,OUT);
  ctx.restore();
  if(MODE==='desk'){
    ctx.strokeStyle='#8f9aa3';ctx.lineWidth=3;ctx.lineCap='round';
    clips.forEach(function(c){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.rot);ctx.beginPath();ctx.moveTo(-14,-5);ctx.lineTo(10,-5);ctx.arc(10,0,5,-1.570,1.570);ctx.lineTo(-10,5);ctx.arc(-10,1,4,1.570,4.710);ctx.lineTo(8,-3);ctx.stroke();ctx.restore();});
    ctx.fillStyle='#b8803f';[[21.300,7.900],[20.700,8.200],[21.800,8.500],[20.400,7.500]].forEach(function(c,i){ctx.beginPath();ctx.arc(c[0]*T,c[1]*T,2+i%2,0,7);ctx.fill();});
  }
}
function drawIntercom(){
  neonFor('request');var x=2*T,y=2*T,on=isActive('request');
  S(R(x+4,y+4,136,88,16),'#4f5d8a');
  S(R(x+12,y+12,36,72,16),'#7384bd',{sh:3});
  for(var i=0;i<9;i++)S(C(x+70+(i%3)*20,y+28+Math.floor(i/3)*20,6),'#fff4dc',{flat:1,lw:2,deskOnly:i>5});
  var blink=(on&&(reduceMotion||Math.sin(tAnim*10)>0))||(phoneT>0&&(reduceMotion||Math.sin(tAnim*30)>0));
  S(C(x+126,y+18,7),blink?'#ef6a4c':'#6d3b33',{flat:1,lw:2});
  if(blink&&MODE==='desk'){ctx.fillStyle='rgba(239,106,76,.3)';ctx.beginPath();ctx.arc(x+126,y+18,15,0,7);ctx.fill();}
}
function drawPhone(){
  neonFor('notetaker');var x=8*T,y=1*T,on=isActive('notetaker');
  S(R(x+8,y+6,80,132,16),'#2b2540');
  S(R(x+15,y+18,66,104,8),'#5ab0e6',{flat:1,lw:2});
  S(R(x+20,y+24,56,42,6),'#ffe6b8',{flat:1,lw:2});S(C(x+48,y+41,10),'#c9825b',{flat:1,lw:2,deskOnly:1});
  S(R(x+20,y+72,56,42,6),'#d7f0d0',{flat:1,lw:2});S(C(x+48,y+89,10),'#f3c79e',{flat:1,lw:2,deskOnly:1});
  if(on||(SITS.notetaker.key==='review'&&wentWrong('notetaker'))){
    var b=reduceMotion?0:Math.sin(tAnim*8)*2;
    S(R(x+56,y+92+b,22,20,5),'#ef6a4c',{flat:1,lw:2});
    S(C(x+63,y+101+b,2.500),'#fff',{flat:1,noline:1,deskOnly:1});S(C(x+71,y+101+b,2.500),'#fff',{flat:1,noline:1,deskOnly:1});
    if(MODE==='desk'){ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+67,y+92+b);ctx.lineTo(x+67,y+86+b);ctx.stroke();
      if(reduceMotion||Math.sin(tAnim*6)>0){ctx.fillStyle='#e02b2b';ctx.beginPath();ctx.arc(x+24,y+28,4,0,7);ctx.fill();}}
  }
}
var DECK={x:13*T,y:3*T,cols:6,rows:3};
function drawLaptop(){
  neonFor('email');var x=13*T,y=1*T,on=isActive('email');
  /* keyboard deck: walkable */
  S(R(DECK.x+2,DECK.y-4,284,146,12),'#c9ced8',{sh:4});
  var pc=Math.floor((player.x-DECK.x)/T),pr=Math.floor((player.y-DECK.y)/T);
  for(var r=0;r<3;r++)for(var c=0;c<6;c++){
    var send=(c===5&&r===1),down=(c===pc&&r===pr&&player.z<3),kx=DECK.x+c*T+5,ky=DECK.y+r*T+1+(down?4:0);
    S(R(kx,ky,38,35,7),send?'#ef6a4c':'#fff4dc',{sh:down?1:5,lw:2.500});
    if(send&&MODE==='desk')txt('SEND',kx+19,ky+19,11,'#fff');
  }
  /* screen */
  S(R(x+2,y+4,284,90,12),'#4a4f63');
  S(R(x+12,y+12,264,70,6),'#fffaf0',{flat:1,lw:2});
  if(MODE==='desk'){
    var lively=Math.min(1,RAIN.kick*1.9),quiet=1-lively; /* while somebody walks on the keys the e-mail gives way to the mosaic */
    if(quiet>.02){
      ctx.globalAlpha=quiet;
      txt('To:',x+20,y+25,12,OUT,'left');
      for(var i=0;i<26;i++){ctx.fillStyle=on?(i%3?'#f2b632':'#ef6a4c'):'#d9d2c2';ctx.fillRect(x+44+(i%13)*17,y+19+Math.floor(i/13)*11,14,7);}
      ctx.fillStyle='#c9c1b0';ctx.fillRect(x+20,y+48,200,5);ctx.fillRect(x+20,y+60,150,5);
      if(on&&SITS.email.key==='toline')txt('240',x+252,y+62,16,'#ef6a4c');
      ctx.globalAlpha=1;
    }
    if(lively>.02)mosaic(x+12,y+12,lively);
  }
}
function drawMouse(){
  NEON='#3df2ff';var x=20*T,y=4*T,dn=mouseT>0?3:0;
  S(R(x+6,y+6+dn,36,84,18),'#fff4dc',{d:7-dn*2});
  if(dn)S(R(x+9,y+9+dn,30,30,13),'#ffd95a',{flat:1,noline:1,deskOnly:1});
  S(R(x+21,y+16+dn,6,16,3),'#8f9aa3',{flat:1,lw:2,deskOnly:1});
  if(MODE==='desk'){ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+6,y+42+dn);ctx.lineTo(x+42,y+42+dn);ctx.stroke();}
}
function drawCameraProp(){
  neonFor('camera');var a=camAngle();
  S(C(CAM.x,CAM.y,34),'#8f9aa3');
  ctx.save();ctx.translate(CAM.x,CAM.y);ctx.rotate(a);
  S(R(-26,-19,50,38,9),'#3f4a6b',{sh:4,d:0});S(R(20,-13,16,26,5),'#2b2540',{flat:1,lw:2.500});S(C(36,0,9),'#5ab0e6',{flat:1,lw:2.500});
  S(C(-14,-9,4),(reduceMotion||Math.sin(tAnim*5)>0)?'#e02b2b':'#6d2020',{flat:1,lw:1.500,deskOnly:1});
  ctx.restore();
}
function drawMug(){
  NEON=isActive('camera')?'#ff4fd8':'#3df2ff';var cx=23*T,cy=6*T;
  S(R(cx+30,cy-12,26,24,10),'#2fa7a0');S(C(cx,cy,42),'#2fa7a0');S(C(cx,cy,32),'#e9f6f4',{flat:1,lw:2.500});
  if(coffee>0)S(C(cx,cy+(5-coffee)*1.200,32-(5-coffee)*4.500),'#6b3f24',{flat:1,lw:2});else S(C(cx,cy+6,9),'#b98f6c',{flat:1,noline:1,deskOnly:1});
  if(MODE==='desk'){
    ctx.fillStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.ellipse(cx-10,cy-10,12,6,-.6,0,7);ctx.fill();
    if(!reduceMotion&&coffee>0)for(var i=0;i<3;i++){var ph=(tAnim*.5+i/3)%1;ctx.fillStyle='rgba(255,255,255,'+(0.350*(1-ph))+')';ctx.beginPath();ctx.arc(cx-10+i*10+Math.sin(tAnim*2+i)*5,cy-ph*46,7+ph*9,0,7);ctx.fill();}
  }
  drawCookie();
}
function drawBell(){
  NEON='#3df2ff';var cx=6.500*T,cy=1.500*T,w=(bellT>0&&!reduceMotion)?Math.sin(bellT*46)*bellT*3:0;
  S(C(cx,cy,25),'#5b4636',{d:4});
  S(C(cx+w,cy-3,20),'#f2b632',{d:5});
  S(C(cx+w,cy-6,6),'#fff4dc',{d:3,lw:2.500});
}
var NPC_LOOK={expert:{body:'#23232b',skin:'#e9b98d',hair:'#1d1b26'},manager:{body:'#2b3a67',skin:'#c9825b',hair:'#2a1d14'}};
function drawNpcs(){
  ACTS.forEach(function(a,i){
    var L=NPC_LOOK[a.id];if(!L)return;
    var bob=(reduceMotion||a.id==='expert')?0:Math.sin(tAnim*2.400+i*2)*1.500,ang=Math.atan2(player.y-a.y,player.x-a.x);
    if(MODE==='data'){ctx.strokeStyle='#ffc94a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(a.x,a.y,12,0,7);ctx.stroke();ctx.globalAlpha=.25;ctx.lineWidth=8;ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle='#ffc94a';ctx.beginPath();ctx.arc(a.x,a.y,4.500,0,7);ctx.fill();return;}
    ctx.fillStyle=AI?'rgba(126,166,255,.1)':'rgba(255,250,235,.55)';ctx.beginPath();ctx.arc(a.x,a.y,25,0,7);ctx.fill();
    ctx.strokeStyle=AI?'rgba(126,166,255,.5)':'rgba(59,36,24,.35)';ctx.lineWidth=AI?1.500:2;ctx.setLineDash([5,5]);ctx.beginPath();ctx.arc(a.x,a.y,25,0,7);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle='rgba(70,35,10,.3)';ctx.beginPath();ctx.ellipse(a.x+3,a.y+8,15,9,0,0,7);ctx.fill();
    ctx.save();ctx.translate(a.x,a.y+bob);ctx.rotate(ang);ctx.scale(1.300,1.300);
    if(a.id==='expert'){var sw=reduceMotion?0:Math.sin(tAnim*1.700)*5;S(P([-4,-5,-25,sw-3,-27,sw+3,-4,5]),'#ef6a4c',{flat:1,lw:2});}
    S(E(0,0,9.500,13),L.body,{flat:1,lw:2.500});
    if(a.id==='manager')S(R(5,-2.500,7,5,2),'#ef6a4c',{flat:1,lw:1.500});
    S(C(2,0,7.800),L.skin,{flat:1,lw:2.500});
    ctx.fillStyle=L.hair;ctx.strokeStyle=OUT;ctx.lineWidth=1.500;ctx.beginPath();ctx.arc(1.500,0,7.800,Math.PI*.52,Math.PI*1.480);ctx.closePath();ctx.fill();ctx.stroke();
    if(a.id==='expert'){ctx.strokeStyle='#f4f1ea';ctx.lineWidth=2;ctx.beginPath();ctx.arc(1.500,0,6,Math.PI*.62,Math.PI*.95);ctx.stroke();
      ctx.fillStyle='#2b2540';ctx.beginPath();ctx.arc(7.300,-3.200,2.300,0,7);ctx.arc(7.300,3.200,2.300,0,7);ctx.fill();}
    ctx.restore();
  });
}
function drawCookie(){
  if(bites>=3)return;
  var cx=21.200*T,cy=7.200*T,BA=[-.6,1.900,3.700];
  S(function(){
    ctx.beginPath();
    for(var i=0;i<=56;i++){
      var t=i/56*Math.PI*2,r=19;
      for(var b=0;b<bites;b++){var da=Math.abs(Math.atan2(Math.sin(t-BA[b]),Math.cos(t-BA[b])));if(da<.62)r=Math.min(r,19-10*Math.cos(da/.62*Math.PI/2));}
      if(i)ctx.lineTo(cx+Math.cos(t)*r,cy+Math.sin(t)*r);else ctx.moveTo(cx+Math.cos(t)*r,cy+Math.sin(t)*r);
    }
    ctx.closePath();
  },'#d9a35a',{sh:3});
  [[-6,-5],[5,2],[-2,8],[2,-9]].forEach(function(c,i){if(i<4-bites)S(C(cx+c[0],cy+c[1],3),'#5a3418',{flat:1,noline:1,deskOnly:1});});
}
function drawInka(){
  NEON='#b6ff5a';var x=8.500*T,y=7.500*T,hop=(inkaHop>0&&!reduceMotion)?Math.abs(Math.sin(inkaHop*13))*7:0;
  S(R(x+30,y-16,44,34,7),'#7b4b94',{sh:2});S(R(x+35,y-11,34,24,4),'#4a2760',{flat:1,lw:2,deskOnly:1});
  ctx.save();ctx.translate(x,y-hop);
  S(R(-24,-24,48,48,11),'#2b2540',{sh:5+hop*.6});S(R(-19,-19,38,38,9),'#f2b632',{flat:1,lw:2.500});S(C(0,0,15),'#ef6a4c',{flat:1,lw:2.500});
  if(MODE==='desk'){
    var a=Math.atan2(player.y-y,player.x-x),ex=Math.cos(a)*2.200,ey=Math.sin(a)*2.200;
    [[-6,-2],[6,-2]].forEach(function(e){ctx.fillStyle='#fff';ctx.strokeStyle=OUT;ctx.lineWidth=1.800;ctx.beginPath();ctx.arc(e[0],e[1],4.600,0,7);ctx.fill();ctx.stroke();
      ctx.fillStyle=OUT;ctx.beginPath();ctx.arc(e[0]+ex,e[1]+ey,2,0,7);ctx.fill();});
    ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,3,6,.5,2.640);ctx.stroke();
  }
  ctx.restore();
}
function drawClock(){
  neonFor('breach');var cx=12*T,cy=9*T,a=isActive('breach');
  ctx.save();ctx.translate(cx,cy);if((a||clockT>0)&&!reduceMotion)ctx.rotate(Math.sin(tAnim*34)*.07);
  S(C(-27,-30,14),'#f2b632');S(C(27,-30,14),'#f2b632');
  S(C(0,0,42),a?'#e02b2b':'#ef6a4c');S(C(0,0,32),'#fffaf0',{flat:1,lw:2.500});
  var f=a?(TIMED?Math.max(0,a.left/a.limit):1-((tAnim*.12)%1)):.82,ang=-Math.PI/2+(1-f)*Math.PI*2;
  if(MODE==='desk'){
    if(a){ctx.fillStyle='rgba(224,43,43,.25)';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,30,-Math.PI/2,ang);ctx.closePath();ctx.fill();}
    ctx.strokeStyle=OUT;ctx.lineCap='round';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(ang)*24,Math.sin(ang)*24);ctx.stroke();
    ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-15);ctx.stroke();
    for(var i=0;i<12;i++){var t=i/12*Math.PI*2;ctx.fillStyle=OUT;ctx.beginPath();ctx.arc(Math.cos(t)*27,Math.sin(t)*27,1.600,0,7);ctx.fill();}
  }else if(a){txt(TIMED?Math.ceil(f*72)+'h':'72h',0,1,18,'#fff');}
  ctx.restore();
}
function pencilShape(x,y,len,turn){ /* turn: how far it has rolled, for the line that travels over the wood */
  var bx=x+30+124*len; /* bx: where the wood ends and the point begins */
  if(len>.02)S(R(x+22,y+13,bx-x-22,22,3),'#f2b632');
  if(turn&&len>.05&&MODE==='desk'&&!HOLO){ctx.fillStyle='rgba(59,36,24,.2)';ctx.fillRect(x+31,y+14+((turn*.45)%19),bx-x-33,3);}
  S(R(x+4,y+13,18,22,6),'#ff9ec2');S(R(x+20,y+13,10,22,1),'#8f9aa3',{flat:1,lw:2,deskOnly:1});
  S(P([bx,y+13,bx+32,y+24,bx,y+35]),'#f3d9b0');S(P([bx+22,y+20.500,bx+32,y+24,bx+22,y+27.500]),'#2b2540',{flat:1,noline:1,deskOnly:1});
}
var BOUNCE=[[.2,13,.05],[.16,7,-.034],[.12,3.500,.02],[.08,1.500,-.01]],BOUNCE_ALL=.56; /* seconds, height, tilt of each bounce */
function bounceNow(){ /* height, tilt and number of the bounce the landed pencil is in */
  if(bounceT<=0)return [0,0,-1];
  var t=BOUNCE_ALL-bounceT;
  for(var i=0;i<BOUNCE.length;i++){var b=BOUNCE[i];if(t<b[0]){var u=t/b[0];return [b[1]*4*u*(1-u),b[2]*Math.sin(Math.PI*u),i];}t-=b[0];}
  return [0,0,-1];
}
function dropHeight(){ /* how high the new pencil still is: a fall from rest, then the bounces */
  if(dropT>0){var u=Math.min(1,dropT/DROP);return 170*(1-(1-u)*(1-u));}
  return bounceNow()[0];
}
function drawPencil(){
  NEON='#3df2ff';var x=15*T,y=8*T,h=dropHeight();
  if(roll)pencilShape(x,y+roll.y,roll.len,roll.y+1);
  if(dropT<=DROP){ /* before that the new pencil is still above the picture */
    if(h>0&&MODE==='desk'){ctx.fillStyle='rgba(70,35,10,'+(.24*(1-h/175)).toFixed(3)+')';R(x+8,y+24,182,16,8)();ctx.fill();}
    ctx.save();
    if(h>0){ctx.translate(x+95,y+24-h);ctx.scale(1+h/420,1+h/420);if(dropT<=0)ctx.rotate(bounceNow()[1]);ctx.translate(-(x+95),-(y+24));}
    pencilShape(x,y,pencil,0);ctx.restore();
  }
  var j=(actHeld&&sharp.on&&grindT>0&&!reduceMotion)?Math.sin(tAnim*70)*1.300:0;
  ctx.save();ctx.translate(sharp.x,SHARP_Y+j);NEON='#ff4fd8';
  S(R(-20,-16,40,32,7),'#5b6fb5',{sh:3});
  S(R(-13,-10,27,20,4),'#8ea0dd',{flat:1,lw:2,deskOnly:1});
  S(C(-11,0,6.500),'#2b2540',{flat:1,lw:2});
  S(R(-1,-7,12,4,2),'#eef2fb',{flat:1,lw:1.500,deskOnly:1});
  S(C(8,5,2.300),'#2b2540',{flat:1,noline:1,deskOnly:1});
  ctx.restore();
}
function drawTablet(){
  neonFor('snoop');var x=3*T,y=10*T,on=isActive('snoop');
  S(R(x+6,y+8,132,128,14),'#2b2540');S(R(x+15,y+17,114,110,6),'#fffaf0',{flat:1,lw:2});
  if(MODE==='desk'){
    ctx.fillStyle='#7384bd';ctx.beginPath();ctx.arc(x+38,y+42,13,0,7);ctx.fill();
    ctx.fillStyle='#c9c1b0';[[60,34,56],[60,46,40],[24,68,96],[24,80,80],[24,92,92],[24,104,60]].forEach(function(l){ctx.fillRect(x+l[0],y+l[1],l[2],5);});
  }
  var mx=x+86+(on&&!reduceMotion?Math.sin(tAnim*1.600)*22:0),my=y+84+(on&&!reduceMotion?Math.cos(tAnim*1.100)*12:0);
  if(MODE==='desk'){ctx.strokeStyle=OUT;ctx.lineWidth=11;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(mx+22,my+22);ctx.lineTo(mx+50,my+50);ctx.stroke();
    ctx.strokeStyle='#b5482f';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(mx+22,my+22);ctx.lineTo(mx+50,my+50);ctx.stroke();}
  S(C(mx,my,29),'rgba(170,225,255,.55)',{sh:6,lw:5,da:.2,d:0});
}
function drawStapler(){NEON='#3df2ff';var x=8*T,y=12*T;S(R(x+4,y+7,136,34,13),'#ef6a4c');S(R(x+12,y+12,98,24,10),'#c94a30',{flat:1,lw:2.500});S(R(x+116,y+13,18,22,4),'#8f9aa3',{flat:1,lw:2,deskOnly:1});}
function drawRamp(){
  neonFor('marketing');var x=20*T,y=10*T,gone=planesT>0;
  S(R(x+2,y+60,140,28,5),'#f2b632');
  if(MODE==='desk'){ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.beginPath();for(var i=0;i<13;i++){ctx.moveTo(x+12+i*10,y+60);ctx.lineTo(x+12+i*10,y+(i%5?68:74));}ctx.stroke();}
  if(!gone)for(var k=0;k<3;k++){var px=x+16+k*34,py=y+8+k*5;S(P([px,py+38,px+70,py+16,px+18,py]),'#fff',{sh:4,d:2});
    if(MODE==='desk'){ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px+70,py+16);ctx.lineTo(px+14,py+22);ctx.stroke();}}
}
function drawEnvelope(){
  if(!env)return;neonFor('inspect');
  var cx=13.700*T,cy=12.300*T,k=Math.min(1,env.t/.5),sc=1+(1-k)*(reduceMotion?0:1.800);
  ctx.save();ctx.translate(cx,cy);ctx.rotate(-.08);ctx.scale(sc,sc);ctx.globalAlpha=Math.min(1,env.t/.25+ (reduceMotion?1:0));
  S(R(-92,-60,184,120,6),'#fffaf0',{sh:5+(1-k)*26,d:3});
  if(MODE==='desk'){ctx.strokeStyle=OUT;ctx.lineWidth=2.500;ctx.beginPath();ctx.moveTo(-92,-60);ctx.lineTo(0,8);ctx.lineTo(92,-60);ctx.stroke();}
  S(C(0,10,17),'#c0392b',{flat:1,lw:2.500});
  if(MODE==='desk')txt('★',0,11,17,'#ffd95a');
  ctx.restore();ctx.globalAlpha=1;
}
function drawPlantPot(){NEON='#3df2ff';var cx=24*T,cy=14*T;S(C(cx,cy,36),'#c9683d');S(C(cx,cy,27),'#4a2c19',{flat:1,lw:2.500});}
function drawLeaves(){
  NEON='#b6ff5a';var cx=24*T,cy=14*T;
  for(var i=0;i<6;i++){var a=i*1.047+.3+(reduceMotion?0:Math.sin(tAnim*1.300+i)*.05);
    ctx.save();ctx.translate(cx,cy);ctx.rotate(a);S(E(40,0,40,15),i%2?'#3f9e5c':'#57b874',{sh:4,lw:2.500,d:0});
    if(MODE==='desk'){ctx.strokeStyle='rgba(30,80,45,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(74,0);ctx.stroke();}
    ctx.restore();}
}
function drawMarkers(){
  active.forEach(function(a){
    if(a.id==='inspect'&&env&&!env.landed)return;
    var s=SITS[a.id],x=(s.at[0]+.5)*T,y=(s.at[1]+.5)*T,urgent=a.left<8,b=reduceMotion?0:Math.abs(Math.sin(tAnim*5))*6;
    if(MODE==='desk'){
      ctx.fillStyle='rgba(70,35,10,.22)';ctx.beginPath();ctx.ellipse(x,y+10,15-b*.6,6-b*.3,0,0,7);ctx.fill();
      ctx.lineWidth=AI?2:6;ctx.strokeStyle=AI?'rgba(241,191,107,.4)':'rgba(59,36,24,.25)';ctx.beginPath();ctx.arc(x,y,24,0,7);ctx.stroke();
      if(TIMED){ctx.strokeStyle=urgent?'#e02b2b':'#2fa7a0';ctx.lineCap='round';ctx.beginPath();ctx.arc(x,y,24,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0,a.left/a.limit));ctx.stroke();}
      var pts=[];for(var i=0;i<16;i++){var r=i%2?12:17,t=i/16*Math.PI*2+tAnim*(reduceMotion?0:.8);pts.push(x+Math.cos(t)*r,y-b+Math.sin(t)*r);}
      P(pts)();ctx.fillStyle=urgent?'#ef6a4c':(AI?AC.amber:'#f2b632');ctx.fill();ctx.lineWidth=2.500;ctx.strokeStyle=OUT;ctx.lineJoin='round';ctx.stroke();
      ctx.font='800 19px '+ff();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=urgent?'#fff':OUT;ctx.fillText('!',x,y-b+1);
    }else{
      ctx.strokeStyle='#ff4fd8';ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.lineDashOffset=-tAnim*30;ctx.beginPath();ctx.arc(x,y,24,0,7);ctx.stroke();ctx.setLineDash([]);
      P([x,y-13,x+13,y,x,y+13,x-13,y])();ctx.fillStyle='rgba(255,79,216,.35)';ctx.fill();ctx.stroke();
    }
  });
}
function drawPlayer(){
  var x=player.x,z=player.z,y=player.y-z*.9,sc=1+z/160;
  if(MODE==='data'){
    if(z>1){ctx.strokeStyle='rgba(182,255,90,.35)';ctx.lineWidth=1.500;ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(x,player.y);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(x,player.y,5,0,7);ctx.stroke();}
    if(player.fly){ctx.save();ctx.translate(x,y);ctx.rotate(player.face);NEON='#b6ff5a';S(P([-24,-17,28,0,-24,17,-13,0]),'#fff',{flat:1});ctx.restore();}
    ctx.strokeStyle='#b6ff5a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,12*sc,0,7);ctx.stroke();
    ctx.globalAlpha=.25;ctx.lineWidth=8;ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle='#b6ff5a';ctx.beginPath();ctx.arc(x,y,4.500,0,7);ctx.fill();
  }else{
    var sh=Math.max(.45,1-z/90);
    if(AI){ctx.strokeStyle='rgba(90,209,197,.55)';ctx.lineWidth=1.500;ctx.beginPath();ctx.arc(x,player.y+2,17*sh,0,7);ctx.stroke();ctx.fillStyle='rgba(90,209,197,.08)';ctx.fill();} /* a ring of light under you, so you are easy to find in the dark */
    ctx.fillStyle='rgba(70,35,10,'+(.1+.2*sh)+')';ctx.beginPath();ctx.ellipse(x+3+z*.25,player.y+7+z*.1,(player.fly?22:12)*sh,(player.fly?11:7)*sh,0,0,7);ctx.fill();
    var b=player.moving&&!reduceMotion&&z<=0?Math.sin(player.step*2)*.1:0,w=player.moving&&!reduceMotion?Math.sin(player.step*1.500)*4:0;
    ctx.save();ctx.translate(x,y);ctx.rotate(player.face);ctx.scale(sc*(1+b),sc*(1-b));
    if(player.fly){
      S(P([-24,-17,28,0,-24,17,-13,0]),'#fff',{flat:1,lw:2.500});
      ctx.strokeStyle=OUT;ctx.lineWidth=1.800;ctx.beginPath();ctx.moveTo(-13,0);ctx.lineTo(28,0);ctx.stroke();
    }
    S(P([-5,-7,-21,w,-5,7]),'#ef6a4c',{flat:1,lw:2.200});
    S(E(0,0,9,12.500),'#2fa7a0',{flat:1,lw:2.500});
    S(C(2,0,7.800),'#f3c79e',{flat:1,lw:2.500});
    ctx.fillStyle=OUT;ctx.beginPath();ctx.arc(1.500,0,7.800,Math.PI*.55,Math.PI*1.450);ctx.fill();
    ctx.beginPath();ctx.arc(-7.500,0,3.600,0,7);ctx.fill();
    if(level==='privacy')knitOnPlayer();
    ctx.restore();
    if(masked){ /* in the camera's view: a privacy mosaic instead of a person */
      var MC=['#2fa7a0','#f3c79e','#3b2418','#ef6a4c','#7fc9c4','#c79a74'],cs=6*sc,tk=reduceMotion?0:Math.floor(tAnim*5);
      for(var my=-3;my<3;my++)for(var mx=-3;mx<3;mx++){ctx.fillStyle=MC[Math.floor(rnd((my+3)*6+mx+3+tk*37)*MC.length)];ctx.fillRect(x+mx*cs,y+my*cs,cs+.5,cs+.5);}
      ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.strokeRect(x-3*cs,y-3*cs,6*cs,6*cs);
    }
  }
  if(MODE==='data'&&masked){ctx.strokeStyle='#ff4fd8';ctx.lineWidth=1.500;ctx.setLineDash([4,3]);ctx.strokeRect(x-18,y-18,36,36);ctx.setLineDash([]);txt('MASKED',x,y-27,10,'#fff');}
  if(player.fuel<1){ /* flight time left */
    ctx.lineCap='round';ctx.lineWidth=4;ctx.strokeStyle=MODE==='desk'?'rgba(59,36,24,.3)':'rgba(255,255,255,.2)';ctx.beginPath();ctx.arc(x,y,24*sc,0,7);ctx.stroke();
    ctx.strokeStyle=MODE==='desk'?(player.fuel>.2?'#2fa7a0':'#e02b2b'):'#b6ff5a';ctx.beginPath();ctx.arc(x,y,24*sc,-Math.PI/2,-Math.PI/2+Math.PI*2*player.fuel);ctx.stroke();
  }
}
function drawParts(){
  parts.forEach(function(p){
    if(p.delay>0)return;var f=Math.max(0,p.life/p.max);
    if(p.k==='dust'){if(MODE!=='desk')return;ctx.fillStyle='rgba(255,244,220,'+(f*.6)+')';ctx.beginPath();ctx.arc(p.x,p.y,p.size*(1.600-f),0,7);ctx.fill();}
    else if(p.k==='conf'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=Math.min(1,f*2);ctx.fillStyle=MODE==='desk'?p.col:'#b6ff5a';ctx.fillRect(-p.size/2,-p.size/3,p.size,p.size*.66);ctx.restore();ctx.globalAlpha=1;}
    else if(p.k==='heart'){if(MODE!=='desk')return;ctx.save();ctx.translate(p.x,p.y);ctx.scale(p.size/8,p.size/8);ctx.globalAlpha=Math.min(1,f*2.200);ctx.fillStyle=p.col||'#ef6a4c';ctx.strokeStyle=OUT;ctx.lineWidth=1.600;
      ctx.beginPath();ctx.moveTo(0,6);ctx.bezierCurveTo(-11,-2,-6,-10,0,-4);ctx.bezierCurveTo(6,-10,11,-2,0,6);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();ctx.globalAlpha=1;}
    else if(p.k==='ring'){ctx.strokeStyle=MODE==='desk'?'rgba(242,182,50,'+f+')':'rgba(61,242,255,'+f+')';ctx.lineWidth=4*f+1;ctx.beginPath();ctx.arc(p.x,p.y,26+(1-f)*60,0,7);ctx.stroke();}
    else if(p.k==='plane'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(Math.atan2(p.vy,p.vx));NEON='#ff4fd8';S(P([-14,-9,16,0,-14,9,-8,0]),'#fff',{sh:8,lw:2,d:0});ctx.restore();}
    else if(p.k==='smoke'){if(MODE!=='desk')return;ctx.fillStyle='rgba('+p.col+','+(f*.5).toFixed(2)+')';ctx.beginPath();ctx.arc(p.x,p.y,p.size*(2.100-f),0,7);ctx.fill();}
    else if(p.k==='drop'){if(MODE!=='desk')return;ctx.strokeStyle='rgba(190,226,246,'+Math.min(1,f*2).toFixed(2)+')';ctx.lineWidth=p.size;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.02,p.y-p.vy*.02);ctx.stroke();}
  });
}
/* ---------- The AI office: its own objects on the desk's footprints. Each is what the cards call it: the procurement
   line, the support chat, the workspace, the HR app, the publishing queue, the meeting app. ---------- */
function aiFlat(){
  [[5.900,5.700,-.12,44,AC.amber,0],[7.100,4.500,.16,36,AC.vio,1]].forEach(function(n){
    ctx.save();ctx.translate(n[0]*T,n[1]*T);ctx.rotate(n[2]);
    G(R(-n[3],-n[3],n[3]*2,n[3]*2,6),n[4],{flat:1,fill:'rgba(21,30,52,.9)',a:.6});
    var s=LEVELS[level].notes[n[5]];ctx.font='600 '+(s.length>8?11:s.length>5?10:14)+'px '+ff();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=n[4];ctx.fillText(s,0,n[5]?0:-10);
    if(!n[5]){bar(-28,8,56,3,AC.dim,.6);bar(-28,20,38,3,AC.dim,.6);}
    ctx.restore();});
  ctx.strokeStyle='#4b5b8a';ctx.lineWidth=2;ctx.lineCap='round';
  clips.forEach(function(c){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.rot);ctx.beginPath();ctx.moveTo(-13,0);ctx.lineTo(-4,0);ctx.moveTo(4,0);ctx.lineTo(13,0);ctx.stroke();ctx.beginPath();ctx.arc(0,0,4,0,7);ctx.stroke();ctx.restore();});
}
function aiConsole(){ /* the procurement line: a contract and a voice */
  var x=2*T,y=2*T,on=isActive('request'),ac=on?AC.amber:AC.blue,i;
  G(R(x+4,y+4,136,88,10),ac);
  G(R(x+12,y+12,70,72,5),AC.line,{flat:1,fill:AC.pit});
  for(i=0;i<5;i++)bar(x+20,y+22+i*11,i===4?24:52-(i%2)*14,3.500,AC.dim,.7);
  ctx.strokeStyle=on?AC.amber:AC.teal;ctx.lineWidth=1.500;ctx.beginPath();ctx.moveTo(x+48,y+74);ctx.quadraticCurveTo(x+56,y+64,x+62,y+73);ctx.quadraticCurveTo(x+68,y+80,x+76,y+70);ctx.stroke();
  ctx.strokeStyle=ac;ctx.lineWidth=2.500;ctx.lineCap='round';ctx.beginPath();
  for(i=0;i<9;i++){var h=4+12*Math.abs(Math.sin(i*1.300+(reduceMotion||!on?1:tAnim*2.200)));ctx.moveTo(x+94+i*5,y+52-h);ctx.lineTo(x+94+i*5,y+52+h);}
  ctx.globalAlpha=on?.9:.45;ctx.stroke();ctx.globalAlpha=1;
  lamp(x+128,y+16,3.500,on?AC.amber:AC.teal,!on||slow(4)>.4);
}
function aiChat(){ /* the support chat: a conversation in a window */
  var x=8*T,y=1*T,on=isActive('notetaker'),ac=on?AC.amber:AC.teal,i;
  G(R(x+8,y+6,80,132,10),ac);
  ctx.fillStyle=AC.vio;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(x+24,y+24,8,0,7);ctx.fill();ctx.globalAlpha=1;
  ctx.fillStyle=AC.glass;ctx.beginPath();ctx.arc(x+24,y+22,3,0,7);ctx.fill();ctx.beginPath();ctx.arc(x+24,y+31,5.500,Math.PI,0);ctx.fill();
  bar(x+38,y+19,34,4,AC.text,.55);bar(x+38,y+27,20,3,AC.dim,.7);
  ctx.strokeStyle=AC.line;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+14,y+40);ctx.lineTo(x+82,y+40);ctx.stroke();
  [[16,48,42,0],[38,68,44,1],[16,88,34,0]].forEach(function(b){R(x+b[0],y+b[1],b[2],14,7)();ctx.fillStyle=b[3]?'rgba(90,209,197,.28)':'#24304f';ctx.fill();bar(x+b[0]+6,y+b[1]+6,b[2]-14,2.500,b[3]?AC.teal:AC.dim,.8);});
  R(x+16,y+110,34,16,8)();ctx.fillStyle='#24304f';ctx.fill();
  for(i=0;i<3;i++){ctx.fillStyle=AC.text;ctx.globalAlpha=on?.35+.6*slow(5,-i*.9):.35;ctx.beginPath();ctx.arc(x+25+i*8,y+118,2.200,0,7);ctx.fill();}ctx.globalAlpha=1;
}
function aiWorkspace(){ /* the workspace: a wide window over a field of touch pads */
  var x=13*T,y=1*T,on=isActive('email'),ac=on?AC.amber:AC.blue,i;
  G(R(DECK.x+2,DECK.y-4,284,146,10),AC.line);
  var pc=Math.floor((player.x-DECK.x)/T),pr=Math.floor((player.y-DECK.y)/T);
  for(var r=0;r<3;r++)for(var c=0;c<6;c++){
    var send=(c===5&&r===1),down=(c===pc&&r===pr&&player.z<3),kx=DECK.x+c*T+5,ky=DECK.y+r*T+3;
    R(kx,ky,38,35,6)();ctx.fillStyle=down?'rgba(90,209,197,.32)':send?'rgba(255,138,143,.16)':'#18233d';ctx.fill();
    ctx.lineWidth=1.200;ctx.strokeStyle=down?AC.teal:send?AC.coral:'rgba(126,166,255,.4)';ctx.stroke();
    if(send){ctx.font='700 10px '+ff();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=AC.coral;ctx.fillText('SEND',kx+19,ky+18);}
    else{ctx.fillStyle=down?AC.teal:'rgba(126,166,255,.35)';ctx.beginPath();ctx.arc(kx+19,ky+17.500,1.600,0,7);ctx.fill();}
  }
  G(R(x+2,y+4,284,90,8),ac);
  ctx.fillStyle='rgba(126,166,255,.07)';R(x+3,y+5,282,16,7)();ctx.fill();
  bar(x+12,y+11,46,4,AC.text,.5);lamp(x+274,y+13,2.500,on?AC.amber:AC.teal,true);
  var lively=Math.min(1,RAIN.kick*1.9),quiet=1-lively; /* while somebody walks on the pads the prompt gives way to the figure */
  if(quiet>.02){
    ctx.font='700 13px ui-monospace,Consolas,monospace';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle=AC.teal;ctx.globalAlpha=quiet;ctx.fillText('>',x+14,y+36);
    for(i=0;i<22;i++){ctx.globalAlpha=(on?.85:.3)*quiet;ctx.fillStyle=on?(i%3?AC.amber:AC.coral):AC.dim;ctx.fillRect(x+30+(i%11)*17,y+31+Math.floor(i/11)*11,13,6);}ctx.globalAlpha=1;
    bar(x+14,y+62,190,3.500,AC.dim,.55*quiet);bar(x+14,y+73,140,3.500,AC.dim,.55*quiet);
    if(!reduceMotion&&Math.sin(tAnim*4)>0){ctx.globalAlpha=quiet;ctx.fillStyle=AC.teal;ctx.fillRect(x+160,y+70,6,9);ctx.globalAlpha=1;}
  }
  if(lively>.02)aiFigure(x+4,y+22,280,70,lively);
}
function aiPuck(){ /* the pointer */
  var x=20*T,y=4*T,dn=mouseT>0?2:0;
  G(R(x+6,y+6+dn,36,84,18),AC.blue);
  if(dn){R(x+9,y+9+dn,30,34,14)();ctx.fillStyle='rgba(90,209,197,.3)';ctx.fill();}
  bar(x+22,y+18+dn,4,20,AC.teal,dn?1:.7);
  ctx.strokeStyle='rgba(126,166,255,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+10,y+48+dn);ctx.lineTo(x+38,y+48+dn);ctx.stroke();
}
function aiLens(){ /* the meeting app: a lens that reads the room */
  var a=camAngle(),on=isActive('camera'),ac=on?AC.amber:AC.vio;
  G(C(CAM.x,CAM.y,34),ac);
  ctx.strokeStyle=ac;ctx.globalAlpha=.3;ctx.lineWidth=1;ctx.setLineDash([3,5]);ctx.beginPath();ctx.arc(CAM.x,CAM.y,27,0,7);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
  ctx.save();ctx.translate(CAM.x,CAM.y);ctx.rotate(a);
  G(R(-24,-16,46,32,8),ac,{flat:1});
  ctx.fillStyle=AC.pit;ctx.beginPath();ctx.arc(30,0,11,0,7);ctx.fill();ctx.strokeStyle=AC.teal;ctx.lineWidth=1.600;ctx.stroke();
  ctx.fillStyle=AC.teal;ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(30,0,4.500,0,7);ctx.fill();ctx.globalAlpha=1;
  lamp(-13,-7,2.800,AC.coral,reduceMotion||Math.sin(tAnim*3)>0);
  ctx.restore();
}
function aiCup(){ /* the one warm thing in the room */
  var cx=23*T,cy=6*T;
  G(R(cx+30,cy-11,24,22,8),AC.teal);G(C(cx,cy,42),AC.teal);
  ctx.fillStyle=AC.pit;ctx.beginPath();ctx.arc(cx,cy,32,0,7);ctx.fill();ctx.strokeStyle='rgba(90,209,197,.45)';ctx.lineWidth=1;ctx.stroke();
  if(coffee>0){var cr=32-(5-coffee)*4.500,gg=ctx.createRadialGradient(cx,cy,2,cx,cy,cr);gg.addColorStop(0,'rgba(241,191,107,.75)');gg.addColorStop(1,'rgba(196,120,60,.5)');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(cx,cy+(5-coffee)*1.200,cr,0,7);ctx.fill();
    if(!reduceMotion)for(var i=0;i<3;i++){var ph=(tAnim*.35+i/3)%1;ctx.fillStyle='rgba(241,191,107,'+(0.180*(1-ph))+')';ctx.beginPath();ctx.arc(cx-10+i*10+Math.sin(tAnim*1.500+i)*4,cy-ph*40,5+ph*7,0,7);ctx.fill();}}
  else lamp(cx,cy+4,5,AC.dim,false);
  HOLO=true;drawCookie();
}
function stylusShape(x,y,len){
  var bx=x+30+124*len;
  G(R(x+4,y+15,bx-x-2,18,9),AC.blue);
  if(len>.55)bar(x+16,y+22,60,3.500,AC.dim,.6);
  if(len>.9){bar(x+118,y+18,3,12,AC.teal,.8);bar(x+126,y+18,3,12,AC.teal,.8);}
  G(P([bx,y+15,bx+32,y+24,bx,y+33]),AC.teal,{flat:1});
  lamp(bx+30,y+24,2.800,AC.teal,true);
}
function aiStylus(){
  var x=15*T,y=8*T,h=dropHeight();
  if(roll)stylusShape(x,y+roll.y,roll.len);
  if(dropT<=DROP){
    ctx.save();
    if(h>0){ctx.translate(x+95,y+24-h);ctx.scale(1+h/420,1+h/420);if(dropT<=0)ctx.rotate(bounceNow()[1]);ctx.translate(-(x+95),-(y+24));}
    stylusShape(x,y,pencil);ctx.restore();
  }
  var sx=sharp.x,busy=actHeld&&sharp.on&&grindT>0; /* the trimmer: the sharpener of this room */
  G(R(sx-20,SHARP_Y-16,40,32,7),AC.vio);
  ctx.fillStyle=AC.pit;ctx.beginPath();ctx.arc(sx-11,SHARP_Y,6,0,7);ctx.fill();
  bar(sx-1,SHARP_Y-6,12,3,AC.vio,.8);lamp(sx+9,SHARP_Y+6,2.500,AC.vio,!busy||slow(24)>.5);
}
function aiRanking(){ /* the HR app: a list that sorts people */
  var x=3*T,y=10*T,on=isActive('snoop'),ac=on?AC.amber:AC.vio,i;
  G(R(x+6,y+8,132,128,10),ac);
  ctx.fillStyle='rgba(126,166,255,.07)';R(x+7,y+9,130,18,9)();ctx.fill();bar(x+16,y+16,44,4,AC.text,.5);
  for(i=0;i<7;i++){var w=92-i*10-(i%2)*6,top=i<3;
    ctx.font='600 9px '+ff();ctx.textAlign='right';ctx.textBaseline='middle';ctx.fillStyle=AC.dim;ctx.fillText(String(i+1),x+24,y+40+i*13);
    bar(x+30,y+37+i*13,96,5,'#24304f');bar(x+30,y+37+i*13,w,5,top?(on?AC.amber:AC.teal):AC.dim,top?.9:.55);}
  var mx=x+86+(on&&!reduceMotion?Math.sin(tAnim*1.200)*22:0),my=y+84+(on&&!reduceMotion?Math.cos(tAnim*.9)*12:0);
  ctx.strokeStyle=on?AC.amber:AC.teal;ctx.lineWidth=1.600;ctx.beginPath();ctx.arc(mx,my,27,0,7);ctx.stroke();
  ctx.fillStyle=on?'rgba(241,191,107,.08)':'rgba(90,209,197,.07)';ctx.fill();
  ctx.beginPath();[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ctx.moveTo(mx+d[0]*21,my+d[1]*21);ctx.lineTo(mx+d[0]*33,my+d[1]*33);});ctx.stroke();
}
function aiBlade(){ /* a rack unit: where the models run */
  var x=8*T,y=12*T;
  G(R(x+4,y+7,136,34,8),AC.blue);
  for(var i=0;i<7;i++)lamp(x+18+i*9,y+24,2.200,i%3?AC.teal:AC.amber,slow(1.300,i*1.700)>.35);
  ctx.strokeStyle='rgba(126,166,255,.35)';ctx.lineWidth=1;ctx.beginPath();for(i=0;i<8;i++){ctx.moveTo(x+90+i*6,y+15);ctx.lineTo(x+90+i*6,y+33);}ctx.stroke();
}
function aiQueue(){ /* the publishing queue: three items waiting to go out */
  var x=20*T,y=10*T,on=isActive('marketing'),ac=on?AC.amber:AC.vio,gone=planesT>0;
  G(R(x+2,y+60,140,28,8),ac);
  for(var i=0;i<12;i++)bar(x+12+i*10,y+71,5,5,i<4?ac:AC.dim,i<4?.9:.45);
  if(!gone)for(var k=0;k<3;k++){var px=x+16+k*34,py=y+8+k*5;
    G(P([px,py+38,px+70,py+16,px+18,py]),AC.teal,{fill:'rgba(27,39,67,.95)'});
    ctx.strokeStyle='rgba(90,209,197,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px+70,py+16);ctx.lineTo(px+14,py+22);ctx.stroke();}
}
function aiRing(){ /* the breach clock, as a ring */
  var cx=12*T,cy=9*T,a=isActive('breach'),ac=a?AC.coral:AC.blue;
  G(C(cx,cy,42),ac);
  ctx.fillStyle=AC.pit;ctx.beginPath();ctx.arc(cx,cy,33,0,7);ctx.fill();
  for(var i=0;i<24;i++){var t=i/24*Math.PI*2,r1=i%2?29:27;ctx.strokeStyle=AC.dim;ctx.globalAlpha=i%6?.45:.9;ctx.lineWidth=1.200;ctx.beginPath();ctx.moveTo(cx+Math.cos(t)*r1,cy+Math.sin(t)*r1);ctx.lineTo(cx+Math.cos(t)*31,cy+Math.sin(t)*31);ctx.stroke();}ctx.globalAlpha=1;
  var f=a?(TIMED?Math.max(0,a.left/a.limit):1-((tAnim*.08)%1)):.82,ang=-Math.PI/2+f*Math.PI*2;
  ctx.strokeStyle='rgba(126,166,255,.15)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx,cy,37.500,0,7);ctx.stroke();
  ctx.strokeStyle=a?AC.coral:AC.teal;ctx.globalAlpha=a?.6+.4*slow(3):.85;ctx.lineCap='round';ctx.beginPath();ctx.arc(cx,cy,37.500,-Math.PI/2,ang);ctx.stroke();ctx.globalAlpha=1;
  if(a){ctx.font='700 17px '+ff();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=AC.coral;ctx.fillText('72 h',cx,cy+1);}
  else{ctx.strokeStyle=AC.text;ctx.globalAlpha=.8;ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(ang)*20,cy+Math.sin(ang)*20);ctx.moveTo(cx,cy);ctx.lineTo(cx,cy-12);ctx.stroke();ctx.globalAlpha=1;lamp(cx,cy,2.500,AC.teal,true);}
}
function aiPacket(){ /* the letter: a sealed message */
  if(!env)return;
  var cx=13.700*T,cy=12.300*T,k=Math.min(1,env.t/.5),sc=1+(1-k)*(reduceMotion?0:1.800);
  ctx.save();ctx.translate(cx,cy);ctx.rotate(-.08);ctx.scale(sc,sc);ctx.globalAlpha=Math.min(1,env.t/.25+(reduceMotion?1:0));
  G(R(-92,-60,184,120,8),AC.amber);
  ctx.strokeStyle='rgba(241,191,107,.55)';ctx.lineWidth=1.500;ctx.beginPath();ctx.moveTo(-92,-60);ctx.lineTo(0,8);ctx.lineTo(92,-60);ctx.stroke();
  bar(-74,34,60,3.500,AC.dim,.6);bar(-74,44,40,3.500,AC.dim,.6);
  ctx.fillStyle='#2a1a26';ctx.beginPath();ctx.arc(0,10,17,0,7);ctx.fill();ctx.strokeStyle=AC.coral;ctx.lineWidth=1.600;ctx.stroke();
  ctx.font='700 16px '+ff();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=AC.coral;ctx.fillText('★',0,11);
  ctx.restore();ctx.globalAlpha=1;
}
function aiBeacon(){ /* the bell: a beacon */
  var cx=6.500*T,cy=1.500*T,rung=bellT>0;
  G(C(cx,cy,25),AC.vio);
  ctx.strokeStyle=AC.vio;ctx.lineWidth=1.300;[17,10].forEach(function(r,i){ctx.globalAlpha=rung?.9:.45-i*.1;ctx.beginPath();ctx.arc(cx,cy,r+(rung&&!reduceMotion?Math.sin(bellT*30)*1.500:0),0,7);ctx.stroke();});ctx.globalAlpha=1;
  lamp(cx,cy,4,rung?AC.amber:AC.vio,rung);
}
function aiPlant(){var cx=24*T,cy=14*T;G(C(cx,cy,36),AC.teal);ctx.fillStyle=AC.pit;ctx.beginPath();ctx.arc(cx,cy,27,0,7);ctx.fill();}
function aiFern(){ /* the plant, grown from light */
  var cx=24*T,cy=14*T;
  for(var i=0;i<6;i++){var a=i*1.047+.3+(reduceMotion?0:Math.sin(tAnim*.9+i)*.04);
    ctx.save();ctx.translate(cx,cy);ctx.rotate(a);
    E(40,0,40,15)();ctx.fillStyle='rgba(22,46,52,.86)';ctx.fill();ctx.strokeStyle=AC.teal;ctx.globalAlpha=.75;ctx.lineWidth=1.300;ctx.stroke();
    ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(74,0);for(var v=1;v<5;v++){ctx.moveTo(8+v*13,0);ctx.lineTo(16+v*13,-7);ctx.moveTo(8+v*13,0);ctx.lineTo(16+v*13,7);}ctx.globalAlpha=.4;ctx.stroke();ctx.globalAlpha=1;
    ctx.restore();}
}
/* ---------- The Cyber bureau: a duty console of enamelled steel with cream keys, brass and amber lamps, on the desk's
   footprints. Six stations, one for each function of the NIST Cybersecurity Framework: the red phone (Respond), the key
   cabinet (Protect), the watch screen (Detect), the card index (Identify), the tape deck (Recover) and the rulebook
   under the lamp (Govern). A place of the game's own: no figure, emblem or prop of an existing work. ---------- */
var CB={out:'#1e2a35',steel:'#6f8798',steelD:'#566d7e',steelL:'#8399a8',navy:'#33495c',navyD:'#263847',cream:'#f3ead2',paper:'#fbf5e4',brass:'#d6ae52',brassD:'#a07f2c',amber:'#ffb648',red:'#cf4a30',redD:'#8f2a1b',ink:'#22303c',pale:'#c9dbe6'};
function cbPlate(x,y,s){ /* a small brass plate with a name engraved in it */
  ctx.font='700 11px '+ff();var w=ctx.measureText(s).width+18;
  ctx.fillStyle='rgba(18,28,38,.3)';R(x+1.5,y+2.5,w,17,3)();ctx.fill();
  R(x,y,w,17,3)();ctx.fillStyle=CB.brass;ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=CB.out;ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x+3,y+2.5,w-6,1.5);
  ctx.fillStyle=CB.out;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(s,x+9,y+9.5);
  ctx.fillStyle=CB.brassD;ctx.beginPath();ctx.arc(x+4.5,y+8.5,1.2,0,7);ctx.arc(x+w-4.5,y+8.5,1.2,0,7);ctx.fill();
}
function cbGround(slab){
  ctx.fillStyle='rgba(0,0,0,.45)';R(30,40,W-40,H-40,40)();ctx.fill();
  slab();ctx.fillStyle=CB.steel;ctx.fill();
  ctx.save();slab();ctx.clip();
  var i,g;
  /* brushed enamel */
  ctx.strokeStyle='rgba(255,255,255,.045)';ctx.lineWidth=2;
  for(i=0;i<60;i++){var gx=rnd(i)*W,gy=rnd(i+50)*H,gl=60+rnd(i+90)*200;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+gl,gy);ctx.stroke();}
  /* the light of the lamps */
  g=ctx.createRadialGradient(560,330,40,560,330,720);g.addColorStop(0,'rgba(255,232,186,.3)');g.addColorStop(1,'rgba(255,232,186,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  /* a recessed panel under each station */
  [[1.600,1.500,3.700,2.900],[7.700,.600,2.600,3.700],[12.600,.600,6.800,5.900],[2.600,9.700,3.700,3.600],[19.600,9.600,3.800,2.900],[19.800,1.050,4.900,2.400]].forEach(function(z){
    R(z[0]*T,z[1]*T,z[2]*T,z[3]*T,14)();ctx.fillStyle='rgba(38,56,71,.2)';ctx.fill();ctx.strokeStyle='rgba(30,42,53,.4)';ctx.lineWidth=2;ctx.stroke();
    R(z[0]*T+2,z[1]*T+3,z[2]*T-4,z[3]*T-4,13)();ctx.strokeStyle='rgba(255,255,255,.1)';ctx.lineWidth=1.5;ctx.stroke();});
  /* the seams between the plates of the console, and their rivets */
  var SE=[[11.400,6.700,11.400,15.700],[.4,6.700,12.300,6.700],[19.300,6.700,25.700,6.700],[19.300,3.900,19.300,9.300]];
  SE.forEach(function(s){
    ctx.strokeStyle='rgba(30,42,53,.3)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(s[0]*T,s[1]*T);ctx.lineTo(s[2]*T,s[3]*T);ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(s[0]*T+2.5,s[1]*T+2.5);ctx.lineTo(s[2]*T+2.5,s[3]*T+2.5);ctx.stroke();});
  function rivet(x,y){ctx.fillStyle='rgba(18,28,38,.35)';ctx.beginPath();ctx.arc(x+1,y+1.5,4.2,0,7);ctx.fill();ctx.fillStyle=CB.steelL;ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();
    ctx.strokeStyle='rgba(30,42,53,.55)';ctx.lineWidth=1.2;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.arc(x-1.2,y-1.2,1.3,0,7);ctx.fill();}
  for(i=1;i<COLS;i+=2){rivet(i*T+24,31);rivet(i*T+24,H-31);}
  for(i=2;i<ROWS-1;i+=2){rivet(31,i*T);rivet(W-31,i*T);}
  [[11.400,7.200],[11.400,15.300],[.9,6.700],[19.300,4.300],[19.300,8.900],[25.200,6.700]].forEach(function(p){rivet(p[0]*T,p[1]*T);});
  /* the name of the place, on a plate */
  ctx.font='700 12px '+ff();var nm='C Y B E R   B U R E A U',nw=ctx.measureText(nm).width+26;
  R(W-70-nw,21,nw,19,3)();ctx.fillStyle=CB.brass;ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=CB.out;ctx.stroke();
  ctx.fillStyle=CB.out;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(nm,W-70-nw+13,31);
  /* the name of each station */
  cbPlate(2.050*T,4.230*T,'RESPOND');cbPlate(8.050*T,4.230*T,'PROTECT');cbPlate(13.050*T,6.130*T,'DETECT');
  cbPlate(3.050*T,13.060*T,'IDENTIFY');cbPlate(20.050*T,12.130*T,'RECOVER');cbPlate(20.000*T,3.000*T,'GOVERN');
  ctx.restore();
  slab();ctx.lineWidth=6;ctx.strokeStyle=CB.out;ctx.stroke();
}
function cbFlat(){
  /* two index cards with the two clocks, paperclips, crumbs and the open rulebook: you can walk over these */
  NEON='#3df2ff';var i;
  ctx.save();ctx.translate(5.900*T,5.700*T);ctx.rotate(-.12);
  S(R(-47,-35,94,70,3),CB.paper,{sh:2,d:0});
  if(MODE==='desk'){ctx.fillStyle=CB.red;ctx.fillRect(-47,-20,94,2.2);
    ctx.strokeStyle='rgba(51,73,92,.3)';ctx.lineWidth=1.4;ctx.beginPath();for(i=0;i<3;i++){ctx.moveTo(-39,6+i*10);ctx.lineTo(39,6+i*10);}ctx.stroke();
    ctx.font='700 9px '+ff();ctx.fillStyle=CB.steelD;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('EARLY WARNING',-39,-27);
    txt(LEVELS[level].notes[0],0,-6,19,CB.out);}
  ctx.restore();
  ctx.save();ctx.translate(7.100*T,4.500*T);ctx.rotate(.16);
  S(R(-39,-29,78,58,3),CB.pale,{sh:2,d:0});
  if(MODE==='desk'){ctx.fillStyle=CB.navy;ctx.fillRect(-39,-16,78,2.2);ctx.font='700 9px '+ff();ctx.fillStyle=CB.navy;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('NOTIFY',-32,-22);
    txt(LEVELS[level].notes[1],0,5,19,CB.out);}
  ctx.restore();
  /* the rulebook, open under the lamp */
  ctx.save();ctx.translate(20.950*T,1.800*T);ctx.rotate(-.05);
  S(R(-46,-28,92,56,5),CB.navy,{sh:2,d:2,lw:2.500});
  S(R(-41,-24,40,48,2),CB.paper,{flat:1,lw:2});S(R(1,-24,40,48,2),CB.paper,{flat:1,lw:2});
  if(MODE==='desk'){
    ctx.strokeStyle='rgba(51,73,92,.38)';ctx.lineWidth=1.5;ctx.beginPath();
    for(i=0;i<5;i++){ctx.moveTo(-36,-15+i*8);ctx.lineTo(-6-(i===4?12:0),-15+i*8);ctx.moveTo(6,-15+i*8);ctx.lineTo(36-(i===2?14:0),-15+i*8);}ctx.stroke();
    ctx.fillStyle=CB.red;ctx.fillRect(22,-24,5,34);P([22,10,27,10,24.500,15])();ctx.fill();
    for(i=0;i<3;i++){ctx.fillStyle=CB.brass;ctx.strokeStyle=CB.out;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,-15+i*15,3.2,0,7);ctx.fill();ctx.stroke();}
  }
  ctx.restore();
  if(MODE==='desk'){
    ctx.strokeStyle='#c7d2da';ctx.lineWidth=3;ctx.lineCap='round';
    clips.forEach(function(c){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.rot);ctx.beginPath();ctx.moveTo(-14,-5);ctx.lineTo(10,-5);ctx.arc(10,0,5,-1.570,1.570);ctx.lineTo(-10,5);ctx.arc(-10,1,4,1.570,4.710);ctx.lineTo(8,-3);ctx.stroke();ctx.restore();});
    ctx.fillStyle='#b8803f';[[21.300,7.900],[20.700,8.200],[21.800,8.500],[20.400,7.500]].forEach(function(c,k){ctx.beginPath();ctx.arc(c[0]*T,c[1]*T,2+k%2,0,7);ctx.fill();});
  }
}
function cbPhone(){ /* Respond: the red phone */
  neonFor('request');var x=2*T,y=2*T,on=isActive('request'),i;
  S(R(x+4,y+4,136,88,22),CB.red);
  S(R(x+12,y+11,36,74,18),CB.redD,{sh:3});
  S(C(x+30,y+27,10),'#b33b26',{flat:1,lw:2,deskOnly:1});S(C(x+30,y+69,10),'#b33b26',{flat:1,lw:2,deskOnly:1});
  S(C(x+93,y+48,33),CB.cream,{sh:3});
  var spin=(phoneT>0&&!reduceMotion)?Math.sin(phoneT*9)*.5:0;
  for(i=0;i<10;i++){var a=-.35+i*.53+spin;S(C(x+93+Math.cos(a)*23,y+48+Math.sin(a)*23,4.700),CB.ink,{flat:1,noline:1,deskOnly:1});}
  S(C(x+93,y+48,11.500),CB.brass,{flat:1,lw:2});
  var blink=(on&&(reduceMotion||Math.sin(tAnim*10)>0))||(phoneT>0&&(reduceMotion||Math.sin(tAnim*30)>0));
  S(C(x+129,y+17,6),blink?CB.amber:'#7a5a2a',{flat:1,lw:2});
  if(blink&&MODE==='desk'){ctx.fillStyle='rgba(255,182,72,.32)';ctx.beginPath();ctx.arc(x+129,y+17,14,0,7);ctx.fill();}
}
function cbKey(kx,ky){
  S(R(kx-1.700,ky+4,3.400,14,1),CB.brass,{flat:1,lw:1.500});
  S(R(kx+1,ky+11,4,2.600,.8),CB.brass,{flat:1,lw:1.300,deskOnly:1});S(R(kx+1,ky+15,3,2.600,.8),CB.brass,{flat:1,lw:1.300,deskOnly:1});
  S(C(kx,ky+1,5.200),CB.brass,{flat:1,lw:1.800});S(C(kx,ky+1,1.900),CB.cream,{flat:1,lw:1.200,deskOnly:1});
}
function cbCabinet(){ /* Protect: the key cabinet */
  neonFor('notetaker');var x=8*T,y=1*T,on=isActive('notetaker'),r,c;
  S(R(x+8,y+6,80,132,9),CB.navy);
  S(R(x+15,y+15,66,114,5),CB.cream,{flat:1,lw:2});
  for(r=0;r<3;r++)for(c=0;c<3;c++){
    var kx=x+27+c*21,ky=y+31+r*34,gone=on&&r===1&&c===2;
    if(MODE==='desk'){ctx.fillStyle=CB.ink;ctx.beginPath();ctx.arc(kx,ky-7,2.300,0,7);ctx.fill();}
    if(gone){if(MODE==='desk'&&(reduceMotion||Math.sin(tAnim*6)>0)){ctx.strokeStyle=CB.red;ctx.lineWidth=2;ctx.setLineDash([3,3]);ctx.beginPath();ctx.arc(kx,ky+6,9,0,7);ctx.stroke();ctx.setLineDash([]);}continue;}
    if(r===2&&c===0){ /* the hardware key */
      S(R(kx-3.500,ky-5,7,7,1.500),'#c7d2da',{flat:1,lw:1.500,deskOnly:1});S(R(kx-6,ky+1,12,18,3),CB.ink,{flat:1,lw:1.800});
      S(C(kx,ky+10,2.600),(reduceMotion||Math.sin(tAnim*3)>-.4)?'#7fdcaa':'#2f6b4c',{flat:1,noline:1,deskOnly:1});continue;}
    cbKey(kx,ky);
  }
}
function cbScreen(){ /* Detect: the watch screen, and the keys of the console in front of it */
  neonFor('email');var x=13*T,y=1*T,on=isActive('email'),r,c;
  S(R(DECK.x+2,DECK.y-4,284,146,12),CB.navy,{sh:4});
  var pc=Math.floor((player.x-DECK.x)/T),pr=Math.floor((player.y-DECK.y)/T);
  for(r=0;r<3;r++)for(c=0;c<6;c++){
    var ack=(c===5&&r===1),down=(c===pc&&r===pr&&player.z<3),kx=DECK.x+c*T+24,ky=DECK.y+r*T+19+(down?4:0);
    S(C(kx,ky,17.500),ack?CB.red:CB.cream,{sh:down?1:5,lw:2.500});
    if(MODE==='desk'){ctx.strokeStyle=ack?'rgba(255,255,255,.4)':'rgba(160,127,44,.65)';ctx.lineWidth=1.600;ctx.beginPath();ctx.arc(kx,ky,13,0,7);ctx.stroke();
      if(ack)txt('ACK',kx,ky+1,10,'#fff');}
  }
  S(R(x+2,y+4,284,90,10),CB.navy);
  S(R(x+12,y+12,226,70,5),'#07130d',{flat:1,lw:2});
  if(MODE==='desk'){
    if(RAIN.cv){
      ctx.save();R(x+13,y+13,224,68,4)();ctx.clip();
      ctx.drawImage(RAIN.cv,x+12.200,y+12,RAIN.cols*RAIN.cw,RAIN.rows*RAIN.ch);
      var quiet=1-Math.min(1,RAIN.kick*1.700); /* while somebody walks on the keys the line gives way to the figure in the numbers */
      if(on&&quiet>.02){ /* a case is waiting here: one line of the flow stands still, in red */
        ctx.globalAlpha=quiet;
        ctx.fillStyle=(reduceMotion||Math.sin(tAnim*7)>0)?'rgba(255,92,72,.92)':'rgba(255,92,72,.5)';ctx.fillRect(x+12,y+43,226,8.500);
        ctx.font='700 7px '+MONO;ctx.fillStyle='#07130d';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('0 4 1 7   A L E R T   W A I T I N G   0 4 1 7',x+125,y+47.500);
        ctx.globalAlpha=1;}
      ctx.fillStyle='rgba(0,0,0,.17)';for(r=0;r<35;r++)ctx.fillRect(x+12,y+12+r*2,226,.7);
      var gl=ctx.createLinearGradient(0,y+12,0,y+82);gl.addColorStop(0,'rgba(255,255,255,.11)');gl.addColorStop(.4,'rgba(255,255,255,0)');ctx.fillStyle=gl;ctx.fillRect(x+12,y+12,226,70);
      ctx.restore();
    }
    /* six lamps beside the screen: the six stations. Amber while something is waiting there, green when it is done */
    SIX.forEach(function(id,k){var bx=x+254+(k%2)*19,by=y+25+Math.floor(k/2)*22,g2=gradeOf(id);
      ctx.strokeStyle=CB.brass;ctx.lineWidth=1.600;ctx.beginPath();ctx.arc(bx,by,8.500,0,7);ctx.stroke();
      lamp(bx,by,6.200,g2?'#7fdcaa':CB.amber,!!g2||!!isActive(id));});
  }
}

function cbSwitch(){ /* the red switch under its cover */
  NEON='#3df2ff';var x=20*T,y=4*T,up=mouseT>0,i;
  S(R(x+4,y+6,40,84,8),CB.cream,{d:5});
  if(MODE==='desk'){ctx.save();R(x+8,y+10,32,11,3)();ctx.clip();ctx.fillStyle=CB.brass;ctx.fillRect(x+8,y+10,32,11);ctx.strokeStyle=CB.ink;ctx.lineWidth=4;ctx.beginPath();
    for(i=-1;i<6;i++){ctx.moveTo(x+4+i*9,y+23);ctx.lineTo(x+13+i*9,y+8);}ctx.stroke();ctx.restore();ctx.strokeStyle=CB.out;ctx.lineWidth=1.500;R(x+8,y+10,32,11,3)();ctx.stroke();}
  S(R(x+14,y+(up?36:50),20,26,7),CB.red,{sh:2,d:3,lw:2.200});
  S(R(x+9,y+(up?12:30),30,52,8),'rgba(200,232,244,.4)',{flat:1,lw:2});
  if(MODE==='desk'){ctx.fillStyle='rgba(255,255,255,.5)';R(x+13,y+(up?16:34),4,26,2)();ctx.fill();}
}
function cbLamp(){ /* Govern: the lamp over the rulebook. Where it looks, somebody is looking. */
  neonFor('camera');var a=camAngle();
  S(C(CAM.x,CAM.y,34),CB.brass);S(C(CAM.x,CAM.y,22),CB.brassD,{flat:1,lw:2.500,deskOnly:1});
  ctx.save();ctx.translate(CAM.x,CAM.y);ctx.rotate(a);
  S(R(-5,-5,32,10,5),CB.ink,{sh:3,d:0,lw:2.200});
  S(P([18,-11,48,-23,48,23,18,11]),CB.navy,{sh:4,d:0});
  S(R(46,-23,7,46,3),CB.amber,{flat:1,lw:2});
  S(C(0,0,7.500),CB.cream,{flat:1,lw:2});
  ctx.restore();
}
function cbMug(){
  NEON=isActive('camera')?'#ff4fd8':'#3df2ff';var cx=23*T,cy=6*T,i;
  S(R(cx+30,cy-12,26,24,10),CB.cream);S(C(cx,cy,42),CB.cream);
  if(MODE==='desk'){ctx.strokeStyle=CB.navy;ctx.lineWidth=4.500;ctx.beginPath();ctx.arc(cx,cy,37,0,7);ctx.stroke();}
  S(C(cx,cy,32),'#e9eef2',{flat:1,lw:2.500});
  if(coffee>0)S(C(cx,cy+(5-coffee)*1.200,32-(5-coffee)*4.500),'#6b3f24',{flat:1,lw:2});else S(C(cx,cy+6,9),'#b98f6c',{flat:1,noline:1,deskOnly:1});
  if(MODE==='desk'){
    ctx.fillStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.ellipse(cx-10,cy-10,12,6,-.6,0,7);ctx.fill();
    if(!reduceMotion&&coffee>0)for(i=0;i<3;i++){var ph=(tAnim*.5+i/3)%1;ctx.fillStyle='rgba(255,255,255,'+(0.350*(1-ph))+')';ctx.beginPath();ctx.arc(cx-10+i*10+Math.sin(tAnim*2+i)*5,cy-ph*46,7+ph*9,0,7);ctx.fill();}
  }
  drawCookie();
}
function cbBell(){
  NEON='#3df2ff';var cx=6.500*T,cy=1.500*T,w=(bellT>0&&!reduceMotion)?Math.sin(bellT*46)*bellT*3:0;
  S(C(cx,cy,25),CB.navy,{d:4});S(C(cx+w,cy-3,20),CB.brass,{d:5});S(C(cx+w,cy-6,6),CB.cream,{d:3,lw:2.500});
}
function cbClock(){
  neonFor('breach');var cx=12*T,cy=9*T,a=isActive('breach'),i;
  ctx.save();ctx.translate(cx,cy);if((a||clockT>0)&&!reduceMotion)ctx.rotate(Math.sin(tAnim*34)*.07);
  S(C(-27,-30,14),CB.brass);S(C(27,-30,14),CB.brass);
  S(C(0,0,42),a?'#e02b2b':CB.navy);S(C(0,0,32),CB.paper,{flat:1,lw:2.500});
  var f=a?(TIMED?Math.max(0,a.left/a.limit):1-((tAnim*.12)%1)):.82,ang=-Math.PI/2+(1-f)*Math.PI*2;
  if(MODE==='desk'){
    if(a){ctx.fillStyle='rgba(224,43,43,.25)';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,30,-Math.PI/2,ang);ctx.closePath();ctx.fill();}
    ctx.strokeStyle=OUT;ctx.lineCap='round';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(ang)*24,Math.sin(ang)*24);ctx.stroke();
    ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-15);ctx.stroke();
    for(i=0;i<12;i++){var t=i/12*Math.PI*2;ctx.fillStyle=i%3?OUT:CB.red;ctx.beginPath();ctx.arc(Math.cos(t)*27,Math.sin(t)*27,i%3?1.600:2.300,0,7);ctx.fill();}
  }else if(a){txt(TIMED?Math.ceil(f*72)+'h':'72h',0,1,18,'#fff');}
  ctx.restore();
}
function cbCards(){ /* Identify: the card index */
  neonFor('snoop');var x=3*T,y=10*T,on=isActive('snoop'),r,c,k;
  S(R(x+6,y+8,132,128,8),CB.navy);
  for(r=0;r<3;r++)for(c=0;c<3;c++){
    var dx=x+14+c*40,dy=y+17+r*38;
    if(on&&r===1&&c===1){ /* one drawer is open: its cards from above, one of them sticking out */
      S(R(dx,dy,36,34,3),CB.ink,{flat:1,lw:2});
      for(k=0;k<5;k++)S(R(dx+3,dy+4+k*6-(k===2?3:0),30,k===2?7:4,1),k===2?'#ffd95a':CB.paper,{flat:1,lw:1.200,deskOnly:1});
      continue;}
    S(R(dx,dy,36,31,3),CB.cream,{sh:2,d:3,lw:2.200});
    S(R(dx+8,dy+5,20,8,1.500),CB.paper,{flat:1,lw:1.400,deskOnly:1});
    if(MODE==='desk'){ctx.fillStyle='rgba(51,73,92,.45)';ctx.fillRect(dx+11,dy+8,10+((r*3+c)*5)%5,2);}
    S(C(dx+18,dy+22,3.700),CB.brass,{flat:1,lw:1.600,deskOnly:1});
  }
  var mx=x+86+(on&&!reduceMotion?Math.sin(tAnim*1.600)*22:0),my=y+84+(on&&!reduceMotion?Math.cos(tAnim*1.100)*12:0);
  if(MODE==='desk'){ctx.strokeStyle=OUT;ctx.lineWidth=11;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(mx+22,my+22);ctx.lineTo(mx+50,my+50);ctx.stroke();
    ctx.strokeStyle=CB.brassD;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(mx+22,my+22);ctx.lineTo(mx+50,my+50);ctx.stroke();}
  S(C(mx,my,29),'rgba(190,228,246,.5)',{sh:6,lw:5,da:.2,d:0});
}
function cbStamps(){ /* the stamp rack */
  NEON='#3df2ff';var x=8*T,y=12*T,i;
  S(R(x+4,y+7,136,34,8),CB.navy);S(R(x+11,y+12,46,24,4),'#8a3140',{flat:1,lw:2.200});
  for(i=0;i<3;i++){S(C(x+76+i*23,y+25,11),CB.ink,{sh:2,d:4,lw:2.200});S(C(x+76+i*23,y+23,5),i===1?CB.red:CB.brass,{flat:1,lw:1.600,deskOnly:1});}
}
function cbTapes(){ /* Recover: the tape deck. A copy that is somewhere else is the one you get back. E runs a test restore. */
  neonFor('marketing');var x=20*T,y=10*T,gone=planesT>0, /* gone: a test restore is running */
    on=isActive('marketing'),i,k;
  S(R(x+2,y+6,140,84,10),CB.navy);S(R(x+10,y+13,124,70,6),CB.steelD,{flat:1,lw:2});
  if(MODE==='desk'){ctx.strokeStyle='#4a2f1e';ctx.lineWidth=3;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x+26,y+62);ctx.lineTo(x+60,y+77);ctx.lineTo(x+84,y+77);ctx.lineTo(x+118,y+62);ctx.stroke();}
  S(R(x+60,y+70,24,12,3),CB.brass,{flat:1,lw:2});
  for(k=0;k<2;k++){var rx=x+38+k*68,ry=y+44,rot=reduceMotion?.4:tAnim*(gone?11:on?2.600:.8);
    S(C(rx,ry,27),'#e9eef2',{sh:3,d:3});
    S(C(rx,ry,k?15:22),'#5a3a26',{flat:1,lw:2,deskOnly:1});
    S(C(rx,ry,9.500),CB.cream,{flat:1,lw:2});
    if(MODE==='desk')for(i=0;i<3;i++){var a=rot+i*2.094;ctx.fillStyle=CB.ink;ctx.beginPath();ctx.arc(rx+Math.cos(a)*5.400,ry+Math.sin(a)*5.400,1.900,0,7);ctx.fill();}
  }
  if(gone&&MODE==='desk'){ctx.font='700 8px '+MONO;ctx.fillStyle='#7fdcaa';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('TEST RESTORE',x+72,y+21.500);}
  S(C(x+128,y+20,3.500),(gone||reduceMotion||Math.sin(tAnim*2)>0)?'#7fdcaa':'#2f6b4c',{flat:1,lw:1.500,deskOnly:1});
}
function cbPlantPot(){NEON='#3df2ff';var cx=24*T,cy=14*T;S(C(cx,cy,36),CB.brass);S(C(cx,cy,27),'#4a2c19',{flat:1,lw:2.500});}
function cbTube(){ /* the mouth of the pneumatic tube: the way to the other two places */
  var x=PORTAL.x,y=PORTAL.y,t=reduceMotion?.6:tAnim,i;
  S(C(x,y,33),CB.brass,{sh:2});
  var g=ctx.createRadialGradient(x,y,2,x,y,26);g.addColorStop(0,'#0e161d');g.addColorStop(1,'#31475a');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,26,0,7);ctx.fill();
  var cols=[CB.cream,CB.amber,'#9fb8c8'];ctx.lineCap='round';ctx.lineWidth=3.200;
  for(i=0;i<3;i++){var a0=t*(1.700-i*.4)+i*2.100;ctx.strokeStyle=cols[i];ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(x,y,8+i*6.500,a0,a0+Math.PI*1.150);ctx.stroke();}
  ctx.globalAlpha=1;ctx.strokeStyle=OUT;ctx.lineWidth=2.500;ctx.beginPath();ctx.arc(x,y,26,0,7);ctx.stroke();
  for(i=0;i<6;i++){var b=i*1.047+.5;ctx.fillStyle=CB.brassD;ctx.beginPath();ctx.arc(x+Math.cos(b)*29.500,y+Math.sin(b)*29.500,1.700,0,7);ctx.fill();}
}
/* Patch, the cyber dragon of the bureau: small and round, drawn to be liked. Steel-blue scales, a cream belly, two brass
   nubs for horns, a wing with traces in it and a tail that ends in a pilot light. A figure of the game's own. */
function dragonParts(L,walk,happy){
  var o='#1e2a35',bc='#6a93b4',bd='#4a7092',cr='#f3ead2',br='#dbb556',i,t=reduceMotion?0:tAnim;
  function legs(xs,ph,col){xs.forEach(function(lx,k){var up=walk?Math.max(0,Math.sin(L.step+ph+k*Math.PI))*2.600:0;
    ctx.fillStyle=col;ctx.strokeStyle=o;ctx.lineWidth=1.700;R(lx-2.600,-7.500,5.200,7.500-up,2.300)();ctx.fill();ctx.stroke();});}
  /* the tail: a curl with a brass band, ending in a pilot light */
  var fl=reduceMotion?0:Math.sin(t*9)*.9,fx=-20.500,fy=-15.500;
  ctx.strokeStyle=o;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-8,-8.500);ctx.quadraticCurveTo(-19,-2.500,-19.500,-11.500);ctx.stroke();
  ctx.strokeStyle=bc;ctx.lineWidth=4.600;ctx.beginPath();ctx.moveTo(-8,-8.500);ctx.quadraticCurveTo(-19,-2.500,-19.500,-11.500);ctx.stroke();
  ctx.fillStyle=br;ctx.strokeStyle=o;ctx.lineWidth=1.200;R(-22.300,-11.600,5.600,2.800,1)();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,196,96,.2)';ctx.beginPath();ctx.arc(fx+.5,fy-2,6.500,0,7);ctx.fill();
  ctx.fillStyle='#ff8a3c';ctx.strokeStyle=o;ctx.lineWidth=1.400;ctx.beginPath();ctx.moveTo(fx+1,fy+3.600);ctx.quadraticCurveTo(fx-5,fy+.5,fx+fl*.7,fy-8.500-fl);ctx.quadraticCurveTo(fx+6,fy,fx+1,fy+3.600);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#ffe08a';ctx.beginPath();ctx.ellipse(fx+.6,fy-.2,1.700,2.800,0,0,7);ctx.fill();
  legs([-3.500,7],Math.PI/2,bd);
  /* the wing: three bones with a membrane between them, and a node at the end of each trace */
  var wf=reduceMotion?0:Math.sin(t*(happy?17:2.600))*(happy?.26:.07);
  ctx.save();ctx.translate(-1.500,-19.500);ctx.rotate(wf);
  ctx.fillStyle='#ffcf6b';ctx.strokeStyle=o;ctx.lineWidth=1.600;
  ctx.beginPath();ctx.moveTo(1.500,2);ctx.lineTo(-4.500,-13.500);ctx.quadraticCurveTo(-8,-7.500,-14,-9.500);ctx.quadraticCurveTo(-11.500,-4.500,-15.500,-1);ctx.quadraticCurveTo(-7,.5,1.500,2);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle='#b97c12';ctx.lineWidth=1.100;ctx.beginPath();ctx.moveTo(0,.5);ctx.lineTo(-4.300,-11.800);ctx.moveTo(-.5,.8);ctx.lineTo(-12.300,-8.500);ctx.moveTo(-1,1.200);ctx.lineTo(-13.600,-1.500);ctx.stroke();
  ctx.fillStyle='#b97c12';[[-4.300,-11.800],[-12.300,-8.500],[-13.600,-1.500]].forEach(function(n){ctx.beginPath();ctx.arc(n[0],n[1],1.100,0,7);ctx.fill();});
  ctx.restore();
  /* the body, the belly and three plates along the back */
  ctx.fillStyle=bc;ctx.strokeStyle=o;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(-2,-12.500,10.800,9,0,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle=cr;ctx.beginPath();ctx.ellipse(1,-9.300,6.800,5.300,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(30,42,53,.32)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-4,-11.300);ctx.quadraticCurveTo(1,-9.800,6,-11.300);ctx.moveTo(-3.500,-8);ctx.quadraticCurveTo(1,-6.700,5.500,-8);ctx.stroke();
  ctx.fillStyle=br;ctx.strokeStyle=o;ctx.lineWidth=1.200;
  [[-11.300,-16.400,-.55],[-7.500,-19.800,-.25]].forEach(function(s){ctx.save();ctx.translate(s[0],s[1]);ctx.rotate(s[2]);P([-2.200,1.300,0,-3.400,2.200,1.300])();ctx.fill();ctx.stroke();ctx.restore();});
  ctx.fillStyle=br;ctx.beginPath();ctx.arc(-8.500,-11,1.100,0,7);ctx.arc(-9.500,-14.200,1.100,0,7);ctx.fill();
  legs([-7,3.500],0,bc);
  /* the head: as big as the body, a little forward. Two brass nubs for horns, a frill behind the cheek */
  var hx=10.500,hy=-21.500;
  ctx.lineCap='round';
  [[hx-4.500,hy-6.500,hx-7.600,hy-10.300],[hx+.3,hy-8,hx-.7,hy-12.300]].forEach(function(h){
    ctx.strokeStyle=o;ctx.lineWidth=4.800;ctx.beginPath();ctx.moveTo(h[0],h[1]);ctx.lineTo(h[2],h[3]);ctx.stroke();
    ctx.strokeStyle=br;ctx.lineWidth=2.300;ctx.beginPath();ctx.moveTo(h[0],h[1]);ctx.lineTo(h[2],h[3]);ctx.stroke();});
  ctx.fillStyle=bd;ctx.strokeStyle=o;ctx.lineWidth=1.500;P([hx-5.500,hy-3,hx-12.500,hy-4.500,hx-9.300,hy-.6,hx-12.800,hy+3.200,hx-5.500,hy+4])();ctx.fill();ctx.stroke();
  ctx.fillStyle=bc;ctx.lineWidth=2;ctx.beginPath();ctx.arc(hx,hy,8.400,0,7);ctx.fill();ctx.stroke();
  ctx.lineWidth=1.800;ctx.beginPath();ctx.ellipse(hx+6.800,hy+2.800,4.900,4,0,0,7);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(hx+2.400,hy+1.800,4.600,0,7);ctx.fill();
  ctx.fillStyle=cr;ctx.beginPath();ctx.ellipse(hx+6.300,hy+5,3.500,1.600,0,0,7);ctx.fill();
  ctx.fillStyle=o;ctx.beginPath();ctx.arc(hx+9.700,hy+1.300,.85,0,7);ctx.fill();
  if(happy){ctx.strokeStyle=o;ctx.lineWidth=1.600;ctx.beginPath();ctx.arc(hx+2.400,hy-.6,2.100,Math.PI*1.100,Math.PI*1.900);ctx.stroke();
    ctx.strokeStyle='rgba(243,234,210,.85)';ctx.lineWidth=1.300;ctx.beginPath();ctx.arc(hx+14.500,hy-3.500+(reduceMotion?0:Math.sin(t*3)*.8),2.300,0,7);ctx.stroke();} /* a smoke ring */
  else{ctx.fillStyle='#fff';ctx.strokeStyle=o;ctx.lineWidth=1.200;ctx.beginPath();ctx.arc(hx+2.400,hy-1.200,2.900,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle=o;ctx.beginPath();ctx.arc(hx+3.100,hy-1,1.750,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(hx+3.800,hy-1.800,.65,0,7);ctx.fill();}
  ctx.fillStyle='rgba(255,140,170,.6)';ctx.beginPath();ctx.ellipse(hx+.3,hy+3.800,2.100,1.400,0,0,7);ctx.fill();
  ctx.strokeStyle=o;ctx.lineWidth=1.200;ctx.beginPath();ctx.arc(hx+6.400,hy+3.200,2.300,Math.PI*.2,Math.PI*.8);ctx.stroke();
  ctx.fillStyle='#fff';ctx.lineWidth=.9;P([hx+8,hy+4.600,hx+8.900,hy+6.700,hx+9.800,hy+4.300])();ctx.fill();ctx.stroke();
}
/* The watch screen: digits flow down it in green. Walk on the keys and they shake and speed up, and a figure made of
   brighter digits appears among them: you, where you stand on the keys. The flow is painted on a small canvas of its own
   a few times a second and copied onto the screen, so that it costs next to nothing per frame. Digits only. */
var MONO='ui-monospace,"Cascadia Mono","Segoe UI Mono","SF Mono",Menlo,Consolas,"Liberation Mono","DejaVu Sans Mono","Courier New",monospace';
var RAIN={cols:37,rows:10,cw:6.100,ch:7,k:3,cv:null,g:null,head:[],spd:[],len:[],dig:[],acc:1,kick:0,fx:.5,shown:-1};
var RAIN_FIG=[['..XXX..','..XXX..','...X...','.XXXXX.','X.XXX.X','X.XXX.X','..XXX..','..X.X..','..X.X..','.XX.XX.'],
              ['..XXX..','..XXX..','...X...','.XXXXX.','X.XXX.X','X.XXX.X','..XXX..','..X.X..','.X...X.','XX...XX']];
function rainInit(){
  var q=RAIN,c,r,col;
  if(!q.cv){q.cv=document.createElement('canvas');q.cv.width=Math.round(q.cols*q.cw*q.k);q.cv.height=Math.round(q.rows*q.ch*q.k);q.g=q.cv.getContext('2d');}
  q.head=[];q.spd=[];q.len=[];q.dig=[];
  for(c=0;c<q.cols;c++){q.head.push(Math.random()*(q.rows+8)-4);q.spd.push(3.500+Math.random()*6);q.len.push(4+Math.floor(Math.random()*6));
    col=[];for(r=0;r<q.rows;r++)col.push(Math.floor(Math.random()*10));q.dig.push(col);}
  q.acc=1;q.kick=0;q.shown=-1;
}
function rainStep(dt){
  var q=RAIN,c,n,k=q.kick;
  if(!q.dig.length)rainInit();
  if(k>0)q.kick=Math.max(0,k-dt*.75);
  if(reduceMotion){var lv2=k>0?1:0;if(lv2!==q.shown){q.shown=lv2;rainPaint();}return;}
  for(c=0;c<q.cols;c++){q.head[c]+=q.spd[c]*dt*(1+k*1.700);
    if(q.head[c]-q.len[c]>q.rows){q.head[c]=-Math.random()*5;q.spd[c]=3.500+Math.random()*6;q.len[c]=4+Math.floor(Math.random()*6);}}
  q.acc+=dt;
  if(q.acc>=(k>0?.034:.075)){q.acc=0;n=k>0?46:9;while(n--)q.dig[Math.floor(Math.random()*q.cols)][Math.floor(Math.random()*q.rows)]=Math.floor(Math.random()*10);rainPaint();}
}
function rainPaint(){
  var q=RAIN,g=q.g,cw=q.cw*q.k,ch=q.ch*q.k,c,r,k=Math.min(1,q.kick),fig=RAIN_FIG[(player&&Math.floor(player.step/3)%2)?1:0],fw=fig[0].length,
    fc=Math.round(Math.max(0,Math.min(1,q.fx))*(q.cols-fw-4))+2;
  g.fillStyle='#07130d';g.fillRect(0,0,q.cv.width,q.cv.height);
  g.font='700 '+Math.round(ch*.96)+'px '+MONO;g.textAlign='center';g.textBaseline='middle';
  for(c=0;c<q.cols;c++){
    var h=q.head[c],L=q.len[c];
    for(r=0;r<q.rows;r++){
      var d=h-r,b=(d>=0&&d<=L)?1-d/L:0,inF=k>0&&c>=fc&&c<fc+fw&&fig[r].charAt(c-fc)==='X',jx=0;
      if(inF)b=Math.max(b,.5+.5*k);else{b=Math.max(.13,b);if(k>0)b*=1-.5*k;}
      if(k>0&&!reduceMotion)jx=(Math.random()-.5)*k*cw*.55;
      g.fillStyle=inF?'rgba(226,255,232,'+b.toFixed(2)+')':((d>=0&&d<.95)?'rgba(196,255,212,'+b.toFixed(2)+')':'rgba(58,222,112,'+b.toFixed(2)+')');
      g.fillText(String(q.dig[c][r]),(c+.5)*cw+jx,(r+.54)*ch);
    }
  }
}
/* ---------- The screens above the keys, on the privacy desk and in the AI office ----------
   In the Cyber bureau the numbers on the watch screen answer to steps on the keys (see RAIN). The other two screens do
   the same, each in its own material. The laptop on the privacy desk shows a mosaic with you in it, as a figure of
   coloured squares: pixelated, as the camera on this desk blurs whoever it films. The workspace in the AI office shows
   what a model makes of you: points and lines in a frame, with the tokens streaming past. Both read RAIN.kick and
   RAIN.fx, which keyClicks sets in every place: how lively, and where along the keys you stand. The figure is the
   game's own (RAIN_FIG and NODES). Nothing here is a rule or a figure. */
var keysPh=0,keysSaid=false;
function keysStep(dt){ /* the privacy desk and the AI office: what the steps set off calms down again */
  var k=RAIN.kick;if(k<=0)return;
  RAIN.kick=Math.max(0,k-dt*.75);if(!reduceMotion)keysPh+=dt*(1+k*1.7);
  if(!keysSaid&&toastT<=0&&KEYS_SAID[level]){keysSaid=true;say(KEYS_SAID[level]);}
}
function figFrame(){return (player&&Math.floor(player.step/3)%2)?1:0;}
var MOSAIC={cols:33,rows:10,cw:8,ch:7,tones:['#f2b632','#ef6a4c','#2fa7a0','#5ab0e6','#7fc9c4','#c79a74'],
  fig:['#3b2418','#e9b58a','#e9b58a','#ef6a4c','#2fa7a0','#2fa7a0','#2fa7a0','#3f4a6b','#3f4a6b','#3b2418']}; /* by row: hair, face, neck, scarf, shirt, legs, shoes */
function mosaic(x0,y0,a){ /* x0,y0: the top left corner of the laptop's picture; a: how much of it shows */
  var q=MOSAIC,fig=RAIN_FIG[figFrame()],fw=fig[0].length,fc=Math.round(Math.max(0,Math.min(1,RAIN.fx))*(q.cols-fw-2))+1,c,r,u,al;
  ctx.save();R(x0+1,y0+1,q.cols*q.cw-2,q.rows*q.ch-2,5)();ctx.clip();
  for(c=0;c<q.cols;c++)for(r=0;r<q.rows;r++){
    if(c>=fc&&c<fc+fw&&fig[r].charAt(c-fc)==='X'){
      ctx.globalAlpha=a;ctx.fillStyle=((r===4||r===5)&&(c===fc||c===fc+fw-1))?q.fig[1]:q.fig[r]; /* the hands are skin */
    }else{ /* the rest of the picture: squares that come and go in a slow wave */
      u=rnd(c*31+r*7);al=a*(.08+.3*(.5+.5*Math.sin(keysPh*2.6+c*.55+r*.8+u*6.283)))*(.45+u*.55);
      if(al<.03)continue;
      ctx.globalAlpha=al;ctx.fillStyle=q.tones[Math.floor(u*97)%q.tones.length];
    }
    ctx.fillRect(x0+c*q.cw+.6,y0+r*q.ch+.6,q.cw-1.2,q.ch-1.2);
  }
  ctx.restore();ctx.globalAlpha=1;
}
/* The joints of the figure in the AI office, feet at 0,0, in the two steps of a walk: head, neck, shoulders, elbows,
   hands, hips, knees, feet. */
var NODES={
  pts:[[[0,-54],[0,-45],[-9,-42],[9,-42],[-14,-32],[14,-32],[-11,-22],[11,-22],[-4.5,-25],[4.5,-25],[-5,-12.5],[5,-12.5],[-6,0],[6,0]],
       [[0,-54],[0,-45],[-9,-42],[9,-42],[-16,-33],[12,-31],[-20,-25],[8,-21],[-4.5,-25],[4.5,-25],[-9,-13],[8,-12],[-14,0],[12,0]]],
  edges:[[0,1],[2,3],[2,4],[4,6],[3,5],[5,7],[2,8],[3,9],[8,9],[8,10],[10,12],[9,11],[11,13]]
};
function aiFigure(x0,y0,w,h,a){ /* x0,y0,w,h: the window under its title bar; a: how much of the figure shows */
  var f=NODES.pts[figFrame()],cx=x0+28+Math.max(0,Math.min(1,RAIN.fx))*(w-56),by=y0+h-6,i,u,
    jit=reduceMotion?0:Math.min(1,RAIN.kick)*.8,tk=Math.floor(keysPh*9);
  ctx.save();R(x0,y0,w,h,5)();ctx.clip();
  for(i=0;i<14;i++){ /* the tokens stream past, right to left */
    u=rnd(i*13+5);var tw=9+u*10,span=w+40,tx=x0+w+10-((keysPh*(26+u*30)+u*span*3)%span);
    ctx.globalAlpha=a*(.16+.3*u);ctx.fillStyle=i%4===0?AC.amber:(i%4===1?AC.vio:AC.blue);ctx.fillRect(tx,y0+7+(i%5)*((h-18)/4),tw,4.5);
  }
  var bx=cx-25,bt=by-63,bw=50,bh=66,cl=8; /* the frame the model has put around you: four corners */
  ctx.globalAlpha=a*.8;ctx.strokeStyle=AC.amber;ctx.lineWidth=1.4;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
  [[bx,bt,1,1],[bx+bw,bt,-1,1],[bx,bt+bh,1,-1],[bx+bw,bt+bh,-1,-1]].forEach(function(k){ctx.moveTo(k[0]+k[2]*cl,k[1]);ctx.lineTo(k[0],k[1]);ctx.lineTo(k[0],k[1]+k[3]*cl);});
  ctx.stroke();
  var p=f.map(function(q,n){return [cx+q[0]+(jit?(rnd(n+tk*17)-.5)*2*jit:0),by+q[1]+(jit?(rnd(n*3+tk*29)-.5)*2*jit:0)];});
  ctx.globalAlpha=a*.9;ctx.strokeStyle=AC.teal;ctx.lineWidth=1.6;ctx.beginPath();
  NODES.edges.forEach(function(e){ctx.moveTo(p[e[0]][0],p[e[0]][1]);ctx.lineTo(p[e[1]][0],p[e[1]][1]);});
  ctx.stroke();
  ctx.beginPath();ctx.arc(p[0][0],p[0][1],6,0,7);ctx.stroke(); /* the head */
  for(i=0;i<p.length;i++){
    ctx.fillStyle=i===0?AC.amber:(i%2?AC.vio:AC.text);
    ctx.globalAlpha=a*.16;ctx.beginPath();ctx.arc(p[i][0],p[i][1],5.5,0,7);ctx.fill();
    ctx.globalAlpha=a;ctx.beginPath();ctx.arc(p[i][0],p[i][1],i===0?2.6:2.1,0,7);ctx.fill();
  }
  ctx.restore();ctx.globalAlpha=1;
}
/* Patch breathes fire now and then, and when he has been petted three times. A loose sheet on the console catches fire,
   a small sprinkler head rises beside it and puts it out, the smoke drifts away, and a fresh sheet takes its place.
   Nothing else on the console burns, and with reduced motion nothing burns at all. */
var BURN=[{x:11.600*T,y:5.300*T,rot:.22},{x:3.350*T,y:9.150*T,rot:-.3},{x:17.300*T,y:13.650*T,rot:.12},{x:23.050*T,y:8.500*T,rot:-.16}];
var fire=null,fireCool=50,fireN=0;
function nearestBurn(maxD){var best=-1,bd=maxD,i,d;for(i=0;i<BURN.length;i++){d=Math.hypot(BURN[i].x-llama.x,BURN[i].y-llama.y);if(d<bd){bd=d;best=i;}}return best;}
function fireReady(){return level==='cyber'&&state==='play'&&!paused&&!fire&&!reduceMotion;}
function startFire(i,tx,ty){
  if(i>=0){tx=BURN[i].x;ty=BURN[i].y;}
  var L=llama;L.dir=tx>=L.x?1:-1;L.pts=[];
  var fx=L.x+L.dir*15*LS,fy=L.y-19*LS,d=Math.hypot(tx-fx,ty-fy);
  fire={i:i,x:tx,y:ty,fx:fx,fy:fy,fly:.22+d/900,t:0,hissed:false};fireN++;sfx.whoosh();
}
function fireStep(dt){
  var f=fire,i;if(!f)return;
  f.t+=dt;var u=f.t-f.fly; /* seconds since the sheet caught fire */
  if(u<0){if(Math.random()<dt*40){var p=f.t/f.fly;parts.push({k:'smoke',x:f.fx+(f.x-f.fx)*p,y:f.fy+(f.y-f.fy)*p-Math.sin(Math.PI*p)*26,vx:0,vy:-12,life:.35,max:.35,size:3,col:'255,170,70'});}return;}
  var fl=flameLevel();
  if(fl>.05&&Math.random()<dt*(7+fl*9))parts.push({k:'smoke',x:f.x+(Math.random()-.5)*26,y:f.y-12-Math.random()*14,vx:8+Math.random()*16,vy:-34-Math.random()*26,life:1.500,max:1.500,size:4+Math.random()*4,col:'70,78,86'});
  if(u>1.500&&u<3.500){
    if(!f.hissed){f.hissed=true;sfx.hiss();}
    for(i=0;i<2;i++)if(Math.random()<dt*46)parts.push({k:'drop',x:f.x+4+(Math.random()-.5)*8,y:f.y-24,vx:(Math.random()-.5)*74,vy:30+Math.random()*50,life:.26+Math.random()*.08,max:.34,size:1.600+Math.random()});
    if(u>2.100&&Math.random()<dt*10)parts.push({k:'smoke',x:f.x+(Math.random()-.5)*30,y:f.y-8,vx:10+Math.random()*22,vy:-40-Math.random()*20,life:1.300,max:1.300,size:5+Math.random()*5,col:'214,224,230'});
  }
  if(u>(f.i<0?5.200:10.800))fire=null;
}
function flameLevel(){var f=fire;if(!f)return 0;var u=f.t-f.fly;if(u<0)return 0;return Math.min(1,u/.5)*(u<1.700?1:Math.max(0,1-(u-1.700)/1.300));}
function sprinklerUp(){var f=fire;if(!f)return 0;var u=f.t-f.fly;return u<1.050?0:u<1.500?(u-1.050)/.45:u<3.900?1:u<4.400?1-(u-3.900)/.5:0;}
function charLevel(k){var f=fire;if(!f||f.i!==k)return 0;var u=f.t-f.fly;return u<0?0:Math.min(1,u/1.400);}
function swapLevel(k){var f=fire;if(!f||f.i!==k)return 0;var u=f.t-f.fly;return u<10?0:Math.min(1,(u-10)/.8);}
function cbSheet(k,fresh){ /* one loose sheet; fresh: the new one that slides in after a fire */
  var b=BURN[k],ch=fresh?0:charLevel(k),sw=swapLevel(k),i;
  NEON='#3df2ff';
  ctx.save();ctx.translate(b.x+(fresh?(1-sw)*-26:0),b.y);ctx.rotate(b.rot+(fresh?(1-sw)*-.5:0));
  if(!fresh&&sw>0)ctx.globalAlpha=1-sw;
  S(R(-23,-16,46,32,2),CB.paper,{sh:2,d:0});
  if(MODE==='desk'){
    ctx.strokeStyle='rgba(51,73,92,.3)';ctx.lineWidth=1.300;ctx.beginPath();for(i=0;i<4;i++){ctx.moveTo(-17,-9+i*6);ctx.lineTo(i===3?4:17,-9+i*6);}ctx.stroke();
    if(ch>0){ctx.fillStyle='rgba(38,26,18,'+(ch*.62).toFixed(2)+')';R(-23,-16,46,32,2)();ctx.fill();
      ctx.fillStyle='rgba(20,14,10,'+(ch*.8).toFixed(2)+')';[[-15,-8,7],[9,6,9],[14,-10,5],[-6,9,6]].forEach(function(s){ctx.beginPath();ctx.arc(s[0],s[1],s[2]*ch,0,7);ctx.fill();});}
  }
  ctx.restore();ctx.globalAlpha=1;
}
function cbSheets(){var k;for(k=0;k<BURN.length;k++){if(swapLevel(k)>0)cbSheet(k,true);cbSheet(k,false);}}
function cbFire(){ /* the fireball on its way, the flames, the sprinkler, and the note the impostor left behind */
  var f=fire;if(!f||MODE!=='desk')return;
  var u=f.t-f.fly,t=tAnim,i;
  if(u<0){var p=f.t/f.fly,bx=f.fx+(f.x-f.fx)*p,by=f.fy+(f.y-f.fy)*p-Math.sin(Math.PI*p)*26;
    ctx.fillStyle='rgba(255,170,60,.3)';ctx.beginPath();ctx.arc(bx,by,11,0,7);ctx.fill();
    ctx.fillStyle='#ff8a3c';ctx.strokeStyle=OUT;ctx.lineWidth=1.400;ctx.beginPath();ctx.arc(bx,by,6,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle='#ffe08a';ctx.beginPath();ctx.arc(bx+1,by-1,2.800,0,7);ctx.fill();return;}
  if(f.i<0){ /* a note with nothing true on it: it burns down to a smudge */
    var gone=Math.min(1,u/4.200);ctx.save();ctx.translate(f.x,f.y);ctx.rotate(.3);ctx.globalAlpha=1-gone*gone;
    S(R(-13,-9,26,18,2),'#fffaf0',{sh:2,d:0,lw:2});ctx.fillStyle='rgba(30,20,12,'+Math.min(.85,u/1.600).toFixed(2)+')';R(-13,-9,26,18,2)();ctx.fill();ctx.restore();ctx.globalAlpha=1;}
  var fl=flameLevel(),up=sprinklerUp();
  if(fl>0){
    ctx.fillStyle='rgba(255,170,60,'+(.22*fl).toFixed(2)+')';ctx.beginPath();ctx.ellipse(f.x,f.y-6,30,20,0,0,7);ctx.fill();
    for(i=0;i<5;i++){var ox=(i-2)*7.500,hh=(15+7*Math.sin(t*11+i*1.900)+(i===2?7:0))*fl,wv=Math.sin(t*8+i)*2.500;
      ctx.fillStyle='#ff7a2e';ctx.beginPath();ctx.moveTo(f.x+ox-5.500,f.y+3);ctx.quadraticCurveTo(f.x+ox-6,f.y-hh*.5,f.x+ox+wv,f.y-hh);ctx.quadraticCurveTo(f.x+ox+6,f.y-hh*.5,f.x+ox+5.500,f.y+3);ctx.closePath();ctx.fill();
      ctx.fillStyle='#ffd866';ctx.beginPath();ctx.moveTo(f.x+ox-2.800,f.y+3);ctx.quadraticCurveTo(f.x+ox-3,f.y-hh*.3,f.x+ox+wv*.5,f.y-hh*.58);ctx.quadraticCurveTo(f.x+ox+3,f.y-hh*.3,f.x+ox+2.800,f.y+3);ctx.closePath();ctx.fill();}
  }
  if(up>0){ /* the sprinkler: a brass stem out of the console, an elbow, and a small head over the sheet */
    var sx=f.x+31,sy=f.y+15,top=sy-52*up,hx2=f.x+4,hy2=top+6;
    ctx.fillStyle='rgba(16,26,36,.3)';ctx.beginPath();ctx.ellipse(sx+2,sy+3,8,4,0,0,7);ctx.fill();
    ctx.lineCap='round';ctx.lineJoin='round';
    ctx.strokeStyle=OUT;ctx.lineWidth=6.500;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx,top);ctx.lineTo(hx2,top);ctx.lineTo(hx2,hy2);ctx.stroke();
    ctx.strokeStyle=CB.brass;ctx.lineWidth=3.600;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx,top);ctx.lineTo(hx2,top);ctx.lineTo(hx2,hy2);ctx.stroke();
    S(C(sx,sy,6),CB.brassD,{flat:1,lw:2});
    ctx.fillStyle=CB.brass;ctx.strokeStyle=OUT;ctx.lineWidth=1.600;P([hx2-7,hy2+1,hx2+7,hy2+1,hx2+3.500,hy2+6.500,hx2-3.500,hy2+6.500])();ctx.fill();ctx.stroke();
    ctx.fillStyle=CB.red;ctx.beginPath();ctx.arc(hx2,hy2+1,1.800,0,7);ctx.fill();
  }
}
/* ---------- Life around the player (GAME-09). Colleagues stroll across the place and say something cheerful when the
   player walks past or presses E next to them; now and then one asks to pet the animal, walks over and does, and the
   animal makes its small sound. In the Cyber bureau Patch asks each of them who they are, and they show a badge.
   On the privacy desk Anon sheds tufts of wool; a knitter collects them and knits a scarf, a pair of gloves and a cap as
   the day goes on, and leaves each by the plant to be put on. In the AI office electric lambs join Bit: one when three
   situations are done, two after four, three when all six are done.
   None of it stops the player or opens a card, nobody here is solid, and nothing of it is saved but what the knitter has
   made and who wears it. A balloon is a few words over a head and goes away by itself. ---------- */
var WLOOKS=[{body:'#6b8f71',skin:'#f0c9a0',hair:'#5a3b22',thing:'mug'},
            {body:'#c2703d',skin:'#c9825b',hair:'#221a14',thing:'folder'},
            {body:'#5b6fb5',skin:'#e9b98d',hair:'#d9b36a',thing:'laptop'},
            {body:'#8a5a9e',skin:'#8d5a3b',hair:'#1d1b26',thing:'mug'},
            {body:'#3f7f93',skin:'#f3c79e',hair:'#9a4a2a',thing:'folder'}];
var WALK_ACT=ACTS.filter(function(a){return a.id==='walker';})[0],KNIT_ACT=ACTS.filter(function(a){return a.id==='knitter';})[0];
var walkers=[],walkCool=7,walkN=0,greetN=0,greetGap=0,askCount=0;
var KNIT={x:17.600*T,y:13.750*T,items:[[19.400*T,13.900*T],[20.550*T,13.900*T],[21.700*T,13.900*T]],at:[3,5,6]}; /* at: situations done before the scarf, the gloves and the cap */
var knit=newKnit(),lambs=[],lambCool=1;
function newKnit(){return {x:KNIT.x,y:KNIT.y,face:-Math.PI/2,step:0,moving:false,state:'sit',wool:0,made:[0,0,0],worn:[0,0,0],tufts:[],woolT:12+Math.random()*6,t:0,pts:null,rt:0,carry:-1,line:'',lineT:0,pop:[0,0,0]};}
function lifeReset(){
  walkers=[];walkCool=6+Math.random()*4;greetGap=0;lambs=[];lambCool=.8;knit=newKnit();
  WALK_ACT.x=-999;WALK_ACT.y=-999;WALK_ACT.w=null;KNIT_ACT.x=KNIT.x;KNIT_ACT.y=KNIT.y;
  if(llama){llama.ask='';llama.askT=0;}
}
/* One step of a walk along the free tiles. True when the walker is there, or when there is no way. */
function walkTo(w,dt,tx,ty,speed){
  w.rt-=dt;if(w.rt<=0||!w.pts){w.rt=.6;var r=routeFrom(w.x,w.y,tx,ty);w.pts=r?r.pts:null;}
  if(!w.pts||!w.pts.length)return true;
  var p=w.pts[0],dx=p.x-w.x,dy=p.y-w.y,d=Math.hypot(dx,dy);
  if(d<5){w.pts.shift();return !w.pts.length;}
  w.x+=dx/d*speed*dt;w.y+=dy/d*speed*dt;w.face=Math.atan2(dy,dx);w.step+=dt*8;w.moving=true;
  return false;
}
function awayFromWork(x,y){ /* not on a situation that waits, not on the letter's place, not at the portal */
  var ok=true;
  SIX.forEach(function(id){var s=SITS[id];if(Math.hypot(x-(s.at[0]+.5)*T,y-(s.at[1]+.5)*T)<72)ok=false;});
  if(Math.hypot(x-14.500*T,y-12.500*T)<84||Math.hypot(x-PORTAL.x,y-PORTAL.y)<76)ok=false;
  return ok;
}
function walkSpot(near){ /* a free tile to stroll to; near: one that takes the walk past the player, at a polite distance */
  for(var n=0;n<40;n++){
    var c=1+Math.floor(Math.random()*(COLS-2)),r=1+Math.floor(Math.random()*(ROWS-2));
    if(!freeTile(c,r)||(c>=13&&c<=18&&r>=3&&r<=5))continue; /* not on the keys either */
    var x=(c+.5)*T,y=(r+.5)*T,dp=Math.hypot(x-player.x,y-player.y);
    if(near&&n<28&&(dp<70||dp>170))continue;
    if(awayFromWork(x,y)&&Math.hypot(x-KNIT.x,y-KNIT.y)>70)return {x:x,y:y};
  }
  return null;
}
function walkEdge(){ /* where a colleague comes in and leaves: a free tile on the rim, away from the player */
  for(var n=0;n<30;n++){
    var side=Math.floor(Math.random()*4),c=side===0?1:side===1?COLS-2:1+Math.floor(Math.random()*(COLS-2)),r=side===2?1:side===3?ROWS-2:1+Math.floor(Math.random()*(ROWS-2));
    if(!freeTile(c,r))continue;
    var x=(c+.5)*T,y=(r+.5)*T;
    if(Math.hypot(x-player.x,y-player.y)>230&&Math.hypot(x-PORTAL.x,y-PORTAL.y)>90)return {x:x,y:y};
  }
  return null;
}
function spawnWalker(){
  var e=walkEdge(),s=walkSpot(Math.random()<.65);if(!e||!s)return null;
  var w={x:e.x,y:e.y,ex:e.x,ey:e.y,tx:s.x,ty:s.y,face:Math.atan2(s.y-e.y,s.x-e.x),step:0,moving:false,state:'stroll',t:0,stops:2+Math.floor(Math.random()*2),pause:0,
    look:WLOOKS[walkN%WLOOKS.length],n:walkN++,pts:null,rt:0,line:'',lineT:0,greet:2.500,chats:0,asked:false,reply:0,pet:0,to:'player',next:null};
  walkers.push(w);return w;
}
function wSay(w,text,secs){w.line=text;w.lineT=secs||3.200;}
function greetWalker(w,asked){ /* asked: the player pressed E, so the line also goes to the footer, where it can be read aloud */
  var pool=LIFE.hello.all.concat(LIFE.hello[level]||[]),pets=petKey?PETS[petKey].ask:(LIFE.pet[level]||LIFE.pet.privacy);
  var petLine=!w.pet&&llama.pet<=0&&(asked?(w.chats%2===1):((w.n+greetN)%3===2));
  var text=petLine?pets[greetN%pets.length]:pool[greetN%pool.length];greetN++;if(asked)w.chats++;
  wSay(w,text,petLine?3.600:3);w.greet=16;greetGap=5;
  if(petLine){w.state='chat';w.to='player';w.pause=1.400;w.next='topet';}
  else if(asked){w.state='chat';w.to='player';w.pause=2.400;w.next=w.stops>=0?'stroll':'out';}
  if(asked){sfx.hi();say(LIFE.footer+text);}
}
function chatWalker(){var w=WALK_ACT.w;if(!w||w.state==='topet'||Math.hypot(player.x-w.x,player.y-w.y)>70)return;greetWalker(w,true);}
function petByWalker(w){ /* a colleague pets the animal, and the animal says what it says */
  var L=llama,i,ps=petKey?PETS[petKey].petted:(LIFE.petted[level]||LIFE.petted.privacy);
  L.pet=1.300;L.pts=[];w.pet=1;
  petSound(true);
  if(!reduceMotion)for(i=0;i<3;i++)parts.push({k:'heart',x:L.x+(Math.random()-.5)*22,y:L.y-34*LS,vx:(Math.random()-.5)*28,vy:-32-Math.random()*22,life:1.200,max:1.200,size:7+Math.random()*3,delay:i*.1,col:level==='ai'?'#5ad1c5':level==='cyber'?'#ffb648':'#ef6a4c'});
  wSay(w,ps[w.n%ps.length],3);
  w.state='chat';w.to='pet';w.pause=2.200;w.next=w.stops>=0?'stroll':'out';
}
function stepWalkers(dt){
  var i,w,d,dl,L=llama;
  if(state==='play'&&playT>6){walkCool-=dt;if(walkCool<=0){walkCool=15+Math.random()*12;if(walkers.length<3)spawnWalker();}}
  if(L.askT>0)L.askT-=dt;if(greetGap>0)greetGap-=dt;
  for(i=walkers.length-1;i>=0;i--){
    w=walkers[i];w.t+=dt;w.moving=false;if(w.lineT>0)w.lineT-=dt;if(w.greet>0)w.greet-=dt;
    d=Math.hypot(player.x-w.x,player.y-w.y);dl=Math.hypot(L.x-w.x,L.y-w.y);
    if(w.state==='chat'){ /* stands and looks at whoever it is talking to */
      w.face=w.to==='pet'?Math.atan2(L.y-w.y,L.x-w.x):Math.atan2(player.y-w.y,player.x-w.x);
      w.pause-=dt;if(w.pause<=0){w.state=w.next||'stroll';w.next=null;w.pts=null;w.pause=w.state==='topet'?7:0;}
    }else if(w.state==='topet'){ /* walks over to the animal; gives up if it keeps running away */
      w.pause-=dt;
      if(dl<34)petByWalker(w);
      else if(w.pause<=0){w.state=w.stops>=0?'stroll':'out';w.pts=null;w.pause=0;}
      else walkTo(w,dt,L.x,L.y,100);
    }else if(w.state==='out'){
      if(walkTo(w,dt,w.ex,w.ey,92)||w.t>120){walkers.splice(i,1);continue;}
    }else if(w.pause>0)w.pause-=dt;
    else if(walkTo(w,dt,w.tx,w.ty,74)){
      if(w.stops-->0){var s=walkSpot(Math.random()<.4);if(s){w.tx=s.x;w.ty=s.y;}w.pause=1.500+Math.random()*3;w.pts=null;}
      else{w.state='out';w.pts=null;}
    }
    /* the player walks past: a word in a balloon, and both walk on */
    if((w.state==='stroll'||w.state==='out')&&d<96&&w.greet<=0&&greetGap<=0&&player.z<3&&state==='play')greetWalker(w,false);
    /* in the bureau the dragon wants to know who this is, and a colleague has a badge */
    if(level==='cyber'&&!w.asked&&dl<150&&w.t>2&&(w.state==='stroll'||w.state==='out')&&L.askT<=0&&L.pet<=0){
      w.asked=true;L.ask=LIFE.ask[askCount%LIFE.ask.length];L.askT=2.400;L.dir=w.x>=L.x?1:-1;w.lineT=0;
      w.next=w.state;w.state='chat';w.to='pet';w.pause=5.800;w.reply=2.500;w.greet=Math.max(w.greet,9); /* the answer comes when the question is gone */
    }
    if(w.reply>0){w.reply-=dt;if(w.reply<=0){wSay(w,LIFE.badge[askCount%LIFE.badge.length],3.400);askCount++;}}
  }
  /* E talks to the nearest colleague */
  var best=null,bd=1e9;
  walkers.forEach(function(q){var dd=Math.hypot(player.x-q.x,player.y-q.y);if(dd<bd&&q.state!=='topet'){bd=dd;best=q;}});
  WALK_ACT.x=best?best.x:-999;WALK_ACT.y=best?best.y:-999;WALK_ACT.w=best;
}
function drawWalker(w){
  if(MODE==='data'){ctx.strokeStyle='#7fd0ff';ctx.lineWidth=1.500;ctx.beginPath();ctx.arc(w.x,w.y,9,0,7);ctx.stroke();ctx.fillStyle='#7fd0ff';ctx.beginPath();ctx.arc(w.x,w.y,3,0,7);ctx.fill();return;}
  var k=w.look,b=(w.moving&&!reduceMotion)?Math.sin(w.step*2)*.07:0;
  ctx.fillStyle=AI?'rgba(0,0,0,.3)':'rgba(70,35,10,.26)';ctx.beginPath();ctx.ellipse(w.x+3,w.y+7,12,7,0,0,7);ctx.fill();
  ctx.save();ctx.translate(w.x,w.y);ctx.rotate(w.face);ctx.scale(1.150*(1+b),1.150*(1-b));
  S(E(0,0,9,12.500),k.body,{flat:1,lw:2.300});
  if(k.thing==='mug'){S(C(9,8,3.800),'#fffaf0',{flat:1,lw:1.600});S(C(9,8,2),'#6b3f24',{flat:1,noline:1});}
  else if(k.thing==='folder')S(R(5,3,9,9,1.500),'#f2b632',{flat:1,lw:1.600});
  else S(R(6.500,-6.500,7,13,2),'#9fb2c0',{flat:1,lw:1.600});
  if(level==='cyber'){S(R(2,-11.500,5,6,1.200),'#fffaf0',{flat:1,lw:1.300});ctx.fillStyle='#cf4a30';ctx.fillRect(2.600,-10.900,3.800,1.500);} /* a badge, worn where it can be seen */
  S(C(2,0,7.500),k.skin,{flat:1,lw:2.300});
  ctx.fillStyle=k.hair;ctx.strokeStyle=OUT;ctx.lineWidth=1.400;ctx.beginPath();ctx.arc(1.500,0,7.500,Math.PI*.5,Math.PI*1.500);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.restore();
}
/* ---------- The knitter and Anon's wool (privacy desk) ---------- */
function knitMade(){return knit.made[0]+knit.made[1]+knit.made[2];}
function knitDue(){ /* what she can finish now: in order, when enough of the day is done and she has the wool for it */
  for(var i=0;i<3;i++)if(!knit.made[i])return (doneCount()>=KNIT.at[i]&&knit.wool>i)?i:-1;
  return -1;
}
function kSay(text){knit.line=text;knit.lineT=3.400;}
function chatKnitter(){
  var n=knitMade(),LK=LIFE.knitter;
  sfx.hi();say(LK.says+petText(n>=3?LK.done:n>=1?LK.more:knit.wool>0?LK.scarf:LK.none));
}
function stepKnit(dt){
  var K=knit,L=llama,i,q,p;
  K.t+=dt;K.moving=false;if(K.lineT>0)K.lineT-=dt;
  KNIT_ACT.x=K.x;KNIT_ACT.y=K.y; /* her label and E go where she goes */
  for(i=0;i<3;i++)if(K.pop[i]>0)K.pop[i]=Math.max(0,K.pop[i]-dt*2.500);
  /* Anon sheds a tuft now and then, sooner when the knitter is waiting for wool */
  var need=false;for(i=0;i<3;i++)if(!K.made[i]&&doneCount()>=KNIT.at[i]&&K.wool+K.tufts.length<=i)need=true;
  K.woolT-=dt*(need?5:1);
  if(K.woolT<=0&&state==='play'){
    var tx=L.x-L.dir*11,ty=L.y+3;
    if(K.tufts.length<2&&freeTile(Math.floor(tx/T),Math.floor(ty/T))&&(Math.abs(tx-KNIT.items[1][0])>90||Math.abs(ty-KNIT.items[1][1])>40)){ /* anywhere free, but not on top of what she has laid out */
      K.woolT=(K.wool>=4?46:24)+Math.random()*12;K.tufts.push({x:tx,y:ty,t:0});sfx.puff(); /* it goes on shedding all day, more slowly once she has plenty */
      if(!reduceMotion)for(i=0;i<4;i++)parts.push({k:'dust',x:tx+(Math.random()-.5)*14,y:ty,vx:(Math.random()-.5)*40,vy:-10-Math.random()*14,life:.4,max:.4,size:4});
    }else K.woolT=1.500;
  }
  for(i=0;i<K.tufts.length;i++)K.tufts[i].t+=dt;
  /* walking onto something she has made puts it on */
  for(i=0;i<3;i++)if(K.made[i]&&!K.worn[i]&&state==='play'&&player.z<3&&!player.fly&&Math.hypot(player.x-KNIT.items[i][0],player.y-KNIT.items[i][1])<26){
    K.worn[i]=1;sfx.good();if(!reduceMotion)confetti(KNIT.items[i][0],KNIT.items[i][1]);say(petText(LIFE.knitter.worn[i]));saveGame();
  }
  if(K.state==='sit'){
    K.face=-Math.PI/2;
    var due=knitDue();
    if(due>=0){K.state='bring';K.carry=due;K.pts=null;}
    else if(K.tufts.length&&K.tufts[0].t>1.500){K.state='fetch';K.pts=null;}
  }else if(K.state==='fetch'){
    q=K.tufts[0];
    if(!q){K.state='home';K.pts=null;}
    else if(Math.hypot(q.x-K.x,q.y-K.y)<18||walkTo(K,dt,q.x,q.y,108)){K.tufts.shift();K.wool++;sfx.puff();K.pts=null;if(!K.tufts.length)K.state='home';}
  }else if(K.state==='bring'){
    p=KNIT.items[K.carry];
    if(Math.hypot(p[0]-K.x,p[1]-22-K.y)<10||walkTo(K,dt,p[0],p[1]-22,96)){
      K.made[K.carry]=1;K.pop[K.carry]=1;sfx.spawn();kSay(petText(LIFE.knitter.made[K.carry]));say(petText(LIFE.knitter.say[K.carry]));
      K.face=Math.PI/2;K.carry=-1;K.state='home';K.pts=null;K.rt=1.200;saveGame();
    }
  }else if(K.rt>.6&&!K.pts){K.rt-=dt;} /* a moment beside what she has just put down */
  else if(Math.hypot(KNIT.x-K.x,KNIT.y-K.y)<8||walkTo(K,dt,KNIT.x,KNIT.y,96)){K.state='sit';K.x=KNIT.x;K.y=KNIT.y;K.pts=null;}
}
function drawKnitItem(i,x,y,sc){
  if(MODE!=='desk'){ctx.strokeStyle='#3df2ff';ctx.lineWidth=1.500;ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.stroke();return;}
  ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);ctx.lineJoin='round';ctx.lineCap='round';
  ctx.fillStyle='rgba(70,35,10,.22)';ctx.beginPath();ctx.ellipse(1,10,15,5,0,0,7);ctx.fill();
  if(i===0){ /* the scarf, lying in a curve, with its fringe */
    var path=function(){ctx.beginPath();ctx.moveTo(-14,7);ctx.quadraticCurveTo(-3,-12,13,-2);};
    ctx.strokeStyle=OUT;ctx.lineWidth=11.500;path();ctx.stroke();
    ctx.strokeStyle='#2fa7a0';ctx.lineWidth=7.500;path();ctx.stroke();
    ctx.strokeStyle='#f2b632';ctx.lineWidth=7.500;ctx.lineCap='butt';
    ctx.beginPath();ctx.moveTo(-10.700,1.700);ctx.lineTo(-9.300,-.4);ctx.moveTo(-3.200,-6.300);ctx.lineTo(-.9,-6.900);ctx.moveTo(7,-5.600);ctx.lineTo(9.100,-4.600);ctx.stroke();
    ctx.lineCap='round';ctx.strokeStyle=OUT;ctx.lineWidth=1.500;ctx.beginPath();ctx.moveTo(14.500,-5);ctx.lineTo(18,-6.500);ctx.moveTo(15.500,-1.500);ctx.lineTo(19,-1.500);ctx.moveTo(14.500,1.500);ctx.lineTo(17.500,3.500);ctx.stroke();
  }else if(i===1){ /* a pair of gloves */
    [-7.500,7.500].forEach(function(dx,k){
      S(C(dx+(k?6:-6),1,3.200),'#ef6a4c',{flat:1,lw:1.800});
      S(R(dx-5,-8,10,15,4.500),'#ef6a4c',{flat:1,lw:2});
      ctx.fillStyle='#f2b632';ctx.strokeStyle=OUT;ctx.lineWidth=1.500;R(dx-5.500,4,11,4,1.800)();ctx.fill();ctx.stroke();
    });
  }else{ /* the cap, with its bobble */
    S(function(){ctx.beginPath();ctx.arc(0,3,12,Math.PI,0);ctx.lineTo(12,6);ctx.lineTo(-12,6);ctx.closePath();},'#2fa7a0',{flat:1,lw:2.200});
    ctx.strokeStyle='#7fd0c8';ctx.lineWidth=1.500;ctx.beginPath();ctx.moveTo(-5,-6.500);ctx.lineTo(-5,3);ctx.moveTo(0,-8.500);ctx.lineTo(0,3);ctx.moveTo(5,-6.500);ctx.lineTo(5,3);ctx.stroke();
    S(R(-13.500,3,27,6,2.800),'#f2b632',{flat:1,lw:2});
    S(C(0,-10.500,4.300),'#fff4dc',{flat:1,lw:1.800});
  }
  ctx.restore();
}
function drawKnitThings(){ /* what lies on the desk: the pin cushion she sits on, her yarn, the tufts Anon has shed, and what she has made */
  var K=knit,i,x=KNIT.x,y=KNIT.y+2;
  NEON='#3df2ff';
  S(C(x,y,19),'#c94f4f',{sh:3,lw:2.500});
  if(MODE==='desk'){
    ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=1.500;
    for(i=0;i<6;i++){var a=i/6*Math.PI*2+.3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*17,y+Math.sin(a)*17);ctx.stroke();}
    [[-15,-9,'#f2b632'],[15,-10,'#2fa7a0'],[16,9,'#fff4dc']].forEach(function(p){
      ctx.strokeStyle='#9fb2c0';ctx.lineWidth=1.600;ctx.beginPath();ctx.moveTo(x+p[0]*.55,y+p[1]*.55);ctx.lineTo(x+p[0],y+p[1]);ctx.stroke();
      ctx.fillStyle=p[2];ctx.strokeStyle=OUT;ctx.lineWidth=1.200;ctx.beginPath();ctx.arc(x+p[0],y+p[1],2.700,0,7);ctx.fill();ctx.stroke();});
  }
  /* the yarn: a ball that grows with the wool she has collected and shrinks as she knits it */
  var left=Math.min(4,Math.max(0,K.wool-knitMade())),yr=6+left*2.400,yx=x-33,yy=y+7;
  if(K.wool>0){
    S(C(yx,yy,yr),'#fff7e6',{sh:2,lw:2});
    if(MODE==='desk'){ctx.strokeStyle='rgba(138,106,74,.55)';ctx.lineWidth=1.200;ctx.beginPath();ctx.arc(yx,yy,yr*.62,.4,2.600);ctx.stroke();ctx.beginPath();ctx.arc(yx-1,yy+1,yr*.3,3.400,5.600);ctx.stroke();}
  }
  for(i=0;i<K.tufts.length;i++){
    var q=K.tufts[i],up=(reduceMotion||q.t>.35)?0:Math.sin(q.t/.35*Math.PI)*9;
    if(MODE!=='desk'){ctx.strokeStyle='#ffe66b';ctx.lineWidth=1.300;ctx.beginPath();ctx.arc(q.x,q.y,5,0,7);ctx.stroke();continue;}
    ctx.fillStyle='rgba(70,35,10,.2)';ctx.beginPath();ctx.ellipse(q.x+1,q.y+4,8,3,0,0,7);ctx.fill();
    ctx.fillStyle=(petKey&&PET_TUFT[petKey])||'#fff7e6';ctx.strokeStyle=OUT;ctx.lineWidth=1.600;
    [[-4,0,4.600],[3.500,-1,5],[0,-4,4.300]].forEach(function(c){ctx.beginPath();ctx.arc(q.x+c[0],q.y+c[1]-up,c[2],0,7);ctx.fill();ctx.stroke();});
    ctx.beginPath();ctx.arc(q.x,q.y-1.500-up,4.200,0,7);ctx.fill();
  }
  for(i=0;i<3;i++)if(K.made[i]&&!K.worn[i])drawKnitItem(i,KNIT.items[i][0],KNIT.items[i][1],1+.5*K.pop[i]);
}
function drawKnitter(){
  var K=knit,x=K.x,y=K.y,sit=K.state==='sit',t=reduceMotion?0:tAnim,work=sit&&K.wool>knitMade()&&knitMade()<3;
  if(MODE==='data'){ctx.strokeStyle='#ffc94a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,12,0,7);ctx.stroke();ctx.globalAlpha=.25;ctx.lineWidth=8;ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle='#ffc94a';ctx.beginPath();ctx.arc(x,y,4.500,0,7);ctx.fill();return;}
  ctx.fillStyle='rgba(70,35,10,.28)';ctx.beginPath();ctx.ellipse(x+3,y+7,13,8,0,0,7);ctx.fill();
  var b=(K.moving&&!reduceMotion)?Math.sin(K.step*2)*.07:0;
  ctx.save();ctx.translate(x,y);ctx.rotate(K.face);ctx.scale(1.200*(1+b),1.200*(1-b));
  S(E(0,0,9,12.500),'#b86a8a',{flat:1,lw:2.400}); /* a cardigan */
  if(K.carry>=0)S(R(8,-5.500,8,11,3.500),K.carry===1?'#ef6a4c':'#2fa7a0',{flat:1,lw:1.600}); /* what she is bringing over */
  else if(sit){ /* the needles, and the piece that hangs from them */
    var nk=work?Math.sin(t*9)*1.700:0;
    if(work||K.wool>0)S(R(10,-4.500,7,9,2),knitMade()===1?'#ef6a4c':'#2fa7a0',{flat:1,lw:1.500});
    ctx.strokeStyle='#8a6a4a';ctx.lineWidth=1.700;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(5,-8.500-nk);ctx.lineTo(18,3+nk);ctx.moveTo(5,8.500+nk);ctx.lineTo(18,-3-nk);ctx.stroke();
  }
  S(C(2,0,7.600),'#f0c9a0',{flat:1,lw:2.400});
  ctx.fillStyle='#d8d3cc';ctx.strokeStyle=OUT;ctx.lineWidth=1.400;ctx.beginPath();ctx.arc(1.500,0,7.600,Math.PI*.5,Math.PI*1.500);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(-7.800,0,3.900,0,7);ctx.fill();ctx.stroke(); /* a bun */
  ctx.restore();
}
function knitOnPlayer(){ /* the gloves and the cap, in the player's own turned frame: the nose points along x */
  if(knit.worn[1]){S(C(4.500,-12.800,3.500),'#ef6a4c',{flat:1,lw:1.800});S(C(4.500,12.800,3.500),'#ef6a4c',{flat:1,lw:1.800});}
  if(knit.worn[2]){
    S(C(.8,0,8),'#2fa7a0',{flat:1,lw:2.200});
    ctx.strokeStyle='#f2b632';ctx.lineWidth=2;ctx.beginPath();ctx.arc(.8,0,5.300,0,7);ctx.stroke();
    S(C(.8,0,2.900),'#fff4dc',{flat:1,lw:1.600});
  }
}
function scarfOnLlama(o){ /* in the llama's own frame, around the neck, one end hanging down */
  ctx.lineCap='round';
  function band(){ctx.beginPath();ctx.moveTo(4.800,-24.200);ctx.lineTo(12.500,-26.400);ctx.moveTo(6.200,-23.500);ctx.lineTo(4.200,-15.300);}
  ctx.strokeStyle=o;ctx.lineWidth=7.400;band();ctx.stroke();
  ctx.strokeStyle='#2fa7a0';ctx.lineWidth=4.600;band();ctx.stroke();
  ctx.strokeStyle='#f2b632';ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(5.650,-21.200);ctx.lineTo(5.200,-19.400);ctx.moveTo(4.800,-17.700);ctx.lineTo(4.450,-16.300);ctx.stroke();ctx.lineCap='round';
}
/* ---------- Bit's lambs (AI office) ---------- */
function lambGoal(){var d=doneCount();return level!=='ai'?0:d>=6?3:d>=4?2:d>=3?1:0;}
function stepLambs(dt){
  var want=lambGoal(),L=llama,k,q,i;
  while(lambs.length>want)lambs.pop();
  if(lambs.length<want&&state==='play'){
    lambCool-=dt;
    if(lambCool<=0){
      lambCool=1.800;k=lambs.length;
      lambs.push({x:L.x-L.dir*14,y:L.y+4,z:1,vz:reduceMotion?0:230,dir:L.dir,step:0,moving:false,t:0,gx:L.x-L.dir*30,gy:L.y+10,wait:.3,born:1});
      if(playT>4){petSound(true);say(petKey?petText(LIFE.young[k]):LIFE.lambs[k],false,'llama');
        if(!reduceMotion)for(i=0;i<8;i++)parts.push({k:'conf',x:L.x,y:L.y-10,vx:(Math.random()-.5)*150,vy:-60-Math.random()*90,life:.8,max:.8,size:4,col:i%2?'#5ad1c5':'#eef2fb',rot:0,vr:7});}
    }
  }
  for(k=0;k<lambs.length;k++){
    q=lambs[k];q.t+=dt;q.moving=false;if(q.born>0)q.born=Math.max(0,q.born-dt*1.800);
    if(q.z>0){q.vz-=900*dt;q.z+=q.vz*dt;if(q.z<=0){q.z=0;q.vz=0;}}
    var far=Math.hypot(L.x-q.x,L.y-q.y),dx=q.gx-q.x,dy=q.gy-q.y,dg=Math.hypot(dx,dy);
    if(far>340){q.x=L.x-L.dir*18;q.y=L.y+6;q.gx=q.x;q.gy=q.y;q.z=1;q.vz=reduceMotion?0:200;continue;} /* left far behind: it catches up in one go */
    q.wait-=dt;
    if(dg<6||far>170&&q.wait<=0){ /* somewhere new to run to: around Bit, or after another lamb */
      if(q.wait<=0){
        var o=lambs[(k+1)%lambs.length],chase=lambs.length>1&&o!==q&&far<150&&Math.random()<.45,bx=chase?o.x:L.x,by=chase?o.y:L.y;
        for(i=0;i<6;i++){
          var a=Math.random()*6.283,r=(chase?14:30)+Math.random()*(far>170?24:78),gx=bx+Math.cos(a)*r,gy=by+Math.sin(a)*r*.7;
          if(freeTile(Math.floor(gx/T),Math.floor(gy/T))){q.gx=gx;q.gy=gy;break;}
        }
        q.wait=far>170?.2:.3+Math.random()*1.500;
        if(!reduceMotion&&q.z<=0&&Math.random()<.55){q.vz=150+Math.random()*90;q.z=1;} /* a hop for no reason */
      }
    }else if(dg>=6){
      var sp=(far>170?250:118+k*16)*dt,nx=q.x+dx/dg*Math.min(sp,dg),ny=q.y+dy/dg*Math.min(sp,dg);
      if(!freeTile(Math.floor(nx/T),Math.floor(ny/T))){q.gx=q.x;q.gy=q.y;q.wait=0;} /* something big is in the way */
      else{q.x=nx;q.y=ny;if(Math.abs(dx)>1)q.dir=dx>0?1:-1;q.step+=dt*15;q.moving=true;}
    }
  }
}
function drawLamb(q){
  if(MODE==='data'){ctx.strokeStyle='#ffe66b';ctx.lineWidth=1.500;ctx.beginPath();ctx.arc(q.x,q.y-4,5,0,7);ctx.stroke();return;}
  var s=LS*.5*(1+.4*q.born),walk=q.moving&&!reduceMotion,bob=walk?Math.abs(Math.sin(q.step))*1.200:0,y=q.y-q.z*.9;
  ctx.fillStyle='rgba(0,0,0,.26)';ctx.beginPath();ctx.ellipse(q.x+1,q.y+1,8,3,0,0,7);ctx.fill();
  ctx.save();ctx.translate(q.x,y-bob);ctx.scale(q.dir*s,s);ctx.lineJoin='round';ctx.lineCap='round';petParts(petKind(),q,walk,q.z>0,OUT);ctx.restore();
}
function stepLife(dt){
  stepWalkers(dt);
  if(level==='privacy')stepKnit(dt);
  stepLambs(dt);
}
function drawLife(){
  var i;
  if(level==='privacy')drawKnitThings();
  for(i=0;i<walkers.length;i++)drawWalker(walkers[i]);
  if(level==='privacy')drawKnitter();
  if(level==='ai')for(i=0;i<lambs.length;i++)drawLamb(lambs[i]);
}
function drawScene(){
  AI=MODE==='desk'&&level==='ai';HOLO=false;OUT=AI?'#141b30':'#3b2418';
  if(level==='cyber'){ /* the bureau draws its own things in both worlds: on the console as they are, in the data as their outlines */
    if(MODE==='desk')OUT=CB.out;
    drawGround();ctx.save();if(MODE==='desk'){R(19,19,W-38,H-38,31)();ctx.clip();}drawCone();ctx.restore();cbFlat();cbSheets();drawPortal();
    cbPlantPot();cbPhone();cbCabinet();cbScreen();cbSwitch();cbLamp();cbMug();drawPencil();cbCards();cbStamps();cbTapes();cbClock();drawEnvelope();cbBell();drawInka();drawStamps();drawNpcs();drawVisitor();drawLife();
    cbFire();drawMarkers();drawTrail();drawPair();drawParts();drawLeaves();
    return;
  }
  if(AI){
    drawGround();drawCone();aiFlat();drawPortal();HOLO=true;drawAftermath();HOLO=false;
    aiPlant();aiConsole();aiChat();aiWorkspace();aiPuck();aiLens();aiCup();HOLO=false;aiStylus();aiRanking();aiBlade();aiQueue();aiRing();aiPacket();aiBeacon();
    drawInka();drawStamps();drawNpcs();drawVisitor();drawLife();drawMarkers();drawTrail();drawPair();
    HOLO=true;drawParts();HOLO=false;aiFern();
    return;
  }
  drawGround();drawCone();drawFlat();drawPortal();drawAftermath();
  drawPlantPot();drawIntercom();drawPhone();drawLaptop();drawMouse();drawCameraProp();drawMug();drawPencil();drawTablet();drawStapler();drawRamp();drawClock();drawEnvelope();drawBell();drawInka();drawStamps();drawNpcs();drawVisitor();drawLife();
  drawMarkers();drawTrail();drawPair();drawParts();drawLeaves();
}
function resize(){
  var r=canvas.parentNode.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
  view.dpr=dpr;view.cw=Math.max(1,Math.round(r.width*dpr));view.ch=Math.max(1,Math.round(r.height*dpr));
  if(canvas.width===view.cw&&canvas.height===view.ch)return; /* nothing changed: do not wipe the picture */
  canvas.width=view.cw;canvas.height=view.ch;view.init=false;
  /* setting the size wipes the picture, and the next frame is one repaint away: draw now, or the wipe shows as a dark flash */
  if(player&&meters){camera(0);draw();}
}
function camera(dt){
  var fit=Math.min(view.cw/W,view.ch/H),s=Math.max(fit*1.220,0.900*view.dpr);
  view.s=s;
  var ww=W*s,hh=H*s,px=player?player.x:W/2,py=player?player.y:H/2;
  var ox=ww<=view.cw?(view.cw-ww)/2:Math.max(view.cw-ww,Math.min(0,view.cw/2-px*s));
  var oy=hh<=view.ch?(view.ch-hh)/2:Math.max(view.ch-hh,Math.min(0,view.ch/2-py*s));
  if(!view.init||reduceMotion){view.ox=ox;view.oy=oy;view.init=true;}
  else{var k=Math.min(1,dt*7);view.ox+=(ox-view.ox)*k;view.oy+=(oy-view.oy)*k;}
  view.sx=shake?(Math.random()-.5)*shake*view.dpr:0;view.sy=shake?(Math.random()-.5)*shake*view.dpr:0;
}
function draw(){
  if(flip<1){MODE='desk';drawScene();}
  if(flip>0){
    var slant=view.ch*.35,wx=flip*(view.cw+slant);
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(wx,0);ctx.lineTo(wx-slant,view.ch);ctx.lineTo(0,view.ch);ctx.closePath();ctx.clip();
    MODE='data';drawScene();ctx.restore();
    if(flip<1){ctx.setTransform(1,0,0,1,0,0);ctx.strokeStyle='#fff';ctx.lineWidth=5*view.dpr;ctx.beginPath();ctx.moveTo(wx,0);ctx.lineTo(wx-slant,view.ch);ctx.stroke();
      ctx.strokeStyle='#ff4fd8';ctx.lineWidth=12*view.dpr;ctx.globalAlpha=.4;ctx.stroke();ctx.globalAlpha=1;}
  }
  /* screen-space layer: labels and arrows */
  AI=false;HOLO=false;OUT=(level==='cyber'&&flipTo!==1)?CB.out:'#3b2418';var office=level==='ai'&&flipTo!==1;
  ctx.setTransform(1,0,0,1,0,0);
  var d=view.dpr,data=flipTo===1;
  function scr(x,y){return [x*view.s+view.ox,y*view.s+view.oy];}
  /* The row of task chips lies over the top of the picture: no label may end up under it. */
  var TB={r:(tasksEl.offsetLeft+tasksEl.offsetWidth)*d,b:tasksEl.offsetHeight?(tasksEl.offsetTop+tasksEl.offsetHeight+4)*d:0};
  function pill(text,x,y,side){ /* x, y: the middle of the label's lower edge; with side, the middle of its left edge */
    ctx.font=(office?'600 ':'800 ')+(13*d)+'px '+ff();
    var w=ctx.measureText(text).width+16*d,h=22*d;
    if(side){x+=w/2;y+=h/2;}
    x=Math.max(5*d,Math.min(view.cw-w-5*d,x-w/2));y=Math.max(5*d,y-h);
    if(y<TB.b&&x<TB.r)y=TB.b;
    if(office){ctx.fillStyle='rgba(16,23,40,.92)';R(x,y,w,h,6*d)();ctx.fill();ctx.lineWidth=1.200*d;ctx.strokeStyle='rgba(90,209,197,.75)';ctx.stroke();ctx.fillStyle=AC.text;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(text,x+8*d,y+h/2+d);return;}
    if(!data){ctx.fillStyle=OUT;R(x,y+3*d,w,h,9*d)();ctx.fill();}
    ctx.fillStyle=data?'#120d33':'#fff4dc';R(x,y,w,h,9*d)();ctx.fill();ctx.lineWidth=(data?1.500:2.500)*d;ctx.strokeStyle=data?'#ff4fd8':OUT;ctx.stroke();
    ctx.fillStyle=data?'#ffd3f5':OUT;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(text,x+8*d,y+h/2+d);
  }
  active.forEach(function(a){
    if(a.id==='inspect'&&env&&!env.landed)return;
    var s=SITS[a.id],p=scr((s.at[0]+.5)*T,(s.at[1]+.5)*T),m=28*d;
    if(p[0]<m||p[0]>view.cw-m||p[1]<m||p[1]>view.ch-m){
      var cx=Math.max(m,Math.min(view.cw-m,p[0])),cy=Math.max(m,Math.min(view.ch-m,p[1]));
      ctx.save();ctx.translate(cx,cy);ctx.rotate(Math.atan2(p[1]-cy,p[0]-cx));
      ctx.fillStyle=a.left<8?'#ef6a4c':'#f2b632';ctx.beginPath();ctx.moveTo(16*d,0);ctx.lineTo(-9*d,-12*d);ctx.lineTo(-9*d,12*d);ctx.closePath();ctx.fill();
      ctx.strokeStyle=data?'#fff':OUT;ctx.lineWidth=2.500*d;ctx.lineJoin='round';ctx.stroke();ctx.restore();
    }else pill(data?s.dshort:s.short,p[0],p[1]-36*view.s);
  });
  if(state==='play'||state==='dialog'){
    ACTS.forEach(function(a){
      var near=nearAct===a,name=a.id==='portal'?(level==='cyber'?'The tube':'The portal'):npcName(a.id);
      if(!name&&!near)return;
      if(a===LLAMA_ACT&&llama.pet>0)return; /* the hearts rise where this label sits: it comes back when the petting is over */
      if(a.id==='knitter'&&!near){var kp=scr(a.x,a.y);if(kp[0]<0||kp[0]>view.cw||kp[1]<TB.b||kp[1]>view.ch)return;} /* her name only where she can be seen */
      var q=scr(a.x,a.y-(name?(a.py||34):(a.id==='mug'?52:(a.py||36)))),lab=near?(name?(a.id==='portal'?'E: take ':'E: ask the ')+lowerFirst(name):actPillText(a)):name;
      if(!name&&q[1]-22*d<TB.b&&q[0]<TB.r){q=scr(a.x+36,a.y);pill(lab,q[0],q[1],1);} /* no room above (the bell, at the top of the desk): beside it */
      else pill(lab,q[0],q[1]);
    });
  }
  if(visitor&&(state==='play'||state==='dialog')){var vq=scr(visitor.x,visitor.y-34);pill(data?SITS[visitor.id].dshort:SITS[visitor.id].claim,vq[0],vq[1]);}
  if(state==='play'&&playT<6&&player){var pp=scr(player.x,player.y-22);pill('You',pp[0],pp[1]);}
  if(state==='play'&&playT<10&&nearAct!==LLAMA_ACT&&llama.pet<=0){var lq=scr(llama.x,llama.y-42);pill(petOf().name,lq[0],lq[1]);}
  /* what a colleague, the knitter or Patch is saying: a few words in a balloon over the head. Not in the data world. */
  function balloon(text,x,y){ /* x, y: where the tail points */
    var fs=12.500*d,lh=15.500*d,words=text.split(' '),lines=[],cur='',i,w=0,r=8*d;
    ctx.font=(office?'600 ':'700 ')+fs+'px '+ff();
    for(i=0;i<words.length;i++){var t2=cur?cur+' '+words[i]:words[i];if(cur&&ctx.measureText(t2).width>152*d){lines.push(cur);cur=words[i];}else cur=t2;}
    lines.push(cur);
    for(i=0;i<lines.length;i++)w=Math.max(w,ctx.measureText(lines[i]).width);
    var bw=w+18*d,bh=lines.length*lh+9*d,bx=Math.max(4*d,Math.min(view.cw-bw-4*d,x-bw/2)),by=Math.max(4*d,y-bh-9*d);
    if(by<TB.b&&bx<TB.r)by=TB.b;
    var tx=Math.max(bx+12*d,Math.min(bx+bw-12*d,x)),bb=by+bh;
    ctx.beginPath();ctx.moveTo(bx+r,by);ctx.lineTo(bx+bw-r,by);ctx.quadraticCurveTo(bx+bw,by,bx+bw,by+r);ctx.lineTo(bx+bw,bb-r);ctx.quadraticCurveTo(bx+bw,bb,bx+bw-r,bb);
    ctx.lineTo(tx+6*d,bb);ctx.lineTo(tx,bb+8*d);ctx.lineTo(tx-5*d,bb);ctx.lineTo(bx+r,bb);ctx.quadraticCurveTo(bx,bb,bx,bb-r);ctx.lineTo(bx,by+r);ctx.quadraticCurveTo(bx,by,bx+r,by);ctx.closePath();
    ctx.fillStyle=office?'rgba(16,23,40,.95)':'#fffaf0';ctx.fill();ctx.lineJoin='round';ctx.lineWidth=(office?1.300:2)*d;ctx.strokeStyle=office?'rgba(90,209,197,.8)':OUT;ctx.stroke();
    ctx.fillStyle=office?AC.text:OUT;ctx.textAlign='center';ctx.textBaseline='middle';
    for(i=0;i<lines.length;i++)ctx.fillText(lines[i],bx+bw/2,by+5*d+lh*(i+.5));
  }
  if(!data&&(state==='play'||state==='dialog')){
    walkers.forEach(function(w){if(w.lineT>0){var bq=scr(w.x,w.y-24);balloon(w.line,bq[0],bq[1]);}});
    if(llama.askT>0){var aq=scr(llama.x+llama.dir*8*LS,llama.y-50*LS);balloon(llama.ask,aq[0],aq[1]);}
    if(level==='privacy'&&knit.lineT>0){var kq=scr(knit.x,knit.y-26);balloon(knit.line,kq[0],kq[1]);}
  }
}

/* ---------- Loop ---------- */
var last=0,jumpLabel='Jump';
function frame(ts){
  if(held){last=ts;requestAnimationFrame(frame);return;} /* under the page's cover on a phone: nothing moves, nothing is drawn */
  var dt=Math.min(0.05,(ts-last)/1000||0);last=ts;tAnim+=dt;
  if(state==='play'&&!paused){update(dt);$('clock').textContent=fmtClock(clock);saveT+=dt;if(saveT>3){saveT=0;saveGame();}}
  stepParts(dt);
  if(shake>0)shake=Math.max(0,shake-dt*34);
  if(inkaHop>0)inkaHop-=dt;
  if(toastT>0){toastT-=dt;if(toastT<=0)hush();}
  if(reduceMotion)flip=flipTo;else{flip+=(flipTo-flip)*Math.min(1,dt*9);if(Math.abs(flipTo-flip)<.004)flip=flipTo;}
  if((state==='play')!==nextShown){nextShown=state==='play';$('next').hidden=!nextShown;}
  var jl=player.fly?'Land':(player.z>0.500?'Fly':'Jump');if(jl!==jumpLabel){jumpLabel=jl;$('jump').textContent=jl;}
  var al=(state==='play'&&nearAct)?actWord(nearAct):'';if(al!==actLabel){actLabel=al;$('act').hidden=!al;if(al)$('act').textContent=al;}
  if(bellT>0)bellT=Math.max(0,bellT-dt*1.600);
  if(mouseT>0)mouseT=Math.max(0,mouseT-dt);
  if(clockT>0)clockT=Math.max(0,clockT-dt);
  if(phoneT>0)phoneT=Math.max(0,phoneT-dt);
  paintChips();camera(dt);draw();
  requestAnimationFrame(frame);
}
function start(lv,quiet){
  if(typeof lv!=='string'||!LEVELS[lv])lv=level;
  initAudio();stopSpeech();sdel(KEY_SAVE);
  var seen=sget(KEY_SEEN);if(!seen||typeof seen!=='object')seen={};
  buildDay(lv,drawPicks(lv,seen));
  SIX.forEach(function(id){var k=level+'.'+SITS[id].key;seen[k]=(seen[k]|0)+1;});sset(KEY_SEEN,seen);
  reset();overlay.hidden=true;$('ask').hidden=true;state='play';lastChip='';$('clock').textContent='09:00';canvas.focus();
  if(!quiet)say(LEVELS[level].hello||'That tiny thing in the teal overalls is you. Mind the stapler.');
  saveGame();
}
function bindStart(){
  var bs=card.querySelectorAll('[data-level]'),i;
  for(i=0;i<bs.length;i++)(function(b){b.addEventListener('click',function(){start(b.getAttribute('data-level'));});})(bs[i]);
}
var askMode='restart';
function askOpen(mode){
  askMode=mode;var all=mode==='reset';
  $('ask-title').textContent=all?'Reset everything?':'Restart the day?';
  $('ask-text').textContent=all?'This deletes the saved game, your last result and your badges, your sound, read aloud and pet settings and the record of which situations you have played from this browser, and takes you back to the start screen.'
    :'Everything you did today is lost, and the saved game is replaced by the new day.';
  $('ask-yes').textContent=all?'Reset':'Restart';
  paused=true;keys={};target=null;path=null;$('ask').hidden=false;$('ask-yes').focus();
}
function showStart(){
  card.innerHTML=START_HTML;bindStart();paintStart();paintReadBtns();
  overlay.hidden=false;card.scrollTop=0;lastChip='';$('clock').textContent='09:00';$('start').focus();
}
function resetAll(){
  stopSpeech();sdel(KEY_SAVE);sdel(KEY_LAST);sdel(KEY_SET);sdel(KEY_SEEN);stash={};memBadges=null;paintShelf();
  muted=false;readOn=false;petKey='';paintMute();paintRead();
  buildDay('privacy',{});reset();dialog=null;state='start';$('ask').hidden=true;hush();showStart();
}
function askClose(){
  $('ask').hidden=true;paused=false;
  if(overlay.hidden)canvas.focus();else{var b=card.querySelector('.opt')?card:card.querySelector('.primary');if(b)b.focus();}
}
$('restart').addEventListener('click',function(){
  if(state==='start')return;
  if(state==='end'){start();return;}
  askOpen('restart');
});
$('reset').addEventListener('click',function(){askOpen('reset');});
$('petbtn').addEventListener('click',function(){openPets();});
$('jump').addEventListener('click',function(){doJump();canvas.focus();});
$('act').addEventListener('click',function(){doAct();if(state==='play')canvas.focus();});
/* Holding the button is holding E: that is how the pencil gets sharpened on a phone. */
$('act').addEventListener('pointerdown',function(){actHeld=true;});
['pointerup','pointercancel'].forEach(function(ev){window.addEventListener(ev,function(){actHeld=false;});});
$('act').addEventListener('contextmenu',function(e){e.preventDefault();});
$('next').addEventListener('click',function(){goNext();if(state==='play')canvas.focus();});
$('inka-btn').addEventListener('click',function(){inkaFact();if(state==='play')canvas.focus();});
$('clock').addEventListener('click',function(){sfx.bike();var c=$('clock');c.classList.remove('ring');void c.offsetWidth;c.classList.add('ring');});
$('ask-yes').addEventListener('click',function(){if(askMode==='reset')resetAll();else start(level);});
$('ask-no').addEventListener('click',askClose);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')saveGame();});
window.addEventListener('pagehide',function(){saveGame();stopSpeech();});
if(!TIMED)tasksEl.classList.add('list');
var START_HTML=card.innerHTML;
(function(){
  var st=sget(KEY_SET);
  if(st){muted=!!st.muted;readOn=!!st.read&&!!TTS.synth;if(typeof st.pet==='string'&&PETS.hasOwnProperty(st.pet))petKey=st.pet;}
  paintMute();paintRead();paintStart();
})();
bindStart();
window.addEventListener('resize',function(){resize();shelfFit();footLift();});
if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas.parentNode);
buildDay('privacy',{});reset();resize();paintShelf();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(shelfFit); /* the help is measured again in its own font */
requestAnimationFrame(frame);

/* Test hook: plays a whole day by rule, without the running. Not used by the page itself. */
window.officeDay={
  day:function(lv,pk){buildDay(lv,pk||{});reset();overlay.hidden=true;state='play';lastChip='';return {level:level,picks:picks,six:SIX.map(function(id){return SITS[id].key;})};},
  sim:function(mode,lv,pk){
    start(lv);if(pk){buildDay(lv||level,pk);reset();overlay.hidden=true;state='play';}
    function run(id){
      if(!active.some(function(a){return a.id===id;}))spawn(id);
      if(mode==='timeout')timeoutSit(id);
      else{openDialog(id);var want=mode==='good'?'good':'bad';choose(SITS[id].options.map(function(o){return o.grade;}).indexOf(want));}
      closeDialog();
    }
    ORDER.forEach(function(id){run(id);if(active.some(function(a){return a.id==='breach';}))run('breach');});
    var v=verdict();
    return {state:state,level:v.level,score:v.score,complaints:v.complaints,sum:v.sum,meters:meters,log:log.map(function(l){return l.id+':'+l.grade;})};
  },
  visitor:function(n){if(n!=null){phishPlan=[0,0];phishDone=n;phishCool=0;visitor=null;}return visitor&&{id:visitor.id,state:visitor.state,x:Math.round(visitor.x),y:Math.round(visitor.y),done:phishDone};},
  save:saveGame,resume:resume,hint:showHint,act:doAct,misc:function(){return {coffee:coffee,caf:+caf.toFixed(1),rings:rings,near:nearAct&&nearAct.id,advice:adviceCount(),clicks:clicks,planesT:+planesT.toFixed(1),bites:bites,masked:masked,clip0:[Math.round(clips[0].x),Math.round(clips[0].y)]};},jump:doJump,air:function(){return {z:Math.round(player.z),fly:player.fly,fuel:+player.fuel.toFixed(2),x:Math.round(player.x),y:Math.round(player.y),drift:player.drift};},lines:function(){return cardLines().map(function(l){return (l.who||'narr')+': '+l.text;});},
  peek:function(){return {state:state,clock:clock,flip:flip,paused:paused,held:held,phone:onPhone,filled:filled,t:+playT.toFixed(2),hints:hints,busy:TTS.busy,active:active.map(function(a){return a.id+(a.seen?'*':'');}),x:player.x,y:player.y};},
  jump:function(id){var t=SITS[id].time;queue=queue.filter(function(q){return q.time>=t;});clock=t;},
  place:function(c,r){player.x=(c+.5)*T;player.y=(r+.5)*T;},
  fact:inkaFact,ring:function(w){if(w==='clock')ringClock();else if(w==='deskphone')ringPhone();else ringMobile();return {bikes:bikes,phone:phoneRings,mobile:mobRings};},
  sharp:function(hold){if(hold==null)return {pencil:+pencil.toFixed(3),on:sharp.on,x:Math.round(sharp.x),idle:+idleSharp.toFixed(1),rolling:!!roll,drop:+dropT.toFixed(2),solid:[15,16,17,18].map(function(c){return solid[8*COLS+c];})};actHeld=!!hold;return actHeld;},
  trail:function(){return trail.length;},
  portal:function(to){usePortal(to);return {level:level,log:log.length,waiting:Object.keys(stash).sort(),pet:petOf().name,x:Math.round(player.x),y:Math.round(player.y)};},
  travel:function(){openTravel();return [].map.call(card.querySelectorAll('.opt'),function(b){return b.lastChild.textContent;});},
  again:function(cmd,arg){ /* a second try: start (from the card on screen or from the day's end), pick a grade, next, back */
    if(cmd==='start'){if(state==='end')startRedo(redoLeft().map(function(l){return l.id;}),'end');else if(dialog&&dialog.done&&dialog.id)startRedo([dialog.id],'card');}
    else if(cmd==='pick'&&redo&&!redo.done)redoChoose(SITS[redo.id].options.map(function(o){return o.grade;}).indexOf(arg));
    else if(cmd==='next')redoNext();
    else if(cmd==='back')redoBack();
    else if(cmd==='hint')redoHint();
    return {on:!!redo,id:redo&&redo.id,done:!!(redo&&redo.done),at:redo?redo.at:-1,n:redo?redo.list.length:0,from:redo&&redo.from,state:state,
      left:redoLeft().map(function(l){return l.id;}),log:log.map(function(l){return l.id+':'+l.grade+(l.again?'>'+l.again:'');}),
      meters:[Math.round(meters.trust),Math.round(meters.risk),Math.round(meters.att)],complaints:complaintList().length,hints:hints,level:verdict().level};},
  pick:function(g){if(!dialog||dialog.done||!dialog.id)return -1;var i=SITS[dialog.id].options.map(function(o){return o.grade;}).indexOf(g);choose(i);return i;},
  finish:function(){ /* the rest of the day in play, decided well */
    function run(id){if(log.some(function(l){return l.id===id;}))return;if(!active.some(function(a){return a.id===id;}))spawn(id);openDialog(id);choose(SITS[id].options.map(function(o){return o.grade;}).indexOf('good'));closeDialog();}
    ORDER.forEach(function(id){run(id);if(active.some(function(a){return a.id==='breach';}))run('breach');});
    return {state:state,level:level,log:log.length};},
  life:function(cmd,arg){ /* the colleagues, the knitter and the lambs */
    if(cmd==='walker'){var nw=spawnWalker();if(nw&&arg){nw.x=arg[0];nw.y=arg[1];nw.tx=arg[0];nw.ty=arg[1];nw.pts=null;nw.pause=arg[2]||40;nw.greet=arg[3]||0;}}
    else if(cmd==='clear'){walkers=[];walkCool=999;}
    else if(cmd==='wool'){knit.woolT=0;}
    else if(cmd==='chat'){chatWalker();}
    return {walkers:walkers.map(function(w){return {x:Math.round(w.x),y:Math.round(w.y),state:w.state,line:w.lineT>0?w.line:'',asked:w.asked,pet:w.pet};}),
      knit:{state:knit.state,wool:knit.wool,tufts:knit.tufts.length,made:knit.made.slice(),worn:knit.worn.slice(),x:Math.round(knit.x),y:Math.round(knit.y),line:knit.lineT>0?knit.line:''},
      lambs:lambs.length,ask:llama.askT>0?llama.ask:'',done:doneCount(),near:nearAct&&nearAct.id};},
  some:function(n){ /* decides the next n open situations well, and says how many are done */
    var c=0;ORDER.forEach(function(id){if(c>=n||id==='inspect'||log.some(function(l){return l.id===id;}))return;if(!active.some(function(a){return a.id===id;}))spawn(id);openDialog(id);choose(SITS[id].options.map(function(o){return o.grade;}).indexOf('good'));closeDialog();c++;});
    return doneCount();},
  rain:function(){return {kick:+RAIN.kick.toFixed(2),fx:+RAIN.fx.toFixed(2),ready:!!RAIN.cv,cells:RAIN.cols*RAIN.rows,figure:RAIN.kick>0?RAIN_FIG[0].join('').split('X').length-1:0};},
  keys:function(){return {level:level,kind:level==='cyber'?'digits':(level==='ai'?'nodes':'mosaic'),kick:+RAIN.kick.toFixed(2),fx:+RAIN.fx.toFixed(2),ph:+keysPh.toFixed(2),said:keysSaid,frame:figFrame()};},
  view:function(){return {s:view.s,ox:view.ox,oy:view.oy,dpr:view.dpr};},
  badges:function(){var b=badgesNow(),m=shelfEl.querySelectorAll('.medal'),i,cls=[],txt=[];for(i=0;i<m.length;i++){cls.push(m[i].className);txt.push(m[i].title);}
    return {have:b,shown:cls,text:txt,hidden:shelfEl.hidden,w:shelfEl.offsetWidth,room:hintEl.style.getPropertyValue('--shelf')};},
  fire:function(cmd){if(cmd==='go'&&fireReady()){var bi=nearestBurn(1e9);if(bi>=0)startFire(bi);}return fire?{i:fire.i,u:+(fire.t-fire.fly).toFixed(2),flame:+flameLevel().toFixed(2),up:+sprinklerUp().toFixed(2)}:null;},
  next:function(){goNext();return auto&&auto.id;},auto:function(){return auto&&auto.id;},
  where:function(){return {level:level,log:log.length,waiting:Object.keys(stash).sort(),pet:petOf().name,face:footFace};},
  chips:function(){return [tasksEl.offsetTop+tasksEl.offsetHeight,tasksEl.offsetLeft+tasksEl.offsetWidth];},
  pet:function(cmd){ /* without a command: who is there. 'open': the card. A key of PETS, or '': choose */
    if(cmd==='open')openPets();else if(typeof cmd==='string')setPet(cmd,true);
    var b=card.querySelectorAll('.opts.pets .opt'),i,ls=[];for(i=0;i<b.length;i++)ls.push(b[i].textContent);
    return {key:petKey,kind:petKind(),name:petOf().name,face:footFace,choices:petChoices(),card:!!(dialog&&dialog.pets),lines:ls,small:lambs.length};},
  pets:function(){return PETS;},
  llama:function(cmd){if(cmd==='pet')petLlama();else if(cmd==='fact')llamaSay(nextLlamaFact());return {x:Math.round(llama.x),y:Math.round(llama.y),d:Math.round(Math.hypot(player.x-llama.x,player.y-llama.y)),pets:llama.pets,talk:+llama.talk.toFixed(1),free:freeTile(Math.floor(llama.x/T),Math.floor(llama.y/T)),face:footFace,all:LLAMA.facts};},
  facts:function(){var o={};Object.keys(SITS).forEach(function(k){o[k]=SITS[k].fact||'';});return o;}
};
})();
