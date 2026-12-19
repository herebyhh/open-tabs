![Open Tabs by herebyhh, 2026–present](masthead.svg)

Things I’ve spent an unreasonable amount of time looking at.

[Browse the entries](feed/001.md)　 · 　[Add an entry](#adding-an-entry)　 · 　[Run locally](#running-locally)

## I just wanted to look at some chairs.

Specifically, the expensive, spectacularly uncomfortable stainless steel ones you find in cafés where even the cups are stainless steel.

Somewhere in the process I tried three browsers, investigated the people writing ad blockers, priced out a year of being left alone on the internet, and learned that graphic designers were already fed up with this shit in [1964](https://adbusters.org/campaigns/first-things-first-project).

I still wanted to look at the chairs.

So here’s a little corner of the internet where I get to decide what sits next to what.

<br>

<img src="diner.svg" alt="An orange sky over a Googie coffee shop" width="49%">　<img src="frost.svg" alt="Two translucent blue sheets overlapping" width="39%">

*Left, a good ceiling. Right, the ongoing search for a phone case that ages gracefully.*

## What stays open

[Spare and Rich](https://github.com/herebyhh/spare-and-rich) is where the photographs and videos go. [Hues by HH](https://github.com/herebyhh/huesbyhh) is for illustrations. This is where you can see what I had open in the other 37 tabs.

**Spaces**　Helen Liu Fong, the upswept roof at [Pann’s](https://panns.com/page/the-building), the blinding optimism of Space Age Los Angeles. Can I order a single black coffee and sit under that ceiling for a while? Can I park?

**Objects**　Frosted acrylic. Wavy phone cases. The unfortunate gap between wanting six different outfits for my phone and wanting to own less plastic.

**Internet**　Browsers, bookmark folders, tiny digital bulletin boards. Which note app will let me take my notes with me if the company disappears? How much does it cost to make the ads go away?

**Reading**　A manifesto, a paragraph, a stranger’s [meticulously organized collection of diner kitsch](https://www.are.na/evan-collins-1522646491/diner-kitsch). Whatever explains why the original tab is still open three hours later.

The categories will probably change. The chairs have had a surprisingly good run.

## A few seconds is plenty

I’d like someone with fifteen seconds to spare to get a pretty good sense of who lives here. Someone with five minutes might end up reading about coffee shop architecture. Both visits count.

A picture can have the whole entry to itself. A comparison table can do the work of eight paragraphs. A perfectly reasonable review of a chair is *$3,800. Apparently.*

The interesting bit is often the jump between entries. A photo of a café leads to a study of brushed steel. A search for an ad-free Pinterest leads to a piece about the price of silence. Leave enough of the trail for someone else to follow.

<details>
<summary><strong>On ads, attention, and a little visual quiet</strong></summary>

I could spend an afternoon voluntarily looking through a beautifully art-directed department store catalog. I’d also like to look at a photograph of a room without having to mentally subtract twelve things someone wants to sell me.

I’m especially fond of the advertising professional who [designed an almost entirely ad-free life](https://www.reddit.com/r/CasualConversation/comments/1tpyxxh/). I get it. Everybody’s got a job to do. Somehow the combined result of all those jobs is that I have to research browser extensions to enjoy a picture of a chair.

So the order here is mine. No paid placements, engagement counters, tracking scripts or recommendation engine. You can follow a link, come back, or close the tab in peace.

A few more tabs worth keeping open

- [The Internet’s Original Sin](https://www.benton.org/headlines/internets-original-sin) — Ethan Zuckerman on the early web’s funding decisions.
- [The Bubble Project](https://www.theguardian.com/media/2006/jul/23/advertising.observerreview) — Ji Lee gave pedestrians a way to talk back to billboards.
- [Matthew Crawford on distraction](https://www.theguardian.com/media/2015/apr/12/matthew-crawford-distraction-is-a-kind-of-obesity-of-the-mind-the-world-beyond-your-head) — Why is the quiet part of the airport behind a paywall?

</details>

<details>
<summary><strong>Design notes</strong></summary>

Warm paper, charcoal type, a single orange dot. Let the pictures supply the rest of the color.

| Element | Choice |
| --- | --- |
| Paper · ink · accent | `#faf9f5` · `#232420` · `#fa5224` |
| Type | System sans, tight headings, small monospaced labels |
| Grid | Three columns, then two, then one at phone width |
| Gutters | 5% of the viewport, bounded between 32 and 80 pixels |
| Images | Natural proportions, no forced crops |
| Navigation | Topic filters and a link on each title |

The columns read down, then across. A short entry gets to stay short. A hairline marks where the next thought begins.

GitHub controls the typography and background of this README. The [masthead](masthead.svg) carries the site’s palette into both light and dark mode.

</details>

---

## Adding an entry

Open the newest file in [feed](feed/). Put the new entry at the top. This is enough.

```md
# Another ceiling
Spaces · 2026-12-18

[Look up.](https://panns.com/page/the-building)
```

A unique title, a one-word topic and publication date on one line (`Spaces · YYYY-MM-DD`), a blank line, then ordinary Markdown. The topic becomes a filter automatically. There’s no separate list to maintain.

<details>
<summary><strong>Images, credits, tables and links</strong></summary>

Give a leading image its own paragraph and it appears above the title. Paths start at the site root beside index.html. Keep them relative so the site works under /open-tabs/ and on a laptop.

```md
# Translucent
Objects · 2026-12-18

![Two overlapping sheets of blue acrylic](frost.svg)

How much of the blue comes from the overlap?
```

For borrowed images, check republication rights and put a linked credit directly underneath. Include the creator, source and license where applicable. If the rights are unclear, link to the original page. A source link is useful even when the picture is entirely your own drawing of somebody else’s building.

For a price comparison, include the date, currency and billing assumptions. Keep tables narrow enough to read on a phone. See [The price of silence](feed/001.md#the-price-of-silence) for an example.

Titles generate URL fragments such as `#the-price-of-silence`. Renaming a heading changes its address. Use distinct titles that include Latin letters or digits. Reserve lines beginning with `# ` for new entries, even inside code samples.

</details>

<details>
<summary><strong>How big should a volume get?</strong></summary>

Until scrolling through the file gets annoying. Somewhere around 50–100 entries, probably.

Start `feed/002.md`, then `003.md`, and so on. Keep the numbers zero-padded. The builder reads volumes in descending filename order and entries from top to bottom. Readers see one continuous feed.

Plain files make it easy to search old fixations, check links, or ask an agent to assemble a draft from a pile of references. I make the final call on what goes public.

Keep drafts in the ignored `drafts/` directory. Review captions, personal details, image metadata and sources before committing. Everything pushed to this repository is public.

</details>

## Running locally

Open [index.html](index.html) in a browser to see the last build. To edit and rebuild, use Node.js 22 or newer.

```sh
npm ci
npm run build
```

Run the install once per checkout and rebuild after edits. [build.mjs](build.mjs) turns the volumes into HTML using Marked and inserts the cards into [template.html](template.html). Only build trusted Markdown. Raw HTML is allowed.

Preview the result at phone and desktop widths. Check the filters, links and image credits. Commit the edited sources, any new assets and the regenerated index.html together. GitHub Pages can serve the root of main directly.

<details>
<summary><strong>Tabs still open</strong></summary>

Search. RSS. Permanent links that survive a title change. A way to tuck the occasional long read behind a short preview. An easy route from the phone’s share sheet to a private draft.

The test for each addition is whether I’ll still feel like posting a single picture at 11:47 p.m.

</details>
