# @arkone_ai/referral-program

A [Claude Code](https://claude.ai/code) skill that designs a complete customer referral program with three incentive options (with break-even math), program tiers, tooling recommendations, a launch plan, and ready-to-send email templates.

## Install

```bash
npm install -g @arkone_ai/referral-program
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill referral-program
```

## Usage

In any Claude Code session:

```
/referral-program
```

## What it does

- Designs referral program mechanics (tracking, eligibility, qualification criteria) and three incentive structures with break-even math against your CAC
- Generates program tiers (Bronze/Silver/Gold), tooling comparison (ReferralHero, Rewardful, Viral Loops, DIY), A/B test plan, and legal compliance checklist
- Produces three email templates (launch announcement, customer referral invite, welcome to referee) and saves everything to `./referral-program-{date}.md`

## License

MIT
