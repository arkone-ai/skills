---
name: pitch-practice
description: "Simulate a tough Q&A session and score your pitch before the real thing. Use this skill when: 'practice pitch', 'pitch rehearsal', 'investor Q&A simulation', 'score my pitch', 'prepare for investor meeting'. Also trigger for: 'pitch feedback', 'startup pitch practice', 'enterprise sales pitch prep', 'pitch coaching', 'mock pitch session'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: pitch-practice

Analyze a pitch, simulate tough Q&A from the target audience, and deliver a coaching summary with specific rewrite suggestions.

## When to use
- User wants to rehearse their pitch before an investor meeting, customer demo, or partner pitch
- User needs feedback on their pitch deck, one-pager, or free-text pitch
- User wants to prepare for tough questions from a specific audience type

## Step 1: Gather inputs

### Required inputs
| Input | Description |
|---|---|
| Pitch content | Paste the pitch deck content, one-pager text, or write the pitch as free text |
| Audience type | `investor` / `enterprise-customer` / `smb-customer` / `partner` / `press` |

### Optional inputs
| Input | Default |
|---|---|
| Round or deal stage | Omit if not specified |
| Known weaknesses to focus on | All dimensions evaluated |
| Specific objections faced before | Include in Q&A if provided |

If the user provides all required inputs, proceed directly. Do not ask for more context if enough is there to evaluate.

## Phase 1: Pitch Analysis (Scorecard)

Read the pitch content and score these 6 dimensions on a scale of 1-5:

| Dimension | What to assess | Score 1 | Score 5 |
|---|---|---|---|
| Problem clarity | Is the problem statement sharp, specific, and relatable? | Vague or missing | Crisp, with a stat or story |
| Solution believability | Does the solution logically follow from the problem and seem achievable? | Hand-wavy or overclaims | Clearly explained, credible, differentiated |
| Traction / proof points | Are there concrete signals of validation? | No traction mentioned | Specific metrics — ARR, customers, growth, retention |
| Market sizing | Is the market opportunity credibly sized? | No market data | TAM/SAM/SOM with methodology |
| Clarity of ask / CTA | Is there a clear, specific ask at the end? | No ask or vague | Specific amount, round type, or next step |
| Narrative flow | Does the pitch tell a coherent story from start to finish? | Disjointed, hard to follow | Flows logically, each slide/point leads to the next |

For each dimension, write a 2-sentence note:
- Sentence 1: What's working (even if scoring low — find something specific)
- Sentence 2: What to improve (specific, actionable)

Display the scorecard as a table with scores and notes.

**Overall readiness score:** Average of 6 dimensions × 20 = score out of 100.

| Score | Label |
|---|---|
| 80-100 | Ready to pitch |
| 60-79 | Needs polish |
| 40-59 | Needs work |
| 0-39 | Major revision needed |

## Phase 2: Tough Q&A Simulation

Generate 10 tough questions in character as the specified audience type. After each question, provide:

**Model answer:** What a strong, confident answer looks like (2-4 sentences)
**Weak answer warning:** What NOT to say — the typical mistake founders make on this question

### Question style by audience type

**Investor questions focus on:**
- Defensibility: "What stops Google/Salesforce from building this?"
- Returns: "How does this get to $100M ARR?"
- Market timing: "Why now?"
- Team risk: "What happens if your CTO leaves?"
- Competition: "You have 4 well-funded competitors. Why you?"
- Unit economics: "What's your CAC and LTV?"
- Exit: "Who acquires you and at what multiple?"

**Enterprise customer questions focus on:**
- Security and compliance: "SOC 2? GDPR? Where does our data live?"
- Implementation: "How long does this take to deploy?"
- ROI proof: "Can you quantify the value for a company our size?"
- Support: "What does your enterprise support look like?"
- Integration: "Does this work with Salesforce/Workday/SAP?"
- Contract: "What's the minimum commitment?"

**SMB customer questions focus on:**
- Price: "What does this actually cost for a 10-person team?"
- Ease of use: "How long until my team can use this without training?"
- ROI: "When will I see the payoff?"
- Support: "If something breaks, how fast do I hear back from you?"
- Switching cost: "Can I export my data if I leave?"

**Partner questions focus on:**
- Revenue opportunity: "What's the commission on a $50K deal?"
- Support: "Do you have a partner portal and dedicated rep?"
- Exclusivity: "What territories can we have?"
- Conflict: "Will your direct team compete with us for the same accounts?"

**Press questions focus on:**
- News hook: "What's the news here — why is this story worth writing?"
- Market context: "How is this different from the 10 other startups doing this?"
- Customer proof: "Can I talk to a customer?"
- Controversy: "Your competitor says you've overstated your customer count. Response?"

### 3 Curveball Questions

After the 10 standard questions, generate 3 unexpected but fair questions — things the audience might ask that most founders don't prepare for. Examples:
- "What's the most common reason deals fall through with you?"
- "If you could change one thing about your product, what would it be?"
- "Who's your most difficult customer and why do you keep them?"

For curveballs: provide model answer only (no weak answer warning needed).

## Phase 3: Coaching Summary

**Top 3 strengths** (what the pitch does well — be specific, quote the pitch)

**Top 3 gaps to fix** (what's missing or weak — be specific, explain why it matters to this audience)

**2-3 Rewrite suggestions:**
For each:
- Quote the weak line from the pitch (exact text)
- Explain why it's weak for this audience
- Suggest the stronger version

Format:
```
Weak: "{exact quote from pitch}"
Why it's weak: {1 sentence}
Stronger: "{rewritten version}"
```

**One-line verdict:**
> "Ready to pitch / Needs work / Major revision needed — {one sentence on the most important thing to fix}"

## Save output

Save to `./pitch-practice-{YYYY-MM-DD}.md`:
- Input summary (audience, round/stage, pitch length)
- Full scorecard
- All 10 + 3 Q&A questions with model answers
- Coaching summary and rewrite suggestions
- One-line verdict

Display the full output in the conversation and save to file.

## Error handling

| Error | Action |
|---|---|
| No pitch content provided | Ask user to paste their pitch before proceeding |
| Pitch too short (< 50 words) | Ask: "This seems very short — is this the full pitch or a summary?" |
| Audience type not specified | Ask before proceeding — question style is audience-specific |
| File write fails | Display full output in conversation |
