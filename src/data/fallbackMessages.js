/**
 * Pre-written messages used whenever the AI is switched off, slow, or
 * unavailable, so the site always works. Two or more per mood, per recipient.
 * Add your own; one is picked at random.
 */
export const FALLBACK_MESSAGES = {
  happy: {
    her: [
      'Today the whole world looks the way you make me feel: bright, a little dizzy, and completely certain. Here’s to you.',
      'Some days deserve confetti. Today does, and so do you, every last piece of it.',
      'You make happiness look effortless. Thank you for letting me stand in your light.',
    ],
    him: [
      'You make the good days golden. Raise a glass with me; this one’s for us.',
      'Here’s to the kind of happy that only happens when you walk into the room.',
      'Life is sweet, and you’re the reason it tastes this good. Cheers, my love.',
    ],
  },
  sorry: {
    her: [
      'I was wrong, and I’m sorry. You matter more to me than being right ever could. Let me make it up to you, starting now.',
      'I’d rather lose every argument than lose a single quiet morning with you. Forgive me?',
      'No excuses, just a heart that’s sorry and a promise to listen better.',
    ],
    him: [
      'I’m sorry. Not the quick kind, but the kind that means I’ve thought about it and want to do better, for us.',
      'No grand speech, just the truth: I hate when we’re out of step. Let’s find our rhythm again?',
      'Being upset with you is the loneliest feeling I know. I’m sorry, and I’m here.',
    ],
  },
  anniversary: {
    her: [
      'Every year with you feels like the first page of my favourite story, and I can’t wait to turn the next one.',
      'Of all the days I’ve lived, the ones beside you are the ones I’d choose again. Happy anniversary, my love.',
      'Another year, and you still take my breath away in the most ordinary moments.',
    ],
    him: [
      'Another year of choosing you, and I’d choose you every single time. Happy anniversary.',
      'You’re still my favourite hello and my hardest goodbye. Here’s to every year behind us, and all the ones ahead.',
      'Home was never a place. It’s been you, every year since the first.',
    ],
  },
  birthday: {
    her: [
      'Happy birthday to the woman who turns ordinary days into celebrations. The world got luckier the day you arrived, and so did I.',
      'Another year of you laughing too loud, loving too much and lighting up every room. Never change.',
      'Today is about you: your wishes, your cake, your every whim. Happy birthday, beautiful.',
    ],
    him: [
      'Happy birthday to my favourite person to do absolutely nothing with. Today, everything is about you.',
      'Another year wiser, another year more handsome. Honestly, it’s unfair. Happy birthday, love.',
      'Make a wish. I already got mine the day I found you.',
    ],
  },
  justBecause: {
    her: [
      'No occasion. No reason. Just you, and how often I think about you when you’re not looking.',
      'I saw something lovely today and thought of you. Then I realised you’re always the lovely thing I think of.',
    ],
    him: [
      'Not a birthday, not an anniversary. Just an ordinary day, and I’m still crazy about you.',
      'Just because you make my everyday better, and I don’t say it nearly enough.',
    ],
  },
  missingYou: {
    her: [
      'The distance is only geography. My heart has been sitting right beside you the whole time.',
      'I keep saving little moments to tell you. Come home soon; the list is getting long.',
    ],
    him: [
      'Everything’s a little too quiet without you. Counting the days, and saving all my hugs.',
      'I miss your voice, your terrible jokes and the way you steal the blanket. Come back soon.',
    ],
  },
  congrats: {
    her: [
      'I’ve watched you work for this, quietly and fiercely. Today the world sees what I’ve always known. I’m so proud of you.',
      'You did it, and you made it look graceful. Congratulations, my brilliant love.',
    ],
    him: [
      'All those late nights paid off. I’m proud of you today and every day. Congratulations.',
      'You earned every bit of this. Now let me spoil you a little.',
    ],
  },
  dateNight: {
    her: [
      'Tonight: no phones, no hurry. Just you, candlelight and my full attention.',
      'Save the evening for me. I’ve been looking forward to you all week.',
    ],
    him: [
      'Clear your evening. I have plans, and every one of them is you.',
      'Dim the lights and pour the wine. Tonight it’s just us.',
    ],
  },
  feelBetter: {
    her: [
      'Rest, love. Let me take care of the world for a little while; you just take care of you.',
      'Sending warmth, soup-level comfort and a hundred forehead kisses. Feel better soon.',
    ],
    him: [
      'Take the day. Let me fuss over you; I’ve been waiting for the chance.',
      'Get some rest. I need my favourite person back to full strength.',
    ],
  },
  proposal: {
    her: [
      'I’ve loved every chapter with you, and I want all the rest. Will you write forever with me?',
      'Of all the questions I’ll ever ask, this is the one that matters most.',
    ],
    him: [
      'You’re my best friend, my home, my favourite plan. Shall we make it forever?',
      'I already know my answer. I’m hoping you’ll tell me yours.',
    ],
  },
};

/** Pick a random fallback, avoiding the one currently shown if possible. */
export function pickFallback(recipient, moodId, avoid) {
  const pool = FALLBACK_MESSAGES[moodId]?.[recipient] ?? FALLBACK_MESSAGES.justBecause.her;
  const options = pool.length > 1 ? pool.filter((m) => m !== avoid) : pool;
  return options[Math.floor(Math.random() * options.length)];
}
