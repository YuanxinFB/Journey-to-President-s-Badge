const ACADEMY_COURSES = (() => {
  const handbookUrl = 'https://www.scribd.com/document/1000181052/BBM-Handbook-Senior-2024-Pre-Publish-Edition';
  const recruitResources = 'https://www.bb8pj.com/rec-resources';
  const bbmHistory = 'https://www.bbmalaysia.org/history/';
  const handbook = pages => ({ label: `BBM Senior Member’s Handbook · ${pages}`, url: handbookUrl });
  const slides = (code, title) => ({
    label: `BK ${code} · ${title}`,
    url: `academy/target/bk-${code}.pptx`,
    format: 'PowerPoint · Junior reference',
    download: true,
  });
  const song = (id, label) => {
    const { src, duration } = ACADEMY_SONG_TRACKS[id][0];
    return { label, src, duration };
  };
  const bugle = id => {
    const track = ACADEMY_BUGLE_TRACKS.find(item => item.id === id);
    return { label: track.title, src: track.src, duration: track.duration };
  };

  return {
    target: {
      title: 'Target Badge',
      description: 'Start your Senior Section badge journey. Get to know the Brigade and your Company, practise for Parade, and prepare for your Target written test.',
      requirements: [
        'Target is the first Senior Section proficiency award. Complete it before undertaking other proficiency awards.',
        'Attend Company regularly for at least three months, or attend 25% of the sessions in the year or session.',
        'Complete the course of instruction and pass your Company’s written Target test. Use the Academy to study and ask your Officer about the Company and practical activities.',
        'Your Company may include a two-day, one-night recruits’ camp. Wear other awards only after completing the Target requirements.',
      ],
      reference: handbook('pp. 125–126 · pre-published edition'),
      modules: [
        {
          title: 'Brigade foundations',
          icon: 'fa-compass',
          lessons: [
            {
              id: 'origin',
              title: 'How the Brigade began',
              intro: 'Sir William Alexander Smith founded The Boys’ Brigade on 4 October 1883 at the Free Church Mission Hall on North Woodside Road in Glasgow, Scotland.',
              points: [
                'The first unit was the 1st Glasgow Company. Members took part in activities such as drill, gymnastics and games.',
                'Smith was a Sunday school teacher and a member of the Rifle Volunteers. He combined Christian teaching with organised activity and discipline.',
                'The Brigade’s example helped inspire other youth movements, including the Scouts. In 1926, it united with the Boys’ Life Brigade, whose cross was incorporated into the BB emblem.',
              ],
              practice: 'Without looking, name the founder, the date and the city. Explain how his experiences shaped the activities of the first Company.',
              resources: [slides('1-1', 'History of The Boys’ Brigade'), slides('1-2', 'Founder'), { label: 'BBM · Our history', url: bbmHistory }],
            },
            {
              id: 'object',
              title: 'Object, motto and emblem',
              intro: '“The advancement of Christ’s Kingdom among Members and the promotion of habits of Obedience, Reverence, Discipline, Self-Respect and all that tends towards a true Christian Character.”',
              points: [
                'The BB Object sets out the purpose of the Brigade. Think of the four habits as things members put into practice at Parade, at home and in the community.',
                'The motto is “Sure and Stedfast”, from Hebrews 6:19 in the King James Version. The anchor represents the hope described in the verse.',
                'Identify the anchor, the red cross, the B.B. initials and the motto on the emblem. The Malay form of the motto is “Tetap & Teguh”.',
              ],
              image: {
                url: 'academy/target/bb-emblem.png',
                alt: 'Gold anchor in front of a red cross with the initials B.B. and the motto Sure and Stedfast',
                caption: 'BB emblem from the BK 1-3 lesson',
              },
              practice: 'Recite the Object and the motto. Sketch the emblem and label its main parts, then give one example of a BB habit in action.',
              resources: [handbook('pp. 13–14'), slides('1-3', 'Object, Motto & Emblem'), { label: 'BBM · Our values', url: 'https://www.bbmalaysia.org/our-values/' }],
            },
            {
              id: 'malaysia',
              title: 'The Brigade in Malaysia',
              intro: 'The 1st Penang Company began in 1946. Robert Davis brought the idea to Penang and Geh Hun Kheng became the first BB Captain in Malaya.',
              points: [
                '1954 · The 1st Kuala Lumpur Company began under Wesley Methodist Church.',
                '1957 · The Federation of Malayan Council was formed. Members took part in the Merdeka Parade on 31 August.',
                '1961–1964 · The 1st Kuching Company brought BB to Sarawak, followed by the formation of The Boys’ Brigade in Malaysia in 1964.',
              ],
              practice: 'Draw a timeline from 1946 to 1964. Add a date from your own Company’s history.',
              resources: [slides('4-1', 'The Boys’ Brigade in Malaysia'), { label: 'BBM · Malaysian history', url: bbmHistory }],
            },
            {
              id: 'bb-asia',
              title: 'BB Asia and the wider Brigade',
              intro: 'The Brigade works across national borders. Global Fellowship connects Brigades worldwide, and BB Asia supports cooperation and growth across the region.',
              points: [
                'The 1st Swatow Company in China dates to 1915. James Fraser established the 1st Singapore Company in 1930.',
                'Regional representatives signed an agreement in Johor Bahru in 2003. The first BB Asia General Council met in Singapore in May 2004.',
                'BB Asia helps members share training, develop programmes and extend Brigade work into new communities.',
              ],
              practice: 'Find Malaysia, Singapore and Hong Kong on a map. Describe one way Companies in different places could learn from one another.',
              resources: [handbook('pp. 36–37'), slides('4-2', 'The Boys’ Brigade Asia')],
            },
          ],
        },
        {
          title: 'Company life and awards',
          icon: 'fa-people-group',
          lessons: [
            {
              id: 'company',
              title: 'Your Company, sponsoring body and ranks',
              intro: 'The Company is your local BB unit. Its Captain leads the Company, supported by Officers and members who take on leadership duties.',
              points: [
                'The Chaplain supports spiritual life. Lieutenants and Warrant Officers help run the programme. Ask your Officer how the sponsoring body supports the Company and who serves as your Chaplain.',
                'The usual member progression is Private, Lance Corporal, Corporal and Sergeant. Lance Corporals, Corporals and Sergeants are NCOs. An appointed Staff Sergeant serves as an auxiliary Officer.',
                'Look at the sleeve chevrons used by your Company. Compare one stripe for Lance Corporal, two for Corporal and three for Sergeant.',
              ],
              practice: 'Make a one-page profile with your Company’s full name, founding year, sponsoring body, Captain, Parade venue and Parade day. Ask an Officer to check it.',
              resources: [handbook('pp. 45 and 58–64'), slides('2-1', 'My BB Company and its Sponsoring Body')],
            },
            {
              id: 'traditions',
              title: 'Company history and traditions',
              intro: 'A Parade is the regular meeting of a BB Company. Its opening and closing routines help members learn discipline and show respect.',
              points: [
                'Attend regularly and let the appropriate leader know in advance if you will be absent. Learn when your Company uses the handshake and holds its Enrolment Service.',
                'The buttonhole badge is for wear out of uniform. Ask an Officer to show you the badge and explain when your Company wears it.',
                'If you move, speak with your Officers about transferring to another Company. Former members can continue to support the Brigade through their example and service.',
              ],
              practice: 'Ask an Officer or former member about a memorable event in your Company. Write down when it happened, what members did and which tradition it shows.',
              resources: [handbook('pp. 46–49'), slides('3-3', 'BB Tradition, Part 1'), slides('3-4', 'BB Tradition, Part 2')],
            },
            {
              id: 'uniform',
              title: 'Wearing and caring for the Senior uniform',
              intro: 'Start with the dress your Company calls for. Ask an Officer to show you the difference between Senior Day Dress, Ceremonial Dress, Drill Kit and PT Kit.',
              points: [
                'Check your cap, name tag above the left breast pocket, aligned belt and clean black footwear. Use the Senior uniform guide for the complete checklist and badge placement.',
                'Follow the garment care instructions, press clothing as appropriate, tie your laces, and clean your footwear, buckle and badges before Parade.',
                'The Junior uniform slides explain why turnout matters. Use the Senior handbook and Senior uniform checklist for the uniform you wear.',
              ],
              practice: 'Lay out your Senior Day Dress before Parade. Check each item with a squad leader and correct one thing they identify.',
              resources: [
                handbook('pp. 65–78'),
                slides('2-2', 'The Boys’ Brigade Uniform'),
              ],
            },
            {
              id: 'awards',
              title: 'Introduction to the Awards Scheme',
              intro: 'The Senior Awards Scheme recognises service, special achievements and proficiency. Target is the starting point for proficiency awards.',
              points: [
                'Service awards reflect attendance and commitment over time. The President’s and Founder’s badges are examples of special awards.',
                'Proficiency awards include compulsory and elective subjects. Elective groups cover interest, adventure, community and physical activities.',
                'Recruitment is a separate award. Give a prospective member an accurate picture of what your Company does and ask your Officer how to help with an open Parade.',
              ],
              practice: 'Use the badge catalog to name one award in each elective group and pick one you would like to work towards after Target.',
              resources: [handbook('pp. 109–115'), slides('5-1', 'Recruitment · further study')],
            },
          ],
        },
        {
          title: 'Brigade songs and bugle calls',
          icon: 'fa-music',
          lessons: [
            {
              id: 'songs',
              title: 'Three Brigade songs',
              intro: 'Learn to recognise and sing The Anchor Song, Will Your Anchor Hold and Mighty Band of Brothers.',
              points: [
                'The Anchor Song connects the Brigade’s emblem with the motto and the way members live.',
                'Will Your Anchor Hold uses the image of an anchor in a storm to describe trust in Christ through difficulties.',
                'Mighty Band of Brothers celebrates members working together across countries.',
              ],
              audio: [
                song('anchor-song', 'The Anchor Song'),
                song('will-your-anchor-hold', 'Will Your Anchor Hold'),
                song('mighty-band-of-brothers', 'Mighty Band of Brothers'),
              ],
              practice: 'Sing the chorus of each song with your Company. Then have a partner hum the opening of one and try to identify it.',
              resources: [
                { label: 'Lyrics, recordings and scores in the Library', view: 'library' },
                { label: 'The Anchor Song · 8th Petaling Jaya Company', url: recruitResources },
                slides('3-1', 'BB Songs, Part 1'),
                slides('3-2', 'BB Songs, Part 2'),
              ],
            },
            {
              id: 'bugle',
              title: 'Recognise six bugle calls',
              intro: 'Listen to each call, then learn what it signals. Ask your Officer which calls your Company uses at Parade and at camp.',
              points: [
                'Warning for Parade gives members time to get ready. Fall-In signals that it is time to form up.',
                'Reveille (Rouse) calls members to attention. Retreat is used when the Brigade flag is lowered at the end of the day.',
                'Last Post is played in remembrance. General Salute accompanies a formal salute, such as at a Guard of Honour.',
              ],
              audio: ['warning-for-parade', 'fall-in', 'reveille-rouse', 'retreat', 'tattoo-last-post', 'general-salute'].map(bugle),
              practice: 'Ask a partner to play the recordings out of order. For each one, say its name and when you would normally hear it.',
              resources: [handbook('pp. 82–88'), { label: 'All bugle calls and scores in the Library', view: 'library' }],
            },
          ],
        },
        {
          title: 'Citizenship',
          icon: 'fa-flag',
          lessons: [
            {
              id: 'symbols',
              title: 'Jalur Gemilang, Jata Negara and Negaraku',
              intro: 'The national flag is Jalur Gemilang, the national coat of arms is Jata Negara, and the national anthem is Negaraku.',
              points: [
                'On Jalur Gemilang, the 14 stripes and 14-point star represent the federation’s 13 states and federal government. The blue field represents unity, the crescent represents Islam, and yellow is the royal colour.',
                'On Jata Negara, look for the two tigers supporting a shield, the crescent and star above, and the motto “Bersekutu Bertambah Mutu” on the scroll.',
                'Negaraku first accompanied the raising of the new flag at independence in 1957. Learn the words from the official reference and stand respectfully when it is played.',
              ],
              practice: 'Point out the main symbols on an image of the flag and the coat of arms. Then practise singing Negaraku with your Company.',
              resources: [
                { label: 'MyGovernment · Flag of Malaysia', url: 'https://www.malaysia.gov.my/en/government/kenali-malaysia/flag-of-malaysia' },
                { label: 'MyGovernment · National Coat of Arms', url: 'https://www.malaysia.gov.my/en/government/kenali-malaysia/jata-negara' },
                { label: 'MyGovernment · National Anthem', url: 'https://www.malaysia.gov.my/en/government/learn-about-malaysia/national-anthem' },
              ],
            },
            {
              id: 'neighbourhood',
              title: 'Know your neighbourhood',
              intro: 'Knowing the area around your Company helps you give directions, find community services and spot ways to serve.',
              points: [
                'Identify the roads and landmarks around your Parade venue. Find useful public places, such as a clinic, library, community hall and police or fire station.',
                'Think about how people reach those places safely and what help they can get there.',
                'Ask your Officer about a local service activity and what the Company learned from it.',
              ],
              practice: 'Sketch a map from your Parade venue to three public landmarks. Give a partner directions using public places as reference points.',
              resources: [handbook('pp. 125–126')],
            },
          ],
        },
        {
          title: 'Christian Education or Character Education',
          icon: 'fa-book-open',
          lessons: [
            {
              id: 'education',
              title: 'Study your Company’s pathway',
              intro: 'Ask your Officer which pathway applies at your Company. The handbook specifies Character Education at premises where Christian teaching is strictly prohibited.',
              points: [
                'Christian Education · Learn the Books of the Bible. Start by separating the Old and New Testaments, then practise finding a book, chapter and verse. Matthew, Mark, Luke and John are the four Gospels.',
                'Christian Education · Study the Lord’s Prayer (Matthew 6:9–13), the BB Prayer and Table Grace. Practise the BB Vesper and either Underneath the Banner or The Anchor Song with your Company.',
                'Character Education · Work through the ten BBMS Resource Center character lessons with your Officer and learn The Anchor Song. Ask your Officer for the lesson materials.',
              ],
              audio: [song('vesper', 'Boys’ Brigade Vesper'), song('underneath-the-banner', 'Underneath the Banner')],
              practice: 'Practise the prayer and song assigned by your Officer, or bring one example of how you applied a character lesson in your squad.',
              resources: [
                handbook('p. 126'),
                { label: 'The Lord’s Prayer · Matthew 6:9–13', url: 'https://www.biblegateway.com/passage/?search=Matthew+6%3A9-13&version=KJV' },
                { label: 'BB Prayer · 8th Petaling Jaya Company', url: 'https://www.bb8pj.com/our-object-and-motto' },
                { label: 'Table Grace, hymn and Vesper lyrics', view: 'library' },
              ],
            },
          ],
        },
        {
          title: 'Recruits’ drill and paying compliments',
          icon: 'fa-person-military-pointing',
          lessons: [
            {
              id: 'recruits-drill',
              title: 'Recruits’ drill at Parade',
              intro: 'Drill teaches a squad to move together. Start with the basic positions and learn to recognise the part of the command that tells you when to move.',
              points: [
                'In the 3D Drill Studio, compare Sedia (attention), Senang Diri (stand at ease) and Rehatkan Diri (stand easy). Use the step controls to watch the transitions.',
                'Practise responding to commands in a squad. Your instructor will teach your Company’s recruits’ drill sequence using the BB Drill Manual.',
              ],
              practice: 'At Parade, demonstrate the basic positions and follow the commands your instructor gives. Ask them to check your timing, posture and alignment.',
              resources: [{ label: 'Open the 3D Drill Studio', view: 'studio' }, { label: 'Company recruit drill resources', url: recruitResources }, handbook('p. 126')],
            },
            {
              id: 'compliments',
              title: 'Paying compliments',
              intro: 'Paying compliments means showing respect in the way you address an Officer or respond during a formal Parade.',
              points: [
                'In uniform, come to attention and address an Officer by rank or as Sir or Madam.',
                'Salute in full uniform where the drill rules call for it. Members do not salute one another. Wait for the Officer’s acknowledgement before lowering your hand.',
                'Ask your instructor to demonstrate approaching an Officer, halting, paying compliments and being dismissed.',
              ],
              practice: 'Role-play approaching an Officer and receiving an award. Ask your instructor to check when you halt, greet, salute and move off.',
              resources: [slides('2-3', 'Paying Compliments'), handbook('p. 126')],
            },
          ],
        },
      ],
      questions: [
        { prompt: 'Who founded the first BB Company in Glasgow?', options: ['Robert Davis', 'Sir William Alexander Smith', 'James Fraser'], answer: 1, feedback: 'Sir William Alexander Smith founded the 1st Glasgow Company in 1883.' },
        { prompt: 'Which is the Brigade motto?', options: ['Sure and Stedfast', 'Unity is Strength', 'Faith and Discipline'], answer: 0, feedback: '“Sure and Stedfast” comes from Hebrews 6:19.' },
        { prompt: 'Where did the Brigade begin in Malaya in 1946?', options: ['Kuala Lumpur', 'Kuching', 'Penang'], answer: 2, feedback: 'The 1st Penang Company was the first Company in Malaya.' },
        { prompt: 'Who commands the whole Company?', options: ['The Sergeant', 'The Captain', 'The sponsoring body'], answer: 1, feedback: 'The Captain commands the whole Company.' },
        { prompt: 'Which part of Senior turnout should you check before Parade?', options: ['That shoes are clean and laces tied', 'That badges are fixed to the cap', 'That the name tag is on the right sleeve'], answer: 0, feedback: 'Check your shoes, laces, uniform and accessories before Parade.' },
        { prompt: 'Which proficiency award comes first?', options: ['Drill', 'Recruitment', 'Target'], answer: 2, feedback: 'Target is the first Senior Section proficiency award.' },
        { prompt: 'Which activity reflects the purpose of BB Asia?', options: ['Choosing every local Captain', 'Sharing regional training and supporting new BB work', 'Setting the Malaysian national anthem'], answer: 1, feedback: 'BB Asia helps Brigades in the region cooperate and grow.' },
        { prompt: 'Which hymn uses a storm and an anchor to describe trust in Christ?', options: ['Will Your Anchor Hold', 'Mighty Band of Brothers', 'Negaraku'], answer: 0, feedback: 'Will Your Anchor Hold uses the image of an anchor holding through a storm.' },
        { prompt: 'Which bugle call tells a squad to form up?', options: ['Retreat', 'Reveille', 'Fall-In'], answer: 2, feedback: 'Fall-In signals that it is time to assemble in formation.' },
        { prompt: 'What is Jata Negara?', options: ['The national anthem', 'The national coat of arms', 'The national flag'], answer: 1, feedback: 'Jata Negara is the coat of arms. Negaraku is the anthem and Jalur Gemilang is the flag.' },
        { prompt: 'Who can confirm which education pathway applies at your Company?', options: ['Your Officer', 'Another Company’s recruit', 'The Academy practice quiz'], answer: 0, feedback: 'Your Officer can confirm the pathway and arrange the relevant lessons.' },
        { prompt: 'What does Sedia mean in recruits’ drill?', options: ['Stand easy', 'Fall out', 'Attention'], answer: 2, feedback: 'Sedia is the position of attention.' },
      ],
    },
  };
})();
