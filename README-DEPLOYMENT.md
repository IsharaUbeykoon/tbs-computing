# TBS Faculty of Computing — Complete Website Package

This is the complete standalone Faculty of Computing microsite, not a patch. It includes the full landing page, responsive styling, navigation, hero slider, programme sections, interactive photo gallery, interactive research portfolio, FAQ, enquiry form and Google Apps Script lead backend.

## Structure
- `index.html` — complete page
- `assets/css/computing.css` — responsive design system and component styling
- `assets/js/computing.js` — navigation, hero slider, gallery, research filters/disclosures and lead form
- `assets/images/tbs-crest.webp` — TBS crest
- `assets/images/gallery/` — six supplied TBS event/workshop photographs, locally hosted
- `google-apps-script/Code.gs` — Google Sheets lead capture endpoint

## Preview locally
Open `index.html` in a browser, or run a local static server from this folder: `python -m http.server 8000`, then visit `http://localhost:8000`.

## Deploy website
Upload the entire folder contents to the approved website path, for example `/computing/`. Preserve the relative paths and directory names. Do not upload only `index.html`. Test all navigation, images, mobile layout and enquiry form after deployment.

## Connect Google Sheets
1. Create a dedicated Google Spreadsheet for Faculty of Computing enquiries.
2. Open Extensions → Apps Script and paste `google-apps-script/Code.gs`.
3. Set the spreadsheet ID in the script configuration and run the setup function.
4. Deploy as a Web App using the institution-approved access policy.
5. Copy the deployment URL into `CONFIG.endpoint` at the top of `assets/js/computing.js`.
6. Submit test leads and verify the spreadsheet rows and confirmation response.

Do not expose the spreadsheet ID, credentials, private keys or administrator access in frontend code. Restrict spreadsheet sharing to authorised staff. Review the Apps Script deployment access and institutional privacy requirements before launch.

## Research content integrity
All five research projects are explicitly marked **In Development**. The roadmap describes intended research gates, not verified completion percentages. Confirm each project's actual phase with its project lead before publishing more specific progress. Wildlife tracking requires appropriate animal-welfare and conservation permissions. Flood, underwater and propulsion experiments require specialist supervision and risk assessment. Spacecraft ion propulsion and atmospheric ionic-wind propulsion are different technologies.

## Before production
- Confirm programme names, award/qualification details, entry requirements, fees and schedules.
- Obtain appropriate consent for identifiable photographs, especially schoolchildren.
- Approve privacy wording, retention period and authorised lead handlers.
- Configure and test the Google Apps Script endpoint.
- Conduct accessibility, mobile, performance and security checks on the actual hosting environment.


## Visual review changes
- Removed the floating hero callout.
- Removed the research-wide development notice and separate warning banner; development labels remain on each project card and safety considerations remain in relevant expandable project details.
- Replaced learning illustrations with TBS-supplied event photographs.
- Replaced research gradient/symbol cards with real photographic reference imagery. Reference photographs are explicitly labelled and are not represented as TBS prototypes.
- Added click-to-expand photo viewing for learning and research images.
- Removed gallery thumbnail `scrollIntoView()` behaviour so auto-advancing the gallery cannot pull the page down.
