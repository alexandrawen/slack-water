# A Catalogue of Wandering Lights

*By Linnet Wick and AW*

*Slack Water*

A journaling game of ten years, one sea, and the people you meet on the way.

Open `index.html` in a browser to play. There is nothing to install.

## Turn the website on

Everything the site needs is already in this repository. There is one switch.

1. GitHub Pages is free for **public** repositories. For a private one it needs a paid GitHub plan. To make this one public: **Settings > General**, scroll down to **Danger Zone**, then **Change visibility**.
2. Go to **Settings > Pages**. Under *Build and deployment*, set *Source* to **Deploy from a branch**. Under *Branch*, choose `main` and `/ (root)`, and **Save**.
3. After a minute or two, the same page shows the address. It will be something like `alexandrawen.github.io/slack-water`.

Any later change that is pushed to `main` appears on the site by itself. If the main GitHub site uses a custom domain, this one appears underneath it.

## On an iPhone or iPad

Open the address in Safari, tap **Share**, then **Add to Home Screen**, and play it from there. In ordinary Safari, a site that has not been opened for a week can have its saved data cleared. The Home Screen copy keeps its own saves, so start there, or carry an existing log across with its log code.

## Saves

Each keyword is a separate life. Saves stay in the browser that you played in. They aren't sent anywhere, and nobody else who opens the site can see them. To move one to another device, use **Logbook > Save > Copy the log code**.

Clearing your browser's site data deletes them, so copy your logbook out now and then (**Logbook > Copy the whole log**, which is Markdown for Obsidian).

## If you wrote on paper

**Logbook > Save > Pages from your notebook** takes a page code, and puts what you wrote by hand into the life it belongs to. It fills in the entries marked *On paper*, adds the rest, and never changes anything you typed. The code is made from a transcription, by a small tool that isn't part of the site.

## Read it straight through

**Logbook > Your story** keeps the pages you've read and the choices you made, in order, like a novel.

## Make a book of it

**Logbook > Bind it into a book** lays out everything you wrote, with the map, stamps, letters, marks, constellations and pressed plants. From there you can print it, or save it as a PDF. Turn on *Background graphics* in the print window to keep the paper colours.

## What's in the folder

| Folder or file | What it is |
|---|---|
| `index.html` | The page itself |
| `css/style.css` | Colours, type and layout |
| `js/data.js` | People, chapters, recipes, compendium. Good place to start editing |
| `js/story-1.js` to `story-16.js` | The story. 11 has the growth arcs, 12 the interludes, 13 the later people, 14 the biscuit, the memos, the dream, the lamp and the door, 15 the true things and the three long stories, 16 the warm moments as each season ends |
| `js/story-hearts.js` | The one-to-one scenes |
| `js/thirty-six.js` | The thirty-six questions, and seven people's answers: one line each, in order |
| `js/shelf.js` | The dictionary, one supper told six ways, the light across the water, the empty page, and leaving the book to the next one |
| `js/lent.js` | A finished answer for every journal prompt, for when your brain is blocked. Plain text |
| `js/night.js` | The lamp that reads, the Adding Door, the nets, the sea-chest, the index at the back of the bound book |
| `js/hobbies.js`, `js/blocks.js` | Hobbies and walks; help for a blocked brain |
| `js/deck.js`, `js/botany.js`, `js/portraits.js`, `js/map.js` | Cards, plants, creatures, the map and the stamps, drawn by code |
| `js/figures.js`, `art/who/` | The painted people: one standing picture and one round one each |
| `js/plankton.js` | The moving weather behind each scene |
| `js/games.js` | Quizzes and small games |
| `js/self-words.js` | The quizzes, the colours, and what you overhear. Easy to add to |
| `js/extras-words.js` | The letters, the Stacks, the post, the dives, and what your familiar says. Easy to add to |
| `js/extras.js` | How those work, and how the log gets bound into a book |
| `js/engine.js`, `js/panels.js`, `js/parse.js` | The machinery |
| `art/` | Chapter plates and scene pictures. `scene` in `js/data.js` says which page gets which |
| `Slack Water.epub` | The gamebook edition |
| `tools/make-epub.mjs` | Rebuilds the epub |

## The day's number

Several things depend on the real date. Add up the figures in it, then add up the answer, until one figure is left: 29 December 2026 is 2+0+2+6+1+2+2+9 = 24, and 2+4 = 6. That number opens one of nine rooms, sets the notice on the season page, gives one trait +1 on the dice until midnight, steers the ship if asked to, and decides where the thirty-six questions happen. The sum is `day()` in `js/night.js`. In the story, `[day=6]` shows a paragraph only on a six.

## Change the story

The story is plain text. A page looks like this:

```
#c1_end A Title
@who teo
A paragraph. "Speech," says Teo. *Italics* and **bold** work.
[teo>=3] A paragraph that shows only if you're close to Teo.
* A choice >> What happens if you pick it. || teo+1, care+1
* A choice that goes to another page -> c1_other
? key | A journal prompt
%draw key | A card prompt
%ask key | A question with a short answer | e.g. an example
%colour key | A blind choice. The line that sets it up
= The first possibility >> What happens. {colour} is the colour they chose. || care+1
= The second possibility >> What happens instead.
%still key | A quiet moment. / Each slash is a new line, / and they arrive slowly.
%thank key | A chance to tell someone something | What they say back.
~ nerve+teo A dice roll -> page_if_great / page_if_middling / page_if_poor
-> next_page
```

- `{fam}` is the familiar's name. `{$key}` repeats something the player typed for that `%ask`.
- `@set` gives things: `lumen+1`, `comp:azurling`, `recipe:tarts`, or any word you like, to check for later.
- `@set fact:key` keeps a true fact in the logbook. The facts are at the end of `js/self-words.js`.
- `RET` as a page name means "back to the season".
- Every new `?` key also wants a line in `js/blocks.js` (a sentence to finish, and a smaller question) and a finished answer in `js/lent.js`.

## Rebuild the epub

After you change the story, run this from the folder. It needs Node 22 or later.

```
node tools/make-epub.mjs
```

It reads the same story files, turns each choice into a link, dice rolls into three links, and the "brain block" help into pop-up footnotes.

## Thanks

The figures were posed on the MakeHuman base body (CC0) and then drawn over. The thirty-six questions are a rewording, for this story, of an idea by Arthur Aron and his colleagues (1997).

## Fonts

Bodoni Moda and Caladea, both under the SIL Open Font License (`fonts/FontLicenses.txt`).
