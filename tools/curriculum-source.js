'use strict';
/* ============================================================
   القائمة المرجعية الدقيقة للقصص (A2 → C1) كما وردت من صاحب المشروع
   rotab: [التوقيت, العنوان الإنجليزي, الكتاب, القاعدة]
   هذه البيانات موثّقة ولا يجوز تخمين توقيتات بدلاً منها.
   ============================================================ */

const LEVELS = {
  A2: {
    range: ['36:57:00', '53:13:17'],
    interviews: ['38:17:56', '39:27:55', '43:01:50', '44:51:48', '46:41:50', '48:32:02', '50:21:57', '52:15:57'],
    breaks: [],
    stories: [
      ['36:58:58', 'The Notes He Almost Forgot', 'Crushing It!', 'Past Continuous'],
      ['37:26:41', 'The Superpower Question', 'Indistractable', 'Past Continuous vs. Past Simple'],
      ['37:53:03', 'His Own Mistakes First', 'How to Win Friends and Influence People', 'used to'],
      ['38:38:13', 'The Calm Heart', 'The Obstacle Is the Way', 'Present Perfect (Experience)'],
      ['39:03:56', 'Um', 'Radical Candor', 'Present Perfect (just / already / yet)'],
      ['39:31:51', 'The Playroom Office', '$100M Offers', 'Present Perfect vs. Past Simple'],
      ['39:57:01', 'Why Didn\'t You Tell Me?', 'Radical Candor', 'for / since'],
      ['40:23:17', '$100', 'The Snowball', 'will vs. going to'],
      ['40:49:14', 'The Plan for Anger', 'The Power of Habit', 'First Conditional'],
      ['41:14:40', 'The Office Phone', 'Ego Is the Enemy', 'must / mustn\'t'],
      ['41:41:24', 'Four Out of Five', 'Ultralearning', 'might / may'],
      ['42:09:31', 'The 10-Minute Haircut', 'Blue Ocean Strategy', 'as ... as'],
      ['42:36:51', 'Finished, Then Not', 'Steve Jobs', 'enough / too'],
      ['43:06:21', 'The Guess', 'Tiny Habits', 'so / such'],
      ['43:33:18', 'I Love a Challenge', 'Mindset', '-ed / -ing Adjectives'],
      ['43:58:51', 'Eight Stores', 'Crushing It!', 'Verb + -ing or to + verb'],
      ['44:25:55', '10,000 Volunteers', 'Onward', 'to + verb for purpose'],
      ['44:58:09', '60%', 'How to Win Friends and Influence People', 'Relative Clauses (who / which / that)'],
      ['45:24:37', 'One Sentence', 'Grit', 'Passive Voice'],
      ['45:49:30', 'The Blizzard', 'How to Stop Worrying and Start Living', 'Phrasal Verbs'],
      ['46:14:29', 'Too Late', 'How to Lead', 'although / however'],
      ['46:46:58', 'The Headmaster\'s Answer', 'How to Win Friends and Influence People', 'a few / a little / few / little'],
      ['47:12:47', 'Saturday Night', 'How to Stop Worrying and Start Living', 'Reflexive Pronouns'],
      ['47:40:50', 'The Coffee', 'The E-Myth Revisited', 'Indefinite Pronouns'],
      ['48:07:21', 'The Wet Book', 'Lincoln the Unknown', 'until / as soon as'],
      ['48:37:32', 'The Room That Never Closed', 'Outliers', 'Past Continuous'],
      ['49:03:35', 'The Empty Phone', 'Make Time', 'Past Continuous vs. Past Simple'],
      ['49:30:25', 'The Boy with the Cannon', 'Learning How to Learn', 'used to'],
      ['49:56:50', 'One Question', 'The Psychology of Selling', 'Present Perfect (Experience)'],
      ['50:27:07', 'The Man Who Kept Everything', 'The Snowball', 'Present Perfect (just / already / yet)'],
      ['50:54:21', 'The Mirror', 'Steve Jobs', 'Present Perfect vs. Past Simple'],
      ['51:21:50', '50 Computers', 'Steve Jobs', 'First Conditional'],
      ['51:49:39', 'The Scrapyard', 'Give and Take', 'might / may'],
      ['52:21:22', 'One Small Mark', 'The Everything Store', 'so / such'],
      ['52:47:36', 'The Man in the Corner', 'The Snowball', 'Verb + -ing or to + verb']
    ]
  },
  B1: {
    range: ['53:13:17', '70:13:26'],
    interviews: ['54:32:08', '55:53:24', '58:06:02', '60:15:47', '62:24:18', '64:14:08', '66:19:37', '68:32:05'],
    breaks: [],
    stories: [
      ['53:14:22', 'A Month Without the Sun', 'Why We Sleep', 'Present Perfect Continuous'],
      ['53:41:14', 'The Best Bad Choice', 'The Hard Thing About Hard Things', 'Past Perfect'],
      ['54:07:46', 'The Year He Was Wrong', 'Principles', 'Past Perfect vs. Past Simple'],
      ['54:35:19', '15 Hours', 'How to Stop Worrying and Start Living', 'used to vs. would'],
      ['55:01:32', '10 Years Too Early', 'AI 2041', 'Future in the Past'],
      ['55:27:53', 'The Soap That Smelled Good', 'Atomic Habits', 'Zero Conditional'],
      ['56:24:12', 'The Course They Refused', 'Mindset', 'Second Conditional'],
      ['56:50:29', '40 Minutes a Day', 'The First 20 Hours', 'wish + Past Simple'],
      ['57:15:42', 'The Quiet Fridge', 'Atomic Habits', 'Passive (Present & Past Simple)'],
      ['57:40:50', 'The Map Inside', 'Peak', 'Passive (Perfect & Modal)'],
      ['58:09:01', 'The Servers at Midnight', 'Elon Musk', 'have something done'],
      ['58:35:06', 'The Polite Words', 'Outliers', 'Reported Speech: Statements'],
      ['59:01:20', 'Big Enough', 'How to Win Friends and Influence People', 'Reported Questions'],
      ['59:25:12', 'The Eyes Above the Milk', 'Thinking, Fast and Slow', 'Non-defining Relative Clauses'],
      ['59:50:03', 'The Statue That Looked Fresh', 'Blink', 'Modals of Deduction (Present)'],
      ['60:43:56', 'Down Through the Cloud', 'Leaders Eat Last', 'be able to / manage to'],
      ['61:10:26', 'Same Fingers, New Keys', 'The First 20 Hours', 'be used to / get used to'],
      ['61:35:12', 'Radishes and Cookies', 'Willpower', 'make / let + object + verb'],
      ['61:59:43', 'The Marble Dust', 'The 48 Laws of Power', 'Verbs + -ing or to'],
      ['62:27:30', '22 Minutes', 'Outliers', 'although / even though'],
      ['62:52:01', 'Before the Start', 'Thinking, Fast and Slow', 'so that / in order to'],
      ['63:19:30', 'Two Brilliant Boys', 'Outliers', 'both / either / neither'],
      ['63:47:42', 'The Coach Who Rarely Said Win', 'Mindset', 'Adjective + Preposition'],
      ['64:37:49', 'Three Rings Out of 50', 'Awaken the Giant Within', 'at first / eventually / in the end'],
      ['65:04:00', 'The National Debt', 'Lincoln the Unknown', 'Phrasal Verbs with Objects'],
      ['65:28:58', 'The Dream After the Work', 'Why We Sleep', 'Past Perfect'],
      ['65:55:00', 'The Flight to Sydney', 'Elon Musk', 'Past Perfect vs. Past Simple'],
      ['66:23:00', 'The Little Black Spots', 'Willpower', 'used to vs. would'],
      ['66:48:34', 'The Man Who Looked Right', 'Blink', 'Future in the Past'],
      ['67:15:13', 'The Red Robe', 'Atomic Habits', 'wish + Past Simple'],
      ['67:40:10', 'A Shred of Reputation', 'The Snowball', 'Passive (Perfect & Modal)'],
      ['68:04:57', '31 Million Bottles', 'Built to Last', 'have something done'],
      ['68:54:06', 'Two Columns', 'How to Win Friends and Influence People', 'Reported Speech: Statements'],
      ['69:20:00', 'Four Pilots, No Controls', 'The Culture Code', 'be able to / manage to'],
      ['69:47:35', 'Motorbikes Against Satellites', 'Blink', 'so that / in order to']
    ]
  },
  B2: {
    range: ['70:13:26', '86:03:46'],
    interviews: ['72:22:10', '76:05:40', '80:10:11', '82:06:51', '85:35:52'],
    breaks: ['71:28:14', '74:23:46', '78:26:22', '83:52:14'],
    stories: [
      ['70:14:52', 'The Night Ride', 'Blue Ocean Strategy', 'Past Perfect Continuous'],
      ['70:40:59', '20 Million', 'Measure What Matters', 'Future Continuous & Future Perfect'],
      ['71:05:12', 'The Race He Lost', 'Zero to One', 'Third Conditional'],
      ['71:31:40', 'The Toy Nobody Wanted', 'The Innovator\'s Dilemma', 'Mixed Conditionals'],
      ['71:58:07', 'The Code Next to the Heart', 'Atomic Habits', 'unless, as long as, provided that'],
      ['72:44:33', 'The Bicycle Shop', 'The Everything Store', 'wish / if only'],
      ['73:09:20', 'The Store That Was Wrong', 'Steve Jobs', 'should have, could have, might have'],
      ['73:34:10', 'The Star in the Mirror', 'How We Learn', 'must have, can\'t have'],
      ['73:59:10', 'The Scientist Who Watched', 'Talk Like TED', 'Passive Continuous & Perfect'],
      ['74:27:43', 'The Old Kettle', 'Think and Grow Rich', 'Impersonal Passive'],
      ['74:51:12', 'The Kebab Sellers', 'The Power of Habit', 'get something done, get someone to'],
      ['75:16:13', 'The Clean Way Out', 'How the Mighty Fall', 'Reporting Verbs'],
      ['75:41:30', 'The Smile in Reno', 'The Obstacle Is the Way', 'Participle Clauses'],
      ['76:26:50', 'The Hamburger Question', 'Rich Dad Poor Dad', 'Reduced & Prepositional Relatives'],
      ['76:50:20', 'The Names He Forgot', 'Give and Take', 'Verbs That Change Meaning'],
      ['77:13:42', 'The Line in the Sand', 'Good to Great', 'would rather, had better'],
      ['77:37:56', 'One Sip', 'Blink', 'be supposed to, be expected to'],
      ['78:02:26', 'The Unfair Ring', 'The Art of Learning', 'despite, in spite of, whereas'],
      ['78:30:02', 'The Part Worth Saving', 'The Hard Thing About Hard Things', 'so ... that, such ... that'],
      ['78:55:21', 'The Feature Nobody Needed', 'The Lean Startup', 'Noun Clauses'],
      ['79:20:00', 'Praise or Shout', 'Thinking, Fast and Slow', '-ever words (whenever, whatever, however)'],
      ['79:46:20', 'When the Pressure Comes', 'The Power of Habit', 'Three-part Phrasal Verbs'],
      ['80:28:34', 'Five Lines on Paper', 'The Checklist Manifesto', 'each, every, all, whole'],
      ['80:53:55', 'Every Vote Was No', 'The Hard Thing About Hard Things', 'make, do, take, have collocations'],
      ['81:18:10', 'The Last Car Radio', 'How the Mighty Fall', 'the more ..., the more ...'],
      ['81:43:10', 'The Impossible Train', 'Smarter Faster Better', 'Future Continuous & Future Perfect'],
      ['82:11:56', 'The Officer Who Kept Hearing No', 'Supercommunicators', 'get something done, get someone to'],
      ['82:37:27', 'The Year He Stopped', 'The Snowball', 'Reporting Verbs'],
      ['83:01:45', 'The Boos in Boston', 'Steve Jobs', 'Verbs That Change Meaning'],
      ['83:26:15', '20 Years or More', 'Think and Grow Rich', 'be supposed to, be expected to'],
      ['83:57:13', 'Two Minds at Lunch', 'Thinking, Fast and Slow', 'despite, in spite of, whereas'],
      ['84:21:58', 'Behind', 'The 7 Habits of Highly Effective People', 'Noun Clauses'],
      ['84:46:28', 'Put Yourself Out of Work', 'The Everything Store', '-ever words'],
      ['85:11:13', 'Three Questions', 'Blink', 'each, every, all'],
      ['85:41:14', 'The Oldest Student', 'Ego Is the Enemy', 'make, do, take, have collocations']
    ]
  },
  C1: {
    range: ['86:03:46', '100:40:05'],
    interviews: ['87:40:31', '89:24:01', '91:03:05', '92:43:22', '94:24:30', '96:06:10', '98:09:50', '99:48:26'],
    breaks: [],
    stories: [
      ['86:05:01', 'The Scars and the Speeches', 'The 48 Laws of Power', 'Inversion after negative adverbials'],
      ['86:29:26', 'The Town That Lived Together', 'Outliers', 'Cleft sentences'],
      ['86:53:24', 'Above Her Level', 'The Checklist Manifesto', 'Conditionals without if'],
      ['87:16:40', 'The Small Essay', 'Influence', 'Advanced participle clauses'],
      ['87:45:44', 'The Clean Car', 'The Tipping Point', 'Hedging'],
      ['88:09:28', 'As Big as the PC', 'Originals', 'Modals of speculation'],
      ['88:35:15', 'The School of Panic', 'The Obstacle Is the Way', 'Perfect & continuous infinitives'],
      ['89:00:13', 'The Man in the Gray Coat', 'Influence', 'The subjunctive'],
      ['89:28:42', 'The Long Game', 'Good to Great', 'Nominalization'],
      ['89:52:20', 'The Linda Question', 'Thinking, Fast and Slow', 'Formal discourse markers'],
      ['90:17:05', 'The Map on the Last Page', 'The Tipping Point', 'Emphatic do'],
      ['90:40:13', 'The Second Chair', 'Ego Is the Enemy', 'Fronting for emphasis'],
      ['91:09:01', 'The Next Door', 'Emotional Intelligence', 'Relatives with quantifiers'],
      ['91:32:20', 'Loaded Dice', 'Thinking, Fast and Slow', 'Concessive clauses'],
      ['91:55:20', 'Shaving in the Jungle', 'Willpower', 'Unreal past'],
      ['92:19:28', 'The Medicean Stars', 'The 48 Laws of Power', 'Future in the past'],
      ['92:48:05', 'The Question in the Jury Room', 'Supercommunicators', 'Advanced reporting verbs'],
      ['93:12:26', 'One More Zero', 'The Psychology of Money', 'Ellipsis and substitution'],
      ['93:35:30', 'The Face in the Corner', 'Give and Take', 'Intensifiers and collocations'],
      ['93:59:39', 'The Last Freedom', 'The 7 Habits of Highly Effective People', 'Complex noun phrases'],
      ['94:30:15', 'Born in January', 'Outliers', 'Advanced passives'],
      ['94:53:44', 'The Best Source', 'The Airbnb Story', 'Infinitives after superlatives and ordinals'],
      ['95:18:12', 'The Day Off', 'Deep Work', 'Wish / if only + would'],
      ['95:43:09', 'The Mixed Pile', 'How We Learn', 'Comment adverbs'],
      ['96:11:19', 'Three in the Morning', 'Why We Sleep', 'Narrative tenses for effect'],
      ['96:36:16', 'The Essay He Destroyed', 'Discipline Is Destiny', 'Inversion after negative adverbials'],
      ['96:59:51', 'The Money in the Middle', 'Alibaba', 'Advanced participle clauses'],
      ['97:23:44', 'The Buttons on the Desk', 'Think and Grow Rich', 'Hedging'],
      ['97:47:03', 'Who Tells Them', 'The Hard Thing About Hard Things', 'The subjunctive'],
      ['98:14:37', 'The Memo That Leaked', 'Onward', 'Nominalization'],
      ['98:38:01', 'Stainless', 'Ego Is the Enemy', 'Emphatic do / did'],
      ['99:02:37', 'The Finishing Touch', 'The Power of Habit', 'Fronting for emphasis'],
      ['99:25:41', 'The Talent Machine', 'Mindset', 'Unreal past'],
      ['99:53:57', 'The Vital Few', 'The 80/20 Principle', 'Future in the past'],
      ['100:17:09', 'The Missing Word', 'Outliers', 'Ellipsis and substitution']
    ]
  }
};

const CLOSING = ['100:40:05', '100:42:17'];

function toSec(ts) {
  const p = String(ts).split(':').map(Number);
  return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
}

/* ترتيب القصص مع التوقيتات بالثواني */
function levelStories(code) {
  const lv = LEVELS[code];
  if (!lv) throw new Error('مستوى غير معروف: ' + code);
  return lv.stories.map((s, i) => ({
    n: i + 1, ts: s[0], t: toSec(s[0]), titleEn: s[1], book: s[2], rule: s[3]
  }));
}

module.exports = { LEVELS, CLOSING, toSec, levelStories };
