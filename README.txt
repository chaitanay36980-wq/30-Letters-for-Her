30 LETTERS — PASSWORD-PROTECTED DEPLOY PACKAGE

Deploy the repository to Netlify. Netlify publishes the static files in public/ and deploys the functions separately from netlify/functions/.

Set these environment variables:
AUTH_PASSWORD = a unique strong password for Noor and the admin editor
AUTH_SECRET = a long random secret (at least 32 random characters)

Redeploy after setting both. Set Project visibility to Public so the website shell is reachable, but the letters are served only by the authenticated server function.

Public URL: https://YOUR-SITE/
Editor: https://YOUR-SITE/admin.html

The letter archive is bundled inside the server function and is not exposed as a static JSON file. The protected function returns the letters only after a server-verified session cookie. Sessions last 12 hours. Admin editing requires the same password/session.

This is substantially more secure than a client-side password prompt, but still not a guarantee against screenshots, copying, or someone who already has an authenticated session.
