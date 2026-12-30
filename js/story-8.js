/* Slack Water: otters, octopus, cuttlefish, dolphins and whales */
(window.STORY = window.STORY || []).push(String.raw`
#case_otter The Otter's Pocket
There's an otter on your step, holding a rock, crying.
It's not the rock that's the matter. It's the pocket. All otters have one, a loose fold of skin under the arm, and they keep their favourite stone in there. This one's pocket, for some weeks now, has had no bottom to it. She puts in a clam, and it's gone. She's put in eleven clams, an urchin, a teaspoon, and, you gather, a *cousin*.
"May I?" you say. She lifts up her arm with great delicacy.
You reach in. You go in up to the elbow. You go in up to the *shoulder*. It's warm, and there's a breeze.
"There's a wanderer living in there," says {fam}, with their head in the pocket too. "It's a sort of cupboard. It thinks it's being helpful."
* Climb in after the cousin >> You'll never be able to describe it. It's *enormous*. There are shelves. The cousin's sitting on a heap of odd gloves with his feet up, eating somebody's birthday cake from 1840. You come out with him, eleven clams, and your own front-door key, which you'd lost on Monday. || nerve+2
* Explain to the wanderer about bottoms >> You draw it a diagram. It's mortified. It'd only wanted her to have *room*. In the end you settle on a pocket that's just slightly bigger than it ought to be. She fits two stones in there now. She's the envy of the raft. || craft+1, care+1
* Offer it your coat instead >> It moves in that evening. You've never had to look for a pencil since. Every so often you put a hand in your pocket on a cold day, and there's a clam. || care+1, wonder+1, coatpocket
-> case_otter2

#case_otter2
You row out at dusk to see her home. The whole raft's there, forty of them, on their backs in the kelp, wrapped up like parcels so as not to drift. They're going to sleep. She paddles in beside the cousin. She checks her pocket. And then she reaches out, without looking, and takes him by the paw.
"What do they talk about?" you whisper.
{fam} listens. "Clams," says {fam}. "And whether the big one's really asleep."
%still raft | Forty small chests go up and down. / So does the boat. So, after a bit, do you.
@set comp:pocketer, shells+1, lumen+2
? pocket | Turn out your pockets, real or otherwise. What's your favourite stone? Whose paw are you holding, so as not to drift?
-> RET

#case_octo The Thief at the Lending Library
@set fact:curse
Somebody's been taking books out of the Low Vesper Lending Library at night, and returning them wet.
There's no sign of a break-in. The door's locked. The window's the size of a letter box. Miss Aldous, the librarian, has a list: *Navigation for Boys. Knots. The Count of Monte Cristo* (twice).
Miss Aldous is in favour of the old methods. "They used to chain them to the desks," she says. "Or you'd put a curse in the front. *May he that steals this book be fried in a pan.* You'd be surprised how many came back."
You sit up behind Biography with a dark lantern. At a quarter to two there's a very soft sound, like someone peeling an orange. Eight arms come in at the window, one after another. The rest of her follows, poured through the gap like honey.
She's a big octopus, the colour of old brick. She goes straight to the shelf. She runs one arm along the spines, tasting them. She picks out her book, opens it on the floor, and goes white, and then red, and then stripy. You realise you're watching somebody *read*.
"She lives in the sea-water tank at the Aquarium Rooms," {fam} breathes. "That's four streets away. She must do it between the rounds."
* Leave out a library card >> It's in her name; you've had to guess at it. In the morning the card has gone. On the desk there's a pearl, for the fines. || care+2, craft+1
* Ask her what she thought of *Monte Cristo* >> She looks at you for a long while with that oblong eye. Then across her skin, from one end to the other, you see it go by: a sea, a cliff, a small dark cell, and somebody going out of it in a sack, into the waves, *free*. "Oh," you say. "Well. Yes. I can see how you would." || wonder+3
* Carry her down to the harbour >> She wraps two arms round your neck. Nobody stops you. You've got three streets to go when she taps you on the cheek, very firmly, and points back. She's forgotten her *book*. || nerve+2, care+1
-> case_octo2

#case_octo2
In the end she takes a room in the flooded cellar of the library. It suits everybody. Miss Aldous has got someone to talk to about plots. On wet Saturdays there's story hour, for children, with all of the colours, and there's standing room only.
"She thinks that the ending of Rebecca is rushed," Miss Aldous tells you, across the desk, glowing. "I said, my dear, I have been waiting forty years for someone to say so."
@set comp:inkkeeper, shells+2, lumen+1
? escape | What are the books, songs or stories that got you out through a gap the size of a letter box?
-> RET

#case_cuttle The Cuttlefish Who Dreamed Out Loud
At Halfmoon there's a cuttlefish asleep in the shallows, and half of the village has come to watch her dream.
She's the length of your hand. Her eyes are shut, in two little curly W's. And over her skin go the pictures. There's a wave. There's a crab, extremely detailed. There's a brief flush of fury about something. Then all at once she's the whole night sky, stars and all, on an animal the size of a slipper.
"She's never seen that," Leila says. "She's been under a ledge since she hatched."
"She's dreaming someone else's," says Thessaly.
You see it then, tucked in behind the fin: there's a wanderer, thin as breath. It's been going from sleeper to sleeper, up and down the coast, and it's brought them all here, to somebody who's able to *show* it.
* Wait, and see if you can find your own >> It takes until sunset. And there it goes, from left to right, in brown and silver: two hundred and twelve steps, a green dome, one yellow light. You'd had no idea that you still went there every night. || wonder+2, care+1
* Find out who dreamed the stars >> It's the smallest boy. He's never told anyone. He goes scarlet, and then he sees all of the grown-ups' faces, turned towards him, lit up; and he grows about an inch. || care+2, nerve+1
* Dream her something nice on purpose >> You all go to sleep at once, in a row on the sand, thinking as hard as you can about crabs. In the morning she's *fat*. || care+1, wonder+1, lumen+1
@set comp:dreamcoat, lumen+2
? skin | If your skin showed what you were thinking, what would people have seen today? What colour were you at lunch?
-> RET

#isl_dolphin The Bay That Knew Her
@set fact:halfsleep
@who bao
The dolphins at Sound Bay don't come for the fish. They come up to the boat in a row, eleven of them, and each one lifts up his head and says his own name.
It's a whistle. It's a different one for everybody: up, down, a curl on the end. They pick it out for themselves when they're small, and keep it for life. Bao can feel them through her palms, on the hull. She's laughing. *That one's called WHOOP-de-doo,* she signs. *That one's Gerald.*
"What's he saying?" says Teo of one very small one who won't stop.
Bao holds her palms to the wood. *He says he's Gerald,* she signs. *He says are you Gerald. He says he KNEW a Gerald. He says it's him.*
You've all got names by lunchtime. They have given them to you. Teo's is one steady note. Perigee's has a somersault in it. Junie's goes on for some time.
*They only sleep with half of their head,* signs Bao. *One side, and then the other. They leave one eye open. They've got to remember to breathe.* She looks over at Thessaly, who's asleep on the anchor. *She does it with none.*
And then an old, old female comes up on the seaward side, scarred like a table. She's thirty if she's a day. She puts her chin on the gunwale, and looks from face to face, slowly, all along the boat. And she whistles. It isn't any of yours. It goes up three steps, bright as anything, and falls over itself coming down, like somebody running to the end of a jetty and jumping off.
She waits. She does it again. She's *calling* somebody.
Hob's cup has gone over the side.
"That's..." says Thessaly. "Ottoline had us all go swimming. They gave us each a..." She looks around at the faces. "It isn't mine. It isn't Hob's. It's not Ottoline's, hers went down."
Whatever it was that took the name out of every mouth in the world, it had never thought to look in these.
* Learn it >> It takes you all afternoon in the water, with the old one correcting you. You've got it by sundown: up, up, up, and *off the end*. You don't know what it means. You know just what sort of a person it is. || craft+1, wonder+2, whistle_name
* Whistle back: *She's not here. We're looking for her.* >> You can't, of course. You don't have the grammar. You put your hand flat on that old scarred head and you think it, as loud as you can. She lets out a breath. She swims with you, right to the edge of the bay, and stops there, with her head up, until you're out of sight. || care+2, wonder+1, whistle_name
* Hold on to Hob >> He's shaking. "She remembers," he keeps on saying. "Twenty years. She remembers, and I bloody don't." "You dropped your cup," you tell him. "Some of you does." || hob+3, care+1, whistle_name
They follow the boat out. There's one whistle that you haven't heard before, two notes up and a wobble, and they do it again and again, and each time they do it they look at you.
"That's yours," says {fam}. "They've got the wobble exactly."
@set comp:namekeeper, lumen+2
? whistle | If you'd picked your own name as a small wild thing, just for its sound, how would it go? Who still calls you by an old one?
-> NIGHT

#isl_sleepers The Standing Sleepers
@who teo
Teo stops the engine. "There's something under us," she says.
You look over the side. It's gin-clear, blue all the way down; and hanging there in it, quite still, upright, like the columns of a drowned temple, are whales. There are fourteen of them. Each one's as long as the ship. They're standing on their tails in the middle of the sea with their eyes closed.
"Are they all right?" breathes Teo.
"Ssh."
"I'm only asking."
"Ssh."
"They're not going to topple or anything?"
"They're asleep," you whisper. "They only do it for ten minutes at a time. Hardly anyone's ever..."
You put on your masks, and slip in without a splash. You swim down among them. It's like being in a wood. They click a little as they dream, in slow threes and fives: it's a dialect, it's how they know who's family. You can feel it in your teeth.
And there's a calf. She isn't asleep. She's in the middle, wide awake, bored out of her mind, and she's just seen you.
~ nerve+teo Don't wake the others -> isl_sl_a / isl_sl_b / isl_sl_c

#isl_sl_a
You play grandmother's footsteps with a baby the size of a bus, in total silence, in a forest of the sleeping. She hides behind an aunt. You hide behind an uncle. She's dreadful at it. She has got to put her whole head behind something, and she thinks that then you can't see the rest.
"Got you," you mouth, through the bubbles, at a tail the size of a barn door.
When you come up for air you're all crying with laughter and stuffing your fists in your mouths. Even Teo. *Especially* Teo.
@set nerve+1, wonder+1, teo+1, lumen+2
-> isl_sl_end

#isl_sl_b
She bumps you. It's only gentle. You go backwards, thirty feet, into somebody's side.
An eye opens. It's the size of an apple, and it's about a hundred years deep. The old one regards you. She regards the calf. Then she lets out a long, long breath, in a stream of silver, which you'd know in any language as *Oh, for heaven's sake, keep her busy, then,* and she shuts it again.
"Sorry," you say, in bubbles. "She started it."
You're the babysitter. You do it for as long as your lungs hold out.
@set care+2, teo+1, lumen+1
-> isl_sl_end

#isl_sl_c
You sneeze.
"Bless you," says Teo, automatically, above.
There's a moment you'll remember all your life, in which fourteen whales wake up at once and look at you.
Nobody's hurt. They just sort of *leave,* like cathedrals being tactful. The wash of it spins you round eleven times. The calf's the last to go. She comes right up, nose to nose, and says something to you, *click-click, click,* and you say it back; and all the way down into the dark you can hear her telling everyone.
@set wonder+2, lumen+1
-> isl_sl_end

#isl_sl_end
You lie on the warm deck to dry, all in a row. No one speaks for quite a while.
%still deck | Warm planks. Salt, drying tight on your arms. / Somebody's elbow is against your elbow. Neither of you moves it. / A very long way under you, fourteen hearts, each one as big as a stove, going slowly.
"They keep her in the middle," Teo says. "Did you see? They'd put her in the middle."
No one makes any remark about it. But it's a hot night, and you all sleep out on the deck, and when you wake up at about four you find that you've got three of them on one side of you and three on the other, and somebody's foot.
@set comp:standingsleeper, lumen+1
? middle | Who's kept you in the middle while they slept, or stood watch? Who do you put in the middle?
-> NIGHT

`);
