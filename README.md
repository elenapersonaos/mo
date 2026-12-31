# Mo landing page review

This copy includes the combined Sections 1–10 and the existing remainder of the landing page. The cart runs locally in simulation mode. It does not collect payments or activate accounts.

Open preview.html for the full offline review. Edit src/ and run the following with Python 3.9 or newer.

```sh
python3 build.py --standalone
python3 build.py --check --standalone
node check.cjs
```

The script check.cjs uses mock DOM elements and verifies the section order, example data, several animation states, and all option combinations in cart review. It does not render a browser. Serve public/ locally to test the mobile and desktop layouts.

This is the frontend only. No server configuration or credentials are needed. For a GitHub handoff, compare against the repository before merging and review preview builds before deployment.
