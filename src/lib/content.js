// ─────────────────────────────────────────────────────────────
//  MindSpark content library
//  All facts are stable, verifiable general knowledge.
//  Data shape is normalized so the <Explorer> component can
//  render any section with search + category filtering.
// ─────────────────────────────────────────────────────────────

// Punchy one-liners for the homepage "Spark of the day" rotator
export const SPARKS = [
  "India's Constitution is the longest written constitution of any sovereign nation.",
  "Kangchenjunga is the highest mountain peak located entirely within India.",
  "The decimal system and the concept of zero were gifts of ancient Indian mathematics.",
  "The Bhagavad Gita spans 700 verses across 18 chapters.",
  "Chess began in India as 'Chaturanga' more than 1,500 years ago.",
  "The 42nd Amendment is nicknamed the 'Mini Constitution' for its sweeping changes.",
  "The Lion Capital of Ashoka, India's national emblem, dates to around 250 BCE.",
  "Australia has won cricket's ODI World Cup a record six times.",
  "The Rigveda is the oldest of the four Vedas.",
  "Article 32, the Right to Constitutional Remedies, was called the 'heart and soul' of the Constitution by Dr. Ambedkar.",
];

// ── GENERAL KNOWLEDGE ──────────────────────────────────────────
export const GK = [
  {
    name: 'History',
    items: [
      { head: 'Who founded the Maurya Empire?', body: `Chandragupta Maurya founded the Maurya Empire around 321 BCE, overthrowing the Nanda dynasty with the strategic guidance of his mentor Chanakya (Kautilya). It became one of the largest empires in the Indian subcontinent.` },
      { head: 'Why is Emperor Ashoka remembered?', body: `Ashoka the Great embraced Buddhism after witnessing the bloodshed of the Kalinga War (c. 261 BCE). He renounced violence, spread the message of dharma, and erected pillars and edicts across his empire that still survive today.` },
      { head: 'Which period is called the "Golden Age of India"?', body: `The Gupta Empire (c. 320–550 CE) is called India's Golden Age. It saw remarkable progress in mathematics, astronomy, medicine, literature, and art — including the work of Aryabhata and Kalidasa.` },
      { head: 'When was the Battle of Plassey fought?', body: `The Battle of Plassey took place on 23 June 1757. The British East India Company under Robert Clive defeated Siraj-ud-Daulah, the Nawab of Bengal, marking the start of British political dominance in India.` },
      { head: 'Who built the Taj Mahal and why?', body: `Mughal Emperor Shah Jahan commissioned the Taj Mahal in 1632 as a mausoleum for his beloved wife Mumtaz Mahal. Built in white marble at Agra, it was completed around 1653 and is a UNESCO World Heritage Site.` },
      { head: 'What was the Revolt of 1857?', body: `The Revolt of 1857, also called the First War of Independence or Sepoy Mutiny, began in Meerut. Though ultimately suppressed, it ended Company rule and brought India directly under the British Crown in 1858.` },
      { head: 'When was the Indian National Congress founded?', body: `The Indian National Congress was founded in 1885 by Allan Octavian Hume, along with Indian leaders. It became the principal platform of the Indian independence movement.` },
      { head: 'What happened at Jallianwala Bagh?', body: `On 13 April 1919 in Amritsar, British troops under General Dyer opened fire on a peaceful, unarmed gathering. The massacre became a turning point that intensified the freedom struggle.` },
    ],
  },
  {
    name: 'Geography',
    items: [
      { head: 'What is the longest river in India?', body: `The Ganga is the longest river flowing within India, running about 2,525 km from the Gangotri glacier to the Bay of Bengal. It is revered as sacred and supports one of the world's most densely populated basins.` },
      { head: 'Which is the highest mountain peak in India?', body: `Kangchenjunga (8,586 m), the world's third-highest mountain, is the highest peak located entirely within India, on the Sikkim–Nepal border.` },
      { head: 'How many states and union territories does India have?', body: `India has 28 states and 8 union territories. The count was updated in 2019 following the reorganisation of Jammu & Kashmir and Ladakh.` },
      { head: 'Which is the largest desert in India?', body: `The Thar Desert (Great Indian Desert) spans about 200,000 sq km, mostly in Rajasthan. It forms a natural boundary along the India–Pakistan border.` },
      { head: 'Which country shares the longest border with India?', body: `India shares its longest land border with Bangladesh (over 4,000 km), followed by China and Pakistan.` },
      { head: 'What is the Sundarbans famous for?', body: `The Sundarbans, in the Ganga–Brahmaputra delta, is the world's largest mangrove forest and home to the Royal Bengal Tiger. It is a UNESCO World Heritage Site shared by India and Bangladesh.` },
      { head: 'Which Indian state has the longest coastline?', body: `Gujarat has the longest coastline of any Indian state, stretching roughly 1,600 km along the Arabian Sea.` },
    ],
  },
  {
    name: 'Science',
    items: [
      { head: 'What is the chemical formula of water?', body: `Water is H₂O — two hydrogen atoms covalently bonded to one oxygen atom. Its unique polarity makes it an excellent solvent, essential to all known life.` },
      { head: 'What is photosynthesis?', body: `Photosynthesis is the process by which green plants convert sunlight, carbon dioxide, and water into glucose and oxygen. It occurs mainly in the chloroplasts of leaves and sustains most life on Earth.` },
      { head: 'Who is the father of the Indian space programme?', body: `Dr. Vikram Sarabhai is regarded as the father of India's space programme. He founded ISRO and championed the use of space technology for national development.` },
      { head: 'How many bones are in the adult human body?', body: `An adult human body has 206 bones. Interestingly, babies are born with around 300, many of which fuse together as they grow.` },
      { head: 'What is the largest organ in the human body?', body: `The skin is the largest organ, covering roughly 1.5–2 square metres in adults. It regulates temperature, blocks pathogens, and provides our sense of touch.` },
      { head: 'What is the hardest natural substance?', body: `Diamond is the hardest naturally occurring substance. It is a crystalline form of carbon, formed under extreme heat and pressure deep within the Earth.` },
      { head: 'What is the speed of light?', body: `Light travels at about 299,792 kilometres per second in a vacuum (roughly 3 × 10⁸ m/s). Nothing carrying information can travel faster.` },
    ],
  },
  {
    name: 'Economy',
    items: [
      { head: 'What is the Reserve Bank of India?', body: `The RBI is India's central bank, established in 1935 and nationalised in 1949. It manages monetary policy, issues currency, and regulates the banking system.` },
      { head: 'When was GST introduced in India?', body: `The Goods and Services Tax (GST) came into effect on 1 July 2017, replacing a web of indirect taxes with a unified "one nation, one tax" system.` },
      { head: 'Who designed the Indian Rupee symbol (₹)?', body: `The ₹ symbol was designed by D. Udaya Kumar and officially adopted in 2010. It blends the Devanagari letter "र" with the Latin "R".` },
      { head: 'What does SEBI regulate?', body: `The Securities and Exchange Board of India (SEBI) regulates the securities and capital markets. Established in 1988, it gained statutory powers in 1992 to protect investors.` },
      { head: 'What replaced the Planning Commission?', body: `NITI Aayog (National Institution for Transforming India) replaced the Planning Commission in 2015 as the government's premier policy think tank.` },
      { head: 'Which is Asia\'s oldest stock exchange?', body: `The Bombay Stock Exchange (BSE), established in 1875, is Asia's oldest stock exchange.` },
    ],
  },
  {
    name: 'Sports',
    items: [
      { head: 'Which country has won the most Cricket World Cups?', body: `Australia has won cricket's ODI World Cup a record six times (1987, 1999, 2003, 2007, 2015, and 2023).` },
      { head: 'Who scored 100 international centuries?', body: `Sachin Tendulkar is the only cricketer to reach 100 international centuries — 51 in Tests and 49 in ODIs — a record that still stands.` },
      { head: 'When were the first modern Olympic Games held?', body: `The first modern Olympic Games were held in Athens, Greece, in 1896, with 241 athletes from 14 nations competing.` },
      { head: 'Who was the "Hockey Wizard" of India?', body: `Major Dhyan Chand, known as the Hockey Wizard, led India to Olympic gold in 1928, 1932, and 1936. India celebrates National Sports Day on 29 August, his birthday.` },
      { head: 'Who was India\'s first chess Grandmaster?', body: `Viswanathan Anand became India's first chess Grandmaster in 1988 and went on to become a five-time World Chess Champion.` },
      { head: 'How many Olympic hockey golds has India won?', body: `India has won eight Olympic gold medals in field hockey, the most by any nation, cementing its legacy in the sport.` },
    ],
  },
  {
    name: 'Awards & Honours',
    items: [
      { head: 'What is the highest civilian award in India?', body: `The Bharat Ratna, instituted in 1954, is India's highest civilian award, given for exceptional service in any field of human endeavour.` },
      { head: 'What is the highest wartime gallantry award?', body: `The Param Vir Chakra is India's highest military decoration, awarded for the most conspicuous bravery in the presence of the enemy.` },
      { head: 'Who was the first Indian Nobel laureate?', body: `Rabindranath Tagore became the first Indian — and first Asian — Nobel laureate, winning the 1913 Nobel Prize in Literature for "Gitanjali".` },
      { head: 'What is the highest award in Indian cinema?', body: `The Dadasaheb Phalke Award is the highest honour in Indian cinema, presented for lifetime contribution to film.` },
      { head: 'Order the Padma awards by rank.', body: `In descending order: Padma Vibhushan (highest), Padma Bhushan, and Padma Shri. They recognise distinguished service across fields.` },
      { head: 'What is the highest peacetime gallantry award?', body: `The Ashoka Chakra is India's highest peacetime military decoration, awarded for valour away from the battlefield.` },
    ],
  },
  {
    name: 'Books & Authors',
    items: [
      { head: 'Who wrote the Arthashastra?', body: `Chanakya (also known as Kautilya) wrote the Arthashastra, an ancient treatise on statecraft, economics, and military strategy.` },
      { head: 'Who wrote "The Discovery of India"?', body: `Jawaharlal Nehru wrote "The Discovery of India" while imprisoned at Ahmednagar Fort during the freedom struggle.` },
      { head: 'Who wrote "Wings of Fire"?', body: `"Wings of Fire" is the autobiography of Dr. A.P.J. Abdul Kalam, co-written with Arun Tiwari, tracing his journey to becoming a scientist and President.` },
      { head: 'Which work won Tagore the Nobel Prize?', body: `"Gitanjali" (Song Offerings), a collection of poems by Rabindranath Tagore, earned him the 1913 Nobel Prize in Literature.` },
      { head: 'Who wrote "My Experiments with Truth"?', body: `Mahatma Gandhi wrote "The Story of My Experiments with Truth", his candid autobiography exploring his life and philosophy.` },
      { head: 'Who is known for "Malgudi Days"?', body: `R.K. Narayan created the fictional town of Malgudi in works like "Malgudi Days" and "The Guide", becoming one of India's most beloved English-language writers.` },
    ],
  },
  {
    name: 'National Symbols',
    items: [
      { head: 'What is India\'s national animal?', body: `The Royal Bengal Tiger is India's national animal, symbolising strength and grace. Project Tiger was launched in 1973 to protect it.` },
      { head: 'What is India\'s national bird?', body: `The Indian Peacock (Pavo cristatus) is the national bird, chosen for its beauty and its deep roots in Indian culture and mythology.` },
      { head: 'What are the national anthem and national song?', body: `The national anthem is "Jana Gana Mana" by Rabindranath Tagore. The national song is "Vande Mataram" by Bankim Chandra Chattopadhyay.` },
      { head: 'What is the national emblem of India?', body: `The national emblem is the Lion Capital of Ashoka from Sarnath, adopted in 1950. Its motto, "Satyameva Jayate" (Truth Alone Triumphs), is inscribed below.` },
      { head: 'What are the national flower, tree, and fruit?', body: `The national flower is the Lotus, the national tree is the Banyan, and the national fruit is the Mango.` },
      { head: 'What is the national aquatic animal?', body: `The Gangetic Dolphin is India's national aquatic animal, an indicator of the health of the Ganga river system.` },
    ],
  },
  {
    name: 'Important Days',
    items: [
      { head: 'When is Republic Day and why?', body: `Republic Day is celebrated on 26 January, marking the day the Constitution of India came into effect in 1950.` },
      { head: 'When is Independence Day?', body: `India celebrates Independence Day on 15 August, commemorating freedom from British rule in 1947.` },
      { head: 'Why is 2 October significant?', body: `2 October is Gandhi Jayanti, the birthday of Mahatma Gandhi. The UN also observes it as the International Day of Non-Violence.` },
      { head: 'When is National Science Day?', body: `National Science Day is observed on 28 February to commemorate the discovery of the Raman Effect by Sir C.V. Raman in 1928.` },
      { head: 'Why is 5 September Teachers\' Day?', body: `Teachers' Day falls on 5 September, the birthday of Dr. Sarvepalli Radhakrishnan — philosopher, teacher, and India's second President.` },
      { head: 'When is International Yoga Day?', body: `International Day of Yoga is celebrated worldwide on 21 June, a date proposed by India and adopted by the United Nations in 2014.` },
    ],
  },
];

// ── POLITICS / INDIAN POLITY ───────────────────────────────────
export const POLITICS = [
  {
    name: 'The Constitution',
    items: [
      { head: 'The Preamble', body: `The Preamble declares India a Sovereign, Socialist, Secular, Democratic Republic and promises Justice, Liberty, Equality, and Fraternity to all citizens. The words "Socialist", "Secular", and "Integrity" were added by the 42nd Amendment in 1976. It opens with the powerful phrase "We, the People of India".` },
      { head: 'Making of the Constitution', body: `The Constituent Assembly, formed in 1946, drafted the Constitution over 2 years, 11 months, and 18 days. Dr. Rajendra Prasad was its President and Dr. B.R. Ambedkar chaired the Drafting Committee, earning him the title "Father of the Indian Constitution". It was adopted on 26 November 1949 and came into force on 26 January 1950.` },
      { head: 'Borrowed features', body: `The Constitution draws from many sources: the parliamentary system and rule of law from Britain; Fundamental Rights and judicial review from the USA; Directive Principles from Ireland; the federal structure from Canada; the concurrent list from Australia; emergency provisions from Germany; and Fundamental Duties from the former USSR.` },
      { head: 'Schedules of the Constitution', body: `The Constitution originally had 8 schedules; it now has 12. Notable ones include the 8th Schedule (22 official languages), the 9th Schedule (laws shielded from judicial review), and the 10th Schedule (the anti-defection law, added in 1985).` },
    ],
  },
  {
    name: 'Rights & Duties',
    items: [
      { head: 'The six Fundamental Rights', body: `The Constitution guarantees six Fundamental Rights: the Right to Equality (Art. 14–18), Right to Freedom (Art. 19–22), Right against Exploitation (Art. 23–24), Right to Freedom of Religion (Art. 25–28), Cultural and Educational Rights (Art. 29–30), and the Right to Constitutional Remedies (Art. 32).` },
      { head: 'The "heart and soul" of the Constitution', body: `Dr. Ambedkar called Article 32 — the Right to Constitutional Remedies — the "heart and soul" of the Constitution, because it lets citizens approach the Supreme Court directly to enforce their Fundamental Rights.` },
      { head: 'Directive Principles of State Policy', body: `Contained in Part IV (Articles 36–51) and inspired by Ireland, the Directive Principles guide the state in making policies for a welfare society. Though not enforceable by courts, they are fundamental to governance.` },
      { head: 'Fundamental Duties', body: `Fundamental Duties were added by the 42nd Amendment (1976) on the recommendation of the Swaran Singh Committee. Listed in Article 51A, they began as 10 duties; an 11th (on education) was added by the 86th Amendment in 2002.` },
      { head: 'The Right to Property', body: `The Right to Property was originally a Fundamental Right but was removed by the 44th Amendment in 1978. It is now a legal (constitutional) right under Article 300A.` },
    ],
  },
  {
    name: 'Union Government',
    items: [
      { head: 'The President of India', body: `The President (Article 52) is the constitutional head of state and Supreme Commander of the armed forces. Elected indirectly by an electoral college of elected MPs and MLAs through proportional representation, the President serves a five-year term.` },
      { head: 'Prime Minister & Council of Ministers', body: `The Prime Minister is the real head of government, leading the party or coalition with a majority in the Lok Sabha. Under Articles 74 and 75, the Council of Ministers aids and advises the President, and is collectively responsible to the Lok Sabha.` },
      { head: 'Parliament of India', body: `Parliament is bicameral: the Lok Sabha (House of the People), whose members are directly elected for five-year terms, and the Rajya Sabha (Council of States), a permanent body where one-third of members retire every two years. Together with the President, they form the legislature.` },
      { head: 'How a bill becomes law', body: `A bill passes through three readings in each House. Once both Houses approve it and the President gives assent, it becomes an Act. Money Bills (Article 110) can only be introduced in the Lok Sabha.` },
    ],
  },
  {
    name: 'The Judiciary',
    items: [
      { head: 'The Supreme Court', body: `Established under Article 124, the Supreme Court is the apex court of India's integrated judiciary. It is the guardian of the Constitution and has the power of judicial review. Its sanctioned strength is 34 judges, including the Chief Justice of India.` },
      { head: 'The Basic Structure doctrine', body: `In the landmark Kesavananda Bharati case (1973), the Supreme Court held that Parliament can amend the Constitution but cannot alter its "basic structure" — features like democracy, secularism, and judicial review.` },
      { head: 'Landmark case: Maneka Gandhi (1978)', body: `The Maneka Gandhi case dramatically widened the meaning of Article 21 (Right to Life and Personal Liberty), holding that any law depriving a person of life or liberty must be just, fair, and reasonable.` },
      { head: 'Judicial Review', body: `Judicial review empowers courts to examine the constitutional validity of laws and executive actions, striking down anything that violates the Constitution. It is a pillar of the separation of powers.` },
    ],
  },
  {
    name: 'Elections & Democracy',
    items: [
      { head: 'The Election Commission of India', body: `An autonomous constitutional authority (Article 324), the Election Commission conducts free and fair elections to Parliament, state legislatures, and the offices of President and Vice-President. It was established on 25 January 1950, now celebrated as National Voters' Day.` },
      { head: 'India\'s first general election', body: `Held from October 1951 to February 1952, India's first general election involved about 173 million voters, most of them unable to read. Ballot boxes used party symbols. The Indian National Congress won a decisive majority.` },
      { head: 'Why voting matters', body: `Under Article 326, every citizen aged 18 and above has the right to vote. High turnout ensures that elected governments genuinely reflect the will of the people — the foundation of a healthy democracy.` },
    ],
  },
  {
    name: 'Federalism & Local Government',
    items: [
      { head: 'The Panchayati Raj system', body: `The 73rd Amendment (1992) gave constitutional status to a three-tier Panchayati Raj: Gram Panchayat (village), Panchayat Samiti (block), and Zila Parishad (district). It reserved one-third of seats for women and added the 11th Schedule.` },
      { head: 'Urban local bodies', body: `The 74th Amendment (1992) established constitutional local self-government in towns and cities through Municipalities, and added the 12th Schedule listing their functions.` },
      { head: 'Important constitutional amendments', body: `Key amendments include the 1st (1951, land reforms), the 42nd (1976, the "Mini Constitution"), the 44th (1978, restoring safeguards), the 73rd & 74th (1992, local government), the 101st (2016, GST), and the 103rd (2019, EWS reservation).` },
    ],
  },
];

// ── INDIAN MYTHOLOGY ───────────────────────────────────────────
export const MYTHOLOGY = [
  {
    name: 'The Ramayana',
    items: [
      { head: 'The epic and its poet', body: `The Ramayana is attributed to Sage Valmiki and is revered as the "Adi Kavya" — the first great poem. Told across seven Kandas (books), it narrates the life of Prince Rama and the ideals of dharma, devotion, and righteous conduct.` },
      { head: 'The exile of Rama', body: `Prince Rama of Ayodhya was exiled for fourteen years to honour a boon his father, King Dasharatha, had granted to Queen Kaikeyi. Accompanied by his wife Sita and brother Lakshmana, Rama accepted the exile with grace and left for the forest.` },
      { head: 'Hanuman and the search for Sita', body: `When Sita was abducted by the demon-king Ravana, the devoted Hanuman leapt across the ocean to Lanka, found her in the Ashoka grove, delivered Rama's message, and set much of Lanka ablaze — a symbol of courage and selfless service.` },
      { head: 'The building of Rama Setu', body: `To reach Lanka, Rama's army of Vanaras built a bridge across the sea. Known as Rama Setu, it was engineered by Nala and Nila, according to the epic, allowing the army to cross and rescue Sita.` },
      { head: 'The teachings of the Ramayana', body: `The Ramayana holds up ideals of duty and devotion: Rama as the perfect son and king, Sita as strength and fidelity, Lakshmana as loyalty, and Hanuman as selfless service. Its lessons on dharma continue to guide millions.` },
    ],
  },
  {
    name: 'The Mahabharata',
    items: [
      { head: 'The great epic', body: `Attributed to Sage Vyasa, the Mahabharata is the longest epic poem ever composed. It tells of the rivalry between the Pandavas and Kauravas, culminating in the great war at Kurukshetra, and contains the Bhagavad Gita.` },
      { head: 'The Pandavas and Kauravas', body: `The five Pandava brothers — Yudhishthira, Bhima, Arjuna, Nakula, and Sahadeva — shared the queen Draupadi. Their cousins, the hundred Kauravas led by Duryodhana, were the sons of the blind king Dhritarashtra.` },
      { head: 'The game of dice', body: `Yudhishthira was lured into a game of dice by the Kauravas. Using Shakuni's loaded dice, he lost his kingdom, his brothers, and even Draupadi — a fateful humiliation that set the stage for the Kurukshetra war.` },
      { head: 'The Bhagavad Gita', body: `On the battlefield of Kurukshetra, Arjuna was overcome with doubt about fighting his own kin. Lord Krishna delivered the Bhagavad Gita — 700 verses across 18 chapters — teaching duty (dharma), selfless action (karma), and devotion.` },
      { head: 'Karna, the tragic hero', body: `Born to Kunti and the Sun God Surya but abandoned at birth and raised by a charioteer, Karna grew into a peerless warrior. Loyal to Duryodhana and generous to a fault, he remains one of the epic's most sympathetic figures.` },
      { head: 'Bhishma, the grandsire', body: `Bhishma took a vow of lifelong celibacy to secure his father's happiness and was granted the boon of choosing the moment of his own death (Ichha Mrityu). He is remembered for his wisdom, sacrifice, and unwavering principle.` },
    ],
  },
  {
    name: 'Vedas & Scriptures',
    items: [
      { head: 'The four Vedas', body: `The four Vedas are the Rigveda (hymns of praise), Samaveda (melodies and chants), Yajurveda (ritual formulas), and Atharvaveda (spells and knowledge of daily life). The Rigveda is the oldest and among the earliest texts of humankind.` },
      { head: 'The Upanishads', body: `The Upanishads are philosophical texts that form the concluding portion of the Vedas — hence called Vedanta ("end of the Vedas"). They explore profound questions about the self (Atman) and ultimate reality (Brahman).` },
      { head: 'The Puranas', body: `The eighteen Mahapuranas — including the Vishnu, Shiva, and Bhagavata Puranas — are vast collections of cosmology, genealogies, legends, and devotional teachings that shaped popular Hindu tradition.` },
      { head: 'Itihasa: the great epics', body: `The Ramayana and Mahabharata are classified as "Itihasa" (history/tradition). Unlike the Vedas, they convey timeless values through storytelling, making dharma accessible to everyone.` },
    ],
  },
  {
    name: 'Deities & Traditions',
    items: [
      { head: 'The Trimurti', body: `The Trimurti represents the three cosmic functions: Brahma the creator, Vishnu the preserver, and Shiva the destroyer and transformer. Together they express the cycle of creation, preservation, and renewal.` },
      { head: 'The Dashavatara of Vishnu', body: `Tradition describes ten principal avatars of Vishnu: Matsya (fish), Kurma (tortoise), Varaha (boar), Narasimha (man-lion), Vamana (dwarf), Parashurama, Rama, Krishna, Buddha, and Kalki (yet to come). Each appears to restore cosmic balance.` },
      { head: 'Ganesha, remover of obstacles', body: `Ganesha, the elephant-headed son of Shiva and Parvati, is worshipped first in any undertaking as the remover of obstacles and the lord of beginnings and wisdom.` },
      { head: 'The Tridevi', body: `The Tridevi are the three principal goddesses: Saraswati (knowledge and arts), Lakshmi (wealth and prosperity), and Parvati (power and devotion) — consorts of the Trimurti and powerful in their own right.` },
    ],
  },
  {
    name: 'Festivals & Their Stories',
    items: [
      { head: 'Diwali — festival of lights', body: `Diwali celebrates Lord Rama's return to Ayodhya after defeating Ravana and completing his fourteen-year exile. Citizens lit rows of lamps (diyas) to welcome him, symbolising the triumph of light over darkness and good over evil.` },
      { head: 'Holi — festival of colours', body: `Holi marks the arrival of spring and recalls the legend of Prahlad and Holika, celebrating devotion and the victory of good over evil. People play with vibrant colours to mark joy and renewal.` },
      { head: 'Navratri & Durga Puja', body: `The nine nights of Navratri honour the Goddess Durga in her many forms, culminating in her victory over the demon Mahishasura — a celebration of divine feminine power (Shakti).` },
      { head: 'Janmashtami & Ram Navami', body: `Janmashtami celebrates the birth of Lord Krishna, and Ram Navami marks the birth of Lord Rama. Both are observed with devotion, fasting, and joyful retelling of the deities' lives.` },
      { head: 'Maha Shivaratri', body: `Maha Shivaratri, the "Great Night of Shiva", is dedicated to Lord Shiva. Devotees observe fasts and night-long vigils, offering prayers for spiritual awakening and blessings.` },
    ],
  },
];

// ── QUIZ ───────────────────────────────────────────────────────
export const QUIZ = [
  { topic: 'Culture', q: 'Who wrote the Indian national anthem, "Jana Gana Mana"?', options: ['Rabindranath Tagore', 'Bankim Chandra Chattopadhyay', 'Sarojini Naidu', 'Subhas Chandra Bose'], answer: 0, why: 'Rabindranath Tagore composed "Jana Gana Mana". It was first sung on 27 December 1911 and adopted as the national anthem on 24 January 1950.' },
  { topic: 'Science', q: 'What is the largest organ in the human body?', options: ['Liver', 'Brain', 'Skin', 'Heart'], answer: 2, why: 'The skin is the largest organ, covering 1.5–2 square metres in adults. It protects against pathogens and regulates body temperature.' },
  { topic: 'Science', q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Jupiter', 'Mars', 'Saturn'], answer: 2, why: 'Mars appears red due to iron oxide (rust) on its surface. It hosts Olympus Mons, the largest volcano in the solar system.' },
  { topic: 'Polity', q: 'On which date did the Constitution of India come into effect?', options: ['15 August 1947', '26 January 1950', '26 November 1949', '2 October 1950'], answer: 1, why: 'The Constitution was adopted on 26 November 1949 and came into effect on 26 January 1950, celebrated as Republic Day.' },
  { topic: 'Science', q: 'Which gas is most abundant in Earth\'s atmosphere?', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'], answer: 2, why: 'Nitrogen makes up about 78% of the atmosphere, with oxygen at roughly 21% and the remainder trace gases.' },
  { topic: 'History', q: 'Who was the first woman Prime Minister of India?', options: ['Sarojini Naidu', 'Indira Gandhi', 'Pratibha Patil', 'Sushma Swaraj'], answer: 1, why: 'Indira Gandhi served as Prime Minister from 1966–1977 and again from 1980–1984, the only woman to hold the office.' },
  { topic: 'Culture', q: 'What is the national flower of India?', options: ['Rose', 'Sunflower', 'Lotus', 'Marigold'], answer: 2, why: 'The Lotus is India\'s national flower, symbolising purity and beauty across Indian art and mythology.' },
  { topic: 'Polity', q: 'Which amendment is nicknamed the "Mini Constitution"?', options: ['42nd', '44th', '73rd', '86th'], answer: 0, why: 'The 42nd Amendment (1976) made sweeping changes, including adding "Socialist", "Secular", and "Integrity" to the Preamble.' },
  { topic: 'Geography', q: 'Mount Everest lies on the border of which two countries?', options: ['India and China', 'Nepal and China', 'Nepal and India', 'China and Bhutan'], answer: 1, why: 'Everest (8,849 m) straddles the border between Nepal and the Tibet region of China.' },
  { topic: 'Mythology', q: 'In the Mahabharata, who taught both the Pandavas and Kauravas?', options: ['Kripacharya', 'Dronacharya', 'Bhishma', 'Vidura'], answer: 1, why: 'Dronacharya was the royal preceptor who trained the princes of both clans in the arts of warfare.' },
  { topic: 'Polity', q: 'Who is called the "Father of the Indian Constitution"?', options: ['Jawaharlal Nehru', 'Mahatma Gandhi', 'Dr. B.R. Ambedkar', 'Dr. Rajendra Prasad'], answer: 2, why: 'Dr. B.R. Ambedkar chaired the Drafting Committee of the Constituent Assembly, earning this title.' },
  { topic: 'Culture', q: 'What is the highest civilian award in India?', options: ['Padma Shri', 'Param Vir Chakra', 'Bharat Ratna', 'Ashoka Chakra'], answer: 2, why: 'The Bharat Ratna, instituted in 1954, is the highest civilian award for exceptional service.' },
  { topic: 'Mythology', q: 'The Bhagavad Gita is part of which epic?', options: ['Ramayana', 'Mahabharata', 'Rigveda', 'Puranas'], answer: 1, why: 'The Bhagavad Gita is Krishna\'s counsel to Arjuna, contained within the Mahabharata.' },
  { topic: 'Mythology', q: 'Which of the four Vedas is the oldest?', options: ['Samaveda', 'Yajurveda', 'Atharvaveda', 'Rigveda'], answer: 3, why: 'The Rigveda, a collection of hymns, is the oldest of the four Vedas and among the earliest texts of humankind.' },
  { topic: 'Polity', q: 'How many Fundamental Rights are guaranteed by the Constitution?', options: ['Five', 'Six', 'Seven', 'Eight'], answer: 1, why: 'The Constitution guarantees six Fundamental Rights, including the Rights to Equality, Freedom, and Constitutional Remedies.' },
  { topic: 'Geography', q: 'Which Indian city is known as the "Pink City"?', options: ['Udaipur', 'Jaipur', 'Jodhpur', 'Bikaner'], answer: 1, why: 'Jaipur is called the Pink City for the distinctive terracotta-pink colour of its historic buildings.' },
  { topic: 'History', q: 'The Dandi March (Salt Satyagraha) was led by whom?', options: ['Jawaharlal Nehru', 'Sardar Patel', 'Mahatma Gandhi', 'Bhagat Singh'], answer: 2, why: 'Mahatma Gandhi led the Dandi March in 1930, a landmark act of civil disobedience against the British salt tax.' },
  { topic: 'Science', q: 'Which is the largest planet in our solar system?', options: ['Saturn', 'Jupiter', 'Neptune', 'Earth'], answer: 1, why: 'Jupiter is the largest planet, so massive that all the other planets could fit inside it.' },
];
