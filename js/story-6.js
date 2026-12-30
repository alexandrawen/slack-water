/* Slack Water: the Headwaters. On foot, and then snowed in */
(window.STORY = window.STORY || []).push(String.raw`
#h_open The Headwaters
@ch 6
@age 32
@who teo
Teo sinks her own ship.
She does it on purpose, in a reed bed eleven miles up the river, at dusk. She opens the seacocks one after another, talking to her in a low voice the whole time. "It's only for the winter," she says. "It's the best way to keep a boat, actually. Out of the frost. They do it in the north." The blue goes under, and the gold letters, and then the lamp bracket. Teo stands there up to her waist, with one hand on the masthead, until there's nothing to have a hand on.
Nobody says anything. Hob gives her his good hat.
So then it's nine fugitives, one familiar, and a barrel. You buy a donkey. She's called Committee, because she only moves once everybody's had their say.
"Where does it go?" asks Perigee, looking up the valley. The river comes down it in long brown loops, out of hills, out of blue hills, out of something white.
"To where it starts," says Thessaly. "There's a house at the top. They've got a telescope. They were very nice, and they'd got just the one rule." She frowns. "I think that it was one."
"I'm not walking," says {fam}. {fam} and the donkey look at each other for some time. "It's all settled," says {fam}. "I'm luggage."
? walk | You're walking away from something large, with everything you own on a donkey. What did you bring that's useless? Who is walking next to you, and what are you talking about, in order not to talk about it?
-> WALK : Start walking

#h_n1 A Barn
@set fact:owl
It rains. A farmer lets you have the barn, and then, having met Committee, asks if you'd mind it being the *far* barn.
%colour blanket | "You'll want blankets," says the farmer, and drops four over the half-door. "They belong to the horses. The horses'll want a word."
= It's the one that belongs to the kind horse >> You take the {colour} one. In the night there's a great soft breath down the back of your neck. She stands over you till morning, like a warm shed. || care+2
= It's the one that belongs to the clever horse >> You take the {colour} one. "He'll play you for it," says the farmer. It's draughts. He moves the pieces with his lip. He beats Leila in eleven moves, and she demands a rematch, and he beats her in *nine*. || leila+1, lumen+1
= It's the one with a hole in >> You take the {colour} one. There's a hole in the middle, worn quite round. "That's for looking through," says the farmer. You hold it up. There's just the barn roof. You move it a bit. There's a slipped tile, and in the gap, exactly filling it, a star. || wonder+2
= It's Committee's >> You take the {colour} one, and something takes it back. "She's chosen that one," says Hob. "I'd let it go. I've seen her in a vote." || nerve+1, lumen+1
You lie in the hay and listen to it coming down. You've not opened the log for three weeks. When you take the cap off your pen the nib is dry. You lick it, and shake it, and try it on your thumb. There's plenty of ink in there. It just won't come.
An owl goes over, along the beams. You only know because you see it. The front edge of an owl's wing is like a comb, and it takes the air to pieces, so that there isn't anything left to hear.
"It'll be the altitude," you tell {fam}.
"Mm," says {fam}. "We're forty feet up."
%still barn | Rain on the slates. / Hay, and horse, and eight people breathing. / You were frightened this morning, and you'll probably be frightened tomorrow. / Rain on the slates.
@set pen_dry
-> SIT:WALK

#h_n2 The Snow Line
The first flakes. Everybody's walking with their heads down. Hob's boots have gone; he's wearing Anselm's tea chest lining. There's a figure on the road behind you. It has been there for four days. It's neat, and upright, and carrying an umbrella, and it stops whenever you stop.
"College," says Leila. "That's an Inspector's umbrella."
"She'll freeze," says Anselm.
"Good," says Leila; and then, half a mile on, "Oh, for heaven's sake."
@who mabb
You wait. She comes up to you, very correct, blue at the lips. "Constance Mabb," she says. "Office of Retrieval. I've a warrant for your arrest." She holds it out. It's shaking so hard you can't read it. "I'm afraid I shall have to ask you all to accompany me. As soon as I... if I could just sit..."
Bao catches her before she hits the ground. Teo puts her on the donkey. Committee, for once, doesn't call for a vote.
@set met_mabb, care+1
-> SIT:WALK

#walk_dream The Village With One Dream
In Nether Sallow they all have the same dream. It's not that they've similar ones. There's one, and they're all in it.
"It's perfectly pleasant," says the schoolmistress. "It's a train. We're all of us on a train. You get to know people."
But since the autumn the train hasn't stopped at the stations. They wake up tired. Last night, the guard came through, and he hadn't got a face, and said they'd be arriving shortly.
You sleep there. Of course you're on the train. It's got plush seats, brass lamps, and the baker in his pyjamas. Outside there's a blackness with small lights going past.
"Tickets?" says the guard, without a mouth.
"I haven't got one."
"No," he says. "Nobody has. It's been worrying me."
* Walk up to the front, and see who's driving >> There's no one. There's only a brake handle, and clinging on to it, terrified, a wanderer like a fat silk moth. It has only been trying to keep everybody together. It'd never learned how to stop. You put your hand over it. You pull the brake gently. In the morning forty people wake up from forty dreams, and can't stop telling each other. || nerve+1, wonder+1
* Pull the cord, and get everybody out for a picnic >> It turns out there's a meadow. There generally is. The guard sits down with a jam sandwich, and by the time he's done he has a face, a nice one, and it's the schoolmistress's brother, who went to sea. || care+2
* Look out of the window >> Every one of the small lights is another train. In each of them, somebody's looking out. You wave. After a moment somebody does it back. || wonder+2
@set comp:nightcarriage, lumen+1
? dream | Write down a dream you've had more than once. Or get on the train, and say who's in the seat across from yours.
-> h_w

#walk_bridge The Bridge That Asks
@set fact:rootbridge
There's a bridge over the gorge. It's old. It's a wanderer, or has got one in it, and it wants a toll.
"There's a place in India where they grow them," you tell Teo. "They train the roots of a fig tree over the river, on a bit of bamboo, and wait. It takes about twenty years. And then it gets *stronger.*"
Teo's gone very quiet. "Where?" she says.
**ASK ME SOMETHING,** it says, in a voice like a lot of water a long way down, **THAT YOU DON'T KNOW THE ANSWER TO.**
"That's easy," says Leila. "What's the exact mass of—"
**NO,** says the bridge. **YOU'D ONLY LIKE TO BE TOLD. ASK ONE YOU'D HAVE TO LIVE WITH.**
Leila shuts her mouth. It takes four hours to get everyone across. Anselm goes up and whispers his, and comes back very pink. Thessaly's is so long she has to sit down. Teo stands there a good while with her hands in her pockets, and she says, loud and rough, "How d'you know when a thing's finished?" and stumps over without looking back.
And then there's you.
%ask question | What do you ask the bridge? | e.g. how much is enough?
**AH,** says the bridge. It doesn't answer. That isn't what it's for. But you feel it take the weight of it, the way that a hand takes a hand. And your feet, for some reason, are lighter all the way down the other side.
@set comp:tollkeeper, lumen+2, wonder+1
? question | Don't answer the question you asked. Write around it instead. Where do you bump into it? What time of day does it turn up?
-> h_w

#walk_lake The Lake That Thought It Was the Sea
@set fact:caspian
There's a lake up here with a tide in it.
It's four miles across, and two hundred from the coast. Twice a day it creeps up the shingle, and it creeps back. There's a harbour. There's a lighthouse. In the inn, on Fridays, grown men who have never seen the ocean sing about how they miss it.
"It fell down, a bit of it," the innkeeper tells you. "In my great-gran's day. In a storm. A bit of sea. It's not been the same lake since. It pines."
"Lakes have a sort of tide without any Moon," says Leila. "The wind piles the water up at one end, and it slops back. A *seiche*. It'll rock for days. There's one in Geneva, and they thought it was witches." She looks at the shingle. "This isn't that," she admits.
You go down there with Anselm and listen. It's true. It's got the rhythm, but it's got it by heart, as you'd hum a song from a country that you'd left as a baby.
@who anselm
* Tell it what the sea is like now >> You sit on the slipway until midnight. You leave nothing out. You tell it about the ebb. The lake's quiet for a bit. And then, in its own small cold voice, it starts to make a different sound. It's a lake sound. It's rather nice. "I think it's been waiting to be let off," says Anselm. || care+1, wonder+1, anselm+1
* Take a jarful with you >> You carry it, all the way up and all the way back down, and it's two years before you can pour it out, off the reef at Halfmoon, at high water. It goes in with no more fuss than somebody slipping into their seat at the theatre. || care+1, nerve+1, lakejar
* Join in with the singing >> You know all of the words. You find out you're homesick, so badly it bends you double. An enormous shepherd puts an arm round you. "I know, love," he says. "I know. I've never been either." || wonder+1, care+1, hob+1
"It's doing awfully well," says Anselm, "when you think that nobody's told it." He tucks your hand under his arm for the steep bit, and forgets to give it back.
@set comp:inlandtide, lumen+1
? pines | What do you miss that you never really had?
-> h_w

#walk_cheese The Great Descent
@set fact:cheeseroll
@who bao
In Upper Clabber, on the feast of St. Osyth, they roll a cheese down a mountain, and they chase it.
The prize is the cheese. Bao has already signed you up.
*You climbed the thin one,* she signs. *This one's WIDE.*
"They do it in Gloucestershire as well," Hob tells you. "Cooper's Hill. It's one in two, in places. The cheese gets up to about seventy. People come from Japan." He thinks. "You don't catch it. You just have to be first to the bottom, and more or less alive."
You're at the top of a slope like the side of a house, among eleven farmhands and somebody's grandmother. The mayor lifts up his handkerchief. You had thought you'd come here to be sad.
"What's the technique?" you ask the grandmother.
"Technique," she says, spitting on her palms. "Hark at it. You go down, love. You're going down anyway."
%colour bib | Four numbers left in the bag.
= It's thirteen >> You get the {colour} bib. "Ooh," says everybody, stepping back. "It's not unlucky," says the mayor. "It's only that it's always thirteen that ends up in the duck pond." "What ducks?" you say. "Exactly," says the mayor. || nerve+1, lumen+1
= It's last year's winner's >> The {colour} bib's still got mud on it. "That was mine," says the grandmother. She pins it on you herself. "Mind you don't disgrace it." || care+1, nerve+1
= It's the wrong race >> The {colour} bib says *EGG & SPOON*. Nobody else seems to think that this is a problem. They give you an egg. They give you a spoon. "Good luck," says the mayor, with real feeling. || lumen+2, eggspoon
= It's blank >> The {colour} bib hasn't got a number on it. "Put what you like," says the mayor, and hands you the pencil. You think for a minute. You put: *Just visiting.* It gets a cheer. || wonder+1, lumen+1
~ nerve+bao+train Run -> walk_ch_a / walk_ch_b / walk_ch_c

#walk_ch_a
You don't run down a hill like that. You fall down it, and keep having opinions about your feet. And then everything goes slow, and clear, and *silly,* and there's the cheese, bouncing along just ahead of you like a small rude moon, and you put out both your arms and dive.
You've got it. You've also got a black eye, half a hedge, and the freedom of the borough.
"It's never been caught before," says the mayor, in a hush. "We don't actually know what happens now."
It lasts until February.
@set lumen+2, bao+1, nerve+1, cheese
-> walk_ch_end

#walk_ch_b
The grandmother wins. She always wins. She's seventy-eight and she steers with her elbows. She cuts you a slice from it afterwards on the point of her knife, and says you've got the thighs for it. You'll be thinking about that for years.
"Same time next year?" you say.
"If I'm spared," she says. She isn't even out of breath.
@set lumen+1, bao+1, care+1
-> walk_ch_end

#walk_ch_c
You go past the cheese. You pass it at speed, on your back, waving. The crowd goes *wild*. You take out a bunting pole and the mayor, and come to rest in a trough.
There's a silence. Then you sit up, and spit out a duckweed, and take a bow.
"Again!" shrieks a small child.
@set lumen+2, bao+2
-> walk_ch_end

#walk_ch_end
You limp down the mountain with your arms around each other's necks. You've hurt practically everything you have. You notice you haven't thought of the Works since breakfast.
"I'm forty-one per cent bruise," says Leila, with satisfaction. She only came to hold the coats.
@set recipe:cheese
? silly | When did you last do something with your whole body for no reason at all? What's the grown-up equivalent of rolling down a hill?
-> h_w

#walk_echo The Honest Echo
@set fact:quack
There's a valley where the echo answers back.
"HELLO!" shouts Junie. She's flown up with the post, and landed in a turnip field. "Hello yourself," says the mountain. "*You've got jam on your chin.*"
"Do a duck," says Hob. "They say that a duck's quack doesn't echo."
"QUACK!" bellows Junie.
"*It does,*" says the mountain. "*It's just that nobody ever listens to the end of a duck.*"
It'll tell you the truth. The people here are used to it. They come up when they've got to make up their minds; it saves such a lot of time. You shout out the thing you're telling everyone, and you wait for it to come back the way it is.
"I'M FINE!" you shout.
There's a pause.
"*You put out forty-one thousand lamps and people were frightened in the dark,*" says the echo, not at all unkindly. "*You were right, and it was awful. You've not slept. You think that if you say so, then they'll know you're not the person who...*" The wind takes the rest.
Everybody is looking hard at the scenery.
* "I'M NOT FINE!" >> "There you go," says the mountain. And somebody takes hold of your one hand, and somebody else takes the other, and there you stand, on a hillside, not fine, in excellent company. || care+2, oye+1, junie+1
* "WHO ASKED YOU?" >> "You did," says the echo. "*You walked nine miles.*" Junie laughs so much she has to sit down in the heather. Then you do. || nerve+1, junie+2
* Whisper something, so low that only the mountain hears >> The answer comes back a long time later, when you're almost in the trees, and so quietly it might be the wind. You don't tell anybody what it was. You keep it for years. || wonder+2
{fam} waits till the others have gone on ahead. "IT'S VERY COLD UP HERE," says {fam}, to the valley, quite gruffly.
*I'M SO GLAD I CAME,* says the valley.
"That's not what I said," says {fam}.
@set comp:trueecho, lumen+1
? echo | Write down the thing you tell everybody. Then write what would come back.
-> h_w

#h_w
-> WALKNEXT

#h_arrive High Perihelion
@set fact:leavitt
The path stops at a door. Behind the door there's a long white building with a dome like an egg in a cup, right on the top of everything, and snow going past it sideways.
A small round man in a brown habit opens it. He's got a finger to his lips. He looks at the nine of you, the donkey, and the unconscious police.
%colour slippers | "Slippers," he whispers, and points to a rack. "They're felt. You have to take the pair that wants you. I'm sorry; I don't make the rules. Well, I do. But not that one." Four pairs.
= They're the pair that always know the way >> You put on the {colour} ones. For the whole of that winter, in the pitch dark, you never once walk into a door. Everybody else walks into doors. "It's the slippers," you say modestly. || craft+1, lumen+1
= They're the pair that dance >> You put on the {colour} ones. It's only a sort of shuffle, at first. By February you can't get to the lavatory without a bit of a two-step. The monks have started to look forward to it. || nerve+1, lumen+1
= They were Ottoline's >> The {colour} ones have got *O.M.* in the heel. The left one's been darned in green. "She left them," whispers Brother Tib. "She said she'd be back. She said, Or somebody will." || care+1, wonder+1
= They're a pair of rabbits >> The {colour} ones look up at you. "Ah," breathes Brother Tib. "They do that. It's the warmth." You go in your socks. The rabbits come too. || care+2
"Welcome to High Perihelion," whispers Brother Tib. "I'm so pleased. Do come in, do mind the step, and would you please put out that lantern."
That's the rule. There isn't a light allowed on the mountain after sunset, not a candle, not a pipe.
"It's the photograph, you see," says Brother Tib.
They're taking a photograph of the sky. It's only the one. They opened the shutter ninety-one years ago. It'll be done in nine years, if nobody slams a door.
"In America they had a room of women who did it off glass plates," he says. "Counting stars. They were called *computers*, it was the name of the job. There was one, Miss Leavitt, who was deaf, and paid thirty cents an hour. She found the ones that blink, and saw that the slow ones are the bright ones. And that's the ruler. That's how anybody knows how far away anything is."
-> h_barrel

#h_barrel Where It Starts
@set fact:oldwater
In the courtyard there's a spring. It comes up out of a crack in the rock, cold as a bell, about as thick as your wrist. It runs over the step, under the wall, and away down the mountain.
"That's the river?" says Bao, on her slate.
"That's the sea," says Brother Tib happily. "Well, some of it. Well, eventually."
"It's older than the Sun, some of that," says Leila, looking at it. "The water. It was ice, out in the dark between the stars, before there was any Sun for it to go round. They think it might be as much as half." Hob has just filled the kettle. He looks into it, and puts it down rather carefully.
You tip the barrel over. Four thousand grey specks go sliding out into the basin. For a while nothing happens. You had been so sure that something would.
Then Thessaly gets down on her knees, in the snow, and puts her face close to the water. She sings to them. It's one of her useless ones, a spell to make bread rise in a different room. She's flat. She does all the verses.
Down at the bottom of the basin one of them turns over. Like someone who doesn't want to get up yet.
"They'll need till spring," she says, sitting back on her heels.
The pass closes behind you that night. You hear it go: a long soft roar, and afterwards such a silence. Inspector Mabb, in a bed next to the stove, opens one eye, takes in the situation, and shuts it again.
{i:You'll spend four seasons on the mountain. Four tides in each, although there's not a tide for two hundred miles. You're tired. It's allowed.}
-> LIVE:high : Hang up your coat

#hhs1 First Frost
The bell goes at dusk, for the lamps. After that you all live by feel. You get to know each other's hands. You find out that Leila hums, and Brother Tib cheats at dominoes. Your pen still won't write.
"Who's that?" somebody says, in the dark, forty times an evening.
"It's me."
"Oh, good." It's surprising how it never stops being nice to hear.
There's a rota on the kitchen door. Someone's put the Inspector down for potatoes.

#hhs2 Deep Winter
@age 33
You turn thirty-three in a blizzard, and nobody notices until Thessaly, two days afterwards, bursts into tears because she'd been keeping *count*. The snow's up to the second-floor windows. The monks dig a tunnel to the henhouse. The whole world's the size of one warm room.
%still snow | You're sent out for wood, and you stop. / It isn't that it's quiet. It's that the quiet's got a *shape*. / A flake lands on your sleeve. Six points. You've got time to count them. / Then you've got time to see it go.
"I had it all worked out," she sobs. "I'd made a chart. I was going to be on time for one." So they have it again, on the Thursday, with a candle that no one's allowed to light.

#hhs3 The Hungry Month
There's only turnips. Everyone's a bit mad. Hob's making a turnip *trifle*. Two factions have grown up over the correct way to stack bowls. In the spring down in the courtyard, though, there's a glow now, on clear nights, faint and green, like the numbers on a watch.
"Small bowls inside the big bowls," says Brother Anstruther, dangerously.
"I know what you people are," says Hob.

#hhs4 The Thaw
It starts with one drip. By noon it's a hundred, and by evening the whole roof's talking. There's a crocus. All eleven monks come out to look at it, and Brother Tib makes a short speech.
"It would appear," he says, wringing out his sleeves, "to be a flower. I'd like to thank everybody who came."

#hhf1 The Lesson of the Dark
@set fact:bright
On the first clear night of the frost they take you all up on the roof, wrapped in every blanket in the house, and teach you to see. *Look next to it,* says Brother Tib. *Never straight at. It's shy.* So you look slightly to the left of nothing, and it opens like a hand.
@who mabb
"It takes twenty minutes for your eyes to open properly," Brother Tib whispers, "and one match to shut them again. There's a purple in there, at the back of the eye, and it bleaches. You've got to grow it afresh every night."
Inspector Mabb is standing by the parapet. She's got her umbrella. "I've lived in Meridian for forty-four years," she says. "I thought they'd made it up. For poems."
You offer her half of your blanket. After giving it due consideration she takes a third.
@set mabb+1, lumen+1
? aside | What can you only see by looking a little to one side of it?
-> RET

#hhf2 The Theatricals
Every midwinter, High Perihelion puts on a play. It's always the same one: *The Tragical History of the Sun and the Moon.* It's done in total darkness, so it's largely sound effects.
@who perigee
"I'm directing," says Perigee, with a terrible light in their eye. "Hob's the Sun. Leila's a wolf. You, my angel, are to be the Moon, and I want you to mean it."
%colour costume | The costume trunk's as dark as everything else. You put your hand in. Four things that might be yours.
= It's a proper costume >> You get the {colour} thing. It's velvet, it's heavy, it's got a train. You can't see it. Nobody can see it. "How do I look?" you ask. There's a rustle. "Radiant," say eleven monks, as one. || lumen+1, care+1
= It's somebody else's trousers >> "Has anyone seen my—" says Hob's voice. You look down at the {colour} thing. "No," you say. || nerve+1, hob+1
= It's a wolf >> The {colour} one's fur, and it's warm, and it shifts over to make room. "We haven't got a wolf costume," whispers Brother Tib. You take your hand out again, slowly. "Then who," says Leila, who's been cast as it, "have I been rehearsing with?" || leila+1, wonder+2
= It's the moon from last year's >> You get the {colour} one. It's papier mâché, and there's a dent in it, and inside, by feel, somebody's scratched all the names of everyone who's ever worn it. You find a space with your thumb. || wonder+1, care+1
~ care+perigee Go on -> hhf2a / hhf2b / hhf2c

#hhf2a
You mean it. You're not sure what happens. You're standing in the pitch dark in a bedsheet, telling Hob Finch that you'll follow him round the world for ever and never once catch up, and your voice does something, and you can hear nineteen people not breathing. Afterwards, there's the dreadful sound of monks blowing their noses.
"There you are," whispers Perigee in the dark.
@set perigee+2, lumen+2
-> hhf2_end

#hhf2b
You forget your words. Out of the darkness Brother Tib, who's seen it sixty times, gives you the next one; and then someone else does; and the whole last act is spoken by everybody together, softly, like a prayer. They say it's the best that it's ever gone.
"Follow," whispers Brother Tib, out of the dark.
"Follow," you say.
"...and never catch," whispers Leila.
@set perigee+1, care+1, lumen+1
-> hhf2_end

#hhf2c
You fall over a wolf. You take down the curtain. It's *dark*; no one can see what's happening; there's just an enormous extended crash, and then, after a pause, Hob's voice, from low down: "*And lo, the Moon hath risen.*"
Leila has to be carried out.
@set perigee+1, leila+1, lumen+2
-> hhf2_end

#hhf2_end
? part | If your year were a play done in the dark, what sound effects would it need? Which part have you been playing? Which do you want next?
-> RET

#hhf3 Truths
It's the hungriest night of the winter, and you're all in one bed. It's the warmest arrangement. Somebody suggests truths.
Hob was once engaged to a duke. Bao isn't afraid of anything except geese. Oye has failed her driving test eleven times. Teo says, into the dark, not to anyone: "I can't read very well." And there's a small silence, and then Leila says, "I can teach you. I'm horrible. You'd learn so fast, just to get away."
@who mabb
"I've never arrested anybody," says Inspector Mabb.
Everyone waits.
"I find them. I'm very good at finding them. And then I generally have a talk with them, and then I go home and write Trail gone cold. Sixteen years." There's a rustle as she straightens her nightcap. "I'd assumed that I was simply bad at it. But I have been thinking."
%thank bed | In the dark somebody's feet are on your feet, to warm them up. You know whose they are. What would you thank them for? | "Eh?" says the dark. And then, after a good long while, gruffly: "You're all right yourself." The feet stay where they are.
* Tell them yours >> You say it to the ceiling. No one gasps. "Oh, that," says Oye. "I've known that since second year." "Same," says Hob. "Budge up." || care+1, oye+1, hob+1, mabb+1
* Ask if you can keep it for another night >> "That's a truth as well," says Anselm, and passes you the hot brick. || nerve+1, anselm+1, mabb+1
* Tell them that you can't write any more >> It's quiet. "Well, no," says Thessaly after a time, puzzled. "It's winter." || wonder+2, thessaly+1, mabb+1
Somebody's got icy feet, and they've put them on your legs. You don't ask who. "Whoever that is," you say to the dark, "you can leave them there." No one owns up. But after a moment there's another pair.
? truths | In the dark, all in one bed, nobody can see your face. Go on.
-> RET

#hhf4 The Plate
@set fact:boulevard
@who thessaly
Brother Tib comes to your room, wringing his hands. There's been a leak, with the thaw. It's got into the camera house. It has spoiled one corner of the plate, and so they'll have to develop it, now, nine years early; they're all terribly upset; and would you like to come and see?
You stand in the red dark, in a row. It's as big as a barn door. It comes up out of the bath very slowly, as though it were deciding.
There are the stars. They aren't dots, they're *circles:* ninety-one years of them, ring inside ring inside ring, turning about the one that doesn't move. You hear somebody sob.
"There's never anybody in it, of course," Brother Tib is whispering. "People don't stay still for long enough. They come and go right through it, and they don't leave a—oh."
"There's one in Paris," he whispers. "One of the first photographs there ever was. It's a great wide street, in the middle of the day, and it's empty. It wasn't empty! It was full! They were all moving, that's all, it took minutes and minutes to do, and they didn't stay for it. There's just the one man. He'd stopped to have his boots blacked."
Down at the bottom, on the parapet, there's a smudge. It's got four heads.
"We sat out," says Thessaly. "All one night. Nobody moved. It was so..." She's touching the glass. There's Hob, asleep. There's Ottoline. There's a white blur which is her. And there's a fourth, and its face has gone, it's been rubbed clean out, even here, even off *light*. But its hand's in Ottoline's hand. And that hand's as sharp as a pin.
"She never moved," says Thessaly. "The whole night. She must have known that it'd be... Oh, you clever thing. You clever, clever thing. You left us a hand."
Brother Tib comes to find you afterwards. He's got a chip of the camera's own lens, on a chain. "It fell out when we opened her up," he whispers. "Ninety-one years, it's been looking at one thing. I thought it'd like to see some others."
@set jewel:lens, clue_plate, thessaly+2, lumen+2, comp:longexposure
? exposure | If someone left a shutter open on your life for ten years, what would blur? What would come out sharp?
-> RET

#case_soup The Star in the Soup
@set fact:neutron
There's something in Brother Anstruther's soup. It's small, hot, and silver, and hums in B flat.
"That's a star," says Brother Anstruther, in awe.
"It isn't," you say. You're nearly sure. It's a wanderer from the other direction, that's all, from up. They do come down sometimes. This one's homesick and it's got barley on it.
"If it was," Leila says, "it depends on which sort. There's a sort where one teaspoonful would weigh as much as a mountain." Everyone looks at the spoon. Brother Anstruther puts it down on the cloth, slowly, and takes his hand away.
You all stand round looking at it. No one has the least idea how you'd go about putting something back into the sky.
*[temper=ember] Hold it in your bare hand >> It ought to burn. It's like shaking hands with a cousin. It tells you all sorts of things, in B flat, mainly about *helium*. When it's got its breath back it gives you a peck on the thumb, and goes up through the skylight on its own. There's still a mark. || wonder+2, lumen+1
*[temper=gale] Give it a lift >> You take a breath, and you put it under the thing like a hand. Up it goes: past the rafters, past the weathercock, wobbling, like a child on a first bicycle. "Don't stop," pleads Brother Anstruther. You don't. You're purple. It goes *ting*. || wonder+1, nerve+1, lumen+1
*[temper=star] Hum back >> You've known the tune all your life. You'd thought it was tinnitus. It stops; it turns round in the spoon. "You're one of ours," you hear, or something like it. "What are you doing down there?" "Soup, mostly," you tell it. || wonder+3
*[temper=tide] Float it >> You ask the soup, nicely. It rises, in a column, turning, with the star on top like a ball on a seal; out of the window; up. "That's Tuesday's dinner," says Hob. || craft+1, hob+1, lumen+1
*[temper=stone] Ask the mountain >> You put your palm on the floor. "Oh, that," says the mountain, after about an hour. "I get those. Leave it with me." In the morning the spoon's clean, and the mountain's a tiny bit taller. || care+1, wonder+2
* A very big catapult >> Teo draws it on the back of the rota. It takes three days, and all the bedsprings. It goes up, and up, and there's a tiny *ting*. The next night Brother Tib counts Cassiopeia twice, and has to have a lie-down. || nerve+1, teo+1, craft+1
* Ask Perigee >> They don't say anything. They put the thing in a teaspoon. They go out along the ridgepole and up the lightning rod, and stand on the very tip of it, on one foot, in the wind, and hold it up over their head like someone changing a bulb. || perigee+2, wonder+1
* Ask it whether it wants to go >> It thinks about it. It goes on humming. In the end it goes and lives in the stove, and the bread's never been so good. || care+2, hob+1
@set comp:soupstar, lumen+2
? soupstar | Something from a very long way away has turned up in the middle of an ordinary dinner. What is it? What does it want?
-> RET

#case_library The Cold Reader
@set fact:knights
There's a library at High Perihelion. Nobody's allowed in there. "It isn't forbidden," says Brother Tib. "It's only that people go in to look something up, and we find them on Thursday."
It's icy. The books are blank. They look blank; until you've had one open on your knee for a minute, and then the words come up out of the page, like something rising through a pond, and it's about you.
It's not a wicked thing, whatever is living in the shelves. It only wants to be read, and it's found out what people can't put down.
You open one at random. It's the story of what everybody says about you when you've left the room.
"Is it *good?*" whispers Brother Tib through the keyhole. "I got the one about my handwriting."
"In the *old* ones," he goes on, wistfully, "there's generally a snail. In the margin. There'll be a psalm, and then down at the bottom there's a knight, in all his armour, fighting a snail. They're in dozens of them. The snail's often winning."
* Read it >> It's three pages. You'd thought it would be longer. It's mostly about dinner. There's one line which is so kind that you've got to go and stand by the window. || nerve+1, care+1
* Close it, and read the thing in the shelves a story instead >> You do the one with the bear and the three brothers. You do the voices. By the end of it there's a cold small weight leaning on your shoulder; and the book on your knee has filled itself up, cover to cover, with *bears*. || care+2, wonder+1
* Fetch Leila >> "It's miscatalogued," says Leila, in tones of horror. She's in there for two days. When she comes out she's got frost on her eyebrows and she's radiant, and everything's in order, and the thing in the shelves has got a library card. || leila+2, craft+1
@set comp:coldreader, lumen+2
? pages | Write the kind line that you'd find in the book about you. Put it in the mouth of the person who'd say it.
-> RET

#rest_hh
You stay in bed. The snow goes past the window, up, down, sideways. Someone brings you a hot brick wrapped in a sock. You've not produced a single useful thing since October. You wait for that to feel terrible. You wait quite a while.
"What have you done today?" you hear Hob ask Teo, outside the door.
"Nowt," says Teo.
"How was it?"
"Difficult," says Teo.
%draw rest | An idle draw. What's going on underneath the snow?
@set lumen+2, care+1
-> RET

#h_close Meltwater
On your last morning you go out into the courtyard. The basin is so bright it hurts. Four thousand of them, green and gold, are spinning in the sun, all of them wanting to be off.
You've got your pen in your pocket. You had forgotten about it. You take the cap off, for something to do with your hands. And there's a blot, fat and blue, on the snow. And then a line.
{i:Wind W, light,} you write. {i:Everything's dripping.}
%still spring | You put your hand in the spring. / It's so cold that it's nearly a sound. / It goes round your fingers, and it's on its way.
@who mabb
Inspector Mabb is going down by the other road. She's got her umbrella, and a hat that Hob crocheted. She shakes everybody's hand. "I shall be sending in my report," she says. "It'll say that the trail went cold." The corner of her mouth moves. "It's quite true."
And then, over her shoulder: "If you ever need anybody found. I'm really awfully good."
"And you're to have this." It's her whistle, the regulation one, brass, on a bit of ribbon. "I've never blown it. I always thought, what if somebody *came?*"
@set jewel:whistle
[mabb>=3] She's gone about twenty yards when she turns round, comes back, and hugs you like somebody who's read about it.
? thaw | What stopped working, and then began again when you'd given up watching it? Did you ever find out why?
-> h_south

#h_south South
You go down with the river. It's in a hurry now. Teo doesn't talk for the last ten miles. At the reed bed she wades in, right up to her neck, and feels about. And then you see her face.
It takes a day and a half, with ropes. She comes up streaming, green to the gunwales, with an indignant pike in the galley. The gold leaf's as bright as the day it was put on.
"Told you," Teo says to the ship, with her arms round the mast. "Told you it was only for the winter."
Leila's got the *Catalogue* open on her knee. "They can't stop in a barrel," she says. "They're well enough to want something now. They'll want warm water, and holes to hide in. They need something to live with. There's a reef, at Halfmoon. Page ninety." She holds it out to you. There's a pencil line down the margin. "You wrote: *I should like to see this one day.*"
-> c6_open : South, as far as there is
`);
