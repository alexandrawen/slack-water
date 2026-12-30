/* Slack Water: the voyage through the Selvage */
(window.STORY = window.STORY || []).push(String.raw`
#c4_open The Selvage
@set fact:selfedge
@ch 4
@age 31
The selvage is the edge of a cloth, the part that's woven tighter so that it won't come undone. That's what they call the long scatter of islands at the rim of the chart. Beyond it there's only blue, and a note in some dead clerk's handwriting: *presumably more.*
"It's just *self-edge*," says Oye, who looks things up. "Say it fast." You all say it fast. It takes up most of the morning.
Aboard the *Second Opinion* there are seven bunks for eight people. Thessaly solves this by sleeping in the lifeboat, or a coil of rope, or once, for two days, in the potato locker.
You learn one another the way you do on boats: by smell, by footstep, by who takes the last biscuit and who says they have. Perigee can't cook. Hob can't be told. Oye sings when she draws. Anselm gets up at four every morning to light a lamp that isn't there, and stands about in the galley until he remembers, and makes everybody tea.
"Who's had my mug?" is the first thing anyone says every morning. It's always Thessaly.
"I thought it was everyone's," she says, each time. "I thought it was the mug."
Ottoline's old log is wrapped in oilskin on the chart table. Wherever she went, you're going. Four cups. Three names.
"One thing," says Teo at the wheel. She's looking straight ahead. Behind her, very small, is the reef. "I'm past it. I'm past it. Is it always this big?"
%still wake | Your watch. Everyone's asleep. / The sail's full, and making hardly any sound. / Behind you there's a long white line, unrolling, and it's closing up again. / You don't have to do anything about it.
? sail | What are you glad you brought, on this voyage? What's the most ridiculous thing in your trunk? Who's snoring?
-> VOYAGE : Unroll the sea chart

#n1 First Night at Anchor
Phosphorescence. Every fish that goes by leaves its own handwriting. The stove's lit, and Hob has made something with noodles, and Bao is teaching Anselm a sign that isn't what she's told him it is.
Something knocks on the hull. Politely. From below.
@who ilvane
He comes over the rail like water going the wrong way. He's tall, and barefoot, and dressed for a much better party. His coat is the black-violet of a mussel shell, and there's a small cold light in the hollow of his throat, which he plainly considers to be better manners than a lamp.
"I am Ilvane of the Court Below," he says. "Ninth in line to the Undertow. I have been sent to look at you." He looks at you. "I have looked. How disappointing."
"There's soup," says Hob.
The prince regards the soup as if it had proposed marriage.
"You're reassembling the contract," he says to you. "You should know it won't help. In eight years the sea is ours, and all that's owed with it. My aunt wished you to be told, as a courtesy. Personally I'd have let it be a surprise."
@set met_ilv
* "You could've sent a letter." >> "To whom?" says Ilvane. "You hadn't yet distinguished yourselves." But his eye goes to the rail, where the dark water's shining, and you think: he wanted to come up. || ilvane+1, nerve+1
* Offer him the soup, with a spoon, politely >> "I can't eat anything of yours without owing you something," he says, "and I would sooner be flayed." He goes on looking at it. "What is it?" he says, about a minute later. || ilvane+1, care+1
* "You're lying about something. Your light just flickered." >> It has gone out altogether. He claps a hand to his throat, absolutely outraged. "We can't lie in salt water," he snaps. "I came up here specifically." And then he seems to hear himself, and goes over the side without a splash. || ilvane+2, wonder+1, ilv_lie
-> SIT:VOYAGE

#n2 The Cairn
You put in for water at a sandbar without a name. In the middle there's a heap of stones, as high as your waist, much too neat to be the sea's idea.
"I made that," says Thessaly. "How nice. It's kept."
Under the bottom stone, wrapped in a sock, is a brass weight.
@set letter:R
It's an **R**.
"That's my sock," says Hob. And then, turning it over: "No. It isn't. That's never my foot." It's a small sock, hand-knitted, blue, with a hole in the toe that has been darned in green by somebody who didn't care who knew it.
No one says anything for a moment. The wind goes over the sand. Hob folds the sock in half, and in half again, and puts it in his breast pocket, and goes to see about dinner.
@set clue_sock, hob+1
? sock | What small worn thing would tell a stranger the most about someone you love? Describe the thing. Leave the person out.
-> SIT:VOYAGE

#n3 Doldrums
There's been no wind for six days. The sea's like a plate. Everyone has now told their best story twice.
%colour bottle | On the fifth day, four bottles come bobbing up to the hull in a line, like ducks. You may as well.
= It's a message >> In the {colour} one there's a letter: *HELP. I AM STRANDED ON AN ISLAND WITH A VERY BORING MAN.* On the back, in another hand: *HELP. I AM STRANDED ON AN ISLAND WITH A WOMAN WHO WRITES LETTERS.* "Should we do something?" says Anselm. Oye looks at the date. It's eleven years old. There's a third line, in both hands: Never mind. || oye+1, lumen+1
= It's a ship >> In the {colour} one there's a ship. It's got a crew. One of them's the size of a grain of rice, and is looking at you through a telescope. "Don't tap the glass," says Teo. You all wave, very slowly, and put it back in the water the right way up. || teo+1, wonder+2
= It's weather >> In the {colour} one there's a breeze. It's only a small one, second-hand. It goes once round the deck, ruffling everybody, and gets Hob's hat. It's the first thing to move in five days. "Come back," says Perigee, quite brokenly. || perigee+1, lumen+1
= It's wine >> The {colour} one is wine. It's very good. It's from Gannet Rock, *for O., H., T., and* and then there's a bit of the label which isn't torn, or faded. It just isn't there. You all have a glass. Nobody has to say who the eighth and a half was for. || hob+1, care+1, clue_wine
On the seventh day you quarrel. It's about a mug. It's never about the mug. Bao goes and sits on the end of the bowsprit with her back to everyone, which is how she slams a door. Oye says something true at the wrong volume. Perigee says, "Well, I think we should—" and three people shout.
And in the silence afterwards, clear as anything, Thessaly says from the potato locker: "Ottoline threw a ham at me, just here."
There's a pause.
"A whole ham?" says Anselm.
* Go and make the first apology, though it was only a third your fault >> "Which third?" says Oye. You tell her. She thinks it over. "I'd have said a quarter," she says, and shoves up to make room. || care+1, oye+1, bao+1
* Throw a ham >> There isn't a ham. You use a cabbage. It's magnificent. By sunset there's cabbage in the rigging, and Teo is laughing so hard she's making no sound at all. || nerve+1, teo+1, lumen+1
* Ask Thessaly what happened next >> "It was the best day of the whole trip," she says wonderingly. "I didn't know that. I'd got it filed under *ham*." || thessaly+2, wonder+1
Much later, when all the lamps are out, there's a snort from one of the bunks. "A whole *ham*," says Teo's voice. It's about an hour before everybody's stopped.
? quarrel | Write about a stupid argument. What was it actually about?
-> SIT:VOYAGE

#n4 Weather
@set fact:thunder
It comes up out of the west like a wall being built. Teo takes one look, and starts to tie things to other things.
"Reef's forty miles off, so we can't hit that," she says. "That's my whole list of good news."
The mast goes white. For a moment you can see everybody's bones.
"That was five times hotter than the outside of the Sun!" you hear yourself shout. It's what you do. You can't help it.
"IS THAT GOOD?" shouts Teo.
Then it's on you, and there's no more talking, only rope and water and the deck going out from under you like a trick. A wave takes the lantern. A wave takes the hatch. You see Anselm go down on one knee, and you see the sea reach over the rail, quite unhurried, for him.

~ nerve+teo Get to him -> n4a / n4b / n4c
*[temper=tide] Speak to the wave >> You've no idea what you say. It's your weather that says it. The wave stops, all forty feet of it, with Anselm in the curl like a fly in glass. "Put him down," you say. It does. It sets him on the deck, on his feet, and pats him, and goes round. "Did you just tell off the sea?" says Teo. || anselm+2, nerve+1
*[temper=ember] Light him up >> You throw out your hand, and every button on Anselm's cardigan goes off like a star. You couldn't have lost him in a coal cellar. Bao dives for the glow, and has him by the braces. "I'm warm," says Anselm, astonished, upside down. || anselm+2, bao+1
*[temper=gale] Take the wind out of it >> You breathe in. You go on breathing in. For about four seconds there's no wind at all, not anywhere, and the wave, with nothing behind it, sits down like somebody who's forgotten what they came upstairs for. Then you breathe out, and it's Tuesday in Port Lorne that gets the storm. You send them a card. || anselm+2, wonder+1
*[temper=stone] Be the one thing on this ship that isn't moving >> You put down your feet. You stop. The deck goes up, and you don't. Anselm slides the whole length of it and fetches up against your shins, and it's like hitting a harbour. "Oh," he says, wrapping himself round your leg. "Oh, thank goodness. Furniture." || anselm+2, care+1
*[temper=star] Look at where he's going to be >> You don't look at him. You look a second and a half to the left of him, the way you'd find a faint star. And you put your arm there. And a second and a half later he's in it. "How did you do that?" says Oye. "I just looked next to it," you say. || anselm+2, wonder+1
-> n4_end

#n4a
You don't remember crossing the deck. You've got his collar, and Bao has got your belt, and Hob has got Bao, and all four of you go over in a heap in the scuppers like a dropped tray.
"I lost my glasses," shouts Anselm.
"You're wearing them!" you all scream back at him.
@set anselm+2, bao+1, lumen+1
-> n4_end

#n4b
You reach him, and the wave reaches you both. For one long green second you're over the side. Then you're not. A cold hand has you by the scruff, and it sets you back on deck like a kitten.
"—oblige me," says a voice in your ear, icily, through all that water, "by not drowning, when I've gone to the trouble of being seen—"
There's no one there. There's just a small light, going down and down into the dark, looking furious with itself.
@set anselm+1, ilvane+2, ilv_saved
-> n4_end

#n4c
You don't get there. Thessaly does. You'd forgotten she's four hundred and something and has done this before. She walks across the deck as if it were a lawn, picks Anselm up by the coat, and says a word to the wave.
You don't know the word. The wave does. It goes around.
"One of Ottoline's," she says afterwards, wringing out her hair. "I never got the hang of the ending. It's meant to have a rhyme in."
@set anselm+1, thessaly+2
-> n4_end

#n4_end
In the morning the sky has been washed and hung out. The storm has turned up the sea floor, and all sorts of things are bobbing round the hull: spars, bottles, a chair. There's a glass float in a net, with something brass inside.
@set letter:I
**I**.

"M, A, R, I," says Oye, who's been keeping them on the chart table in a row. She pushes them about with one finger. "I don't think it's a map. I don't think it's initials." She's gone rather still. "You know what I think? I think it's somebody's name."
Hob gets up and goes on deck. Through the skylight you can see his boots. They stay there until the tea's gone cold.
@set clue_name, oye+1
-> SIT:VOYAGE

#isl_quillet Quillet, Where Words Go
@set fact:olelo
In Quillet everybody carries a notebook on a string.
"We lose one a night," explains the innkeeper. "Each of us. It might be *spoon*. It might be *Wednesday*. My husband woke up without *sorry*, and that was a difficult year." She consults her notebook. "You sleep on the... the flat soft. With the feathers. Top of the stairs."
It isn't an illness. In the eaves of every house on the island there are wanderers like small brown moths, with writing on their wings. They live on names. They always have. The islanders used to feed them, Oye finds out in the chapel library: old words that nobody needed. Then a gentleman from the College came, paid for the whole collection, and took it off in crates.
"He said it'd be safer," says the innkeeper.
"Safer for whom," says Oye. She has got her teeth set. She was the first person from her island ever admitted to the College, and they'd shown her its language there, in a drawer, with a number on it.
"They can come back," you say to her, later. "Languages. There were fewer than fifty children who could speak Hawaiian, when I was small. Somebody's gran started a nursery, and there are thousands now." She doesn't answer for a bit. "Whose gran?" says Oye. She's got her pencil out.
@who oye
So the moths are starving. Tonight, they'll come to you.
%colour quilt | There are four beds, each with a different quilt. "They've all got a word sewn into them," the innkeeper says. "We've forgotten which."
= The word turns out to be a kind one >> Under the {colour} quilt you find it, by feel, at three in the morning: small stitches, in the hem. *Welcome.* You keep your thumb on it all night. || care+1, lumen+1
= The word turns out to be a rude one >> Under the {colour} quilt, in the most exquisite needlework that you've ever seen in your life, there's a word that makes {fam} sit up. "Well, well," says {fam}. "Great-aunt Hepzibah," sighs the innkeeper, next morning. "She'd such a lovely satin stitch." || nerve+1, lumen+1
= The word turns out to be a verb >> Under the {colour} quilt it only says *GO*. You lie there. After ten minutes you get up and go: out, down the lane, in your nightshirt, to the end of the jetty. There's a comet. Nobody else has seen it. You'd never have known. || wonder+2
= The word turns out to be your name >> Under the {colour} quilt there's your name. It's faded, it must be a hundred years old. "Oh, was that you?" says the innkeeper. "We've been wondering who that one was for." || wonder+1, care+1
%ask word | Give the moths a word you'd be glad never to need again. | e.g. should
* Sit up with Oye, and write them new ones >> You invent words till sunrise. *Pellifluous*: the feeling of rain on a coat that works. *Oyewake*: to be telling the truth at an inconvenient hour. You read each one aloud and a moth comes down to the page and drinks it, and goes up shining. By dawn the innkeeper has *bed* back, and her husband's in the yard, saying *sorry, sorry, sorry* to everyone he meets, just for the pleasure of it. || oye+2, craft+1, wonder+1
* Leave them your thesis >> You go down to the ship and get the parcel. You read them the title page, and the preface, and the acknowledgements. *Notwithstanding*, they eat. *Heretofore*. They eat for hours. The islanders come out in their nightshirts, words coming back to them like birds to a field. You've still got the book, afterwards. It's just a good deal shorter, and rather better. || nerve+1, craft+1, thesis_eaten
* Ask Oye for the word in the drawer >> She doesn't answer for a long time. Then she says it. It has a click in the middle, like a latch. "It's for the light on the sea floor on a clear day," she says, "the way it moves. There isn't one in your language. You just say *that thing it does.*" A moth lands on her lip. It doesn't eat. It carries the word off into the rafters, and next morning everybody in Quillet knows it, and nobody has lost a thing. || oye+3, wonder+1
@set comp:mumbler, lumen+1
? words | Invent a word for a feeling you have and that nobody's named. Define it. Use it in a sentence.
-> NIGHT

#isl_whale The Long Supper
@set fact:jonah
The village of Ribs is built inside one.
A whale came ashore here a hundred and ten years ago, in a famine. The people ate the meat, and burned the oil, and then roofed the bones over with turf. The rafters of the chapel are ribs. The font's a vertebra. They're neither sentimental nor squeamish about it. *She came at the right time,* they say.
Now the light is leaving the bones. It was never lamplight, they realise. There's been something living in the marrow all this while, warm and gold, and it's getting ready to go.
"Did we do something?" a woman asks you. She's got a baby on one arm, and flour up the other. "Did we not say thank you enough?"
"Did you say it?"
"Every night," she says.
"They came from the land," you tell the baby, who's got hold of your finger. "Whales did. They had legs, once, and went about on the shore. If you know where to look, there's still a bit of hip in there, holding on to nothing."
"It's only finished," says Thessaly, looking up. "They do finish."
@who thessaly
Hob has been invited to cook. He's standing in the middle of the chapel with his sleeves rolled, being shown the kettles. There's a painting on the end wall, done in fish glue and soot: the last ship to visit. You can make out a young Hob, being sick. Ottoline, pointing at something. Thessaly, precisely the same as now, looking the wrong way.
Next to Ottoline there's a patch where the plaster is quite clean. It has the shape of a person. It has its hand in hers.
@set clue_paint
%still ribs | You lean your back against a rib. / It's smooth. A hundred and ten years of people have leaned here. / Somebody's stirring something. Somebody laughs, in the next room. / You're inside of something that was kind.
* Help Hob feed everyone, by the last of that light >> It takes all night: broth, dumplings, bread. As each person finishes they touch the wall and say thank you, and the gold goes down by a finger's breadth, like a lamp being turned low by somebody who doesn't want to wake you. "This is all it is," Hob mutters, up to his wrists in dough. "This is all I ever knew how to do about anything." || hob+2, care+2
* Sit with Thessaly beneath the painting >> "I looked away," she says. "That's what I'm doing, there. There was a bird. I thought, I'll look back in a minute." She studies her own painted face. "Will you tell me when it's happening? When it's one of the ones I ought to look at?" You tell her: it's happening now. She turns around, and looks at you, and goes on looking, with her whole four hundred years. || thessaly+3, wonder+1
* Follow the light when it goes >> Just before dawn it rises out of the roof like breath on a cold day. You run after it down the shingle, through the shallows, and it lets you come quite close. In it you can make out, tiny as frost, everybody who ever sheltered there. It goes under. Far down, at once, other lights come to meet it. Something is always hungry. Something is always being fed. || wonder+2, nerve+1
@set comp:marrowlight, lumen+1
? supper | Someone's generosity has been holding up your roof for years. Whose? What would you cook them?
-> NIGHT

#isl_oriel Oriel, Where the Water's Late
@set fact:eight
At Oriel the sea is so still that they shave in it. But the reflections come slowly. You lean over the quay, and nobody looks back; and the old women mending nets say, "Give it a minute, love. It's got a way to come."
%colour pebble | The children have a game. You drop a pebble in, and it's seven years before you hear the splash; but if you're quick you can hear somebody else's. There are four in the bowl.
= You hear a splash, and a laugh >> You drop the {colour} one, and out of the water, from seven years ago, there comes a *plop,* and a girl's voice: "I bet you an ice cream that somebody hears this." You put an ice cream down on the edge. It's gone when you look again. You never do work that out. || wonder+2
= You hear a splash, and an argument >> You drop the {colour} one. *Plop.* "—not leaving you, Bernard, I'm going to the shop—" The old women look at each other. "She did, too," one of them says. "She went to the shop. She got the milk. They're ever so happy." || lumen+2
= You hear nothing at all >> You drop the {colour} one, and it's quiet. "Then no one was here," says a small boy, solemnly. "Seven years ago. It was only sea." You both listen to it, for a bit: just the sea, by itself, not knowing it'd ever be heard. || care+1, wonder+1
= You hear yourself >> You drop the {colour} one, and there's a *plop*; and then somebody clears their throat. "Er," says your own voice, older, and rather amused. "It is the good chair, by the way. The one with the wonky leg. You'll see." || wonder+2, nerve+1, goodchair
It's *seven years* late, it turns out. The children thrill themselves by looking down and seeing nothing. The old come to see their friends.
"It's like starlight," you tell Perigee, who's lying on their stomach with their chin on the edge. "It's only news. It takes as long as it takes."
"Even the Sun?"
"The Sun's eight minutes late. If it went out, you'd have time for a boiled egg, and you'd be none the wiser."
@who perigee

They're looking down at someone of twenty-one, in spangles and a black eye, practising a smile.
"I'd forgotten I did that," they say. "I used to practise it till my face hurt. Look at them. They think that if they stop it'll all come down." They reach out a finger, and don't quite touch the water. "Oh, you daft little article. Go to bed."
Then your own face comes up, out of the green, seven years younger than you are.
* Tell them one true thing >> They can't hear you, of course. But they turn their head slightly, as you would for a voice in the next room. You remember it. You actually remember it: a night at the College, late, when for no reason at all you'd felt somebody be kind. || wonder+2, care+1
* Show off >> You do a handstand. You nearly go in. You point to your boat, your muscles, your ridiculous friends. Below you, the young scholar in the good collar puts a hand up to their mouth, and starts to grin. || nerve+2, perigee+1
* Leave a message for whoever will be looking up in seven years >> You take Perigee's greasepaint, and write it across your own palm, and hold it to the water, and keep it there until your arm shakes. "What did you put?" they ask. You show them. They're quiet. Then they hold their own hand out next to yours. || perigee+2, wonder+1
"I'd have got into that one's trunk as well," says {fam}, looking down at the water.
@set comp:laggard, lumen+1
? mirror7 | Go back seven years. Where are you standing? What are you wearing? You can get one sentence through. What is it?
-> NIGHT

#isl_nine Ninefold
@set fact:movingday
"You've come on Moving Day!" cries a man with a wardrobe on his back. "*Mind the piano!*"
On Ninefold there are ninety houses, no two the same size, and once a year, on one day, everyone moves. A family that's had a baby goes up one. A widower goes down two. Everybody lines up in order, smallest to largest, and at the sound of a conch they all step sideways. It takes four minutes. It's been working for three hundred years.
"They used to do this in New York," says Oye. "The first of May. Every lease in the city ran out at nine in the morning, so a million people all moved house at once. You couldn't get a cart for love or money." She steps over somebody's bath. "They kept it up for more than a hundred years."
This year it's jammed. The conch has blown twice. Eighty-nine households are standing in the road holding lamps and cats, and it's all because of one small shut blue door.
"That's Wilf," they tell you. "He's in Number Nine. It's a starter house. He's six foot four."
You knock. You go in on your hands and knees. Wilf is folded up beside the hearth with his chin on his shins.
@who anselm
"It fits fine," says Wilf. "It always has."
Anselm, who has crawled in after you, looks around at the tiny shelf, and the tiny cup, and the place on the beam that's been worn smooth by the top of a head. "I had a name like that," he says. "It was a perfectly good name. Lots of people were fond of it. I kept on thinking that if I hunched a bit more..." He passes Wilf a scone. "I won't tell you it doesn't pull, coming out. I'll just say you wouldn't believe the ceilings."
* Measure Wilf >> You do it very seriously, with a tape and a pencil. You write the figure down and let him look at it. "Oh," he says. "Well, that's just arithmetic." || craft+1, anselm+1
* Ask what he'd miss >> It takes him a while. It's the window: it frames one star, in November. So you go out, find the house that he ought to be in, and lie on the floor of every room, until you find a window that does it too. || care+2, wonder+1
* Get stuck in the door >> It's not on purpose. It takes nine people to get you out, and by then Wilf's outside helping to pull, and he's standing up straight, and nobody mentions it to him until he's noticed. || nerve+1, anselm+1, junie+1
-> isl_nine2

#isl_nine2
%colour hat | You can't stand in the road with no hat on, it's Moving Day. A boy comes round with a barrowful. Whichever hat you take, that's whose house you're in tonight.
= It's the smallest house in the row >> The {colour} hat belongs to Number One. You sleep with your feet out of the window. In the night somebody puts socks on them. || care+1, lumen+1
= It's the biggest, and it's haunted >> The {colour} hat's from Number Ninety. "There's a ghost," says the boy. There is: she's called Pam. She wants to know who won the election. You break it to her gently. "Oh, him," says Pam. "Well, I shan't come back for that." || nerve+1, wonder+1
= It's the one with the band practising in it >> The {colour} hat's from Number Forty. It's nine tubas. "Do you mind?" they ask you, at midnight, so nicely. By one o'clock you're on triangle. || lumen+2, nerve+1
= It isn't a hat, it's a cat >> You put on the {colour} one, and it purrs. "That's Susan," says the boy. "She lives everywhere." You go where she goes. You have four dinners. || wonder+1, lumen+1
The conch blows. Ninety households take one step sideways. All down the hill the doors shut, one after another, like a card trick; and all the windows light up at once, with different people in them.
You're given a slice of cake in a house that was someone else's four minutes ago. There's a wanderer in the chimney, apparently, a fat pink thing like a shrimp. They've always had it. It's the one that blows the conch.
"What was it like, before?" you ask. "When it was somebody else's?"
"Bit peachy," says the woman, looking round her at the walls. "I'll soon fix that."
@set comp:conchling, lumen+2, anselm+1
? house | What have you outgrown, that you were fond of? How did you find out?
-> NIGHT

#isl_pearls The String of Pearls
There's no island at this mark. There's just a cross on Ottoline's chart, a time, and four words. *Lights out. Get in.*
"It doesn't say what for," says Teo, reading it over your shoulder.
"It's Otti," says Hob. "If it was sharks, she'd have put mind the sharks. She was very fair."
@who bao
So you do. An hour after sunset, a bit before the moon: masks on, lamps off. The reef's a darker piece of dark. You hang there holding Bao's wrist and the anchor line and you can't see your own hands. You think, *well, this is ridiculous.*
And then someone strikes a match, down in the coral. It's blue. No, it's not blue. It's the blue that they're trying for when they make the others.
Another, just above it. Another above that. A row of small bright beads, going up through the black water, each one hanging where it was put. Then somewhere to the left, a second string. Then there are twelve of them. Then it's the whole reef, quietly, everywhere, unbuttoning itself in lines of light.
Each of those is somebody no bigger than a sesame seed. It's spitting stars and swimming away from them, for love.
One comes up in front of you. It goes up past your chest, and past your mask, dot, dot, dot, so close it lights your own eyelashes.
You've studied the sea for ten years. You find you'd forgotten to mention to it how you felt.
* Take off a ring, and put it back on the other hand >> Nobody officiates. Bao sees, though. Back on deck, wrapped in a blanket, teeth chattering, she signs, very formally: *You may now kiss the ocean.* So you lean over the side, and you do. It's an ordinary silver ring. It has never been ordinary since. || jewel:searing, wonder+3, bao+2, wed_sea
* Stay until your air's nearly gone >> You come up shaking, laughing, unable to feel your feet. Everybody's leaning over the rail. "What was it?" they say. "What did you see?" You open your mouth. You close it again. You hold your hand up, flat, and lift it slowly, dot, dot, dot; and Bao, beside you, is doing the same. || nerve+1, wonder+2, bao+1
* Swim back up and fetch the rest of them >> You get everyone in, even Hob, who can't put his face under and is held up by Teo like a tray. Eight people in the dark, in a ring, holding hands, with stars going up in between. No one can say anything. It's the only time in four years that no one does. || care+2, hob+1, teo+1, anselm+1, perigee+1
@set comp:pearlstringer, lumen+3
%still after | Later, wrapped up on the deck, you find you've got one hand flat on your own chest. / In. / It's still in there: dot, dot, dot. / Out.
? pearls | Write about a time the world showed off for you. Get the exact colour down. Spend the whole page on the colour, if you like.
-> NIGHT

#isl_cold Cold Harbour
@set fact:hotwater
Here it snows upward.
It rises off the sea in slow grey flakes, past the windows, past the weathercock, and up. "It's the dead," says the harbourmaster, a brisk woman in three hats. "Not people dead. Just bits. Little drifting things that lived up top and died and sank. Snows down there day and night, always has. Feeds everything. Only here, some goes back up. Homesick, I suppose."
%colour scarf | "You'll want a scarf," says the harbourmaster, and shakes out a sack of them. "They're lost property. They get lonely." Four to choose from.
= It's a scarf with a past >> The {colour} one smells of pipe smoke and geraniums. Whenever you're about to say something stupid it tightens, very slightly. "That was my uncle Bertram's," says the harbourmaster. "He was a diplomat." || care+2
= It's a scarf that isn't finished >> The {colour} one's still got the needles in. You wear it like that. All that day people stop you in the street and do a row. By evening it's nine feet long, and you've met everybody. || lumen+1, care+1, craft+1
= It's a scarf that wants to go home >> The {colour} one pulls. You follow it, out of the square, up an alley, to a green door; and a man opens it, looks at the scarf, and sits down on the step. "I lost that on my honeymoon," he says. || care+2, wonder+1
= It's an eel >> The {colour} one's an eel. "Sorry," says the harbourmaster. "That's Kevin." || nerve+1, lumen+1
"Go careful with your snowflakes," the harbourmaster tells you. "There was a farmer in Vermont who took five thousand photographs of them. Bentley. He caught them on black velvet and held his breath. It was him that said there were never two the same."
In the square there's a statue: four figures, arms round one another's shoulders, in bronze. It has gone green. Someone's put scarves on them.
@who thessaly
"We found their lost sledge," says Thessaly. "It took an afternoon. I told Ottoline it was silly, to stop for a sledge. I said we were busy." She brushes the snow off her own bronze nose. "They polish it every year. She said they'd have it done. She said that some day I'd come by on my own and need to know I'd had friends."
The fourth figure has no face. The bronze is smooth there, like a pebble. But she's the only one of the four who's looking at the others. The sculptor caught that much: how she stood, how her whole body leaned toward Ottoline, like a plant in a window.
@set clue_statue
* Help them find something lost >> There's always something. This year it's a goat. It takes you all day, and it's on the chapel roof. By the time you've got it down, you can't feel your face, and there's a child asleep on your shoulder, and Thessaly is carrying the goat. "I see," she keeps on saying. "Oh, I see." || thessaly+2, care+2
* Polish the statue with her >> You do an elbow each. She works slowly round to the blank face. She polishes that longest. "I'm sorry," she says to it. "I'm sure you were one of my favourites." || thessaly+2, wonder+1, clue_statue
* Lie on your back in the square and let it snow away from you >> After a minute or two you can't tell whether the snow's going up or you're going down. Everything that drifts is feeding something. You stay until Hob comes out, says you're a pair of idiots, and lies down as well. || wonder+2, hob+1
Bao's been walking round it with her head on one side. *If they did us,* she signs, *that one'd be you.* She's pointing at the one who's looking at the others.
@set comp:upsnow, lumen+1
? statue | If a town put up a statue of you and your friends, for something that took you an afternoon, what would it be for?
-> NIGHT

#isl_mallow The St. Mallow Fête
@who hob
Bunting. A brass band, coming to grips with something. A marrow the size of a child, in a bonnet.
"There's a tea tent," Hob says reverently.
%colour tombola | There's a tombola. It's run by the vicar, who won't tell you what the prizes are, on moral grounds. Four tickets left.
= You win the coconut >> The {colour} ticket's the coconut. "It's been the same coconut since the war," the vicar confides. "People win it, and they give it back. It's not really about the coconut." You give it back. He writes your name in the coconut book. || care+1, lumen+1
= You win the vicar's own raffle ticket >> The {colour} ticket wins you another ticket. That one wins you a third. "It goes on for some time," says the vicar. "It's meant to be a metaphor." At the ninth ticket you win a sponge. || wonder+1, lumen+1
= You win a mystery >> The {colour} ticket's got writing on it already: *THE TEASPOONS. Ask P. Crumb.* The vicar goes white. "That oughtn't to be in there," he says. "That's still an open case." || wonder+2, teaspoon
= You win second prize in the marrow competition >> "But I didn't enter," you say. "No," says the vicar, looking at the {colour} ticket, and then behind you, at a very large man holding a very large marrow, who has just started to cry. You give him the rosette. He insists that you hold the marrow. || care+2
St. Mallow has held its fête on the first Saturday of September since the Flood, and it takes more than the end of the world to put it off. You've been there forty minutes, and won a coconut, when someone in the preserves tent begins to scream.
It's four o'clock. On the grass, between the chutneys and the curds, lies Mr. Aldous Penhallow: churchwarden, harbour treasurer, and for nineteen years the judge of the jam. There's a spoon in his hand. In front of him stands a row of open jars.
"*He'd only just tasted mine,*" wails Miss Ivy Rusk.
-> sm_crumb

#sm_crumb Miss Crumb
@set fact:hyper
@who crumb
"Dear me," says somebody at about the level of your elbow.
The thing in her lap goes in and out in frills, like a lettuce. "It's only geometry, dear," she says, when she sees you looking. "You add a stitch every so often, and it runs out of room to be flat. The mathematicians couldn't make a model of it for a hundred years. They'd all used paper. And then in 1997 a Dr. Taimina picked up a hook."
She's eighty or so, pink and fluffy, and is sitting in a folding chair with an enormous amount of crochet in her lap. She hasn't stopped working. "Philippa Crumb. I have the cottage by the pump. You're the Reckoner; it's the hands. I wonder if you'd be very kind, and be my legs? Mine are no use on grass. And they will all look at the jam, you know. People do look at jam. It's what's in front of them."
"You don't think it was the jam?"
"I think it's very like the business with the curate's ferret," says Miss Crumb. "But I'm a silly old woman, and I should like some facts. The constable's boat won't be here until six. You've time to look into four things, I'd say, if you don't dawdle over the cakes." Chain three, turn. "Do come back and tell me. I'm so fond of being told."
"Have you done this before?" you ask her.
"Oh, no, no. One just notices. There's only the one open matter, and it's a very little thing." She turns her work. "Nineteen years ago last June, somebody took a teaspoon from the tea tent. Fiddle pattern; St. Mallow on the handle. There were four strangers in the island that day, off a boat, and I can only ever remember three. It's most unlike me."
-> sm_hub

#sm_hub The Investigation
[!smc] The band has been asked to stop, and has compromised by playing quietly. You've time for four enquiries.
[smc=1] Miss Crumb has finished a row. Three enquiries left.
[smc=2] "Mm," says Miss Crumb, counting stitches. Two left.
[smc=3] The light's getting long. One more, and then you'll have to say something.
[smc>=4] The church clock says a quarter to six. That's all there's time for. Everyone's in the tea tent, looking at one another's cups.
*[!n_sm_body & smc<4] Look at Mr. Penhallow -> sm_body
*[!n_sm_jam & smc<4] Examine the jam, and Miss Rusk -> sm_jam
*[!n_sm_wife & smc<4] Talk to the widow -> sm_wife
*[!n_sm_neph & smc<4] Find the nephew who paints -> sm_neph
*[!n_sm_doc & smc<4] Offer Dr. Fenwick a hand -> sm_doc
*[!n_sm_flag & smc<4] Walk down to the harbour for some air -> sm_flag
*[!n_sm_lunch & smc<4] Ask who he ate his lunch with -> sm_lunch
*[smc>=1] Go back to Miss Crumb, and say who did it -> sm_accuse

#sm_body
@set smc+1, craft+1
You've handled a good many specimens. He's a big, neat man with jam on his cuff. There's no sign of a struggle, no smell of almonds or anything else they have in books.
A little girl called Posy is hovering. She was running the hoopla. "He was funny before," she says. "At three. He came for a go, and he couldn't hold the hoops. He said his fingers had gone to sleep. He said his lips were all fizzy, like sherbet. He laughed about it."
Three o'clock. The jam judging was at half past.
{i:In the log: Numb lips and fingers, half an hour before he touched the jam.}
-> sm_hub

#sm_jam
@set smc+1, care+1
Seven jars. You dip a clean spoon, sniff it, and look. Then, since you've a constitution like a horse and a familiar with excellent instincts, you nod to {fam}, who tastes the edge.
"That's damson," says {fam}. "It's a bit set. It's not murder."
"Nineteen years," Miss Rusk is sobbing. "Nineteen years he's given me second. I said I could kill him. I said it in the post office. I said it to the vicar." She grips your arm. "He told me on Thursday that this year he'd got something more important than jam to announce. He said it'd be a sad day for the island. I thought he meant marmalade."
{i:In the log: Nothing wrong with the jam. Penhallow was going to announce something about the island.}
-> sm_hub

#sm_wife
@set smc+1, care+1
Mrs. Dilys Penhallow is in the vestry, washing up. She isn't crying. She's washing the same cup.
"They'll say I'm hard," she says. "Thirty-one years. He was a good, dull, honest man, and I'd got used to it, and I don't know what I'm to do with the evenings." She puts the cup down very carefully. "He'd been up all night with the harbour books. There was money coming in that shouldn't be. It was from the mainland. *Someone's been selling our lights, Dil,* he said to me. *Out of the bay, by the jarful.* He was sick about it. He said he'd give the man the chance to own up first. Over a decent lunch. That was Aldous all over."
{i:In the log: Someone on the island was selling wanderers to the mainland. Penhallow knew, and had given him a chance to confess.}
-> sm_hub

#sm_neph
@set smc+1, wonder+1
Tobias Lark, the nephew, is behind the coconut shy, being sick with nerves. He's in debt to three people and a horse. He inherits a clock.
"I liked him," he says wretchedly. "He bought my pictures. He hung them where people could see." He's been painting the bay every night this week. He shows you, because he can't think what else to do. The most recent is still tacky: midnight, the headland, and all along the shore a glow in the water, a dull rust-red.
"It's been like that since Wednesday. I told the doctor, as it's his job to put the flag up. You know. For the shellfish." He blinks. "He thanked me. He said not to go worrying people before the fête."
{i:In the log: Red tide in the bay since Wednesday. The shellfish would be deadly. The doctor knew.}
@set sm_red
-> sm_hub

#sm_doc
@set smc+1, wonder+1
Dr. Garrick Fenwick is a handsome man with a handsome watch. "It's his heart, I'm afraid," he's saying. "I'd warned him. Unless of course the jam..." He shakes his head sorrowfully in the direction of Miss Rusk.
His consulting room is just across the green. He lets you wash your hands there. It's very well fitted out, for an island doctor: brass taps, Turkey carpet, and on the desk a lamp which burns with a clear unwavering blue, though there isn't a College supply boat for two hundred miles. Beside the lamp is an invoice, face down. You can read the crest through the paper. You ought to know it. You wore it on your pocket for ten years.
{i:In the log: Fenwick is being paid by the College of Soundings. He says it was heart, and he hopes it was jam.}
@set sm_crest
-> sm_hub

#sm_flag
@set smc+1, nerve+1
The harbour is empty, everybody's up at the fête. On the mole there's a flagpole with a red flag flying, and a notice pinned beneath it: **NO SHELLFISH TO BE TAKEN. BY ORDER, G. FENWICK, M.D.** It's dated Wednesday.
You're an ink person. You put your thumb on it.
It smears.
It hasn't rained since Tuesday, and there's been a drying wind. This was written today. And the flag's halyard is dark with wet, where somebody's hands have hauled on it in the last hour or two, straight from washing them.
There's a pair of old men on the bench. "Red flag? Went up at two," one of them says. "Nearly had cockles for my dinner. You'd think he'd have said."
{i:In the log: The shellfish warning went up at two o'clock today, and was backdated to Wednesday.}
-> sm_hub

#sm_lunch
@set smc+1, craft+1
"With the doctor, dear," say the ladies of the tea urn. "One o'clock, on the vicarage terrace. Ever so civilised, there was a cloth."
You go and look at the terrace. The table's been cleared. The ferns have not. Someone has tipped a plateful of mussels, whole, cold, untouched, in among the roots of the vicar's best maidenhair.
One plateful. In the scullery there are two plates. On one are two dozen empty shells, stacked very neatly, by a tidy man.
{i:In the log: Penhallow had mussels at one with Dr. Fenwick. The doctor hid his instead of eating them.}
-> sm_hub

#sm_accuse The Tea Tent
@who crumb
Miss Crumb has crocheted what seems to be most of a hammock.
"Now, then," she says. "I expect you've been cleverer than I have. Who was it, dear?"
* Miss Ivy Rusk, with the damson jam -> sm_wrong
* Mrs. Penhallow, for reasons of her own -> sm_wrong
* Tobias Lark, for the clock -> sm_wrong
* Dr. Fenwick, with the mussels -> sm_right

#sm_wrong
"Mm," says Miss Crumb. It's the kindest and most terrible sound you've ever heard. She does three more stitches. "It's only that the poor man's lips were tingling at three, dear. Little Posy told me, she brings me my buns. And jam wasn't until half past. So I did wonder about lunch. And then I wondered, who is it that hangs up the flag?"
You feel yourself going slowly crimson from the collar up.
"My cousin Edwin was just the same," she says comfortably. "Such a brain. He looked for his spectacles for a week."
@set comp:redtide, sm_done
-> sm_reveal

#sm_right
You lay it out. Your voice hardly shakes. The bay glowed red on Wednesday, and one man was told of it. Nobody warned the island until two o'clock, an hour after lunch. There were two plates of mussels. One of them was fed to a fern.
"Oh, well done," says Miss Crumb, and for a moment the fluff parts, and you can see right down into the works, bright and exact and quite without mercy. "He's so like the boy who used to bring the eels. Charming manners. He always told you the scales were broken before you'd looked at the scales."
@set comp:redtide, sm_done, sm_solved, craft+2, wonder+1
-> sm_reveal

#sm_reveal
He'd been selling the lights out of the bay for eleven years. A hundred and forty jars. He needed the money, he says, when the constable has him by the sleeve; and then, bewildered, as if it might still get him off: "They're only plankton."
It was the crate in his cellar that did for him. You and Bao carry it down to the water between you. A hundred and forty jars, and the lids are stiff. All of St. Mallow comes to help, still in their good hats. Miss Rusk opens thirty by herself. She's got the wrists for it.
As the last lid comes off, the bay lights from one end to the other.
"There," says Miss Crumb from her chair, in the blue of it, winding up her wool. "That's nice. I do like things put back." She presses something soft into your hands. It's a tea cosy, or possibly a hat. "You've a good eye. You only want to trust it when it's looking at something dull."
They give Miss Rusk the first prize for damson. It's unanimous. She sleeps with it under her pillow for the rest of her life.
"And this," she adds. It's a silver thimble that somebody's made into a ring. "It was given me by a jewel thief. It stops one from being hurried."
@set jewel:thimble, item:Miss_Crumbs_tea_cosy, lumen+3, hob+1, knows_jars
? village | Who in your life would make a surprisingly good detective? What small dull thing would give *you* away?
-> NIGHT

#c4_end The Edge of the Chart
@who oye
Junie's plane comes down like a dropped tray, on a morning of no wind at all. She's brought biscuits, scandal, and a newspaper, and she doesn't say anything about the newspaper. She just puts it on the table.
**COLLEGE OF SOUNDINGS TO LIGHT THE WORLD. New deep-water dredge to open southern shelf. "An inexhaustible resource," says Chancellor.**
Underneath there's a map. It's a very good map. It shows where every kind of wanderer is to be found on the southern shelf, and in what numbers, and at what season, and how best to approach them without giving alarm. There are two hundred and six.
You know the map. You ought to. You drew it.
The brown paper parcel's still at the bottom of your trunk. You don't need to open it, now. You go and stand on deck. You hold on to a rope.
You called it *A Catalogue of the Wanderers of the Southern Shelf*. You thought it was a book about how marvellous they were. In the acknowledgements you'd thanked the College for its unwavering support.
"I read it," says Oye, from behind you. Her voice is cracking. "I read it out loud, in funny voices. I never saw it either."
Teo doesn't ask for a heading. She's already putting the wheel over, north, toward the city.
* "I have to put this right." >> "We," say about five people. || nerve+1, vow_right
* "I didn't know." >> "No," says Thessaly. "And now you do. That's the worst part over. Well. It's the worst part started." || care+1, vow_know
* Say nothing. Go below, and open the parcel at last >> You read it straight through, all night. It's good. That's what is unbearable. Every line of it is in love. || wonder+1, craft+1, vow_read
"I sat on that map for a month," says {fam}, in your collar. "It was warm. I never read it, either." It's the nearest thing to a hug that you've ever had from {fam}, and it goes on until you're out of sight of land.
? catalogue | Write about something you made with love that was used for something you didn't intend. Or: what do you owe to the things you know a great deal about?
-> b_open : North, then

`);
