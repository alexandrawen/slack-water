/* Slack Water: weather in the hands, the Assembly, the band, and marks in ink */
(window.STORY = window.STORY || []).push(String.raw`
#temper1 Something Wrong With Your Weather
@who teo
"Are you doing that on purpose?" says Teo.
"Doing what?"
"That."
You're standing in the boatyard, mildly annoyed about a bill, and there is weather coming off your hands.
"Oh, good," says {fam}. "It's come in. I was beginning to think you'd been weaned too early."
Every Reckoner has a bit of the world that leans toward them. Ottoline's kettle never needed a stove. It's called your *temper*, and nobody can choose it, though people do try. It's been there all along, says {fam}, like a word in your own language you've been pronouncing wrong.
"What do I do with it?" you say.
"Not sneeze," says Teo, moving the turpentine.
%quiz temper
"There's a sound, as well," {fam} says. "When it's running strong. Everybody nearby will hear it, only faintly, as if it were in the next room. Ottoline's was a match being struck. Hob hears a kettle whenever Hob's happy, he thinks it's the kettle."
%ask note | What sound do people hear, faintly, when your weather's up? | e.g. pages turning, a far-off train, someone laughing two streets away
Teo has tilted her head. She's listening to it.
"Huh," she says. "I've been hearing that since you got off the boat. I thought it was the guttering."
{i:Your temper gives you choices that no one else would have. Once in each chapter you can also let it into a roll of the dice.}
@set tempered, wonder+1
-> RET

#ball1 An Invitation, With Reservations
@set fact:heels
@who honoria
It comes on a silver tray, carried by a footman, who has carried it up two hundred and twelve steps and would like that taken into account.
**The Hon. Mrs. Honoria Threlkeld. An Assembly. Dancing. You will come.**
"It isn't a question," you say.
"It's never been a question," says the footman.
Mrs. Threlkeld took the big house on the point last spring, for her nerves, which are made of piano wire. She is fifty-eight, twice widowed and never once contradicted, and it's universally acknowledged in Low Vesper that a single person in possession of a good telescope must be in want of managing.
"There you are," she says, at the top of her staircase, inspecting you through a glass on a stick. "You're less peculiar than I was promised. I'm extremely disappointed. Turn round. No, the other way; I've seen that side. Is that ink?"
"It doesn't come off."
"Then we shall say it's lace."
She's in scarlet heels that would kill a goat. "They were for men, of course," she says, coming down in them like a galleon. "For Persian horsemen, so as not to fall out of the stirrups. And then for kings. We took them off you, and we've been in pain ever since. I regard it as a victory."
* "I'm told you have nerves, ma'am. I hope I shan't get on them." >> There's an appalling silence. Then the glass on a stick is lowered an inch. "Good heavens," says Mrs. Threlkeld. "It talks. Come and stand by me at supper. I've had nothing to sharpen myself on since the Bishop died." || nerve+1, honoria+2
* Curtsey, bow, or do something in between that turns into a stumble >> "Charming," she says. "Like a giraffe being shot. You must do it again for my sister." || care+1, honoria+1
* "You've a very fine staircase. Do people often fall down it?" >> "Only the ones who admire it," says Mrs. Threlkeld, with the first gleam of real affection. || wonder+1, honoria+2
-> ball2

#ball2 Tolerable
@who fitz
The room's all candles and elbows. Junie is dancing with a curate as though she were moving a wardrobe. You've got your back to a pillar, and a glass of something with a cherry in it, when you hear your own name on the other side of the pillar.
"The new Reckoner? Oh, presentable," drawls a voice. "In the way that weather is presentable. One wouldn't cross the road to get out of it."
You walk round the pillar.
He's beautifully dressed, and he has the grace to shut his eyes. "I don't suppose," he says, without opening them, "that you're somebody else?"
"I'm afraid it's cleared up," you tell him. "The weather. You may as well cross over."
One eye opens.
"Oh, no," says Fitzgerald Amory, with dawning horror. "You're going to be fun. I'd so counted on being bored. I've got a novel to not write."
* "What's it about, the novel you're not writing?" >> "A man at a party," says Fitz, "who says something unforgivable about a stranger, and finds out in chapter two that they're the only person in the county worth talking to. It's a tragedy. He's got to be sincere by the end. I can't think how it's done." || fitz+2, wonder+1
* "You owe me a dance and an apology. I'll take the dance." >> He dances like a man filling in a form, exquisitely. "I am sorry, you know," he says at the turn, to a point above your head. "I do it before other people can. It's a sort of tic." And, at the next turn: "Don't tell anyone I said so. I've a reputation as a swine." || fitz+2, nerve+1
* Say nothing. Hand him your cherry. >> He looks at the cherry. He looks at you. "I've been cut dead by duchesses," he says faintly, "and it never had half the fruit." He eats it. You've been friends ever since. || fitz+3, care+1
-> ball3

#ball3 The Card of Dances
"Sets!" bawls the master of ceremonies. A small girl comes round with a basket of ribbons. You put your hand in; whoever's wearing the match is yours for the next.
"I ought to warn you, it's rigged," Fitz murmurs. "Honoria does it by the light of her own malice."
%colour ribbon | Four possible partners. Which ribbon?
= Someone who can't dance >> It's Teo, in a borrowed waistcoat, with {colour} round her wrist and terror in her eyes. "I don't know what to do with my feet," she hisses. "Stand on mine," you say. She does. She weighs what a boat weighs. You go round the whole room like that, like a very slow lighthouse, and by the end she's counting under her breath and smiling at the floor. || teo+2, care+1
= Someone who never stops talking >> The {colour} ribbon's on Junie. "I've got gossip," she says, seizing you. "The vicar's in love with the organ. Not the organist! The organ!" You're both asked to leave the set for laughing, and go and do your own one in the pantry. || junie+2, lumen+1
= Someone who apologises to the furniture >> "Oh dear," says Anselm, holding up his {colour} ribbon. "I'm so sorry. I'll be dreadful." He isn't. He's lovely. He hums. Halfway down the set he forgets to be frightened, and he spins you, and his glasses fly off into the punch. "I can't see a thing," says Anselm, radiant. "Is it going well?" || anselm+2, wonder+1
= The hostess herself >> "Don't gape," says Mrs. Threlkeld, {colour} ribbon at her throat, and leads. She was the best dancer in three counties, once. She's still the best dancer in this one. "My second husband proposed to me during this figure," she remarks. "I said, Mind the step. He never knew if it was a yes. I found it kept him attentive for nineteen years." || honoria+2, nerve+1
-> ball4

#ball4 A Truth Privately Acknowledged
@who honoria
You find her on the terrace at midnight, with her shoes off.
"I suppose you think me ridiculous," says Mrs. Threlkeld, to the sea.
"I think you're the only person in town who'd say so first."
"Hm." She wiggles her toes. "I'm a clever woman, you know. When I was your age it was considered a sort of squint. One was expected to look at people sideways until they felt better. So I took up matchmaking. It's the only branch of engineering they let me near." She looks round at you, sharp as a tack. "They tell me the sea's going out."
"Yes, ma'am."
"How rude of it. Has anybody spoken to it?"
You open your mouth. You find you haven't got an answer. It's the first sensible question anyone has asked.
"Well, there you are," says Honoria Threlkeld. "In my experience it's no good being indignant with people. One simply has to go round, and be shown in, and ask them what they mean by it. Pass me my shoe."
At the gate Fitz is waiting for you with your coat. "I've thought it over," he says, "and I believe we should marry. I'm penniless, you're inky, and neither of us would ever have to go to one of these alone again."
"No, thank you, Fitz."
"Oh, thank God," says Fitz. "Same time next year?"
@set lumen+2, fitz+1, ballgone
? ball | Who'd you hope to find on the other side of the pillar? What would you say to them, if you were allowed to be as witty as you are three hours later in the bath?
-> RET

#b_open Nobody Looks at the Drummer
@set fact:hedy
@ch 4
@age 31
@who perigee
The trouble is getting into the city at all. Somebody at the College has been counting the jars that went missing from their suppliers, and there's a picture of the *Second Opinion* on every harbour wall from Port Lorne to Meridian. It's quite a good picture.
"You can't sneak eight people anywhere," says Oye. "We're a parade."
"Darling," says Perigee, sitting up slowly. "So be a parade."
"What?"
"Nobody's ever looked at the drummer. I've been in show business since I was born. If you want to be invisible, get on a stage with somebody in a better hat." Their eyes have gone enormous. "We'll be a band. We'll tour the coast, all the way in. They'll open the gates for us. They'll carry our bags."
"There was a film star," Perigee says, "Hedy Lamarr, they called her the most beautiful woman in the world, and she went home at night and *invented* things. She worked out how to make a radio signal hop about so that nobody could jam it. With a composer. They did it with piano rolls. She gave it to the Navy, and they told her to go and sell kisses." They lie down again. "People only see the frock," says Perigee.
There's a silence, while eight wanted persons think about this.
"I can play the spoons," says Hob.
%ask band | What's the band called? | e.g. The Tolerable Weather
%ask instrument | What do you play? (You may play it badly.) | e.g. the accordion, with feeling
-> b_oral

#b_oral An Oral History
{i:From* The Meridian Weekly Listener, *thirty years later. "They Were Only Meant to Be a Disguise": the true story of {$band}, as told by the people who were there.}
**HOB (spoons, vocals):** It was a disguise. That's all. I want that in print.
**PERIGEE (vocals, tightrope):** It stopped being a disguise at about bar four.
**OYE (bass, arguments):** We were terrible. We were so bad in Port Lorne that a man gave us money to go to Port Ellery.
**ANSELM (piano, apologies):** I'd like to apologise to Port Lorne.
**BAO (drums), signing, translated by her sister:** I WAS NEVER TERRIBLE. I COULD FEEL THEM ALL BEING TERRIBLE THROUGH THE FLOOR.
**TEO (guitar, built it herself):** She'd hit the beat, and it'd come up through your boots, and you just sort of... stood up straighter.
**FITZ AMORY (manager):** I'd come down for a weekend. I was wearing white linen. I said, "Who's in charge here?" and six people pointed at the donkey. So I took ten percent.
**THESSALY (theremin; nobody knows where she got it):** I'd been in a band before. In the war. I forget which war. It was mostly lutes.
**HOB:** And then that one. {$instrument}. God help us.
**PERIGEE:** They were *magnificent*.
**OYE:** They were flat.
**PERIGEE:** They were magnificently flat.
-> b_van

#b_van On the Road
**FITZ:** We had one van. It had been a hearse. It smelled of lilies, and Hob.
**TEO:** I'd fixed the engine. I'd just not fixed it all in the same direction.
**JUNIE (merchandise):** We'd argue about whose turn it was on the sofa. There was a sofa. I don't know why there was a sofa, but by August it had its own fan club.
%colour van | Everyone remembers one night on that tour. Nobody remembers the same one. Pick a night.
= The night of the wrong town >> **OYE:** I *navigated*. I'm a cartographer. I'll admit that the map was {colour}, and upside down. **ANSELM:** We set up in the square and played the whole first set before someone told us it was a funeral. **HOB:** They asked us to stay. We did the slow one. There wasn't a dry eye. **PERIGEE:** The *widow* got up and danced. She said he'd have been furious to miss it. || anselm+1, oye+1, care+1
= The night of the goose >> **BAO:** I DON'T WANT TO TALK ABOUT THE GOOSE. **TEO:** It got on stage in the second verse. It had a {colour} ribbon on. It just stood there. **FITZ:** It had more presence than the rest of them put together. I offered it a contract. **BAO:** I PLAYED THE ENTIRE SOLO STANDING ON THE STOOL. **OYE:** Best solo she ever did. There's a recording. You can hear it hiss on the two and the four. || bao+2, lumen+1, goose
= The night you all told the truth >> **TEO:** We'd run out of petrol. There was a field, and a {colour} sort of dusk. **HOB:** Somebody said, what'll you do when it's over? And nobody had an answer, and it went quiet. **PERIGEE:** And then they said, the one with the ink, "I'd like to be this scared about things for the rest of my life, please." **OYE:** I wrote that on my arm. It's still there. Have a look. || oye+1, teo+1, perigee+1, wonder+1
= The night of the rival band >> **FITZ:** They were called The Gulls. They had *matching {colour} jackets*. **PERIGEE:** Their singer said, "Oh, is it amateur night?" and I said, "Only if you're going on, sweetheart." **THESSALY:** I turned their amplifiers into bread. **ANSELM:** She did apologise. **THESSALY:** It was very good bread. **HOB:** It was. I've still got the starter. || perigee+2, thessaly+1, nerve+1
-> b_song

#b_song Four Notes, Going Up
**PERIGEE:** Every band's got the one song. The one they'll carry you out to.
**OYE:** We hadn't got one.
**ANSELM:** It was my fault, I'm afraid. I'd been humming the lamp. You know the lamp? Four notes, coming down. Everyone in the city's heard it all their lives and never noticed. I couldn't get it out of my head, it was so sad.
**TEO:** And they looked up from the floor, the inky one. They'd got chips in their hair. And they said, "What happens if you play it the other way up?"
%game tune
**HOB:** You could've heard a pin.
**BAO:** I FELT IT GO THROUGH THE VAN LIKE A DOOR OPENING.
**ANSELM:** It was an *answer*, you see. We'd none of us known it was a question.
%ask lyric | One line of the chorus. Just one. Yours. | e.g. come up, come up, I left the kettle on
-> b_fight

#b_fight Creative Differences
**FITZ:** You'll want to ask about Harrowgate.
**OYE:** I'm not talking about Harrowgate.
**PERIGEE:** Every band's got a Harrowgate.
**HOB:** It was over the second verse. Oye wanted it to be about the truth, and Perigee wanted it to be about the *feeling* of the truth, and they'd got a microphone each.
**JUNIE:** It was on. The microphone was on. There were nine hundred people.
**ANSELM:** I went and sat in the sofa.
**OYE:** I said a thing. I said, "You've never meant a word in your life, you just do it with your face."
**PERIGEE:** And I said, "At least I've got one, you go about like a filing cabinet with a grudge."
**TEO:** And the inky one just... started playing. Quietly. The four notes.
* You looked at Oye while you played it >> **OYE:** They looked straight at me. It wasn't fair. I've known that face since I was nineteen. I came in on the low part, because somebody had to, and I was crying so hard I was on the wrong string. **PERIGEE:** It was the right string. **OYE:** ...It was the right string. || oye+2, care+1
* You looked at Perigee while you played it >> **PERIGEE:** They were looking at me as if I were a person. In front of nine hundred people! I couldn't find the smile. I looked everywhere for it. So I sang it without. **OYE:** I'd never heard them sing before. I'd only heard them perform. I said so, after. We've been best friends ever since. **PERIGEE:** She's a *monster*. || perigee+2, nerve+1
* You shut your eyes, and played it to nobody >> **HOB:** Eyes shut. As if they were on their own in a kitchen. And one by one we all sort of... went in, and sat down. || wonder+2, hob+1, teo+1
-> b_roof

#b_roof The Last Gig
**FITZ:** So there we are at the gates of Meridian. Hearse, sofa, donkey. The guard's got the wanted poster in his hand. He looks at the poster. He looks at us. He says, "You're {$band}!"
**HOB:** I thought, that's it. That's prison.
**FITZ:** He says, "My wife loves you. Would you sign this?" And he holds out the *poster*.
**TEO:** So I signed it. It was a picture of my boat. It's quite a good picture.
**ANSELM:** We did one show there. We did it on the roof of the Corn Exchange. We hadn't got a permit. It was just getting dark, and all the blue lamps were coming on, right the way out to the hills.
~ nerve+perigee+oye Play it like it's the last one -> b_r1 / b_r2 / b_r3

#b_r1
**PERIGEE:** Have you ever been *inside* a bell?
**OYE:** We were good. I'll say it. For three minutes and forty seconds we were the best band in the world.
**BAO:** I COULD FEEL THE CITY. ALL OF IT. IT WAS KEEPING TIME.
**ANSELM:** And on the last chorus, when we went up, on the four notes: the lamps flickered. Every one of them. Forty-one thousand. It was as if they'd all... breathed in.
@set lumen+3, nerve+1, bandgood
-> b_end

#b_r2
**HOB:** A string went. Then the piano went.
**ANSELM:** It went *through*, actually. Into the Corn Exchange.
**OYE:** So we sang it. Just voices. There were people leaning out of windows. Somebody's gran on a balcony took the high part.
**TEO:** And the lamps flickered. Only once. I saw it. I've never told anyone; I thought I'd got something in my eye.
@set lumen+2, care+1, bandgood
-> b_end

#b_r3
**FITZ:** It was a catastrophe.
**PERIGEE:** It was *raining*.
**OYE:** They cut the power in the first verse. Nobody could hear a note. The whole band's soaked, and yelling, and we can't even hear each other. And I look down, and Bao's still playing, she never heard it stop, she's just got her eyes shut, grinning. And four thousand people in the street are stamping on her beat.
**BAO:** THEY COULD FEEL IT. *FINALLY.*
@set lumen+2, bao+2, bandgood
-> b_end

#b_end
**INTERVIEWER:** And after that you never played together again?
There's a pause on the tape here. You can hear a kettle.
**HOB:** We'd things to do.
**PERIGEE:** But if you're ever at somebody's wedding, and there's a comb and a bit of paper...
**OYE:** Turn that off a second. Is that thing off?
Someone's humming, near the microphone. It's four notes, going up. One by one the rest of them come in.
%play tune
{i:(The recording ends.)}
In your hand that night, when they've all gone to sleep in a heap, there's a little brass plectrum on a bootlace. Teo cut it from the string that broke. "You needn't wear it," she says, not looking. "It's just so you've got it."
@set jewel:plectrum, comp:theband, teo+1
? band | It's your entry in the oral history. What do you say happened? What do you leave out, and who'd correct you?
-> in_goose : Come down off the roof

#mk1 A Line in Your Own Hand
@who hob
Hob's got his sleeve rolled. On the inside of his forearm, very faded, in Ottoline's writing, it says {i:H. was here, and was needed.}
"She did it with a sail needle," he says. "Reckoners do. Not sailors' marks, or mourning marks. There's marks in a dozen countries that belong to the folk who earned them, and those are theirs, and you keep your hands off. This is just what you lot do: you write it in the log, and if it's true enough, it wants to go somewhere it can't be dropped." He pushes over the stool. "Your ink. Your words. Nobody else can wear it, and nobody can take it off you. Well? What've you learned that's true enough?"
%game mark
"Hold still," says Hob; and then, a while after, wiping it with the corner of a clean cloth: "There. That's in the log."
"Did yours hurt?" you say.
"Like billy-o," he says fondly.
@set hob+1, marked1
-> c2_close

#mk2 The Same Small Thing
@who bao
It's Bao's idea. It's the last night of the hot week, and nobody can sleep, and you've got a lamp, and a needle, and a bottle of your own ink.
*All of us,* she signs. *Same thing. Same place. So if I find your ARM on a beach I'll know who to be cross with.*
"That's the most romantic thing anyone's ever said to me," says Perigee.
"What'll it be, though?" says Anselm. "I do think it oughtn't to be a scone."
There's a long debate. There's a motion in favour of the scone. In the end they all look at you.
%game mark
You do everyone's, one after another, by lamplight, until your hand cramps. Leila checks the spelling, though there aren't any words. Teo looks out to sea and holds Oye's hand so hard that Oye swears. Thessaly's is the last. You've got to do it three times, because her skin keeps forgetting. The third time, she puts her own palm over it, and frowns, and says a word to it; and it stays.
"There," says Thessaly, in a whisper. She's looking at the inside of her wrist as if there were a window in it. "Now I've got something written on me."
@set oye+1, bao+1, teo+1, anselm+1, perigee+1, leila+1, thessaly+2, marked2
? marks | If you and your friends all wore the same small thing, what would it be? Who'd vote for the scone?
-> RET


#c3_doors The Tent of Unlabelled Doors
@set fact:monty
@set fcount+1
"No refunds," says the child on the stool. She's about eight. She has a moustache drawn on. "Everyone always asks what's behind them. And I say, *how should I know, I only work here.*"
"What's the most popular?"
"The one they don't pick," says the child, with feeling.
"She's not wrong," says {fam}, in your ear. "If there's three, and you've picked, and somebody who knows shows you a bad one, always change. It's two to one."
"That can't be right."
"That's what all the professors said."
%colour doors | Five doors, no handles, freshly painted. Which one?
= A room exactly the size of you >> The {colour} door opens onto a cupboard lined with quilts, with one candle and a slot for biscuits. It fits you like a pocket. You shut the door. Nobody needs you. A biscuit arrives. "Ten more minutes?" says the child's voice, through the slot. "Everyone says ten more minutes." || lumen+2, care+1
= The backs of the scenery >> Behind the {colour} door is the wrong side of everything: canvas and struts, and a man on a ladder painting the moon. "You're not supposed to see this bit," he says. "Hold the bucket." You hold the bucket. He lets you do a crater. It's still there; you can see it with a good telescope, on the left. || wonder+2, craft+1, crater
= Somebody else's birthday >> Through the {colour} door they all shout *SURPRISE!* It's quite clear to everyone that you're not Graham. There's a pause. "Well, he's late," says a woman in a paper hat, "and you've got a nice face," and they give you his cake. When Graham does turn up you've already cut him a slice. || care+2, nerve+1
= The sea, at a different time >> The {colour} door opens onto a beach. It's hot. There's a reptile the size of a tram, asleep in the shallows, with its chin on a rock. It opens an eye. "Sorry," you whisper. It shuts it again. You tiptoe out backwards. There's a shell in your turn-up that nobody's seen for a hundred million years. || wonder+2, curio
= The child on the stool >> You go in through the {colour} door and come out exactly where you were. "Oh," says the child, sitting up very straight. "Nobody's had that one before." She takes off her moustache and hands it to you, with ceremony. "You're in charge now," she says, and runs. You mind the doors for a quarter of an hour. It's the best job you've ever had. || nerve+1, junie+1, moustache
-> c3_fair

#c5_tram Any Tram You Like
@set fact:ampers
@who oye
"We're early," says Oye. "I never thought I'd say it. We've two hours before we ruin our lives."
A row of trams is standing at the terminus, humming, all different colours. Nobody's ever put up a sign to say where they go. Meridian considers it vulgar to ask.
"I lived here for ten years," you say, "and I only ever got the one to work."
"Right," says Oye, and pulls you up onto the platform by the strap of your bag. "Pick."
There's an advertisement over the seats, for soap, with an enormous curly *&*. "That used to be in the alphabet," says Oye. "It came after Z. You'd say, 'X, Y, Z, and *per se* and.' If you say it fast enough, with twenty other kids, it comes out as *ampersand*."
%colour tram | Four trams. Two hours.
= The end of the line, where the city stops >> The {colour} one goes on, and on, until there's only an allotment and a man with a wheelbarrow. "You've come too far," he says. "Oh, good," says Oye. He gives you each a carrot. You sit on an upturned bucket and look back at the whole of it, tiny and blue, and she says, "I was so scared of it. Look. I could cover it with my hand." || oye+2, wonder+1
= The street where they mend instruments >> The {colour} one lets you off in a lane of open doors, with a fiddle-maker in each of them, all tuning to different As. "What d'you want?" says an old woman with a cello between her knees. "Nothing, thank you, we're just early." "Then sit down," she says. "I need somebody to be wrong at." She plays you eleven bars. You think about them for years. || craft+1, care+1, lumen+1
= The bakery that's always just about to close >> The {colour} one stops, for no reason, outside a yellow window. "Two minutes!" says the baker. "I'm shutting!" "He's been shutting since 1911," says a customer. Pineapple buns, still too hot to hold. You eat them on the kerb, going *hah, hah, hah*, and Oye gets butter on her good collar and doesn't care. || oye+1, lumen+2
= Round in a circle, back to where you began >> The {colour} one goes round in a ring. It takes you past the library, the river, the room where you first met. "That's your old window," says Oye. There's somebody in it, with a lamp, working. They look up. You wave like lunatics. They look behind them, to see who it's for; and then, slowly, they wave back. || oye+1, care+2
-> c5_gate

#w_assembly The Speeches
@who honoria
"I had hoped," says Mrs. Threlkeld, rising like the wreck of something magnificent, "to marry Miss Achterberg to a baronet. I had one picked out. He had most of his own hair." She surveys the harbour floor, the lanterns, the motorcycle. "It appears that I've been overruled by the post."
There's cheering.
"I've made eleven matches," she goes on. "Nine of them were satisfactory, and one of them was mine. I should like it recorded that this one had nothing whatever to do with me. And that it's the best I ever saw. It's extremely galling. I shall need a sherry."
@who fitz
"She's crying," Fitz says in your ear.
"She's not."
"She's got something in her eye, then. I believe it's the wedding." He's quiet for a bit. He's holding his glass by the stem and turning it. "I finished it, you know. The novel."
"Fitz!"
"Don't shout. It turns out you just have to let him say it. The man at the party. He just goes up to them and says it, in quite short words. I was so angry. Eight years! I could have had it done in an afternoon." He's gone pink to the ears. "It's dedicated to you. It says, For the weather. If you're kind about it I'll never speak to you again."
* Be kind about it >> "I knew it," says Fitz, bitterly, into your shoulder. "I knew you'd be like this." || fitz+3, care+1
* "Tolerable, I suppose." >> He laughs until he has to put down the glass. "Oh, thank God," he says, wiping his eyes. "For a moment I thought we'd grown." || fitz+3, nerve+1
-> w_vows
`);
