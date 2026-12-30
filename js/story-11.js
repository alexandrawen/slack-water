/* Slack Water: what sort of friend you are, what you do when it's hard, the second familiar, the goose, and small joys */
(window.STORY = window.STORY || []).push(String.raw`
#heart1 What Sort of Friend Are You?
@who junie
"It's science," says Junie. She's got a magazine called *Tidings for the Modern Hearth,* and a pencil. "It's got a key and everything. Teo came out as a Labrador."
"I didn't come out as a Labrador," says Teo, from under the sink. "I came out as *Mostly Bs*."
"Mostly Bs is Labrador."
"What are you?" you ask her.
"I'm not allowed to do it any more," says Junie. "I kept putting *all of the above*."
%quiz heart
-> heart2

#heart2
"There," says Junie. She turns the page upside down to read the answers, and then she goes quiet, which doesn't happen. "Oh, that's right, though," she says. "That's really annoying. That's exactly what you do."
[heart=hearth] "You do the thing with the chair," says Teo, sliding out. "Somebody comes in, and there's already a chair."
[heart=lantern] "You turn up," says Teo, sliding out. "I've never once asked you. I've just looked round, and there's been somebody holding the other end."
[heart=bell] "You told me my varnish was streaky," says Teo, sliding out. "Nobody'd said. Nine years. I could've kissed you." There's a short silence, in which she goes back under the sink.
[heart=thread] "You asked after my knee," says Teo, sliding out. "I'd only said it the once. It was March."
* "What does it say to do about it?" >> "It says, *Avoid Capricorns, and try a bolder curtain.*" Junie shuts the magazine, tears out the page, and puts it in her pocket. "I'm keeping this one," she says. "For when you're being an idiot, and I need to wave something." || junie+1, lumen+1
* "Do Hob next." >> You do Hob next. He listens to the first question with his arms folded. "*A friend is late. Do you (a) worry, (b)*—" "Soup," says Hob. It goes on like that. He comes out as *Mostly Soup*. || hob+1, lumen+1
-> RET

#shadow1 {fam} Has Been Keeping Notes
"I've been keeping notes," says {fam}.
It's late. You're not doing anything wrong. You find you've sat up straight.
"On what?"
"On you. On what you do when it gets hard. I'm not being horrid. Everyone's got one. It's like a limp. Ottoline used to throw things, and then index them." {fam} turns over a page. There does seem to be a page. There seem to be several. "I'd just sooner we both knew its name. Then when it comes in, I can say, *Oh, hello, it's you.*"
"And that helps, does it?"
"It's very hard to be frightened of something," says {fam}, "once you've offered it a biscuit."
%quiz shadow
-> ARC1

#sh_gold1 Out of What?
There's a list at the back of the log. You've never shown it to anybody. {fam} is standing on it.
"Roof mended," {fam} reads out. "*Forty-one people helped. Ink sold: nine. Swam to the buoy. Learned nine signs.* What's all this?"
"It's just a tally."
"And you've put a number by each one. *Seven. Six and a half.*" {fam} looks up. "Out of what?"
You open your mouth. It turns out you don't know. It turns out you've been marked, all your life, by somebody who's never once told you what it's out of.
"You slept in on Sunday," says {fam}. "I can't find Sunday."
"Sunday didn't count."
"I was there," says {fam}. "I thought it was one of the good ones."
* Write Sunday in, without a number >> *Sunday,* you put. *Slept. Rain. {fam} was there.* It looks very odd, next to the others. It looks like somebody who's come to a job interview in a dressing gown. You leave it in. || grew+1, fam+1
* Give Sunday a nine >> "It's a start," says {fam}, and then, unable to help it: "Where did I lose the mark?" || fam+1, lumen+1
* Shut the book. It's only a tally >> "Mm," says {fam}. It's the *mm* of somebody who's got a great deal of time, and a limp of their own. || craft+1
-> RET

#sh_gold2 Nothing in Particular
@who perigee
You've done three watches running. No one asked you to. You've also re-coiled every rope on the *Second Opinion,* and alphabetised the tea.
"Stand still," says Perigee. They lick something, and they stick it on your forehead. It's a gold paper star.
"What's this for?"
"It's Tuesday."
"No, but what did I do?"
Perigee thinks hard. "You've got nice ears," they say.
"I didn't do my ears!"
"No," Perigee says, with interest. "It's not going well, this, is it? I'll do it again." They do it again. They do it eleven times, all over the ship, until you've got one on each elbow. Hob gives you a wide berth. "They used to clap when I fell," says Perigee, sitting back on their heels. "You start to think that you'd better keep on falling. Nobody ever clapped because I'd had a bath."
* Leave them on >> You're wearing all eleven when you meet a customs launch. "Decorated?" asks the officer, respectfully. "It was Tuesday," you say. || grew+1, perigee+1, lumen+1
* Stick one on Perigee, for no reason >> They go absolutely still. "Oh," they say. "It does feel peculiar, doesn't it?" They won't take it off to sleep. || grew+1, perigee+2
* Go and finish the tea >> You'd only got as far as *Lapsang*. When you come back up, there's a gold star on the wheel, and the lantern, and the bucket. The bucket looks thrilled. || craft+1, perigee+1
-> VOYAGE

#sh_gold3 The Path
You can't write. You can't measure anything in the dark. There's not one thing on this mountain that you're any good at, so you ask for a job, and Brother Anstruther gives you a broom.
"The path to the gate," he says. "It wants sweeping."
You sweep it. It takes until noon. It's the best-swept path in the history of the order. You turn round to admire it, and it's gone. It's been snowing the whole time.
"It's come back," you tell him.
"It does," says Brother Anstruther.
"So what's the point of it?"
He gives that his full attention. He's a man who once didn't speak to his own brother for a year over a colander. "Well," he says, "for about a minute and a half, somebody could've got to the gate."
* Sweep it again tomorrow >> You sweep it every day for a month. Nobody comes. On the thirty-first day there's a very small set of footprints down the middle of it, neat as stitching. A fox. She'd used your minute and a half. || grew+1, wonder+1
* Laugh till you have to hold on to the broom >> You laugh until the snow comes off the gatepost. Brother Anstruther watches, much struck. "I've never seen it done that way," he says. || grew+1, nerve+1
* Invent a better broom >> It's got two heads and a counterweight. It's a very good broom. The path fills in behind it at exactly the same speed. || craft+2
-> RET

#sh_gold4 The Prize for Crabs
It's the Halfmoon crab race. You've trained yours for a week. You've read up.
Yours sits down at the starting line, and folds its claws, and looks at the sea.
"He's pacing himself," says Anselm loyally.
Miko, who's nine, and has picked hers out of a bucket this morning, wins by the length of the beach. Then she comes over and looks at your chart of the prevailing sand.
"Is this yours?" she says. "It's ever so good. Why did you do it?"
"So I'd win."
"Oh," says Miko. She turns it the other way up. "I thought it was because you liked crabs."
And you look at it: at the careful claws, and the little eyes on stalks, and the one in the corner, waving, that you'd done for no reason at half past ten at night. You do like crabs. You'd clean forgotten.
* Come last, and ask for the wooden spoon >> There isn't one. Teo goes off and carves it. You keep it over your stove: LAST. It's the only prize you've ever got that makes you smile when you dust it. || grew+1, teo+1, lumen+1
* Give Miko the chart, and draw her another >> You do seven that afternoon. Not one of them's to scale. In the best one, the crab's wearing a hat. || grew+1, craft+1, care+1
* Demand a rematch >> You train for a month. Yours sits down again. You come to see that he's not slow. He's *finished*. || nerve+1, lumen+1
-> RET

#sh_gold5 The Back of the Log
You find it when you're packing up the old logbooks: the tally. It's got your twenty-nine-year-old handwriting, very small and upright, like somebody waiting to be asked a question.
[grew>=3] About a third of the way down, the numbers stop. You don't remember deciding to. There's just a Sunday, and then a gold paper star, stuck on crooked; and after that it isn't a tally at all. *Fox on the path. Lost at crabs. Hob hummed. Nobody needed anything till four.* It goes on like that for pages, and pages. It's the longest list you've ever made, and there isn't one thing on it that you could be given a mark for.
[grew<3] It goes on for years. *Six. Seven and a half.* It gets sparser, though. There are whole months with nothing in them, and you know what they were. They were Halfmoon. They were the long table. You'd been much too busy to keep score.
"What did it come to?" says {fam}. "In the end?"
You turn it over, and look at the back, and then the front.
"I don't think that it was ever out of anything," you say.
@set lumen+2, jewel:rings
-> c8_orrery

#sh_yes1 The Small No
@who junie
It's Thursday, and it's ten o'clock, and you've said that you'll be in four places.
You're judging the cats. You're holding a ladder. You're taking Mrs. Teague's side against Mr. Teague at eleven, and Mr. Teague's at a quarter past.
"How did you get to be on both sides?" says Junie.
"They asked so nicely!"
"Right," says Junie. She takes off her goggles. It must be serious. "Say no to me. Go on. I'll ask you for something. Can I have your left shoe?"
"...What do you need it for?"
"That's not a no! That's a yes with a hat on!" She points at the henhouse. "We'll start you on poultry. Go in there. Say no to a hen."
* Say no to a hen >> "No," you tell the hen. It looks at you. It doesn't fall down dead. It goes on being a hen. "Again," says Junie, "but like you're not sorry." By noon you've said it to nine hens and a duck, and you've gone rather pink. It's like finding out that you can whistle. || grew+1, junie+1, nerve+1
* Give her the shoe >> She wears it round her neck for the rest of the week. "I'm not giving it back," says Junie. "You'll have to want it." On Friday you go up to her on the quay, in one sock, and you hold out your hand. "Good," she says fiercely. || grew+1, junie+2
* Run. The cats are waiting >> The cats are waiting. You give all of them first prize. There's nearly a riot. || care+1, lumen+1
-> RET

#sh_yes2 I Don't Mind
@who oye
"Where shall we put in next?" says Oye, with her pen over the chart.
"I don't mind," you say.
She puts down the pen.
"That's forty," says Oye. "I've been keeping count. *I don't mind,* since the reef. *I don't mind if it's beans. I don't mind which bunk.* Do you know what it's like for us? It's like being on a ship with a very polite fog."
"I'm just being easy."
"You're not easy! You're the hardest person on this boat! I've got to guess!" She pushes over the pen. "I'm confiscating it. You can have it back on Wednesday. Until then you've got to mind."
It's terrible. By lunch you've minded about soup, and the window, and the third verse of a song. You mind about the *mug*. You feel like somebody going round a dark house switching on lamps. Oh, you keep thinking. *I live in here as well.*
* Pick somewhere you'd really like to go >> You put your finger on a speck. "It hasn't got anything on it," says Oye. "I know," you say. "I like the shape." You go. It hasn't got anything on it. It's got one tree, and a gannet, and it's yours, and you mind about it like anything. || grew+1, oye+2
* Mind about something that she's going to hate >> "Your singing," you say, with your eyes shut. "In the mornings. It's flat." There's a truly awful silence. "It is, isn't it?" says Oye, slowly. "It's my ears. Nobody's ever said." She laughs till she has to hold the mast. || grew+1, oye+1, nerve+1
* Say it once more, very quietly, to the sea >> "I don't mind," you whisper, over the rail. "Forty-one," says a voice from inside the potato locker. || wonder+1, thessaly+1
-> VOYAGE

#sh_yes3 Bowls
There are two parties at High Perihelion. One puts small bowls inside big bowls. The other puts big bowls under small bowls. They haven't sat together since the autumn.
"It's the same thing," says Teo.
"It is NOT," say eleven monks.
Both sides have come to see you, privately, in the dark. Both of them said how sensible you are. You've agreed with everybody. And now it's supper, and it's gone quiet, and they've all turned round on their benches to hear you agree with them out loud.
You can feel the old thing start up, like a little fan. *What would they like? What would* all *of them like?*
* "I don't like either. I think that they should hang on hooks." >> You could hear a spoon drop. Brother Tib does drop a spoon. "Hooks," somebody breathes. By Friday there are three parties, and yours has got seven monks in it, and a song. || grew+1, nerve+2
* "You're all going to be cross with me. Here's what I think." >> They're all cross with you. It lasts until Sunday. You keep on checking, like a tooth. You're still there. So are they. On Sunday someone passes you the salt. || grew+1, craft+1
* Agree with whoever's nearest >> It's a cat. You agree with the cat. It's accepted on all sides as very wise. || care+1, lumen+1
-> RET

#sh_yes4 The Goat
"You wouldn't mind having the goat?" says Dell. "Only for a week or so. While we do the roof."
You look at the goat. It looks at you. It's eating a hat. It's eating, in fact, your hat.
You're tired. You've got eleven corals coming on, and a letter to finish, and one free afternoon, and a hammock with your name on it. All of that goes through your head; and then you open your mouth, and you wait to hear yourself say *Of course!*
"No," you say.
A bird goes over. The lagoon goes on being the lagoon.
"All right, love," says Dell, not turning a hair, and takes the goat next door.
That's it. That's all. You stand there on the walkway for quite some time. You'd thought that there was going to be a *noise*.
* Get in the hammock >> You lie in it all afternoon. You don't read. You just say it over a few times, to the leaves, in different voices. "No," you say, like a duchess. "No," you say, like Bao. || grew+1, lumen+2
* Run after Dell and explain >> "It's only that I'm—" "You said, love," says Dell kindly. "I heard you. It's a whole sentence, that one. It doesn't need a coat." || grew+1, care+1
* Run after Dell and take the goat >> You have the goat for a week. It's a terrible week. You learn a lot, mostly about hats. || care+2
-> RET

#sh_yes5 Back at Four
There's a queue on the step. It goes down to the bench and round the corner. They've all brought eggs.
There are four days left until the end of the world. You haven't sat down since Tuesday.
You get a bit of card. You uncap your pen.
[grew>=3] BACK AT FOUR, you write, and you hang it on the door, and you go and have your lunch. You have it slowly. You mind which chair. When you come back at four they're all still there, and somebody's got up a card game, and an old man at the front says, "Nice lunch?" "It was, thank you," you tell him. "I had the good cheese." And then you help every single one of them, till midnight; and there isn't a drop of vinegar in it. It's just a present. You'd never been able to give one before. You'd only ever paid.
[grew<3] You write BACK AT. You look at it. You look at the queue. You see all of them, on day one, with their eggs, and you thinking that if you ever once said *wait* there'd be nobody there when you turned round. "Take your time," says the woman at the front. She's brought knitting. They've all brought knitting. They always had. You put down FOUR.
"I'd have waited till five," says {fam}, with a mouthful of your crust.
@set lumen+2, jewel:rings
-> c8_orrery

#sh_tool1 The Leg
@who junie
Junie's at your table, crying. It's about a person called Ambrose, and a dance, and some gloves.
The table's wobbling. You hadn't noticed that before. It's the back left leg. You could do that with a wedge. You're under there in a moment, with a mallet, and you hear her say, somewhere up above you, "—and I just felt so stupid—" and you say, "Pass me that shim?"
It goes quiet.
You put your head out. Junie's looking down at you, with a red nose, and a shim.
"It's stopped wobbling," you offer.
"It has," says Junie. "It's lovely. Well done." She blows her nose. "It wasn't the leg, though, was it?"
* Come out from under the table >> You sit down on the bench. You haven't got anything in your hands. It's dreadful. You don't know where to put them. After a while Junie puts hers in them, so that's that solved. "Tell me about the gloves," you say. || grew+1, junie+2
* Stay under there, but ask >> "What colour were they?" you say, from by the skirting board. "Yellow," says Junie, and slides off the bench, and comes in under there as well. It's quite roomy. You have your tea in there. || grew+1, junie+1, lumen+1
* Offer to have a word with Ambrose >> You've got a plan. It's got a *diagram*. "I don't want him fixed," says Junie. "I want him to have been nice." || craft+1, junie+1
-> RET

#sh_tool2 Three Plans
@who thessaly
Perigee's got a sadness. They've had it since breakfast. They say that it hasn't got a reason, it's just come, like weather.
You've made three plans. There's one with a kite.
"Those are very good," says Thessaly, looking at them. You're both sitting outside Perigee's cabin, on the step. "I like the kite. What's the plan for if it isn't broken?"
"If what isn't?"
"Perigee," says Thessaly.
You look at your three plans. The pencil's gone right through the paper on one of them.
"I used to do it with everybody," says Thessaly. "I'd say, *Here's how to live to be four hundred!* They were so polite. And then one day a man in a boat asked me just to hold his hat." She smiles, at nothing, at 1702. "I held it for the whole afternoon. I've never been so useful."
* Put the plans in your pocket, and knock >> "I haven't got anything," you tell Perigee, through the door. "I've only come." There's a long pause. The door opens about an inch, and a hand comes out, and it takes hold of your sleeve. You sit there like that until it gets dark. The sadness goes, some time around six. It didn't need the kite. || grew+1, perigee+2, thessaly+1
* Ask what sort of weather it is >> "It's drizzle," says Perigee, muffled. "It's the sort that you can't see, but you get wet." "Have you got a coat?" "No." You pass yours in. || grew+1, perigee+2
* Go with the kite >> It's a really good kite. Perigee flies it, and cries, and laughs, and says thank you; and is sad again by supper. "It was a lovely kite," they say, patting your arm. As if you were the one who was sad. || craft+1, perigee+1, lumen+1
-> VOYAGE

#sh_tool3 The Ankle
You come off the henhouse roof, in the dark, with a hammer. It was a good repair. It was a bad roof.
"It's not broken," says Leila, holding your ankle like a rare book. "It's a sprain. You're to stay in that bed for ten days, and you're not to help anyone."
"But who's going to do the—"
"We are," says everybody.
It's the worst ten days of your life. They bring you soup. They bring you your socks. Brother Tib comes and reads to you, and does all the voices the same. You lie there with your whole face hot, saying *sorry,* and *thank you,* and *you needn't.* You try to mend the bed from inside it.
On the sixth night it's Hob. He's got a bowl of water, and he's washing your foot, like somebody doing a turnip.
"You hate this," he says.
"I hate it so much."
"Aye. I did, too." He wrings out the cloth. "It's rude, though. Going round all your life, handing out presents, and then when somebody's got one for you, hiding behind the sofa."
* Let him do the other foot >> There's nothing the matter with the other foot. He does it anyway. You lie there in the dark, and you let him. It's like holding your breath, and then remembering that you needn't. || grew+1, hob+2
* Ask for something. A small thing. >> You practise it in your head first. "Could I have," you say. "Could somebody bring me my pillow?" Nine people get up. There's a collision. You get four pillows, and a goat. || grew+1, care+1, lumen+1
* Fix the leg of his stool when he's not looking >> "I felt that," says Hob. || craft+1, hob+1
-> RET

#sh_tool4 The Joist
@who teo
Teo's mending your floor.
"I could do that," you say.
"I know."
"It's just that I've got my own—"
"I know," says Teo. She's got three nails in her mouth. "You're standing in my light."
You go and stand somewhere else. You hold the lamp. You pass her a nail she hasn't asked for. You tell her there's a knot in that one. She takes the nails out of her mouth, and lays them down in a row, and looks up at you from the hole in your floor.
"Do you know what it's like," says Teo, "trying to do something for you? It's like trying to give a bath to a cat. You did my roof. You did my accounts. You sat up with me the whole of that week, and I never knew what to do about it. I've been carrying it round for four years. I thought, *One day they'll have a joist.*"
She's gone scarlet. She picks up a nail.
"So sit down," says Teo, "and have a joist."
* Sit down >> You sit on an upturned bucket with your hands between your knees. She hums. The light goes round the room. When it's finished, you jump on it, as hard as you can, and it doesn't so much as creak; and you see her face. Oh, you think. *That's what it looks like from there.* || grew+1, teo+2, lumen+1
* Say thank you, once, and nothing else >> It's extremely difficult. There's a *but* in your mouth like a marble. "Thank you," you say. It goes in, and it stays there. "S'all right," says Teo. || grew+1, teo+2
* Just hand her that one last nail >> She takes it. She sighs. She writes your name on the joist, on the underside, where you won't find it for a year. MENDED *FOR,* it says. NOT *BY.* || teo+2, craft+1
-> RET

#sh_tool5 Mr. Abney
The last one in the queue hasn't got an egg. He's just got his hat.
"It's my wife," says Mr. Abney. "She died in January. I know you can't do anything. I heard you were good with things that had gone wrong."
You've got the bench, and the bottles, and all your tools in rows. You've got ten years of it. You can feel your hands get ready.
[grew>=3] You take them off the bench. "No," you tell him. "I can't do a thing about it. Would you like to sit down?" He sits. You don't say anything clever. You find out that she kept bees, and cheated at rummy, and that she called him *Trevor,* which isn't his name. The kettle boils, and you're about to get up; and he puts out one hand. "I'll do it," says Mr. Abney. "I'd like to do it. Would you let me?" So you sit there, in your own kitchen, and a sad old man makes you a cup of tea. It's far too strong. You don't touch it with a spoon.
[grew<3] You've got as far as a tincture. It's blue. You've got quite a long way into explaining it before you see that he's nodding, politely, and he isn't listening, and that he's holding the hat by both sides as though it might get away. You put down the bottle. "What was her name?" you say. It's the only thing on the whole bench that works.
"You've left that drawer stuck," says {fam}, when he's gone. "It's been stuck a week. I've been waiting for you to say something."
"It's all right," you say. "It can just be a stuck drawer."
@set lumen+2, jewel:rings
-> c8_orrery

#sh_door1 The Coats
@who hob
It's Friday, and the whole town's in the Galley. Someone's got a fiddle. It's hot, and loud, and lovely, and round about nine o'clock you find that you're standing in the scullery with your coat on.
You don't remember deciding to. You never do. There's always a side door, and you've always known where it is, from about a minute after you've come in. You've left some of the best evenings of your life by the side door. Nobody ever minds. Nobody ever *notices*. You've been quite proud of that.
"Thirty-one," says Hob. He's doing the pans.
"Thirty-one what?"
"Coats. On the hooks. I count 'em. I can't do plates, but I've never been wrong on a coat." He doesn't turn round. "Every Friday, about now, it goes to thirty. And somebody comes in and says, *Where's the Reckoner?* And I say, *{Subll} be back in a minute.*" He rinses one. "I've been saying it for a year."
You hadn't known that anyone was saying anything.
* Hang your coat back up >> "Thirty-one," says Hob, with satisfaction. You go back in. "There you are," yell about nine people. It's as if somebody had put a hot brick in your chest. || grew+1, hob+2
* Go, but go out through the front, and say goodnight >> It takes you forty minutes. Everyone's got something to tell you. You're kissed by a fisherman. You get home with your ears ringing. You'd no idea it took so long. You'd no idea it was that that you'd been missing. || grew+1, care+1, lumen+1
* Go home. You're tired. It's all right to be tired. >> It is, too. "Night, thirty," says Hob gently. In the morning there's a covered plate on your step. || hob+1, wonder+1
-> RET

#sh_door2 The Crow's Nest
@who bao
There aren't any side doors on a ship. You've looked.
There's the crow's nest. You've been up there since four. Nothing's the matter. Someone had only asked you, quite nicely, over the potatoes, if you were all right, and you'd said, "Me? Yes!" and gone up a sixty-foot mast.
There's a scrabbling. Bao's head comes up over the edge. She gets in. It's a barrel. It's built for one thin sailor. She sits down opposite, with her knees in your ribs, and gets out a bag of nuts.
She doesn't say anything. She doesn't sign anything. She eats a nut.
After about half an hour you say, in the end, *I don't know how to do it. When somebody asks. I just want to be a long way up.*
Bao nods. She thinks it over. *When I went deaf,* she signs, *I stopped going in for dinner. It was too hard, so I said I wasn't hungry. My grandmother came and ate hers on the stairs. Next to me. Every night. She never SAID anything. She just had her soup.* She finds a good nut, and gives it to you. *You don't have to come down. I've brought my soup.*
* Tell her what the matter is >> It takes you nine signs, and you get two of them wrong. According to your hands, you are *sad about a cupboard*. She knows what you mean. || grew+1, bao+2
* Lean your head on her shoulder >> There isn't anywhere else to put it. The ship goes to and fro, with the two of you on the end of it, like something on a stalk. "Are you two all right up there?" bawls Teo. *TWO,* signs Bao, delighted, holding up the fingers. || grew+1, bao+2, wonder+1
* Eat the nuts >> You finish the whole bag, looking at the sea. She pats your boot on the way down. She's left the barrel lid off. || bao+1, lumen+1
-> VOYAGE

#sh_door3 Hide and Seek
They play hide and seek at High Perihelion. In the pitch dark, all over the mountain, with eleven monks and a police inspector. It goes on for days.
You're brilliant at it.
You've got in behind the flour bins. You've gone quiet, right the way down, the way you can: slow breath, soft edges, nobody here. You hear Leila go by. You hear Brother Tib, giggling. You hear somebody trip on Committee. An hour goes past, and then it's two, and you hear the bell go for supper, and the benches scrape.
It's so *peaceful*.
And then it comes to you, there in the dark with flour up your nose, that this is the thing about being the best in the world at hiding.
You can win.
* Call out >> You haven't got much of a voice. It comes out as a squeak. "I'm here," you say. And then, because no one's come: "I'm in here! I'd like to be found, please!" And there's a sort of cheer, and forty feet, and someone falls over the cat; and about nine people come in on top of you behind the flour bins. || grew+1, care+1, lumen+2
* Go and hide next to somebody else >> You feel your way along, until you bump into a coat. "Occupied," whispers Inspector Mabb. Then: "...There's room." You stay there together until Tuesday. || grew+1, mabb+2
* Stay a bit longer >> You're fetched out, in the end, by Hob, with a ladle. "I counted the spoons," he says. "I had one over." || hob+1, wonder+1
-> RET

#sh_door4 What Are You Thinking?
You're all lying on the walkway, after supper, with your heads in the middle, like a flower.
"What are you thinking?" says Anselm.
"Nothing!" you say. It comes out in one go, like a drawbridge.
No one says anything. It's a comfortable sort of quiet. There's a fish. And you lie there, and you look at the thing you were really thinking. It's quite small. It's got soft edges. You've been carrying it about under your jumper for days, and any time that somebody came near, you've stood in front of it.
You could go in. You could say that you'd left the stove on. You haven't got a stove.
"Actually," you say, to the sky.
Eight heads turn round.
* Say it >> "I was thinking that this is it," you say. "I was thinking that this is what I'll be remembering. When I'm old. I was thinking that I'm in the middle of it." It's awful. It's like taking off your skin. Then Oye's hand comes across in the dark, and gets hold of your ear, which is the nearest thing. "Me too," says Oye. "Me too," says somebody else; and it goes the whole way round, like a candle. || grew+1, oye+1, anselm+1, wonder+2
* Say half of it >> "I was thinking that I like your heads," you say. "Our heads?" says Perigee. "I like where they are." There's a silence. "That's the nicest thing that anybody's ever said about my head," says Hob. || grew+1, hob+1, perigee+1
* "...I was thinking about beans." >> "Were you?" says Anselm, and he turns his face, and looks at you, for just a second, as if he'd seen something go by behind the reeds. "Well," he says, quite gently. "Tell us when it's about something else." || anselm+2
-> RET

#sh_door5 The Front Door
There's a party at the Galley. It's for all of you. It's for coming back. You can hear it from step one hundred and six.
You stand outside in the dark. It's a year since you've been in a room with that many people in it who know who you are. You've already seen that the scullery window's open.
[grew>=3] And you laugh. You can't help it. *Oh, hello,* you think. It's you. You offer it your arm. And you walk up to the front door of the Galley, and you don't slip round it. You *bang* it open, so that it hits the wall, and the fiddle stops, and every head in the place comes round. "I'M HERE!" you roar. "I'M HERE, AND I'M STAYING TILL THE *END,* AND SOMEBODY'S GOT TO DANCE WITH ME!" You didn't know you had it in you. Hob's got a tea towel up to his face. "Thirty-one," he's saying. "Thirty-one."
[grew<3] You've got one leg over the scullery sill when the light goes on. It's Hob, with the pans. He looks at you. He looks at the leg. He doesn't say a word. He just moves the drying rack, so you've got somewhere to put your foot. "Side door's still a door," says Hob, and he gives you his arm down, like a duke. He walks you in. He doesn't let go of it till you've stopped shaking.
There's a hook, by the way. It's by the stove. It's got your name on it. There was a whole year when you weren't here, and somebody's been *dusting* it.
@set lumen+2, jewel:rings
-> c8_orrery

#fam2a Somebody in the Biscuits
You're two days out from the cairn, and somebody's been at the biscuits.
"It isn't me," says {fam}, before you've said a word.
"I didn't say that it was."
"I'd just like it on the record." {fam} has gone very stiff. "There's someone in there. I didn't like to mention it. They got on at the last sandbar. They haven't got any luggage."
You look at the biscuit barrel. The lid lifts by about half an inch. It goes down again.
"Can you have two?" says Anselm. "I thought it was like hats."
"It's rare," says Thessaly. She's hanging out of the lifeboat, upside down, to see. "One comes for who you are. That's the usual thing. But now and then somebody gets under way, and changes. And then there's one that comes for who you're turning into." She beams at you. "It's a great compliment. It's also a lot of hair on the chairs."
{fam} says nothing. {fam} is looking out to sea with enormous dignity.
You kneel down beside the barrel.
%quiz fam2
-> fam2b

#fam2b
"This is {fam2}," you tell everyone.
"Hello," says {fam2}, and falls out of the barrel.
{fam} looks {fam2} up and down. It doesn't take long. "I've been with the firm for twelve years," says {fam}.
"I've only just got here!" says {fam2}. "What do we do? Is there a uniform? Is that the sea? Which one of us is in charge?"
"I am," says {fam}.
"They are," says {fam2} to you, thrilled.
There's a pause.
"...You may sit on the left," says {fam}.
* Make room for both >> You've only got the two shoulders. It turns out that's how many you need. "Budge up," says {fam}. "I'm on the left!" says {fam2}. You walk about the deck like a pair of scales. || fam+1, care+1, lumen+1
* Have a word with {fam}, in private >> "You're not being replaced," you say. "I never thought so for a moment," says {fam}, in a voice like a cracked cup. You wait. "...It's only that I waited ten years," says {fam}. "I'd got used to there being one of me." You stay down there for quite a while. When you come up, {fam} goes straight over to {fam2}, and shows them where the good biscuits are. || fam+3
* Ask {fam2} what you're turning into >> "I don't know!" says {fam2}, wriggling with joy. "Isn't it good?" || wonder+2, nerve+1
-> VOYAGE

#gs_goose In Ottoline's Chair
There's a goose in the house.
It's in the armchair by the stove, the high-backed one that you've never sat in, because it always felt like somebody's. It's got its feet up. It gives you a long, cold, yellow look, like a landlady at the end of the month.
[goose] You know that goose. You'd know it anywhere.
[!goose] You've never set eyes on it before. It looks as though it's been told all about you, and had been hoping for better.
"Ah," says {fam}, in an odd voice.
"What's it doing here?"
"I think," says {fam}, "that it's come home."
{fam} hops up on the shelf, and noses out one of the old logs, from the very beginning. It's in Ottoline's hand, all loops. *Resigned my post,* it says. *Threw the weight through the window. B. bit the Chancellor.* You turn the page. *Set sail. B. disapproves of H.'s cooking.* There's one on every page. You'd always thought that it was somebody's *aunt*. *B. says it will blow. B. is right. B. will be insufferable. Cannot sleep. B. sat on my feet.*
"She was here for forty years," says {fam}. "Ottoline's. She walked out of that door, the night it happened. She didn't say a word. I thought we'd never see her again." {fam} swallows. "She's been going round looking. All this time. She's been trying to find someone who'd know what it was that they forgot."
The goose shuts its eyes. All at once it looks extremely old.
{i:B. for Bernadette,} it says inside the cover.
* "Hello, Bernadette." >> One eye opens. She thinks about biting you. You can see her weigh it up. And then she puts out her long white neck, and lays her head down, with great deliberation, on your boot. It weighs about as much as a teacup. You don't move until morning. || care+2, wonder+1
* Light the lamp, the way Ottoline did >> You strike the match. The goose watches it catch. She makes a noise that you've never heard a goose make. It's quite soft. It's what somebody'd say if they came in, late, and found that you had waited up. || wonder+2, lumen+2
* Ask if she'd like her chair moved nearer the stove >> She'd like it moved nearer the stove. She'd like it moved back. She'd like it moved two inches to the left. "She's staying," whispers {fam}, wild with joy. || care+1, craft+1, lumen+1
@set goose, bern
-> af_stool

#joy_v1 The Last Pen You'll Ever Need
@set fact:biro
There's a pen man in the market, on alternate Wednesdays. He's got a tray lined in green baize, and the patience of a heron.
"I'm only looking," you tell him.
"Of course you are," says the pen man, and he puts one in your hand.
It's so fine it hardly touches. It's got a bit of bite to it, just a hair, like a cat's tongue. You write what you always write, when you're trying one: *It rained all day on the Duke of Spain.* You write it again. You change the ink, and you write it again. It's *smoky,* this one, and it goes darker where you slow down. An hour goes by.
"Of course, there was a newspaper man in Hungary," says the pen man, polishing something, "who got tired of all this. Smudges. He'd seen how quick the ink dried on his papers, but it was too thick to go down a nib. So his brother made him one with a ball in the end. Bíró." He says it the way that another man might say *wolves*.
"This is it," you say. "This is the last pen that I'll ever need."
"I'm so pleased for you," says the pen man. He's got a small book under the tray. He makes a mark in it.
"What's that?"
"It's just a tally," says the pen man. "You're on eleven."
* Buy it >> You go home the long way, so as to walk past things with a new pen in your pocket. It's a perfectly ordinary street. It's never looked so *legible*. || wonder+1, lumen+2
* Give it back, and visit it >> You go and see it every other Wednesday. "It's been asking after you," says the pen man. || care+1, lumen+1
* Fill all the pens you've got instead >> You line them up along the bench. There are twelve. You rinse them out, one by one, and give every one a new colour, and the water in the bowl goes dusk, then plum, then sea. You'd forgotten that you had the green one. You've got everything. You've had everything for *ages*. || craft+1, wonder+1, lumen+1
-> RET

#joy_v2 Being Talked Out of It
@who anselm
"I need you to come to Port Lorne with me," you tell Anselm, "and talk me out of a bag."
"What's the matter with it?"
"Nothing!"
So he comes. You visit the bag. It's in the window. It's made of the kind of leather that'll look better when it's been rained on. You take it down. You open it. You shut it. It's got a *click*.
"You've got a bag," says Anselm, manfully. "It's a very good bag. It holds your log, and your other log."
"That's true."
"It'd only make the other bag sad."
"That's true!" You put it back. You feel marvellous. You feel like somebody who's been to church. You come out of the shop with nothing at all, and your whole life ahead of you; and you've got as far as the corner when you see that Anselm isn't there.
He's in the window. He's holding a hat.
"Talk me out of it," he mouths, through the glass.
* Talk him out of it >> It takes you twenty minutes and an iced bun. "Thank you," he says, on the ferry, with his bare head in the wind. "That was very close." || anselm+2, care+1
* Tell him that he looks wonderful >> He goes the colour of a post box. He wears it for eleven years. It never does fit. || anselm+3
-> RET

#joy_v3 The Middle of Autumn
@set fact:moonrabbit
The full moon in the middle of autumn's the roundest of the year, and in Low Vesper you've got to carry a lantern to it, so it won't feel shown up.
Everyone has made their own. There's a carp, and a rabbit. There's one that started out as a dragon, and had an accident. There's a stall with sticky rice dumplings on sticks, and somebody selling tea that smells of roses and lychees, and an old man who'll print you a picture of a cat drinking coffee if you turn the handle yourself.
"Where I come from there's a man in that," says Teo, looking up.
"It's a rabbit," says Anselm. "It's got its ears back. It's pounding up medicine, so that nobody has to die. My auntie showed me. Once you've seen the rabbit, you can't get the man back."
"What's yours?" says Junie.
You look at it. "I think it's a whale."
"It's got legs."
"It's an early one."
You go down the hill, the whole lot of you, in a long, wobbling, golden line; and the leaves have started to turn, and nobody's got anywhere to be. Somebody passes you a dumpling, over their shoulder, without looking. They just know that you're there.
%still lanterns | You stop on the bend, and let them go on ahead. / All down the hill, one behind another, everyone you know is carrying a light. / The moon's come up. It's got a bit of a smudge on it. / Any minute now someone will turn round, and see that you're not there, and *wait*.
@set lumen+2, wonder+1, junie+1
-> RET

#joy_v4 Dogs of the Upper Green
It isn't warm. You've brought a rug, though, and noodles, in tins with lids on, still hot, and you've said that it's a picnic, so it is.
"There's a dog," says Bao's slate.
There is a dog. There's another one behind it. It turns out that you've put down your rug in the exact middle of where all the dogs in Low Vesper go at four o'clock.
You name them. It's only polite. There's *the Colonel,* and *Soup*. There's one who looks like a bath mat, and one like a disappointed bishop. There's one that comes and sits on your foot, with its back to you, looking out over the green, as though the two of you had been posted there.
"He likes you," says the man on the other end of the lead.
"What's his name?"
"Keith."
You're not sure why it's so perfect. You think about it for days. You'll be doing the washing-up, and it'll just come over you: *Keith*.
@set care+1, lumen+2, bao+1
? dogs | Tell the page about something very small that made you very happy lately, and didn't cost anything, and wasn't for anything.
-> RET

#joy_v5 A Name for the Log
Your logbook's going at the corners. So Teo's found you a cover: a bit of good brown leather, off an old saddle. You're frightened to touch it.
"It'll mark," you say.
"Aye," says Teo. "That's what it's for."
You're careful with it for a week. You carry it like an egg. And on the eighth day you get caught in a downpour, and it gets the lot; and you stand there in the porch, nearly crying, and wipe it off with your sleeve; and it's better. It's got a bloom on it. There's a pale bit already, just where your thumb goes. There's one long scratch, and that's {fam}.
It looks like somebody. It looks like a person who'd stand at the back at a dance, being proud, and then turn out to have paid off everyone's debts.
"It wants a name," says {fam}.
%ask logname | What do you call it? | e.g. Captain Something, or the Honourable Gerald
You throw it into your bag with the keys, and the onions. It loves it.
@set lumen+2, craft+1
-> RET

#joy_v6 The Pearls
"They want re-stringing," says old Mrs. Sill, and puts a paper twist in your hand. "They were my mother's. I daren't. My eyes."
You tip them out onto a saucer. They roll about, and settle. They're not white, now that you look: they're cream, and grey, and faintly green, like a lot of small moons that have never been introduced.
It's slow. It's thread, bead, knot; thread, bead, knot. You've got to make every knot so that it lies right up against the pearl, so if it ever breaks you'll only lose the one. "That's what the knots are for," says Mrs. Sill. She's got the good chair. She's watching your hands. "Mother said that it was the whole secret of having a family."
"What was?"
"A bit of space, dear," says Mrs. Sill. "And then hold on."
* Ask what her mother was like >> "Loud," says Mrs. Sill fondly. It's dark by the time you tie the last one. || care+2, lumen+1
* Do it in silence, the two of you >> Thread, bead, knot. The clock ticks. Your breathing's gone slow. You've not thought about one single thing since four o'clock. || craft+2, wonder+1
-> RET

#joy_h1 The Pot
@set fact:chilli
It's too cold to sit anywhere but round the pot, so that's where everyone sits.
It's copper, and as wide as a cartwheel. It's got broth in it, red on the one side and white on the other, with a wall down the middle like a border. Everyone's got their own sticks. Everybody's got *views*. You put a thing in, and you count, and if you've lost it when you've got to ten then it belongs to the mountain.
"*Who's got my lotus root?*" shouts Hob, in the dark.
"It's gone over to the red side," says Leila. "It's defected."
"The mild one's too hot," says Anselm. He's weeping. "The mild one is."
"It isn't hot at all," Leila tells him. "It's a trick. It fits into the nerve that tells you you've been burned. There's nothing there. Birds can't even taste it. It's so that birds will eat them, and carry the seeds, and *we* won't."
"I don't think it's working," says Hob, with his mouth full.
Somebody hands you a tin of cold sweet tea that tastes of flowers and bonfires. Somebody's found a rice cake, and fried it in brown sugar till it's gone to lace. Your face is boiling, and your back's like ice. There's an elbow in your ear. You can't see who a single one of them is, and you know every one of them, by the *reach*.
%still pot | Listen. / That's nine people blowing on something. / That's the lid. That's the snow, on the other side of the wall, wanting to come in. / There. That's somebody putting the best bit in your bowl, and not saying so.
@set lumen+2, care+1, hob+1
-> RET

#joy_h2 The Last Episode
Every night, after the dark comes down, Brother Tib tells the next part of *The Vicomte of the Lower Marsh*. He's got it off by heart. It's been going on since October. There's a giant, and a wall, and a girl who's really the giant.
"And then," whispers Brother Tib, "she took off the glove. And there, upon her finger, was the ring."
Forty people breathe in.
"And that's the end," says Brother Tib.
There's a silence.
"What do you mean?" says Inspector Mabb. "The end of the chapter?"
"No, that's it. That's all he wrote." He sounds quite cheerful. "I think that he got another job."
"But who'd the ring belong to?" "What about the giant?" "He can't just *STOP!*" It's the closest that High Perihelion's ever come to a riot. You have to go and walk round and round the henhouse. You're *bereft*. You'd got plans for those people.
* Finish it yourselves >> It takes all of you a fortnight, a bit each. In Perigee's bit there's a wedding. In Leila's there's an *index*. In yours the two that you'd liked best just go home, and one of them puts the kettle on. "Oh, thank you," says Inspector Mabb, blowing her nose. || craft+1, wonder+1, mabb+1, lumen+1
* Start it again from the beginning >> "Really?" says Brother Tib. "I've never been asked for it twice." It's better. You can see the ring coming, from the very first night. You keep on gripping each other's arms. || care+1, lumen+2
-> RET

#joy_h3 One Ear Each
In the library there's a machine like a brass lily. If you put your ear to it, there's music: a lot of people, long ago, playing something slow. It's got two tubes. They're not very long.
So you've got to do it in pairs. You've got to sit on the floor, with your heads together, and have one ear each.
"You've got the good ear," says whoever it is that you've brought. You're not going to say who. You look at your sleeve and theirs. Yours has a hole in it.
Nobody talks. You can't, you'd miss it. When it gets to the part, though, *the* part, where everything goes quiet and there's just the one fiddle, you look round to see if they've noticed; and they've already looked round, to see if you have.
That's all that happens. It goes on for four minutes. Then somebody has to get up and wind the handle, and you both say, "I'll go."
? ear | Who would you give the other ear to? What would be playing?
@set wonder+2, lumen+2
-> RET

#joy_m1 The Honourable Game of Gourd
@who bao
There's a net across the beach, made out of a net. There are six of you on a side. You're not allowed to hold the gourd, you've only got to keep it from touching the sand.
*What are the rules?* you sign.
*Hit it,* signs Bao.
"What are the other rules?" says Leila.
*Hit it OVER.*
You're terrible. You're all terrible. Anselm shuts his eyes. Thessaly forgets which side she's on, and plays, with great distinction, for both. Teo has a serve that can kill a gull. And after about an hour something happens: you see the gourd go up, high, right against the sun, and you know, without looking, that Oye's gone left. So you go right. And your hands go up, and it's just there; and you put it back in the air, quite softly, like something you'd been lent; and Bao comes up behind you out of nowhere, and hits it into next week.
You all run about screaming. You've got sand in your *teeth*.
"Is that eleven?" pants Leila. "Is that a point?"
Nobody knows. Nobody's been counting since three.
@set nerve+1, bao+1, oye+1, lumen+2
-> RET

#joy_m2 Otter or Seal
"It's an otter," says Hob.
"It's a seal," says Dell.
There's a small dark head, out past the point. It goes under. The whole walkway leans over. It comes up again, six feet to the left.
"That was an otterish way of doing it."
"Seals can do that!"
"It's holding something," says Teo. "It's got hands."
"It's a log," says Leila, and everybody shouts at her.
It goes on all afternoon. There's a book opened. There are *diagrams*. By four there's money on it, and two people aren't speaking. By sunset nobody's got anything done at all; and the head comes up one last time, quite close, and it looks at the forty of you, all hanging over the rail with your mouths open. You can see that it's never been so happy. It thinks you're the ones who've come up to breathe.
"Well?" says Ruta, who's been out in the boat. "What was it?"
There's a guilty silence. Nobody'd looked.
* "Otter." >> "*HA!*" says Hob. He's insufferable for a week. || hob+2, lumen+1
* "Seal." >> Dell makes you a cake with a seal on it. It looks exactly like an otter. || care+1, lumen+2
-> RET

#joy_m3 The Tall Wood
@set fact:redwood
There's a wood on the third islet where nobody goes, because there's nothing to do there. You go, one morning, on your own, and you see what they mean.
There's nothing to do. There's only trees. They go up, and up, dead straight, until you have to put a hand on one to look at the top of it; and right up there, a long way off, there's some light, going about its business. It's got nothing to do with you.
The bark's soft. It's red. You could put your whole arm in the cracks. This one was here before the village. It was here before the College, and before anyone had thought of a lamp. It hasn't been waiting. It's just been getting on with it: a ring, a ring, a ring.
They drink the fog, trees like these. It comes in off the sea, and they comb it out of the air with their needles, three hundred feet up, and it drips down, and waters their own feet.
%still trees | You stand there, with your hand flat on it. / It isn't doing anything. / It's never once wondered if it was doing enough. / Something lets go of a needle, up there. It takes a very long time to come down.
"You've got a bit of tree on you," says {fam}, when you get back.
"I know," you say. You leave it on.
@set wonder+2, lumen+2
-> RET

#joy_m4 Where You Met It
Dell asks you, one evening, where you first met the sea.
You've got to think about it. And then you haven't, because there it is, whole, like something in a drawer: a grey beach, and enormous waves. You were small. You'd been told to keep your shoes on. It was *huge*. It was *loud,* and it kept on coming right up to you, and then thinking better of it. You remember that you weren't scared. You were *furious*. You'd been alive for all that time, and nobody had thought to mention it.
"And what did you do?" says Dell.
"I took off my shoes," you say.
? metsea | Where did you meet the sea? Or if it wasn't the sea: what was the first big thing that you ever loved, and what did you do about it?
"I've met a lot of people who came here to study it," Dell says, after a bit. She's looking at the water. "I always ask. There's some that say, At university." She pats your knee. "You're all right, you are."
@set wonder+1, care+1, lumen+2
-> RET
`);
