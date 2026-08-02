CERTIFICATE IMAGES — WHAT'S SHOWING NOW & WHAT YOU CAN ADD
=========================================================

WHAT ALREADY WORKS (no action needed)
-------------------------------------
FMVA, FPAP and Google Data Analytics already show a BADGE right now — these are
built-in SVG look-alikes stored in assets/img/badges/. So the certificates page
is NOT empty. AI for Finance and Power BI intentionally have no badge.

OPTIONAL — REPLACE THE BADGE WITH YOUR EXACT OFFICIAL BADGE
-----------------------------------------------------------
If you save your official badge PNG with the exact name below, it AUTOMATICALLY
replaces the built-in SVG (the PNG takes priority; if it's missing, the SVG shows).

  assets\img\badges\fmva.png                    -> official FMVA badge
  assets\img\badges\fpap.png                    -> official FPAP badge
  assets\img\badges\google-data-analytics.png   -> official Google Data Analytics badge

OPTIONAL — SHOW THE FULL CERTIFICATE ON THE DETAIL PAGE
-------------------------------------------------------
On each certificate's own page, the full certificate image appears BEFORE the
"Open the official certificate" button. Save the scans here to show them:

  assets\img\fmva-certificate.jpg   -> full FMVA certificate scan
  assets\img\fpap-certificate.jpg   -> full FPAP certificate scan

Until a scan is added, that page shows a short note + the official-link button
(never a broken image).

HOW TO SAVE A PASTED IMAGE
--------------------------
Right-click the image in chat > "Save image as" > browse to the folder above and
type the EXACT filename shown (including .png or .jpg). That's the only way the
image reaches the site — pasting it in chat alone does not create a file.

Notes:
- Filenames must match exactly, including the extension (.jpg vs .png).
- To add an image for a different certificate, set its "image:" (badge) or
  "certificate:" (full scan) field in assets/js/data.js.
