FitFlow - Customised Wellness and Fitness Dashboard.

Project Brief

The FitFlow is an individualised fitness and wellness web-based application created using ReactJS, illustrating the concept of site personalisation by modifying the content, interactive theme, and suggestions of an activity about the user interests. The app takes new users through a user-friendly onboarding process during which they will enter their name, a primary fitness goal (weight loss, muscle gain, flexibility, or general wellness), desired content types (workouts, nutrition, mindfulness, recovery, challenges, community), and a visual theme (dark mode or light mode). Through these selections, the dashboard will dynamically curate and showcase the content that brings about the relevant wellness content, greeting the user by name with awareness of the time of day, emphasizing the chosen focus of the fitness, and filtering recommendations to their preferences, which are all maintained through localStorage to ensure that the experience is maintained across sessions.

Site Personalisement Report.

Site Personalisation Purpose.

Personalisation in the FitFlow platform is meant to decrease the amount of information presented and enhance user engagement by only showing the content that is most relevant in regards to what a person wants to achieve in terms of fitness. Instead of displaying the same generic wellness page to all of the users, FitFlow customizes it to appear to a user interested in losing weight, showing calorie-friendly meal plans and HIIT workouts; or to a user interested in flexibility, using yoga classes and stretching challenges. This specific strategy will raise the chances of users engaging with the content, revisiting the site, and believing that the application really cares about and helps them on their own personal wellness path.

Probably users Persona description.

Persona: Sarah 28, Young Professional.

Background: Works full-time in the corporate office and has very little free time during the weekdays.
Technological comfort:Very comfortable with web-based and mobile-first design.
Level of fitness: Intermediate- she does exercises 3-4 times a week but is not guided.
Motivation: Desires to remain healthy and overcome stressful situations, yet gets overwhelmed because of the vast amount of generic fitness information on the internet.
Pain points: Unwilling to scroll through irrelevant material (e.g. bodybuilding workouts when she cares about flexibility and mindfulness). She appreciates fast and edited suggestions that suit her lifestyle.

User Goals Assumption Hypothesis.

Hypothesis: When the content shown on the platform appeals to users (i.e. Sarah) directly in relation to their self-reported objectives and interests, versus displaying a single content feed, users will become more engaged with the platform.

Hypothesis: In case the web application prompts users about their fitness objectives and content preferences in the onboarding and applies them to filter and personalise the dashboard, then users will engage more with the recommended content, feel that the platform is of greater value, and are more likely to come back. In particular, we suggest that the personalised content recommendations will lead to an increase in the rate of the clicks on the content cards in comparison to the non-personalised variant of the same platform.

The example is demonstrated to the user, working how.

Upon her initial visit to FitFlow, Sarah is welcomed by an onboarding wizard that is presented in a clean and step by step:

Name entry - She sends her name to her dashboard so that the dashboard welcomes her personally.
Goal selection - She picks a goal of General Wellness as her major focus of fitness.
Content interests -- She chooses Workouts, Mindfulness and Nutrition as the interests that she is interested in.
Theme-- She uses Dark Mode in order to have a comfortable evening browsing.

Sarah is then redirected to her personalised dashboard within which she can view:

The introductory greeting: Good evening, Sarah with a subtitle calling her General Wellness goal.
Stat cards that indicate the number of personalised recommendations she has, the number of categories she follows and the number of content she can access towards her objective.
The goal banner with the focus of her General Wellness and the possibility of altering it.
Filter chips to reduce the content to her chosen categories (Workouts, Mindfulness, Nutrition).
Pre-selected suggestions such as "Daily Movement Routine" or "Stress Relief Breathing" or "Balanced Nutrition Blueprint" - all these are pertinent to her intentions.

Should Sarah change her preferences (e.g. get interested in Recovery content as well), she can use the Preferences panel through the avatar icon, further customise her preferences and the dashboard personalises immediately to her requests. Her preferences are stored in localStorage and the following time she opens FitFlow, she is greeted with her own personalised experience without the need to re-onboard.

Getting Started

Prerequisites
Node.js (v18+)
npm

Development
npm install
npm run dev

Production Build
npm run build

The output of the production files will be to the dist/ directory.

Bitbucket Pages Deployment.
Run npm run build
Clone the files in dist/ to the top of your Bitbucket Pages site.
Push to the repository

Tech Stack
ReactJS (via Vite)
CSS custom properties to theme Vanilla CSS.
preference persistence (localStorage).
None of the external dependencies except React.