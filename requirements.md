# AURA-X Product Requirements

## Product intent

AURA-X is a personal goal-planning and learning workspace. Preserve the existing signed-in account experience and its goal creation, multi-week roadmap, daily tasks, attendance, task-specific resources and learning checks, Auri coaching/voice, settings, and responsive layouts. Do not replace working areas or change unrelated features when fixing a specific issue.

## Goal and task workflow

- Goals and roadmaps should reflect the user's stated objective, experience, time, constraints, start date, and duration. Explain each week and its tasks clearly, including a final partial week.
- Each task owns its completion state, reflection, evidence, actual-minutes entry, related resources, learning check, and Ask Auri context. Saved task data must remain scoped to the correct goal, task, and signed-in user.
- Attendance is date-specific and editable; unmarked days remain neutral, and future dates are not silently marked missed.

## Resources, checks, and Auri

- Search results must be real provider-returned links and relevant to the selected goal/task; do not fabricate sources or claim guaranteed relevance. Show honest partial, empty, and error states.
- Learning checks are tied to the selected topic/task and provide explanations. Scores indicate learning progress, not proof of real-world mastery.
- Auri should answer in the user's language, use the selected goal/task context, and claim an action only after the app confirms it. Voice capture is user-initiated; typed chat remains available. Mascot movement is user-controlled and must not follow pointer or page scrolling.

## Accurate dashboard reporting

- Dashboard summaries are derived from the signed-in user's saved records, and labels must distinguish counts, estimates, and self-reported values.
- **Time reported today** is the sum of `actualMinutes` reported on tasks marked complete today, using the browser's local calendar day. It is self-reported task time, not an automatic timer; missing entries count as zero and are not inferred from login time or task estimates.
- **Planned time** is an estimate only: sum `estimatedMinutes` for unfinished tasks scheduled today under active goals. Never present this as time already spent.
- Weekly completion bars use the browser's selected IANA timezone consistently for both the seven date labels and task completion timestamps.

## Data and release integrity

- Keep private records owner-scoped; do not reset, delete, or write to live user data during testing. Additive schema changes require reviewed migrations and isolated verification.
- Preserve existing AURA-X styling and unrelated behavior. Before a requested release, run focused regression tests, TypeScript checks, the full test suite, production build, and public health/route checks. Report only observed verification and confirm successful publication before calling the update live.
