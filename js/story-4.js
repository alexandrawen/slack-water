/* Slack Water: Meridian, and Halfmoon */
(window.STORY = window.STORY || []).push(String.raw`
#c5_open Meridian
@ch 5
@age 32
In the morning you leave the hearse with Fitz, and walk in like anyone. You'd smelt the city for two days before you saw it: coal, chestnuts, wet stone, ambition.
You'd forgotten it was beautiful. You had been hoping that it wouldn't be. Every street has its lamps, tall as birches, blue as the heart of a flame. Under them people are reading, falling in love, selling fish. Nobody's afraid to walk home. It's hard to hate a thing like that. It'd be so much easier if they were using it for something wicked.
You stop beneath one. You've walked under these every day for ten years. You put your palm on the cold glass.
Four notes, falling.
Beside you Anselm takes off his glasses and wipes them, and goes on wiping.
"How many are there?" asks Perigee.
You know this. It was a question in the entrance exam. "Forty-one thousand," you say.
-> c5_tram

#c5_gate The Gate
You had thought you might have to break in. Instead the porter says your name, rather shyly, and asks if you'd sign his copy.
There's a dinner. It turns out you're famous. Your *Catalogue* is in its ninth printing, with a new foreword and all the adjectives taken out. The Chancellor himself takes your hand in both of his: Merriman Gault, silver, twinkling, the sort of man who remembers your birthday, having asked someone to write it down.
"We've kept your rooms," he says. "I always told them you'd come home."
"I was told he said, *They'll be back when the money runs out,*" somebody mutters, two places down.
And, my God, the *rooms*. The desk's by the window, and the good lamp's lit, and someone has put a bowl of your favourite pears out. You stand there, and it goes through you like a hook: how much you'd loved it. It wasn't only the work. You had loved being somebody who belonged to it.
"I don't like it here," says {fam}, very low. "You've gone all small."
%ask pear | What did they remember to put on the desk, to make you want to stay? | e.g. the blue teapot, a letter of apology
? belonged | Write about a place you belonged to that wasn't good for you. Be fair to it. Tell the truth about the pears.
-> c5_leila

#c5_leila A Footnote
@who leila
There's someone sitting in your armchair, in the dark, with her boots on your desk.
"Page three hundred and eleven," she says. "You say the azurlings winter off Cape Sorrow. They don't. They winter off Cape Lorne. I've been waiting for two years to tell you."
Dr. Leila Haddad. You came up in the same year. She beat you in Hydrography. You beat her in Taxonomy. For ten years you'd corrected each other's work in the margins of library books, in pencil, growing gradually more personal. You've never actually had a conversation. She has ink on her chin. She looks as though she hasn't slept since the spring.
"They've got me doing safety for the lamps," she says. "I test the ampoules. I'm to sign a paper to say there's nothing in there that can feel." She takes her boots off your desk. "I haven't signed. I have been not signing for seven months, I've claimed to have lost my pen. I came to see if you'd turn out to be a coward, because if you are, I'm really very tired, and I could stop."
@set met_leila
* "Cape Lorne?" >> "Cape Lorne," says Leila. Her mouth twitches. "I've got the soundings." "Show me." By the time that you both remember about the end of the world, it's half past two, and you've got your heads together over a chart, and she smells of pencils. || leila+2, craft+1
* "I'm not a coward. I'm just late." >> "Late's fine," she says, after a moment, not quite steadily. "I can work with late." || leila+1, nerve+1
* "Have you eaten?" >> She looks at you as if the question were in cipher. You give her the pears. She eats four. Halfway through the third one, quite silently, she starts to cry, and she's so annoyed about it that you look tactfully out of the window. || leila+2, care+1
-> c5_works

#c5_works The Works
She takes you there by the service stair. You go down past the archives, the wine, the foundations, until the walls sweat and there's a hum in your teeth.
The Works is as big as a cathedral. The wanderers come in at one end by pipe, straight from the dredgers. You'd thought they'd be in tanks. They aren't in tanks. There's a long, long line of girls in white gloves, and a press.
"Does anyone ever ask?" you say to the nearest of them. She can't be more than seventeen.
"Ask what, miss? Sir?" She doesn't look up. The gloves go on moving. "They ask us to be quick."
You'll not write down what it does. It's very quick, and quite clean. At the far end there's ink.
It's the most beautiful ink you've ever seen.
"They only shine for so long when they're frightened," Leila says. She is talking to the floor. "So that's the efficiency gain, you see. In the new process. They found a way to keep them frightened."
On a plinth by the door, among other curiosities, stands a brass thing shaped like a seed. *Counterweight, origin unknown. Gift of O. Marsh, on the occasion of her resignation.*
"She had my job," says Leila. "Thirty years ago. She threw it through the Chancellor's window."
@set letter:S, saw_works
It's an **S**. You put it in your pocket. No one stops you. It's only a curiosity.
-> c5_offer

#c5_offer The Chair
Gault isn't a villain. It'd be a comfort, but he isn't. He sits by the fire with a rug on his knees and talks to you for an hour about the infant wards, before the lamps. About the mines. About the winter that the oil ran out.
"I know what they are," he says. "I've read your book. I'm not a fool, and I would like you not to be one either. Every light there's ever been has come from burning something." He leans over. "Help me to do it better. The Chair of Soundings is yours. You'd write the quotas, and draw the lines. *This far; no farther.* If you walk out, I shall have to give it to someone who doesn't love them."
It's a good argument. You turn it over and can't find the seam.
Then from far below the floor, through forty feet of stone, you feel it. Four notes, falling.
* Take the Chair, and fight it from the inside -> c5_chair
* Refuse. Stand up in the Great Hall tomorrow, and tell them all -> c5_speech
* Say you'd like to sleep on it. Then go and find the others, and a very large bag -> c5_heist

#c5_chair From the Inside
@set route_chair
You take it. You see Leila's face when it's announced.
You write the quotas. They're good quotas. They get sent back, with thanks, a little larger. You draw a line on the chart, and in the following week the line's been moved, and someone has initialled it. The initials are yours. They're awfully like yours.
"It's a very humane document," the Bursar tells you. "Everybody says so. We've had it framed."
"Has anybody done it?"
"Done it?" says the Bursar.
It takes you eleven weeks to understand you aren't the brake. You're the *paint*.
But in eleven weeks a person with a brass nameplate can go anywhere, and be handed any key. So you do a great deal of filing. On the last night of the term you put on the gown, and go down with Leila and nine hundred feet of requisitioned hose, and you sign for all of it, in your very best hand, in triplicate.
~ craft+leila Open the great valves, in the right order -> c5_dark_hi / c5_dark_mid / c5_dark_lo

#c5_speech In the Great Hall
@set route_speech
Four hundred scholars, and a gallery. You've got the *Catalogue* in your hand. When you start your voice comes out as a squeak.
You look up. In the gallery there's a row of people who don't own a gown between them. Hob's got his arms folded. Oye is mouthing it along with you, as though it were a school play. Junie has brought *sandwiches*.
So you put the book down, and you just tell them. You tell them about Marguerite's plates, and Ives and his clock. About Corin Hale, with the green light coming and going between his ribs, asking which one was him.
"I counted them for you," you say. "I counted them, and I left out the only finding that mattered. They sing. I'd heard it for years. I put it down as a fault in the apparatus."
You ask them to turn the lamps off for one minute, only one, and listen.
~ care+oye Wait, in front of everyone -> c5_dark_hi / c5_dark_mid / c5_dark_lo

#c5_heist A Very Large Bag
@set route_heist
Perigee draws the plan on a tablecloth, in jam.
"It's a trapeze act," they say. "Everyone looks here." A dab. "So nobody looks there." They're to be the here. In the Great Court, at midnight, without a permit, on a wire strung from the clock to the chapel.
"And what am I?" says Hob. "I'm lookout, aren't I. I'm always lookout." "You're the diversion's diversion," Perigee says kindly.
It's Bao who goes down the intake pipe, with a rope on her ankle and a knife in her teeth. Leila has the keys. Anselm has the tea, in case. You've got a map of the whole system in your head, because once, for a prize, you'd drawn it.
Up above, a thousand people go *ooooh*.
"Now," says Leila.
~ craft+perigee Open the great valves, in the right order -> c5_dark_hi / c5_dark_mid / c5_dark_lo

#c5_dark_hi
@set dark_hi, wonder+1, lumen+2
It works. It works like a sum coming out.
"Is that us?" says Bao's slate, held up at the grating. "IS THAT US DOING THAT?"
All over the city, one street after another, from the river up to the hill, forty-one thousand lamps turn from blue to gold, and breathe in; and open; and go up.
-> c5_dark

#c5_dark_mid
@set care+1, lumen+1
It half works. Then a girl in white gloves gets up from her place in the line. She looks at you, and she looks at the last great valve, the one that's stuck. And she takes off her gloves.
"What happens to them?" she says. "If we don't?"
"The same as every day," you tell her.
"Right," says the girl. "Budge over."
They all do. It takes thirty of them, and they put their backs into it.
Out in the city, street by street, the lamps go from blue to gold, and open, and go up.
-> c5_dark

#c5_dark_lo
@set nerve+1, lumen+1, arrested
It goes wrong. There are bells, and boots. Someone's got you by the arm, and the Chancellor is standing at the top of the stair in his slippers, looking so sad.
"I'd have given you anything," says the Chancellor. You think he honestly would.
And then a small brown moth comes in at the window, and lands upon the lamp at his elbow. On its wings there's one word, with a click in the middle, like a latch.
That lamp opens. Then the next one does. It goes down the stair and out through the doors, passed along from lamp to lamp like a rumour: the word for the light on the sea floor.
-> c5_dark

#c5_dark The Night of the Dark
For the first time in thirty years, there's nothing lit in Meridian.
People come out into the streets. Somebody's crying. Somebody's calling a child's name. And then, a bit at a time, it goes quiet, the whole huge city, as if somebody had laid a hand on it.
They're all looking up.
"Mam," says a little boy, on somebody's shoulders, very clearly, into the silence. "Who did that?"
"Hush, love," says his mother. "It was always there."
They had forgotten it was there. There are people of thirty who've never seen it. It goes from the gasworks to the cathedral, like spilt salt, like breath, like a road: all of it, the whole white river. And up through the middle of it, singing, forty-one thousand small gold wanderers are going home by the only way that's open.
%still sky | Look up. / No: further. / It's been there every single night of your life.
Leila's hand is in yours. You're not sure who did that.
"Well," she says faintly, "I'm definitely sacked."
Somebody's got hold of your sleeve. You can't see who. "That was you," says Anselm's voice. "You did that. I'm only saying it now because you can't see my face."
? dark | Write about the darkest sky you've ever stood under. Who was next to you? What went quiet?
-> c5_after

#c5_after What It Costs
By morning there are carriages overturned, and a bakery on fire, and three wards at the infirmary lit with candles. No one dies. You check. You keep on checking, for weeks, until Oye takes the newspapers away.
By noon there's a price on you. By evening they've started to build new lamps. The dredge will go out in the spring; it has only been *delayed*.
"You didn't win," says Teo. She has the engine turning over. "I just think somebody ought to say so, before you find it out by yourself at four in the morning."
"I know."
"But they've seen the sky now," she says. "You can't sell them back the ceiling."
There's a problem, in a barrel, on the foredeck. Not all of the wanderers went up. Some thousands were too weak. They're lying at the bottom, hardly glowing. They need somewhere quiet, to begin with. Later on they'll need something to *live with.*
Leila puts down her suitcase. It's full of pencils. "Every port's shut," she says. "They've got a picture of the ship. It's quite a good picture."
"There's the river," says Thessaly. Everybody looks at her. "It's only that nobody ever thinks of it. It goes up."
@set leila+1, comp:lumenlamp
-> in_mabb : Up, then

#c6_open Halfmoon
@set fact:wayfind
@ch 7
@age 34
On the chart it's a curved scratch, like the mark of a thumbnail. When you get there it's three green islets, a lagoon you could read a letter through, and a village on stilts, whose people come out along the walkway with their arms folded.
The reef-warden is named Ruta. She's about forty, and has a scar like a zip and a very level eye. "You'll be the ones who put out the moon," she says. "It was on the wireless." Next to her, her wife Dell leans over to look into the barrel. "Oh," Dell says, "the poor little loves," and that, in the end, is that.
"My great-gran came here from eleven hundred miles off," says Ruta. "There was no compass. You learn the stars, where each one comes up. When it's cloudy, you lie down in the bottom of the boat and feel the swell through your back. There's one from the south, one from the east. You learn how they cross." She looks at your sextant. "That's a nice hat stand," she says.
Then they take you out in a canoe, and show you.
You'd known the word for it. *Shedding.* You put your face in the water, and it's as if somebody had carved a whole city in salt. White antlers. White domes. White lace. It's a mile of the loveliest dead-looking thing you've ever seen.
"It isn't dead," says Ruta. "It's empty. A reef's a partnership, see. There's the builder, and there's the light that lives in it, and pays rent. Last summer came in too hot. They fell out." She trails her hand. "It'll starve by next year. Unless something moves in."
You look at the barrel, and at four thousand small lights, all pressed up against the one side.
You look at your friends, sunburnt, wanted by the police, sitting in a row along the gunwale like cormorants.
"It'd take years," you say.
"Aye," says Teo. She's looking at the nearest hut, which is falling down. Her hands have begun to twitch. "I could do something about that joist."
{i:You'll live at Halfmoon for five seasons. You've four tides in each. The reef needs planting, and it won't forget what you chose.}
-> LIVE:halfmoon : Unpack

#hs1 The Dry
@age 34
Nobody here has heard of the *Catalogue*. You can't tell them what you used to be. You try once, and Dell listens very nicely, and hands you a bucket.
"I'm quite well known, actually," you say. "In my field."
"Are you, love?" says Dell. "Which field? Is it the one with the goat?"
You're brown to the elbows. Your handwriting's got larger. Your friends' huts are strung along the walkway like washing, and you know what everybody's having for dinner.
%still hammock | The hammock goes over. / It comes back. / There's a gecko on the roof beam, going up and down as if it were trying to see over a wall. / The hammock goes over.

#hs2 The Wet
Rain, warm, straight down, for eleven weeks. Everything you own has a mushroom on it. Anselm has opened a tearoom with no walls. Perigee teaches the children to fall off things. In the breaks between storms you go out to the nursery, and count your corals, and tell them what's in the news.
%still rain | You go out and stand in it. Why not? You're wet already. / It's warm. It drums on your eyelids. / It isn't raining *at* you. It's just raining, and here you are, among the leaves.
"There's a fungus in my concertina," says Perigee.
"Does it play?" says Oye.
"It plays beautifully. That's what's upsetting."

#hs3 The Spawning Moon
@age 35
You're thirty-five. You found a white hair, and Thessaly asked if she could have it. All the village has gone tense and giggly. Eight nights after the full moon, at the end of summer, says Ruta, if the water's warm, if they're well enough, if we're lucky. *If* what? you say, though you've read it, though you've *written* it. "You'll see," Ruta says.

#hs4 The Hot Year
There's no wind. The lagoon is like a bath somebody's forgotten about. Ruta comes back every day with the thermometer, and writes the number on the post, and doesn't look at anyone. You know what's coming. Everything you've planted is as ready as you've made it.
"What is it today?" says Dell, not turning round from the stove.
"Thirty-one," Ruta says.
"It was thirty-one yesterday."
"Aye," says Ruta. "It's not the number. It's the yesterday."

#hs5 The Long Calm
@age 36
The rains came, in the end. On the reef there's colour, and the fish have come back to argue over it. You've a garden, and a hammock, and a dog which isn't yours. You haven't opened Ottoline's log since... you can't think. You haven't been counting the tides. Nobody's said anything.
%still ladder | Evening. You bring your tea down to the end of the walkway, and forget to drink it. / The light goes from gold, to rose, to a colour with no name. / A turtle puts up her head and looks at you. She breathes in. / So do you.
"Whose dog's that?" says Teo.
"Nobody's," you say. It's asleep across your feet. It has been for a month.

#hf1 Raising Day
The whole village turns out to raise your roof. Teo stands on the ridge with a mallet, yelling numbers. By dusk it's up, and it's thatched, and there's a fire on the sand, and Hob's having an argument about coconut with a woman twice his size and is losing it happily.
Dell gives you a pole with notches cut in it. "One for each of you. So as you'll know if you've grown."
"We're thirty-four," says Oye.
"So?" says Dell.
%colour gourd | There are presents. They come in gourds with the stoppers in, and it's rude to shake them. Four of them have got your name on.
= It's from the children >> In the {colour} gourd there's a tooth. It's a real one. "It's Miko's," they tell you. "She was saving it." You can see Miko, at the back, proud and gappy. You put it over your door. || care+2
= It's from Ruta >> In the {colour} gourd there's sand. "It's from under your hut," says Ruta. "In case you ever have to go somewhere else and want to stand on it." She goes off very quickly to look at a rope. || care+1, wonder+1
= It's from someone who's a bit vague about gourds >> In the {colour} gourd there's another gourd. In that one there's another. You get down to one the size of a pea. "What's in it?" says everyone. You can't get the stopper out. You've still got it. || wonder+2
= It's from the lagoon >> In the {colour} gourd there's an octopus. She looks at you. She looks at the party. She pulls the stopper in after her. "Occupied," says {fam}. || lumen+2
@set jewel:bangle
"And this isn't a present," says Dell, "it's equipment," and shoves a bangle over your knuckles. It's driftwood, silver with age, worn as smooth as a wrist. "It floats. So if you go down, some of you'll come up."
That night you lie on your back and look up at it. "They've put their initials in," says {fam}. "Up on the big beam, where it's dark. They did it when you'd gone for the water." You find them, one after another, with a candle. Yours is there as well. Somebody's left a space next to it, and put a very small {fam}.
? roof | Who's helped to put a roof over you? What would you like them to know about what's gone on under it since?
@set lumen+1, home+1
-> RET

#hf2 The Night of Paper Boats
@set fact:miura
On the last night of the rains, everyone folds a paper boat, writes on it the name of a person they've lost touch with, and sets it on the lagoon with a candle in it. It isn't for the dead; the dead have their own night. This one's for the merely *mislaid*.
Yours goes out among the rest, wobbling.
Leila's comes out as a sort of map. It opens all at once, if you pull the two corners. "It's a Miura fold," she says. "He was an astronomer. It's for sending things up in rockets. You fold up something as big as a room, and it comes undone with one tug." It sinks. "It isn't really for *boats,*" says Leila.
%ask mislaid | Whose name (or nickname, or initials) do you write on the boat? | e.g. the girl on my corridor who taught me to sign
"You could just write to them," says Junie, who's here for the week and is soaked to the skin. "I do deliver." She gives you a stamp.
{fam} puts one in too. It's very badly folded. "Who's that to?" you ask. "A man with a sandwich," says {fam}, and won't say another word about it.
@set junie+1, care+1
-> RET

#hf3 The Spawning
Full moon plus eight. An hour and three quarters after sunset. Everyone's in the water: children, grandfathers, dogs. No lamps. Nobody's talking.
"There," breathes Ruta.
You bring your face down close to the big dome coral at the corner of the nursery, the old one, the first that took. All over it, in each small cup, there's a bead of rose-pink. They're sitting there like held breath.
Then they let go.
It's *snowing upward*. All of them, everywhere, all along the mile of the reef, the same minute of the same night of the year. Nobody's told them. They've got no eyes; they felt the moon. Pink beads by the million rise past your hands, your mouth, your open eyes. Each is a whole possible reef. It's in your hair, and it smells like the beginning of the world, frankly it *reeks,* and when you put your head up you're all howling with laughter, and everyone's hugging, and everyone is pink.
* Find the one you want to be next to, and be next to them >> They're looking for you too, as it happens. There's not a lot of moon left, just enough to see each other's teeth. "You've got a bit of reef on you," they say, and take it off your cheek with their thumb, and don't take the thumb away. || spawn_near, lumen+1, care+1
* Get all your friends into one enormous, slimy embrace >> "This is disgusting," sobs Leila, joyfully, from somewhere in the middle. Nobody lets go. || oye+1, bao+1, hob+1, thessaly+1, junie+1, leila+1
* Float on your back, all by yourself, in the middle of it >> You're thirty-five years old. You're an animal in the sea. There's nothing whatever that you ought to be doing. || wonder+2, nerve+1
"Does it do this every *year*?" says {fam}, pink from end to end.
"Yes," you say.
"And you *knew*," says {fam}.
@set comp:spawnmoon, lumen+2
%thank water | They're all treading water in a ring, pink to the ears. Choose one. What will you never forget about them tonight? | You tell them. They don't say anything clever. They get hold of your hand under the water, and they give it a squeeze: one, two, three.
? spawn | Write about a night when everything happened at once. If you haven't had it yet, write it in advance.
-> RET

#hf4 The Hottest Week
REEFTEST
-> RET

#hf4_hi
The number on the post goes up, and it stays there. You all sleep in the canoes. For eleven days you rig sailcloth for shade and ferry down cool water from the channel in buckets, a joke, a thimble in a furnace. You do it anyway.
On the twelfth morning, the wind comes round.
"Somebody look," says Dell. "Somebody go and look. I can't."
You make yourself put your face in. And there's *colour*. Not all of it. The quick bright ones have suffered. But the violet held, and the slow growers held, and next to them, in their shade, so did others that had no business surviving. That's what does it, you see, as clearly as if you'd been handed it: it was never that you'd found the right one. It was that you'd planted *all sorts*.
Ruta wades in next to you, in all her clothes. She doesn't say anything. She puts her forehead down on your shoulder like a horse.
There's a noise. It takes you a minute to work it out. It's the whole village, lined up along the walkway in their nightclothes, and they're banging saucepans.
"What's that for?" you ask.
"It's for you, you clot," says Oye, and hits hers with a spoon.
@set reef_hi, lumen+3, craft+2, care+1, home+2
? heat | What held, when it got hot? What did you have more than one kind of?
-> mk2

#hf4_mid
Eleven days. You rig sailcloth, and carry buckets. When the wind comes round at last you put your face in, and it's half of it. Half has gone the colour of candles. And half has not.
You're so tired you try to be sad and happy in turns, and get muddled.
"Half," says Ruta. "Do you know what we had last time? None." She's already got the clippers out. "We take from the ones that lived. We plant those. That's not a consolation prize, that's the job."
@set reef_mid, lumen+2, craft+1, care+1, home+1
? heat | Half of it lived. Write about something you half-saved. What did you grow from the half?
-> fk_count

#hf4_lo
You do it all right. That's what you keep on telling yourself. The buckets, the shade, the days and nights. You'd planted for speed, though, for quick bright growth, something to *show* people; and when the heat comes, it goes through the nursery like a hand wiping down a slate.
You sit on the edge of the walkway. After a while Bao sits down beside you, and Hob sits beside Bao, and then there's a whole row of you, with your feet in the ruined water, saying nothing.
"I'm not going to say anything," says Perigee.
"Good," you say.
"I'd just like it noted how much I'm not saying it."
On the fourth day Dell comes running. One. There's one, at the back, under the ledge, a knuckle of violet that nobody remembers planting. It's no bigger than your thumb.
"Well, then," says Ruta, and hands you a chisel.
In a year, there are thirty of it.
@set reef_lo, lumen+1, care+2, nerve+1, home+1
? heat | Write about the one small thing that lived.
-> fk_count

#hf5 The Birthday
You wake up, and there's a flag on your hut. You're thirty-six. They've gone completely mad. There's a cake in the shape of an azurling. There's a play, in which Thessaly plays you, with an ink moustache, and *does the voice*. Everyone gives you a thing they've made, and none of it is any good, and you could die of it.
"It's all in the elbows," Thessaly explains to everybody, being you.
%colour present | You're made to open one in front of people. There are four, wrapped in leaves.
= It's a book with nothing in it >> In the {colour} leaf there's a book that Leila bound herself. The pages are blank. On the spine it says, in gold, VOLUME TWO. You find you can't speak. "It's only that you've filled the other one," says Leila gruffly. || leila+2, wonder+1
= It's a chair >> In the {colour} leaf there's a very small carved chair. "The big one's on your porch," says Teo. "I couldn't wrap it." It's got a wonky leg. She did it on purpose. "It's so you'll know," she says, "which one's yours." || teo+2, lumen+1
= It's a vote >> In the {colour} leaf there's a ballot paper. WHO IS THE BEST AT BEING THIRTY-SIX? There's only one name on it. There are forty-one crosses, and a hoofprint. || lumen+2, care+1
= It's a day off >> In the {colour} leaf there's a card. TOMORROW: NOTHING. It's been signed by everybody in the village, and countersigned by a goat. "It's legally binding," says Oye. || oye+1, care+2
Quite late, you find yourself on your own at the end of the walkway. You look down. The ladder goes down into the lagoon. There used to be nine rungs under water.
There are three.
You look at them for as long as you can bear to. Then you hear the boards creak.
-> c6_oye

#case_days The Woman Who Counted Days
Old Mother Pell, who's nobody's mother, and hates the name, is a hundred and one. She keeps a dead coral on her shelf, sawn in half. It has rings, like a tree.
"Every day it lays down a line," she says. "Fine as a hair. Every year's a band. I've counted this one. You count it."
It takes you all day with a lens. When you've finished you do it over, because it can't be right. It says there are *four hundred* days in the year.
"It's old," says Pell with relish. "It's older than fish on land. The day was shorter, then. The Moon was closer. She's been slipping off, a thumb's width a year, and every year she drags on the tides, and the tides drag on the world, and it turns a tiny bit slower." She pats the coral. "Folk are always telling me that time goes faster as you get older. I say, Do the arithmetic. There's never been a longer day than today."
In the hollow of the stone, there's a wanderer, asleep. It's been there for four hundred million years, she thinks. She's never liked to wake it.
* Ask her what she's done with all her days >> "Wasted a good third of 'em," says Pell. "The best third." || wonder+1, care+1
* Count one more line, for today >> She lets you scratch it on the edge with a pin. It's hardly there. It's precisely as wide as all the rest. || craft+1, wonder+1
* Listen to the sleeper >> It's snoring. It snores on the scale of mountains. You're so soothed you fall asleep yourself, and wake up at dusk with a blanket on you and a crick in your neck, and Pell cheating at patience. || wonder+2
@set comp:daycounter, lumen+2
? days | Describe today as though it's one line in the coral. What laid it down? What will be able to be read there in a hundred years?
-> RET

#case_eel The Eel at the Bottom of the Well
@set fact:freud
There's an eel in the village well, and her name's Doris. She has been there for sixty years. Children feed her egg. She's gone grey, and grand, and has opinions.
This month she's stopped eating. Her eyes have grown to twice the size. She's turned from bronze to silver, and she keeps on going round, and round, against the wall, always on the south side.
"Is she ill?" says a small boy, who's holding the egg.
You climb down. The water's cold and black. The eel looks at you with her new enormous eyes: eyes made for deep places. They all do it, in the end. They live a whole life in some ditch or well, thirty years, fifty. And then one night, something that has been folded up inside them since before they were born undoes itself, and says: Now. They cross an ocean. No one has ever seen where they get to. People have been looking for two thousand years.
"She likes it if you say good morning," the boy calls down.
"Good morning, Doris," you say.
There's a ripple. It isn't unfriendly. It's how a duchess would nod to you from a carriage.
"No, she isn't ill," you say. "She's been called."
"Nobody's ever seen them do it," you tell the boy. "Nobody knew how there came to be eels at all. Aristotle thought they grew out of mud. There was a student called Freud who cut up four hundred, looking for the... for the boy parts, and he couldn't find any."
"What did he do?" says the boy.
"He went off and asked people about their mothers," you say.
* Carry her to the sea yourself, tonight >> She's as long as you are, and she lies in your arms like a wet rope that's thinking. At the edge of the reef she goes off without looking back. You're not offended. You stand there, up to your ribs in the dark, for a good while after. || nerve+1, wonder+1
* Let the children do it >> There's a procession, with lanterns, a wheelbarrow, and a speech. "Goodbye Doris," says the small boy. "Thank you for all the listening." He gives her the last egg. She takes it. || care+2
* Ask her how she knew >> Of course she doesn't answer. But she stops circling. She turns that great dark eye on you, and holds it there for a long time, and you've the horrible, wonderful feeling she's asking you the same thing. || wonder+2, called
@set comp:silvereel, lumen+2
? eel | What's been folded up in you for a long time, waiting to say *now*? What would you have to grow, to go there?
-> RET

#case_flute The Song That Came East
Every winter the whales go by, and every winter all the bulls are singing the same song. Dell writes it down. She's got thirty years of it, in pencil, on the backs of seed packets.
"It changes," she says. "One of them hears a better bit from the next lot over, west of here, and he puts it in. By spring they're all doing it. In a couple of years, it's gone clean across the ocean. It's fashion." She frowns at her latest. "But this isn't whale. This bit, see? Four notes, coming down."
You go cold in the sun.
They've picked it up from the wanderers. They're carrying it, bay to bay, right across the sea: *lost, lost, lost, lost.*
* Teach them an answer >> It takes you, Dell, Oye, Perigee and a length of drainpipe. Four notes, going up. The first whale who hears it stops dead in the water. There's a very long pause. And then from a quarter of a mile down, enormous, tentative, he tries it. || craft+1, wonder+1, oye+1, perigee+1, whale_answer
* Just listen, with your ear against the hull, all night >> It comes up through the wood and into your jaw. It isn't only *lost,* you realise, around three. There's a bit on the end, so low you'd missed it. It's a question. It's *who's there?* || care+1, wonder+2, whale_answer
@set comp:songcarrier, lumen+2
? song | What did you pick up from someone else, a phrase or a joke or a way of standing, that you've been carrying since? Who might have caught it from you?
-> RET

#rest_h
A hammock. A breeze. A coconut, for which you've done nothing. {fam} says that this is what is meant by civilisation.
%draw rest | An idle draw. What's quietly growing?
@set lumen+2, home+1
-> RET

#c6_oye What Oye Says
@who oye
"Three rungs," says Oye.
She sits down next to you. She's brought the bottle and only the one glass, which is what she does if it's going to be a bad conversation.
"I've been waiting for you to say it," she says. "I thought, I'll let them have the birthday. I'll let them have the reef. But it's been two years. You take the log out of the room when you're dusting. You think I didn't see?"
"I'm happy," you say. It comes out like something you've been caught with.
"I know you are! I've never been so glad of anything!" She's crying; she always does cry, when she's angry, it makes her furious. "I'm not telling you that you don't deserve it. I'm telling you it's going out. You can't love a place and not look at the ladder. That's just what they did, in the city. They had pears."
That goes in. It goes in a long way.
* "You're right. I hate it. You're right." >> "I know," she says, and howls, and you hold on to each other at the end of the jetty like people on a raft. || oye+3, care+1
* "I'm frightened that I'll lose all of this." >> "Yes," says Oye. "Of course you will. Some of it. That's what it's for." She wipes her nose on your sleeve. "I'd still sooner lose it with you than keep it with some other fool." || oye+2, nerve+1
* Get angry. Say something you'll regret. >> You do. It's about her always having to be the one who's right. She gets up and walks off down the boards. You last eleven minutes. When you find her, she's coming to find you. "I do like being right," she says thickly. "I like you more, though, you unbelievable trout." || oye+2, wonder+1, trout
-> c6_o

#c6_o What the Reef Kept
In the morning you go down to the nursery to say goodbye to it.
At the base of the big dome coral, where the light comes in sideways, you see an edge that's too straight. It's grown over it. It must have been sitting there on the sand, twenty-six years ago, when some thumbnail of a coral settled on it, and began to build. You could count the bands.
"We'd have to break it," you say.

"No," says Ruta. She's looking at it from close up. She puts a finger to the place where it's bedded, and it turns, a quarter turn, easily, and comes out into her hand like a tooth. The coral has grown all round it, and never once closed. As though it had known somebody would want it back.
@set letter:O
**O**.
You've got six of them. Oye lays them in a row on the boards, still wet. She doesn't say anything. No one does. There's one missing, and you're all afraid to guess.
? halfmoon | You've made a second life, and it's a good one, and you're going to leave it. What did this one teach you that the first one couldn't?
-> fk_pack

`);
