const ACADEMY_GENERAL_COURSES = (() => {
  function course(title, description, moduleTitle, icon, lessons) {
    return { title, description, general: true, modules: [{ title: moduleTitle, icon, lessons }] };
  }

  const internationalAward = {
    label: 'Duke of Edinburgh’s International Award · The framework',
    url: 'https://intaward.org/do/the-framework/',
  };

  return {
    // Group A · Interest
    arts: course('Arts', 'Develop an idea, revise it and present your finished work.', 'From idea to finished work', 'fa-palette', [
      {
        id: 'composition',
        title: 'Use composition to direct attention',
        intro: 'Composition is the way you arrange parts of a work. In a drawing, where you place a shape and how much contrast it has can change where a viewer looks first.',
        points: [
          'Pick a focal point. Try making it larger, placing it off-centre or giving it more contrast with its surroundings.',
          'Negative space is the area around a subject. Leaving room around an important element can make it easier to see.',
          'In a performance or a piece of writing, you can draw attention to a moment through a pause, a repeated phrase or a change in pace.',
        ],
        practice: 'Draw two postcard-sized sketches from the same view. Change only where you place the main subject. Ask someone where their eyes go first in each version.',
      },
      {
        id: 'revision',
        title: 'Keep a record of your revisions',
        intro: 'An early draft helps you decide what you want your finished piece to communicate. Keep a copy so you can see what changed.',
        points: [
          'Record the date, what you tried and what you learned. Include a sketch, rehearsal note or photo of your own work alongside each entry.',
          'Give a reviewer a specific question, such as “Can you tell which character is speaking here?”',
          'In a short artist’s statement, explain one decision you made and how a revision helped the work achieve its purpose.',
        ],
        practice: 'Choose a draft and make one revision after feedback. Put the versions side by side and write a caption explaining the change.',
      },
    ]),

    bandsman: course('Bandsman', 'Read a short part, listen across the band and prepare your instrument for rehearsal.', 'Playing in an ensemble', 'fa-music', [
      {
        id: 'part',
        title: 'Read your part before you play',
        intro: 'Before playing a new piece, check the tempo, look for repeats and find where your part begins.',
        points: [
          'Bar lines group beats. A rest tells you how much time passes in silence, so count it as carefully as a note.',
          'Dynamics describe loudness. Look for changes and ask the band leader how your part should sit alongside the melody.',
          'Mark the bars where you enter after a rest. Watch the conductor or section leader for the cue.',
        ],
        practice: 'Choose four bars from a Company band part. Tap the beat and speak the rhythm, staying silent through rests. Ask a partner to cue your first entrance.',
      },
      {
        id: 'ensemble',
        title: 'Listen for balance and care for your instrument',
        intro: 'An ensemble sound depends on players listening to each other and bringing instruments ready to play.',
        points: [
          'Check your case and instrument before rehearsal. Ask your instructor to demonstrate the cleaning and packing routine for your instrument.',
          'When you accompany a tune, listen for whether the melody stays clear. Ask your leader where you can adjust your volume.',
          'After a run-through, name one bar where the section starts or finishes together and one that needs another look.',
        ],
        practice: 'Listen to a piece your band plays and identify the melody and accompaniment. Bring one question about balance to your next sectional.',
      },
    ]),

    buglers: course('Buglers', 'Recognise Company bugle calls and prepare an even entry and ending.', 'Calls and tone', 'fa-music', [
      {
        id: 'calls',
        title: 'Recognise calls by rhythm and pitch',
        intro: 'A bugle call uses a short musical pattern to signal an action or mark an occasion. Your Company’s bugle leader can explain which calls it uses.',
        points: [
          'Listen for the first few notes and whether the pitches move up, down or repeat.',
          'Pick out longer and shorter sounds. Two calls can use similar notes and still have different rhythms.',
          'Check the name, purpose and context of each call with your instructor. Learn who gives the signal to start.',
        ],
        practice: 'Use the calls in the site’s Resources section. Draw arrows for changes in pitch and dashes for the lengths of notes in two short phrases, then see if a partner can match the drawings to the recordings.',
      },
      {
        id: 'tone',
        title: 'Prepare a clean start and finish',
        intro: 'A bugle phrase is easier to recognise when the notes start clearly and the final note has the intended length.',
        points: [
          'Ask your instructor to demonstrate a comfortable starting posture and how to prepare for the first note.',
          'Sing the rhythm or tap the phrase before playing. Keep track of rests and the length of the final note.',
          'Have your instructor show you how to use, clean and store the mouthpiece and bugle.',
        ],
        practice: 'With your instructor, compare two short attempts at the same call. Ask for feedback on the start or the finish and write down one thing to practise.',
      },
    ]),

    communication: course('Communication', 'Choose a medium for your audience, interview carefully and give a clear short talk.', 'Listening and speaking', 'fa-comments', [
      {
        id: 'channels',
        title: 'Choose how to send your message',
        intro: 'Speech, letters, telephones, broadcasts and digital messages solve different communication problems. Consider who needs the message and when they need it.',
        points: [
          'Face-to-face conversation gives the listener a chance to ask questions. A written message gives them details to check later.',
          'A notice for an event should tell people what is happening, when and where, and who to ask for help.',
          'Place the most important action early. For a Company message, check the details with an Officer before sharing it.',
        ],
        practice: 'Write a short notice for a fictional open Parade. Then turn it into a spoken invitation and compare what a listener remembers with what they can check in the written version.',
      },
      {
        id: 'interview',
        title: 'Interview someone and share what you learned',
        intro: 'A good interview makes room for the other person’s account. A useful summary keeps their meaning and highlights what your audience needs to know.',
        points: [
          'Ask open questions such as “What did you learn at your first camp?” Follow up with “Can you give an example?”',
          'Ask before taking photos or making a recording. Let your interviewee check any quotation you plan to share.',
          'For a short presentation, give one main idea, use a concrete example and close with what you learned.',
        ],
        practice: 'Interview a willing adult about a skill they learned as a young person. Summarise one point in your own words and check your summary with them before presenting it.',
      },
    ]),

    crafts: course('Crafts', 'Plan a small object, test a prototype and record improvements.', 'Making and testing', 'fa-scissors', [
      {
        id: 'prototype',
        title: 'Design for how the object will be used',
        intro: 'Start with a job your object needs to do, such as holding pencils or keeping a book open to the right page.',
        points: [
          'Sketch the object and label its dimensions. Check the measurements against the real item it needs to fit.',
          'Pick materials based on properties such as stiffness, flexibility or weight. Cardboard is useful for a first model.',
          'Agree on the workspace and tools with your instructor. They can help you choose a project that suits your experience.',
        ],
        practice: 'Make a folded-paper prototype of a tabletop name holder. Test whether it stands steadily and whether the writing can be read from across the table.',
      },
      {
        id: 'quality',
        title: 'Find where a design needs improvement',
        intro: 'A simple test shows where to improve an object. Repeat the same test after a change so you can compare the results.',
        points: [
          'Look for a specific issue such as a gap at a joint, an uneven edge or a part that comes loose with normal use.',
          'Change one feature at a time. You can then tell whether a wider base, a different fold or a stronger material helped.',
          'Keep a drawing or photo of the result and explain why you chose the technique or material.',
        ],
        practice: 'Test your paper name holder on the same tabletop before and after changing the base. Record what happened and draw the final fold pattern.',
      },
    ]),

    drummers: course('Drummers', 'Build a steady pulse, read short rhythms and respond to band cues.', 'Rhythm and timing', 'fa-drum', [
      {
        id: 'pulse',
        title: 'Hear the beat underneath the rhythm',
        intro: 'The pulse is the steady beat. Rhythms fit across it, with notes, accents and rests of different lengths.',
        points: [
          'Count four even beats aloud. Two evenly spaced sounds can sit inside one beat while the underlying pulse stays the same.',
          'An accent makes a note stand out. Keep counting at the same speed as the accent passes.',
          'Rests are silent counts. Continue tracking the pulse so you can return with the rest of the section.',
        ],
        practice: 'Draw four beat boxes. Put one tap in the first, two in the second, a rest in the third and one tap in the fourth. Clap your pattern over a partner’s count.',
      },
      {
        id: 'section',
        title: 'Keep the section together',
        intro: 'Drummers help the band share a tempo. Practise listening for a count-in and spotting the signal for a clean ending.',
        points: [
          'Watch the leader for the count-in and ending. Know where your hands should be while you wait for a cue.',
          'Ask your instructor to show safe pad or drum setup, hearing protection and how to put the drum away.',
          'Practise a short pattern at a manageable tempo and compare timing with another player.',
        ],
        practice: 'Play or clap four bars with a partner. Ask a third person to count in and give the ending cue. Swap roles and describe where the rhythm was most consistent.',
      },
    ]),

    financial_stewardship: course('Financial Stewardship', 'Use a fictional budget to explore spending choices, generosity and accountability.', 'Practice with fictional figures', 'fa-calculator', [
      {
        id: 'budget',
        title: 'Compare a spending plan with what happened',
        intro: 'A budget sets out where money is expected to go. A record of actual spending helps you explain differences between the plan and the result.',
        points: [
          'Use categories that match the purpose, such as supplies, transport, saving and giving. In a Company devotion you might discuss how a budget can reflect generosity and care for others.',
          'Work out the difference between estimates and actual amounts. A larger total may come from a price change or something missing from the original list.',
          'In a practice report, explain your decisions using made-up figures. Keep real account details and family finances private.',
        ],
        practice: 'Plan a fictional squad gathering with RM60. Estimate a few costs, create fictional receipts, then explain one difference between the planned and recorded totals.',
      },
      {
        id: 'accountability',
        title: 'Write records that someone else can check',
        intro: 'For a group project, the record should show when money came in or went out and what it was for.',
        points: [
          'Give each sample record a date, description, amount and receipt reference. Use separate columns for money received and money spent.',
          'Compare the running balance with your receipts. If figures differ, trace individual entries and explain any correction.',
          'Discuss how checking a record with another person shows responsibility to the group.',
        ],
        practice: 'Make a practice ledger from five fictional transactions. Swap it with a partner, check each other’s totals and mark which receipt supports each line.',
      },
    ]),

    hobbies: course('Hobbies', 'Investigate an interest and show how your knowledge or skill has developed.', 'Learning through a hobby', 'fa-binoculars', [
      {
        id: 'question',
        title: 'Turn a broad interest into a question',
        intro: 'A specific question helps you decide what to observe or make. For photography, you might ask how the same scene changes between morning and afternoon.',
        points: [
          'Choose a subject you can return to, such as book reviews, clouds or a collection of stamps.',
          'Decide what you will record each time, such as date, place, subject and one observation.',
          'Label what you saw yourself and where you found background information. This makes it easier to check uncertain details.',
        ],
        practice: 'Write a question about a hobby you enjoy. Make a log with space for three entries and list the materials you need for your first one.',
      },
      {
        id: 'record',
        title: 'Show what improved with practice',
        intro: 'A small collection of well-labelled examples gives someone a way to see how your understanding changed.',
        points: [
          'Group your examples by a meaningful feature, such as subject, technique or order of discovery.',
          'Add a note about one mistake or surprise and what you did after discovering it.',
          'Pick a next step that tests a new idea or improves a skill you used in your examples.',
        ],
        practice: 'Prepare three example cards. On each, write what it shows and why it belongs in your collection. End with a question you could investigate next.',
      },
    ]),

    pipers: course('Pipers', 'Follow a pipe tune’s phrasing and learn the rehearsal routine for your instrument.', 'Phrasing and preparation', 'fa-music', [
      {
        id: 'chanter',
        title: 'Hear how a pipe tune is put together',
        intro: 'The chanter carries the melody. On pipes with drones, the drones sustain pitches underneath it.',
        points: [
          'A practice chanter lets you work on the melody at a quieter volume. Ask your instructor to introduce the instrument and check your setup.',
          'A grace note is a brief note used as an ornament or to separate sounds. Listen for how it fits into the phrase while the beat continues.',
          'Find repeated phrases before trying the whole tune. Notice whether the second phrase finishes the same way as the first.',
        ],
        practice: 'Listen to an instructor’s recording of a familiar pipe tune. Mark each repeated phrase with the same letter and tell a partner where the ending changes.',
      },
      {
        id: 'pipe-rehearsal',
        title: 'Prepare for a sectional rehearsal',
        intro: 'A pipe section sounds together when players agree on timing, tuning and the start and finish of phrases.',
        points: [
          'Ask your instructor about instrument care, safe storage, hearing protection and preparing the instrument before a rehearsal.',
          'Watch the section leader for the start and finish. Tap your foot or count in your head through the phrase during a listening exercise.',
          'Choose one tricky part to discuss with your instructor, such as where a phrase changes or an ornament arrives.',
        ],
        practice: 'Take two bars to a sectional. Count the phrase together before playing. Mark the place where your group needed another cue.',
      },
    ]),

    // Group B · Adventure
    camping: course('Camping', 'Read a campsite plan and prepare a checklist for a supervised camp.', 'Campsite planning', 'fa-campground', [
      {
        id: 'reference',
        title: 'Sketch a campsite that works for the group',
        intro: 'A campsite plan shows where people sleep, move, meet and use shared facilities. It helps your leader brief new arrivals.',
        points: [
          'Check the campsite’s boundaries, designated activity areas and access routes with your Officer before drawing the plan.',
          'Mark tents, paths, toilets, the group’s meeting point and where your leader says water and supplies can be collected.',
          'Show visitors how to reach the meeting point and facilities without walking through someone’s pitching space.',
        ],
        practice: 'Draw a mock campsite on paper. Place a row of tents and label the facilities and meeting point. Ask a partner to trace a clear path between them.',
      },
      {
        id: 'camp-kit',
        title: 'Check, share and return camp equipment',
        intro: 'A kit list helps everyone see who carries each item and what needs to be checked before and after camp.',
        points: [
          'Split the list into personal items and shared items. Ask your Officer to confirm what the venue supplies.',
          'Give each shared item a named checker. Ask the Officer to demonstrate how to count the parts, pack them and report damage.',
          'At the end, compare the returned items with the list and pass any repair or drying needs to the person in charge of equipment.',
        ],
        practice: 'Draft a kit sheet with space for the item, quantity, checker and condition on return. Try it with an unused equipment bag during a supervised session.',
      },
    ]),

    expedition: course('Expedition', 'Read a route on paper and decide what to record along the way.', 'Route planning and the journey log', 'fa-route', [
      {
        id: 'reference',
        title: 'Describe each leg of a route',
        intro: 'A route card breaks a journey into legs between points your group can identify. Your Officer checks the actual route and makes decisions about conditions and alternatives.',
        points: [
          'Use the map legend to identify paths and landmarks. A map scale helps you estimate the distance between two points on the route.',
          'A checkpoint is a place you expect to recognise, such as a path junction or a named building. Choose descriptions another person can match to the map.',
          'Write an estimated time for each leg and mark where your group needs a decision from the leader before continuing.',
        ],
        practice: 'On a printed map, trace a mock route between three named points. Write a card with the start, destination, landmark and estimated distance for each leg.',
      },
      {
        id: 'journey-log',
        title: 'Record what happened along the way',
        intro: 'A journey log pairs observations with times and places. Comparing your notes with your plan shows where the journey changed.',
        points: [
          'Agree who will write down each checkpoint, the arrival time and any change explained by your leader.',
          'Keep a short note related to the team’s purpose, such as examples of how people use the footpath.',
          'Review the log as a group. Identify one assumption that held up and one estimate you want to improve.',
        ],
        practice: 'Make a log with columns for checkpoint, planned arrival, actual arrival and observation. Ask a partner to invent a route change and record how the plan would be updated.',
      },
    ]),

    water_adventure: course('Water Adventure', 'Understand a water-activity briefing and the equipment checks a group makes before launch.', 'Preparing for a supervised session', 'fa-water', [
      {
        id: 'reference',
        title: 'Read the activity area and conditions',
        intro: 'A qualified instructor decides where an activity can run and whether conditions are suitable for the group.',
        points: [
          'During the briefing, listen for launch and landing locations, boundaries, the meeting point and the signal to stop.',
          'Ask how wind, current, visibility or changing water levels affect the planned activity.',
          'Check how the group will stay in contact with the instructor and who can get help from shore.',
        ],
        practice: 'Use a sketch of a fictional launch site. Label the planned area, the meeting point and the instructor’s position, then say what you would ask before the session begins.',
        resources: [{ label: 'RNLI · Risks in and beside the water', url: 'https://rnli.org/water-safety/know-the-risks' }],
      },
      {
        id: 'activity-kit',
        title: 'Ask what each item is for',
        intro: 'The instructor matches equipment to the person, activity and site. They can demonstrate how to check that it fits and is suitable to use.',
        points: [
          'Sort the kit by purpose. For paddling, the craft and paddle serve different purposes from flotation equipment and communication equipment.',
          'Have the instructor check the fit of the flotation gear and identify any damaged equipment before the activity.',
          'Keep water skills, equipment handling and recovery drills in an instructor-led session.',
        ],
        practice: 'Make a table with columns for equipment, purpose and who checks it. Fill it in for a mock paddling session and have an instructor review your choices.',
      },
    ]),

    // Group C · Community
    community_service: course('Community Service', 'Listen to a community partner and prepare a project that serves a specific need.', 'Working with a partner', 'fa-handshake', [
      {
        id: 'listen',
        title: 'Find out what help is wanted',
        intro: 'Start by listening to the organisation or people your group hopes to support. They can explain what would make a contribution worthwhile.',
        points: [
          'Ask what work needs doing, what support is already available and which roles suit your group.',
          'Agree on who supervises, how to make the activity welcoming and what information the group may share.',
          'Make a clear contribution, such as sorting donated books using categories the partner already uses.',
        ],
        practice: 'Write five questions for a mock meeting with a library or community centre. Identify which answer would most change your plan.',
      },
      {
        id: 'service-review',
        title: 'Ask whether the service met the need',
        intro: 'A service review explains what you did and how it helped. Asking your partner what they observed gives the review a second perspective.',
        points: [
          'Record the activity and your role. Useful details include what you completed and what the group needed to change.',
          'Use a measure agreed with the partner, such as the number of book boxes ready for distribution.',
          'Share a short reflection about one success, one difficulty and one way to make the activity more helpful next time.',
        ],
        practice: 'Write a mock service report in three boxes headed “What we did”, “What the partner observed” and “What we would change”.',
      },
    ]),

    environmental_conservation: course('Environmental Conservation', 'Observe changes at a local site and plan an action that protects it.', 'Local habitats and waste', 'fa-leaf', [
      {
        id: 'site-survey',
        title: 'Read the signs of human impact',
        intro: 'Careful notes about a place help you connect an observation to a possible cause. For example, repeated travel off a path can leave bare soil.',
        points: [
          'Stay on permitted paths and observe plants and wildlife without disturbing them.',
          'Record what you can see, such as litter near an entry point or worn ground around a sign. Label any suggested cause as an idea to check.',
          'Ask a site organiser which actions would help, such as clarifying a path marker or arranging a supervised litter survey.',
        ],
        practice: 'Draw a simple map of an approved local site or use a photo. Mark three observations and write one question you would ask the people who look after it.',
      },
      {
        id: 'reuse',
        title: 'Plan a reuse or recycling action',
        intro: 'An item’s material, condition and local collection options affect what can happen to it after use.',
        points: [
          'A reusable box can hold supplies for many sessions. A broken or dirty item may need a different plan.',
          'Check what the venue’s collector accepts. Label your categories using that guidance so people know what goes where.',
          'Decide what to record before and after the action, such as how many clean cardboard scraps can be used in future craft sessions.',
        ],
        practice: 'Use pictures or clean example items to make a sorting chart. Give each a proposed next use and check which recycling decisions need confirmation at your venue.',
      },
    ]),

    fire_and_rescue: course('Fire & Rescue', 'Recognise a fire alert, find the meeting point and learn what information to give responders.', 'Recognising danger and calling for help', 'fa-bell', [
      {
        id: 'fire-alert',
        title: 'Recognise the alert and know where to meet',
        intro: 'Your building’s evacuation plan shows exits and an outdoor meeting point. Learn these before a fire drill or emergency.',
        points: [
          'If you notice flames or smoke, alert others and get to safety. Follow the venue’s evacuation plan and call emergency services from a safe place.',
          'At the meeting point, tell your leader what you saw and where. Stay outside so responders can account for the group.',
          'Let trained responders handle firefighting and rescue. Ask your Officer to arrange any demonstrations with the fire service.',
        ],
        practice: 'With an Officer, use the venue map to point to the exits and meeting point. Explain what information you would pass on at an agreed drill.',
        resources: [{ label: 'U.S. Fire Administration · Fire escape plan worksheet', url: 'https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/home-fire-escape-plans/index.html' }],
      },
      {
        id: 'fire-service',
        title: 'Prepare a clear report for responders',
        intro: 'A report should help responders find the right building and understand what you noticed.',
        points: [
          'Say the address or venue name and the entrance responders can use, if you know it.',
          'Describe what you saw and where you saw it. Say if there is someone the group has been unable to account for.',
          'Use a planned tabletop drill or approved fire service visit to practise reporting and hear how responders coordinate.',
        ],
        practice: 'With a partner, act out a call for a fictional venue while standing at a mock meeting point. Use a paper phone. Take turns asking for the location and a clear description of what happened.',
      },
    ]),

    first_aid: course('First Aid', 'Recognise when urgent help may be needed and prepare to learn with a qualified first-aid instructor.', 'Getting trained help', 'fa-kit-medical', [
      {
        id: 'get-help',
        title: 'Recognise when to call for trained help',
        intro: 'A person who collapses, does not respond or appears to be struggling to breathe needs urgent help. A clear description helps an emergency operator understand what you saw.',
        points: [
          'Alert the adult in charge and get emergency help promptly. Stay clear of hazards such as moving vehicles.',
          'Give the location, what you observed and how many people need help. Follow the emergency operator’s instructions.',
          'Ask your Officer where to find the trained first aider during Company meetings and how to reach them on an outing.',
        ],
        practice: 'Use a fictional scenario on paper. Practise saying the venue, exact location and what you observed in two clear sentences. Swap roles to check whether the description is easy to follow.',
        resources: [{ label: 'St. John Ambulance of Malaysia · First aid training', url: 'https://sjam.org.my/event-health-services-and-first-aid-training/' }],
      },
      {
        id: 'first-aid-training',
        title: 'Plan what to ask a first-aid trainer',
        intro: 'A qualified trainer can demonstrate practical skills, observe your practice and give feedback using training equipment and scenarios.',
        points: [
          'Ask which training suits your age and experience, and what to bring to the session.',
          'Use a supervised class to learn about first aid equipment and practise the skills the instructor demonstrates.',
          'Write down how the instructor asks you to review what you learned and when to refresh your training.',
        ],
        practice: 'Prepare a card with three questions for a qualified trainer, including one about how you can recognise when to call for help.',
      },
    ]),

    life_saving: course('Life Saving', 'Recognise a water emergency and learn how to alert trained rescuers from safety.', 'Recognising a water emergency', 'fa-life-ring', [
      {
        id: 'raise-alarm',
        title: 'Raise the alarm from a safe place',
        intro: 'A person in difficulty may be unable to call out. Treat someone struggling to stay above water as needing help.',
        points: [
          'Stay out of the water. Alert the lifeguard or call local emergency services from a safe place away from the edge.',
          'Describe where the person is using a fixed point, such as a marked pool lane, pier or buoy.',
          'Follow instructions from trained responders and tell them if the person’s position changes.',
        ],
        practice: 'Draw a pool or waterfront on paper. Place a dot to stand for a swimmer and take turns giving the location to a partner using two fixed landmarks.',
        resources: [{ label: 'RNLI · Water emergency classroom activity', url: 'https://rnli.org/youth-education/education-resources/upper-primary/emergency-instructions' }],
      },
      {
        id: 'rescue-training',
        title: 'Learn where supervised rescue training takes place',
        intro: 'A qualified lifesaving instructor teaches at a suitable venue and checks who is ready for each activity.',
        points: [
          'Ask the instructor what water confidence or swimming experience the course expects.',
          'Find out how the venue marks its lifeguard station and how someone can raise an alarm from dry land.',
          'Discuss which practice activities use training equipment and what support the instructor gives participants.',
        ],
        practice: 'Write a checklist of questions for a training provider about supervision, what to bring and how to prepare for the first session.',
      },
    ]),

    social_entrepreneurship: course('Social Entrepreneurship', 'Explore how an enterprise can solve a community problem and show who benefits.', 'Problem, solution and impact', 'fa-people-group', [
      {
        id: 'social-purpose',
        title: 'Explain the problem before proposing a solution',
        intro: 'A social enterprise uses a business activity to serve a social or environmental purpose. The purpose guides what is offered and what counts as success.',
        points: [
          'Describe a specific challenge and the people it affects. Ask what they already use and what is missing.',
          'Name the people who would use the service, those who would help provide it and those who would pay for it. Their roles can overlap.',
          'For a fictional book repair stall, a goal could be keeping more books usable while making simple repairs accessible to local families.',
        ],
        practice: 'Draw three boxes for the problem, the people affected and an idea to test. Write one interview question that could tell you whether the idea serves a real need.',
      },
      {
        id: 'impact-and-cost',
        title: 'Describe the cost and the social benefit',
        intro: 'A project report can show the resources the group used and the change the activity contributed to.',
        points: [
          'For a classroom example, estimate materials and time using fictional figures. Then explain how the activity might cover those costs.',
          'A count of books fixed records work completed. Asking whether the books went back into use helps explain the benefit.',
          'State what you would try next and which assumptions still need testing with the people involved.',
        ],
        practice: 'Write a one-page proposal for a fictional book repair stall. Include one cost, one likely benefit, one way to measure it and one question for the community.',
      },
    ]),

    sustainability: course('Sustainability', 'Connect a local project to a Sustainable Development Goal and measure what changes.', 'Measuring a local project', 'fa-seedling', [
      {
        id: 'choose-goal',
        title: 'Connect a local issue to a global goal',
        intro: 'The United Nations Sustainable Development Goals cover issues such as health, water, responsible consumption and livelihoods.',
        points: [
          'Choose a place and a problem small enough for your group to observe, such as unused craft materials after Company meetings.',
          'Read a goal and explain how your proposed change relates to it. Reusing materials connects to Goal 12 on responsible consumption and production.',
          'Discuss who benefits and who will look after the change. Ask for input from the people who use or manage the space.',
        ],
        practice: 'Fill in four boxes on paper for the local issue, people affected, proposed action and the goal it supports. Explain the link in one sentence.',
        resources: [{ label: 'United Nations · The 17 Sustainable Development Goals', url: 'https://sdgs.un.org/goals' }],
      },
      {
        id: 'measure-change',
        title: 'Compare the starting point with the result',
        intro: 'A baseline is a measurement taken before an action. Use the same method later so the comparison is meaningful.',
        points: [
          'Choose a measure you can repeat, such as the number of reusable paper offcuts saved at a craft session.',
          'Keep a note of anything that affects the comparison, such as a different activity or group size.',
          'Report the result and explain how the group will keep tracking it or decide what to change next.',
        ],
        practice: 'Draw a table with space for a before count, an after count and a note on conditions. Use made-up values to practise explaining a change you might see.',
      },
    ]),

    // Group D · Physical
    athletics: course('Athletics', 'Learn how track and field events are measured and how to keep a useful practice record.', 'Events and results', 'fa-person-running', [
      {
        id: 'events',
        title: 'Tell track and field events apart',
        intro: 'In track events the result usually comes from time or finishing order. In field events it usually comes from a measured distance or height.',
        points: [
          'A sprint and a distance race ask athletes to manage their effort differently. Observe how their speeds change from start to finish.',
          'Ask a coach to show you where athletes wait, where officials measure and how they signal a valid attempt.',
          'Before a session, listen for the coach’s instructions about lanes, waiting areas and when to enter the practice area.',
        ],
        practice: 'Watch a supervised session or an athletics recording. Pick two events and write what each measures and one job an official performs.',
      },
      {
        id: 'practice-results',
        title: 'Compare attempts under similar conditions',
        intro: 'A training log helps you compare performances when you record what was measured and how.',
        points: [
          'Write the event, result and unit. Keep times and distances clearly labelled.',
          'Record conditions that might affect the comparison, such as the surface, weather or timing method.',
          'Ask a coach what they saw across several attempts and choose one point to work on next session.',
        ],
        practice: 'Create a results sheet with three sample attempts. Mark your best result and underline any two attempts that used the same conditions.',
      },
    ]),

    gymnastics: course('Gymnastics', 'Talk about shapes, balance and sequences with a qualified coach.', 'Understanding a coached session', 'fa-person', [
      {
        id: 'shapes',
        title: 'Describe shapes, balances and transitions',
        intro: 'Gymnasts link shapes and movements into a sequence. Coaches can help you see where changes of direction, speed or level make the sequence clearer.',
        points: [
          'A balance is a held position. A transition connects one position or movement to the next.',
          'Look for a clear start and finish when watching a coach’s demonstration. Sketch what you see using simple stick figures.',
          'Ask the coach to explain the practice area, mats and equipment, and to say which activities suit your experience.',
        ],
        practice: 'On paper, sketch three moments from a coach-approved video or demonstration. Label the starting shape, transition and finishing shape.',
      },
      {
        id: 'coach-feedback',
        title: 'Use one piece of coaching feedback',
        intro: 'A qualified coach selects progressions and checks readiness. Feedback helps you understand what you should keep and what you should work on next.',
        points: [
          'Ask your coach to explain one cue in plain language and show you where it applies in the sequence.',
          'Wait for your turn and use equipment only while your coach is supervising and has cleared you to begin.',
          'After the session, make a note of your coach’s feedback and confirm the next step with them.',
        ],
        practice: 'Make a coaching card with boxes for the movement, the cue and the next supervised practice. Fill it in from a demonstration or class.',
      },
    ]),

    martial_arts: course('Martial Arts', 'Learn the courtesy, movement awareness and self-control that support a supervised class.', 'Courtesy and movement awareness', 'fa-person', [
      {
        id: 'courtesy',
        title: 'Practise courtesy in the training space',
        intro: 'Courtesy helps everyone share space and listen to the instructor. Each club can explain its own ways of greeting, lining up and taking turns.',
        points: [
          'Arrive ready to listen. Ask where belongings should go and how to enter and leave the practice area.',
          'Learn the instructor’s signal for stopping. Pause immediately when asked and give other learners enough room.',
          'Speak up if you feel uncomfortable or need an activity explained. Ask the instructor how to adapt a class exercise when needed.',
        ],
        practice: 'Draw a class map and mark the entrance, waiting area and practice area. Rehearse asking the instructor where to wait and what the stop signal means.',
      },
      {
        id: 'balance-and-space',
        title: 'Notice balance and spacing',
        intro: 'During gentle instructor-led movement, notice where you place your feet and how much room you need. A slow pace gives you time to observe.',
        points: [
          'Before a movement exercise, check your space with the instructor and make sure everyone nearby is ready.',
          'Notice how the movement feels, including where you paused or lost your balance. Ask for feedback on one observation.',
          'Agree with the instructor on a small class goal, such as responding promptly to stop cues or staying within your assigned space.',
        ],
        practice: 'Watch a short instructor-led warm-up and note when the group checks spacing and pauses together. Discuss what helped everyone follow the cues.',
      },
    ]),

    sports: course('Sports', 'Explain your sport’s rules and reflect on how you contribute in a team or competition.', 'Rules and fair play', 'fa-trophy', [
      {
        id: 'rules',
        title: 'Explain how a game works',
        intro: 'Knowing how to score, when play stops and how it restarts helps you follow a match and understand an official’s decisions.',
        points: [
          'Look for a rules summary from your coach or governing body for the version of the sport you play.',
          'Choose one common signal and explain the event that triggers it and what happens next.',
          'Fair play includes respecting opponents and officials, being honest in play and taking responsibility for mistakes.',
        ],
        practice: 'Make a new-player guide with the objective of the game, a diagram of the playing area and two common decisions by an official.',
      },
      {
        id: 'role-review',
        title: 'Review a contribution you can practise',
        intro: 'A role in sport includes skill and decision-making. For example, staying ready and communicating with teammates can be as important as making a play.',
        points: [
          'Pick one action to observe, such as calling for a pass or returning to a ready position after a rally.',
          'Write what happened and what helped, including a moment when you supported someone else.',
          'Discuss a specific goal with your coach and decide how you will recognise progress in future sessions.',
        ],
        practice: 'Make a three-column match review for action, example and next step. Complete it after observing a practice game or reviewing a coach’s sample.',
      },
    ]),

    swimming: course('Swimming', 'Read pool signs and keep a record of skills learned in coached sessions.', 'Pool orientation and progress', 'fa-person-swimming', [
      {
        id: 'pool-orientation',
        title: 'Get to know the pool before a lesson',
        intro: 'A supervised swimming session begins with a briefing on the pool, your designated area and where to get help.',
        points: [
          'Find the depth markers, lane signs and lifeguard station. Ask the instructor where you should enter and leave the pool.',
          'Swim with your group or buddy in a lifeguarded session and follow the instructor’s signals.',
          'Tell the instructor about your swimming experience so they can choose suitable activities.',
        ],
        practice: 'Label entry and exit points, depth markers and the lifeguard station on a paper pool diagram. Ask your instructor to check it during a visit.',
        resources: [{ label: 'American Red Cross · Swimming safety', url: 'https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/water-safety/swim-safety.html' }],
      },
      {
        id: 'swim-log',
        title: 'Notice what improved across lessons',
        intro: 'A swim log can capture coaching feedback about comfort, coordination or consistency while you learn in the pool.',
        points: [
          'Name what you practised, such as an instructor-led length of front crawl or backstroke.',
          'Ask your coach for one cue to remember and write down what changed when you used it.',
          'Use feedback to agree on the next small goal with your coach. Record the date and the lesson setting so later entries have context.',
        ],
        practice: 'Make a log with columns for date, coached activity, one thing that improved and one question for the next lesson.',
      },
    ]),

    // Special awards
    founders_award: course('Founder’s Award', 'Reflect on leadership, sustained service and the responsibilities you have taken on.', 'Leadership and service reflection', 'fa-award', [
      {
        id: 'reference',
        title: 'Collect examples of responsibility and service',
        intro: 'Specific examples help you explain how you have served your Company and what you learned from taking responsibility for others.',
        points: [
          'For each example, record the date, the need, your role and the outcome. Include a person who can confirm your contribution or offer feedback.',
          'Include an example of working alongside several people, such as planning with a partner organisation or supporting a newer member.',
          'Ask your Award Officer which guidance applies and what records and references they ask you to bring to a review.',
        ],
        practice: 'Make three reflection cards for service, leadership and personal growth. Add one dated example to each before discussing them with your Officer.',
      },
      {
        id: 'interview-reflection',
        title: 'Prepare to talk about your choices',
        intro: 'A thoughtful reflection explains what you did, what happened as a result and what you learned when things changed.',
        points: [
          'Choose an example where the group faced a decision. Explain what was at stake and who you consulted.',
          'Describe how feedback affected your actions, including where you asked for help or handed responsibility over to someone else.',
          'Think of a practical way to continue serving your Company or community after the activity ends.',
        ],
        practice: 'Ask a mentor to pose a question about a challenge you faced. Answer using the situation, your action and the result, then ask what detail would make the account clearer.',
      },
    ]),

    presidents_award: course('President’s Award', 'Review your record with an Officer and plan your next Company development step.', 'Planning an Officer review', 'fa-award', [
      {
        id: 'reference',
        title: 'Put your progress on one page',
        intro: 'A summary helps you and your Officer see your proficiency, service and leadership records together before you discuss the Award.',
        points: [
          'List each award or course by name, level and date. Use the company record to check what has been confirmed.',
          'Include the date and nature of any responsibility you held. Add one example of how it helped your group.',
          'Bring the summary and questions about the applicable guidance to your Award Officer.',
        ],
        practice: 'Create a sheet with headings for proficiency, service and leadership. Add your confirmed entries and circle one item to discuss at your next review.',
      },
      {
        id: 'next-step',
        title: 'Set your next learning goal with an Officer',
        intro: 'The next step on a badge journey might be to strengthen a skill, ask for feedback or find an activity that fits your interests and schedule.',
        points: [
          'Look across your compulsory and elective badges and mark skills you want a chance to practise.',
          'Write down any details you need the Officer to confirm, such as dates, the next class or a suitable way to record practical work.',
          'Agree on a check-in and make a note of what you will bring to it.',
        ],
        practice: 'Pick one next action you can explain in a sentence. Write who can help, what you will prepare and when you will check progress.',
      },
    ]),

    gold_award: course('Gold Award (Junior Section)', 'Review your Junior Section work and reflect on the skills you are bringing into Seniors.', 'Junior Section achievements', 'fa-star', [
      {
        id: 'reference',
        title: 'Describe a Junior Section achievement',
        intro: 'The Junior Gold Award recognises achievement in the Junior Section. Reviewing a favourite project can help you explain what you learned before moving on.',
        points: [
          'Choose a Junior activity, project or act of service that you can describe clearly and whose completion your Junior Officer can confirm.',
          'Keep a brief record of the date, task, your contribution and a skill you still use.',
          'Ask your Officer how to check the records and guidance for the Gold Award.',
        ],
        practice: 'Make a project card with a small sketch, a sentence about your contribution and one way to use the same skill in the Senior Section.',
      },
    ]),

    dofe_bronze: course('Duke of Edinburgh’s Bronze Award', 'Explore the four shared Award sections and draft a starting goal.', 'Choosing a starting goal', 'fa-medal', [
      {
        id: 'reference',
        title: 'Make a first plan for the four sections',
        intro: 'The International Award brings together Skills, Physical Recreation, Voluntary Service and an Adventurous Journey. Your Award Leader helps you choose suitable activities.',
        points: [
          'For Skills, Physical Recreation and Voluntary Service, list an activity you would enjoy doing regularly and a person who could guide you.',
          'For the Adventurous Journey, ask how the group will prepare, what instruction is offered and who can answer questions about the plan.',
          'For one activity, write where you are starting and a clear way to see improvement.',
        ],
        practice: 'Make a four-box plan, one box for each section. Add an activity idea and a question for your Award Leader in each box.',
        resources: [internationalAward],
      },
    ]),

    dofe_silver: course('Duke of Edinburgh’s Silver Award', 'Build a regular practice routine and reflect on how a journey team works together.', 'Keeping a record of progress', 'fa-medal', [
      {
        id: 'reference',
        title: 'Show progress between the start and review',
        intro: 'At Silver, a goal and a simple record can help you explain how your practice, service or teamwork changed over time.',
        points: [
          'Agree on a starting point and a way to track an activity with your Award Leader or assessor.',
          'Write a dated entry after each session with what you did and one thing you noticed, such as a new task you can complete or feedback from a partner.',
          'For a group journey discussion, prepare one example of sharing a task and one example of responding to a change in the plan.',
        ],
        practice: 'Create a record with two sample entries and a halfway review. Explain how the entries show progress toward your example goal.',
        resources: [internationalAward],
      },
    ]),

    dofe_gold: course('Duke of Edinburgh’s Gold Award', 'Explore how a Gold Residential Project develops teamwork and prepares you for unfamiliar settings.', 'Preparing for a shared residential project', 'fa-medal', [
      {
        id: 'reference',
        title: 'Look for a shared purpose in a residential project',
        intro: 'The Gold Residential Project gives participants experience of living and working with others on a shared activity away from home.',
        points: [
          'Ask your Award Leader how to review a possible project and how the provider will supervise and support its participants.',
          'Find out what the group aims to do and pick one contribution you could make while learning a new role.',
          'Plan how you will reflect on a time when you shared responsibilities, made decisions together or adjusted to a new environment.',
        ],
        practice: 'Draft three questions for an Award Leader or project organiser about the group task, supervision and what you would learn.',
        resources: [internationalAward],
      },
    ]),

    nco_proficiency: course('NCO Proficiency', 'Practise briefing a squad and giving feedback on a shared task.', 'Leading a small group', 'fa-people-group', [
      {
        id: 'reference',
        title: 'Give a short briefing with clear roles',
        intro: 'A non-commissioned officer helps a squad understand its task and supports members as they carry it out.',
        points: [
          'Say what the group needs to achieve, who is responsible for each part and when to check in.',
          'Ask someone to repeat an important detail in their own words so you can clear up confusion.',
          'Check with your Officer before the task so you know your responsibilities and when to seek help.',
        ],
        practice: 'Write a briefing for sorting paper supplies before Parade. Give it to two members and ask them who does what and when they should check in.',
      },
      {
        id: 'squad-review',
        title: 'Give feedback someone can act on',
        intro: 'Specific feedback tells someone what you observed and what action to try the next time.',
        points: [
          'Begin with an action you observed, such as laying out signs before people arrived. Explain what it helped the squad do.',
          'Ask what the member noticed about the task. Work together to choose one achievable change for next time.',
          'Ask your Officer to comment on how you explained the task and listened during the review.',
        ],
        practice: 'After a mock squad task, take turns naming one action that helped and suggesting one next action. Ask if the suggestion is clear enough to try.',
      },
    ]),

    bronze_scholastic: course('Bronze Scholastic Award', 'Review a school milestone and identify study habits that helped you.', 'Reflecting on primary school work', 'fa-book', [
      {
        id: 'reference',
        title: 'Remember the steps behind a school result',
        intro: 'A school result gives you a chance to reflect on how you practised and which study habits you want to keep.',
        points: [
          'Choose a subject where you improved and recall a piece of work that shows the change.',
          'Write one habit that helped, such as checking mistakes after a short quiz or asking a teacher to explain a difficult example.',
          'Ask your Award Officer which school record to bring and how to share it privately.',
        ],
        practice: 'Make a study card with a subject, one example of improvement and a habit you want to keep next term.',
      },
    ]),

    silver_scholastic: course('Silver Scholastic Award', 'Reflect on lower secondary study and organise the records to discuss with your Officer.', 'Building a study routine', 'fa-book', [
      {
        id: 'reference',
        title: 'Compare study methods across subjects',
        intro: 'Different subjects call for different study habits. Drawing a diagram may help with a process, while solving practice questions can reveal gaps in calculation.',
        points: [
          'Choose two subjects and write a study method you used for each. Look for a piece of work where the method helped.',
          'Check that any record you discuss with your Officer identifies the examination or assessment and the school year.',
          'Select one method to keep or adapt when your next subjects become more demanding.',
        ],
        practice: 'Make a two-row review with headings for subject, method, evidence of improvement and what to try next.',
      },
    ]),

    gold_scholastic: course('Gold Scholastic Award', 'Reflect on your secondary school studies and carry effective habits into your next step.', 'Reviewing a school milestone', 'fa-book', [
      {
        id: 'reference',
        title: 'Identify a habit you can carry forward',
        intro: 'Finishing secondary school offers a chance to review how you balanced subjects, managed deadlines and sought help.',
        points: [
          'Choose one difficult topic and recall the change that helped you understand it. Be specific about what you tried.',
          'List one habit that helped you keep track of several commitments, such as writing deadlines on a weekly planner.',
          'Ask your Award Officer how to present your official results privately for review and which guidance applies.',
        ],
        practice: 'Write a short note to your future self describing one study habit to keep, one to change and one place to seek help in your next course.',
      },
    ]),

    // Service and section transition
    three_year: course('Three Year Service Badge', 'Look back across Company sessions and describe how your contribution has grown.', 'Reflecting across sessions', 'fa-calendar-check', [
      {
        id: 'reference',
        title: 'Build a timeline of your service',
        intro: 'A timeline helps you remember how your role changed as you became more familiar with Company activities.',
        points: [
          'Put the sessions you served in order. Ask your Officer to check dates against the Company record.',
          'Choose one contribution from each session, such as attending regular practice, taking a small duty or helping a new member learn a routine.',
          'Look for an example of feedback you received and how you acted on it later.',
        ],
        practice: 'Draw a timeline with one event and one responsibility per session. Explain which experience best shows how your service developed.',
      },
    ]),

    long_year: course('Long Year Service Badge', 'Review an extended record of service and share one lesson with a newer member.', 'Sustained service', 'fa-calendar-check', [
      {
        id: 'reference',
        title: 'Put an extended service record in order',
        intro: 'Over time, you may move Companies, take on a different role or return after a gap. A dated record makes that history easier to check with your Officer.',
        points: [
          'List the Company and section you served in for each period. Flag dates that your Officer may need to confirm.',
          'Choose a moment when you learned something useful from an older member and another when you passed it on.',
          'Write a short note about how you would help the next member take on one of your duties.',
        ],
        practice: 'Draft a one-page timeline and a handover note explaining one routine at your Company, who helps run it and what a new member should bring.',
      },
    ]),

    junior_section: course('Junior Section Service Badge', 'Look back on your Junior Section experience as you settle into Seniors.', 'Junior Section service', 'fa-calendar-check', [
      {
        id: 'reference',
        title: 'Recall service from your time in Juniors',
        intro: 'Regular Junior Section activities help you learn what it means to take part, look after shared equipment and support others.',
        points: [
          'List the Junior sessions you remember. Ask a Junior Officer to help you check dates and attendance.',
          'Write one example of helping during a Junior activity and name the people who worked with you.',
          'Pick a habit from that experience, such as arriving ready or sharing materials fairly, to bring to the Senior Section.',
        ],
        practice: 'Create a before-and-after card with one Junior service memory and one way you could use that experience as a Senior.',
      },
    ]),

    one_year: course('One Year Service Badge', 'Review your participation and conduct during a Company session.', 'Reflecting on a session', 'fa-calendar-check', [
      {
        id: 'reference',
        title: 'Review the habits you built at Parade',
        intro: 'Looking back over a session can show how regularly taking part helped you learn and contribute to your Company.',
        points: [
          'Ask your Officer to review your attendance and discuss which Company activities helped you grow.',
          'Choose a moment when you put something you learned into practice, such as encouraging a squad member or preparing shared kit.',
          'Decide which habit you want to strengthen in the next session and how you could keep track of it.',
        ],
        practice: 'Write one note each about a skill, an example of helping someone and a habit to work on at your next Parade.',
      },
    ]),

    link: course('Link Badge', 'Reflect on your move from Juniors and learn who can help you settle into the Senior Section.', 'Moving into Seniors', 'fa-link', [
      {
        id: 'reference',
        title: 'Connect a Junior achievement to a Senior activity',
        intro: 'The Link Badge marks the transition from Junior to Senior Section. A good first step is to identify a familiar skill you can build on with your new squad.',
        points: [
          'Choose a Junior achievement and explain one skill it gave you, such as caring for equipment or working with a team.',
          'Ask an Officer or squad leader to explain a Senior routine you have yet to learn.',
          'Check with your Officers about the records from your Junior Section and what to bring to a Badge review.',
        ],
        practice: 'Make a transition card with something you can already do, a question about Seniors and the name of an Officer or squad leader you can ask.',
      },
    ]),
  };
})();
