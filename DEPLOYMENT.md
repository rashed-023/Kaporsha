# Deploying the Kaporsha demo

## Static storefront on Vercel

1. Import the Kaporsha repository into Vercel.
2. Use the repository root as the project root. It is a static HTML/CSS/JavaScript app; no build command is needed and the output directory is the root.
3. Deploy and open the generated Vercel URL.

The cart and demo orders use browser local storage. They are not shared between browsers and do not create real orders or payments.

## TryFit BD connection

The current storefront calls http://localhost:8000/api and links to the local TryFit sign-in UI. Those addresses work only on the computer running the storefront. A deployed Vercel site cannot call a visitor's or your computer's localhost.

To connect a Vercel deployment to a TryFit backend running on your PC:

1. Keep the TryFit API and its configured CatVTON/GPU runtime running on the PC.
2. Expose the API with a temporary Cloudflare Tunnel for a demo, or a stable tunnel hostname for a longer demonstration.
3. Add a Vercel Function as a same-origin proxy for the storefront's TryFit requests. The function should forward job creation, status, result and deletion requests to the tunnel and attach a merchant workspace API key.
4. Save the tunnel API origin and key in server-side Vercel environment variables. Do not use VITE_ for the API key and do not put the key in browser JavaScript.
5. Update the storefront API base to the same-origin proxy. Remove or replace the local TryFit sign-in link for the deployed flow.

Vercel Functions have request and response size limits. Compress person photos before proxying, or configure a supported larger request-body option. The inference itself runs asynchronously on TryFit; the storefront polls for job completion.

A tunnel exposes the local API while it is running. Stop it after the demo. For a production store, use an always-on backend host and implement server-side order storage, inventory, delivery and payment separately.
