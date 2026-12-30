/* Slack Water: cases on the board at Low Vesper, the Gnomon, and the Fair */
(window.STORY = window.STORY || []).push(String.raw`
#case_blue The House Without Blue
@set fact:homer
A fisher named Marguerite Sill comes to you with a complaint she can't quite finish. "It's the plates," she says. "It's the sky, only from my kitchen. It's my eyes."
You go. In her cottage by the net sheds there's no blue. The willow-pattern plates are white. The curtains, which she swears were cornflower, are the colour of porridge. Outside the window there's a band of grey where the sea should be, and when you step into the yard, it's blue again.
Marguerite's own eyes, in her own kitchen, have no colour at all.
You find it behind the dresser. It's the size of a shilling, clinging to the plaster like a limpet, and it's the bluest thing you have ever seen in your life.
"Oh, you greedy little article," says {fam}.
You turn it over in your mind. It eats blue. It would only do that if it were very far from a place where blue is plentiful, and very frightened.
"They get it last, you know," says {fam}. "Blue. People do. They'll have a word for black, and white, and red, and they'll go for centuries before anybody thinks of blue. It's not once in Homer. He looked at the sea, and he said it was like *wine.*"
* Carry it to the deep water, by hand >> -> case_blue_a || care+1
* Mix it a blue so strange that it follows you out >> -> case_blue_b || craft+1
* Ask Marguerite how it got in >> -> case_blue_c || wonder+1

#case_blue_a
It weighs nothing. As you walk, the blue goes out of things around you: your cuffs, a door, a small boy's balloon. You walk faster, saying sorry to people. Out past the point you open your hands, and it drops into the sea like a key into a lock.
For one second the whole bay is the colour of that door you painted, when it was wet.
When you get back, every plate on Marguerite's dresser has its little bridge, its little birds. She's crying a bit. "I'd forgotten his shirt," she says. "The one in the photograph. It was blue."
-> case_blue_end

#case_blue_b
It takes you two nights and eleven bottles. The one that does it is mostly grey, with a drop of violet in it and something green at the edges. It's the blue that's left on the inside of your eyelids after you've looked at the sea. You paint a line of it over the doorstep, across the yard, down the slip.
The wanderer comes after it in small, delighted hops.
"It's skipping," says Marguerite, at the window, with a hand over her mouth.
"It likes the violet," you say.
"Well, who wouldn't?"
You keep the recipe. You write *Marguerite's Kitchen* on the label. It's the first ink you've ever made that you'd be sorry to run out of.
@set item:Marguerites_Kitchen_ink
-> case_blue_end

#case_blue_c
"It came in on Dav's boat," she says at last. "In his jersey. He's not been out since. He sold it, the boat. Took work on the College dredger. Good money." She looks at the grey window. "He doesn't come home much. He says it's a long way."
So: a small thing, dredged up out of the deep, that had held on to the first blue wool it met. And a house, already short of something, that hadn't noticed a little more go missing.
You take the wanderer home to the sea. Then you go and find Dav, and you tell him that his mother's kitchen needs painting, and what colour. He turns up on Sunday with a brush.
@set knows_dredger
-> case_blue_end

#case_blue_end
@set comp:azurling, shells+2, lumen+1
? blue | What colour has gone missing from your days without your noticing? When did you last have plenty of it?
-> RET

#case_clock The Boy Who Kept Tide
@set fact:knocker
The Pascoes' youngest, Ives, is seven, and he won't sleep at night. That's not quite right, says his sister, who brought him. He sleeps perfectly. He just does it fifty minutes later every day.
You sit up with him. At a quarter past two he yawns, and out in the dark the tide turns.
"There used to be ladies who did it for a living," says his sister. "Before clocks with bells on. They'd come down the street and shoot dried peas at your window, out of a tube, till you got up. Nobody ever said who got *them* up."
"What's it like?" you ask him. "Being up at three?"
"It's mostly owls," says Ives. "And Dad's sandwiches."
"Oh, I see," you say.
It lives in his left ear, and it's no trouble. It's shaped like a tiny horseshoe crab, all shell and good intentions, and it ticks. Such things keep time by the Moon, not the Sun, and the Moon's day is fifty minutes longer than ours. Ives has simply been going to bed by the wrong sky.
"Can I keep it?" he asks. "It tells me when the sea's coming."
His sister, who is eleven and who has been getting up in the small hours to make him toast, says nothing at all. She has shadows under her eyes like thumbprints.
* Take it out, for his sister's sake >> He's angry for a week. In the second week she falls asleep in her soup at noon, and he sees it, and carries her boots upstairs. He comes to the tide pool on Saturdays now, to visit his crab. It ticks at him. || care+1
* Teach them both to live by it >> You make a chart: Ives's day, sliding slowly round the ordinary day, meeting it once a fortnight. On those days they have a party at breakfast. On the other nights, you take the sister's shift. She sleeps like something dropped down a well. || craft+1, wonder+1
* Ask the crab >> You put your ear to the boy's ear. *Tick,* it says. *Tick.* And under that, slow and puzzled: *Late. It is late. The sea is late. It has never been late before.* You feel the back of your neck go cold. || wonder+2, knows_late
@set comp:tidewright, shells+2, lumen+1
? clock | If your body kept its own time, without clocks or anybody else's timetable, what would your day look like?
-> RET

#case_stair The Hush
There's a stair at low water, below the net sheds. It goes down eleven steps into the sand and stops. It wasn't there last year. People have been leaving things on it.
You sit on the top step to watch, and within a minute you realise you can't hear the sea.
You can't hear anything. It's lovely. You hadn't known how much of you was listening, all the time, for somebody to need something.
"___," says {fam}. You can see it was something cutting.
On the sixth step sits old Mr. Bellweather, who was a drill sergeant, and whose wife rang the church bells for forty years and died in March. He is holding a kettle. He looks up, and his mouth makes the words: *It's so quiet at home, you see. So I come here, where it's meant to be.*
The hush is all round him, thick and pale, like wool. There's a wanderer at the bottom of the stair that eats sound, and it's been growing.
* Sit with him, for as long as he likes >> The tide comes up and wets your boots. You stay. When the last step has gone under, the sound comes back, gulls, rope, his breath, and he says, hoarsely, "She always burned the toast. I'd hear her swearing." It's the first thing he's said aloud in a month. || care+2
* Go down to the eleventh step >> It's like walking into sleep. At the bottom you find it: a thing like a sea hare, soft, enormous-eyed, with every sound it ever swallowed glowing inside it like coals. It isn't cruel, it's just hungry. You hum to it. It listens. Then, politely, like someone returning a borrowed dish, it gives you back one peal of bells. || nerve+1, wonder+1
* Ring something, loudly >> You hit the kettle with your boot. It's a dreadful noise. The hush flinches like a cat, and Mr. Bellweather stares at you, and then starts to laugh, great rusty barks of it, and then he takes the kettle out of your hands and hits it himself. || nerve+1, care+1
-> case_stair2

#case_stair2
On Sunday the church has no ringer, as it's had none since March. At ten to eleven the bells start up, badly, all in the wrong order. You go out onto your step to hear.
Down on the lower street the windows are going up, one after another.
"He's terrible," says {fam}, with satisfaction.
@set comp:hush, shells+1, lumen+2
? hush | Write about a kind of quiet you love, and a kind you don't. What's the sound you'd ask to have back?
-> RET

#case_lodger The Lodger
The man on your step has walked from two villages over, and he unbuttons his shirt before he says hello.
There's a light in his chest. It shines out between his ribs, pale green, brightening each time he breathes in.
"Three years," says Corin Hale, who is a postman, and forty, and looks about as well as anyone you've ever seen. "I was very ill. Then this came, and I wasn't. The doctor says it's a parasite. My brother says it's a miracle. I just want to know whether it's me."
You examine it. You have the training, after all. It's living in there quite comfortably, taking a little of his warmth, a little sugar, and what it gives back is... well. *Weather*. A bit of sunlight, in a place that doesn't get any.
"It'll have changed you," you tell him. "You run warmer. You're slower than you were, I'd guess. But you'd stand a fever now that would flatten me."
"I used to be quick," he says. "I used to win races." He looks down at himself, the green light on the insides of his own hands. "So which one's the real one?"
* "Both. It's a partnership. You're what the two of you make." >> He thinks about that for a long time. "Like a marriage," he says. "Like a reef," you say. "Corals do it. They've been doing it since before there were flowers." He buttons his shirt up over the light, very gently, like someone tucking in a child. || wonder+1, care+1
* "The one who walked here to ask." >> He laughs, and it flares. "{Subs} a good reckoner," he tells his own chest, confidingly. || care+1, nerve+1
* "I could take it out, if you want to find out." >> He goes white. Then he puts his palm flat over the light. "No," he says, and hears himself, and starts to smile. "No. I suppose that's an answer, isn't it?" || craft+1, wonder+1
@set comp:lodger, shells+2, lumen+1, knows_lodger
? lodger | Who or what have you let in that changed how you're made? What did it cost you? What can you stand now, that you couldn't before?
-> RET

#case_moon Two Moons in the Harbour
@set fact:moonsize
There's one moon in the sky, and there are two in the harbour.
The boats keep steering by the wrong one. Teo has pulled three of them off the bar this week. She's in the stern now, rowing you out over water like black glass, toward two white coins lying side by side.
@who teo
"That one's bigger," she says, "low down."
"It isn't, though. It never is. Hold your thumb out." She does. "It'll be just the same when it's right up there. It's only your head that does it, and nobody knows why. They've been arguing about it since Aristotle."
"Which one's ours?" she says.
You look up, look down, and work out the angle. "Left."
The one on the right shivers. It has been holding very still, the way a child does behind a curtain. You put your fingers in the water beside it, and it's warm. It's a wanderer the size of a dinner table. It has seen how everybody looks at the moon, and it has been trying, with its whole heart, to be one.
* Tell it that it's beautiful the way it is >> It ripples, disbelieving. Then slowly it stops being round. It lets go into something more like a fern, or a sigh, all fringes, and moves off under the boat, pouring light. Teo has stopped rowing. "Well," she says, rather roughly, "I'd steer by that." || care+1, teo+1
* Teach it to be a harbour light instead >> You row to the bar, slowly, talking the whole way. It follows. By midnight it's settled over the rocks, exactly where the boats shouldn't go, glowing like a good lamp. "You've given it a job," says Teo. "It wanted to be useful," you say, and hear yourself, and she looks at you a bit too long. || craft+1, teo+1, useful
* Lie down in the boat, between them, and look >> Teo ships the oars and lies down too, the other way, so her boots are by your ear. One moon above, two below, you in the middle. "I've lived here all my life," she says eventually, "and I've never just looked at it. There's always a rope that wants doing." || wonder+1, teo+2
@set comp:falsemoon, shells+1, lumen+1
? moons | When have you pretended to be a moon? Who were you hoping would look?
-> RET

#gn1 The Gnomon
@who bao
Off the point stands a sea stack a hundred and forty feet high, thin as a finger. It's called the Gnomon, because its shadow goes round the bay like the hand of a clock. On top, says Bao, there's an iron box bolted to the rock. Ottoline put it there. No one's been up since.
You look at it. You look at your arms, which have mostly lifted books.
"She got up there with a bottle in her teeth," says Hob from the mole, gutting a mackerel. "At fifty-one. I got up there with my eyes shut and my breakfast in my hat."
*You can't do that,* Bao signs cheerfully. *Not yet.*
Not ever, you sign back.
*That's not the same word,* she says, and throws you a rope.
@set train+1, gnomon
* Begin >> You hang from a door frame for eleven seconds. Bao writes it on the wall in chalk: **11.** "It's not very many," you say. *It's a number,* she signs. *You like numbers. Now you've got one that's yours.* || nerve+1
-> RET

#gn_train
@set fact:dive
{train=1?The chalk column on Bao's wall says 11, 14, 14, 19. You've blisters where you had ink stains. You learn to trust your feet, which have been carrying you about all this time without any thanks.|{train=2?You go up the harbour wall every morning, before the town's awake, and drop into the sea at the end of it. You're hungry in a plain, enormous, cheerful way. Hob puts another egg on your rice without asking. The chalk says 40, 44, 52.|You climb the back of the lighthouse with Bao below you, thumping the rope twice for *left foot*. Halfway up you find you've been thinking about nothing but the next hold for a quarter of an hour. It's the most rested you've ever been.}}
*It isn't your lungs that do it,* Bao signs, on the harbour wall. *It's your face. Put your face in cold water, and your heart slows down by itself. Everybody's does. Babies' do. You've had the sea in you all this time. You just never put your face in.*
"You're humming," says Teo, as you go by the yard with a barrel on your shoulder.
"I'm dying."
"In tune, though," says Teo.
You see? Bao signs. *You thought you were a head with a coat on.*
@set train+1, bao+1, lumen+1
? train | What can your body do now that it couldn't do once? Not how it looks. What can it *do*, and where has it carried you?
-> RET

#gn_climb The Summit
Dawn, flat calm, spring low. Bao rows. The Gnomon goes up in front of you, and keeps going.
*Three points on the rock,* Bao signs. *Always three. If you're frightened, good, take it with you. It weighs nothing.*
"If you fall," says {fam}, from Bao's hat, "do try to fall interestingly."
@set tried_gnomon
~ nerve+bao+train Climb -> gn_hi / gn_mid / gn_lo

#gn_hi
Your hands know what to do. That's the astonishing thing. You're somewhere behind them, watching, as they find the crack, the ledge, the fist-sized knob of quartz. The sea gets smaller. A gull goes past *below* you, looking put out.
And then there isn't any more rock. There's only air, on every side, and the sun coming up out of the sea like something being handed to you.
You make a noise. It isn't a word. Far down, a speck in a boat is leaping up and down with both its arms in the air.
"WHAT CAN YOU SEE?" It's Hob, on the point, tiny, with a trumpet made out of a chart.
"EVERYTHING!" you shout. It comes back to you off the cliffs: thing, thing, thing.
@set nerve+2
-> gn_top

#gn_mid
You come off at eighty feet. The rope snaps tight, and you swing out over nothing and back, and hang there, with your cheek on the stone and your heart going like a boat engine.
You could go down. No one would think less of you. You check, quite carefully, and find that you wouldn't, either.
"Take your time," says a gull. It doesn't, of course. But it's got that sort of face.
So you put one foot back on the rock, because you'd like to see the top.
It isn't graceful. You arrive on your stomach. It's still the top.
"I've seen worse," says {fam}. There's a pause. "I haven't," says {fam}. "But I was very impressed."
@set nerve+1, care+1
-> gn_top

#gn_lo
At ninety feet your arms finish. It's not fear; they've just closed, like a shop.
You rest your forehead on the rock. Then something bumps your heel. It's Bao, with no rope, grinning like a lunatic, and she puts her shoulder under your boot and *shoves*.
"I'm shut," you tell the cliff.
*Is that cheating?* you sign, one-handed, when you're both lying on the summit, gasping.
*It's called FRIENDS,* she signs. *You should read about it.*
@set bao+2
-> gn_top

#gn_top
%still summit | Don't do anything yet. / The rock's warm under your hands. It's been up here on its own all this time, being warm. / The wind comes, and goes round you, and goes on. / That's your own heart, that thumping. It carried you up.
The box is rusted shut. Bao opens it with her knife.
Inside there's a stone bottle of plum brandy, two-thirds full, and four tin cups. Four. There's a scrap of oilcloth, in Ottoline's hand, much younger, all loops:
"*Summit! H. sick twice. T. says it's a small hill. M. sang the whole way up, off key, and I have never in my life been so*"
And there the ink has gone. It hasn't faded. It's been *taken*, clean off the cloth, as though the sentence had been looked at by something that wanted it.
Bao reads it over your shoulder. She taps the letter. *Who's M?*
You pour plum brandy into three of the cups. After a moment, you fill the fourth.
Then she gets you by the shoulders, and turns you to face the edge, and points: all the way down, to the boat, and the wet black rock where you'd started. She points at you. *You did that,* signs Bao. *Say it back.*
*I did that,* you sign.
*Bigger,* signs Bao.
@set summit, clue_M, bao+1, lumen+2, comp:gnomon
? summit | Write the view from the top of something hard you did. Who was in the boat below, jumping up and down?
-> RET

#rest_v
You do nothing. You do it properly. You drink a pot of tea all the way to the bottom, and watch a square of sun cross the floor. {fam} lies in it, moving when it moves.
"You're not doing it right," says {fam}, after a time. "You're doing it as if you were going to be asked about it."
%draw rest | An idle draw. What have you been too busy to notice?
@set lumen+2, wonder+1
-> RET

#c3_open The Moonless Fair
@ch 3
@age 30
It comes only on nights with no moon. It gives no notice, and it stays till dawn. The barges ride in over dry sand as if the tide were still there, or as if they remembered it so well that it came to the same thing.
Striped tents. A thousand paper lanterns. A smell of burnt sugar and cold iron and rain. At the gangway stands a person seven feet tall, in a coat made of clocks.
"Admission," they say, "is one thing you no longer need."
@who thessaly
"Don't give them anything with your name on," says a voice behind you, rather muffled. "They're quite nice, but they do file things."
There's a woman asleep on your trunk. You hadn't brought your trunk. She has white hair to her waist and a face that might be thirty, and she's wearing a very old sailing coat back to front, for warmth. She opens one eye.
"Oh, good," says Thessaly. "You're not Ottoline. I kept thinking, I must go and see Ottoline. I was only going to be a minute."
@set met_thess
* "She died last year. I'm so sorry." >> Thessaly sits up. She looks at you for a long while. "But I only just left," she says. "It was only... I had the kettle on." It's the first time you've seen somebody find out what twenty years is. She doesn't cry. She looks at her own hands, as if they'd been keeping something from her. || thessaly+2, care+1
* "How long do you think it's been?" >> She counts on her fingers. She gets to three, and falters, and looks at the harbour, where the boats are all different boats. "Ah," she says, very quietly. "It's gone and been years again." || thessaly+1, wonder+1
* Sit down on the trunk beside her, and let her work it out >> It takes a minute. You feel it arrive. She leans, just slightly, until her shoulder touches yours. She smells of snow. "They will keep doing that," she says. "People. You look away for a moment." || thessaly+2, care+1
-> c3_pay

#c3_pay One Thing You No Longer Need
The person in the coat of clocks is waiting. All their hands stand at different hours.
%ask gave | What do you hand over? | e.g. my old office key, being right, the way I apologised to doors
They take it from you with great courtesy, hold it up to a lantern, and nod. "Oh, that's a good one," they say. "Heavy, isn't it? Mind the step."
You'd expected to miss it. You go up the gangway like a balloon.
-> c3_fair

#c3_fair Inside
There's too much to see. You have, by Thessaly's reckoning, five hours until dawn, and by the look of the queues, time for about three things.
"Do you do refunds?" a man's asking the person in the coat of clocks.
"What did you give us, sir?"
"My temper."
"And do you want it back?"
There's a pause. "...No," says the man, wonderingly.
{fam} is riding on your shoulder with an expression of refined horror and has already eaten something on a stick.
*[!n_c3_aq] The Night Aquarium -> c3_aq ? fcount<3
*[!n_c3_fate] The fortune teller with no cards -> c3_fate ? fcount<3
*[!n_c3_mirror] The Hall of Other Lives -> c3_mirror ? fcount<3
*[!n_c3_ice] The tent where it's always the first snow -> c3_ice ? fcount<3
*[!n_c3_doors] The tent of unlabelled doors -> c3_doors ? fcount<3
*[fcount>=3] Follow the crowd to the big top -> c3_top

#c3_aq The Night Aquarium
@set fcount+1
There aren't any tanks. You walk into a dark tent and the dark is water, warm as breath, and you're breathing it.
Overhead there passes, at its leisure, a manta ray made entirely of stars. You can see the Pleiades in the crook of its wing. It banks, and looks at you with one long calm eye. You have the sense that it's been swimming since before there was anybody to be looked at, and that it's glad, on the whole, that you came.
"It hasn't got a name," says a voice like bubbles. There's an attendant sitting cross-legged on nothing, knitting something with eight sleeves. "People keep on giving it one. It's very polite about it."
"What do you call it, then?"
"Excuse me," says the attendant.
You'd thought you had stopped being a person who cried at things. It's rather a relief to be wrong.
When you come out there's a bit of pale blue stone in your hand, cut like a ray with its wings up, on a cord. "It moults," says the attendant. "You'll want to wear it. They go dull if you put them in drawers."
@set jewel:manta, wonder+1, lumen+1, comp:starmanta
-> c3_fair

#c3_fate Madame No One
@set fcount+1
"I don't have cards," says the fortune teller. "I understand you do. Go on, then. I'll read, you draw."
%draw fair | One card, for the voyage.
[suit=tides] "Tides. So it will be won by feeling, and lost by it, on alternate days. Bring handkerchiefs. Bring spares."
[suit=comets] "A Comet. You'll burn your fingers and be delighted. Try to remember that other people are flammable."
[suit=sextants] "Sextants. You'll want to be certain. I'd put that down, if I were you, it's got a very sharp edge."
[suit=moons] "Moons. Bread, blankets, a good knife. People will tell you that's not the adventure. It is the adventure."
[suit=major] "Oh," she says, and sits back. "One of the great ones. Then it's not only about you, my darling. Isn't that a relief?"
@set wonder+1, craft+1
-> c3_fair

#c3_mirror The Hall of Other Lives
@set fcount+1
Each of the mirrors holds someone who made a different choice.
There's the one who stayed at the College. They've a chair, and a brass nameplate, and a very straight back. There's one with flour to the elbows and one with a shaved head and a sword, and one with a sleeping baby on their front, and one who's laughing so hard with someone out of frame that they've had to hold on to the wall.
None of them looks unhappy. That's what gets you. You'd rather hoped one of them would.
"They never do," says the woman who's polishing the frames. "I get complaints. A gentleman last week wanted to see one where he'd been sorry."
The last mirror is empty. There's just the tent, the lantern, the place where you're standing.
* Wave to them, every one >> They wave back. The one with the sword blows you a kiss. || care+1, nerve+1
* Ask the one with the nameplate if it was worth it >> Through the glass, silently, they turn the question round, palms up. Was it? || wonder+1, craft+1
* Step into the empty frame, and look out >> From this side it isn't empty at all. From this side it's a fair, and a dark sea, and friends calling your name because they've found the doughnuts. || nerve+1, lumen+1
? mirrors | Write a postcard from one of your other lives. What's the weather like there? What do they envy about yours?
-> c3_fair

#c3_ice First Snow
@set fact:snowquiet
@set fcount+1
A small round tent. Inside, in the dark, it's snowing, thickly and in silence, on a street you'd know anywhere.
You put your tongue out. It tastes the way it did the first time.
Junie, coming in behind you with candyfloss in her hair, stands with her face turned up and says nothing at all for a full minute. "I'm not crying," she says at last. "It's weather."
There's no sound at all. It isn't your imagination. Fresh snow's mostly air, all little gaps, and a noise goes into it and can't find the way out again.
"What was yours?" you ask her. "The first one?"
"There was a dog in it," says Junie. "He was biting it. He thought it was for him."
Then she puts a handful of it down the back of your neck, and that's the end of dignity for quite some time.
@set junie+2, lumen+1
-> c3_fair

#c3_top Perigee
@who perigee
The big top holds a thousand people and one rope.
"*Perigee!*" cries the person in the coat of clocks. "Which is to say: the nearest that the Moon ever comes!"
They walk out onto the air as if they'd been asked to fetch something from the other side of it. White silk, a shaved nape, a parasol like a petal. There's no net. Beneath the rope there isn't even a floor, only the sea that isn't there. In the middle, they stop. They look down through all that dark, straight at you, and wink, and step off.
Nobody screams. There isn't time. They fall upward, slowly, turning, with one hand out, until they're standing on the underside of the canvas roof with their parasol pointing at the ground, bowing.
* Applaud till your hands hurt >> You're the first. They find you in the crowd, upside down, and touch two fingers to their mouth. || perigee+1, nerve+1
* Work out how it was done >> Counterweights. *Brass* ones. You can hear the pulleys, just under the music. One of them has a catch in it. || perigee+1, craft+1, saw_weight
* Notice that their hands are shaking >> Everyone else is watching the silk. You're watching their fingers on the parasol, white at the knuckle. When they bow, they shut their eyes. || perigee+2, care+1
-> c3_back

#c3_back Behind the Canvas
@who perigee
Behind the tent it's all ropes, sawdust, and somebody's supper. Perigee is sitting on a crate in a dressing gown, unwinding tape from their wrists.
"If you've come for the secret, it's weights," they say. "It's always weights. Everyone wants to know how I stay up. No one asks what's holding me."
Beside them on the crate there's a fat brass counterweight shaped like a seed.
Your heart gives one large thump.
"It was my inheritance," they say, watching your face. "It came with the act. Some sailors gave it to the Fair, before I was born, to be kept moving. *Never the same place twice,* they said. *That's the point of it.* I've never had an offer." They tip their head. "I'm having one now, aren't I?"
You could tell them everything: the lamp, the four cups, the sea going out. It'd take a while.
* Tell them the truth, all of it >> You do. Halfway through they stop unwinding the tape. By the end they've put the weight in your hand and closed your fingers over it. "I've been the Moon since I was nineteen," they say. "I think I'd like to go and see what the sea's for." || perigee+2, peri_true
* Play them for it >> -> c3_dice
* Offer them a berth on a ship instead of a price >> They laugh, and then they see you mean it. "I live in a trunk," they say slowly. "I've got nine costumes and no coat." "We'll find you a coat," you say. Something happens in their face, very briefly, like a lamp being carried past a window. || perigee+2, care+1
-> c3_weight

#c3_dice
"Two dice," says Perigee, delighted. "If you win, it's yours. If I win, it's yours, and you have to take me with it."
You both look at that for a moment.
"I'm not sure you've understood gambling," you say.
"I've understood it beautifully," they say.
~ nerve Roll -> c3_dw / c3_dw / c3_dl

#c3_dw
You win. Perigee looks crestfallen. "Best of three," they say.
You lose the second on purpose. They saw you do it. Neither of you brings it up again for about four years.
@set perigee+2
-> c3_weight

#c3_dl
You lose magnificently.
"Oh no," says Perigee, already packing.
@set perigee+2, lumen+1
-> c3_weight

#c3_weight
@set letter:A
You turn the weight over. On the base is an **A**.
"There are five more," says a voice from the rafters. Thessaly is lying along a beam, eating a toffee apple. "We hid them. I remember hiding them. Hob was sick in a bush. We scattered them all along the Selvage, so that no one could put the thing together again by accident."
"Put what together?"
"The orrery. It isn't a model, dear. It's a contract." She chews. "It shows how long we've got. It was very clever, I think. There was someone who was clever with..." She stops. She puts one hand flat against her own breastbone. "How odd," says Thessaly, who forgets nothing. "There's a hole there. It's got quite neat edges."
-> c3_quay

#c3_quay What Teo Built
@who teo
At dawn the Fair goes, the way frost goes. There's a mile and a half of clean wet sand, and Perigee standing on it in a dressing gown, with a trunk.
And Teo says: "You'd better come and see something."
She takes you round behind the sheds. She's embarrassed; you can tell because she's walking fast. Under a tarpaulin, on the slip, is a ship. She's forty feet long, and wide in the hip, and blue.
"Been doing it nights. I didn't know what for." She rubs the back of her neck. "She was going to be a fishing boat. Then I kept putting bunks in."
On the stern, in fresh gold paint, it says **SECOND OPINION**.
"Because everyone who saw her had one," says Teo.
* "She's the most beautiful thing I've ever seen." >> "She's a bit wide," says Teo, scarlet. || teo+2
* "You know we might not come back." >> "I know that," says Teo. She puts her palm flat on the blue planks. "I've never been past the reef. Did I tell you that? Eleven boats, and I've stood on that quay and waved." || teo+1, nerve+1
* "There aren't enough bunks for this many idiots." >> "There's seven," says Teo. "I counted the idiots." || teo+1, junie+1
-> c3_crew

#c3_crew The Crew
Hob comes aboard with a crate of pans and doesn't discuss it. Bao is already in the rigging. Anselm stands on the quay with a suitcase and a tea chest, because the great blue lamp in his lighthouse sang all night long and at sunrise went out; and a keeper with no light, he says, is only a man in a tall house.
Junie can't come. Junie has the post. "But I've got a seaplane," she says, and she has, it's held together with stamps, "and I'll find you. Every month. Wherever. I'll bring the scandal and the good biscuits." She hugs you so hard your spine clicks. "Don't you dare get interesting without me."
There's one more bunk.
"It'll be mine, I think," says someone at the foot of the gangplank, breathing hard, in a city coat, with a map case on her back.
@who oye
You haven't seen Oye Bright in two years. She had the room next to yours at the College for eight. She taught you to cook rice, and she once read your entire thesis aloud in funny voices to stop you from burning it.
"I got your letter," says Oye. "It said, and I quote, *I'm fine, the weather is changeable.* So I packed at once." She looks you up and down: the callouses, the coat, the thing on your shoulder. Her eyes go very bright. "Oh, there you are," she says. "I wondered where you'd got to."
* Cry on her >> "There we go," says Oye into your hair. "Eighteen months late. Very like you." || oye+2, care+1
* "I'm fine. The weather's changeable." >> She hits you with the map case. || oye+2, nerve+1
* Introduce everyone, very fast, all at once >> "Slower," says Oye. "I want to do this properly. Which one's the one you mentioned four times in one paragraph?" Everybody looks interestedly at the sea. || oye+2
-> c3_leave

#c3_leave Slack Water
You go up the two hundred and twelve steps alone, the last time for a while. You don't need the bench.
You fill the lamp in the window. You show the Pascoe girl how to trim it; she's going to do it, she says, every single night, and she's going to charge you.
"What if it goes out?" she says.
"Then light it again."
"What if I go out?"
"Then you light it again," you say; and she thinks about that, and holds out her hand for the matches.
%colour parcel | On the step there are four parcels from Junie. The label says: ONE NOW. THE REST WHEN YOU'RE DESPERATE.
= Something for when you can't sleep >> In the {colour} paper there's a gramophone record. It's Junie, reading aloud from the postal regulations. By section nine she's doing it as a duchess. By section fourteen you're asleep, and smiling. || junie+2, lumen+1
= Something for when you're being silly >> In the {colour} paper there's a card with a slot in it, and a ruler. MEASURE THE PROBLEM, it says. You measure it. *IS IT BIGGER THAN A GOOSE?* It's hardly ever bigger than a goose. || junie+1, care+1, nerve+1
= Something for when you're being brave >> In the {colour} paper there's her second-best pair of goggles. *They don't help,* says the note. *But you'll feel like somebody who's got goggles.* || junie+1, nerve+2
= Something for when you miss it >> In the {colour} paper there's a jam jar. It's empty. You unscrew the lid, and out comes frying onions, wet rope, gorse, and somebody shouting "ARE YOU DEAD?" You get the lid back on just in time. There's a bit left. You're very careful with it for years. || junie+1, wonder+1, homejar
On the top of the wardrobe the brown paper parcel is still facing the wall. You take it down. You don't open it. You put it in the trunk.
? leaving | You made a life here, and now you're leaving it for a while. Walk through the rooms. What do you touch on the way out? What do you know how to do, that you didn't when you came?
%still room | You sit on the stripped bed, in the empty room. / There's a square of light on the boards. It's always been there at this time of day. / You'd just usually been doing something. / "Thank you," you say, to the room. It creaks.
The tide, such as it is, stands still in the channel. Teo has the wheel. She's gone the colour of milk.
"Nothing's pulling at us," you tell her.
"No," she says. She lets out a breath, and turns the *Second Opinion* toward the gap in the reef.
Up the hill, in the window, somebody's lit the lamp. It isn't even dark. "She's early," says {fam}, who's looking back so that you won't have to.
-> in_log : Go

`);
