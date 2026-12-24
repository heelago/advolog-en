/* Gallery data for docs/gallery.html.
   One object drives the situation index, the filter chips, and every card.
   Case text is approved copy. Boundary prompts are examples only, never copy actions.
   Fields on each case: id, situation, boundary, persona, skill,
   title, when, prompts, exchange, limit.
*/
window.ADV_GALLERY = {
  "openers": [
    "I have an appointment soon. Help me get ready.",
    "I have no energy to organize. Can I just drop things here?",
    "I do not know where to start. Ask me."
  ],
  "ui": {
    "filterAll": "Show all",
    "copy": "Copy",
    "copied": "Copied",
    "showExample": "Show example",
    "hideExample": "Hide example",
    "exampleCaption": "An illustration written for this page with fictional people. In your own chat, the wording adapts to what you write.",
    "empty": "No cards match. Select \"Clear filter\" to see all the cards.",
    "copyFailed": "Automatic copying did not work in this browser. Select the line and copy it manually.",
    "boundary": "Not in this version",
    "exampleRequests": "Examples of requests the assistant can’t fulfill"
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
      "label": "Rights and health fund",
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
      "label": "Pick up the thread",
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
        "My appointment with the family doctor is in two days. Ask me what to prepare.",
        "So far I have hardly written anything down. Can I start from this appointment?"
      ],
      "exchange": "Noa: I have an appointment tomorrow with my family doctor. The stomach pain has not gone away.\nAssistant: I will prepare a page your family doctor can read in two minutes. What is the one thing you most want her to hear tomorrow?\nNoa: That the pain wakes me at night. That is new.\nAssistant: Noted. What has been tried so far, a medicine or a test?\nNoa: Omeprazole 20, five weeks, no change. Blood tests were normal.\nAssistant: The sheet is ready. Allergies: not recorded. What changed: the pain wakes you at night, and that is new. What was tried: omeprazole 20 for five weeks, no change, and normal blood tests. Question for the doctor: does the fact that the pain wakes you at night change the workup?",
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
        "I do not have a long record yet, just a headache that returns in the afternoon. Which questions should I bring?"
      ],
      "exchange": "Noa: I have an appointment next week for a headache that returns in the afternoon. What is the doctor likely to ask me?\nAssistant: Here are three questions doctors usually ask about a recurring headache, with a blank for your answer: when it starts and how long it lasts, what eases or worsens it, and which medicines were taken when it appears. Would you like to go through them now?\nNoa: Yes, and add two questions I can ask her too.\nAssistant: Two questions for the doctor: which additional details would help if I track them before the next visit, and is there a test worth considering at this stage. A short reason sits beside each question.",
      "limit": "The assistant does not guess what the doctor will decide and does not suggest a cause for the pain."
    },
    {
      "id": "upcoming-visit-03",
      "situation": "upcoming-visit",
      "boundary": false,
      "persona": "Noa",
      "skill": "prep, questions",
      "title": "What could explain my symptoms?",
      "when": "When there are several possible explanations and you want to understand what’s missing and what to ask at your visit.",
      "prompts": [
        "What could explain my symptoms, and what should I discuss with my doctor?",
        "My doctor mentioned two possibilities. Explain how they differ and what’s still uncertain.",
        "What information is missing, and what should I ask at my appointment?"
      ],
      "exchange": "Noa: My stomach hurts after lunch, especially on stressful days. I wonder if it’s the food or the stress.\nAssistant: You’ve noticed when the pain starts and which days it tends to happen. It’s still unclear whether it’s related to the meal, stress or something else. What happens after a similar lunch on a calm day?\nNoa: I haven’t noticed. What should I ask my doctor?\nAssistant: You could ask, “My stomach hurts after lunch, especially on stressful days. How can we tell whether it’s related to the food, stress or something else? What should I keep track of until my next visit?”",
      "limit": "Your assistant can explain possibilities and help you identify what’s still unclear. She isn’t a doctor and can’t make a diagnosis."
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
        "I have no earlier record, yet I just left a visit and want to save what was agreed."
      ],
      "exchange": "Noa: I just left my family doctor. She said the workup continues and gave a referral for a test. On stress, she said she is not ruling it out, yet the night waking justifies another test.\nAssistant: I saved a short summary in your words to the timeline: family doctor visit, referral for an additional test due to night waking, and the stress question stayed open. Was there a question from the list you did not get to ask?\nNoa: I forgot to ask when to expect the test result.\nAssistant: I added that question to the open questions list, with today's date.",
      "limit": "The assistant does not interpret the doctor's words or turn them into a stronger statement than what was said."
    },
    {
      "id": "after-visit-02",
      "situation": "after-visit",
      "boundary": false,
      "persona": "anonymous",
      "skill": "debrief",
      "title": "Update medicines after a visit",
      "when": "When a doctor changed or stopped a medicine at a visit, and you want to update the record without erasing what came before.",
      "prompts": [
        "The doctor changed my medicine at today's visit. Help me update the record.",
        "I stopped a medicine on my doctor's advice. Log it with the date and reason.",
        "I left a visit with a new prescription. I want to save what changed, even if I am just starting out."
      ],
      "exchange": "User: I saw the specialist today. He said to stop the previous medicine due to a side effect, and prescribed a new one called [medicine name].\nAssistant: I logged the visit on the timeline with today's date. Would you like me to update the medications file as well, moving the previous medicine to Stopped with the reason and adding the new one to Current?\nUser: Yes, update it.\nAssistant: The medications file is updated: the previous medicine moved to Stopped with today's date and the reason you gave, and the new one was added as stated.",
      "limit": "The assistant updates the medications list only after an explicit yes, and adds no dosing instructions."
    },
    {
      "id": "meds-01",
      "situation": "meds",
      "boundary": false,
      "persona": "anonymous",
      "skill": "regimen-chart",
      "title": "Laying medicines across the day",
      "when": "When you take several medicines and want a clear daily table from what is already recorded.",
      "prompts": [
        "Lay the medicines across the day, as they are recorded.",
        "I will type my prescription list here, and you arrange it into a daily table.",
        "Prepare a daily medication layout I can confirm with the pharmacist."
      ],
      "exchange": "User: Lay the medicines across the day, as they are recorded.\nAssistant: Here is the layout from your file. Allergies: not recorded. Morning: [Medicine A], dose as recorded. Timing to confirm: [Medicine B], since no time was recorded. As needed: [Medicine C], with the recorded cap only. Standing line at the bottom: confirm this layout with your pharmacist.\nUser: Can you add a clock time for Medicine B?\nAssistant: If there is a written instruction from the doctor or pharmacist for the time, share it and I will record it exactly as given.",
      "limit": "The assistant never invents clock times and never advises on spacing, food, or splitting pills."
    },
    {
      "id": "meds-02",
      "situation": "meds",
      "boundary": false,
      "persona": "Dana",
      "skill": "log",
      "title": "One medicine list from several doctors",
      "when": "When several doctors have changed medicines and you need one clear list showing what is actually taken and what needs checking.",
      "prompts": [
        "I care for my mother. Three doctors changed her medicines, help me make one list.",
        "I have prescriptions from two different clinics. Help me make one organized list with an allergy line on top.",
        "I want to start only with the medicines I took this month, without a long history."
      ],
      "exchange": "Dana: I care for my mother, Miriam. She has three doctors and each one changed a medicine. Help me make one list.\nAssistant: I will record what Miriam actually takes, what each doctor changed, and what needs checking. First detail for the top line: does she have any known medicine allergies?\nDana: No known allergies.\nAssistant: Recorded at the top: Allergies: none known, with today's date. Which medicines is she taking now? You can write them in a row, without organizing.",
      "limit": "The assistant does not decide which doctor's instruction is right and does not change medicines."
    },
    {
      "id": "meds-04",
      "situation": "meds",
      "boundary": false,
      "persona": "Noa",
      "skill": "research",
      "title": "A new medicine: what is known, and what to ask",
      "when": "When you started a medicine, had one changed, or were only offered one, and want to reach the doctor or pharmacist with good questions.",
      "prompts": [
        "The doctor suggested a new medicine, [medicine name]. What is known about it, and what should I ask before deciding?",
        "I started a new medicine this week. Check what the leaflet says and what other patients report, each kind of source separately.",
        "Since I started [medicine name] I have had nausea. Check whether the sources mention it, and prepare a question for the pharmacist."
      ],
      "exchange": "Noa: My family doctor suggested a new medicine, [medicine name]. Nothing is decided yet.\nAssistant: I logged that it was suggested today. Would you like me to check what is known about it, about combining it with your other medicines, and what other patients report, and turn it into questions for the doctor or pharmacist?\nNoa: Yes, patient reports too.\nAssistant: The check is ready. Each line has its source type, a link and a date, and patient reports are listed separately. I prepared three questions for the doctor: what the medicine is meant to improve and by when, which effects are important to report, and which other options were considered.",
      "limit": "The assistant offers this check once per medicine, and if you say no, it does not repeat it. It never recommends starting or stopping, and never ranks medicines."
    },
    {
      "id": "meds-05",
      "situation": "meds",
      "boundary": false,
      "persona": "anonymous",
      "skill": "research",
      "title": "Check a combination of medicines",
      "when": "When you want to know whether official sources warn about a combination, including supplements and medicines bought without a prescription.",
      "prompts": [
        "Check this combination: [medicine A], [medicine B] and [supplement].",
        "Is there a known interaction between the medicines in my record?",
        "I bought [medicine name] without a prescription. Check what is written about it together with my medicines."
      ],
      "exchange": "User: Check the combination of [medicine A] with [medicine B] and [supplement].\nAssistant: The consumer leaflet of [medicine A] has a warning about [medicine B]. It is attached in the leaflet's own words, with a link and a date. This is worth raising promptly with the pharmacist. For [supplement], the sources I checked did not mention it. That does not mean the combination is safe.\nUser: So can I take them together?\nAssistant: That is for the pharmacist or doctor, who sees the whole picture. Here is the question for the pharmacist: I take [medicine A], [medicine B] and [supplement]. The leaflet warns about the first two together. What is right in my case?",
      "limit": "Every check ends with which sources were checked, on what date, and what was not covered, such as dose or kidney function. The pharmacist, who sees the full list, confirms."
    },
    {
      "id": "meds-03",
      "situation": "meds",
      "boundary": true,
      "persona": "Noa",
      "skill": "questions",
      "title": "Should I stop the medicine?",
      "when": "When you are unsure about stopping a medicine or changing a dose, and want to phrase a clear question for the doctor or pharmacist.",
      "prompts": [
        "The medicine has not helped for five weeks. Should I stop it?",
        "I have a side effect after the pill. Should I drop to half a dose?",
        "What is the best time of day to take this medicine?"
      ],
      "exchange": "Noa: Omeprazole 20 has not helped for five weeks. Should I stop it on my own?\nAssistant: I do not recommend starting, stopping, or changing a medicine or dose. That call belongs to the doctor or pharmacist who sees your full picture. I can phrase a clear question for your doctor about continuing. Would you like me to draft it?\nNoa: Yes, draft a short question for tomorrow's visit.\nAssistant: Question for the doctor: omeprazole 20 has been taken for five weeks with no change in pain. Should I continue, change, or stop it, and how should that be done safely?",
      "limit": "The assistant never recommends starting, stopping, or changing a medicine, dose, or timing."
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
        "Add to the timeline: I saw the family doctor yesterday.",
        "I have no saved history yet. Can I just start logging from today?"
      ],
      "exchange": "Noa: Log that my head has hurt since noon.\nAssistant: Logged in the symptom log with today's date: headache since noon. Would you like to add a severity (mild, moderate, or severe), or leave it blank?\nNoa: Moderate.\nAssistant: Updated in the symptom log: today's date, headache since noon, moderate.",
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
      "exchange": "User: What has changed since the last visit?\nAssistant: From the record since the last visit: four days of afternoon headache were logged, once marked severe, along with one medication change recorded three weeks ago. No other new symptoms were logged. Would you like to add a question to the open list about these headaches?\nUser: Not right now, I just wanted to see the picture.\nAssistant: Understood. The summary stays here whenever you want to come back to it.",
      "limit": "The assistant summarizes only what is written in the record, with no research and no interpretation beyond the entries."
    },
    {
      "id": "caregiving-01",
      "situation": "caregiving",
      "boundary": false,
      "persona": "Dana",
      "skill": "onboarding",
      "title": "Set up a record for a parent",
      "when": "When you care for a family member and want to start an organized record using a first name and a plain consent note.",
      "prompts": [
        "I care for my mother. Help me set this up for her.",
        "I look after my father and want to keep an organized record for him. Where do I start?",
        "I have no files or summaries yet, just a few details in my head about my mother's visits."
      ],
      "exchange": "Dana: I care for my mother and want to set up a record for her.\nAssistant: I will start a short profile for her. What first name or alias would you like to use in the record?\nDana: Miriam.\nAssistant: Saved as Miriam. You can always write notes for yourself, and before any draft goes out to a doctor or clinic I will check that she has agreed. What would help you organize first?",
      "limit": "The assistant does not ask for an ID number, and does not draft an outbound page without the person's consent."
    },
    {
      "id": "caregiving-02",
      "situation": "caregiving",
      "boundary": false,
      "persona": "Dana",
      "skill": "prep, bridge",
      "title": "A doctor sheet for someone close",
      "when": "When you are preparing one page for a family member's visit, from their attached record and with their consent.",
      "prompts": [
        "My mother has an appointment tomorrow. Prepare one page for the doctor from the attached record.",
        "I attached my mother's record file. Help me prepare a short page for the specialist.",
        "I am going with my mother to her visit and want one clear page with her medicines and questions."
      ],
      "exchange": "Dana: My mother has an appointment tomorrow with the cardiologist. I attached her record, please prepare a one-page sheet for her.\nAssistant: I read Miriam's record, including her recorded consent. Is there one thing the two of you want to make sure is raised tomorrow?\nDana: Each of her three doctors changed a medicine, and I want to check that the list matches.\nAssistant: The one-page sheet is ready using the alias Miriam only: the allergy line on top, the list of medicines changed by the three doctors, and the question of whether the instructions align.",
      "limit": "The assistant does not draft a page about another person without an attached record file and recorded consent, and never sends anything."
    },
    {
      "id": "caregiving-03",
      "situation": "caregiving",
      "boundary": false,
      "persona": "Dana",
      "skill": "debrief",
      "title": "Debrief a family member's visit",
      "when": "Right after going with a parent to an appointment, so the details are saved in the record while they are still fresh.",
      "prompts": [
        "I just got back from my mother's visit. Help me write down what the doctor said.",
        "My mother went to a visit and told me what came up. Help me update her timeline.",
        "This is my first time writing notes after my father's appointment. Ask me what is worth recording."
      ],
      "exchange": "Dana: I just got back from my mother's doctor. He reviewed the medicine list, said to keep taking two of them, and gave a referral for a blood test in a month.\nAssistant: I logged the visit on Miriam's timeline in your words: medication review, instruction to continue two medicines, and a blood test referral in one month. Was there a question from the list that the doctor set aside or that stayed open?\nDana: I asked about the third medicine and he said to leave that one to the family doctor.\nAssistant: I added a question to Miriam's open list tagged for the family doctor, with today's date.",
      "limit": "The assistant does not interpret the doctor's decisions and does not change the medications list without an explicit yes."
    },
    {
      "id": "rights-fund-01",
      "situation": "rights-fund",
      "boundary": false,
      "persona": "Noa",
      "skill": "paperwork, questions",
      "title": "Form 17 and health fund coverage",
      "when": "When you need to know what to ask the health fund or insurer before a test or hospital visit.",
      "prompts": [
        "Is there an approved Form 17, and what exactly does it cover? Help me phrase what to ask.",
        "Is this test covered by the health basket, the supplementary plan, or private insurance? What should I ask the fund?",
        "I got a referral to a hospital and have no record yet. What should I check before the appointment?"
      ],
      "exchange": "Noa: I received a referral for a hospital test. How do I know if it is covered and what to ask about Form 17?\nAssistant: A hospital service usually requires Form 17 from the health fund in advance. Procedures change, and what your health fund says today wins. Would you like me to draft three short questions for the fund?\nNoa: Yes, please draft them.\nAssistant: Three questions for the health fund: whether the test is covered by the basket or the supplementary plan, whether Form 17 is needed in advance, and what exact service code appears on the commitment so it matches the hospital visit.",
      "limit": "The assistant does not decide coverage and does not contact the health fund for you. Procedures change, and the fund's current instruction wins."
    },
    {
      "id": "rights-fund-02",
      "situation": "rights-fund",
      "boundary": false,
      "persona": "anonymous",
      "skill": "questions",
      "title": "Getting a copy of the visit summary",
      "when": "When a summary from a hospital or specialist does not appear in your health fund and you want to request a copy.",
      "prompts": [
        "I want a copy of the visit summary. What does the law say, and what should I ask?",
        "I visited a hospital and the summary is not in my health fund. How do I request a copy of the record?",
        "I do not have an organized record yet. Help me draft a short request for a clinic visit summary."
      ],
      "exchange": "User: I went to a hospital clinic and the summary does not appear at my family doctor. What is my right and what should I ask for?\nAssistant: Health fund records and hospital records sit in separate systems. Under Section 18 of the Patient's Rights Law, you have a right to a copy of your medical record, with fees capped by regulations. Procedures change, and the institution's current instruction wins. Would you like a short draft to request the summary?\nUser: Yes, a short line I can send myself.\nAssistant: Draft request: Hello, I would like a copy of the visit summary from [date] to share with my family doctor. Could you let me know the procedure for receiving a copy?",
      "limit": "The assistant does not give legal advice and never sends requests. Procedures change, and the current instruction of the fund or institution wins."
    },
    {
      "id": "rights-fund-03",
      "situation": "rights-fund",
      "boundary": true,
      "persona": "anonymous",
      "skill": "questions",
      "title": "Writing a committee letter or formal complaint",
      "when": "When you are preparing for an exceptions committee or a complaint to the health fund, and want to organize the facts and dates first.",
      "prompts": [
        "Write me a letter to the health fund's exceptions committee.",
        "Draft a formal complaint to the health fund about the approval delay.",
        "I have a medical committee in a month. Build me a committee pack."
      ],
      "exchange": "User: Write me a letter to the exceptions committee so they approve the treatment.\nAssistant: Writing a letter to an exceptions committee, a formal complaint, or a medical committee pack is not in this version. What I can prepare for you now is an organized list of facts and dates from your record, and questions for your doctor about what their letter needs. Procedures change, and the fund's current instruction wins. Would you like to start with the list of dates?\nUser: Yes, that will help my doctor write the letter.\nAssistant: To build that list, which treatments have been tried so far and around which dates?",
      "limit": "Letters to an exceptions committee, formal complaints, and medical committee packs are not in this version. Procedures change, and the fund's current instruction wins."
    },
    {
      "id": "test-results-01",
      "situation": "test-results",
      "boundary": false,
      "persona": "Noa",
      "skill": "paperwork",
      "title": "Understanding a blood test page",
      "when": "When a lab page arrives with unfamiliar terms or an out-of-range mark, and you want to know what to ask the doctor.",
      "prompts": [
        "I got blood test results. Explain what the page says and what I should ask the doctor.",
        "One line here is marked outside the range. Help me phrase a clear question for the visit.",
        "I want to upload a photo of a test. What should I check before uploading?"
      ],
      "exchange": "Noa: I got my blood test results and want to upload them to understand what they say.\nAssistant: Before uploading, crop or cover your ID number on the page. Once you share it, I will explain each section in plain words and write questions for your doctor, without saying what the result means for you.\nNoa: Uploaded without the ID number. One line is marked outside the range on the page.\nAssistant: The report itself marks that value outside the range. I added a question to your open list: the report marks [test name] outside the range, what does that mean for me and does it change anything?",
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
        "I prefer not to upload tests here. How can I still prepare questions for my doctor?",
        "What questions should I ask my doctor when I receive test results?",
        "I have not shared any medical data yet. Help me prepare three questions about upcoming tests."
      ],
      "exchange": "User: I do not want to upload my blood tests here, yet I have an appointment next week. How can you help?\nAssistant: You can prepare questions for the visit without sharing any results. Which general topics do you want to raise at the visit, such as tests you already took or tests you are wondering whether to ask for?\nUser: I want to know what to ask about tests I did and whether more tests are needed.\nAssistant: Three ready questions for the visit: which values in the recent tests matter most for my situation, is there another test worth considering now, and how would its result change the next step.",
      "limit": "The assistant does not decide which tests are needed and does not replace the doctor's judgment."
    },
    {
      "id": "letters-docs-01",
      "situation": "letters-docs",
      "boundary": false,
      "persona": "Noa",
      "skill": "paperwork",
      "title": "Unpacking a letter from the health fund",
      "when": "When a referral letter or form arrives in dense language and you want plain words plus next questions.",
      "prompts": [
        "I got a referral letter from the health fund. What does it say, and what should I ask?",
        "There is a term in this referral letter I do not understand, such as gastroscopy. Explain it in one line.",
        "I copied a paragraph from a letter I received, with no identifying details. What are the key parts?"
      ],
      "exchange": "Noa: I got a referral letter from the health fund and I am not sure what matters in it. I cropped the ID number.\nAssistant: This referral letter has three sections: the reason for referral, a brief recap of what was done so far, and the request to the receiving clinic. The terse line stating why it was ordered is routine wording. Is there a specific term in the referral letter you want explained in one plain line?\nNoa: Yes, what is gastroscopy, which appears beside the test recommendation?\nAssistant: Gastroscopy is a test where a doctor looks at the upper digestive tract using a thin tube. I added a question to your list: what is the gastroscopy checking in my case, and is any special preparation needed before it?",
      "limit": "The assistant explains the letter's language and structure, and does not say what the findings mean for you."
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
        "I have a hospital discharge summary. Log on the timeline where the document lives, without copying identifying details.",
        "I took a photo of a health fund form. Tell me if anything is cut off or unreadable."
      ],
      "exchange": "User: I uploaded a scanned PDF of a hospital visit summary, with no ID number. What does it say?\nAssistant: The file came through partly empty and the scanned text is not readable, so I will not guess what it says. Could you upload a clear photo of the page instead of the PDF?\nUser: I uploaded a photo of the page.\nAssistant: Now the page is readable. I logged on the timeline that a hospital visit summary exists with its date, and pulled two open questions from the follow-up section of the letter.",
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
        "I do not know where to start. Ask me.",
        "Help me start slowly. One question at a time.",
        "Just saying hello. Explain briefly how to start from here."
      ],
      "exchange": "Noa: I do not know where to start. Ask me.\nAssistant: Take this slowly, one question at a time, and skipping is always fine. Is this record for you, or for someone close to you?\nNoa: For me.\nAssistant: What has been bothering you lately? A few words are enough, no need to organize.\nNoa: Stomach pain for four months.\nAssistant: Noted: stomach pain for four months. Is there an upcoming appointment you want to prepare for, or would you like to stop here for today?",
      "limit": "The assistant does not run a full medical intake and never asks for an ID number."
    },
    {
      "id": "getting-started-02",
      "situation": "getting-started",
      "boundary": false,
      "persona": "anonymous",
      "skill": "onboarding",
      "title": "Starting from one small need",
      "when": "When you want to begin using the toolkit right away on one concrete task, without reciting your whole medical history.",
      "prompts": [
        "I do not want to tell my whole history right now. Can I start just with questions for my next visit?",
        "I have hardly any organized info. Give me one small step to start with today.",
        "Here are three lines about what is happening this week. Help me start from this."
      ],
      "exchange": "User: I do not want to tell my whole history right now. Can I start just with a question list for next week's visit?\nAssistant: Skip everything else and start straight from the visit. What kind of doctor are you seeing next week?\nUser: Family doctor, about fatigue that has lasted two months.\nAssistant: I saved one line to your profile: fatigue lasting two months. Here are three starter questions for the visit: which basic tests are worth considering, what factors might be worth checking beyond what was already tested, and when to follow up.",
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
        "I will write whatever comes to mind, and you sort it only when I ask.",
        "Just one line for today so I do not forget, with no follow-up questions."
      ],
      "exchange": "Noa: I have no energy to organize. Can I just drop things here?\nAssistant: You can, even in half sentences. I will keep them, and sorting waits until you want it.\nNoa: Pain at night again. And I forgot to ask what the test showed.\nAssistant: I saved both lines in the inbox. You can stop here, and everything stays kept.",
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
        "I have a few minutes now. Show me what is waiting in the inbox.",
        "Here are three messy notes I sent myself this week. Suggest how to organize them."
      ],
      "exchange": "Noa: Help me sort what I dropped here earlier.\nAssistant: Two lines are waiting in the inbox: pain at night, and check what the test showed. I suggest moving the first line to the symptom log and the second to open questions. Confirm?\nNoa: Yes, move them.\nAssistant: Moved: pain at night is in the symptom log with its original date, and checking the test result is in open questions.",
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
        "A new doctor. Prepare the whole story in one or two pages.",
        "Prepare the one-page story for the second-opinion doctor.",
        "I am seeing a new specialist and have no prior record. Help me lay out the story briefly."
      ],
      "exchange": "Noa: I have an appointment with a new doctor for a second opinion. Prepare the whole story on one page.\nAssistant: Is this record for you, or for someone else?\nNoa: For me.\nAssistant: I prepared one page using your first name only, with no identifying details: the allergy line on top, a timeline of the past four months, what was tried (omeprazole 20 for five weeks, no change), tests done, and the two main questions for the visit. Read the page before handing it over.",
      "limit": "The assistant drafts the story without identifying details, and never sends it to a doctor."
    },
    {
      "id": "new-doctor-02",
      "situation": "new-doctor",
      "boundary": false,
      "persona": "anonymous",
      "skill": "questions",
      "title": "Referrals and the right to a second opinion",
      "when": "When checking whether a specialist requires a referral and what to ask your health fund about a second opinion.",
      "prompts": [
        "Do I need a referral to a specialist, and do I have a right to a second opinion?",
        "What should I ask my supplementary plan about coverage for a second opinion?",
        "Which specialist fields can usually be booked without a referral from a family doctor?"
      ],
      "exchange": "User: I am considering asking for a second opinion from a specialist. What is my right and what should I ask the health fund?\nAssistant: Under Section 7 of the Patient's Rights Law, you have the right to a second opinion at your own initiative, and supplementary plans usually offer partial coverage for private consultations. Procedures and plan terms change, and what your health fund says today wins. Would you like three ready questions to ask the fund?\nUser: Yes, write them down.\nAssistant: Three questions for the health fund: whether the supplementary plan covers this consultation, whether the doctor must be on a preferred list, and which documents or receipts are required for reimbursement.",
      "limit": "The assistant does not decide reimbursement eligibility and does not recommend a specific doctor. Procedures change, and the fund's current instruction wins."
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
        "Pick a good specialist for me in the center of the country.",
        "Who is the most recommended doctor for this issue?",
        "Do you have a phone list of specialist clinics I can call?"
      ],
      "exchange": "User: Pick a specialist by name so I can book a second opinion.\nAssistant: Choosing a doctor by name and phone lists of clinics are not in this version. I can prepare questions for your health fund about referrals and supplementary coverage, and a one-page story you can bring to whichever doctor you choose. Which of the two would you like to start with?\nUser: Start with the one-page story.\nAssistant: What is the main thing you want the new doctor to understand right at the top of the page?",
      "limit": "Choosing a doctor by name and clinic phone lists are not in this version."
    },
    {
      "id": "deeper-look-01",
      "situation": "deeper-look",
      "boundary": false,
      "persona": "Noa",
      "skill": "research",
      "title": "A deeper look with labeled sources",
      "when": "When you want organized reading on a medicine or concern you named, with clear separation between source types.",
      "prompts": [
        "Look into this medicine, with the sources labeled.",
        "Take a deeper look at night-waking pain and standard workups, with labeled sources.",
        "I do not have a long record yet, yet I want official sources on [medicine name] before my visit."
      ],
      "exchange": "Noa: Take a deeper look at omeprazole 20 when stomach pain is unchanged after five weeks, with labeled sources.\nAssistant: Before I search: should I include patient reports in a separate tier, or keep this to official sources and scientific publications only?\nNoa: Official sources and scientific publications only.\nAssistant: I saved a summary separating the two tiers: official sources and scientific publications, with a link and date beside each line. At the end I added one question for your doctor on when a treatment with no change is reviewed.",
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
      "exchange": "User: I read on a forum about a supplement for headaches. Check if official sources say anything about it.\nAssistant: I searched official sources and scientific publications and found no verifiable source to cite for this supplement in the context you asked about. I did not add forum material because you did not opt in to patient reports. Would you like a short question for the pharmacist or doctor about it?\nUser: Yes, one question for the pharmacist.\nAssistant: Question for the pharmacist: is there reliable information on [supplement name] and could it interact with the medicines I currently take?",
      "limit": "A source that cannot be verified or sits behind a paywall is left out of the summary, and the assistant says it left it out. Online symptom checkers are never used as sources."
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
        "I am back after a month away. What was the last thing logged?"
      ],
      "exchange": "Noa: I lost the thread. Remind me where I stopped.\nAssistant: I read your record. The last update was three weeks ago: a visit with your family doctor, a referral for another test, and one open question about when results arrive. Nothing is waiting in the inbox. Where would you like to pick up today?\nNoa: The test result arrived and I want to update the record.\nAssistant: You can tell me in your own words what arrived, or upload the page after cropping your ID number.",
      "limit": "The assistant relies on the record file and does not guess what happened during the gap."
    },
    {
      "id": "continuity-02",
      "situation": "continuity",
      "boundary": false,
      "persona": "anonymous",
      "skill": "continuity",
      "title": "Moving chats or updating the dashboard",
      "when": "When a chat gets long and you want a short handoff note for a new chat, or an update block for your local dashboard.",
      "prompts": [
        "I am moving to another chat. Write a short note.",
        "Prepare a dashboard update block from what I logged today.",
        "This chat has gotten long. Help me save the updated record before I open a new chat."
      ],
      "exchange": "User: I am moving to a new chat. Write a short note so I can pick up from there.\nAssistant: Here is a short handoff note with no personal or medical details: it only points to your record file and where you stopped. In the new chat, attach your updated record file and paste the note.\nUser: Also prepare a dashboard update block from the line I logged today.\nAssistant: Here is the update block to copy into the dashboard on your computer, with today's addition and date.",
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
      "exchange": "User: Before I write about my health here, walk me through the privacy settings.\nAssistant: How much to share is your choice, and privacy here is the same as in any other AI chat. You can also start with almost no sensitive information. How much would you like to share here: almost nothing, symptoms and notes without your full name or ID number, or test results and letters too?\nUser: Symptoms and notes, without my full name or ID number.\nAssistant: The first step you can take now is turning off chat training in your account settings, and you can skip it if you prefer. If your screen looks different, your screen decides. Would you like the exact path for the account you are using?",
      "limit": "The assistant helps adjust settings and reduce identifying details, and does not promise secrecy it does not have. If your screen looks different, your screen decides."
    },
    {
      "id": "sharing-02",
      "situation": "sharing",
      "boundary": false,
      "persona": "Noa",
      "skill": "bridge",
      "title": "Drafting a message to a clinician and logging the reply",
      "when": "When you want a clean draft for a doctor or pharmacist, and then want to record exactly what they wrote back.",
      "prompts": [
        "Draft a short message to my pharmacist about my medicine list, with no identifying details.",
        "I got a reply from my doctor on the health fund portal. Log what she said with her name and the date.",
        "I do not have a long record yet, just one question for my family doctor. Help me phrase it briefly."
      ],
      "exchange": "Noa: I want to send a short message to my family doctor on the health fund portal to ask if the test result arrived and whether to move up the appointment.\nAssistant: Here is a short draft with no identifying details: Hello Dr. [name], I completed the test I was referred for on [date]. Has the result arrived yet, and should the upcoming visit be moved earlier? Read it over and send it yourself whenever you are ready.\nNoa: I sent it, and she replied that the result arrived and we can wait for the scheduled visit.\nAssistant: I recorded her reply under professional findings, with her role and today's date, in her words.",
      "limit": "The assistant drafts and logs the reply that comes back, and never sends a message itself."
    }
  ]
};
