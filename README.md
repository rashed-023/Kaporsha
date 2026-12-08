# Kaporsha + TryFit BD local demo

Browse nine Kaporsha garments with dedicated product detail pages, upload a shopper photo for TryFit BD, select a size, add it to the bag, and place a demo order.

Start the TryFit API:

    cd D:\Project\TryFit-BD\backend
    .\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000

Start TryFit's frontend in a second terminal, then sign in to a verified account at http://localhost:5173:

    cd D:\Project\TryFit-BD\frontend
    npm run dev

Serve Kaporsha from this folder:

    cd D:\Kaporsha\Kaporsha
    py -m http.server 5500

Open http://localhost:5500. Keep using localhost consistently. The backend allows localhost:5500 and 127.0.0.1:5500 by default. The storefront uses the TryFit session cookie, not an exposed API key. Closing the preview asks TryFit to delete the job files.

Real previews require CatVTON and its GPU environment configured in TryFit. The checkout saves a demo order in browser local storage only; it does not collect payment, send orders to a server, or arrange delivery. A Vercel deployment needs a server-side API proxy and an HTTPS tunnel to the local API.


