# Product Requirements Document (PRD)
# TalentSphere — AI-Powered Career Operating System

**Version:** 1.0 (Draft)
**Status:** Pre-development / Specification phase
**Design status:** Not a priority at this stage — functionality and logic come first. Use minimal, clean, functional UI only (plain components, no custom visual polish) unless told otherwise.

---

## 1. Product Summary

**Tagline:** TalentSphere is an AI-powered Career Operating System that helps students discover the right career, master the required skills, prove their abilities, and connect with employers through one intelligent platform.

**Problem:** Students don't know what course/career to pursue, don't get personalized guidance, can't objectively measure their skill level, and struggle to prove their readiness to recruiters. Existing platforms only solve one piece (LMS, job board, or interview prep) — never the full loop.

**Solution:** A single platform that takes a student from "I don't know what to do" → career discovery → personalized roadmap → learning → practice → proof of skill → job matching → recruiter interview → hire → continued growth, with AI adapting the plan at every step based on real performance data.

**Core differentiator — the Continuous AI Loop:** Every learning action (quiz, coding problem, project, interview, assignment) updates a live "Skill Graph." The roadmap is not static — it's regenerated continuously based on evidence of mastery, not self-reported progress.

---

## 2. Vision

Eliminate the gap between education and employment by giving every learner a personalized, adaptive, AI-driven career journey.

Instead of: *"What course should I take?"*
TalentSphere answers: *"Here's your personalized roadmap to become a Backend Developer in 8 months, based on your current skills."*

---

## 3. Primary User Roles

| Role | Core Jobs-To-Be-Done |
|---|---|
| **Student** | Learn → Practice → Build → Get Hired |
| **Recruiter / HR** | Find talent → Conduct interviews → Hire → Track hiring |
| **Admin** | Manage users, content, companies, analytics, platform settings |

---

## 4. Student Onboarding — Two Entry Paths

### Entry 1: Fresher (no resume / starting from zero)
System collects via guided questionnaire:
- Education level (1st/2nd/3rd/4th year, pre-12th, after-graduation)
  - If input is pre-12th → recommend only foundational/language learning; allow exploring job roles only if the student explicitly wants to
- Branch/stream
- Interests
- Personality type
- Logical thinking / aptitude signal
- Career goals
- Study hours available per day (1–6 hrs, selectable)
- Timeline to goal (3 / 6 / 9 / 12 months)
- Target companies (optional)

→ **AI Career Assessment** (scenario-based, not just MCQ) → **Suitable Career Role(s) suggested**

### Entry 2: Resume Upload (existing candidate)
Resume Upload → Resume Analysis → Skill Extraction → ATS Analysis → Skill Gap Detection → Roadmap generated

---

## 5. AI Career Discovery

Given the inputs above, the system recommends one or more suitable job roles from (non-exhaustive, extensible) list:

Backend Developer, Frontend Developer, Full Stack Developer, AI Engineer, Machine Learning Engineer, Data Scientist, Cybersecurity Analyst, Cloud Engineer, DevOps Engineer, UI/UX Designer, Product Manager, QA Engineer, Mobile Developer, Business Analyst, Data Analyst, Power BI Developer, Salesforce Developer, ServiceNow Developer, Robotics Engineer, Game Developer, Prompt Engineer, and more.

Role list must be stored as data (DB/config), not hardcoded, so new roles can be added without code changes.

---

## 6. Student Profile — Data Model (conceptual)

Persistent profile stores:
- Education details
- Skills (with mastery state — see Skill Graph)
- Interests
- Projects
- Coding profiles (linked accounts)
- Certificates
- Resume + resume-builder drafts
- Target companies
- Learning timeline
- Weak areas / strong areas
- Career goals

---

## 7. Dynamic Skill Graph

Each student has a personalized graph of skills. Per skill, the system tracks:
- Mastery level
- Confidence score
- Quiz performance
- Coding performance
- Projects completed using this skill
- Interview performance related to this skill
- Practice frequency
- Prerequisites (graph edges to other skills)
- Weakness level

This graph is the **single source of truth** that drives the roadmap, recommendations, and readiness score.

---

## 8. Knowledge Tracing

Every learning event automatically updates skill mastery in real time:

`Quiz → Coding Problem → Project → Interview → Assignment → Skill Mastery updated automatically`

No manual self-assessment — mastery is inferred from performance.

---

## 9. Personalized Roadmap Engine

**Inputs:** Current skills, Target role, Timeline, Study hours, Career goal, Target company
**Output:** Roadmap containing:
- Daily tasks
- Weekly tasks
- Monthly goals
- Milestones

Roadmap is **adaptive** — recalculated whenever the Skill Graph changes (see Section 12).

---

## 10. Learning Hub

Each skill node includes:
- Concept notes
- Documentation links
- Articles
- Book references
- Videos
- Cheat sheets
- Practice website links
- Hands-on exercises
- Mini assignments

---

## 11. AI Tutor

Distinct from a generic chatbot (explicitly NOT "just answer the question like ChatGPT"). Interaction flow per concept:

`Explains → Provides hints → Shows examples → Asks questions → Provides practice → Measures understanding`

The tutor should guide toward the answer, not hand it over.

---

## 12. Adaptive Learning Logic

- Poor performance on a topic → difficulty decreases, more foundational reinforcement is inserted.
- Strong performance → difficulty increases, roadmap accelerates/skips redundant material.
- Roadmap regenerates automatically in response to these signals (ties back to Section 9).

---

## 13. Skill Recommendation Engine

At any point, recommend **one "Next Best Skill"** (not a flooded list), based on:
- Current progress
- Weak skills
- Industry demand
- Prerequisite completion

---

## 14. Project Recommendation Engine

Per skill, recommend from tiers:
- Mini projects
- Intermediate projects
- Major projects
- Industry-style projects
- Open-source contribution ideas
- Hackathon ideas

Each project record includes: description, tech stack, folder structure, architecture overview, estimated time, difficulty, resume value.

---

## 15. Coding Practice Module

Role-specific practice covering:
- DSA
- SQL
- Programming languages
- Core CS subjects
- Aptitude
- Logical reasoning
- Company-specific OA (online assessment) question banks

---

## 16. Coding Profile Integrations

Connect and sync:
- GitHub
- LeetCode
- HackerRank
- GeeksforGeeks
- Codeforces

Track: problems solved, contest rating, contributions, repositories, commit streak.

---

## 17. Quiz Engine

Per topic, question types:
- MCQs
- Coding questions
- Scenario-based questions
- Debugging questions
- Case studies

Difficulty is adaptive (ties into Section 12).

---

## 18. Mock Interview Platform

Interview types supported:
- HR
- Technical
- Behavioral
- Coding
- System design
- Company-specific formats

### AI Interview Flow
`AI asks questions → Evaluates response → Scores → Provides feedback → Suggests improvements → Updates Skill Graph`

---

## 19. Resume Intelligence

- Resume Builder
- Resume Analyzer
- ATS Score calculator
- Resume Optimizer
- Resume Versioning (multiple tailored versions)
- Job Description comparison against resume
- Skill Gap output
- Resume improvement suggestions

---

## 20. Portfolio Builder

Auto-generates a public portfolio site from: projects, certificates, GitHub activity, skills, achievements, resume.

---

## 21. Career Readiness Engine

A single computed "Readiness Score" derived from:
Skill Graph state, projects, coding activity, resume quality, interview performance, communication signal, market demand for the role, quiz performance.

---

## 22. Job Match Engine

Pipeline: `Resume → Job Description → Projects → Skills → Interview score → Match % → Improvement suggestions`

---

## 23. AI Weekly Review

Automated weekly digest per student:
- Completed tasks
- Weak skills
- Missed goals
- Current readiness score
- Placement prediction
- Next week's plan

---

## 24. Career Timeline (visual/status tracker)

`Current position → Learning → Projects → Interview-ready → Placement-ready → Job → Promotion → Career growth`

---

## 25. Gamification

XP, Levels, Badges, Achievements, Leaderboards, Learning streaks, Coding streaks, Challenge points.

---

## 26. Peer Learning

Study groups, coding buddy matching, discussion forum, team projects, shared notes, peer reviews, group challenges.

---

## 27. Certificates

Skill certificates, micro-credentials, verified certificates, QR-code verification, LinkedIn sharing, digital badges.

---

## 28. Student Dashboard

Single view of: Career readiness, roadmap, skill graph, coding stats, projects, interview scores, achievements, weekly progress, recommendations.

---

## 29. Notifications

Daily goals, weekly review, quiz reminders, interview reminders, project reminders, job alerts, learning reminders.

---

## 30. Recruiter Portal

Recruiters can: create job posts, search students, filter candidates, view profiles, conduct interviews, send offers, reject candidates, track hiring pipeline.

### AI Candidate Ranking
Ranks students using: resume, skills, projects, coding activity, interview performance, communication, certificates, career readiness score.

### Recruiter Dashboard
Applications, hiring funnel, interview analytics, skill distribution, college-level analytics, hiring statistics.

### Recruiter Feedback Loop
Recruiter submits technical/communication feedback + suggestions → system automatically updates the student's roadmap, learning plan, and Skill Graph.

---

## 31. Admin Portal

Manage: users, recruiters, companies, courses, projects, roadmaps, certificates, reports, analytics, platform settings, content.

---

## 32. AI Agents (logical system architecture)

The platform should be modeled as a set of cooperating AI agents, not one monolithic prompt:

1. Career Discovery Agent
2. Resume Analysis Agent
3. Skill Graph Agent
4. Knowledge Tracing Agent
5. Adaptive Roadmap Agent
6. Learning Recommendation Agent
7. Tutor Agent
8. Project Recommendation Agent
9. Quiz Generation Agent
10. Interview Agent
11. Evaluation Agent
12. Mentor Agent
13. Job Matching Agent
14. Recruiter Matching Agent

Each agent should have a clearly scoped input/output contract so they can be built, tested, and improved independently.

---

## 33. The Continuous AI Loop (core system behavior)

This is the central mechanic that all modules feed into and read from:

```
Student Joins → Career Assessment → Role Recommendation → Personalized Roadmap
→ Learn → Practice → Quiz → Project → Coding → Mock Interview
→ Skill Graph Updated → Career Readiness Updated → Roadmap Adapted
→ Job Matching → Recruiter Interview → Recruiter Feedback
→ Skill Graph Updated Again → New Roadmap → Placement → Career Growth
```

**What makes TalentSphere unique:** most platforms stop at teaching OR job search. TalentSphere closes the loop: Learn → Measure → Improve → Prove → Get Hired → Grow. Every module in this PRD should be built with this loop in mind — data flows back into the Skill Graph, which flows back into the Roadmap.

---

## 34. Scope for V1 (suggested — confirm before building)

Given the size of the full vision, recommend building in phases rather than all at once:

- **Phase 1 (MVP core loop):** Student onboarding (both entry paths), Skill Graph, Roadmap Engine, Learning Hub, basic Quiz Engine, basic Dashboard.
- **Phase 2:** AI Tutor, Coding Practice + profile integrations, Project Recommendation Engine, Resume Intelligence.
- **Phase 3:** Mock Interview + AI Interview, Career Readiness Engine, Job Match Engine, Recruiter Portal.
- **Phase 4:** Gamification, Peer Learning, Certificates, Portfolio Builder, Admin Portal, AI Weekly Review, Notifications.

This phasing is a suggestion, not a hard rule — reprioritize as needed, but avoid trying to build all 30+ modules simultaneously.

---

## 35. Explicit Non-Goals (for now)

- Visual design polish / branding / custom illustration — **not a priority at this stage**. Use plain, functional UI components.
- No requirement yet for mobile native apps — web-first.
- No requirement yet for payment/monetization flows.

---

## 36. Open Questions (to resolve before/while building)

- Tech stack preference (frontend framework, backend, database, AI model provider)?
- Will the "AI Agents" be separate services/microservices or modules within one backend?
- Auth requirements (student/recruiter/admin roles, SSO?)
- Which coding-profile APIs are actually available/rate-limited (GitHub, LeetCode, Codeforces, etc.) and which will need scraping vs. official API?
- Data privacy/compliance requirements for storing student resumes and personal data?

---

## 37. Instructions for the AI Coding Agent (build efficiently)

When implementing this PRD, work in small, deliberate increments instead of generating everything at once:

- Build **one module/phase at a time** (see Section 34), fully working end-to-end, before starting the next.
- Reuse existing code/components instead of regenerating whole files for small changes — use targeted edits.
- Don't scaffold speculative infrastructure (extra services, unused config, placeholder pages) for features not yet being built.
- Ask a clarifying question before making a large architectural decision (see Section 36) instead of guessing and rebuilding later.
- Skip visual/design work unless explicitly asked — plain functional UI is fine for now.
- Prefer simple, working implementations over "enterprise-grade" abstractions until the product actually needs that scale.
- Summarize what was built after each step instead of re-explaining the whole PRD each time.

