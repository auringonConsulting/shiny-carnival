# Auringon — multi-page site

Built July 16, 2026 from the single-file index.html. Same design, same copy
(including the voice-guide fixes), split into real pages.

## What's here

    /                                          Home (doors, example of the work)
    /about/                                    About
    /engagements/                              How I work  (#programs, #shapes anchors)
    /offerings/                                Redirect stub → /engagements/
    /journal/                                  The Urbanist Operator
    /journal/four-ways-urban-work-fails/       Post, July 2026
    /journal/container-moves/                  Post, June 2026
    /journal/the-working-layer/                Post, May 2026
    /work/building-a-product-practice/         TLC case study
    /work/shipping-a-new-service-line/         Bandwagon case study
    /work/growing-an-account-from-the-inside/  Ad Hoc case study
    /assets/site.css, /assets/site.js          Shared styles and behavior
    /assets/call-wash.js                       The small watercolor wash behind "Book a call" in the menu
    /404.html, /robots.txt, /sitemap.xml, /.nojekyll

## Deploying to GitHub Pages

1. Replace the repo contents with these files. Keep your existing CNAME file —
   this bundle deliberately doesn't include one.
2. favicon.svg and og-image-2.jpg aren't in this bundle (they weren't in the
   source file); keep the copies already in the repo.
3. After deploy, spot-check /about/, one journal post, and one work page.

## What changed under the hood

- Every page has its own title, description, canonical, Open Graph and Twitter
  tags (identical to each other, per the voice guide), and page-appropriate
  JSON-LD: ProfessionalService and Person on Home, the offer catalog on
  Offerings, Blog on the Journal, BlogPosting on posts, Article on case studies.
- Google Analytics (G-P9ZN3YW9J8) is on every page. Beyond page views, four
  events are named: door_open (with door), email_click, book_call_click,
  subscribe.
- Old deep links still work: the single-file site used #hashes (#about,
  #post-container-moves, …); the homepage now redirects those to the new URLs.
- The subscribe form returns to /journal/?subscribed=1.
- Nav grew to Home · Offerings · Journal · About, with aria-current on the
  active page.

## Worth doing next (not code)

- Add the property to Google Search Console and submit /sitemap.xml.
- When a new journal post ships: add its page under /journal/<slug>/, add it to
  the Journal index and the sitemap, and set its datePublished in the JSON-LD.

## December 18, 2026 revision

One definition and two kinds of work. The site now says what I do once, on
the home page, and routes each visitor from there: government programs (for
agencies and the consulting firms that work for them) and startups and
nonprofits. The menu's "Engagements" is "How I work" (same address,
/engagements/), and every page has "Book a call" in the menu, set in the
headline serif on a small watercolor wash (see "Book a call wash" below).
"Home" is no longer a menu item, since the logo already links to the home
page. The menu is How I work, Work, About, Book a call.

Book a call wash (December 19, 2026). The menu's "Book a call" sits on a
small watercolor wash in the intro paint's terracotta, brown and sand with a
sun-colored wash in the middle. assets/call-wash.js paints it on a canvas
behind the words; the styles are the "Book a call" block in assets/site.css,
above the intro block. It replaces the outlined pill and the orange
hand-drawn button, whose styles are gone. hero.js and paint.js are untouched.
How it behaves:
  - It paints a full picture about once every 0.8 seconds and blends from one
    to the next in between, so the edges wander without the cost of painting
    every frame. Nothing pulses; the edge moves about a pixel a second.
  - It runs only while the link is on screen and the tab is visible. On a
    phone nothing is built until the menu is opened.
  - In the phone menu every word starts on the same left edge, 20px in from
    the logo's edge, so the paint has room and sits clear of the screen edge.
  - Reduced motion gets one still picture.
  - First page of a visit: it soaks in over 1.7 seconds (pale wet edge first,
    pigment after, the darker rim last). On the home page it waits for the
    intro to finish. Later pages in the same visit: a short fade.
  - Pointer or keyboard focus: the sun wash warms and the paint spreads a
    little. Keyboard focus also shows a 2px ink outline.
  - Before the sun wash goes down it lifts the darker pigment from under it,
    so the words keep at least 4.5:1 against the paint (measured under the
    letters over two minutes: 5.4:1 at rest, 4.6:1 on hover).
  - The link has a fixed width, so the other menu words do not move when the
    serif font loads. The canvas never reaches past the edge of the screen.
  - The link itself is unchanged (same calendar address, new tab), so
    site.js still counts it as book_call_click.
Settings are named at the top of call-wash.js (WASHES, FLOW, SURGE, MOTTLE,
LIFT, SOAK, HOVER, WARM, STEP, FPS). Not tested in Safari or on a real phone.
Changed: every page with the menu (one script tag), /assets/site.css,
/assets/call-wash.js (new), /README.md.

404 menu (December 19, 2026). The 404 page's menu had only "About" and
"Book a call". It now has the same four items as every other page (How I
work, Work, About, Book a call), with none marked as the current page.
Nothing else on the page changed. Changed: /404.html.

About, "Where I've worked" (December 19, 2026). The "Four seats, one job"
section is replaced by "Where I've worked" (side label "Background"), with
the owner's copy used as written. Three rows in the same pattern as the
steps on How I work: the drawing, the title and the organization on the
left, the text and links on the right, one column on phones. The
government, vendor and startup drawings are kept; the standards drawing
and card are gone, and that work now sits in the government row. The page
descriptions (description, og:description, twitter:description) no longer
end with "Four seats, one job." The old seat styles (.seat, .seats-grid,
.seat-card) are removed from site.css; the new rows reuse .mode-block with
a small .bg-row block. Older entries below still say "Four seats" because
they record what the page said at the time. Changed: /about/index.html,
/assets/site.css.

Home, sentence under the headline (December 19, 2026). Now reads "Auringon
is the consulting practice of Jonathan Internicola. I build the team, the
process, and the systems you're missing, then make sure they run after I
leave." The home page's description, og:description, twitter:description and
the practice entry in its structured data carried an older wording of the
same sentence; they now use the new one, followed by the unchanged "For
government agencies, consulting firms, startups, and nonprofits." No change
to hero.js, and the hero text sits in the same place at every width
checked. (A longer ending, "make sure they keep running after I leave",
added a line on 360px phones and ran the text into the audience links, so
the shorter one is used.) Changed: /index.html.

Home: the three audience cards and "Three ways to work with me" are replaced
by "What I do", a three-paragraph definition and two cards. The government
card links to the government agencies and consulting firms pages. The startup
card links to the startups and nonprofits page and to Read, Build, Turn on
How I work. The cards are not links themselves, so they have no pointer or
hover lift. One link under them goes to How I work. The line under the hero
reads "For government, consulting firms, and startups", and is hidden on
phones narrower than 360px, where it ran into the paragraph above it. New meta
descriptions.

How I work (/engagements/): a rewritten opening with two jump links, a new
"How I work on government programs" section (#programs) with four steps and
four new drawings (Discovery, Operating model, Vendor oversight, Launch
readiness). All four move on hover the way Read, Build, Turn do: the dashes
of the outline in Discovery travel round it, the top stone lifts and sets
down in Operating model and Vendor oversight, and the three stones in Launch
readiness step in turn. Still for visitors who ask for reduced motion.
Read, Build, Turn are retitled "How I work with startups and
nonprofits". Each government step says what it produces, and the four end
with the accessible rides story. Under Build, the story link is now the
support story. Anchors #shapes, #read, #build and #turn are kept. Each half
ends with links to its audience pages. The offer list in the structured data
covers both halves.

Audience pages: titles are now "For government agencies", "For consulting
firms" and "For startups and nonprofits"; "For funders" keeps its name, and
the addresses are unchanged. Government and consulting firms show the same four
steps, with the drawings, in the layout the startup page uses for Read,
Build, Turn. Government: the build work sits under Operating model, Launch
readiness covers preparing and training staff, and the "You get" sentences
are no longer italic. Consulting firms: "How this works" and "What I do on your team"
are one section, and the background paragraph opens "Selected experience".
Startups and nonprofits: the call-about list is in full sentences.

Case studies: a "This kind of work" block links each story to its audience
page and to How I work, and the closing heading is "If you'd rather just
talk." The van-share story keeps its December 16 Result text.

Styles: one block added to assets/site.css, just above the homepage intro
styles (the menu button, the two-card grid and the links inside the cards).
It sits there because the intro build tool rewrites everything after that
point. No animation file changed.
Analytics: door_open now fires on the four audience links in the home page
cards, with the link's address as door. Sitemap lastmod bumped for every
page, since the menu changed on all of them.

Changed: every HTML page, /assets/site.css, /assets/site.js, /sitemap.xml,
/README.md.

## December 16, 2026 revision (5)

Leftover lines brought in line with revision (4). Government: the
structured-data description, the Fleet example heading ("commute payment
cards and apps"), and the procurement Services line, which now includes
vendor oversight and launch readiness. Consultancies: the structured-data
description lists vendor oversight. Home: the accessible rides example uses
the same text as the government page and the one-page statement, including
the monthly trips figure (6,803 in June 2018, 139,083 in June 2019, from
TLC's 2019 FHV accessibility report). Founders: the van-share
example names Bandwagon and Transdev, as the case study does.

Case study "Shipping a new service line": new text under "Result".

Changed: /, /for/government/, /for/consultancies/, /for/founders/,
/work/shipping-a-new-service-line/, /README.md.

## December 16, 2026 revision (4)

Text aligned with the one-page statement. The government and consultancies
pages, and their two cards on the home page, now describe the work as
sitting between approval and operation: defining how a program will run,
overseeing the vendors that build it, and preparing staff to operate it.

Government: new last sentence in the opening paragraph, a vendor sentence in
"Stand it up", "What I know best" renamed "Domain expertise" with five
fields, new text for the accessible rides and Fleet examples, new meta
descriptions. Consultancies: new opening paragraph, "What I do on your team"
now lists Discovery, Operating model, Vendor oversight, Launch readiness,
and Project startup, new text for three "Selected experience" entries plus a
new Bandwagon and Transdev entry, new Services, Roles, and Domain lines, new
meta descriptions. Founders: the government-customer section ends with
"prepare the agency for launch."

Changed: /, /for/government/, /for/consultancies/, /for/founders/,
/README.md.

## December 16, 2026 revision (3)

Consultancies: the sentences that explained subcontracting are gone (the end
of the opening paragraph, the first sentence of "How this works", and the
closing line about proposals). "A policy the client has to put into
practice" is the first item in the call-about list. Home: the consultancies
card no longer says "The account stays yours."

Case studies: the three opener labels are now "Starting point", "What I
built", and "Result" on all five, and the text under them names the
organization, the specific thing, and a number or outcome where the case
study has one.

Changed: /, /for/consultancies/, all five /work/ case studies,
/sitemap.xml, /README.md.

## December 16, 2026 revision (2)

Consultancies: capture wording removed. "delivery and capture teams" is now
"delivery teams", the Ad Hoc entry is "Delivery: inside a govtech firm" with
new text, "For your capture team" is now "For your proposal", and the meta
descriptions are shorter. Home: the Read, Build, Turn intro says "founders"
only. Government: new structured-data description. The Fleet lines on
Government and Consultancies now say "used it to change how employees get
to work". Site-wide: no em dashes
in page titles or screen-reader labels. The home title uses a middle dot,
and the logo label is "Auringon, home".

Changed: /, /for/consultancies/, /for/government/, the logo label on every
page, /README.md.

## December 16, 2026 revision

Three audiences instead of four: founders, government, and consultancies.
Funders is now a section on the founders page. /for/funders/ stays live and
in the sitemap, linked from the founders page and the Engagements page.
Text and links, plus one layout fix: the "Who I work with" row in site.css is
now three columns (one column on phones). No change to hero.js or paint.js.

Home: meta descriptions, the hero line, and "Who I work with" list three
audiences. The funders card is gone, and the government and consultancies
cards are reworded around transportation programs.

Engagements: one line under "How I work with founders and funders" links to
/for/funders/.

Founders: "The government customer" added to the call-about list. New
sections "If your customer is a government agency" and "If you fund the
team".

Government: new opening paragraph, "A vendor you just picked" in the
call-about list, no durations under the phases, vendor requirements in the
Design phase, new sections "What I know best" and a Fleet example, new meta
descriptions.

Consultancies: new opening paragraph and call-about list, recovery removed
from "How this works", the offers section is now "What I do on your team"
with no durations, a Fleet entry in Selected experience, trimmed services
and domain lines, "which project" in the first call, new meta descriptions
and structured-data description.

Changed: /, /engagements/, /for/founders/, /for/government/,
/for/consultancies/, /assets/site.css, /sitemap.xml, /README.md.

## November 22, 2026 revision (8)

Home intro animation tightened. Same sequence, shorter gaps: "to operation."
now follows "From intent" after 0.8s instead of 1.65s, the stones start
filling at 1.6s instead of 2.25s, and the paragraph under the headline is
readable by about 3.5s instead of 5s. The watercolor wash starts drying at
1.6s (was 2.4s) and takes 2.8s (was 3.6s). Timings live in assets/site.css
(.hero rules), assets/site.js (the wash-dried timer), and the --td values on
the hero stones in index.html.

Changed: /, /assets/site.css, /assets/site.js, /README.md.

## November 22, 2026 revision (7)

From Jonathan's notes. Home: the hero subline now carries the civic and urban
positioning ("I'm an urban planner who has spent a decade running operations
and product in civic and urban technology"), and the line under "When to bring
me in" no longer repeats the heading. "Product team" is "product practice" on
Engagements and Founders. Founders: "What most founders come for" cut.
Funders: "The pattern" and the last sentence of "How this works" reworded so
they don't imply portfolio experience. Government: the "bigger than one
person" line now uses the same type size as the phases above it.

About, Four seats: rewritten in a more modest register ("We rebuilt the
operation", "helped turn early ideas into", "redesigning old processes so they
weren't simply copied into the new systems"). The "arrive, build, leave" line
is now "come in, build what's missing, and hand it over once it runs", on
About (meta too) and Work.

Changed: /, /about/, /engagements/, /for/founders/, /for/funders/,
/for/government/, /work/, /README.md.

## November 22, 2026 revision (6)

Third voice pass, on the pages the first two left alone. The goal throughout:
a reader should get what I do without translating house vocabulary.

Accuracy: "Four ways urban work fails" no longer claims first-hand foundation
experience ("I've seen it at foundations", "the ones I get called in on",
"foundation" in the list of places). The Bandwagon case says the pilot was
"kept outside" fare-collection licensing, not that we "dodged" it.

Case studies: all five now close with "Want to talk through something like
this?" plus email and booking links, the same as journal posts. They used to
point to the Read/Build/Turn shapes, which are for founders and funders only.

Vocabulary: "the strategy" is "your plan" in the hero and the Engagements
lede (meta too). "The operator" and "seats" stay on About and are replaced
elsewhere (hero subline, Founders, Funders, Engagements funders card, Work).

Journal and case studies: shorthand trimmed ("reps", "muscle", "banked",
"high-leverage play"), and stacked "it isn't X, it's Y" endings rewritten as
plain statements in "Four ways" and "Container moves". "The real work was
underneath" is now "Most of the work was underneath."

Follow-up, same day: awkward sentences fixed on Home (the line under "When to
bring me in" no longer repeats the hero), Engagements (funders and government
cards, the Build list, "sits under you"), Founders (dangling fragments in the
call-about list and the first example, the lede's word order), Funders
("embed", "what they sold you", two call-about items), and Government ("a new
role").

"Shapes" is retired as a visible word. Engagements: "The shapes an engagement
takes" is now "How I work with founders and funders", with a one-line pointer
for agencies and firms. Founders and Funders: "The shapes it takes" is now
"Three ways to work with me". The #shapes anchor is unchanged, so old links
still work.

Case studies: the closing section "What travels" is now "What I'd take from
it" ("Lessons" in the side navigation). Anchors are unchanged.

Changed: /, /engagements/, /for/founders/, /for/funders/, /work/, all five
/work/ cases, /journal/ and its three posts, /sitemap.xml, /README.md.

## November 22, 2026 revision (5)

Second voice pass, aimed at swagger and shorthand. This one does change the
Read/Build/Turn taglines, which earlier passes left alone.

Taglines, on Home, Engagements, Founders, and Funders:
"The return that hasn't shown up." is now "When something isn't working."
"What the strategy still needs." is now "When something is missing."
"The number where it should be." is now "When a number has to move."

Home: the section heading "What are you trying to make real?" is now "When to
bring me in". The three cards and the line above them are reworded in plain
terms ("I lead the build", "I work inside your team", "paid on the result").

The first-call question is now "what do you need, and how big is it" on Home,
Engagements, and Founders.

Phrases replaced wherever they appeared: "take point", "embed", "latitude",
"my pay rides on", "rails", "sized and assigned", "name it / name the thing",
"ways in", "ground truth", "second wind", "build the machinery".

Not changed: the hero line and the Engagements lede still say "the strategy
needs".

Changed: /, /about/, /engagements/, /for/founders/, /for/funders/, /work/,
/README.md.

## November 22, 2026 revision (4)

Light voice pass, sitewide. Nothing restructured.

Patterns trimmed: the same idea restated on one page, colon drumrolls,
setup-then-reveal sentences, spare "actually"s, and "it wasn't X, it was Y"
where it had become a tic. Read/Build/Turn taglines, "call about" lists,
record strips, and pull quotes are unchanged.

About: the lede now says "I'm an urban planner by training, and I've spent a
decade as an operator under other titles." The repeated "same shape" line
under Four seats is gone. The TLC seat reads as two stints in plain sentences.
Why Auringon opens with one sentence instead of four.

Home: the line under "What are you trying to make real?" is one sentence.

Engagements: funders card and the second Turn paragraph reworded for flow.

Founders: lede reads "whether you're a startup or a nonprofit" (meta too).

Funders: the three stories are hypothetical, so the section is now "How it
would go" (kicker "Examples") with a line saying so, and "What funders call
about" is "When to call". "Side of the table" phrasing replaced twice.

Government: one "actually" and "rather than assumptions" cut.

Case studies and journal: single-word and single-sentence trims only.

Changed: /, /about/, /engagements/, /for/founders/, /for/funders/,
/for/government/, three /work/ pages, three /journal/ posts, /sitemap.xml,
/README.md.

## November 22, 2026 revision (3)

Consultancies page rewritten again, in plain staffing language.

/for/consultancies/: the lede now says what I am ("a management consultant
with a product and operations background") before anything else. "Where I plug
in" is replaced by "How I work with firms": four named offers with durations
(Solutioning support, Discovery, Project startup, Recovery assessment) plus a
Longer roles line. "Where this comes from" is now "Selected experience", four
entries labeled by type of work; the modernization entry has no link and names
no vendor. "For your capture team" stays, with the lists updated. Meta
descriptions carry the lede.

Engagements: the For consultancies card matches. A line under "The shapes an
engagement takes" says Read/Build/Turn is the founder and funder framing and
points government and consultancy readers to their own pages.

Convention going forward: two vocabularies, no more. Founders and funders get
Read/Build/Turn. Government and consultancies get named, scoped offers in the
buyer's terms (a deliverable, a duration, an end date). A new audience page
uses one of the two.

/for/government/: the lede now names the role too. "That's the gap I fill. I
take an initiative..." is now "I'm a management consultant who takes it from
approved to running, then hands it to your staff." Meta descriptions match. The
Understand, Design, and Stand it up phases each carry a typical duration
(3-4 weeks, 6-8 weeks, 3-6 months).

Changed: /for/consultancies/, /for/government/, /engagements/, /README.md.

## November 22, 2026 revision (2)

Consultancies page rewritten around the operational side of government
modernization work.

/for/consultancies/: new lede, "What firms call about" list, and Approach
copy. The Read/Build/Turn section (with its three illustrations and the
fixed-fee and paid-on-growth lines) is replaced by "Where I plug in": In the
bid, In discovery, In delivery. "What the work looks like" is replaced by
"Where this comes from" (accessibility program, TLC modernization, Ad Hoc
account growth) with the Dan Munz quote. New "For your capture team" section:
services, roles, domain, business facts. First-call line updated. Meta
descriptions carry the new lede. The TLC paragraph says "technology
modernization"; no vendor is named.

Engagements: the For consultancies card carries the new positioning.

Sitemap: lastmod bumped for /for/consultancies/.

Changed: /for/consultancies/, /engagements/, /sitemap.xml, /README.md.

## November 22, 2026 revision

Government added as a fourth audience.

New page: /for/government/. Built from the /for/consultancies/ shell (same
nav, footer, scripts). It does not carry the Read/Build/Turn section the other
three audience pages have; its Approach section runs Understand, Design, Stand
it up, Hand it off. Closes with a procurement section (ways to bring me in,
services, NAICS codes, location). Meta descriptions carry the lede, as on the
other /for/ pages. The TLC paragraph says "technology modernization"; no
vendor is named.

Home: "government" added to the audience line under the hero and to the four
description copies; four terms added to knowsAbout in the JSON-LD.

Engagements: section title is now "Founders, funders, government, and
consultancies." and a For government card sits between funders and
consultancies.

Sitemap: /for/government/ added; lastmod bumped for / and /engagements/.

Changed: /, /engagements/, /for/government/ (new), /sitemap.xml, /README.md.

## October 4, 2026 revision (12)

Voice pass: announcing lines, "the real work was" setups, and closing
aphorisms cut sitewide. Nothing restructured; the Read/Build/Turn taglines,
"call about" lists, record strips, and pull quotes are unchanged.

About: headline is now "The operator behind Auringon." (was "The practice is
new. The work isn't."). The about-pull under Four seats ("On paper, four
seats, four different jobs...") is gone; the section title already says it.
"The real work was refusing to re-pour" is now "Most of the job was refusing
to re-pour". The Fleet line loses its em dash ("first as COO and then as
Chief Product Officer"). "Nothing grows without it." cut from the name
paragraph. The one-line headlines above each reference quote are removed;
quotes and names stand on their own. The .ref h3 and .refsB .clip h3 styles
are now unused but left in site.css.

Engagements: "Here's who I work with, how an engagement works, and the shapes
it takes." cut from the page head, and "We make it real." cut from the
founders card. Meta copies don't carry either line.

Work: "All of it done before the practice had a name." is now "All of it came
before Auringon."

Case studies: accessibility drops "The reaction is the review."; support's
"the real challenge... the part a generic support tool" is now "the hard
part... what a generic support tool", and "Building in stages is what makes a
small team's effort count." is cut; Bandwagon's Kept running strip drops "and
this piece says so"; product practice drops "quietly".

Journal: index lede is now "For the people who have to run public systems
after everyone else has gone home." (meta unchanged). The working layer drops
its closer, "If that's the layer you work in too, you're in the right place."
Four ways' pull quote is now "The diagnostic is simple: who wakes up Monday
owning the build?"

Sitemap lastmod bumped for every page changed today.

Changed: /about/, /engagements/, /work/, the four case studies above,
/journal/, /journal/the-working-layer/, /journal/four-ways-urban-work-fails/,
/sitemap.xml, /README.md.

## October 4, 2026 revision (11)

About page trimmed to match the LinkedIn profile. Two lines cut, nothing added:
"Now the work has a name." at the end of the intro (it now ends on "leave once
it runs."), and "Mandates, funding, and strategy are common. The machinery that
turns them into something that runs is rare." in Why Auringon, which already
says the same thing in the sentences before it. Meta, OG, Twitter, and JSON-LD
copies don't carry either line, so they're unchanged.

Sitemap lastmod bumped for /about/.

Changed: /about/, /sitemap.xml, /README.md.

## October 4, 2026 revision (10)

Copy aligned with the LinkedIn company page.

Home: the seats line under the hero is concrete now. "Chief product and
operating officer inside startups, executive inside city agencies, vendor
inside government, shaping the standards cities run on" is now "COO and CPO at
startups, executive at NYC's Taxi & Limousine Commission, vendor to government
at Ad Hoc, board member at the Open Mobility Foundation." Meta, OG, Twitter,
and JSON-LD descriptions don't carry this line, so they're unchanged.

Founders page: the door stays "founders," but the page now speaks to nonprofits
too. The lede (and its meta/OG/Twitter copies) opens "Early teams run lean,
startup or nonprofit. Some of what you need next, nobody has time to build"
(was "Early teams run lean. Some of what the company needs next"). "What
founders call about" gains a second item: "The new grant. The money came
through. The operation to deliver it didn't come with it." Nonprofits reached
through funders are still covered on /for/funders/.

Sitemap lastmod bumped for / and /for/founders/.

Changed: /, /for/founders/, /sitemap.xml, /README.md.

## September 30, 2026: email signature wordmark

Added /assets/auringon-wordmark-email.png, the header wordmark rendered as a
360 x 58 PNG (charcoal #3a3a3a, mark shapes filled cream #f1f2da, transparent background)
for the Gmail signature, which loads it from
https://www.auringon.com/assets/auringon-wordmark-email.png. Every sent email
points at that URL, so don't rename, move, or delete the file. No pages
reference it.

## September 29, 2026 revision (9)

"The plan" is now "the strategy" sitewide: "plan" read as public-sector
planning next to the city-agency background. Home hero and its
meta/OG/Twitter/JSON-LD copies ("the platform the strategy needs"), the
fork framing ("Whatever the strategy is missing"), the shared Build tagline
("What the strategy still needs") on Home, Engagements, and all three /for/
pages, the Engagements lede, meta, JSON-LD, and Build body ("whatever size the
strategy calls for"), and "arrive where the strategy is stalling" on About and
Work. Left alone: the journal essay line "The plan assumed someone would build
it," the Ad Hoc case study's "a partner in the plan," and the hero's
.stone--plan class (internal only).

Home also gets a second, smaller example under the TLC story: "Building
support without a support team," eyebrowed "Also, inside a startup," so the
one featured case doesn't make the practice read as public-sector only. It
pays off the fork framing's "support queue that needs automating." Kept
compact on purpose (eyebrow and a linked title only, no dek, no second "Read
the full story") so the section reads as one story plus a pointer. The home
title is "Building support for every customer, without hiring a team"; the case study
page keeps its own title. The TLC example on Home is retitled to land on the
outcome: "Turning a rule into wheelchair-accessible rides" (its case study page
stays "Turning a rule into something that runs"). New
.example-also styles in site.css.

Changed: /, /engagements/, /for/founders/, /for/funders/, /for/consultancies/,
/about/, /work/, /assets/site.css, /README.md.

## September 28, 2026 revision (8)

Funders page de-"planned": the word read nonprofit rather than venture. The
lede (and its meta/OG/Twitter copies) is now "You wrote the check, and the team
is out building. When they need something they don't have yet, I'm the operator
you can offer them." Also: "The team you backed needs one nobody on it has
yet", "The gap, closed.", "if something's missing, we know an operator", "a
skill the business needs", "A number they promised you", "everything between
roadmap and release". The Engagements funder card now opens "Venture fund or
foundation, you wrote the check." The shared Build tagline ("What the plan
still needs") is unchanged sitewide.

Changed: /for/funders/, /engagements/, /README.md.

## September 28, 2026 revision (7)

Accessibility case reframed from monitoring to program design and change
management, which is the practice's positioning. The trip-level logic is now
described as the program itself (a data-driven program: compliance was a
calculation), and the industry communications and work with industry groups as
designing adoption in. Lede, meta descriptions, record strip, "The rule on
paper", "Every system it touched", "Following every trip" and "What travels"
all updated; Work index dek and homepage example text follow.

Changed: /, /work/, /work/turning-a-rule-into-something-that-runs/, /README.md.

## September 28, 2026 revision (6)

Accessibility case gains a sixth chapter, "Following every trip" (id rule-trips,
rail label "Trips"): inspection data merged with trip records, a measurement for
each compliance path (share of trips in accessible vehicles; whether riders who
needed one could get one), and attribution of trips farmed out between bases.
The stakes paragraph and the outcome figures moved to close that chapter. The
record strip's "Built" row now ends on measuring compliance trip by trip.

Changed: /work/turning-a-rule-into-something-that-runs/, /sitemap.xml, /README.md.

## September 28, 2026 revision (5)

Homepage: the "Example of the work" feature is now the accessibility rule
("Turning a rule into something that runs"), with its mark drawn static like the
feature mark before it. Amit Agarwal's quote stays with it; it fits this case as
well as the last one. The product-practice case remains on /work/ and the
funders page.

Engagements: "Who this is for" moved up to sit right after the page head, so the
page reads who, how, then the shapes. It takes the tinted band so plain and tint
still alternate. The page-head sentence lost its inline audience links (the
cards below now carry them) and reads "Here's who I work with, how an
engagement works, and the shapes it takes."

Sitemap lastmod bumped for every page changed today.

Changed: /, /engagements/, /sitemap.xml, /README.md.

## September 28, 2026 revision (4)

Work index reordered: accessibility rule first, then Bandwagon, support,
product practice, Ad Hoc last. Public and private sector alternate, so the two
TLC cases never sit side by side. JSON-LD ItemList positions follow the new
order.

Changed: /work/, /README.md.

## September 28, 2026 revision (3)

References are linkable: the About page's References section has
id="references", so https://www.auringon.com/about/#references lands on it (a
72px scroll-margin keeps the heading clear of the sticky nav). Amit Agarwal's
quote, previously only on the homepage, joins the wall as a sixth clip,
"Readies the systems for what comes next.", which also evens the three-column
grid to two full rows.

Changed: /about/, /assets/site.css, /README.md.

## September 28, 2026 revision (2)

A fifth case study: /work/turning-a-rule-into-something-that-runs/, the TLC's
for-hire wheelchair accessibility rule taken from adopted policy to tracked
compliance. Same template as the other cases (no role kicker), five chapters, id
prefix "rule", with the pull quote on forcing decisions (a concrete proposal to argue about). Outcome figures are the
TLC's own, from its September 2019 FHV wheelchair accessibility compliance
report. New mark: a dashed outline of a stone (the rule on paper) and the same
shape in terracotta, real, resting on a bed of five mixed stones (the systems it
touched); the sun sits between them. Also the Work index thumbnail.

Work index: fifth entry, "Four" became "Five" in the lede, meta descriptions and
JSON-LD, ItemList position 5. Every case's "More of the work" now lists the
other four. Sitemap: new URL added.

Changed: /work/, /work/turning-a-rule-into-something-that-runs/ (new), the four
existing case pages, /sitemap.xml, /README.md.

## September 28, 2026 revision

A fourth case study: /work/building-support-without-a-support-team/. Company
unnamed on purpose; the kicker is "First business hire · Early-stage startup"
in place of title · company. Built from the Bandwagon page's template (same
head, nav, footer, chapter rail, record strip, closing), five chapters, id
prefix "support". New engagement mark: sun over a ghosted heap (the inbox),
a terracotta stone (the system, squashing on the shared .sq cycle), and three
small stones in different colors set down one by one (each customer answered
for who they are). The same mark is the Work index thumbnail. Revised the same day: no motion trails; the left is six faded pebbles tumbling loose, and the right is the same six stones, solid, sorted by color and built into a three-course pyramid (sky base, olive above), taller than the system stone so the result reads as the grander thing. Mess in, order out, with nothing drawn between them.

Work index: fourth entry added, "Three engagements" became "Four" in the lede,
meta descriptions, and JSON-LD; ItemList gained position 4. Every other case's
"More of the work" now links the new one. Sitemap: new URL added, /work/
lastmod bumped.

Role kickers retired from all four case pages (the small caps "Title · Company"
line inside each h1). The h1 is now just the headline, which also cleans up what
screen readers announce. The .role-kicker rule left site.css with them. The Work
index entries lost their role lines too (the post-meta div above each title), so
each entry is now illustration, title, dek, read link.

Changed: /work/, /work/building-support-without-a-support-team/ (new), the
three existing case pages, /assets/site.css, /sitemap.xml, /README.md.

## August 4, 2026 revision

Three housekeeping fixes, none of them copy.

The URL now says what the nav says: /offerings/ became /engagements/. Every
internal link, the sitemap (lastmod bumped for the moved page), the canonical
and og:url, and the legacy #offerings hash map point at the new path. A stub
stays behind at /offerings/ — noindex, canonical to the new URL, and a JS
redirect that carries the hash so old /offerings/#shapes links still land on
the shapes; the meta refresh is the no-JS fallback. The 404 footer also said
"Offerings" where every other footer said "Engagements"; it doesn't anymore.
The inert view-offerings id came along as view-engagements.

Dead code from the single-file build retired from site.js: selectDoor and
closeDoor (the doors are plain links now — no card-founder/funder/prime ids
exist), the details.way block (no <details> anywhere), and the two scroll
helpers only they called. navOffset stays; the chapter rail uses it. The
orphaned .has-open rules in site.css were left alone.

jonathan.jpg went from 1.15MB to ~210KB: 1280×1280 resized to 1024×1024
(the portrait renders at 340px CSS at its widest, so 1024 keeps 3x retina
covered), re-encoded q80 progressive. Same filename, no markup changes.

Changed: /assets/site.js, /sitemap.xml, /jonathan.jpg, /README.md, every
page's nav and footer, /engagements/ (moved), /offerings/ (now a stub).

## July 22, 2026 revision (7)

Journal wash, corrected to a true band: revision (4) matched the case
closings' bleed numbers (-40px) but not their structural position — the case
band sits outside the 960 wrap and reaches the viewport at every width; the
journal wash sits inside it, so above ~1040px it capped at the wrap and read
as a box floating on paper. The wash now bleeds with margin
calc(50% - 50vw), which reaches the viewport edges from within the wrap at
every width; the global overflow-x clip absorbs the scrollbar sliver the
trick can produce on Windows. Below 1040px nothing changes, which is why the
box never showed on laptop or phone. Changed: /assets/site.css.

## July 22, 2026 revision (6)

Accessibility polish, none of it visible to a mouse or a finger: a skip-to-
content link on every page (off-screen until focused — the case pages put a
nav and a seven-chapter rail before the article); keyboard focus on a journal
or work entry now gets everything hover and press get (terracotta title,
read-more arrow, the stones running), not just the spotlight; and --muted
darkened from #6e6f5c to #656654, lifting the smallest text on the site from
4.47:1 to ~5.1:1 against paper — same olive, a few percent deeper, checked
against every use (the dark footer has its own paper-tinted values and is
untouched). Changed: /assets/site.css, every page's <body> and <main>.

## July 22, 2026 revision (5)

Case-study closings: the "Looking for the right shape" section was the one
element on an essay page not on the reader's column — its content sat on the
960 wrap's left edge, exactly 140px left of the centered 680 everything else
lives on (a homepage habit that lost its illustration counterweight in the
move). The closing's wrap is now capped at 680; the tint still runs
full-bleed. Changed: /assets/site.css.

## July 22, 2026 revision (4)

Journal post footers: the contact block was the one composed moment on the
site without a scene, and its answer row sat left of its centered question.
Fixed both. Each post now closes with the homepage conversation reused small
— the same stone and sun, at 200px, drifting on the ambient tier (slower and
shallower than the homepage's hover version) — set on the sky ground,
full-bleed to the same edges as the case studies' closing tint. The journal
was the only long read that didn't end this way; now all of them do. The
hairline rule above the block retired; the wash edge does the separating.
The back link stays on paper, after. Changed: /assets/site.css, all three
/journal/ posts.

## July 22, 2026 revision (3)

Doors on touch devices: hover can't wake the scenes, so scroll position now
does. The door nearest the middle of the screen runs its animation; the
others hold still — one at a time, the doors' own rule with the thumb for a
cursor. Gated by (hover: none), not width: a narrow laptop keeps hover, an
iPad gets the scroll behavior. Desktop never attaches the listener; reduced
motion is respected where the animations live, in the CSS. Everything else
(index thumbnails, offerings shapes, contact illo) stays hover-only by
design — the heroes remain mobile's on-load moment. Changed:
/assets/site.css, /assets/site.js.

## July 22, 2026 revision (2)

Journal and Work indexes: each entry gained a "Read the post →" / "Read the
case →" line in the case-link idiom, visible at every width — on mobile the
hover spotlight never fires, so the entries carried no affordance at all.
The line is a decorative span (aria-hidden); the title's stretched link still
owns the whole card, so screen readers hear each entry once. A press now gets
what desktop gets on hover: terracotta title, siblings receding, and the
default grey tap flash suppressed. Changed: /assets/site.css, /journal/,
/work/.

## July 22, 2026 revision

Chapter bar, journal posts and case studies: the active chip now keeps itself
in view. Centering scrolls only the bar (never the page), with a
distance-scaled sine glide instead of the browser's brisk native smooth
scroll; a finger on the bar cancels it; tapping a chip centers its
destination at once instead of chasing the page chapter by chapter;
reduced-motion readers get an instant jump. The scroll-spy also runs once on
load, so a reader arriving mid-page finds the bar already pointing at the
right chapter. Only /assets/site.js changed.

## July 21, 2026 revision

Changes from the feedback round:

- Door cards: hairline borders and a hover lift; the bare arrow became each
  panel's own question ("Where do you need help?" and kin) with a plus that
  turns to a × when open. door_open analytics unchanged.
- Homepage order is now hero → doors → example → contact. The doors section
  carries the terracotta wash; the example block is back to paper.
- New page: /work/, a journal-format index of the three case studies, with
  role lines (Chief Operating Officer · Bandwagon, etc.) as each entry's
  meta. Footer gained a Work link on every page; sitemap updated.
- The /work/ hero glyph is an inuksuk that builds course by course on load,
  sun first. The Ad Hoc engagement mark was redrawn as a two-tone cairn with
  a squash-and-stretch cycle (shared verbatim between its case page and the
  index).
- Offerings: the eight linear shape rows became two 2×2 tile grids (Direct,
  On team) with four new shape illustrations; same copy, canonical order.
- Engagement models renamed: "On team" is now "Through a prime" (group
  head, group line, and the JSON-LD catalog). The second grid renders as a
  compact reprise: same shapes, no illustrations, half the visual weight.

Voice system, final: we sells outcomes and follows Auringon's name; Jonathan,
then he, sells the seat (prime-facing surfaces) and tells the record; I
survives only under a byline (the Journal, and the case studies via "As told
by Jonathan") and in clients' quoted words. Record is simple past, standing
experience present perfect, the offer simple present. The COO kicker on the
Bandwagon case is now spelled out.
- Voice system replaced with the publisher/author model (guide v3): Auringon
  is the imprint and takes being-verbs only; Jonathan is the sole first-person
  narrator; "he" retired from prose in favor of bylines; collaborative "we"
  survives where the client is inside it. Signature line is now "I build the
  operation behind the plan, then leave it running without me." Work index
  ledes moved to the pronoun-free Nameplate register.

## July 22, 2026 revision (8)

Door repositioning. The funder door now speaks to VC and philanthropic
funders about the company or grantee they back, not to gov/non-profit
implementers: "An operation that outlasts the money," a rewritten panel
intro, and pronouns flipped to their team. Founder headline traded
"operation" for "company" to keep the nouns distinct; consultancy door
recentered on the bid-to-delivery seam ("A win that gets delivered," the
ends named in the opener, "ramp" and the exit added to the scramble
scenario). Offerings: audience list now the canonical triplet, a funder
geometry sentence added to the direct group, Build and Number lines made
audience-neutral (page and JSON-LD). Sitemap lastmod bumped for / and
/offerings/. The voice guide's Doors row and funder tone row still need
updating to match (the guide lives outside this repo).
Second pass, same day: Read gained its two-week bound, Number its
"paid on performance" closer, Activation rewritten to the door's build
commitment and earnings-based pay (page and JSON-LD).
Group lines extended: the funder geometry sentence on the direct group,
and the consultancy line now carries the seat's range and the account
reassurance ("Put me on the bid, the delivery, or the handoff between
them. The account stays yours.").
