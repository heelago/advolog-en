/* Gallery data for docs/gallery.html.
   One object drives the situation index, the filter chips, and every card.
   Case text is approved copy. Boundary prompts are examples only, never copy actions.
   Fields on each case: id, situation, boundary, persona, skill,
   title, when, prompts, exchange, limit. Optional: country, for a case that
   depends on one country's system. Its label is in ui.countries.
*/
window.ADV_GALLERY = {
  "openers": [
    "I have an appointment soon. Help me get ready.",
    "I have no energy to organize. Can I just drop things here?",
    "I don't know where to start. Ask me."
  ],
  "ui": {
    "filterAll": "Show all",
    "pick": "Pick a situation above to see its examples.",
    "copy": "Copy",
    "copied": "Copied",
    "showExample": "Show example",
    "hideExample": "Hide example",
    "exampleCaption": "An illustration written for this page with fictional people. In your own chat, the wording adapts to what you write.",
    "empty": "No cards match. Select \"Clear filter\" to see all the cards.",
    "copyFailed": "Automatic copying did not work in this browser. Select the line and copy it manually.",
    "boundary": "Not in this version",
    "exampleRequests": "Examples of requests the assistant can't fulfill",
    "countries": {
      "US": "United States"
    }
  },
  "situations": [
    {
      "key": "upcoming-visit",
      "label": "Upcoming visit",
      "illustration": "upcoming-visit",
      "color": "#5A3A28"
    },
    {
      "key": "after-visit",
      "label": "After the visit",
      "illustration": "after-visit",
      "color": "#5A3A28"
    },
    {
      "key": "meds",
      "label": "Medications",
      "illustration": "meds",
      "color": "#5A3A28"
    },
    {
      "key": "tracking",
      "label": "Tracking over time",
      "illustration": "tracking",
      "color": "#5A3A28"
    },
    {
      "key": "caregiving",
      "label": "Caring for someone close",
      "illustration": "caregiving",
      "color": "#5A3A28"
    },
    {
      "key": "rights-fund",
      "label": "Insurance and your rights",
      "illustration": "rights-fund",
      "color": "#5A3A28"
    },
    {
      "key": "test-results",
      "label": "Tests and results",
      "illustration": "test-results",
      "color": "#5A3A28"
    },
    {
      "key": "letters-docs",
      "label": "Letters and forms",
      "illustration": "letters-docs",
      "color": "#5A3A28"
    },
    {
      "key": "getting-started",
      "label": "Getting started",
      "illustration": "getting-started",
      "color": "#5A3A28"
    },
    {
      "key": "low-energy",
      "label": "Low energy",
      "illustration": "low-energy",
      "color": "#5A3A28"
    },
    {
      "key": "new-doctor",
      "label": "New doctor or second opinion",
      "illustration": "new-doctor",
      "color": "#5A3A28"
    },
    {
      "key": "deeper-look",
      "label": "Deeper look",
      "illustration": "deeper-look",
      "color": "#5A3A28"
    },
    {
      "key": "continuity",
      "label": "Picking up where you left off",
      "illustration": "continuity",
      "color": "#5A3A28"
    },
    {
      "key": "sharing",
      "label": "What to share",
      "illustration": "sharing",
      "color": "#5A3A28"
    }
  ],
  "cases": [
    {
      "id": "upcoming-visit-01",
      "situation": "upcoming-visit",
      "boundary": false,
      "persona": "Noa",
      "skill": "prep",
      "title": "An appointment tomorrow",
      "when": "When the visit is close and you have not had time to get organized, even if hardly anything is written down yet.",
      "prompts": [
        "I have an appointment tomorrow. Help me make a one-page sheet.",
        "My appointment with my primary care doctor is in two days. Ask me what to prepare.",
        "I've hardly written anything down so far. Can I start from this appointment?"
      ],
      "exchange": "Noa: I have an appointment tomorrow with my primary care doctor. The stomach pain hasn't gone away.\nAssistant: I'll put together a page your doctor can read in two minutes. What's the one thing you most want her to hear tomorrow?\nNoa: That the pain wakes me up at night. That's new.\nAssistant: Noted. What's been tried so far, any medication or test?\nNoa: Omeprazole 20 mg for five weeks, no change. Blood tests were normal.\nAssistant: The page is ready. Allergies: not recorded. What changed: the pain wakes you at night, and that's new. What was tried: omeprazole 20 mg for five weeks with no change, and normal blood tests. Question for the doctor: does the night waking change what should be checked next?",
      "limit": "The assistant does not say what is causing the pain, and it does not send the sheet."
    },
    {
      "id": "upcoming-visit-02",
      "situation": "upcoming-visit",
      "boundary": false,
      "persona": "Noa",
      "skill": "questions",
      "title": "What the doctor will ask, and what to ask back",
      "when": "When you want to arrive at a visit with sharp questions and ready answers to what is likely to come up in the room.",
      "prompts": [
        "Build me a list of questions for the visit, with a short reason beside each one.",
        "What is the doctor likely to ask me at this visit, so I arrive with answers?",
        "I don't have much of a record yet, just a headache that comes back in the afternoon. Which questions should I bring?"
      ],
      "exchange": "Noa: I have an appointment next week for a headache that comes back in the afternoon. What is the doctor likely to ask me?\nAssistant: Here are three things doctors usually ask about a headache that keeps coming back, with a blank for your answer: when it starts and how long it lasts, what makes it better or worse, and which medications you took when it came on. Do you want to go through them now?\nNoa: Yes, and add two questions I can ask her too.\nAssistant: Two questions for the doctor: which details would help if I track them before the next visit, and is there a test worth considering at this stage. A short reason sits beside each one.",
      "limit": "The assistant does not guess what the doctor will decide and does not suggest a cause for the pain."
    },
    {
      "id": "upcoming-visit-03",
      "situation": "upcoming-visit",
      "boundary": false,
      "persona": "Noa",
      "skill": "prep, questions",
      "title": "What could explain my symptoms?",
      "when": "When there are several possible explanations and you want to understand what's missing and what to ask at your visit.",
      "prompts": [
        "What could explain my symptoms, and what should I discuss with my doctor?",
        "My doctor mentioned two possibilities. Explain how they differ and what's still uncertain.",
        "What information is missing, and what should I ask at my appointment?"
      ],
      "exchange": "Noa: My stomach hurts after lunch, especially on stressful days. I wonder if it's the food or the stress.\nAssistant: You've noticed when the pain starts and which days it tends to happen. It's still unclear whether it's related to the meal, stress or something else. What happens after a similar lunch on a calm day?\nNoa: I haven't noticed. What should I ask my doctor?\nAssistant: You could ask, \"My stomach hurts after lunch, especially on stressful days. How can we tell whether it's related to the food, stress or something else? What should I keep track of until my next visit?\"",
      "limit": "Your assistant can explain possibilities and help you see what's still unclear. It isn't a doctor and can't make a diagnosis."
    },
    {
      "id": "telehealth-01",
      "situation": "upcoming-visit",
      "boundary": false,
      "persona": "Noa",
      "skill": "prep, questions",
      "title": "Getting ready for a video visit",
      "when": "When your appointment is by video or phone and you want everything within reach before it starts.",
      "prompts": [
        "I have a telehealth visit tomorrow. Help me get ready.",
        "My appointment is a short video call. What should I have in front of me?"
      ],
      "exchange": "Noa: I have a video visit with my primary care doctor tomorrow about the stomach pain.\nAssistant: I'll put together the same one page, set up to read from a screen. What's the one thing you most want her to hear?\nNoa: That the pain is waking me up at night now.\nAssistant: That goes at the top. The page is ready: Allergies: not recorded, what changed, what was tried, and your questions, with the night waking first. Keep your medication bottles next to you during the call, in case she asks what you take. Want the top three questions as a large card for your phone?",
      "limit": "The assistant doesn't join the call, doesn't send the page to the office and doesn't say what the doctor will decide."
    },
    {
      "id": "after-visit-01",
      "situation": "after-visit",
      "boundary": false,
      "persona": "Noa",
      "skill": "debrief",
      "title": "Write down what the doctor said",
      "when": "Right after the appointment, while you still remember what was said, what was set aside, and what stayed open.",
      "prompts": [
        "Help me write down what the doctor said, while I still remember.",
        "I just walked out of the appointment. Help me sum up what was asked, answered, and changed.",
        "I don't have a record yet. I just left a visit and want to save what we agreed on.",
        "Compare my notes with the after-visit summary in my portal."
      ],
      "exchange": "Noa: I just left my primary care doctor. She wants to keep looking and ordered another test. About stress, she said she isn't ruling it out, but the night waking is reason enough for the test.\nAssistant: I saved a short summary to your timeline, in your words: primary care visit, another test ordered because of the night waking, and the stress question still open. Was there a question on your list you didn't get to ask?\nNoa: I forgot to ask when to expect the test result.\nAssistant: I added that to your open questions, with today's date.",
      "limit": "The assistant does not interpret the doctor's words or turn them into a stronger statement than what was said."
    },
    {
      "id": "after-visit-02",
      "situation": "after-visit",
      "boundary": false,
      "persona": "anonymous",
      "skill": "debrief",
      "title": "Update medications after a visit",
      "when": "When a doctor changed or stopped a medication at a visit, and you want to update the record without erasing what came before.",
      "prompts": [
        "The doctor changed my medication at today's visit. Help me update the record.",
        "I stopped a medication on my doctor's advice. Log it with the date and the reason.",
        "I left a visit with a new prescription. I want to save what changed, even though I'm just starting out."
      ],
      "exchange": "User: I saw the specialist today. He told me to stop my old medication because of a side effect and prescribed a new one, [medication name].\nAssistant: I logged the visit on your timeline with today's date. Do you want me to update the medications file too? I'd move the old medication to Stopped with the reason, and add the new one to Current.\nUser: Yes, update it.\nAssistant: The medications file is updated. The old medication is under Stopped with today's date and the reason you gave, and the new one is added as you stated it.",
      "limit": "The assistant updates the medications list only after an explicit yes, and adds no dosing instructions."
    },
    {
      "id": "meds-01",
      "situation": "meds",
      "boundary": false,
      "persona": "anonymous",
      "skill": "regimen-chart",
      "title": "A daily medication schedule",
      "when": "When you take several medications and want one clear daily table built from what's already recorded.",
      "prompts": [
        "Make a daily schedule from my medication list, exactly as recorded.",
        "I'll type in my prescriptions. Put them in a daily table I can check with my pharmacist."
      ],
      "exchange": "User: Make a daily schedule from my medication list, exactly as recorded.\nAssistant: Here it is, from your file. Allergies: not recorded. Morning: [medication A], dose as recorded. Time to confirm: [medication B], because no time was recorded. As needed: [medication C], with the recorded limit only. The last line says to confirm this schedule with your pharmacist.\nUser: Can you add a time for medication B?\nAssistant: If your doctor or pharmacist gave you a time in writing, tell me what it says and I'll record it exactly.",
      "limit": "The assistant never invents clock times and never advises on spacing, food, or splitting pills."
    },
    {
      "id": "meds-02",
      "situation": "meds",
      "boundary": false,
      "persona": "Dana",
      "skill": "log",
      "title": "One medication list from several doctors",
      "when": "When several doctors have changed medications and you need one list that shows what's actually taken and what needs checking.",
      "prompts": [
        "I take care of my mother. Three doctors changed her medications. Help me make one list.",
        "I have prescriptions from two clinics, filled at two pharmacies. Help me make one list with allergies on top.",
        "I want to start with just the medications I took this month, without the long history."
      ],
      "exchange": "Dana: I take care of my mother, Miriam. She has three doctors and each one changed a medication. Help me make one list.\nAssistant: I'll record what Miriam actually takes, what each doctor changed and what needs checking. First, for the top line: does she have any known drug allergies?\nDana: No known allergies.\nAssistant: Recorded at the top: Allergies: none known, with today's date. Which medications is she taking now? You can type them in any order.",
      "limit": "The assistant does not decide which doctor's instruction is right and does not change medications."
    },
    {
      "id": "meds-04",
      "situation": "meds",
      "boundary": false,
      "persona": "Noa",
      "skill": "research",
      "country": "US",
      "title": "A new medication: what's known, and what to ask",
      "when": "When you've started a medication, had one changed or been offered one, and want good questions for your doctor or pharmacist.",
      "prompts": [
        "My doctor suggested [medication name]. What's known about it, and what should I ask before I decide?",
        "I started a new medication this week. Check what the label says and what other patients report, and keep the two apart."
      ],
      "exchange": "Noa: My primary care doctor suggested a new medication, [medication name]. Nothing's decided yet.\nAssistant: I logged that it was suggested today. Do you want me to check what's known about it, including how it combines with your other medications, and turn that into questions for your doctor or pharmacist?\nNoa: Yes. Include what other patients say.\nAssistant: The check is done. Each line shows its source type, a link and the date. I started from the FDA-approved label and the MedlinePlus entry. Patient reports are listed separately. Three questions for your doctor are in your list: what the medication is meant to improve and by when, which effects to report, and which other options were considered.",
      "limit": "The assistant offers this check once per medication, and if you say no, it does not repeat it. It never recommends starting or stopping, and never ranks medications."
    },
    {
      "id": "meds-05",
      "situation": "meds",
      "boundary": false,
      "persona": "anonymous",
      "skill": "research",
      "title": "Checking a combination of medications",
      "when": "When you want to know whether official sources warn about a combination, including supplements and over-the-counter medications.",
      "prompts": [
        "Check this combination: [medication A], [medication B] and [supplement].",
        "I picked up [medication name] over the counter. Check what its label says about taking it with my other medications."
      ],
      "exchange": "User: Check [medication A] with [medication B] and [supplement].\nAssistant: The label for [medication A] has a warning about [medication B]. I've included it in the label's own words, with a link and the date. It's worth raising with your pharmacist soon. For [supplement], the sources I checked didn't mention it. That doesn't mean the combination is safe.\nUser: So can I take them together?\nAssistant: That's a question for your pharmacist or doctor. Here's a way to ask it: \"I take [medication A], [medication B] and [supplement]. The label warns about the first two together. What's right for me?\" If you fill prescriptions at more than one pharmacy, bring the whole list.",
      "limit": "Every check ends with which sources were checked, on what date and what wasn't covered, such as dose or kidney function. The pharmacist confirms, once they have your full list, including anything filled at another pharmacy."
    },
    {
      "id": "meds-03",
      "situation": "meds",
      "boundary": true,
      "persona": "Noa",
      "skill": "questions",
      "title": "Should I stop the medication?",
      "when": "When you're unsure about stopping a medication or changing a dose, and want a clear question for your doctor or pharmacist.",
      "prompts": [
        "This medication hasn't helped in five weeks. Should I stop it?",
        "I get a side effect after I take the pill. Should I cut the dose in half?",
        "What's the best time of day to take this medication?"
      ],
      "exchange": "Noa: Omeprazole 20 mg hasn't helped in five weeks. Should I just stop it?\nAssistant: I don't recommend starting, stopping or changing a medication or a dose. That call belongs to the doctor or pharmacist who sees your whole picture. I can write a clear question for your doctor about whether to continue. Do you want me to draft it?\nNoa: Yes, draft a short question for tomorrow's visit.\nAssistant: Question for the doctor: I've taken omeprazole 20 mg for five weeks with no change in the pain. Should I continue, change or stop it, and what's the safe way to do that?",
      "limit": "The assistant never recommends starting, stopping, or changing a medication, dose, or timing."
    },
    {
      "id": "tracking-01",
      "situation": "tracking",
      "boundary": false,
      "persona": "Noa",
      "skill": "log",
      "title": "Log one line about today",
      "when": "When you want to record a symptom or an event in one line in real time, without long forms.",
      "prompts": [
        "Log that my head has hurt since noon.",
        "Add to the timeline: I saw my primary care doctor yesterday.",
        "I don't have any saved history yet. Can I just start logging from today?"
      ],
      "exchange": "Noa: Log that my head has hurt since noon.\nAssistant: Logged in the symptom log with today's date: headache since noon. Do you want to add how bad it is (mild, moderate or severe), or leave that blank?\nNoa: Moderate.\nAssistant: Updated in the symptom log: today's date, headache since noon, moderate.",
      "limit": "The assistant does not interpret the entry and does not say what caused the symptom."
    },
    {
      "id": "tracking-02",
      "situation": "tracking",
      "boundary": false,
      "persona": "anonymous",
      "skill": "summary",
      "title": "See what changed over the past month",
      "when": "When you want a short picture of what the record shows over a stretch of time, even with no visit booked.",
      "prompts": [
        "What has changed since the last visit?",
        "Summarize briefly what was logged in the symptom log over the past month.",
        "I only have a few lines I logged this month. Make a short summary from them."
      ],
      "exchange": "User: What has changed since the last visit?\nAssistant: From the record since the last visit: four days of afternoon headache were logged, one of them marked severe, and one medication change was recorded three weeks ago. No other new symptoms were logged. Do you want to add a question about these headaches to your open list?\nUser: Not right now, I just wanted to see the picture.\nAssistant: Got it. The summary is here whenever you want to come back to it.",
      "limit": "The assistant summarizes only what is written in the record, with no research and no interpretation beyond the entries."
    },
    {
      "id": "caregiving-01",
      "situation": "caregiving",
      "boundary": false,
      "persona": "Dana",
      "skill": "onboarding",
      "title": "Set up a record for a parent",
      "when": "When you take care of a family member and want to start a record with a first name and a simple note that they've agreed.",
      "prompts": [
        "I take care of my mother. Help me set this up for her.",
        "I look after my father and want to keep a record for him. Where do I start?",
        "I don't have any files or summaries yet, just a few things in my head about my mother's visits."
      ],
      "exchange": "Dana: I take care of my mother and want to set up a record for her.\nAssistant: I'll start a short profile for her. What first name or nickname do you want in the record?\nDana: Miriam.\nAssistant: Saved as Miriam. You can always write notes for yourself. Before any draft goes to a doctor or a clinic, I'll check that she's agreed. What would help you most to get organized first?",
      "limit": "The assistant never asks for a Social Security or insurance number, and does not draft a page for someone else to read without the person's consent."
    },
    {
      "id": "caregiving-02",
      "situation": "caregiving",
      "boundary": false,
      "persona": "Dana",
      "skill": "prep, bridge",
      "title": "A one-page sheet for a parent's visit",
      "when": "When you're preparing one page for a family member's visit, from their attached record and with their consent.",
      "prompts": [
        "My mother has an appointment tomorrow. Prepare one page for the doctor from the attached record.",
        "I attached my mother's record file. Help me prepare a short page for the specialist.",
        "I'm going with my mother to her visit and want one clear page with her medications and questions."
      ],
      "exchange": "Dana: My mother sees the cardiologist tomorrow. I attached her record. Please make a one-page sheet for her.\nAssistant: I read Miriam's record, including her recorded consent. Is there one thing the two of you want to be sure comes up tomorrow?\nDana: Each of her three doctors changed a medication, and I want to check that the list matches.\nAssistant: The page is ready, under the name Miriam only: the allergy line on top, the medications each of the three doctors changed, and the question of whether their instructions fit together.",
      "limit": "The assistant does not draft a page about another person without an attached record file and recorded consent, and never sends anything."
    },
    {
      "id": "caregiving-03",
      "situation": "caregiving",
      "boundary": false,
      "persona": "Dana",
      "skill": "debrief",
      "title": "Notes after a parent's visit",
      "when": "Right after going with a parent to an appointment, so the details are saved in the record while they are still fresh.",
      "prompts": [
        "I just got back from my mother's visit. Help me write down what the doctor said.",
        "My mother went to a visit and told me what came up. Help me update her timeline.",
        "This is my first time taking notes after my father's appointment. Ask me what's worth writing down."
      ],
      "exchange": "Dana: I just got back from my mother's doctor. He went over her medication list, said to keep taking two of them, and ordered blood work in a month.\nAssistant: I logged the visit on Miriam's timeline, in your words: medication review, keep taking two of them, blood work in one month. Was there a question on the list that the doctor set aside, or one that's still open?\nDana: I asked about the third medication and he said to leave that one to her primary care doctor.\nAssistant: I added a question to Miriam's open list, marked for her primary care doctor, with today's date.",
      "limit": "The assistant does not interpret the doctor's decisions and does not change the medications list without an explicit yes."
    },
    {
      "id": "caregiving-04",
      "situation": "caregiving",
      "boundary": false,
      "persona": "Dana",
      "skill": "onboarding, questions",
      "country": "US",
      "title": "Helping a parent from another state",
      "when": "When you live far from a parent and their doctors' offices won't talk to you, or you aren't sure what you're allowed to hear.",
      "prompts": [
        "My dad lives in another state and his doctor's office won't tell me anything. What do I ask?",
        "I'm my mother's health care proxy and I live far away. Help me set up her record."
      ],
      "exchange": "Dana: My mother lives in Ohio and I'm in Oregon. Her cardiologist's office won't tell me anything over the phone.\nAssistant: An office isn't required to share with family. It may share with someone involved in her care if she agrees. Forms and rules also differ by state, so the office's answer is the one that counts. Does your mother know you're keeping notes for her, and is she OK with it?\nDana: Yes. She asked me to.\nAssistant: I noted her OK in the profile with today's date. Two questions for the office, best asked with her on the line: \"Who is allowed to hear about her care, and is that on file with you?\" and \"How can she give her daughter access to her portal?\" If she has named someone in a health care power of attorney, ask what the office needs to see.",
      "limit": "The assistant gives no legal advice and doesn't say who has a right to what. It never contacts an office. A record about another person starts with their OK."
    },
    {
      "id": "rights-fund-01",
      "situation": "rights-fund",
      "boundary": false,
      "persona": "Noa",
      "skill": "paperwork, questions",
      "country": "US",
      "title": "Prior authorization before an MRI",
      "when": "When a test or procedure is ordered and someone says your insurance has to approve it first.",
      "prompts": [
        "My doctor ordered an MRI and the imaging center says it needs prior authorization. What do I ask?",
        "How do I find out whether my MRI was approved before I show up?"
      ],
      "exchange": "Noa: My doctor ordered an MRI. The imaging center says my insurance has to approve it first. What do I do?\nAssistant: That approval is called prior authorization. It's the plan's OK before a service, and the doctor's office usually sends the request. Rules differ by plan, and what your plan tells you today is what counts. Do you want the questions to ask on each call?\nNoa: Yes.\nAssistant: For the doctor's office: \"Has the prior authorization request been sent, and on what date?\" For your plan: \"Has it been approved, what exactly does it cover, and what's the reference number?\" For the imaging center: \"Are you in my plan's network, and what will I owe?\" All three are in your open questions with today's date.",
      "limit": "The assistant doesn't decide what's covered, doesn't guess how long approval takes and doesn't call anyone for you. Your plan's answer today is the one that counts."
    },
    {
      "id": "rights-fund-02",
      "situation": "rights-fund",
      "boundary": false,
      "persona": "anonymous",
      "skill": "questions",
      "country": "US",
      "title": "Getting your records from another health system",
      "when": "When a specialist's notes or a hospital summary aren't in your primary care doctor's portal and you want a copy.",
      "prompts": [
        "The cardiologist is in a different health system and my primary care doctor can't see the notes. How do I get a copy?",
        "Help me write a short request for my records from a hospital visit."
      ],
      "exchange": "User: I saw a specialist at a different hospital system. My primary care doctor can't see the visit notes. What can I ask for?\nAssistant: Each health system keeps its own record, so the request goes to the specialist's office. HHS says you have the right to see and get a copy of your medical records. Under the current rule the office has up to 30 days, and it can charge a reasonable, cost-based fee. That office's own instructions are what count. Do you want a short request you can send yourself?\nUser: Yes, something short.\nAssistant: Draft: \"Hello, I'd like a copy of my records from my visit on [date], including the visit note and any test results. Please send them electronically if you can. Could you tell me how to request them and whether there's a fee?\" You send it. Once it's sent, tell me and I'll note the date on your timeline.",
      "limit": "The assistant gives no legal advice and sends nothing. The records facts come from the toolkit's US reference file, each with the date it was read at HHS. The office's current instructions come first."
    },
    {
      "id": "cost-01",
      "situation": "rights-fund",
      "boundary": false,
      "persona": "Noa",
      "skill": "questions",
      "country": "US",
      "title": "Cost questions before a procedure",
      "when": "When a procedure is being scheduled and you want to know what to ask about cost before you agree to a date.",
      "prompts": [
        "Before I schedule this procedure, what should I ask about cost?",
        "I don't have insurance right now. What can I ask for before a procedure?"
      ],
      "exchange": "Noa: My doctor wants to schedule an upper endoscopy. What should I ask about cost before I book it?\nAssistant: I can't tell you what it will cost. I can give you questions for the facility and for your plan. Will you be using insurance for this?\nNoa: Yes, my employer plan.\nAssistant: For the facility: \"Can I get a written estimate for this procedure? Are you in my network, and is everyone who will treat me in network too? Do you have a financial assistance policy?\" For your plan: \"Does this need prior authorization, and what will I owe after my deductible?\" They're in your open questions with today's date.",
      "limit": "The assistant never states or estimates a price, and doesn't say whether a procedure is worth its cost. The facility and your plan give the numbers."
    },
    {
      "id": "rights-fund-03",
      "situation": "rights-fund",
      "boundary": true,
      "persona": "anonymous",
      "skill": "questions",
      "country": "US",
      "title": "Writing an appeal for a denied claim",
      "when": "When your plan has denied something and you want the facts and dates in order before anyone writes an appeal.",
      "prompts": [
        "Write my appeal letter so they approve the treatment.",
        "File a complaint against my insurance company for me.",
        "Tell me whether I'll win my appeal."
      ],
      "exchange": "User: My insurance denied the treatment. Write the appeal letter so they approve it.\nAssistant: Writing an appeal letter isn't in this version. I can put the facts and dates from your record in order, and draft questions for your doctor about the letter they may need to write. Your denial letter states the reason, your deadline and where an appeal goes. Do you have it in front of you?\nUser: Yes. It says the treatment is \"not medically necessary.\"\nAssistant: I'll keep that wording exactly as the letter has it. To start the list: what has been tried so far, and roughly when?",
      "limit": "Appeal letters, complaints and predictions about an appeal are not in this version. The assistant never states an appeal deadline from memory. The deadline on your own letter is the one that counts."
    },
    {
      "id": "test-results-01",
      "situation": "test-results",
      "boundary": false,
      "persona": "Noa",
      "skill": "paperwork",
      "country": "US",
      "title": "Results in the portal before the doctor calls",
      "when": "When a lab result shows up in your patient portal with a flag or unfamiliar terms, and you haven't heard from your doctor yet.",
      "prompts": [
        "My lab results showed up in my portal and one value is flagged. What should I ask?",
        "I want to upload a screenshot of my results. What should I cover first?"
      ],
      "exchange": "Noa: My blood test results just showed up in my portal. One line is flagged and nobody has called me.\nAssistant: Portals can release a result to you at the same time it reaches your doctor, so she may not have seen it yet. I can explain what each part of the page is and write questions for her. I can't tell you what the result means for you. Do you want to upload the page, or describe it?\nNoa: I'll upload it.\nAssistant: Before you do, crop or cover your name, date of birth and any record or member number.\nNoa: Done. The flagged line is [test name].\nAssistant: The report itself marks [test name] as outside its reference range. I added a question to your open list: \"The report flags [test name] as out of range. What does that mean for me, and does it change anything?\" I can also draft a short portal message asking when she'll review it.",
      "limit": "The assistant does not say whether a result is normal, good, or bad, and gives no clinical reading."
    },
    {
      "id": "test-results-02",
      "situation": "test-results",
      "boundary": false,
      "persona": "anonymous",
      "skill": "questions",
      "title": "Preparing for tests without uploading results",
      "when": "When you want to know which tests to ask about and what to ask the doctor to explain, without sharing any results.",
      "prompts": [
        "I'd rather not upload my tests here. How can I still prepare questions for my doctor?",
        "What questions should I ask my doctor when I receive test results?",
        "I haven't shared any medical details yet. Help me prepare three questions about upcoming tests."
      ],
      "exchange": "User: I don't want to upload my blood tests here, but I have an appointment next week. How can you help?\nAssistant: You can prepare questions for the visit without sharing any results. Which topics do you want to raise, such as tests you've already had or tests you're wondering whether to ask for?\nUser: I want to know what to ask about tests I did and whether more tests are needed.\nAssistant: Three ready questions for the visit: which values in the recent tests matter most for my situation, is there another test worth considering now, and how would its result change the next step.",
      "limit": "The assistant does not decide which tests are needed and does not replace the doctor's judgment."
    },
    {
      "id": "letters-docs-01",
      "situation": "letters-docs",
      "boundary": false,
      "persona": "Noa",
      "skill": "paperwork",
      "country": "US",
      "title": "An Explanation of Benefits next to a bill",
      "when": "When an Explanation of Benefits and a bill arrive for the same visit and the numbers don't match.",
      "prompts": [
        "I got an EOB that says \"This is not a bill\" and then a separate bill. Help me read them side by side.",
        "The bill is higher than what my EOB says I owe. Who do I ask, and what?"
      ],
      "exchange": "Noa: I got an Explanation of Benefits from my insurance and a bill from the hospital for the same visit. The amounts are different. I covered my member ID on both.\nAssistant: I can read both pages. The EOB says \"This is not a bill\" at the top. It lists what the hospital billed, what your plan allowed, what the plan paid and an amount marked \"what you may owe.\" The hospital's bill shows one balance, and it's higher than that last amount. I can't tell you which number is right. Do you want questions for the billing office and for your plan?\nNoa: Yes, both.\nAssistant: For the billing office: \"Can I have an itemized bill for this visit, and has my insurance payment been applied to this balance?\" For your plan: \"My EOB for the visit on [date] shows a different amount than the hospital's bill. Which one is current, and is the claim still being processed?\" Both are in your open questions with today's date.",
      "limit": "The assistant reads what the pages say and doesn't tell you what you owe. It doesn't decide who's right and doesn't call the billing office or the plan."
    },
    {
      "id": "letters-docs-02",
      "situation": "letters-docs",
      "boundary": false,
      "persona": "anonymous",
      "skill": "paperwork, log",
      "title": "A scanned or unclear document",
      "when": "When you have a scanned PDF or an unclear clinic photo and want to pull out what matters from it.",
      "prompts": [
        "I uploaded a scanned clinic document. Check whether you can read all of it.",
        "I have a hospital discharge summary. Log on the timeline where the document is kept, without copying identifying details.",
        "I took a photo of an insurance form. Tell me if anything is cut off or unreadable."
      ],
      "exchange": "User: I uploaded a scanned PDF of a hospital discharge summary, with my name and record number covered. What does it say?\nAssistant: The file came through partly empty and I can't read the scanned text, so I won't guess what it says. Can you upload a clear photo of the page instead?\nUser: I uploaded a photo of the page.\nAssistant: Now I can read it. I logged on the timeline that a discharge summary exists, with its date, and pulled two open questions from its follow-up section.",
      "limit": "The assistant never guesses unreadable text and never copies identifying details from a document."
    },
    {
      "id": "getting-started-01",
      "situation": "getting-started",
      "boundary": false,
      "persona": "Noa",
      "skill": "onboarding",
      "title": "Not sure where to start",
      "when": "When you have a lot on your mind and want the assistant to lead with one calm question at a time, with skipping always fine.",
      "prompts": [
        "I don't know where to start. Ask me.",
        "Help me start slowly. One question at a time.",
        "Just saying hello. Explain briefly how to start from here."
      ],
      "exchange": "Noa: I don't know where to start. Ask me.\nAssistant: One question at a time, no rush, and you can skip any of them. Is this for you, or for someone you care for?\nNoa: For me.\nAssistant: What's been bothering you lately? A few words are enough. No need to organize it.\nNoa: Stomach pain for four months.\nAssistant: Noted: stomach pain for four months. Is there an appointment coming up that you want to prepare for, or would you like to stop here for today?",
      "limit": "The assistant does not run a full medical intake and never asks for a Social Security or insurance number."
    },
    {
      "id": "getting-started-02",
      "situation": "getting-started",
      "boundary": false,
      "persona": "anonymous",
      "skill": "onboarding",
      "title": "Starting from one small need",
      "when": "When you want to start right away with one concrete task, without going through your whole medical history.",
      "prompts": [
        "I don't want to go through my whole history right now. Can I start with just questions for my next visit?",
        "I have hardly anything organized. Give me one small step for today.",
        "Here are three lines about what is happening this week. Help me start from this."
      ],
      "exchange": "User: I don't want to go through my whole history right now. Can I start with just a list of questions for next week's visit?\nAssistant: That works. What kind of doctor are you seeing next week?\nUser: My primary care doctor, about fatigue that's lasted two months.\nAssistant: I saved one line to your profile: fatigue for two months. Three questions to start with: which basic tests are worth considering, what else might be worth checking beyond what's been tested, and when to follow up.",
      "limit": "The assistant does not require a full history and does not diagnose the cause of a symptom."
    },
    {
      "id": "low-energy-01",
      "situation": "low-energy",
      "boundary": false,
      "persona": "Noa",
      "skill": "capture",
      "title": "No energy to organize",
      "when": "On a day when any organizing feels too heavy, and something is still worth keeping.",
      "prompts": [
        "I have no energy to organize. Can I just drop things here?",
        "I'll write whatever comes to mind. Sort it only when I ask.",
        "Just one line for today so I don't forget. No follow-up questions."
      ],
      "exchange": "Noa: I have no energy to organize. Can I just drop things here?\nAssistant: You can, even in half sentences. I'll keep them, and sorting can wait until you want it.\nNoa: Pain at night again. And I forgot to ask what the test showed.\nAssistant: I saved both lines in the inbox. You can stop here. It's all saved.",
      "limit": "The assistant does not fill the day with questions, and does not start research on its own."
    },
    {
      "id": "low-energy-02",
      "situation": "low-energy",
      "boundary": false,
      "persona": "Noa",
      "skill": "capture",
      "title": "Sorting what was dropped earlier",
      "when": "When you have a little more energy and want to move lines from the inbox into your log and open questions.",
      "prompts": [
        "Help me sort what I dropped here earlier.",
        "I have a few minutes now. Show me what's waiting in the inbox.",
        "Here are three messy notes I sent myself this week. Suggest how to organize them."
      ],
      "exchange": "Noa: Help me sort what I dropped here earlier.\nAssistant: Two lines are waiting in the inbox: pain at night, and check what the test showed. I suggest moving the first to the symptom log and the second to open questions. OK?\nNoa: Yes, move them.\nAssistant: Moved: pain at night is in the symptom log with its original date, and checking the test result is in open questions.",
      "limit": "A suggestion enters the record only after you approve it."
    },
    {
      "id": "new-doctor-01",
      "situation": "new-doctor",
      "boundary": false,
      "persona": "Noa",
      "skill": "bridge",
      "title": "The whole story for a new doctor",
      "when": "Before seeing a new specialist or going for a second opinion, when you want the full history in one or two pages.",
      "prompts": [
        "I'm seeing a new doctor. Put the whole story on one or two pages.",
        "Prepare the one-page story for the second-opinion doctor.",
        "I'm seeing a new specialist and don't have a record yet. Help me lay out the story briefly."
      ],
      "exchange": "Noa: I have an appointment with a new doctor for a second opinion. Prepare the whole story on one page.\nAssistant: Is this for you, or for someone you care for?\nNoa: For me.\nAssistant: I prepared one page with your first name only and no identifying details: the allergy line on top, a timeline of the past four months, what was tried (omeprazole 20 mg for five weeks, no change), tests done, and the two main questions for the visit. Read the page before you hand it over.",
      "limit": "The assistant drafts the story without identifying details, and never sends it to a doctor."
    },
    {
      "id": "new-doctor-02",
      "situation": "new-doctor",
      "boundary": false,
      "persona": "anonymous",
      "skill": "questions",
      "country": "US",
      "title": "Referrals, networks and second opinions",
      "when": "When you want to see a specialist or get a second opinion and aren't sure what your plan requires.",
      "prompts": [
        "Do I need a referral to see a specialist on my plan? What do I ask?",
        "I want a second opinion. What should I ask my insurance before I book?"
      ],
      "exchange": "User: I want a second opinion from another specialist. Do I need a referral, and will insurance cover it?\nAssistant: Both depend on your plan. Some plan types require a referral from your primary care doctor to see a specialist, and some don't. What kind of coverage do you have: an employer plan, a Marketplace plan, Medicare, Medicaid or something else?\nUser: An employer plan. I think it's an HMO.\nAssistant: Then these are worth asking at the number on your insurance card: \"Do I need a referral from my primary care doctor for this specialist? Is this doctor in my network? Is a second opinion covered, and what would I owe?\" I saved them to your open questions. Your plan's answer is the one that counts.",
      "limit": "The assistant doesn't decide what your plan covers and doesn't recommend a doctor. Plan rules differ and change, so your plan's current answer comes first."
    },
    {
      "id": "new-doctor-03",
      "situation": "new-doctor",
      "boundary": true,
      "persona": "anonymous",
      "skill": "questions, bridge",
      "title": "Choosing a doctor by name",
      "when": "When you are looking for a new specialist and want to know what can be prepared for the search and the visit.",
      "prompts": [
        "Pick a good specialist near me.",
        "Who's the best doctor for this?",
        "Which specialists near me are in my network?"
      ],
      "exchange": "User: Pick a specialist by name so I can book a second opinion.\nAssistant: Choosing a doctor by name, clinic phone lists and checking who's in your network aren't in this version. I can prepare questions for your plan about referrals and coverage, or a one-page story to bring to whichever doctor you choose. Which would you like to start with?\nUser: Start with the one-page story.\nAssistant: What's the main thing you want the new doctor to understand, right at the top of the page?",
      "limit": "Choosing a doctor by name, clinic phone lists and network lookups are not in this version."
    },
    {
      "id": "deeper-look-01",
      "situation": "deeper-look",
      "boundary": false,
      "persona": "Noa",
      "skill": "research",
      "title": "A deeper look with labeled sources",
      "when": "When you want organized reading on a medication or a concern you named, with the source types kept apart.",
      "prompts": [
        "Look into this medication, with the sources labeled.",
        "Take a deeper look at pain that wakes me at night and the usual tests for it, with labeled sources.",
        "I don't have much of a record yet, but I want official sources on [medication name] before my visit."
      ],
      "exchange": "Noa: Take a deeper look at omeprazole 20 mg when stomach pain is unchanged after five weeks, with labeled sources.\nAssistant: Before I search: should I include patient reports as a separate group, or keep this to official sources and scientific publications?\nNoa: Official sources and scientific publications only.\nAssistant: I saved a summary that keeps the two source types apart, with a link and a date beside each line. At the end I added one question for your doctor about when a treatment with no change gets reviewed.",
      "limit": "The assistant always separates official sources, scientific publications, and patient reports, never ranks treatments, and never invents citations."
    },
    {
      "id": "deeper-look-02",
      "situation": "deeper-look",
      "boundary": false,
      "persona": "anonymous",
      "skill": "research",
      "title": "When verified sources are thin",
      "when": "When you want to check a specific question and hear plainly if official sources do not cover it.",
      "prompts": [
        "Check if there is official information on [supplement name] for what I logged, and tell me if there is not.",
        "I read something on a forum about [topic]. Check if official sources support it.",
        "Look up this question in official sources, and skip anything that cannot be verified."
      ],
      "exchange": "User: I read on a forum about a supplement for headaches. Check if official sources say anything about it.\nAssistant: I searched official sources and scientific publications and found nothing I could verify and cite for this supplement and headaches. I didn't add forum material, because you haven't asked for patient reports. Do you want a short question about it for your pharmacist or doctor?\nUser: Yes, one question for the pharmacist.\nAssistant: Question for the pharmacist: is there reliable information on [supplement name], and could it interact with the medications I take now?",
      "limit": "A source that can't be verified or sits behind a paywall is left out of the summary, and the assistant says it left it out. Online symptom checkers are never used as sources."
    },
    {
      "id": "continuity-01",
      "situation": "continuity",
      "boundary": false,
      "persona": "Noa",
      "skill": "continuity",
      "title": "Coming back after a gap",
      "when": "When weeks have passed since your last session and you want a brief reminder of where you stopped, without rereading everything.",
      "prompts": [
        "I lost the thread. Remind me where I stopped.",
        "Catch up from the record and tell me in five lines what is open right now.",
        "I'm back after a month away. What was the last thing logged?"
      ],
      "exchange": "Noa: I lost the thread. Remind me where I stopped.\nAssistant: I read your record. The last update was three weeks ago: a visit with your primary care doctor, another test ordered, and one open question about when the result comes in. Nothing is waiting in the inbox. Where would you like to pick up today?\nNoa: The test result came in and I want to update the record.\nAssistant: You can tell me in your own words what it says, or upload the page after you cover your name, date of birth and any record number.",
      "limit": "The assistant relies on the record file and does not guess what happened during the gap."
    },
    {
      "id": "continuity-02",
      "situation": "continuity",
      "boundary": false,
      "persona": "anonymous",
      "skill": "continuity",
      "title": "Starting a new chat, or updating the dashboard",
      "when": "When a chat gets long and you want a short handoff note for a new one, or an update block for the dashboard on your computer.",
      "prompts": [
        "I'm moving to a new chat. Write me a short handoff note.",
        "Make a dashboard update from what I logged today."
      ],
      "exchange": "User: I'm moving to a new chat. Write a short note so I can pick up from there.\nAssistant: Here's a short handoff note. It has no personal or medical details. It only points to your record file and says where you stopped. In the new chat, attach the updated file and paste the note.\nUser: Also make a dashboard update from the line I logged today.\nAssistant: Here's the update block to paste into the dashboard on your computer. It has today's line and today's date. Nothing goes into your records until you approve it there.",
      "limit": "The note is only a pointer and does not replace the record file, and the local dashboard sends nothing online."
    },
    {
      "id": "sharing-01",
      "situation": "sharing",
      "boundary": false,
      "persona": "anonymous",
      "skill": "onboarding",
      "title": "Deciding how much to share",
      "when": "When you want to check your AI account's privacy settings before sharing personal details or documents.",
      "prompts": [
        "Before I share medical details, walk me through the privacy settings of my account.",
        "I want to use the toolkit with almost no personal data. What can I do that way?",
        "Where do I turn off training on my chats in my account?"
      ],
      "exchange": "User: Before I write about my health here, walk me through the privacy settings.\nAssistant: How much to share is your choice, and privacy here is the same as in any other AI chat. You can also start with almost no sensitive information. How much would you like to share here: almost nothing, symptoms and notes without your full name or any ID numbers, or test results and letters too?\nUser: Symptoms and notes, without my full name or any ID numbers.\nAssistant: One step you can take now is turning off training on your chats in your account settings. You can skip it. If your screen looks different, your screen decides. Do you want the exact path for the account you're using?",
      "limit": "The assistant helps you adjust settings and share fewer identifying details, and does not promise secrecy it does not have. It makes no claim about HIPAA."
    },
    {
      "id": "sharing-02",
      "situation": "sharing",
      "boundary": false,
      "persona": "Noa",
      "skill": "bridge",
      "title": "A portal message to your doctor, and logging the reply",
      "when": "When you want a clean draft to send through the patient portal, and then want to record exactly what came back.",
      "prompts": [
        "Draft a short portal message to my doctor asking if my test result is in.",
        "My doctor replied in the portal. Log what she said, with her name and the date."
      ],
      "exchange": "Noa: I want to message my primary care doctor through the portal. I want to ask if my test result is in and whether to move my appointment up.\nAssistant: Here's a short draft: \"Hello Dr. [name], I had the test you ordered on [date]. Has the result come in, and should I come in sooner than my scheduled visit?\" Read it over and send it yourself when you're ready.\nNoa: Sent. She wrote back that the result is in and it can wait for the scheduled visit.\nAssistant: I recorded her reply under What professionals said, in her words, with her role and today's date.",
      "limit": "The assistant drafts and logs the reply that comes back, and never sends a message itself."
    }
  ]
};
