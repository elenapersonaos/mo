# Mo landing page for DoubleUp

This branch presents PersonaOS’s managed AI marketing service. Visitors can explore Canyon Air’s sample HVAC campaign with Mo and seven specialists or start a live setup call. The team discusses service pricing during the call. The dollar amounts in the campaign are examples of HVAC offers and ad results.

## Live setup calls

The header, **Set up your business now** button, agent chats and fixed **Start an AI setup call** button share the DoubleUp link in `SETUP_URL` in `build.py`. It opens the PersonaOS team room. If no one is available, DoubleUp shows the scheduling calendar.

Once the hero scrolls out of view, the fixed button stays at the bottom through the FAQ. An open demo hides it and offers its own call link. Both buttons share a pulsing glow and occasional shake. Their links stay in place while the visible buttons shake. Reduced motion disables both effects.

**Opening a setup link can ring a team member**, including from an offline preview. The automated checks inspect link destinations without placing a call. The sample conversations and animations run locally. This build leaves out the self-service checkout and add-ons.

The hero describes a free 15-minute live call. Visitors join with their microphones. Their cameras stay off until they turn them on. The page discloses audio recording and links to the PersonaOS terms and privacy policy. The calendar for scheduled calls has its own slot length and camera settings.

## Preview and build

Edit the templates, styles, scripts and assets in `src/`. Run these commands from the repository root with Python 3.9+ and Node.js.

```sh
python3 build.py --standalone
python3 build.py --check --standalone
node check.cjs
```

Serve `public/` for the hosted version. For an offline preview, open `preview.html` or `Mo-Full-Preview.html`. Both contain the same embedded assets. The checks verify the generated files, four setup links, call details, policy links and eight campaign examples.

## Edit the demo

Mo’s three goal buttons switch between local sample plans for a café, a cleaning business and Canyon Air. Match each button’s `data-goal` with its `data-plan` in `src/sections/agents.html`. Each plan has four weeks. The buttons do not collect or send any information. The full conversation uses Canyon Air’s appointment goal.

The Ads section walks through Create, Launch and Optimize. Match each `data-ad` with a `data-ad-panel` and each `data-format` with a `data-format-panel` in `src/sections/agents.html`. Create cycles through Image, Video, Slideshow and Search in tab order. Picking a format keeps it selected. Tap Create to restart the automatic sequence. Launch and Optimize show how a sample campaign runs on Facebook and Instagram. The examples are local and never launch ads.

The 12-second silent reel in `src/assets/campaign/summer-spots.mp4` contains three four-second ads in picker order. The selfie uses a fictional AI-generated presenter. The other two scenes are an original 3D clay-style house and a hand-drawn cartoon. The headlines and offer are HTML overlays. Keep the clip order and duration aligned with `spotLength` and the buttons in `src/sections/agents.html`.

The three Canyon Air designs combine original AI-generated photography and text layers rendered by `src/scripts/art.js`. The Ads and Data agents share the artwork, spend and bookings in `src/scripts/samples.js`. Edit the timelines in `src/scripts/ad-studio.js` and the layout in `src/styles/ad-studio.css`. The shared scene clock pauses when the card leaves view or a dialog opens. Reduced motion shows the finished frame unless the visitor chooses Play.

The scrolling sections between the hero and the FAQ live in `src/sections/agents.html` and `src/styles/agents.css`. They follow Mo’s plan in order. Each `data-portrait` reuses the hero character and its `data-agent-demo` button opens the corresponding sample conversation. Keep the example copy in sync with the campaign in `src/scripts/samples.js` and `src/scripts/conversation.js`.

The animation uses `src/scripts/team.js`, `src/sections/team.html` and `src/styles/handoffs.css`. A subtle line connects Mo to each specialist in turn. Tapping a character opens its example conversation. The animation pauses when a dialog is open or the team is out of view and stays still when visitors request reduced motion.

The interactive conversations use `src/scripts/conversation.js`.
