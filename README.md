# FitFlow – Personalised Fitness & Wellness Dashboard

## Project Brief

FitFlow is a personalised fitness and wellness web application built with ReactJS that demonstrates the principles of site personalisation by adapting its content, interface theme, and recommendations based on individual user preferences. The application guides new users through an intuitive onboarding flow where they provide their name, select a primary fitness goal (weight loss, muscle gain, flexibility, or general wellness), choose preferred content categories (workouts, nutrition, mindfulness, recovery, challenges, community), and pick a visual theme (dark or light mode). Based on these selections, the dashboard dynamically curates and displays relevant wellness content, greeting the user by name with time-of-day awareness, highlighting their chosen fitness focus, and filtering recommendations to match their interests — all persisted via localStorage so the experience is retained across sessions.

---

## Site Personalisation Report

### Purpose of Site Personalisation

The purpose of personalisation on the FitFlow platform is to reduce information overload and increase user engagement by presenting only the content that is most relevant to an individual's fitness goals and interests. Rather than showing every user the same generic wellness homepage, FitFlow tailors the experience so that a user focused on weight loss sees calorie-conscious meal guides and HIIT workouts, while a user interested in flexibility sees yoga flows and stretching challenges. This targeted approach increases the likelihood that users will interact with the content, return to the platform, and feel that the application truly understands and supports their personal wellness journey.

### Likely Users — Persona Outline

**Persona: Sarah, 28, Young Professional**

- **Background**: Works full-time in a corporate office, has limited free time during weekdays.
- **Tech comfort**: Highly comfortable with web applications and mobile-first design.
- **Fitness level**: Intermediate — she exercises 3–4 times a week but lacks structured guidance.
- **Motivation**: Wants to stay healthy and manage stress, but feels overwhelmed by the sheer volume of generic fitness content online.
- **Pain points**: Doesn't want to scroll through irrelevant content (e.g., bodybuilding routines when she's interested in flexibility and mindfulness). She values quick, curated recommendations that fit her lifestyle.

### User Goals — Assumption & Hypothesis

**Assumption**: Users like Sarah will engage more deeply with a fitness platform when the content displayed is directly aligned with their self-reported goals and interests, rather than presenting a one-size-fits-all content feed.

**Hypothesis**: If the web application asks users about their fitness goals and content preferences during onboarding and uses those responses to filter and personalise the dashboard, then users will spend more time interacting with the recommended content, perceive the platform as more valuable, and be more likely to return. Specifically, we hypothesise that personalised content recommendations will result in a higher click-through rate on content cards compared to a non-personalised version of the same platform.

### How the Example Works for the User

When Sarah first visits FitFlow, she is presented with a clean, step-by-step onboarding wizard:

1. **Name entry** — She enters her name so the dashboard can greet her personally.
2. **Goal selection** — She selects "General Wellness" as her primary fitness focus.
3. **Content interests** — She picks "Workouts", "Mindfulness", and "Nutrition" as the categories she cares about.
4. **Theme preference** — She chooses "Dark Mode" for comfortable evening browsing.

After completing onboarding, Sarah is taken to her personalised dashboard where she sees:

- A warm greeting: *"Good evening, Sarah 👋"* with a subtitle referencing her General Wellness goal.
- **Stats cards** showing how many personalised recommendations she has, how many categories she follows, and total available content for her goal.
- A **goal banner** highlighting her General Wellness focus with the ability to change it.
- **Filter chips** to narrow content by her selected categories (Workouts, Mindfulness, Nutrition).
- **Content cards** with curated recommendations like "Daily Movement Routine", "Stress Relief Breathing", and "Balanced Nutrition Blueprint" — all relevant to her goals.

If Sarah wants to update her preferences (e.g., she becomes interested in Recovery content too), she can open the **Preferences panel** from the avatar icon, adjust her selections, and the dashboard instantly re-personalises to reflect the changes. Her preferences persist in localStorage, so the next time she opens FitFlow, she sees her personalised experience immediately without re-onboarding.

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
```

The production files will be output to the `dist/` directory.

### Deployment to Bitbucket Pages
1. Run `npm run build`
2. Copy the contents of `dist/` to the root of your Bitbucket Pages repository
3. Push to the repository

---

## Tech Stack
- **ReactJS** (via Vite)
- **Vanilla CSS** with CSS custom properties for theming
- **localStorage** for preference persistence
- **No external dependencies** beyond React
