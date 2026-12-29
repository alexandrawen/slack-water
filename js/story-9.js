/* Slack Water: green things, on land and under water */
(window.STORY = window.STORY || []).push(String.raw`
#case_glasshouse The Glasshouse at Number Nine
@set fact:petrichor
Mrs. Teague's glasshouse is flowering in January. All of it is: sweet peas, tomatoes, a lemon, a thing like a trumpet that isn't in any of your books. You've got to push the door open against the leaves.
"It started when I stopped," says Mrs. Teague. She's ninety, with soil in the creases of her hands. "I got so as I couldn't manage the watering can. I came in to tell them. I thought it was only polite. I said, *I'm sorry, my loves, that's it.*" She looks round at it. "And they went and did this."
"What did they say?" you ask.
"Say? They're plants, dear." She snips something. "They were very upset."
It's rained in here, on nobody's orders. You breathe in. "There's a word for that smell," you say. "Petrichor. It's stone, and the stuff that runs in the veins of gods."
"It's compost, dear," says Mrs. Teague.
There's a wanderer in there, right in the thick of it. It's green, and tendrilled, and practically indistinguishable from a bean. It's lived in her watering can for sixty years. It's giving back every drop.
"They're wearing themselves out," Mrs. Teague says. "Daft things. You can't flower all year. Nobody can. You've got to have a winter."
* Tell the plants that she'll be all right >> You go along the rows, and you say it to each of them, feeling a fool. *She's got a niece. She's got me on Tuesdays. You can stop.* At the far end, one petal drops. Then it's all coming down, softly, pink and white, like snow that's changed its mind. Mrs. Teague sits in the midst of it with her face turned up. || care+2, wonder+1
* Take cuttings of everything, for the whole town >> It takes eleven people and every jam jar in Low Vesper. By spring there's a bit of Mrs. Teague's glasshouse on every windowsill on the hill. She goes past them all in her wheelchair, being rude about people's staking. || craft+1, care+2
* Identify the trumpet >> You're up all night with a lens. It isn't in the books because it isn't anything yet. It's what a lemon and a sweet pea thought up, between them, for her. You draw it, and you press one flower, and under Name you write: *Teaguea gratissima.* || craft+2, wonder+1
@set comp:evergreen, plant:sweetpea, plant:lemon, shells+1, lumen+1
? winter | You can't flower all year. What are you allowed to stop doing? Which part of you would like a winter?
-> RET

#case_meadow The Oldest Meadow
@set fact:hyrax
East of the lagoon there's a meadow under the sea. It goes on for miles, all one green, leaning over together when the swell goes by, as grass does in a wind.
"We'd like you to talk to it," Ruta says. "It's stopped."
You swim out with Bao and lie down in it. It has stopped. The blades hang straight. There are seahorses holding on by their tails with worried expressions. A sea cow has come a long way for her lunch, and she's just looking at it.
"*MORNING,*" says {fam} to the sea cow. "Something the matter with it?"
"Gone off," says Barbara, at length. She's not a fast talker. "It's... sulking."
"She's a cousin of the elephant," you mutter to Bao, with your hands. "Barbara is. You can tell from the toenails." *And of a thing like a guinea pig,* signs Bao. *That lives on rocks. It never talks about them.*
You follow one stem down, and along. It goes under the sand to the next; and that goes on to the next; and you swim, with one finger on the root of it, for an hour. It never ends. It's not a meadow of plants. It's *a* plant. There's just the one. It set seed here once, four thousand years ago, and it's been walking outwards ever since, saying *me, me, me, me,* and never meeting anyone.
"Oh, love," you say, into your snorkel.

* Bring it news >> There's another meadow at Port Lorne. You bring back one flower from it, tiny and green, in a jar, in your lap, four days each way. The day you let go of it the whole sea floor for eleven miles gives a sort of shiver. || care+2, nerve+1
* Introduce the neighbours >> You go round them all: the seahorses, the urchins, the sea cow (her name's Barbara), nine thousand clams. They live in you, you tell it. They never thought you were by yourself. A blade moves. And then, all the way to the edge of sight, they bow. || wonder+2, care+1
* Lie there, and be a second thing, for an afternoon >> It isn't much. But you hold on to a handful of it as the swell goes over, and lean when it leans. After a time you can't tell which of you is doing it. || wonder+3
@set comp:oldmeadow, plant:eelgrass, lumen+2
? roots | What's under the sand, joining up things you'd thought were separate? Follow one root as far as it goes.
-> RET
`);
Object.assign(window.D ? D.comp : (window.__compExtra = {}), {
 evergreen:['Evergreen','Lives in a watering can. Returns favours.','Many plants can\u2019t flower at all until they\u2019ve been through a winter. The cold is what tells them that spring, when it comes, is the real thing.'],
 oldmeadow:['The oldest meadow','One plant. Four thousand years.','A seagrass meadow in Shark Bay, Western Australia, turned out to be a single plant that had cloned itself across about a hundred and eighty kilometres, over some four and a half thousand years.']
});
