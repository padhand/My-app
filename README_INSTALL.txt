1. Upload files to server.
2. Add to <head>:
<link rel="manifest" href="./manifest.json">
<meta name="theme-color" content="#4f46e5">
<script>if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')</script>