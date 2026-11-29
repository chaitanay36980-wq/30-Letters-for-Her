30 LETTERS — PRIVATE EDITING DEPLOY PACKAGE

Deploy this folder to Netlify (drag folder contents into Netlify deploy or connect repo).
After deploy: Netlify site settings > Environment variables: set ADMIN_PASSWORD to a strong password.
Redeploy after adding variable.
Admin editor: https://YOUR-SITE/admin.html
Public gift: https://YOUR-SITE/

The public page has no editing controls. The separate admin page requires ADMIN_PASSWORD to save changes.
Netlify Blobs stores saved letters; first deploy may need Netlify Blobs provisioning.
The admin interface currently saves a 30-letter JSON array. Use the original letter array from the source page for first initialization if the GET endpoint has no stored data; see the first version of index.html source or request a seeded package.
