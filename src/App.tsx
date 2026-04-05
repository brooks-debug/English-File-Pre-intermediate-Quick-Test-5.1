import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Pre-intermediate';
const TEST_UNIT = '5';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. I’m not very hungry, so I don’t want to eat _____ food.'], options: ['too much', 'too many', 'too'], correct: 0, explanation: '"Too much" is correct because "food" is an uncountable noun. "Too many" is only used with countable nouns like "apples".' },
        { id: 'g2', text: ['2. Do you play the piano as _____ as your brother?'], options: ['best', 'better', 'well'], correct: 2, explanation: 'The adverb "well" is needed here to describe the verb "play". "Better" is comparative, and "best" is superlative, but "as...as" requires the base adverb.' },
        { id: 'g3', text: ['3. My new teacher isn’t _____ nice as my old one.'], options: ['more', 'as', 'the'], correct: 1, explanation: 'The structure for comparing equality is "as + adjective + as". Options like "more" or "the" do not fit this specific comparative frame.' },
        { id: 'g4', text: ['4. It’s the _____ city in the world.'], options: ['crowded', 'most crowded', 'more crowded'], correct: 1, explanation: 'For long adjectives like "crowded", the superlative is formed with "the most". "More crowded" is a comparative form.' },
        { id: 'g5', text: ['5. You’re _____ at work than I am.'], options: ['busy', 'busier', 'more busy'], correct: 1, explanation: 'The comparative of a two-syllable adjective ending in "y" is formed by changing the "y" to "i" and adding "er". "More busy" is grammatically incorrect.' },
        { id: 'g6', text: ['6. He plays _____ football.'], options: ['lot', 'a lot', 'a lot of'], correct: 2, explanation: 'Before a noun like "football", "a lot of" is the correct quantifier. "A lot" cannot sit directly in front of a noun without "of".' },
        { id: 'g7', text: ['7. This is the _____ holiday we’ve ever had!'], options: ['worse', 'bad', 'worst'], correct: 2, explanation: '"Worst" is the superlative form of "bad", which fits the phrase "the... we\'ve ever had". "Worse" is the comparative form.' },
        { id: 'g8', text: ['8. My parents drive _____ than I do.'], options: ['more slowly', 'more slow', 'more slower'], correct: 0, explanation: '"More slowly" is the correct comparative form of the adverb "slowly". "More slow" incorrectly uses an adjective instead of an adverb.' },
        { id: 'g9', text: ['9. We don’t enjoy swimming in the lake. It’s_____ cold.'], options: ['too much', 'a few', 'too'], correct: 2, explanation: '"Too" is used before an adjective to mean "more than is good or acceptable". "Too much" must be followed by a noun, not just an adjective.' },
        { id: 'g10', text: ['10. Paris is _____ exciting city I’ve been to.'], options: ['most', 'the most', 'more'], correct: 1, explanation: 'The superlative "the most exciting" correctly compares Paris to all other cities the speaker has visited. "Most" without "the" is incorrect here.' },
        { id: 'g11', text: ['11. He’s speaking _____ quietly for me to hear him.'], options: ['so', 'too', 'enough'], correct: 1, explanation: '"Too" before an adverb like "quietly" indicates an excessive amount that prevents an action (hearing him). "So" does not convey the negative consequence directly without a "that" clause.' },
        { id: 'g12', text: ['12. A How much butter is there in the fridge?', 'B Only a _____.'], options: ['little', 'few', 'none'], correct: 0, explanation: '"A little" is used with uncountable nouns like "butter". "A few" is only for plural countable nouns.' },
        { id: 'g13', text: ['13. This car isn’t _____. We need a larger one.'], options: ['enough big', 'big enough', 'too big'], correct: 1, explanation: '"Enough" always comes immediately after the adjective it modifies. "Enough big" is the wrong word order.' },
        { id: 'g14', text: ['14. This TV is _____ expensive than that one.'], options: ['more', 'most', 'the most'], correct: 0, explanation: '"More" is used to form the comparative of long adjectives like "expensive". "Most" would be superlative, but the word "than" signals a comparison.' },
        { id: 'g15', text: ['15. I need to go to the gym. I don’t _____ exercise.'], options: ['do enough', 'too much do', 'enough do'], correct: 0, explanation: '"Do enough" correctly places the verb before the object "enough exercise". "Enough do" has the wrong word order.' },
        { id: 'g16', text: ['16. There are too _____ cars on this road. There’s nowhere to park.'], options: ['much', 'many', 'enough'], correct: 1, explanation: '"Many" is the correct choice because "cars" is a plural countable noun. "Much" is for uncountable nouns.' },
        { id: 'g17', text: ['17. Your flat is smaller _____ mine.'], options: ['than', 'then', 'as'], correct: 0, explanation: 'The word "than" is the standard conjunction used to introduce the second element in a comparison. "Then" is an adverb of time.' },
        { id: 'g18', text: ['18. Louisa is _____ person I know.'], options: ['the friendlier', 'more friendly', 'the friendliest'], correct: 2, explanation: 'The superlative "the friendliest" is correct because she is being compared to everyone the speaker knows. "More friendly" is a simple comparison between two things.' },
        { id: 'g19', text: ['19. There was too _____ noise in the restaurant.'], options: ['much of', 'many', 'much'], correct: 2, explanation: '"Much" is used because "noise" is an uncountable noun. "Many" is for countable items, and "much of" requires a specific determiner afterwards.' },
        { id: 'g20', text: ['20. It was the best meal we’ve _____ had.'], options: ['ever', 'just', 'never'], correct: 0, explanation: 'In present perfect superlatives, "ever" is used to mean "at any time in our lives up to now". "Never" would contradict the positive statement.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'Tick (✓) A, B, or C.',
      questions: [
        { id: 'v1', text: ['1. This city has a _____ of around 250,000.'], options: ['population', 'people', 'tourists'], correct: 0, explanation: 'A "population" is the total number of people living in a specific place. "People" or "tourists" would not follow the article "a" in this way.' },
        { id: 'v2', text: ['2. The market was too _____ so we found a place with fewer people.'], options: ['empty', 'modern', 'crowded'], correct: 2, explanation: '"Crowded" means full of people, which matches the clue about finding a place with fewer people. "Modern" and "empty" do not fit the context.' },
        { id: 'v3', text: ['3. That part of town is _____. These streets are safer.'], options: ['empty', 'dangerous', 'noisy'], correct: 1, explanation: 'If the other streets are "safer", the part of town they are currently talking about must be "dangerous". "Empty" or "noisy" do not directly contrast with safe.' },
        { id: 'v4', text: ['4. Rome has some amazing _____ buildings.'], options: ['history', 'historic', 'interest'], correct: 1, explanation: 'The adjective "historic" describes famous or important buildings from the past. "History" is a noun and "interest" is not the correct adjective.' },
        { id: 'v5', text: ['5. You can buy anything at the _____ in the town centre.'], options: ['cathedral', 'palace', 'department store'], correct: 2, explanation: 'A "department store" is a large shop where you can buy many different types of goods. You cannot usually buy everything at a "cathedral" or "palace".' },
        { id: 'v6', text: ['6. This city is too _____. We’re going to move to a cleaner place.'], options: ['dangerous', 'polluted', 'populated'], correct: 1, explanation: 'If the city is "polluted", moving to a "cleaner place" makes logical sense. "Populated" just means people live there.' },
        { id: 'v7', text: ['7. Doctors give good _____ and we need to listen to them.'], options: ['health', 'advice', 'effects'], correct: 1, explanation: 'Doctors give "advice", which means professional suggestions on what to do. "Health" and "effects" do not fit the verb "give" in this context.' },
        { id: 'v8', text: ['8. Kwame is worried about his _____ pressure.'], options: ['blood', 'heart', 'bones'], correct: 0, explanation: 'The medical collocation is "blood pressure". The other options do not form standard medical terms with "pressure".' },
        { id: 'v9', text: ['9. Fizzy drinks, like Coke, can damage your _____.'], options: ['heart', 'muscles', 'teeth'], correct: 2, explanation: 'Fizzy drinks are notoriously bad for your "teeth" because of the sugar. They do not directly damage your muscles in the same immediate way.' },
        { id: 'v10', text: ['10. A better diet can reduce your risk of heart and liver _____.'], options: ['disease', 'attack', 'problem'], correct: 0, explanation: '"Disease" refers to an illness or condition of an organ like the liver. A "heart attack" is an event, but a "liver attack" is not a standard medical term.' },
        { id: 'v11', text: ['11. Jorgen wants bigger _____, so he’s going to the gym more frequently.'], options: ['heart', 'muscles', 'blood'], correct: 1, explanation: 'You go to the gym to build larger "muscles". You cannot physically enlarge your blood or make your heart "bigger" in a healthy way through standard lifting.' },
        { id: 'v12', text: ['12. The risk of _____ attack is greater for people who are overweight.'], options: ['liver', 'blood', 'heart'], correct: 2, explanation: 'A "heart attack" is the correct medical phrase. We do not say "liver attack" or "blood attack".' },
        { id: 'v13', text: ['13. Medical _____ can be difficult for the public to understand.'], options: ['research', 'study', 'review'], correct: 0, explanation: 'Medical "research" refers to the scientific studies and data that the public might struggle to read. A "review" does not cover the broad concept of medical science as well here.' },
        { id: 'v14', text: ['14. Nisha has an excellent _____ memory so she is very good at spelling tests.'], options: ['middle-aged', 'full-fat', 'short-term'], correct: 2, explanation: 'The phrase "short-term memory" describes the ability to remember things from the recent past, which is helpful for spelling tests. The other options are nonsensical here.' },
        { id: 'v15', text: ['15. Drinking milk helps young children have strong _____.'], options: ['heart', 'memory', 'bones'], correct: 2, explanation: 'Milk is rich in calcium, which is known to help build strong "bones". It does not directly build a strong memory or heart.' },
        { id: 'v16', text: ['16. my test score'], options: ['1,650,000', '£5', '86%'], correct: 2, explanation: '"86%" is a standard format for expressing a test score. A price (£5) or a massive number (1,650,000) does not make sense for a score.' },
        { id: 'v17', text: ['17. price of a coffee'], options: ['3.5 miles', '£2.95', '3 minutes'], correct: 1, explanation: '"£2.95" represents currency and is the only logical price for a cup of coffee. The other options represent distance or time.' },
        { id: 'v18', text: ['18. my birthday'], options: ['30th July', '30.2', '1/2'], correct: 0, explanation: '"30th July" is a date, which is the only way to express a birthday. Fractions and decimals are not dates.' },
        { id: 'v19', text: ['19. number of people in my town'], options: ['3/4', '12.55', '345,000'], correct: 2, explanation: 'A whole number like "345,000" is appropriate for a town\'s population. A time or a fraction would not represent a count of people.' },
        { id: 'v20', text: ['20. people in my class who have a brother'], options: ['8', '2nd February', '1 million'], correct: 0, explanation: '"8" is a small, exact number that reasonably represents the count of people in a single classroom. A million or a date is absurd for a class size.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['seri<b>es</b>', 'fast<b>er</b>', 'doct<b>or</b>'], correct: 0, explanation: '"Series" ends with an /ɪəz/ sound. Both "faster" and "doctor" end with the unstressed schwa /ə/ sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['n<b>o</b>ne', 'red<b>u</b>ce', 'm<b>u</b>scles'], correct: 1, explanation: 'The "u" in "reduce" makes a long /juː/ sound. "None" and "muscles" share the short /ʌ/ sound.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['d<b>i</b>et', 'l<b>i</b>festyle', 'l<b>i</b>ttle'], correct: 2, explanation: '"Little" features a short /ɪ/ sound. "Diet" and "lifestyle" share the long /aɪ/ diphthong.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['en<b>ou</b>gh', 'th<b>ough</b>t', 'h<b>u</b>rry'], correct: 1, explanation: '"Thought" has a long /ɔː/ vowel sound. "Enough" and "hurry" share the short /ʌ/ sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['f<b>ew</b>', 'ch<b>oo</b>se', 'g<b>oo</b>d'], correct: 2, explanation: '"Good" is the odd one out with a short /ʊ/ sound. "Few" and "choose" share the longer /uː/ or /juː/ sound.' },
        { id: 'p6', text: ['6. Which is the stressed syllable?'], options: ['<b>BEAU</b>|ti|ful', 'beau|<b>TI</b>|ful', 'beau|ti|<b>FUL</b>'], correct: 0, explanation: 'The stress in "beautiful" falls on the first syllable, BEAU-ti-ful. Options B and C place the stress incorrectly.' },
        { id: 'p7', text: ['7. Which is the stressed syllable?'], options: ['<b>STA</b>|tis|tics', 'sta|<b>TIS</b>|tics', 'sta|tis|<b>TICS</b>'], correct: 1, explanation: 'The word "statistics" is stressed on the second syllable, sta-TIS-tics. The other options place the stress on the wrong syllables.' },
        { id: 'p8', text: ['8. Which is the stressed syllable?'], options: ['<b>UN</b>|health|y', 'un|<b>HEALTH</b>|y', 'un|health|<b>Y</b>'], correct: 1, explanation: 'The stress in "unhealthy" falls on the second syllable, un-HEALTH-y. Putting the stress on the first or last syllable is incorrect.' },
        { id: 'p9', text: ['9. Which is the stressed syllable?'], options: ['<b>POP</b>|u|la|tion', 'pop|u|<b>LA</b>|tion', 'pop|u|la|<b>TION</b>'], correct: 1, explanation: 'The stress in "population" falls on the third syllable, pop-u-LA-tion. Nouns ending in "-tion" usually have stress on the syllable right before the suffix.' },
        { id: 'p10', text: ['10. Which is the stressed syllable?'], options: ['<b>IM</b>|pa|tient', 'im|<b>PA</b>|tient', 'im|pa|<b>TIENT</b>'], correct: 1, explanation: 'The word "impatient" is stressed on the second syllable, im-PA-tient. Stressing the prefix "im-" or the suffix "-tient" is wrong.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-bold text-slate-800 mb-4 text-left text-lg leading-relaxed">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-bold text-slate-800 mb-4 text-left">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}