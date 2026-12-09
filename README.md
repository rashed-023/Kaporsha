# Kaporsha + TryFit BD demo

Browse the Kaporsha collection with dedicated product detail pages, upload a shopper photo for TryFit BD, select a size, add it to the bag, and place a demo order.

## Configure the TryFit API

Edit `config.js` and set `tryfitApiBase` to the API root ending in `/api` and `tryfitSignInUrl` to the matching sign-in page:

    window.KAPORSHA_CONFIG = {
      tryfitApiBase: 'http://localhost:8000/api',
      tryfitSignInUrl: 'http://localhost:5173/#sign-in',
    };

For the local demo, leave the default value. The storefront sends API requests from the browser directly to TryFit.

Start the TryFit API:

    cd D:\Project\TryFit-BD\backend
    .\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000

Start TryFit's frontend in a second terminal, then sign in to a verified account at http://localhost:5173:

    cd D:\Project\TryFit-BD\frontend
    npm run dev

Serve Kaporsha from this folder:

    cd D:\Kaporsha\Kaporsha
    py -m http.server 5500

Open http://localhost:5500. Keep using localhost consistently. The backend allows localhost:5500 and 127.0.0.1:5500 by default. Sign in to TryFit at http://localhost:5173 in the same browser first. The storefront uses the TryFit session cookie, not an exposed API key. Closing the preview asks TryFit to delete the job files.

## Using a Vercel storefront with TryFit on your own computer

The Vercel storefront can call `http://localhost:8000/api` only from a browser running on the same computer as TryFit. Visitors on other computers would call their own `localhost`. Add the exact Vercel site origin to TryFit's `TRYFIT_CORS_ORIGINS` setting, and configure TryFit's session cookie for cross-site requests (`SameSite=None; Secure`). The current TryFit backend defaults to a local-only CORS allowlist and `SameSite=Lax`, so this integration needs those backend changes as well. In Chrome, grant the Vercel site local-network access if prompted. Browser privacy and local-network policies can still prevent this setup; use a publicly reachable HTTPS TryFit API for a reliable multi-device demo.

To use another API address, edit `config.js`, set `tryfitApiBase` to that HTTPS API URL ending in `/api` and `tryfitSignInUrl` to the sign-in page served by the matching TryFit deployment, then redeploy Kaporsha. Never put a secret or API key in this browser config file.

Real previews require CatVTON and its GPU environment configured in TryFit. The checkout saves a demo order in browser local storage only; it does not collect payment, send orders to a server, or arrange delivery.


