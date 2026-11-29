# AVENOR — CSCI 1170 Assignment 2

AVENOR is a cybersecurity and digital-intelligence API library. It helps visitors discover APIs related to cybersecurity, networking and cloud security, search the directory, filter by category, and save APIs to a shortlist.

## Project files

| File or folder | Purpose |
|---|---|
| `index.html` | AVENOR homepage with the introduction, category links and featured APIs. |
| `shop.html` | API Library page with search, sorting, category filters, API cards, Load More and the shortlist. |
| `css/styles.css` | Mobile-first styles and the light and dark colour themes. |
| `js/script.js` | Mobile navigation, theme toggle, API search, category filtering, sorting and Load More. |
| `js/bag.js` | Supplied bag functionality. This file is used as provided and has not been changed. |
| `data/free-api-library.js` | The seven API entries shown in the library. |
| `images/` | Image files used for the homepage and API cards. Add the image files listed in `images/README.txt`. |
| `brand-guide.md` | AVENOR's visual identity and mood-board notes. |
| `brand/` | Mood-board image folder. |
| `A2-Wireframes.pdf` | Six phone, tablet and desktop wireframes for the two pages.made with figma tool. |

## How my layout changes

The layout is mobile-first. The default CSS is for a phone, the tablet layout starts at 700px, and the desktop layout starts at 1200px.

**Phone:** The navigation uses a Menu button that opens and closes the links. The homepage hero is stacked, with the text above the image. Category cards, featured APIs and API Library cards use one column. The category filters and shortlist items are stacked vertically. This keeps the content readable on a narrow screen without sideways scrolling.

**Tablet:** The navigation becomes a horizontal row and the homepage hero places the text and image side by side. The homepage category cards and featured APIs use three columns. In the API Library, the category filters are displayed horizontally and the API cards use two columns. Shortlist items are displayed horizontally when there is enough room.

**Laptop or desktop:** The API Library uses a 220px category sidebar on the left and the API listings on the right. Search and sorting sit on the same row above the listings, and API cards use three columns. The Load More button appears below the cards, followed by the shortlist. The homepage keeps its side-by-side hero and three-column category and featured API sections.

## Wireframes

The project includes `A2-Wireframes.pdf`, with phone, tablet and desktop wireframes for the homepage and API Library.I made this with figma tool. 

## Using bag.js

`js/bag.js` is the supplied AI-generated file and has not been changed. The API cards call `addToBag(item, 1)` when a visitor selects **Add to Bag**. `bag.js` updates the `#bag-contents` area and provides the remove buttons and total. The page loads `data/free-api-library.js`, then `js/bag.js`, then `js/script.js`, all with `defer`.

## Validating the pages

Use the W3C validators to check the pages before submission:

- HTML: https://validator.w3.org/
- CSS: https://jigsaw.w3.org/css-validator/

The website should also be opened and checked at phone, tablet and desktop widths. Test the navigation, theme button, category links, search, sorting, Load More and shortlist controls.

## Image credits

The table below records the image filenames used or planned for AVENOR. The supplied project folder did not include the actual image files or their original download/generation records. For that reason, the background-image source is marked as needing confirmation rather than claiming an unverified creator or licence. The API links point to the official service websites as source references; they do not establish the exact download location or grant logo reuse rights. Confirm the actual source and licence for each image before submitting.

| Image file | Source / credit | Licence / rights |
|---|---|---|
| `avenor-architecture.png` | AI generated with my instarctions. 
| `avenor-geometry.png` | AI generated with my instarctions. 
| `avenor-network.png` | AI generated with my instarctions. 
| `virustotal.png` | VirusTotal official website: https://www.virustotal.com/ | VirusTotal name and logo are trademarks/brand assets of their owner. No separate reuse licence was supplied. |
| `abuseipdb.png` | AbuseIPDB official website: https://www.abuseipdb.com/ | AbuseIPDB name and logo are brand assets of their owner. No separate reuse licence was supplied. |
| `urlhaus.png` | URLhaus official website: https://urlhaus.abuse.ch/ | URLhaus name and logo are brand assets of their owner. No separate reuse licence was supplied. |
| `shodan.png` | Shodan official website: https://www.shodan.io/ | Shodan name and logo are trademarks/brand assets of their owner. No separate reuse licence was supplied. |
| `ripestat.png` | RIPEstat official website: https://stat.ripe.net/ | RIPEstat/RIPE NCC brand assets remain the property of their owner. No separate reuse licence was supplied. |
| `google-dns.png` | Google Public DNS official website: https://developers.google.com/speed/public-dns | Google name and logo are trademarks of Google. No separate reuse licence was supplied. |
| `cloudflare.png` | Cloudflare official website: https://www.cloudflare.com/ | Cloudflare name and logo are trademarks/brand assets of their owner. No separate reuse licence was supplied. |


## Use of generative AI

I used Microsoft Copilot to explore one or two early ideas for AVENOR's visual direction and content. I reviewed the suggestions and chose which ideas to adapt for the project. I also used AI assistance during development to discuss and check parts of the code where I was stuck due to silly mistakes. 

## Credits for the starter code

`js/bag.js` and the data file were supplied as AI-generated starter material for the assignment. The `js/bag.js` file is kept unchanged.
