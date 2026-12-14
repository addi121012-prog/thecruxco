import type { Module } from '../types';

// People Management and Leadership Essentials, modules 1 to 3.
export const PART1: Module[] = [
  {
    id: 'p1',
    title: 'From doer to manager',
    summary: 'What a manager is actually for, the three levers you pull, and your first 90 days, including managing former peers.',
    lessons: [
      {
        id: 'p1l1',
        title: 'Your job is now the team’s results',
        mins: 5,
        html: `
<p>You were promoted because you were good at the work. That is exactly the trap. The habits that made you a star individual contributor, doing it yourself, doing it fast, doing it your way, are the habits that make new managers struggle.</p>
<h3>The definition that changes everything</h3>
<p>Andy Grove, who ran Intel, put it in one line in <i>High Output Management</i> (1983): a manager's output is the output of their team, plus the output of the teams they influence. Your own tasks now count only as far as they lift the team's results.</p>
<p>Julie Zhuo, who became a manager at Facebook at 25, says the same in <i>The Making of a Manager</i> (2019): the manager's job is to get better outcomes from a group of people working together. She names three levers you can pull:</p>
<table class="tbl"><thead><tr><th>Lever</th><th>The question</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Purpose</b></td><td>Does the team know what success looks like and why it matters?</td><td>"We cut onboarding time for new customers from 14 days to 7 this quarter."</td></tr>
<tr><td><b>People</b></td><td>Are the right people in the right roles, growing and motivated?</td><td>Coaching, feedback, hiring, moving someone to work that suits them</td></tr>
<tr><td><b>Process</b></td><td>Does the team work together smoothly?</td><td>Clear handovers, sensible meetings, a shared tracker</td></tr></tbody></table>
<h3>Why it matters so much</h3>
<p>Gallup's research finds that managers account for at least 70% of the variance in team engagement, and engagement is linked to productivity, retention and quality. Put simply: the same company, the same pay, the same policies, and the team's experience still swings mostly on its manager.</p>
<div class="case"><b>Running case: Rohan</b>Throughout this course you will follow Rohan, just promoted to lead a 7-person customer success team at a Hyderabad software company (a made-up company, built from real situations). Two of his team were his peers last week. One, Suresh, is 52 and has been there longer than anyone. Rohan's first instinct is to take the hardest customer accounts himself. By the end of the course he will run the team very differently.</div>
<ul class="key"><li>A manager's output is the team's output.</li><li>Three levers: purpose, people, process.</li><li>Managers drive most of the difference in how engaged a team is.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which lever is Rohan pulling in each case?',
          buckets: ['Purpose', 'People', 'Process'],
          items: [
            ['Agreeing a quarterly goal: renewals above 90%', 0, 'A clear target and the reason for it is purpose.'],
            ['Pairing a new joiner with Suresh for her first month', 1, 'Developing and placing people is the people lever.'],
            ['Creating one shared tracker so escalations stop falling through the cracks', 2, 'How work flows between people is process.'],
            ['Explaining to the team why renewals matter more than new sign-ups this year', 0, 'The why behind the goal is purpose.'],
            ['Giving Divya feedback on how she handles angry customers', 1, 'Coaching one person is the people lever.'],
            ['Moving the daily stand-up from 30 minutes to 10', 2, 'Meeting design is process.'],
          ],
        },
      },
      {
        id: 'p1l2',
        title: 'Stop doing, start multiplying',
        mins: 5,
        html: `
<p>Most new managers keep doing their old job and add the new one on top. They work late, become the bottleneck, and their team stops growing because the manager quietly takes the interesting work.</p>
<h3>Leverage</h3>
<p>Grove calls it <strong>managerial leverage</strong>: some activities affect one task, others affect the output of the whole team. An hour fixing one customer's problem helps one customer. An hour teaching three team members how to fix that kind of problem helps every customer from now on.</p>
<table class="tbl"><thead><tr><th>Low leverage</th><th>High leverage</th></tr></thead><tbody>
<tr><td>Doing the task yourself because it is faster</td><td>Teaching someone to do it, then checking their first attempts</td></tr>
<tr><td>Answering the same question again and again</td><td>Writing it down once in a team guide</td></tr>
<tr><td>Joining every meeting "just in case"</td><td>Sending the right person with clear authority to decide</td></tr>
<tr><td>Rewriting someone's work silently</td><td>Showing them what to change and why</td></tr></tbody></table>
<h3>Where your week should go</h3>
<p>There is no perfect split, but a useful check for a first-line manager: if more than half your week is your own individual work, you are probably still acting as a senior team member with a manager's title. Time for one-on-ones, coaching, planning and removing obstacles is the job, not a distraction from it.</p>
<div class="note"><b>The hardest part</b>Your team will do some things slower or differently from you, especially at first. That is the price of a team that can work without you. Judge the result, not whether it was done your way.</div>
<ul class="key"><li>Choose high-leverage work: things that improve many tasks, not one.</li><li>Teaching and writing things down beats doing it yourself.</li><li>If your own tasks fill your week, you are not managing yet.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'What is the higher-leverage move?',
          questions: [
            { q: 'A key customer is unhappy and Rohan knows exactly how to fix it. Aman, who owns the account, is less experienced. What should Rohan do?', o: ['Take over the account to protect the relationship', 'Coach Aman through the fix, join the call as support, and let Aman lead', 'Ignore it so Aman learns alone', 'Escalate to the sales head'], a: 1, w: 'Aman solves this one and learns to solve the next one. Rohan stays in support, not in charge of the work.' },
            { q: 'Three team members ask Rohan the same question about refund rules every week. Best move?', o: ['Keep answering; it only takes a minute', 'Write a one-page guide, share it, and point people to it', 'Tell them to stop asking', 'Ask HR to train them'], a: 1, w: 'Ten minutes of writing saves hours of repeat answers and makes the team independent.' },
          ],
        },
      },
      {
        id: 'p1l3',
        title: 'Your first 90 days, former peers and older colleagues',
        mins: 5,
        html: `
<h3>The first 90 days</h3>
<ol>
<li><b>Weeks 1 to 2: listen.</b> Hold a one-on-one with every team member. Ask what is working, what is frustrating, and what they want from their career. Make few changes.</li>
<li><b>Weeks 3 to 6: agree the purpose.</b> Confirm with your own manager what the team is expected to deliver, then share it with the team in plain words.</li>
<li><b>Weeks 7 to 12: fix one or two things.</b> Pick the problems the team raised most often and fix them visibly. Early, small wins build trust faster than big plans.</li>
</ol>
<h3>Managing people who were your peers</h3>
<ul>
<li><b>Name it.</b> In your first one-on-one, say it openly: "This is new for both of us. I want to keep the trust we have. What would make this work for you?"</li>
<li><b>Be fair, visibly.</b> Your old friends will be watched for favouritism, by you and by everyone else. Use the same rules for everyone.</li>
<li><b>Change some habits.</b> Team gossip over chai now carries a different weight. You can still be friendly; you cannot be one of the group complaining about management.</li>
<li><b>If someone wanted your job</b>, acknowledge it privately, give them meaningful ownership, and do not punish their disappointment.</li>
</ul>
<h3>Managing older or more experienced team members</h3>
<p>In many Indian workplaces, respect for age and seniority runs deep, and being managed by someone younger can feel awkward for both sides. What works:</p>
<ul>
<li>Ask for their advice genuinely, especially on history and customers they know well.</li>
<li>Give them visible ownership of areas where their experience counts, such as mentoring new joiners.</li>
<li>Keep the conversation on goals and outcomes, not on who knows more.</li>
<li>Use respectful forms of address that fit your company's culture, without giving up the decisions that are yours to make.</li>
</ul>
<div class="case"><b>Rohan</b>Rohan's first one-on-one with Suresh starts with: "You know these customers better than anyone. What should I not mess up?" Suresh talks for 40 minutes. Rohan asks him to mentor the two newest joiners. The awkwardness fades within a month.</div>
<div class="apply"><b>Try it at work</b><ol><li>Write down how your last working week was split: your own tasks, one-on-ones and coaching, meetings, and planning.</li><li>Circle two tasks that only you are doing but someone on your team could learn.</li><li>Pick one, and plan who you will teach it to and when.</li></ol><em>No team yet? Do the same audit for a manager you know, or plan how you would split your week in your first month as a lead.</em></div>
<ul class="key"><li>Listen first, agree purpose second, fix one or two things third.</li><li>With former peers: name the change and be visibly fair.</li><li>With experienced colleagues: seek their advice and give them real ownership.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'What would you do?',
          questions: [
            { q: 'In week one, Rohan sees three processes he thinks are inefficient. What should he do first?', o: ['Change all three immediately to show he is in charge', 'Note them, hold one-on-ones to understand why they exist, then decide', 'Ask his manager to announce the changes', 'Leave them forever'], a: 1, w: 'Early on, listening shows respect and often reveals why things are done that way.' },
            { q: 'Divya, a former peer who also applied for the lead role, has gone quiet in meetings. Best move?', o: ['Ignore it; she will get over it', 'Raise it privately, acknowledge her disappointment, and offer real ownership of something that matters to her', 'Tell her to be more professional in front of the team', 'Ask HR to move her'], a: 1, w: 'Naming it privately and giving meaningful ownership turns a rival into an ally.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'According to Andy Grove, a manager’s output is:', o: ['Their own completed tasks plus their reviews of others’ work', 'The output of their team and the teams they influence', 'The work they personally deliver to the biggest clients', 'Their own performance rating at the end of each year'], a: 1, w: 'Your results are now the team’s results.' },
      { q: 'Which is the highest-leverage use of a manager’s hour?', o: ['Personally closing the hardest open ticket for a key client', 'Teaching two team members how to handle a common problem', 'Reading every email in the team inbox to spot issues early', 'Quietly redoing a report so it meets your own standard'], a: 1, w: 'Teaching improves many future tasks, not just one.' },
      { q: 'What should a new manager mostly do in the first two weeks?', o: ['Announce a new team structure', 'Listen: one-on-ones with everyone', 'Set new targets for the quarter on day one', 'Switch the team to better tools'], a: 1, w: 'Listening first builds trust and reveals the real problems.' },
      { q: 'A former peer now reports to you. The best opening is to:', o: ['Carry on exactly as before and let the change sink in quietly', 'Name the change openly and ask what would make it work', 'Make it clear that you now make the final decisions', 'Keep some distance for a few weeks to reset the relationship'], a: 1, w: 'Naming the change protects the relationship and sets fair expectations.' },
    ],
  },
  {
    id: 'p2',
    title: 'One-on-ones that matter',
    summary: 'Why one-on-ones are the most important hour of your week, how to run them, and the questions that make people open up.',
    lessons: [
      {
        id: 'p2l1',
        title: 'The meeting that belongs to them',
        mins: 4,
        html: `
<p>If you do only one management practice well, make it the one-on-one. It is where you hear problems early, coach, give feedback and learn what motivates each person. Grove called it one of the highest-leverage activities a manager has: in his estimate, about ninety minutes of your time can raise the quality of two weeks of someone's work.</p>
<h3>The basics</h3>
<ul>
<li><b>Frequency:</b> weekly or every two weeks, 30 to 45 minutes. Newer or struggling team members need more; experienced ones can go fortnightly.</li>
<li><b>Protect it:</b> moving it constantly tells the person they are low priority. If you must move it, reschedule, do not cancel.</li>
<li><b>It is their meeting:</b> they bring the agenda first. Your items come after.</li>
<li><b>Not a status update:</b> task status belongs in a tracker or stand-up. Use this time for what cannot be written in a tracker.</li>
</ul>
<h3>A simple structure</h3>
<table class="tbl"><thead><tr><th>Part</th><th>Time</th><th>What happens</th></tr></thead><tbody>
<tr><td>Their topics</td><td>~15 min</td><td>Whatever is on their mind: blockers, ideas, worries</td></tr>
<tr><td>Your topics</td><td>~10 min</td><td>Feedback, context from leadership, upcoming changes</td></tr>
<tr><td>Growth</td><td>~5 min, monthly deeper</td><td>Skills, goals, what they want next in their career</td></tr>
<tr><td>Actions</td><td>last 2 min</td><td>Who does what by when. Write it down in a shared note</td></tr></tbody></table>
<div class="note"><b>Keep a shared document</b>One running document per person, with dated notes and actions, makes one-on-ones continuous rather than a fresh start every week. It also helps at review time, because you are not relying on memory.</div>
<ul class="key"><li>Weekly or fortnightly, protected, 30 to 45 minutes.</li><li>Their agenda first; not a status update.</li><li>End with written actions in a shared running document.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Does this belong in a one-on-one, or somewhere else?',
          buckets: ['One-on-one', 'Somewhere else'],
          items: [
            ['"I feel stuck and I am not sure this role is growing me"', 0, 'Career worries need a private, trusted space.'],
            ['Reading out the status of all 14 open tickets', 1, 'Status belongs in the tracker or the stand-up.'],
            ['Feedback on how they handled a tense client call', 0, 'Personal feedback is a core one-on-one topic.'],
            ['Announcing the new holiday calendar to the whole team', 1, 'Team-wide information goes to the team.'],
            ['"Another team keeps sending me their escalations, and I don’t know how to say no"', 0, 'A blocker they need help with: perfect one-on-one material.'],
          ],
        },
      },
      {
        id: 'p2l2',
        title: 'Questions that get real answers',
        mins: 5,
        html: `
<p>"How are things?" "Fine." Every manager has had that one-on-one. The fix is better questions. Specific, open questions get specific, honest answers.</p>
<h3>Questions that work</h3>
<table class="tbl"><thead><tr><th>To learn about…</th><th>Ask</th></tr></thead><tbody>
<tr><td>Blockers</td><td>"What is slowing you down this week?"</td></tr>
<tr><td>Energy</td><td>"Which part of your work gave you the most energy recently? The least?"</td></tr>
<tr><td>Your own management</td><td>"What is one thing I could do differently to help you more?"</td></tr>
<tr><td>Hidden problems</td><td>"If you were running this team, what would you change first?"</td></tr>
<tr><td>Growth</td><td>"Where do you want to be in two years, and what would help you get there?"</td></tr>
<tr><td>Retention risk</td><td>"Is there anything that might make you think about leaving?"</td></tr></tbody></table>
<h3>Listen more than you talk</h3>
<ul>
<li>Aim for them to speak for most of the meeting.</li>
<li>Follow up with "Tell me more" or "What makes you say that?" before giving advice.</li>
<li>Summarise what you heard: "So the real issue is the handover from sales, not the customer?"</li>
<li>Do not solve every problem for them. Ask "What options do you see?" first.</li>
</ul>
<h3>When people do not open up</h3>
<p>In hierarchical cultures, many people will not criticise their manager or raise problems directly at first. Ask for small, specific feedback ("one thing"), thank them when they give it, and act on it visibly. Trust grows from proof that speaking up is safe and useful.</p>
<div class="case"><b>Rohan</b>Rohan asks Aman, "What is one thing I could do differently?" Aman hesitates, then says Rohan's late-night messages make him feel he must reply instantly. Rohan thanks him, starts scheduling messages for the morning, and mentions the change at the next team meeting. Two other team members raise issues that week.</div>
<ul class="key"><li>Specific, open questions beat "How are things?"</li><li>Let them talk; ask before advising.</li><li>Thank people for hard feedback and act on it visibly.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'Pick the better question.',
          questions: [
            { q: 'Rohan wants to learn what frustrates Divya about the team’s processes.', o: ['"Everything good?"', '"If you could change one thing about how our team works, what would it be?"', '"You’re happy with our processes, right?"', '"Any complaints?"'], a: 1, w: 'Specific and open, and it invites ideas rather than complaints.' },
            { q: 'Suresh says the new tracker is "okay". What should Rohan say next?', o: ['"Great, moving on."', '"What makes you say okay rather than good?"', '"Everyone else likes it."', '"You will get used to it."'], a: 1, w: 'A gentle follow-up often uncovers the real issue behind a vague answer.' },
          ],
        },
      },
      {
        id: 'p2l3',
        title: 'Coaching and career conversations',
        mins: 5,
        html: `
<p>Coaching means helping someone find and improve their own answer, instead of handing them yours. It takes slightly longer today and saves a great deal of time later.</p>
<h3>The GROW model</h3>
<p>Developed in the UK in the late 1980s by Graham Alexander, Alan Fine and Sir John Whitmore, and popularised by Whitmore's <i>Coaching for Performance</i> (1992), GROW is one of the most widely used coaching structures:</p>
<ol>
<li><b>Goal:</b> "What do you want to achieve?"</li>
<li><b>Reality:</b> "What is happening now? What have you tried?"</li>
<li><b>Options:</b> "What could you do? What else?"</li>
<li><b>Will (or way forward):</b> "What will you do, and by when?"</li>
</ol>
<h3>Tell, teach or coach?</h3>
<table class="tbl"><thead><tr><th>Approach</th><th>When it fits</th></tr></thead><tbody>
<tr><td><b>Tell</b></td><td>Emergencies, safety, compliance: there is one right answer and no time</td></tr>
<tr><td><b>Teach</b></td><td>They are new to the task and lack the knowledge</td></tr>
<tr><td><b>Coach</b></td><td>They have the basics and can work out a good answer with some prompting</td></tr></tbody></table>
<h3>Career conversations</h3>
<p>Once a quarter, go beyond this week's work. Ask what they enjoy, what they want to learn, and where they want to be in two to five years. Then look for stretch work inside your team that builds those skills. Google's Project Oxygen research on its own managers lists "supports career development and discusses performance" among the behaviours of its best managers.</p>
<div class="note"><b>Be honest about limits</b>If a promotion is not possible this year, say so and explain what would make it possible. People handle honest news far better than vague hope that never turns into anything.</div>
<div class="apply"><b>Try it at work</b><ol><li>Book your next one-on-one with each person and start a shared running document for each.</li><li>Prepare two questions from this module's list that you have never asked before.</li><li>After the meeting, write the actions in the document and send them the same day.</li></ol><em>Not managing yet? Ask your own manager for a one-on-one and use the same structure from the other side.</em></div>
<ul class="key"><li>GROW: goal, reality, options, will.</li><li>Tell in emergencies, teach beginners, coach the capable.</li><li>Hold a career conversation every quarter and be honest about limits.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which GROW step is each question?',
          buckets: ['Goal', 'Reality', 'Options', 'Will'],
          items: [
            ['"What would a great outcome with this client look like for you?"', 0, 'Defining the target is the goal step.'],
            ['"What have you tried so far, and what happened?"', 1, 'Understanding the current situation is reality.'],
            ['"What are three ways you could approach the renewal call?"', 2, 'Generating choices is options.'],
            ['"Which will you try, and when will you do it?"', 3, 'Committing to action is will.'],
            ['"How is the client feeling about us right now?"', 1, 'Another question about the current situation.'],
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'Whose agenda comes first in a one-on-one?', o: ['The manager’s', 'The team member’s', 'HR’s', 'The client’s'], a: 1, w: 'It is their meeting. Your topics come after theirs.' },
      { q: 'What should NOT take up most of a one-on-one?', o: ['Career growth', 'Feedback', 'Routine task status updates', 'Blockers'], a: 2, w: 'Status belongs in a tracker or stand-up.' },
      { q: 'In the GROW model, "What have you tried so far?" belongs to:', o: ['Goal', 'Reality', 'Options', 'Will'], a: 1, w: 'It explores the current situation.' },
      { q: 'When is "tell" (just giving the answer) the right approach?', o: ['Whenever it saves time compared with coaching', 'In emergencies or compliance issues with one right answer', 'With experienced people, who need less discussion and context', 'Never, because coaching always builds more skill'], a: 1, w: 'When there is no time and only one right answer, telling is right.' },
    ],
  },
  {
    id: 'p3',
    title: 'Giving and receiving feedback',
    summary: 'The SBI model, Radical Candor, praise that motivates, and how to take criticism without getting defensive.',
    lessons: [
      {
        id: 'p3l1',
        title: 'Feedback people can act on: SBI',
        mins: 4,
        html: `
<p>Most feedback fails for one of two reasons: it is too vague to act on ("be more proactive") or too personal to hear ("you are careless"). The <strong>SBI model</strong>, developed by the Center for Creative Leadership, fixes both.</p>
<table class="tbl"><thead><tr><th>Step</th><th>What to say</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Situation</b></td><td>When and where</td><td>"In Tuesday’s call with the logistics client…"</td></tr>
<tr><td><b>Behaviour</b></td><td>What they did, as a camera would see it, without judging</td><td>"…you interrupted the client three times while they explained the delay…"</td></tr>
<tr><td><b>Impact</b></td><td>The effect it had</td><td>"…and they ended the call early and emailed my manager to complain."</td></tr></tbody></table>
<p>Then stop, and ask: "How did you see it?" Feedback is a conversation, not a verdict. Finish by agreeing what to try next time.</p>
<h3>Rules that make it land</h3>
<ul>
<li><b>Soon:</b> within a day or two, while it is fresh.</li>
<li><b>Private</b> for criticism; public or private for praise, depending on the person.</li>
<li><b>Behaviour, not character:</b> "you missed the deadline twice this month" rather than "you are unreliable".</li>
<li><b>One thing at a time.</b> A list of eight problems overwhelms. Pick the one that matters most.</li>
</ul>
<div class="note"><b>Praise needs SBI too</b>"Good job" is pleasant and teaches nothing. "In the renewal call, the way you summarised the customer's three concerns before answering made them visibly relax. Keep doing that" tells them exactly what to repeat.</div>
<ul class="key"><li>SBI: situation, behaviour, impact. Then ask for their view.</li><li>Soon, private, about behaviour, one thing at a time.</li><li>Specific praise teaches as much as specific criticism.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Is this feedback actionable?',
          buckets: ['Actionable', 'Too vague or personal'],
          items: [
            ['"You need to be more of a team player."', 1, 'What exactly should they do differently? It does not say.'],
            ['"In yesterday’s stand-up you shared the outage early, so we warned customers before they noticed. Thank you."', 0, 'Situation, behaviour and impact are all there.'],
            ['"You’re too emotional with clients."', 1, 'A judgement about character, not a behaviour.'],
            ['"The last two reports reached me after the 5 pm deadline, so I couldn’t check them before they went to the client."', 0, 'Specific behaviour and its impact.'],
            ['"Good work lately."', 1, 'Nice, but nothing to repeat.'],
          ],
        },
      },
      {
        id: 'p3l2',
        title: 'Radical Candor: care and challenge together',
        mins: 4,
        html: `
<p>Kim Scott, who managed teams at Google and Apple, wrote <i>Radical Candor</i> (2017) around one idea: good feedback comes from caring personally <em>and</em> challenging directly at the same time. Drop either one and feedback goes wrong.</p>
<table class="tbl"><thead><tr><th></th><th>Challenges directly</th><th>Does not challenge</th></tr></thead><tbody>
<tr><td><b>Cares personally</b></td><td><b>Radical Candor:</b> honest and kind. "This draft isn't ready yet; let me show you what's missing. I want this to land well for you."</td><td><b>Ruinous Empathy:</b> too nice to say it. The person never learns and is blindsided later</td></tr>
<tr><td><b>Does not care</b></td><td><b>Obnoxious Aggression:</b> harsh, public, personal. "This is rubbish."</td><td><b>Manipulative Insincerity:</b> fake praise to their face, criticism behind their back</td></tr></tbody></table>
<p>Scott's observation is that most managers fail through <b>ruinous empathy</b>, not aggression. They stay quiet to be kind, and the person is shocked when the bad rating or the exit arrives.</p>
<h3>Making candour safe</h3>
<ul>
<li>Show you care first, in small daily ways: remembering what matters to them, backing them up in front of others.</li>
<li>Ask for criticism of yourself before giving it. It shows you can take what you dish out.</li>
<li>Criticise in private, praise in public (unless they hate public attention).</li>
</ul>
<div class="case"><b>Rohan</b>For two months Rohan avoided telling Suresh that his reports were hard to read, because Suresh is senior and kind to everyone. Then a client complained. Rohan realises his silence was ruinous empathy: Suresh would have fixed it in a week if told early.</div>
<ul class="key"><li>Care personally and challenge directly, at the same time.</li><li>The common failure is staying quiet to be nice.</li><li>Earn the right to challenge by showing care daily and asking for feedback yourself.</li></ul>`,
        exercise: {
          type: 'sort',
          prompt: 'Which quadrant is each manager in?',
          buckets: ['Radical Candor', 'Ruinous Empathy', 'Obnoxious Aggression', 'Manipulative Insincerity'],
          items: [
            ['Tells a team member privately that their presentation lost the client’s attention, shows two fixes, and offers to rehearse with them', 0, 'Direct about the problem, and clearly invested in their success.'],
            ['Never mentions a team member’s repeated errors because she does not want to upset him, so he is shocked by his low year-end rating', 1, 'Avoided honesty to be kind, so the person never had a chance to fix things.'],
            ['Says "Who wrote this nonsense?" in the team meeting', 2, 'A challenge with no care, delivered in public.'],
            ['Praises a colleague’s idea in the meeting, then mocks it to others afterwards', 3, 'Neither honest nor caring.'],
          ],
        },
      },
      {
        id: 'p3l3',
        title: 'Receiving feedback, including from your team',
        mins: 5,
        html: `
<p>You cannot ask your team for honesty if you get defensive when they give it. How you react to feedback the first time decides whether you ever get it again.</p>
<h3>When someone gives you feedback</h3>
<ol>
<li><b>Breathe and listen.</b> Do not explain, justify or correct while they are speaking.</li>
<li><b>Ask a clarifying question.</b> "Can you give me an example?" helps you understand; it is not a challenge.</li>
<li><b>Thank them,</b> sincerely. It took courage, especially upwards.</li>
<li><b>Decide later.</b> You do not have to agree on the spot. Say you will think about it, and do.</li>
<li><b>Close the loop.</b> Tell them what you changed. That is what makes them speak up next time.</li>
</ol>
<h3>Asking for it</h3>
<p>Generic requests ("Any feedback for me?") get generic answers ("No, all good"). Ask narrow questions:</p>
<ul>
<li>"What is one thing I did in this week's planning meeting that did not help?"</li>
<li>"When I give you work, is anything usually unclear?"</li>
<li>"On a scale of 1 to 10, how useful are our one-on-ones? What would make them a 10?"</li>
</ul>
<div class="note"><b>Separate the message from the delivery</b>Feedback is sometimes delivered badly, with anger or poor timing. There can still be something true in it. Take the useful part, and if the delivery was a problem, address that separately and calmly.</div>
<div class="apply"><b>Try it at work</b><ol><li>Write one piece of SBI feedback you owe someone, positive or critical, and deliver it this week.</li><li>Ask one person a narrow feedback question about yourself, such as "What is one thing I did in our last meeting that didn't help?"</li><li>Thank them, and tell them within a week what you changed.</li></ol><em>Notice how the person reacts to specific feedback compared with general praise.</em></div>
<ul class="key"><li>Listen, clarify, thank, decide later, close the loop.</li><li>Ask narrow, specific questions to get real feedback.</li><li>Find the useful part even when it is delivered badly.</li></ul>`,
        exercise: {
          type: 'choice',
          prompt: 'How should Rohan respond?',
          questions: [
            { q: 'In a one-on-one, Aman says Rohan’s instructions are often unclear. Rohan’s best first response is:', o: ['"That’s because you don’t ask questions."', '"Thanks for telling me. Can you give me an example from this week?"', '"Everyone else understands them."', '"Let’s not get into that now."'], a: 1, w: 'Thanking and asking for an example keeps the door open and helps Rohan understand.' },
            { q: 'Two weeks later, Rohan has started writing tasks with a clear "done means…" line. What else should he do?', o: ['Nothing; Aman will notice', 'Tell Aman he made the change because of the feedback, and ask if it helps', 'Ask Aman to stop giving feedback', 'Announce Aman’s complaint to the team'], a: 1, w: 'Closing the loop shows feedback leads to action, which makes people speak up again.' },
          ],
        },
      },
    ],
    checkpoint: [
      { q: 'What does SBI stand for?', o: ['Speak, Be clear, Improve', 'Situation, Behaviour, Impact', 'Strength, Barrier, Idea', 'Summary, Background, Instruction'], a: 1, w: 'Situation, behaviour, impact: then ask for their view.' },
      { q: 'Which is feedback about behaviour rather than character?', o: ['"You are not careful enough with your deadlines."', '"You missed three of the last four deadlines."', '"You have a casual attitude to deadlines."', '"You are unreliable when it comes to deadlines."'], a: 1, w: 'A specific, observable fact the person can change.' },
      { q: 'In Radical Candor, a manager who stays silent about problems to avoid upsetting people shows:', o: ['Radical Candor', 'Ruinous Empathy', 'Obnoxious Aggression', 'Manipulative Insincerity'], a: 1, w: 'Kind intentions, but the person is denied the chance to improve.' },
      { q: 'Your team member gives you blunt feedback. What should you do first?', o: ['Explain the context they were missing when they formed that view', 'Listen, ask for an example, and thank them', 'Promise to change it straight away', 'Thank them and move to the next topic'], a: 1, w: 'Your reaction decides whether you get honest feedback again.' },
    ],
  },
];
