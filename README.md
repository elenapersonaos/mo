# Mo landing page

The landing page introduces Canyon Air’s four-week HVAC campaign and ends with frequently asked questions. The eight characters open connected sample chats. Visitors can start with Mo’s plan or choose a specialist. Closing the chat resets progress. **Talk to a rep** is a placeholder until a contact destination is available. The team animation loops automatically, pauses while a dialog is open or the team is out of view, and stays still with reduced motion enabled. The watch button plays a full-screen MP4. The $27 checkout is a local simulation and cannot collect payments or activate accounts.

The hero shows a sample Canyon Air campaign. Mo sends an assignment, the specialist works, then Mo receives the finished example. Mo types each message before handing off the work. He starts with next month’s ads, compares bookings and tries another version of the winner. The rest of the loop keeps related tasks together, including drafting replies, helping customers book after hours and writing a local search title. In the script, a vertical bar marks a deliberate line break in the speech bubble. The schedule and motion are in `src/scripts/team.js`, the example cards and routes are in `src/sections/team.html`, and `src/styles/handoffs.css` styles the results. The scene uses local examples and makes no account requests.

## Preview and build

Open `preview.html` for an offline review, or serve `public/` for a version that loads the video on demand. The repository's `index.html` redirects to `Mo-Full-Preview.html`.

Edit `src/`, then run these commands from the repository root with Python 3.9+ and Node.js.

```sh
python3 build.py --standalone
python3 build.py --check --standalone
node check.cjs
```

The standalone build refreshes both HTML copies and embeds their assets. The checks verify the generated files, hero controls, video reference, sample content and the $27 checkout, and all combinations of post-purchase offers.

## Checkout preview

Every **Get Mo** button starts a new $27 pass preview. The simulated purchase opens the dedicated **Competitor research** page. To preview it directly, open `preview.html#competitor-research` or append `#competitor-research` to the served page URL.

The example compares three fictional AC companies and shows how a question about membership becomes an ad headline. The animation plays once. The controls pause, replay or select a particular step. With reduced motion enabled the page opens on the finished headline.

Accepting research adds $17 once. **No thanks** leaves the $27 pass unchanged. Both paths continue to the existing credit and workflow options. Skipping those options keeps the research decision. The receipt itemizes the pass and any accepted extras.

This simulation runs entirely in the browser. Before taking real orders, require a verified base payment before showing offers, record each accepted charge once on the server, and generate the receipt from those records. A preview URL is never proof of payment.

## Replace the demo

Replace `src/assets/agent-demo.mp4` with the finished MP4. Update the duration, accessible label and datetime on the watch button’s `<time>` in `src/landing.html`, then rebuild. The current clip is a silent portrait recording of all eight sample conversations. A portrait H.264 video with fast start works well on phones. The player preserves the full frame for other aspect ratios.

For a browser check, tap **Watch all 8 agents**, seek, close it, and reopen to verify playback starts from the beginning. Tap Mo to see his plan and open a specialist's assignment. Check both chat platforms and the order preview.
