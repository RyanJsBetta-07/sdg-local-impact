# Dry Taps, Full Tankers

**Live site:** https://ryanjsbetta-07.github.io/sdg-local-impact/

## SDG and problem
**SDG 6, Clean water and sanitation.** Lampati Galli, Indrani Tole, Ward 13 (Kathmandu) was promised Melamchi tap water, but the taps are still dry. In my survey of 15 houses, every landlord reported 0 days and 0 hours of tap water, not enough water, and dependence on private water tankers.

## Who it helps
FILL IN: for example residents comparing tanker costs, and anyone who wants to see the real situation in Ward 13.

## Data
- 15 houses surveyed in person by me, 10 to 17 December 2026 (see `sources.md`).
- Tanker size comes from each landlord. Tanker price is calculated at Rs 350 per 1,000 litres, based on Rs 4,200 for 12,000 litres.

## Features
- Cards built from `data.json` with `fetch()`
- Search, tanker size filter and price sort, working together
- Summary panel calculated with `reduce`, updating with the search and filter
- Saved houses kept in `localStorage`
- Report form with JavaScript validation; new houses saved in `localStorage`
- Responsive layout (Flexbox and Grid), keyboard accessible

## Built with
HTML5, CSS3 and plain JavaScript only. No frameworks or libraries.

## Files
`index.html`, `style.css`, `script.js`, `data.json`, `sources.md`, `NETWORK.md`, `AI_LOG.md`, `lighthouse.png`

Shreyandra Singh, LC0003003389. Web Technology (BIT60124), Assignment 1.
