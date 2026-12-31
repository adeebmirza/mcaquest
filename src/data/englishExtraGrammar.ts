import type { FillBlankRow, ErrorSpottingRow, SentenceImprovementRow, PassageEntry, ParajumbleRow } from '../types.ts'
// Extra curated English grammar rows (append-only extension of englishBank.js).
// Row formats match englishBank.js exactly.

export const EXTRA_FILL_BLANKS: FillBlankRow[] = [
  ['He has been absent ___ class since Monday.', 'from', ['to', 'of', 'at'], 'absent from.'],
  ['She is married ___ an engineer.', 'to', ['with', 'by', 'from'], 'married to a person.'],
  ['The book consists ___ ten chapters.', 'of', ['in', 'from', 'with'], 'consist of.'],
  ['She suffers ___ asthma.', 'from', ['of', 'with', 'by'], 'suffer from an illness.'],
  ['I am not acquainted ___ her.', 'with', ['to', 'by', 'from'], 'acquainted with.'],
  ['He is jealous ___ my success.', 'of', ['for', 'with', 'at'], 'jealous of.'],
  ['The teacher was angry ___ the noise.', 'at', ['with', 'on', 'for'], 'angry at a thing; angry with a person.'],
  ['She has no interest ___ politics.', 'in', ['for', 'on', 'at'], 'interest in.'],
  ['He is responsible ___ the mistake.', 'for', ['of', 'to', 'with'], 'responsible for.'],
  ['We must abide ___ the rules.', 'by', ['with', 'to', 'on'], 'abide by.'],
  ['She complied ___ the instructions.', 'with', ['to', 'by', 'for'], 'comply with.'],
  ['He is addicted ___ gambling.', 'to', ['with', 'for', 'on'], 'addicted to.'],
  ['He jumped ___ the river to save the child.', 'into', ['in', 'at', 'onto'], 'jump into (movement inward).'],
  ['The picture hangs ___ the wall.', 'on', ['at', 'in', 'over'], 'on the wall (surface).'],
  ['The bridge was built ___ the river.', 'over', ['on', 'at', 'in'], 'over the river (spanning).'],
  ['The train departs ___ 6 p.m.', 'at', ['on', 'in', 'by'], 'at + clock time.'],
  ['We travelled ___ train.', 'by', ['with', 'in', 'on'], 'by + mode of transport.'],
  ['He is ___ honest man.', 'an', ['a', 'the', 'some'], 'honest begins with a vowel sound.'],
  ['She plays ___ piano beautifully.', 'the', ['a', 'an', 'no article'], 'musical instruments take the.'],
  ['___ Ganga is a holy river.', 'The', ['A', 'An', 'Some'], 'rivers take the.'],
  ['He is ___ European.', 'a', ['an', 'the', 'some'], 'European starts with consonant sound /j/.'],
  ['I have ___ work to do.', 'much', ['many', 'few', 'several'], 'work is uncountable.'],
  ['There are ___ students in the hall.', 'many', ['much', 'little', 'a little'], 'students is countable.'],
  ['She has ___ patience with beginners.', 'little', ['few', 'a few', 'many'], 'patience is uncountable.'],
  ['___ of the two roads leads to the station?', 'Which', ['What', 'Who', 'Whom'], 'which for a choice among a known set.'],
  ['He is the boy ___ won the prize.', 'who', ['whom', 'whose', 'which'], 'who as subject of the clause.'],
  ['This is the house ___ I was born.', 'where', ['which', 'that', 'when'], 'where = in which (place).'],
  ['The man ___ car was stolen is here.', 'whose', ['who', 'whom', 'which'], 'whose shows possession.'],
  ['The quality of the apples ___ poor.', 'was', ['were', 'have', 'are'], 'subject is quality (singular).'],
  ['Slow and steady ___ the race.', 'wins', ['win', 'won', 'winning'], 'a single combined idea takes a singular verb.'],
  ['She ___ in this firm for ten years next month.', 'will have worked', ['will work', 'works', 'has worked'], 'future perfect with a future time marker.'],
  ['If he ___ harder, he would pass.', 'studied', ['studies', 'study', 'will study'], 'second conditional: if + past, would + verb.'],
  ['She denied ___ the window.', 'breaking', ['to break', 'break', 'broken'], 'deny + gerund.'],
  ['He promised ___ on time.', 'to arrive', ['arriving', 'arrive', 'arrived'], 'promise + infinitive.'],
  ['They decided ___ early.', 'to leave', ['leaving', 'leave', 'left'], 'decide + infinitive.'],
  ['I can\'t help ___ at the joke.', 'laughing', ['to laugh', 'laugh', 'laughed'], 'can\'t help + gerund.'],
  ['It is no use ___ over spilt milk.', 'crying', ['to cry', 'cry', 'cried'], 'it is no use + gerund.'],
  ['She is so tired ___ she cannot stand.', 'that', ['to', 'as', 'than'], 'so…that construction.'],
  ['Work hard lest you ___ fail.', 'should', ['would', 'will', 'can'], 'lest…should.'],
  ['Scarcely had he left ___ the phone rang.', 'when', ['than', 'then', 'that'], 'scarcely…when.']
] // fill
export const EXTRA_ERROR_SPOTTING: ErrorSpottingRow[] = [
  ['The bunch of keys', 'are', 'on the table.', 'B', 'bunch (singular) takes is, not are.'],
  ['He is one of the', 'best player', 'in the team.', 'B', 'one of the + plural noun: best players.'],
  ['She has', 'less friends', 'than her sister.', 'B', 'friends is countable: fewer friends.'],
  ['I have', 'many works', 'to finish.', 'B', 'work is uncountable: much work.'],
  ['The cattle', 'is', 'grazing in the field.', 'B', 'cattle is a plural noun: are.'],
  ['He gave', 'me an information', 'about the test.', 'B', 'information is uncountable: a piece of information.'],
  ['She is', 'more taller', 'than her brother.', 'B', 'no double comparative: taller.'],
  ['The teacher, along with the students,', 'are', 'going on a trip.', 'B', 'along with does not change the number: is.'],
  ['He as well as his friends', 'were', 'present.', 'B', 'as well as keeps the first subject: was.'],
  ['He bought', 'three dozens of', 'eggs.', 'B', 'dozen with a number stays singular and drops of: three dozen eggs.'],
  ['He is', 'superior than', 'his colleagues.', 'B', 'superior to, not superior than.'],
  ['He is one of those', 'who is', 'always late.', 'B', 'who refers to those (plural): who are.'],
  ['The number of students', 'are', 'increasing.', 'B', 'the number of takes a singular verb: is.'],
  ['A number of complaints', 'was', 'received.', 'B', 'a number of takes a plural verb: were.'],
  ['She plays', 'the tennis', 'every evening.', 'B', 'sports take no article: plays tennis.'],
  ['I have', 'visited', 'Delhi last year.', 'A', 'a definite past time needs simple past: I visited.'],
  ['He did not', 'wrote', 'the answer.', 'B', 'did + bare infinitive: write.'],
  ['The committee', 'was', 'divided in their opinions.', 'B', 'divided into individuals takes a plural verb: were.'],
  ['He is', 'enough strong', 'to lift it.', 'B', 'enough follows the adjective: strong enough.'],
  ['She is', 'too much weak', 'to walk.', 'B', 'too + adjective (no much): too weak.']
] // error
export const EXTRA_SENTENCE_IMPROVEMENT: SentenceImprovementRow[] = [
  ['He is good in cricket.', 'good at cricket', ['good in cricket', 'good on cricket', 'good for cricket'], 'good at a skill.'],
  ['She is afraid from snakes.', 'afraid of snakes', ['afraid from snakes', 'afraid with snakes', 'afraid by snakes'], 'afraid of.'],
  ['He is fond with music.', 'fond of music', ['fond with music', 'fond in music', 'fond for music'], 'fond of.'],
  ['She is interested on politics.', 'interested in politics', ['interested on politics', 'interested at politics', 'interested for politics'], 'interested in.'],
  ['He is keen in photography.', 'keen on photography', ['keen in photography', 'keen at photography', 'keen for photography'], 'keen on.'],
  ['The box is full with water.', 'full of water', ['full with water', 'full from water', 'full by water'], 'full of.'],
  ['He is deprived from his rights.', 'deprived of his rights', ['deprived from his rights', 'deprived with his rights', 'deprived by his rights'], 'deprive of.'],
  ['The report is based from facts.', 'based on facts', ['based from facts', 'based in facts', 'based at facts'], 'based on.'],
  ['She is capable to do it.', 'capable of doing it', ['capable to do it', 'capable for doing it', 'capable of do it'], 'capable of + gerund.'],
  ['He succeeded to pass the exam.', 'succeeded in passing the exam', ['succeeded to pass the exam', 'succeeded to passing the exam', 'succeeded in pass the exam'], 'succeed in + gerund.'],
  ['She is busy to write a letter.', 'busy writing a letter', ['busy to write a letter', 'busy in write a letter', 'busy for writing a letter'], 'busy + gerund.'],
  ['This is the more better option.', 'the better option', ['the more better option', 'the most better option', 'more better option'], 'no double comparative.'],
  ['She is the most tallest girl in class.', 'the tallest girl in class', ['the most tallest girl in class', 'the more tallest girl in class', 'most tallest girl in class'], 'no double superlative.'],
  ['She gave me many luggages.', 'much luggage', ['many luggages', 'many luggage', 'an luggage'], 'luggage is uncountable.'],
  ['She replied back to my letter.', 'replied to my letter', ['replied back to my letter', 'replied back my letter', 'replied to back my letter'], 'reply already implies back; drop back.'],
  ['He reached at the station late.', 'reached the station late', ['reached at the station late', 'reached to the station late', 'reached on the station late'], 'reach is transitive; no preposition.'],
  ['She ordered for a pizza.', 'ordered a pizza', ['ordered for a pizza', 'ordered to a pizza', 'ordered at a pizza'], 'order is transitive.'],
  ['He resembles to his father.', 'resembles his father', ['resembles to his father', 'resembles with his father', 'resembles like his father'], 'resemble is transitive.'],
  ['She lacks of confidence.', 'lacks confidence', ['lacks of confidence', 'lacks in confidence', 'lacks for confidence'], 'lack is transitive.'],
  ['He is enough smart to solve it.', 'smart enough to solve it', ['enough smart to solve it', 'smart enough to solving it', 'enough smart for solve it'], 'enough follows the adjective.']
] // improve
export const EXTRA_PASSAGES: PassageEntry[] = [
  {
    id: 'p7',
    title: 'The Memory Palace',
    text: 'Long before flashcards, Greek orators memorized hour-long speeches by walking, in imagination, through a familiar building. They placed each idea in a distinct room: the introduction at the doorway, the first argument by the hearth, the conclusion on the balcony. To recall the speech, they simply strolled through the house again and collected what they had left there. This technique, the method of loci, exploits a quirk of the brain: spatial memory is far more durable than memory for abstract lists. Modern competitors use it to memorize shuffled decks of cards in under a minute, encoding each card as a vivid image stationed along a well-known route. The lesson for students is modest but real. Facts anchored to a place, a story, or a striking picture resist forgetting far better than facts repeated in isolation. Memory, it seems, is less a warehouse than a landscape, and we remember best what we can walk through.',
    qs: [
      ['The passage\'s central idea is that memory:', 'Is strengthened by anchoring facts to places and vivid images', ['Works best by repeating lists in isolation', 'Is a fixed warehouse of facts', 'Declines with modern technology'], 'The method of loci and the closing landscape metaphor both stress spatial, image-based anchoring.'],
      ['In the method of loci, the orator recalled a speech by:', 'Imagining a walk through a familiar building', ['Reading written notes aloud', 'Repeating the words in a loop', 'Recording it on a device'], 'They strolled through the house in imagination to collect each idea.'],
      ['Why do card competitors encode each card as a vivid image?', 'Because vivid, placed images exploit durable spatial memory', ['Because cards cannot be remembered otherwise', 'Because images are faster to write', 'Because rules require it'], 'The passage links vivid imagery along a route to the brain\'s strong spatial memory.'],
      ['As used in the passage, "durable" most nearly means:', 'Long-lasting', ['Fragile', 'Heavy', 'Expensive'], 'Spatial memory is described as more durable, i.e., longer-lasting, than memory for lists.']
    ]
  },
  {
    id: 'p8',
    title: 'The Attention Economy',
    text: 'Every free app you use is paid for by something you cannot see: your attention. Platforms do not sell software; they sell the minutes you spend scrolling, packaged and auctioned to advertisers in milliseconds. Because revenue rises with time spent, the design goal is not satisfaction but engagement, and engagement is easiest to manufacture with outrage, novelty, and the small unpredictability of a slot machine. A feed that occasionally shows you something delightful keeps you pulling the lever long after the delight has gone. Researchers call this the attention economy, and its currency is finite: an hour given to a feed is an hour not given to sleep, study, or conversation. The remedy is not to abandon technology but to treat attention as a budget. Tools that count minutes, gray out icons, or batch notifications turn an invisible expense into a visible one, and what can be seen can, at last, be governed.',
    qs: [
      ['The passage argues that free apps are ultimately paid for by:', 'The user\'s attention, sold to advertisers', ['Subscription fees', 'Government subsidies', 'The cost of software'], 'Platforms sell minutes of attention to advertisers.'],
      ['According to the passage, engagement is easiest to manufacture with:', 'Outrage, novelty, and slot-machine unpredictability', ['Calm and satisfaction', 'Long educational articles', 'Offline activities'], 'The text lists these as the easiest engagement triggers.'],
      ['The slot-machine comparison suggests that feeds:', 'Keep users hooked through occasional, unpredictable rewards', ['Are always rewarding', 'Are designed for gambling', 'Provide steady satisfaction'], 'Occasional delight keeps users pulling the lever after delight fades.'],
      ['As used in the passage, "finite" most nearly means:', 'Limited in quantity', ['Endless', 'Free of charge', 'Invisible'], 'Attention is a finite currency: an hour spent one way is not available another.']
    ]
  }
,
  {
    id: 'p9',
    title: 'The Grammar of Cities',
    text: 'A city can be read like a sentence. Wide roads and tall walls make a statement about speed; narrow lanes and open shopfronts make a statement about people. Planners call this the grammar of streets, and its simplest rule is that a place designed for cars will empty of pedestrians, while a place designed for pedestrians will fill with life. The measure is not beauty alone but the distance between daily needs: when a school, a grocer, and a park sit within a ten-minute walk, residents walk, and streets become safe because eyes are on them. Jane Jacobs called this the ballet of the sidewalk. The opposite grammar — single-use zones separated by highways — forces every errand into a car and leaves streets deserted after dark. Rebuilding walkability is therefore less about adding sidewalks than about mixing uses, shortening blocks, and giving people a reason to linger.',
    qs: [
      ['The passage\'s main point is that streets:', 'Should be designed around people and mixed daily needs, not cars', ['Should prioritize vehicle speed', 'Are judged by beauty alone', 'Must be separated by highways'], 'The grammar of streets favors pedestrian-oriented, mixed-use design.'],
      ['According to the passage, streets become safe when:', 'Pedestrians are present and watching them', ['They are widened for cars', 'They are deserted after dark', 'They have tall walls'], 'Eyes on the street from walkers make streets safe.'],
      ['The "ballet of the sidewalk" suggests that a lively street is:', 'An orderly, spontaneous flow of people going about daily life', ['A staged performance', 'A traffic jam', 'An empty corridor'], 'Jacobs\'s phrase evokes the coordinated, living movement of pedestrians.'],
      ['As used in the passage, "lingering" most nearly means:', 'Staying on in a place', ['Driving past quickly', 'Leaving at once', 'Building walls'], 'Giving people a reason to linger means a reason to stay and spend time.']
    ]
  },
  {
    id: 'p10',
    title: 'The Habit Loop',
    text: 'Much of what we do each day is not decided but rehearsed. Psychologists describe a habit as a loop with three parts: a cue that triggers the brain, a routine that follows, and a reward that teaches the brain to repeat the sequence. The cue can be a time, a place, or an emotion; the routine is the behavior itself; the reward is the small satisfaction that seals the loop. Because the loop runs automatically, willpower is a poor tool for changing it. The more reliable method is to keep the cue and the reward but swap the routine: when stress (the cue) drives you to snack (the routine) for relief (the reward), a short walk can deliver the same relief without the calories. Habits, in this view, are not chains but scripts. You cannot erase a script overnight, but you can quietly rewrite its middle, and the brain, craving its familiar reward, will often accept the new lines.',
    qs: [
      ['The passage\'s central claim is that habits:', 'Are cue-routine-reward loops best changed by swapping the routine', ['Are decided fresh each day', 'Can be broken by willpower alone', 'Cannot be changed at all'], 'The loop model and the swap-the-routine method are the core.'],
      ['The three parts of the habit loop are:', 'Cue, routine, and reward', ['Time, place, and emotion', 'Willpower, effort, and rest', 'Stress, snacking, and calories'], 'The text names cue, routine, reward as the three parts.'],
      ['Why is willpower described as a poor tool for changing habits?', 'Because the loop runs automatically, below conscious decision', ['Because willpower is unlimited', 'Because habits are decided daily', 'Because rewards are irrelevant'], 'The loop runs automatically, so conscious willpower rarely reaches it.'],
      ['As used in the passage, "rehearsed" most nearly means:', 'Repeated automatically from practice', ['Decided for the first time', 'Forgotten quickly', 'Performed on a stage'], 'Daily actions are rehearsed, i.e., repeated as practiced routines, not freshly decided.']
    ]
  }
] // passages
export const EXTRA_PARAJUMBLES: ParajumbleRow[] = [
  ['So the teacher opened her own room to students.', 'The village had no library.', 'Today that room holds three thousand volumes.', 'Its children had never owned a book.', 'QSPR', ['PQRS', 'QSRP', 'SPRQ'], 'Q sets the scene, S ("its children") follows, P ("so") responds, R ("that room") concludes.'],
  ['She saved for two years.', 'The laptop finally arrived on a rainy Tuesday.', 'Every rupee went into a tin box under her bed.', 'She wrote her first program on it that night.', 'PRQS', ['PQRS', 'PSRQ', 'RPSQ'], 'P (saving), R (how she saved), Q (the purchase arrives), S ("on it" that night).'],
  ['The wells ran dry by August.', 'Relief arrived only with the next year\'s rain.', 'The monsoon failed that year.', 'Farmers sold their cattle to buy grain.', 'RPSQ', ['PQRS', 'RSPQ', 'SQPR'], 'R (the failure), P (its effect), S (the response), Q (the eventual relief).'],
  ['A password is a secret.', 'That length, not complexity, is the real shield.', 'A passphrase is a sentence.', 'The longer one resists guessing far better.', 'PRSQ', ['PQRS', 'PSRQ', 'SRPQ'], 'P and R contrast the two, S ("the longer one") compares them, Q ("that length") concludes.'],
  ['He arrived before the bus did.', 'The next one was an hour away.', 'He missed the first bus.', 'He decided to walk instead.', 'RQSP', ['PQRS', 'RSPQ', 'QSRP'], 'R (missed bus), Q (next is far), S (decision to walk), P (the payoff).'],
  ['In a crowded home, that desk is a gift.', 'Libraries lend more than books.', 'They also lend a desk to those who have none.', 'They lend silence in a noisy city.', 'QSRP', ['PQRS', 'QSPR', 'SRPQ'], 'Q generalizes, S gives one gift, R ("also") adds the desk, P ("that desk") reflects on it.'],
  ['The first computers used vacuum tubes.', 'Integrated circuits followed a decade later.', 'Each step shrank the machine and grew its power.', 'Transistors replaced them in the 1950s.', 'PSQR', ['PQRS', 'PRQS', 'SQPR'], 'P (tubes), S ("them" replaced), Q (next step), R (the overall trend).'],
  ['She spoke to them as if to friends.', 'The fear shrank with every small audience.', 'Her first talk drew only three listeners.', 'She feared public speaking.', 'SRPQ', ['PQRS', 'SPRQ', 'RPSQ'], 'S (the fear), R (the small first audience), P ("them" addressed), Q (the result).'],
  ['Deltas form where that sediment settles.', 'Rivers carry sediment to the sea.', 'It is home to the Sundarbans mangroves.', 'The Ganga delta is the largest on earth.', 'QPSR', ['PQRS', 'QSRP', 'SPRQ'], 'Q (sediment), P ("that sediment" forms deltas), S (a specific delta), R ("it" describes that delta).'],
  ['Each entry was a single line.', 'A life, it turns out, can be measured in sentences.', 'Historians now read those lines closely.', 'He kept a diary for forty years.', 'SPRQ', ['PQRS', 'SRPQ', 'QPSR'], 'S (the diary), P (its form), R ("those lines" studied), Q (the closing reflection).'],
  ['The bridge was closed for repairs.', 'By winter, the ferry had become the favorite route.', 'The ferry ran every twenty minutes.', 'Commuters took the ferry instead.', 'PSRQ', ['PQRS', 'PRSQ', 'SRPQ'], 'P (closure), S (the alternative), R (how it ran), Q (the eventual outcome).'],
  ['Both need time away from the task.', 'Practice, likewise, builds skill.', 'Sleep consolidates memory.', 'Rest is part of the work, not a pause from it.', 'RQPS', ['PQRS', 'QRPS', 'SPRQ'], 'R (sleep), Q ("likewise" practice), P ("both" need rest), S (the conclusion).'],
  ['What looks like burial is actually planting.', 'So farmers sow it deep.', 'Light would halt the process.', 'The seed needs darkness to germinate.', 'SRQP', ['PQRS', 'SQRP', 'RSPQ'], 'S (needs darkness), R (why light harms), Q ("so" the practice), P (the reframing conclusion).']
,
  ['Failure, properly read, is a syllabus.', 'She analyzed every wrong answer.', 'The second attempt went better.', 'She failed the first attempt.', 'SQRP', ['PQRS', 'SRQP', 'QSRP'], 'S (the failure), Q (the analysis), R (the improvement), P (the lesson).'],
  ['Commerce arrived last.', 'The internet began as a military network.', 'Universities joined it next.', 'Each wave changed what the network was for.', 'QRPS', ['PQRS', 'QSPR', 'RPQS'], 'Q (origin), R ("next"), P ("last"), S (the reflection on each wave).'],
  ['The first catches errors early.', 'An interpreter checks line by line.', 'The second, by contrast, allows quicker experiments.', 'A compiler checks the whole program.', 'SQPR', ['PQRS', 'SPRQ', 'QPSR'], 'S (compiler), Q (interpreter), P ("the first"), R ("the second, by contrast").'],
  ['The tree now shades the whole courtyard.', '"I plant for those who come after," he said.', 'The old man planted a mango sapling.', 'His grandson asked why.', 'RSQP', ['PQRS', 'RQSP', 'SQPR'], 'R (the planting), S (the question), Q (the answer), P (the present result).'],
  ['Ice is therefore less dense than water.', 'Water expands when it freezes.', 'That is why ice floats.', 'And why lakes freeze from the top down.', 'QPRS', ['PQRS', 'QPSR', 'SRPQ'], 'Q (the fact), P ("therefore" the consequence), R ("that is why"), S ("and why" extends it).'],
  ['Syntax is memorized; logic is earned.', 'That second skill is what separates coders from programmers.', 'She learned the syntax in a week.', 'The logic took a year.', 'RSPQ', ['PQRS', 'RSQP', 'SPRQ'], 'R (syntax quickly), S (logic slowly), P (the principle), Q ("that second skill" the payoff).'],
  ['Accuracy wins marks only when questions are attempted.', 'The topper balances the two.', 'Speed wins marks only when answers are right.', 'That balance, not extremes, is the strategy.', 'RPQS', ['PQRS', 'RPSQ', 'SQPR'], 'R and P state the two extremes, Q ("the two") balances them, S ("that balance") concludes.'],
  ['The manuscript gathered dust for years.', 'A friend finally read it.', 'It became a bestseller within a year.', 'She sent it to a publisher the next day.', 'PQSR', ['PQRS', 'PRSQ', 'SQPR'], 'P (the neglected manuscript), Q (a friend reads it), S ("she" submits it), R (the outcome).'],
  ['Rivers gave water and transport.', 'Trade followed that transport.', 'Most old capitals still sit on a riverbank.', 'Cities grew around rivers.', 'SPQR', ['PQRS', 'SQPR', 'RPSQ'], 'S (cities by rivers), P (what rivers gave), Q ("that transport" drew trade), R (the lasting pattern).'],
  ['Years later he slept with the lights off.', 'He feared the dark as a child.', 'His mother left a lamp burning.', 'The lamp became a small sun in his room.', 'QRSP', ['PQRS', 'QSRP', 'RSPQ'], 'Q (the fear), R (the lamp), S ("the lamp" described), P (the later contrast).'],
  ['A habit begins with a cue.', 'The cue triggers a routine.', 'The routine delivers a reward.', 'The reward teaches the brain to repeat the loop.', 'PQRS', ['PRQS', 'QPSR', 'SRQP'], 'P (cue), Q (routine), R (reward), S (the loop repeats) — a strict causal chain.'],
  ['She read it twice before believing.', 'By evening the whole village knew.', 'It carried news of her selection.', 'The letter arrived on a Monday.', 'SRPQ', ['PQRS', 'SPRQ', 'RPSQ'], 'S (the letter arrives), R ("it" carries news), P (she reads it), Q (the news spreads).']
] // para