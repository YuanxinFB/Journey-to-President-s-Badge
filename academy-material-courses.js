const ACADEMY_SUPPLIED_MATERIALS = (() => {
  const formats = { pptx: 'PowerPoint', docx: 'Word', png: 'PNG' };
  const file = (label, filename) => ({
    label,
    url: `academy/materials/${filename}`,
    format: formats[filename.split('.').pop()],
    download: true,
  });
  const lesson = (id, title, intro, points, practice, resources = []) => ({
    id, title, intro, points, practice, resources,
  });
  const section = (title, icon, lessons) => ({ title, icon, lessons });
  const course = (title, description, modules) => ({ title, description, modules });
  const twoDigits = number => String(number).padStart(2, '0');
  const studio = { label: 'Open the 3D Drill Studio', view: 'studio' };
  const library = { label: 'Open the Library', view: 'library' };

  const classDeck = (week, topic) => file(`Target class ${twoDigits(week)} · ${topic}`, `target-class-${twoDigits(week)}.pptx`);
  const targetIntro = classDeck(1, 'Introduction');
  const targetBasics = classDeck(2, 'Boys’ Brigade Basics');
  const targetTraditions = classDeck(11, 'Traditions, Hymns, Songs and Bugle Calls');
  const classFiles = {
    target: {
      origin: [targetBasics, classDeck(3, 'The Founder')],
      object: [targetBasics],
      malaysia: [classDeck(5, 'The Boys’ Brigade in Malaysia')],
      'bb-asia': [classDeck(4, 'BB Asia and Related Organisations')],
      company: [targetIntro, classDeck(6, 'Your Company'), classDeck(7, 'Non-Commissioned Officers')],
      traditions: [targetTraditions],
      uniform: [classDeck(8, 'Uniform')],
      awards: [classDeck(13, 'Awards')],
      songs: [targetTraditions],
      bugle: [targetTraditions],
      symbols: [classDeck(12, 'Citizenship')],
      education: [classDeck(9, 'Our Great Captain'), classDeck(10, 'Our Living')],
      compliments: [targetIntro],
    },
  };


  const computerOrientation = file('Basic and Advanced orientation slides', 'computer-orientation.pptx');
  const recruitmentBrief = file('Recruitment Award briefing · online edition', 'recruitment-briefing.pptx');
  const citizenshipWeeks = [
    ['Introduction', '介绍', 'Start with the topics and learning goals in the week-one materials.',
      ['List the government and community terms introduced in class.', 'Agree how to use the English and Chinese versions to review any unfamiliar terms.'],
      'Write one question you would like to answer about how Malaysia is governed.'],
    ['Government of Malaysia', '马来西亚政府（三权分立的概述）', 'Compare the legislature, executive and judiciary.',
      ['The legislature debates and passes legislation.', 'The executive administers government and implements policy.', 'Courts resolve cases and interpret the law.'],
      'Draw the three branches and give an example of the work each does.'],
    ['Malaysian Cabinet', '马来西亚联邦内阁（行政部门）', 'Study how ministries and Cabinet fit within the Executive Branch.',
      ['A ministry is responsible for a policy area or portfolio.', 'Use the deck to learn how the Cabinet works. Check current members and portfolios against dated official information.'],
      'Pick a ministry and describe a service or programme within its remit.'],
    ['State Government', '州政府（森美兰州）', 'Compare the Selangor case study in the English deck with the Negeri Sembilan case study in the Chinese deck.',
      ['Identify the people and institutions responsible for state matters.', 'Keep the examples tied to the state they describe.'],
      'Make a two-column chart of the case studies, with one feature they share and one feature that differs.'],
    ['Local Governments', '地方政府', 'Find the local authority that serves the neighbourhood around your Parade venue.',
      ['Look at the services the local authority describes in its public directory.', 'Think through which service you would contact about a concern in a public area.'],
      'Choose a neighbourhood issue and explain which local service handles it.'],
    ['Elections and Political Parties', '选举和政治', 'Study the roles of voters, candidates and political parties.',
      ['Distinguish an election process from an individual campaign.', 'Use the same questions to compare claims from different parties.'],
      'Sketch a timeline from preparing for an election through voting and counting.'],
    ['Judiciary', '司法', 'Study how courts deal with cases and interpret the law.',
      ['Identify the courts named in the deck.', 'Use the classroom examples to distinguish civil and criminal matters.'],
      'Explain to a partner why an independent judiciary matters.'],
    ['Crime Prevention', '罪犯防范', 'Consider what members, public agencies and community organisations can do to promote safety.',
      ['Recognise ways to reduce a risk and get help early.', 'Use public reporting channels and seek an adult’s help when needed.'],
      'Plan a short public-safety message for an audience your Company knows.'],
    ['Rights and Responsibilities', '公民权益和责任', 'Think about the relationship between citizenship rights and responsibilities.',
      ['Keep rights and responsibilities distinct when discussing examples.', 'Connect classroom ideas to one way you can contribute to your community.'],
      'Discuss a situation where members can exercise a right while respecting someone else’s.'],
    ['Revision and Summary', '复习', 'Review the earlier weeks by explaining ideas in your own words.',
      ['Return to any topic you can name but cannot explain.', 'Use both language versions to check key terms.'],
      'Write three revision questions and exchange them with a partner.'],
  ];
  const citizenshipLessons = citizenshipWeeks.map(([title, chinese, intro, points, practice], index) => {
    const week = twoDigits(index + 1);
    const resources = [
      file(`Week ${week} · ${index === 3 ? 'Selangor case study · ' : ''}English`, `citizenship-week-${week}-en.pptx`),
      file(`第 ${index + 1} 周 · ${chinese}`, `citizenship-week-${week}-zh.pptx`),
    ];
    return lesson(`week-${week}`, title, intro, points, practice, resources);
  });

  const internationalAdvanced = file('Advanced slides · Global Fellowship and country studies', 'international-relations-advanced.pptx');
  const bbAsiaCourse = file('Basic slides · BB in Asia and BB Asia', 'international-relations-basic.pptx');
  const workoutPosters = (first, last) => Array.from({ length: last - first + 1 }, (_, index) => {
    const number = twoDigits(first + index);
    return file(`Body Workout Challenge ${number}`, `physical-training-workout-${number}.png`);
  });
  const adventureOrientation = file('Adventure @ Home · programme orientation', 'adventure-at-home-orientation.pptx');
  const adventureBasic = file('Adventure @ Home · Basic weekly lesson pack', 'adventure-at-home-basic.pptx');
  const adventureAdvanced = file('Adventure @ Home · Advanced weekly lesson pack', 'adventure-at-home-advanced.pptx');

  const courses = {
    christian_ed: course('Christian Education', 'Work through Bible Basics with your Company. Learn how the Bible is organised, find passages, and take part in group study.', [
      section('Getting to know the Bible', 'fa-book-open', [
        lesson('bible-origins', 'How did we get the Bible?', 'The Bible Basics course begins by looking at how the writings of the Bible came together.',
          ['Read 2 Timothy 3:16 and discuss what the course means by Scripture being inspired.', 'Distinguish when a text was written from how it was collected and handed down.'],
          'Write down three things you already know about the Bible and one topic you want to understand.'),
        lesson('reading-and-trust', 'How can we know the Bible is true?', 'Explore the questions about truth and trust posed in the second lesson.',
          ['Compare the kinds of evidence the lesson asks you to consider.', 'Read Psalm 119:160 and discuss what the verse says about God’s word.'],
          'Read a passage with your group and bring one question to your next discussion.'),
        lesson('bible-structure', 'The anatomy of the Bible', 'Use the table of contents to find your way around the Old and New Testaments.',
          ['A Bible reference gives the book, chapter and verse or range of verses.', 'The course groups books by form, including law, poetry, history, Gospels and letters.'],
          'Ask your group to call out three references. Find each passage and name its testament.'),
      ]),
      section('Survey the Old and New Testaments', 'fa-book-bible', [
        lesson('old-testament-part-1', 'Old Testament organisation · Part 1', 'Work through the books of law, history and poetry described in the study.',
          ['Start with Genesis through Deuteronomy.', 'Use a Bible to locate the historical books and find examples of poetry.'],
          'Choose one book from each group and say what you noticed in what you read.'),
        lesson('old-testament-part-2', 'Old Testament organisation · Part 2', 'Continue the Old Testament survey with the prophetic books.',
          ['Locate examples from the Major and Minor Prophets in a Bible.', 'Read a short passage and discuss its message with your group.'],
          'Make two lists for the prophet groups and locate two examples in a Bible.'),
        lesson('new-testament-part-1', 'New Testament organisation · Part 1', 'Study the four Gospels and the book of Acts.',
          ['Matthew, Mark, Luke and John are the four Gospels.', 'Acts describes the early Church and the spread of its message.'],
          'Choose a scene from a Gospel and explain where it fits in the story.'),
        lesson('new-testament-part-2', 'New Testament organisation · Part 2', 'Explore the letters and Revelation.',
          ['Read the opening of different letters to identify the people or communities addressed.', 'Find Revelation and its place in the course outline.'],
          'Choose one short letter and tell the group who it addresses and one theme you see.'),
      ]),
      section('Reading and reflection', 'fa-pen-to-square', [
        lesson('study-method', 'How to study the Bible', 'Practise observing a passage, interpreting what it says and considering how to apply it.',
          ['Read enough of the surrounding text to understand the passage.', 'Write down what stands out, a question it raises and how it might inform your actions.'],
          'Review your notes with a partner and revisit one question from your first lesson.'),
        lesson('priorities', 'Group activity on priorities', 'Reflect on how you spend your time before discussing your priorities with your group.',
          ['List the activities that take most of your time, then discuss one of them in a small group.', 'Choose something you are comfortable sharing.'],
          'Identify one habit you would like to give more time to this week.'),
      ]),
    ]),
    drill: course('Drill', 'Study the basic positions and parade procedure, then practise the movements with your Company instructor.', [
      section('Basic positions and commands', 'fa-person-military-pointing', [
        lesson('basic-positions', 'Attention, stand at ease and stand easy', 'Start with Sedia, Senang Diri and Rehatkan Diri.',
          ['Watch the 3D demonstrations from more than one angle.', 'Compare foot placement, arm placement and posture.', 'Notice how consistent foot placement helps the squad stand in alignment.'],
          'Ask your instructor to check your position and alignment as you show each stance.', [studio]),
        lesson('squad-commands', 'Listening and responding as a squad', 'A squad uses a common command and timing to move together.',
          ['Listen for the words that identify the movement and the word that cues the action.', 'Follow your instructor’s timing when moving from one position to another.'],
          'Take turns giving and responding to the commands your instructor has taught.', [studio, library]),
      ]),
      section('Parade turnout and procedure', 'fa-shirt', [
        lesson('parade-turnout', 'Turnout and paying compliments', 'Prepare the uniform your Company requires and practise your parade approach.',
          ['Use the February 2025 Uniform Manual for the dress and placement diagrams.', 'Learn how to recognise ranks and address Officers.', 'Ask your instructor to demonstrate how to halt, pay compliments and move off.'],
          'Do a turnout check with a squad leader and practise approaching an Officer.'),
      ]),
    ]),
    recruitment: course('Recruitment', 'Prepare an introduction to the Brigade, help run a recruitment activity, and follow up with prospective members.', [
      section('Recruiting in your Company', 'fa-people-group', [
        lesson('recruitment-plan', 'Plan a recruitment activity', 'Talk with your Officer about the award pathway and the role you will take on.',
          ['For a committee activity, agree on an audience, roles, format and follow-up.', 'The online briefing describes an alternative used during the pandemic. Confirm the evidence your Company wants for your activity.'],
          'Write a one-page plan with the purpose, audience, roles, programme and expected follow-up.', [recruitmentBrief]),
        lesson('present-the-brigade', 'Present the Brigade', 'Use the language and examples that will make sense to the people you invite.',
          ['Introduce your Company and explain what a typical Parade looks like.', 'Explain how a prospective member can attend and who can answer questions.', 'Rehearse with a member who can check your facts and timing.'],
          'Give a two-minute introduction and collect one piece of feedback about what was clear.',
          [file('Senior Recruitment Kit · English', 'recruitment-kit-en.pptx'),
            file('高级组招募工具包 · 中文', 'recruitment-kit-zh.pptx')]),
        lesson('welcome-and-review', 'Welcome a recruit and review the activity', 'Make sure new members know what to expect after their first visit.',
          ['Introduce the recruit to a squad leader and explain the next Parade activity.', 'Follow up through your Company’s usual channels.', 'Discuss what happened, what engaged the audience and what you would change.'],
          'Prepare a short review for your Officer and suggest one improvement for the next activity.', [recruitmentBrief]),
      ]),
    ]),
    computer_knowledge: course('Computer Knowledge', 'Learn computing fundamentals, build a useful Basic project and plan your Advanced work with an Officer.', [
      section('Basic computing and projects', 'fa-computer', [
        lesson('computing-foundations', 'Computing fundamentals', 'Start with the Basic and Advanced orientation slides.',
          ['Describe how a computer receives input, processes it, and produces output.', 'Explain the difference between hardware and software.', 'Use the member questions to find topics you should revisit.'],
          'Draw an input, process and output example from a computer task you do regularly.',
          [computerOrientation]),
        lesson('basic-project', 'Choose a project tool', 'Choose word processing, spreadsheets or presentation software with your assessing Officer.',
          ['A document project uses headings, layout and sources to explain a topic.', 'A spreadsheet project uses organised data, calculations and charts to answer a question.', 'A slides project uses a clear sequence and readable visuals to support a presentation.'],
          'Outline your first draft and pick one skill to practise.'),
        lesson('real-life-application', 'Put a project to use', 'The Basic orientation includes a real-life application component.',
          ['Ask someone in your Company what document, spreadsheet or presentation would help them.', 'Explain what you will deliver, then test it with the person who will use it.'],
          'Revise the file after feedback and explain what you changed.', [computerOrientation]),
      ]),
      section('Advanced work', 'fa-laptop-code', [
        lesson('advanced-project', 'Facilitate, create and apply', 'Discuss the Advanced facilitation, creative media and practical application components.',
          ['Help Basic participants practise a skill and reflect on how you explain it.', 'Propose a manageable creative project with a suitable tool and clear audience.', 'Use your Company’s approved publishing process for any public-facing work.'],
          'Draft the proposal with your Officer and review what the project will cover.',
          [computerOrientation, file('Creative media project · blank proposal template', 'computer-project-proposal-template.docx')]),
      ]),
    ]),
    nature_awareness: course('Nature Awareness', 'Explore Malaysian biodiversity, habitats and conservation, then prepare to observe a local habitat.', [
      section('Biodiversity and forests', 'fa-tree', [
        lesson('biodiversity', 'Introduction and biodiversity', 'Biodiversity describes the variety of life at genetic, species and ecosystem levels.',
          ['Genetic diversity is variation within a species.', 'Species diversity describes the variety of species found in an area.', 'Ecosystem diversity describes the variety of habitats and ecological communities.'],
          'List one example for each level from a place you know.'),
        lesson('tropical-rainforests', 'Introduction to tropical rainforest', 'Explore the structure and features of a warm, wet tropical forest.',
          ['Compare the conditions in the emergent layer, canopy, understorey and forest floor.', 'Think about how rainforest plants respond to those conditions.'],
          'Sketch the four layers and label one characteristic of each.'),
        lesson('forest-types-one', 'Forest types of Malaysia · Part I', 'Compare mangrove, peat swamp, lowland dipterocarp and hill dipterocarp forests.',
          ['A forest type may reflect the conditions at a site, such as elevation, saltwater or waterlogged soil.', 'Compare winged dipterocarp fruits with mangrove root adaptations.'],
          'Choose two forest types and compare their terrain, water conditions and characteristic plants.'),
        lesson('forest-types-two', 'Forest types of Malaysia · Part II', 'Continue with upper dipterocarp, montane, limestone and other forest types.',
          ['Compare the plant features in misty highland forests with those in the lower forests.', 'Look at how soil and exposed limestone affect where plants grow.'],
          'Make a profile showing how forest characteristics change as elevation increases.'),
      ]),
      section('Marine ecosystems, wildlife and fieldwork', 'fa-binoculars', [
        lesson('marine-ecosystems', 'Marine ecosystems of Malaysia', 'Study estuaries, beaches, rocky shores, tidal flats, seagrass meadows and coral reefs.',
          ['Compare what shapes each habitat and where you would expect to find it.', 'Look at the role of estuaries, seagrass and reefs in supporting marine life.'],
          'Choose two marine habitats and explain how conditions differ for the plants or animals living there.'),
        lesson('iconic-species', 'Iconic plants and animals of Malaysia', 'Use the slide photographs to practise describing and identifying Malaysian wildlife.',
          ['Compare mammals, birds, reptiles, amphibians, invertebrates and plants.', 'Describe features that you could observe and record without disturbing wildlife.'],
          'Choose two Malaysian species and make an identification note for each.'),
        lesson('ecosystem-importance', 'The importance of our ecosystems', 'Explore how natural systems support wildlife and human communities.',
          ['Describe one part of the water or carbon cycle involving a forest.', 'Consider how coasts are buffered by mangroves, seagrass and coral reefs.', 'Discuss how an ecosystem supports livelihoods or culture.'],
          'Describe one benefit your community gets from a nearby habitat and an action that could help protect it.'),
        lesson('nature-fieldwork', 'Field observations and guided walks', 'Plan field notes or a guided walk with your Officer.',
          ['Record the date, site and observable features as you make notes for a report.', 'For an interpreted walk, prepare a short explanation for each stop and rehearse it with your Officer.'],
          'Prepare one observation or a sample stop for your Officer to review.'),
      ]),
    ]),
    citizenship: course('Citizenship', 'Work through the ten Basic classes in English or Chinese, then use the Advanced materials to prepare an Officer-approved study.', [
      section('Basic · government and public life', 'fa-landmark', citizenshipLessons.slice(0, 5)),
      section('Basic · civic knowledge and revision', 'fa-flag', citizenshipLessons.slice(5)),
      section('Advanced · research and present', 'fa-magnifying-glass', [
        lesson('advanced-study', 'Research a civic issue', 'Select a topic from the Basic course and agree a focused research question with your Officer.',
          ['Identify the agencies and community organisations connected with the issue.', 'Record the sources you use for each finding.', 'Organise a report or presentation around your question, evidence and what members can do.'],
          'Write a short proposal naming the topic, likely sources and how you plan to present your findings.',
          [
            file('Advanced Citizenship · officer presentation', 'citizenship-advanced-officer-slides.pptx'),
            ]),
      ]),
    ]),
    international_relations: course('International Relations', 'Explore how the Brigade developed in Asia and around the world, then compare the activities of Companies in different places.', [
      section('The Brigade across borders', 'fa-globe', [
        lesson('bb-in-asia', 'BB in Asia and the development of BB Asia', 'The Basic slides trace how Brigade work reached different parts of Asia and how the regional fellowship developed.',
          ['Locate the places named in the deck and create a timeline from dated examples.', 'Look at how the fellowship supports cooperation between member organisations.'],
          'Compare BB in Malaysia with one other country discussed in the Basic slides.', [bbAsiaCourse]),
        lesson('global-fellowship', 'Global Fellowship', 'The Advanced slides introduce the worldwide fellowship and suggest a country study outside Asia.',
          ['Trace the relationship between the former World Conference and Global Fellowship.', 'Use the organisation’s current publications to verify membership and recent examples when preparing your own study.'],
          'Choose a country outside Asia and identify one feature of its Brigade programme to compare with Malaysia.', [internationalAdvanced]),
      ]),
      section('Coursework', 'fa-file-lines', [
        lesson('country-study', 'Prepare a country study', 'Plan a short presentation or report on Brigade life in another country.',
          ['Cover how BB started there and research present-day activities.', 'Identify similarities and differences using examples you can source.', 'Ask your Officer to confirm how to present the coursework.'],
          'Make a first slide or report outline showing your topic, comparison and source list.'),
      ]),
    ]),
    physical_training: course('Physical Training', 'Use the workout cards to discuss a suitable routine and keep a record of your progress.', [
      section('Plan and practise', 'fa-person-running', [
        lesson('training-plan', 'Build a training plan', 'Agree the exercises, pace and goals with your Officer or instructor, using the challenge pack for ideas.',
          ['Check the movement with your instructor before adding repetitions.', 'Make room for warm-up, breaks and cool-down.', 'Record what you can do comfortably as a starting point.'],
          'Choose an activity and write a short plan that you can review with your instructor.'),
        lesson('workout-cards-1-4', 'Body Workout Challenge · cards 01–04', 'Use the first four cards to identify exercises and discuss how to fit them into your routine.',
          ['Ask your instructor to demonstrate unfamiliar movements.', 'Record which exercises you tried and how the session felt.'],
          'Pick one movement to review with your instructor.', workoutPosters(1, 4)),
        lesson('workout-cards-5-8', 'Body Workout Challenge · cards 05–08', 'Review the next four cards and reflect on the routine you have already started.',
          ['Keep the pace and repetitions suitable for you.', 'Compare your notes across sessions for one change you can describe.'],
          'Bring your notes to your instructor and agree one next step.', workoutPosters(5, 8)),
        lesson('workout-cards-9-12', 'Body Workout Challenge · cards 09–12', 'Use the final four cards to discuss progression and review your training record.',
          ['Review how you performed movements earlier in the challenge.', 'For a supervised group activity, explain the technique and show where members can ask for help.'],
          'Write a closing note on one skill you improved and one you want to keep practising.', workoutPosters(9, 12)),
      ]),
    ]),
    safety: course('Safety', 'Practise spotting hazards and evaluating safety information.', [
      section('Hazard awareness and source checking', 'fa-shield', [
        lesson('hazard-review', 'Spot hazards and plan a response', 'Use a familiar Company meeting space to practise a simple hazard review with an Officer.',
          ['Describe a hazard, who might be affected and where it occurs.', 'Discuss a practical action with the person responsible for the space.', 'Record who will check the action and when.'],
          'Write up one example from a supervised review of your Parade venue.'),
        lesson('historical-safety-research', 'Evaluate dated safety information', 'Review how the date and publisher affect whether safety information applies today.',
          ['Identify how the assignment asks members to find and record sources.', 'Check the date and publisher when judging whether a safety reference is current and relevant.', 'For activity planning, check current guidance with your Officer.'],
          'Choose one research prompt and explain how a learner would check the date and authority of their sources.'),
      ]),
    ]),
    camping: course('Camping', 'Use the Adventure @ Home lesson packs to review campcraft, equipment, pitching and campsite care before supervised practice.', [
      section('Campcraft and equipment', 'fa-tent', [
        lesson('campcraft', 'Knots and campcraft', 'Start with the Basic weekly lessons and see where campcraft fits in a Company camping programme.',
          ['Identify the practice knots your instructor assigns.', 'Ask your instructor to demonstrate a practical use and check your work.'],
          'Show the instructor two knots you have practised and explain when your group might use them.', [adventureOrientation, adventureBasic]),
        lesson('camp-setup', 'Choose and set up a campsite', 'Use the camp layout and tent topics to prepare for an Officer-led practice session.',
          ['Sketch areas for shelter, group activity and hygiene.', 'Check the tent and equipment list with your instructor before practice.'],
          'Draw a campsite layout and ask a partner whether each area has an obvious purpose.', [adventureBasic]),
        lesson('camp-care', 'Care for equipment and leave the campsite tidy', 'The Advanced weekly lessons cover camp equipment care, hygiene and shared responsibilities.',
          ['Agree how to inspect, clean and return borrowed equipment.', 'Discuss waste and site care responsibilities with your group.'],
          'Make a checklist for packing up and taking care of the area.', [adventureAdvanced]),
      ]),
    ]),
    expedition: course('Expedition', 'Use Adventure @ Home as a study pack for equipment, route sketches and navigation before planning a supervised outing.', [
      section('Plan and navigate', 'fa-map-location-dot', [
        lesson('pack-equipment', 'Prepare equipment and pack a rucksack', 'Use the Basic weekly lessons to plan what to bring and how to organise it.',
          ['Consider the activity, conditions and group plan as you make a list.', 'Identify what you carry and what the group shares.'],
          'Bring an equipment list for your Officer or instructor to check.', [adventureOrientation, adventureBasic]),
        lesson('maps-and-compass', 'Read maps, use a compass and sketch a route', 'Practise map symbols, scale and directions before working on a route.',
          ['Locate landmarks and compare map distance using the scale.', 'Draw a short sketch showing landmarks, direction and an agreed start and finish.'],
          'Explain the route on the map to a partner using three landmarks.', [adventureBasic, adventureAdvanced]),
        lesson('supervised-outing', 'Prepare a route plan and review it', 'Use the weekly materials to discuss route choice and what to record.',
          ['Agree the route and responsibilities with your instructor.', 'Use agreed check-in points and record observations along the route.'],
          'Draft a practice route plan and ask your Officer how the Company will assess it.', [adventureAdvanced]),
      ]),
    ]),
  };

  return { courses, classFiles };
})();

const ACADEMY_MATERIAL_COURSES = ACADEMY_SUPPLIED_MATERIALS.courses;
const ACADEMY_CLASS_FILES = ACADEMY_SUPPLIED_MATERIALS.classFiles;
