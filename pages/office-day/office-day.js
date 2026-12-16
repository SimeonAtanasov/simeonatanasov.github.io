(function(){
'use strict';

/* ---------- Content. Every rule and figure comes from the fines study guide (3,461 fines, GDPR Enforcement Tracker list of 3 December 2026),
   Practical Privacy, Practical AI Act Advice or, where a card's src says so, one of the three digests.
   Inka's quips are jokes, not rules; her hints only ask questions. Each desk object (slot) holds several situations; a day draws one per slot. ---------- */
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
    hint:"Could you list, right now, every AI system this company uses?",
    expert:"Answer on time and in full. The inventory is the backbone: which systems, what for, who oversees them, which documents you hold from the provider.",
    manager:"Whatever we send goes out under my name. Make sure every line of it is true."}
}
};
/* The visitor: once or twice a day somebody walks up with a message that is not what it says. Shared by both desks. */
var PHISH={
  call:"Somebody is walking over with a message for you. Very friendly. Hm.",
  rule:"Report phishing, suspicious links and suspicious logins at once through your organisation's incident-reporting channel. You do not need to be certain: when in doubt, report, and do not investigate alone.",
  stat:"The fines list does not count phishing as such. It counts what the attacker finds behind the click: 190 fines are for outside attacks that got in through a missing basic, such as an account with no second factor. Median fine EUR 49,000, and the share is growing: 2.8% of cases in 2019 to 2021, 9.7% in 2024 to 2026.",
  src:"Fines study guide, pattern 4.1. Practical Privacy, situations 5 and 16",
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
var GRADE_LABEL={good:"Handled",part:"Half fixed",bad:"Went wrong",missed:"Missed"};
/* Pacing. TIMED=false: a situation waits until the player walks up to it, nothing is ever missed, and the day clock
   moves with progress. With TIMED=true each situation gets a countdown again. */
var TIMED=false,LIMIT=24;
var NUDGES=["No rush. It is still waiting for you.","Take your time. Privacy problems are patient. Sadly.","Still there. Still blinking. Whenever you are ready.","Enjoy the desk. The paperwork is not going anywhere."];
var SIP_QUIPS=["That mug is four times your height. Respect.","Careful. At your size that is roughly forty espressos.","You are vibrating slightly. It suits you.","Last drops. Make them count."];
var MISSED_QUIP="Small legs. I know. Run anyway.";

/* A day: one situation drawn for every slot of the chosen desk. */
var level="privacy",picks={},SITS={},SIX=[],ORDER=[];
function npcName(who){return (who==="expert"&&LEVELS[level].expert)||(NPCS[who]?NPCS[who]["name"]:"")||"";}
function buildDay(lv,pk){
  if(typeof document!=="undefined"&&document.body)document.body.classList.toggle("ai",lv==="ai");
  var L=LEVELS[lv]||LEVELS.privacy;level=LEVELS[lv]?lv:"privacy";picks={};SITS={};SIX=[];
  L.slots.forEach(function(sl){
    var i=pk&&pk[sl.id]|0;if(i<0||i>=sl.vars.length)i=0;
    var v=sl.vars[i],s={},k;for(k in v)s[k]=v[k];
    s.prop=sl.prop;s.at=sl.at;s.who=v.who||sl.who;s.limit=LIMIT;
    picks[sl.id]=i;SITS[sl.id]=s;SIX.push(sl.id);
  });
  ORDER=SIX.concat(["inspect"]);
  var ph=(pk&&pk._p&&pk._p.length===2)?pk._p:[0,1];picks._p=[ph[0]|0,ph[1]|0];
  picks._p.forEach(function(pi,n){
    var q=PHISH.pool[pi]||PHISH.pool[0];
    SITS["phish"+(n+1)]={key:q.key,phish:true,who:"\""+q.claim+"\"",claim:q.claim,short:q.claim,dshort:"Unverified sender",pattern:"Phishing",median:0,title:q.title,
      call:PHISH.call,text:q.text,data:q.data,hint:q.hint,at:[10,7],limit:LIMIT,quip:PHISH.quip,rule:PHISH.rule,stat:PHISH.stat,src:PHISH.src,
      options:[
        {grade:"good",label:q.good,out:q.goodOut,fx:{trust:5,risk:-5}},
        {grade:"part",label:q.part||"Delete it and get on with your day.",out:q.partOut||PHISH.partOut,fx:{risk:5}},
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
  var n=PHISH.pool.length,a=Math.floor(Math.random()*n),b=(a+1+Math.floor(Math.random()*(n-1)))%n;pk._p=[a,b];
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
var visitor=null,phishPlan=[],phishDone=0,phishCool=0;
var playT=0,clips=[],kickT=0,planesT=0,pushes=0,bites=0,cookieT=0,mouseT=0,clicks=0,masked=false,maskSaid=false;

var INKA_SVG='<svg viewBox="0 0 54 62" width="100%" height="100%" aria-hidden="true"><ellipse cx="27" cy="58" rx="20" ry="3.500" fill="rgba(59,36,24,.25)"/><circle cx="27" cy="11" r="9" fill="#ef6a4c" stroke="#3b2418" stroke-width="3"/><rect x="22" y="18" width="10" height="9" fill="#b5482f" stroke="#3b2418" stroke-width="3"/><rect x="8" y="25" width="38" height="24" rx="8" fill="#f2b632" stroke="#3b2418" stroke-width="3"/><rect x="5" y="46" width="44" height="10" rx="4" fill="#2b2540" stroke="#3b2418" stroke-width="3"/><circle cx="20" cy="35" r="4.500" fill="#fff" stroke="#3b2418" stroke-width="2"/><circle cx="34" cy="35" r="4.500" fill="#fff" stroke="#3b2418" stroke-width="2"/><circle cx="21" cy="36" r="1.900" fill="#3b2418"/><circle cx="35" cy="36" r="1.900" fill="#3b2418"/><path d="M22 43q5 3 10 0" fill="none" stroke="#3b2418" stroke-width="2.200" stroke-linecap="round"/></svg>';
var FACES={
  expert:'<svg viewBox="0 0 54 62" width="100%" height="100%" aria-hidden="true"><path d="M6 60q0-18 21-18t21 18z" fill="#23232b" stroke="#3b2418" stroke-width="3" stroke-linejoin="round"/><path d="M16 45l5-9 6 9zM38 45l-5-9-6 9z" fill="#34343f" stroke="#3b2418" stroke-width="2.200" stroke-linejoin="round"/><path d="M19 40q8 5 16 0l2 5q-10 6-20 0z" fill="#ef6a4c" stroke="#3b2418" stroke-width="2.200" stroke-linejoin="round"/><path d="M35 44l9 10-6 2-6-9z" fill="#ef6a4c" stroke="#3b2418" stroke-width="2.200" stroke-linejoin="round"/><circle cx="27" cy="25" r="14" fill="#e9b98d" stroke="#3b2418" stroke-width="3"/><path d="M12 27q-3-19 15-19 13 0 15 11-6-5-13-4-4 9-12 9-1 5-5 3z" fill="#1d1b26" stroke="#3b2418" stroke-width="2.500" stroke-linejoin="round"/><path d="M20 10q-4 7-3 14" fill="none" stroke="#f4f1ea" stroke-width="2.600" stroke-linecap="round"/><circle cx="22.500" cy="28.500" r="4.300" fill="#2b2540" stroke="#3b2418" stroke-width="1.800"/><circle cx="33.500" cy="28.500" r="4.300" fill="#2b2540" stroke="#3b2418" stroke-width="1.800"/><path d="M26.800 28h2.400" stroke="#3b2418" stroke-width="1.800"/><path d="M20.800 27.200l2-1.400M31.800 27.200l2-1.400" stroke="#7fd6d0" stroke-width="1.300" stroke-linecap="round"/><path d="M24 35.500q4 1.500 8-1.500" fill="none" stroke="#3b2418" stroke-width="2" stroke-linecap="round"/></svg>',
  manager:'<svg viewBox="0 0 54 62" width="100%" height="100%" aria-hidden="true"><path d="M7 60q0-19 20-19t20 19z" fill="#2b3a67" stroke="#3b2418" stroke-width="3" stroke-linejoin="round"/><path d="M27 42l-4 5 4 12 4-12z" fill="#ef6a4c" stroke="#3b2418" stroke-width="2" stroke-linejoin="round"/><circle cx="27" cy="24" r="14" fill="#c9825b" stroke="#3b2418" stroke-width="3"/><path d="M13 23q0-14 14-14t14 14q-3-6-7-7-8 3-15 1-4 1-6 6z" fill="#2a1d14" stroke="#3b2418" stroke-width="2.500" stroke-linejoin="round"/><circle cx="21.500" cy="26" r="1.800" fill="#3b2418"/><circle cx="32.500" cy="26" r="1.800" fill="#3b2418"/><path d="M22 33h10" stroke="#3b2418" stroke-width="2.200" stroke-linecap="round"/></svg>'
};
function fillInka(root){var n=(root||document).querySelectorAll('[data-inka]');for(var i=0;i<n.length;i++)n[i].innerHTML=INKA_SVG;}
fillInka();

function reset(){
  clock=0;meters={trust:60,risk:25,att:10};flags={};active=[];log=[];parts=[];dialog=null;target=null;path=null;keys={};env=null;pending=null;
  queue=ORDER.map(function(id,i){return {id:id,time:10+i*60};});
  player={x:10.5*T,y:6.5*T,face:Math.PI/2,step:0,moving:false,z:0,vz:0,fly:false,fuel:1,drift:false,flew:false};
  flip=0;flipTo=0;$('flip').setAttribute('aria-pressed','false');shake=0;view.init=false;hints=0;paused=false;saveT=0;introT=0;quietT=0;advice={expert:{},manager:{}};visitor=null;phishDone=0;phishCool=5;phishPlan=[1+Math.floor(Math.random()*2)];if(Math.random()<.6)phishPlan.push(3+Math.floor(Math.random()*2));
  playT=0;coffee=5;caf=0;refillT=0;sips=0;bellT=0;rings=0;nearAct=null;planesT=0;pushes=0;bites=0;cookieT=0;mouseT=0;clicks=0;masked=false;maskSaid=false;
  clips=[[12.300,5.800,.5],[17.300,11.200,-.8],[4.300,8.300,1.200],[9.600,10.300,.2],[19.500,2.600,2.100],[15.500,6.900,-.3]].map(function(c){return {x:c[0]*T,y:c[1]*T,rot:c[2],vx:0,vy:0,vr:0};});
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
  sset(KEY_SAVE,{v:1,clock:clock,meters:meters,flags:fl,log:log,queue:queue.map(function(q){return q.id;}),active:act,
    level:level,picks:picks,px:player.x,py:player.y,face:player.face,aware:aw,env:!!env,hints:hints,advice:advice,phish:[phishPlan,phishDone+((dialog&&dialog.done&&visitor&&visitor.id===dialog.id)?1:0)],ended:ended,at:Date.now()});
}
function saveSettings(){sset(KEY_SET,{muted:muted,read:readOn});}
function resume(){
  var s=sget(KEY_SAVE);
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
  }catch(e){sdel(KEY_SAVE);start();return;}
  paintMeters();overlay.hidden=true;$('ask').hidden=true;lastChip='';$('clock').textContent=fmtClock(clock);state='play';
  if(s.ended){endDay();return;}
  canvas.focus();say('Welcome back. The clock waited for you. I would not count on that at work.');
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
    d.addEventListener('click',function(){sdel(KEY_SAVE);sdel(KEY_LAST);sdel(KEY_SET);sdel(KEY_SEEN);paintStart();$('start').focus();});row.appendChild(d);}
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
    if(n.classList.contains('final')){var f=[];each.call(n.children,function(c){f.push(c.textContent);});out.push({text:f.join(', ')+'.'});return;}
    if(n.classList.contains('log')){each.call(n.children,function(li){var h=li.querySelector('.head');out.push({text:h.children[0].textContent+': '+h.children[1].textContent+'.'});});return;}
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

/* ---------- Inside the site page: one button asks the page to give the game the whole window ---------- */
var fillBtn=$('fill'),filled=false;
function paintFill(){fillBtn.textContent=filled?'Small':'Full';fillBtn.setAttribute('aria-pressed',filled?'true':'false');fillBtn.title=filled?'Back to the page':'Fill the window';}
function sameOrigin(){return location.origin&&location.origin!=='null'?location.origin:'*';}
if(window.parent!==window){
  fillBtn.hidden=false;paintFill();
  fillBtn.addEventListener('click',function(){
    filled=!filled;paintFill();
    try{window.parent.postMessage({officeDay:filled?'fill':'small'},sameOrigin());}catch(e){}
    if(state==='play'&&!paused)canvas.focus();
  });
  window.addEventListener('message',function(e){
    if(e.source!==window.parent||(location.origin!=='null'&&e.origin!==location.origin)||!e.data)return;
    if(e.data.officeDay==='small'||e.data.officeDay==='fill'){filled=e.data.officeDay==='fill';paintFill();}
  });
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
  thud:function(){tone(110,.3,'sine',0,45);}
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
function say(text){footEl.textContent=text;hintEl.classList.add('talk');toastT=6;inkaHop=0.800;if(readOn&&state==='play')speakLines([{text:text,who:'inka'}]);}
function hush(){if(!hintEl.classList.contains('talk'))return;hintEl.classList.remove('talk');footEl.innerHTML=HINT_HTML;toastT=0;}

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
    return s.lead+'It asks about '+joined+'. It wants an answer, with evidence, by a set date.';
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
  if(readOn)speakLines([{text:SITS[dialog.id].hint,who:'inka'}]);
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
  var row=el('div','row'),c=el('button','primary','Back to the desk');c.type='button';c.addEventListener('click',leaveCard);row.style.marginTop='12px';row.appendChild(c);card.appendChild(row);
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

  card.innerHTML='';
  card.appendChild(el('div','eyebrow',s.who+', '+fmtClock(clock)));
  var h=el('h2',null,s.title);h.id='card-title';card.appendChild(h);
  var res=el('div','result');
  res.appendChild(el('span','grade '+grade,GRADE_LABEL[grade]));
  var p=el('p',null,out);p.style.margin='8px 0 0';res.appendChild(p);
  if(fxParts.length){var fx=el('div','fx');fxParts.forEach(function(f){fx.appendChild(el('span',f.cls,f.text));});res.appendChild(fx);}
  card.appendChild(res);
  var quip=grade==='missed'?MISSED_QUIP:(s.quip[grade]||s.quip.bad);
  card.appendChild(sayBlock(quip));
  var b1=el('div','block');b1.appendChild(el('strong',null,'The rule'));b1.appendChild(el('span',null,s.rule));card.appendChild(b1);
  var b2=el('div','block');b2.appendChild(el('strong',null,s.median?'On the fines list':'Where this comes from'));b2.appendChild(el('span',null,s.stat));card.appendChild(b2);
  card.appendChild(el('p','note',s.src+'.'));
  var c=el('button','primary',id==='inspect'?'See how the day ended':'Back to the desk');c.type='button';
  c.addEventListener('click',closeDialog);card.appendChild(c);
  addReadBtn();overlay.hidden=false;c.focus({preventScroll:true});card.scrollTop=0;
  saveGame();if(readOn)readCard();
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
    else if(d.grade!=='part')shake=12;
    if(d.planes)flyPlanes();
  }
  if(d.planes){flags.marketingSent=true;planesT=6;}
  if(d.breach)spawn('breach');
  if(visitor&&visitor.id===id){phishDone++;visitor.state='leaving';visitor.t=0;visitor.pts=null;visitor.happy=!!d.storm;if(d.storm)mailStorm();}
  saveGame();canvas.focus();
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
function endDay(){
  state='end';hush();var v=verdict();
  sdel(KEY_SAVE);sset(KEY_LAST,{desk:LEVELS[level].name,level:v.level,trust:Math.round(meters.trust),risk:Math.round(meters.risk),att:Math.round(meters.att),hints:hints,at:Date.now()});
  card.innerHTML='';
  card.appendChild(el('div','eyebrow','17:00, end of the day'));
  /* What the day's end says depends on the place (the AI Act knows no reprimand), on whether anything went wrong at all,
     and on what happened to the letter. */
  var office=level==='ai',clean=log.every(function(l){return l.grade==='good';}),
    insp=log.filter(function(l){return l.id==='inspect';})[0],ig=insp?insp.grade:'missed';
  var titles=office?{closed:'File closed',reprimand:'Findings and a date to fix them',fine:'A formal case is opened'}
    :{closed:'Case closed',reprimand:'Reprimand and an order to fix',fine:'A fine is on its way'};
  var texts={
    closed:clean?'The authority found nothing to act on. A quiet day like this is what good '+(office?'AI governance':'privacy work')+' looks like from the outside.'
      :'The authority closes the file without measures. Not everything went right today, but what went wrong was limited.',
    reprimand:(office?'No penalty this time.':'No fine this time.')+' The authority sets a date for the fixes and will check that they were made.',
    fine:v.silent?(v.complaints?'The authority opens a formal case. What decided it was the letter you did not answer, as much as the day itself.'
        :'The authority opens a formal case. The day gave it nothing to act on: what decided it was the letter you did not answer.')
      :ig==='part'?'The authority opens a formal case. Too much was left unfixed during the day, and part of your answer to its letter turned out to be wrong.'
      :'The authority opens a formal case. You answered its letter properly, but too much was left unfixed during the day.'
  };
  var quips={closed:clean?'A spotless day. The machine that shrank you is being unplugged as we speak. Probably.'
      :'Closed. Not spotless, but closed. I stamped it before anyone could look again.',
    reprimand:'Not a disaster. Not a triumph. I have stamped "could do better" on your forehead. It will wash off.',
    fine:office?'Well. On the bright side, you are very small, so the case file looks enormous from every angle.'
      :'Well. On the bright side, you are very small, so the fine looks enormous from every angle.'};
  var h=el('h2','verdict '+v.level,titles[v.level]);h.id='card-title';card.appendChild(h);
  card.appendChild(el('p',null,texts[v.level]));
  card.appendChild(sayBlock(quips[v.level]));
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
  var ul=el('ul','log');
  log.forEach(function(l){
    var s=SITS[l.id],li=el('li'),head=el('div','head');
    head.appendChild(el('span',null,s.title));head.appendChild(el('span','grade '+l.grade,GRADE_LABEL[l.grade]));
    if(l.hint)head.appendChild(el('span','tag','hint used'));
    li.appendChild(head);li.appendChild(el('div',null,s.rule));li.appendChild(el('div','note',s.src+'.'));
    ul.appendChild(li);
  });
  card.appendChild(ul);
  var row=el('div','row');
  var again=el('button','primary','Play the day again');again.type='button';again.addEventListener('click',function(){start(level);});row.appendChild(again);
  var other=level==='ai'?'privacy':'ai',ob=el('button','ghost','Switch to the '+LEVELS[other].name);ob.type='button';ob.addEventListener('click',function(){start(other);});row.appendChild(ob);
  var a=el('a',null,LEVELS[level].link[0]);a.href=LEVELS[level].link[1];row.appendChild(a);
  card.appendChild(row);
  addReadBtn();overlay.hidden=false;again.focus({preventScroll:true});card.scrollTop=0;
  if(readOn)readCard();
}

/* ---------- Input ---------- */
var KEYMAP={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r',W:'u',S:'d',A:'l',D:'r'};
window.addEventListener('keydown',function(e){
  if(paused){if(e.key==='Escape')askClose();return;}
  if(state==='dialog'&&dialog&&!dialog.done&&e.key==='Escape'){leaveCard();e.preventDefault();return;}
  if(state==='dialog'&&dialog&&dialog.npc&&/^[1-9]$/.test(e.key)){var nb=card.querySelectorAll('.opt')[+e.key-1];if(nb)nb.click();e.preventDefault();return;}
  if(state==='dialog'&&dialog&&dialog.id&&!dialog.done&&(e.key==='1'||e.key==='2'||e.key==='3')){choose(+e.key-1);e.preventDefault();return;}
  if(state==='dialog'&&dialog&&!dialog.done&&(e.key==='h'||e.key==='H')){showHint();e.preventDefault();return;}
  if(state!=='play')return;
  if(e.key==='f'||e.key==='F'){if(!e.repeat)toggleFlip();e.preventDefault();return;}
  if(e.key==='e'||e.key==='E'){if(!e.repeat)doAct();e.preventDefault();return;}
  if(e.key===' '){if(document.activeElement.tagName!=='BUTTON'){if(!e.repeat)doJump();e.preventDefault();}return;}
  var k=KEYMAP[e.key];if(k){keys[k]=true;target=null;e.preventDefault();}
});
window.addEventListener('keyup',function(e){var k=KEYMAP[e.key];if(k)keys[k]=false;});
window.addEventListener('blur',function(){keys={};});
var pointerDown=false;
function toWorld(e){
  var r=canvas.getBoundingClientRect();
  return {x:((e.clientX-r.left)*view.dpr-view.ox)/view.s,y:((e.clientY-r.top)*view.dpr-view.oy)/view.s};
}
canvas.addEventListener('pointerdown',function(e){if(state!=='play'||paused)return;pointerDown=true;target=toWorld(e);try{canvas.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();});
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
  if(player.fly){player.fly=false;player.vz=0;sfx.flop();return;}
  if(player.z<=0.500&&!player.drift){player.vz=280;player.z=1;sfx.jump();return;}
  if(player.fuel>0.200){
    player.fly=true;sfx.flip();
    if(!player.flew){player.flew=true;say('A paper plane. Of course. Hold on to something.');}
  }
}
function air(dt){
  var wasDrift=player.drift;player.drift=false;
  if(player.fly){
    player.fuel-=dt/6;player.z+=(46-player.z)*Math.min(1,dt*9);player.vz=0;
    if(player.fuel<=0){player.fuel=0;player.fly=false;}
  }else if(player.z>0){
    if(player.z<=8&&blocked(player.x,player.y)){ /* coming down on top of something: slide off to the nearest free spot */
      player.z=8;player.vz=0;
      if(!wasDrift&&Math.floor(player.x/T)===6&&Math.floor(player.y/T)===1)ringBell();
      if(!wasDrift&&Math.floor(player.x/T)===20&&(Math.floor(player.y/T)===4||Math.floor(player.y/T)===5))clickMouse();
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
  air(dt);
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
  var sp=(player.fly?320:200)*(caf>0?1.400:1)*dt,moved=false,nx=player.x+vx*sp,ny=player.y+vy*sp,wx=null,wy=null;
  /* off one edge of the desk, back in on the opposite side */
  if(nx<EDGE.x0&&vx<0)wx=EDGE.x1;else if(nx>EDGE.x1&&vx>0)wx=EDGE.x0;
  if(ny<EDGE.y0&&vy<0)wy=EDGE.y1;else if(ny>EDGE.y1&&vy>0)wy=EDGE.y0;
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
  sfx.spawn();say(PHISH.call);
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
  if(reduceMotion)return;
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
  {id:'cookie',x:21.200*T,y:7.200*T,r:38,label:'Eat'}
];
function findAct(){
  if(player.z>3||player.fly)return null;
  var best=null,bd=1e9;
  ACTS.forEach(function(a){
    if(a.id==='cookie'&&bites>=3)return;
    var d=Math.hypot(player.x-a.x,player.y-a.y);if(d<a.r&&d/a.r<bd){bd=d/a.r;best=a;}
  });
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
function clickMouse(){
  clicks++;mouseT=.22;sfx.click();
  if(clicks===1)say('Click. Somewhere, a very large cursor just moved.');
}
function pushPlanes(){
  if(planesT>0)return;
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
  else if(a.id==='ramp')pushPlanes();else if(a.id==='cookie')eatCookie();else openNpc(a.id);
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
  }
}

/* ---------- Update ---------- */
var lastKey=-1;
function keyClicks(){
  var c=Math.floor((player.x-DECK.x)/T),r=Math.floor((player.y-DECK.y)/T);
  var k=(player.z<3&&c>=0&&c<DECK.cols&&r>=0&&r<DECK.rows)?r*DECK.cols+c:-1;
  if(k!==lastKey){lastKey=k;if(k>=0)sfx.key(k);}
}
function update(dt){
  playT+=dt;move(dt);keyClicks();
  if(caf>0){caf-=dt;if(!reduceMotion&&Math.random()<dt*9)parts.push({k:'conf',x:player.x+(Math.random()-.5)*22,y:player.y-player.z*.9-12,vx:(Math.random()-.5)*40,vy:-50,life:.5,max:.5,size:3,col:'#f2b632',rot:0,vr:8});}
  if(coffee<5){refillT+=dt;if(refillT>30){coffee=5;refillT=0;}}
  nearAct=findAct();stepClips(dt);stepVisitor(dt);
  if(state!=='play')return;
  if(planesT>0)planesT-=dt;
  if(cookieT>0){cookieT-=dt;if(cookieT<=0)bites=0;}
  masked=inCameraView();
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
    if(w.wait>=(w.nudge||35)){w.nudge=(w.nudge||35)+50;say(active.some(function(q){return q.id==='breach';})?'The alarm clock is the one thing on this desk that will not wait.':NUDGES[Math.floor(w.wait/50)%NUDGES.length]);}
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
    if(isActive('inspect'))list.push('ULetter from the authority');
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
function ff(){return (level==='ai'&&MODE==='desk')?'"Segoe UI Variable Display","Segoe UI",system-ui,-apple-system,"Helvetica Neue",Roboto,sans-serif':'"Baloo 2",ui-rounded,system-ui,sans-serif';}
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
      ctx.save();ctx.translate(5,d+(o.sh||5)*1.200);build();ctx.fillStyle=AI?'rgba(0,0,0,.3)':'rgba(70,35,10,.24)';ctx.fill();ctx.restore();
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
  ctx.fillStyle=MODE==='desk'?(level==='ai'?'#090d18':'#24160f'):'#0a0720';ctx.fillRect(0,0,view.cw,view.ch);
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
  if(MODE==='desk'){ctx.fillStyle=AI?(on?'rgba(255,138,143,.12)':'rgba(126,166,255,.08)'):(on?'rgba(239,106,76,.2)':'rgba(255,255,255,.16)');ctx.fill();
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
  var blink=on&&(reduceMotion||Math.sin(tAnim*10)>0);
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
    txt('To:',x+20,y+25,12,OUT,'left');
    for(var i=0;i<26;i++){ctx.fillStyle=on?(i%3?'#f2b632':'#ef6a4c'):'#d9d2c2';ctx.fillRect(x+44+(i%13)*17,y+19+Math.floor(i/13)*11,14,7);}
    ctx.fillStyle='#c9c1b0';ctx.fillRect(x+20,y+48,200,5);ctx.fillRect(x+20,y+60,150,5);
    if(on&&SITS.email.key==='toline')txt('240',x+252,y+62,16,'#ef6a4c');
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
  ctx.save();ctx.translate(cx,cy);if(a&&!reduceMotion)ctx.rotate(Math.sin(tAnim*34)*.07);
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
function drawPencil(){
  NEON='#3df2ff';var x=15*T,y=8*T;
  S(R(x+22,y+13,132,22,3),'#f2b632');S(R(x+4,y+13,18,22,6),'#ff9ec2');S(R(x+20,y+13,10,22,1),'#8f9aa3',{flat:1,lw:2,deskOnly:1});
  S(P([x+154,y+13,x+186,y+24,x+154,y+35]),'#f3d9b0');S(P([x+176,y+20.500,x+186,y+24,x+176,y+27.500]),'#2b2540',{flat:1,noline:1,deskOnly:1});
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
    else if(p.k==='ring'){ctx.strokeStyle=MODE==='desk'?'rgba(242,182,50,'+f+')':'rgba(61,242,255,'+f+')';ctx.lineWidth=4*f+1;ctx.beginPath();ctx.arc(p.x,p.y,26+(1-f)*60,0,7);ctx.stroke();}
    else if(p.k==='plane'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(Math.atan2(p.vy,p.vx));NEON='#ff4fd8';S(P([-14,-9,16,0,-14,9,-8,0]),'#fff',{sh:8,lw:2,d:0});ctx.restore();}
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
  ctx.font='700 13px ui-monospace,Consolas,monospace';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle=AC.teal;ctx.fillText('>',x+14,y+36);
  for(i=0;i<22;i++){ctx.globalAlpha=on?.85:.3;ctx.fillStyle=on?(i%3?AC.amber:AC.coral):AC.dim;ctx.fillRect(x+30+(i%11)*17,y+31+Math.floor(i/11)*11,13,6);}ctx.globalAlpha=1;
  bar(x+14,y+62,190,3.500,AC.dim,.55);bar(x+14,y+73,140,3.500,AC.dim,.55);
  if(!reduceMotion&&Math.sin(tAnim*4)>0){ctx.fillStyle=AC.teal;ctx.fillRect(x+160,y+70,6,9);}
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
function aiStylus(){
  var x=15*T,y=8*T;
  G(R(x+4,y+15,152,18,9),AC.blue);
  bar(x+16,y+22,60,3.500,AC.dim,.6);bar(x+118,y+18,3,12,AC.teal,.8);bar(x+126,y+18,3,12,AC.teal,.8);
  G(P([x+154,y+15,x+186,y+24,x+154,y+33]),AC.teal,{flat:1});
  lamp(x+184,y+24,2.800,AC.teal,true);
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
function drawScene(){
  AI=MODE==='desk'&&level==='ai';HOLO=false;OUT=AI?'#141b30':'#3b2418';
  if(AI){
    drawGround();drawCone();aiFlat();HOLO=true;drawAftermath();HOLO=false;
    aiPlant();aiConsole();aiChat();aiWorkspace();aiPuck();aiLens();aiCup();HOLO=false;aiStylus();aiRanking();aiBlade();aiQueue();aiRing();aiPacket();aiBeacon();
    drawInka();drawStamps();drawNpcs();drawVisitor();drawMarkers();drawPlayer();
    HOLO=true;drawParts();HOLO=false;aiFern();
    return;
  }
  drawGround();drawCone();drawFlat();drawAftermath();
  drawPlantPot();drawIntercom();drawPhone();drawLaptop();drawMouse();drawCameraProp();drawMug();drawPencil();drawTablet();drawStapler();drawRamp();drawClock();drawEnvelope();drawBell();drawInka();drawStamps();drawNpcs();drawVisitor();
  drawMarkers();drawPlayer();drawParts();drawLeaves();
}
function resize(){
  var r=canvas.parentNode.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
  view.dpr=dpr;view.cw=Math.max(1,Math.round(r.width*dpr));view.ch=Math.max(1,Math.round(r.height*dpr));
  canvas.width=view.cw;canvas.height=view.ch;view.init=false;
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
  AI=false;HOLO=false;OUT='#3b2418';var office=level==='ai'&&flipTo!==1;
  ctx.setTransform(1,0,0,1,0,0);
  var d=view.dpr,data=flipTo===1;
  function scr(x,y){return [x*view.s+view.ox,y*view.s+view.oy];}
  function pill(text,x,y){
    ctx.font=(office?'600 ':'800 ')+(13*d)+'px '+ff();
    var w=ctx.measureText(text).width+16*d,h=22*d;
    x=Math.max(5*d,Math.min(view.cw-w-5*d,x-w/2));y=Math.max(5*d,y-h);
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
      var near=nearAct===a,name=npcName(a.id);
      if(!name&&!near)return;
      var q=scr(a.x,a.y-(name?34:(a.id==='mug'?52:36)));
      pill(near?(name?'E: ask the '+lowerFirst(name):'E: '+a.label.toLowerCase()+(a.id==='ramp'?' the planes':'')):name,q[0],q[1]);
    });
  }
  if(visitor&&(state==='play'||state==='dialog')){var vq=scr(visitor.x,visitor.y-34);pill(data?'Unverified sender':SITS[visitor.id].claim,vq[0],vq[1]);}
  if(state==='play'&&playT<6&&player){var pp=scr(player.x,player.y-22);pill('You',pp[0],pp[1]);}
}

/* ---------- Loop ---------- */
var last=0,jumpLabel='Jump';
function frame(ts){
  var dt=Math.min(0.05,(ts-last)/1000||0);last=ts;tAnim+=dt;
  if(state==='play'&&!paused){update(dt);$('clock').textContent=fmtClock(clock);saveT+=dt;if(saveT>3){saveT=0;saveGame();}}
  stepParts(dt);
  if(shake>0)shake=Math.max(0,shake-dt*34);
  if(inkaHop>0)inkaHop-=dt;
  if(toastT>0){toastT-=dt;if(toastT<=0)hush();}
  if(reduceMotion)flip=flipTo;else{flip+=(flipTo-flip)*Math.min(1,dt*9);if(Math.abs(flipTo-flip)<.004)flip=flipTo;}
  var jl=player.fly?'Land':(player.z>0.500?'Fly':'Jump');if(jl!==jumpLabel){jumpLabel=jl;$('jump').textContent=jl;}
  var al=(state==='play'&&nearAct)?nearAct.label:'';if(al!==actLabel){actLabel=al;$('act').hidden=!al;if(al)$('act').textContent=al;}
  if(bellT>0)bellT=Math.max(0,bellT-dt*1.600);
  if(mouseT>0)mouseT=Math.max(0,mouseT-dt);
  paintChips();camera(dt);draw();
  requestAnimationFrame(frame);
}
function start(lv){
  if(typeof lv!=='string'||!LEVELS[lv])lv=level;
  initAudio();stopSpeech();sdel(KEY_SAVE);
  var seen=sget(KEY_SEEN);if(!seen||typeof seen!=='object')seen={};
  buildDay(lv,drawPicks(lv,seen));
  SIX.forEach(function(id){var k=level+'.'+SITS[id].key;seen[k]=(seen[k]|0)+1;});sset(KEY_SEEN,seen);
  reset();overlay.hidden=true;$('ask').hidden=true;state='play';lastChip='';$('clock').textContent='09:00';canvas.focus();
  say('That tiny thing in the teal overalls is you. Mind the stapler.');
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
  $('ask-text').textContent=all?'This deletes the saved game, your last result, your sound and read aloud settings and the record of which situations you have played from this browser, and takes you back to the start screen.'
    :'Everything you did today is lost, and the saved game is replaced by the new day.';
  $('ask-yes').textContent=all?'Reset':'Restart';
  paused=true;keys={};target=null;path=null;$('ask').hidden=false;$('ask-yes').focus();
}
function showStart(){
  card.innerHTML=START_HTML;bindStart();paintStart();paintReadBtns();
  overlay.hidden=false;card.scrollTop=0;lastChip='';$('clock').textContent='09:00';$('start').focus();
}
function resetAll(){
  stopSpeech();sdel(KEY_SAVE);sdel(KEY_LAST);sdel(KEY_SET);sdel(KEY_SEEN);
  muted=false;readOn=false;paintMute();paintRead();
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
$('jump').addEventListener('click',function(){doJump();canvas.focus();});
$('act').addEventListener('click',function(){doAct();if(state==='play')canvas.focus();});
$('ask-yes').addEventListener('click',function(){if(askMode==='reset')resetAll();else start(level);});
$('ask-no').addEventListener('click',askClose);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')saveGame();});
window.addEventListener('pagehide',function(){saveGame();stopSpeech();});
if(!TIMED)tasksEl.classList.add('list');
var START_HTML=card.innerHTML;
(function(){
  var st=sget(KEY_SET);
  if(st){muted=!!st.muted;readOn=!!st.read&&!!TTS.synth;}
  paintMute();paintRead();paintStart();
})();
bindStart();
window.addEventListener('resize',resize);
if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas.parentNode);
buildDay('privacy',{});reset();resize();requestAnimationFrame(frame);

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
  peek:function(){return {state:state,clock:clock,flip:flip,paused:paused,hints:hints,busy:TTS.busy,active:active.map(function(a){return a.id+(a.seen?'*':'');}),x:player.x,y:player.y};},
  jump:function(id){var t=SITS[id].time;queue=queue.filter(function(q){return q.time>=t;});clock=t;},
  place:function(c,r){player.x=(c+.5)*T;player.y=(r+.5)*T;}
};
})();
