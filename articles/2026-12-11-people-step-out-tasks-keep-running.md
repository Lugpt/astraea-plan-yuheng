# People Step Out, Tasks Keep Running: Three Shifts I've Seen in Human-Agent Work

One evening I stayed in the office until nearly nine. On the way out, I noticed a pattern: the only people still typing at their keyboards were the ones who had not yet handed real work over to AI. The colleagues who had were gone by six. What they found the next morning was work already finished.

That is what I want to write about — not how fast AI is, but what actually happens to people once the work is genuinely handed over.

First, a definition. Without it, the rest means nothing.

When I say "handed over," I mean this: the person only does the front-end layer — states the task, sets the standard, then closes the chat. The actual work happens while the agent is invisible. It logs into back offices through a headless browser, pulls data through APIs, runs processes through scripts, and does the things that used to take dozens of mouse clicks. In a minority of cases it runs on the front end of a host machine and uses Computer Use to simulate a person operating a UI.

So once a task is handed off, there is essentially no visual process. That is the opposite of our intuition about software: every step used to be on screen, you could watch the cursor move.

Because you cannot see it, you cannot judge whether it is real by watching demos or launch videos. I only look at what happens to the people. Three things, specifically.

## 1. Overtime disappears first. Efficiency comes later.

The first group I watched used to work overtime now and then — eight, sometimes nine in the evening. The kind of overtime where the work has to ship today.

After they handed the work over, the most obvious change was not more output. It was that the overtime was gone.

The reason is not complicated. A lot of that past overtime was not value creation. It was waiting — waiting for a system to export, for an approval, for a batch of data to finish, for someone to reply. Someone had to sit in front of the screen because the next step required a human click.

Once agents take over, those blocking points no longer need a person standing by. The task runs in the background. The person goes home. Next morning they look at the result: reject and redo if it fails the bar, move on if it passes.

What actually changed is the time structure of work: from "continuously occupying eight hours of a person" to "asynchronous delivery." The person shows up at two points only — defining what is needed at the start, and accepting or rejecting at the end.

I later used a rather crude indicator to judge whether someone had genuinely started working this way: does he still open his laptop to check progress after he leaves the office?

If he does, it is usually fake collaboration. He has simply turned AI into a new colleague he has to supervise, and he is standing behind it as a foreman. Real collaboration means he can close the laptop and walk away, because he knows the work will be there in the morning.

Another pattern is where the interaction happens. In the cases I have seen, the instruction is not necessarily issued from the office. A thought on the subway, one sentence on the phone. A clarification while eating. A confirmation of the result on the way home. Each of those interactions lasts tens of seconds, but what they replace is two or three hours of continuous work at a desk.

One easily missed point: these fragmented interactions do not disrupt his life rhythm. He is not "working overtime on the subway." He is making three decisions on the subway and handing execution to the background.

## 2. Per-person throughput doubles, but the ceiling is not in the AI

The second group I tracked was task volume.

The traditional arithmetic is simple: one person handles ten items comfortably in a day and leaves at six. Push to twelve and he is there until eight. To go further you either add people or add hours. Both are hard constraints.

With collaboration, twenty or thirty items can be carried in a normal working cycle, without staying late in the office.

But I do not believe that number keeps climbing indefinitely. The bottleneck has moved.

It used to be execution time — too much work on hand. Now execution is absorbed by the background. What remains is the person's decision bandwidth: how many effective judgments he can actually make in a day.

The more tasks, the more decisions he has to make: is this plan acceptable, should this anomaly be escalated, is the tone right, should this refund go through. An agent cannot make those judgments for him, and should not. So beyond a certain volume, task count stops rising. What stops is not capacity. It is judgment.

This has a real implication for organization design. In the past, scaling capacity meant adding people and hours. Now the question is different: which judgments can be codified into rules so the agent can clear them on its own, and which must stay with a human who can only carry a limited number per day.

Separate those two, and you finally know the real capacity of a role.

## 3. The hard one is the third: headcount

The first two were visible to me a year ago. The third has only become clear recently, and I think it is the real dividing line.

The traditional path: business grows, headcount grows. Five people handle today's volume; double the business, you need eight; double again, twelve, then twenty. When business grows faster than people, overtime absorbs the gap until it cannot, and then you hire.

With agents in place, I see a different path: volume goes up, headcount does not move, and what increases is the number of agents.

That sounds like a comfortable conclusion, and I am not going to make it sound easy. Because the human side of the work has changed — and it has gotten heavier.

Three specific shifts.

First, the human moves from executor to definer. He used to do the work himself and knew every detail. Now he has to decompose it to a granularity an agent can execute: what counts as done, what counts as an exception, how to handle edge cases. That is harder than doing it by hand, because it forces him to turn tacit experience into explicit rules.

Second, acceptance becomes the new core work. The output is produced in the background, and a person has to be able to judge at a glance whether it is right. That demands real business fluency; otherwise he is only watching, not reviewing. The biggest trap I have seen is exactly this: as output volume rises, the quality of human review drops, and errors slip through.

Third, accountability has to be redrawn. The agent did the work — who owns the failure? Until that question is answered, scaling stalls at trust. Nobody dares to let go.

So whether "no new hires, only more agents" actually works is not a technology question. It lives in those three things. Technology is necessary but not sufficient. What sets the ceiling is whether the rules are detailed enough, whether review holds up, and whether accountability is clear.

## Last

I do not like calling AI a tool. A tool exists when you use it, and gathers dust when you do not.

An agent is not like that. What it takes over is the task itself. The person goes home and it keeps running. That relationship — the human steps out, the task continues — is the real change in this wave.

So to judge whether a team is genuinely using AI, do not look at what they bought or which model they run. Look at three things: are they still working overtime; how many items can one person carry; when business grows, does headcount grow with it.

The first two become visible within a year. The third is the hardest, and it tells you the most.

---

I am Dajun, the architect of Astraea Plan. We do one thing: wire enterprise-grade agent clusters into a company's real business processes, so people step out of execution and stay in definition and acceptance.

I have been at this for over a year. The traps, the arithmetic, the organizational rules we rewrote — all still ongoing.

If you are pushing the same thing, let's talk: **luhongshuai.com**

Astraea Plan (the architecture behind this): **github.com/Lugpt/astraea-plan-yuheng**

*Astraea Plan · Enterprise agent clusters, deployed for real*
