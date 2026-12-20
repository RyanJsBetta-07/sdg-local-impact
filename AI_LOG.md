# AI_LOG.md

**Student:** Shreyandra Singh (LC0003003389)
**Project:** Dry Taps, Full Tankers (SDG 6, Lampati Galli, Indrani Tole, Ward 13)
**AI tool used:** Claude (Anthropic)

## 1. The 5 most important prompts and what I did with each answer

### Prompt 1: Choosing a topic
I asked Claude for realistic project topic ideas. While looking through them, I noticed a water supply problem in my own household and decided it would make a great topic, so I chose that instead.

### Prompt 2: What to record
I asked Claude for a list of everything I needed to gather for my water supply topic. It gave me a list of fields and survey questions, and I surveyed 15 houses in Lampati Galli myself. Every landlord said they got 0 days and 0 hours of tap water, so those fields could not be used for filtering or sorting. Claude suggested asking about tanker size and price instead. I collected the tanker size from each landlord, and the page calculates the price from the size.

### Prompt 3: Survey questions
I asked Claude for survey questions in English and Nepali. I used them as given to collect real data from 15 households in Lampati Galli, asking each landlord in person.

### Prompt 4: Building the page
I asked Claude to build the page using only HTML, CSS and plain JavaScript, with no libraries. I took the code, tested it, and changed details to suit my project. I wrote my own problem paragraph, added my own photos, arranged the file names and order, and uploaded everything to GitHub myself with Git. Problems I solved along the way:
- My first `git clone` failed because I had the wrong GitHub username, so I corrected it.
- I pasted my problem paragraph into the wrong place in `index.html`, leaving old tags behind, and fixed it by removing them.
- My Lighthouse screenshot saved as `lighthouse.png.png`, so Git could not find it, and I renamed it.

### Prompt 5: Publishing
I asked Claude how to publish my site with GitHub Pages and followed its steps: Settings > Pages, branch `main`, folder `/ (root)`. The site went live at https://ryanjsbetta-07.github.io/sdg-local-impact/. At first my address bar did not seem to show `https`, but I checked and confirmed that the site is on HTTPS. I then ran Lighthouse on the live site and got an Accessibility score of 100.

## 2. Where the AI was wrong or unhelpful

1. **Alt text.** Claude wrote alt text and captions for my three photos using only the filenames, because it could not see the pictures. I compared them with my actual photos and changed them to describe what is really in each one.
2. **Unneeded step.** After my first Lighthouse run, Claude told me to resize my photos and add image dimensions. I asked whether that was necessary, and it admitted the assignment only marks the Accessibility score, so I skipped the step and moved on to the required work.

## 3. One feature I changed myself

I changed the card layout for laptop screens from 3 columns to 2. In `style.css`, I edited `grid-template-columns: repeat(3, 1fr)` to `repeat(2, 1fr)` inside the `@media (min-width: 1000px)` query. I tested it on Live Server and committed it to Git. The cards are now larger and easier to read on a laptop, and phone and tablet layouts are unchanged.
