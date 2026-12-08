export type CheckItem = { id: string; title: string; body: string };

export const checklists: { id: string; title: string; items: CheckItem[] }[] = [
  {
    id: 'first-24-hours',
    title: 'First 24 hours',
    items: [
      { id: 'wins', title: 'Capture your wins before your access ends.', body: 'Write down your accomplishments and metrics while you can still see them. These become your résumé bullets and interview stories. Keep it to non-proprietary information.' },
      { id: 'exit-terms', title: 'Ask about your exit terms.', body: "Severance, end dates and references are sometimes negotiable. It doesn't hurt to ask." },
      { id: 'medical', title: "Book medical care while you're still covered.", body: 'Think therapy, dental work, physicals, preventive care and prescription refills.' },
      { id: 'hr-file', title: 'Request your complete HR file.', body: 'Ask for performance reviews, disciplinary records, your offer letter and any employment agreements.' },
    ],
  },
  {
    id: 'first-week',
    title: 'First week',
    items: [
      { id: 'unemployment', title: 'File for unemployment right away.', body: "Most states have a waiting period of a couple of weeks before benefits start, so every day you wait pushes your first payment back. Most states offer up to 26 weeks, and benefits are taxable. Have pay stubs or W-2s from the last 18 months ready, along with previous employers' names and addresses. Federal employees also need their SF-8 and SF-50 forms." },
      { id: 'lender', title: 'Call your home or car lender.', body: 'Ask about forbearance, payment deferral, loan modification, or a repayment plan.' },
      { id: 'bank', title: 'Call your bank and credit card companies.', body: "Explain that it's a temporary hardship. Ask about deferrals, fee waivers, lower interest rates, reduced minimum payments, or skip-a-payment programs." },
      { id: 'subscriptions', title: 'Pause non-essential subscriptions.', body: 'A spending tracker like Rocket Money makes this faster.' },
      { id: 'insurance', title: 'Review your insurance.', body: 'COBRA can keep your group health coverage for up to 18 months, but you pay the full premium. Ask life insurers about hardship payment plans, and ask your auto insurer about pay-per-mile or temporarily reduced coverage. Keep your renters or homeowners insurance.' },
      { id: 'open-to-work', title: 'Skip the generic "Open to Work" post.', body: 'Post something that shows your expertise instead. (More on this in Part 3.)' },
    ],
  },
  {
    id: 'second-week',
    title: 'Second week',
    items: [
      { id: 'landlord', title: 'Talk to your landlord.', body: 'Many will work with you, and eviction rules vary by state. HUD-approved housing counselors can help with rental assistance, foreclosure prevention and budgeting.' },
      { id: 'utilities', title: 'Call your utilities.', body: 'Ask electric, water and waste providers about temporary hardship programs.' },
      { id: 'groceries', title: 'Cover groceries.', body: "Check your eligibility for SNAP through your state's SNAP office. Find local food banks by dialing 2-1-1. If you have children under 5 or are pregnant or breastfeeding, check whether you qualify for WIC." },
      { id: 'health', title: 'Choose your health coverage.', body: "You have 60 days from your job loss to elect COBRA, and you'll pay the full premium plus a 2% admin fee. Compare it with a Marketplace plan, where subsidies may make coverage cheaper. Federally Qualified Health Centers offer sliding-scale primary, dental, mental health and prescription care." },
    ],
  },
];

export const schedule: { time: string; title: string; text?: string; bullets?: string[] }[] = [
  { time: '5:30 AM', title: 'Start early', text: "Coffee, stretch, and a scan of your email for anything urgent. An early start lets you post on LinkedIn before East Coast audiences log on and gives you quiet time before everyone else's day begins." },
  { time: '6:00–7:00 AM', title: 'LinkedIn engagement', bullets: ['Commenting (20–30 min): engage with 10–15 new creators and 5–10 people in your network, and reply to every comment on your own posts.', 'DMs (15–20 min): clear your inbox, approve connection requests and reach out to two people who viewed your profile.'] },
  { time: '7:00–9:00 AM', title: 'Deep work', text: 'Strategic planning, then building: thought-leadership posts, frameworks, templates, portfolio pieces. Treat it like a real business, because it is one.' },
  { time: '9:00–10:00 AM', title: 'Applications', text: "Send two or three tailored applications at most. Target roles that fit where you're going, research the company, personalize your LinkedIn outreach and log everything in your tracker." },
  { time: '10:00–11:30 AM', title: 'Strategic networking', text: 'Batch your coffee chats and intro calls back to back. Follow up on past conversations and confirm upcoming meetings. Quality beats quantity.' },
  { time: '11:30 AM–1:30 PM', title: 'Midday break (non-negotiable)', text: 'Take a walk with a friend or on a call, eat lunch, then move your body. The midday workout is a brain necessity, not a luxury. It resets you before the afternoon.' },
  { time: '1:30–3:30 PM', title: 'Income and skills', bullets: ['Freelance or project work, if you have it.', 'Volunteer with local accelerators and community organizations. Those relationships can turn into paid work.', 'Explore more than one income stream. Your skills transfer across industries.', 'Build skills with an online course, or practice interviewing with a tool like Yoodli.'] },
  { time: '3:30–4:00 PM', title: 'Wrap up', text: 'Answer email, update your application tracker and set up tomorrow\'s calendar. If you posted in the morning, repost 6–8 hours later. Do one last 5–10 minute engagement pass, then close the laptop and clear your workspace.' },
  { time: '4:00 PM onward', title: 'Log off', text: 'The hard stop is non-negotiable. It protects your relationships and keeps burnout and resentment away. Get outside, see people, and aim for at least one social plan out of the house each week. Fun is what makes the routine sustainable.' },
];

export const reframes = [
  'Not applying to 50 jobs a day can be a strategy, not laziness.',
  'Working on your personal brand is business development.',
  'LinkedIn engagement is networking, and often more effective than events.',
  "The LinkedIn hour may feel like scrolling, but it's lead generation.",
];

export const searchTips: { title: string; text: string; link?: string }[] = [
  { title: 'Lead with the ask.', text: "In coffee chats, say why you're there in the first few minutes. The frustration is real, but nobody can help with something you haven't asked for." },
  { title: 'Make your asks specific.', text: '"Let me know if you hear of anything" gives people nothing to act on. "I\'m looking for ops roles at Series A–B companies in Seattle. Do you know anyone at ___?" gives them a name to text.' },
  { title: 'Never ghost.', text: "If you can't make a call, send two lines. Silence closes doors, and in a connected city people remember." },
  { title: 'The follow-up is the opportunity.', text: 'If someone offers an intro, send the blurb that day. No blurb, no intro.' },
  { title: 'Create content that shows your expertise.', text: 'Posting sharpens your value proposition and messaging. It can also bring recruiters to you, even if your search is quiet.' },
  { title: "Engage, don't just post.", text: 'Update your profile, search keywords for the roles you want and leave thoughtful comments, especially on posts from hiring managers and recruiters. Read the post closely before you comment. Reply to every comment on your own posts, because ignoring them hurts your reach.' },
  { title: 'Follow recruiters and hiring managers.', text: 'I crowdsourced a list of recruiters who fill strategic operations and Chief of Staff roles:', link: 'https://lnkd.in/gjtUkzVT' },
  { title: 'Build an online portfolio.', text: 'I built mine in Notion to show my project management work:', link: 'https://lnkd.in/g9iwQizw' },
  { title: 'Take an online course.', text: 'Coursera, Maven and Udemy are all good options. List relevant courses on your résumé to show drive.' },
  { title: 'Get free LinkedIn profile help.', text: 'Twill offers a free profile review:', link: 'https://lnkd.in/g2nJNH3u' },
  { title: 'Filter your rejection emails.', text: 'Set up keyword filters that send rejections to a folder, and check it once a day so nothing important slips past you:', link: 'https://lnkd.in/gZWQhJvK' },
  { title: 'Email the people who seem out of reach.', text: 'The worst answer is no answer.' },
];

export const breaks: { title: string; text: string }[] = [
  { title: 'Treating it like a rigid checklist.', text: "It's a framework. Adjust it to your life." },
  { title: 'Skipping the workout to "make it up later."', text: "You won't, and your brain pays for it." },
  { title: 'Letting work run past 4 PM.', text: 'Hard stops force better prioritization.' },
  { title: 'Forgetting that relationships compound.', text: 'The coffee chat you have today might pay off six months from now.' },
  { title: 'Applying to everything.', text: 'Be selective. Two or three tailored applications beat 50 generic ones.' },
  { title: 'Treating self-marketing as separate from "real work."', text: 'In a job search, marketing yourself is the work.' },
  { title: 'Being afraid to email people who seem out of reach.', text: 'Send it anyway.' },
  { title: 'Posting without engaging.', text: "Comment on other people's content too." },
  { title: 'Ignoring comments on your own posts.', text: 'Not replying kills your reach.' },
  { title: 'Trading walks, workouts or time with people for "one more application."', text: "It won't move the numbers, and it will wear you down." },
];

export type Resource = { title: string; text: string; url: string; phone?: string };
export const nationalResources: Resource[] = [
  { title: 'Unemployment benefits', text: "Find your state's program.", url: 'https://www.usa.gov/unemployment-benefits' },
  { title: 'Health coverage', text: 'Compare Marketplace plans and subsidies.', url: 'https://www.healthcare.gov' },
  { title: 'Community health centers', text: 'Sliding-scale primary, dental, mental health and prescription care.', url: 'https://findahealthcenter.hrsa.gov' },
  { title: 'Housing counseling', text: 'HUD-approved counselors for rent, mortgage and budgeting help.', url: 'https://www.hud.gov/housing', phone: '1-800-569-4287' },
  { title: 'Food assistance', text: 'SNAP information and food bank locator.', url: 'https://www.feedingamerica.org' },
  { title: 'Local help of any kind', text: 'Dial 2-1-1 or visit 211.org.', url: 'https://www.211.org' },
];
export const waResources: Resource[] = [
  { title: 'Unemployment (Employment Security Department)', text: "Washington's unemployment benefits.", url: 'https://esd.wa.gov' },
  { title: 'Health coverage (Washington Healthplanfinder)', text: "Washington's health insurance marketplace.", url: 'https://www.wahealthplanfinder.org' },
  { title: 'Apple Health (Washington Medicaid)', text: 'Apply for or renew free or low-cost coverage.', url: 'https://www.hca.wa.gov/apply-or-renew-coverage' },
  { title: 'Washington 211', text: 'Local help across Washington State.', url: 'https://wa211.org' },
];
