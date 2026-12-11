# SeatCheck — code-based version

The feature is a browser-only preview. `validate.js` handles raw form values and error messages, `logic.js` applies the availability rule, and `ui.js` renders the result with `textContent`. It has no server-side storage and no third-party dependencies.

From this directory, run the local page and test suite with Python 3 and Node.js:

```sh
python3 -m http.server 8000
# Open http://localhost:8000 in a browser
# In a second terminal, from sis-06/code:
node run-tests.mjs
```

Stop the server with Ctrl+C. The page does not write or reserve inventory.
