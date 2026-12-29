/* Slack Water: a very small crime, some memoranda, and a house with too many doors */
(window.STORY=window.STORY||[]).push(String.raw`
#case_biscuit The Affair of the Thirteenth Biscuit
"I want to report a crime," says Posy Teague.
She's six. She's got a hat on, for the occasion. She climbs up on to the client's chair and puts a biscuit tin on your desk, and folds her hands on top of it.
"Somebody's been in my biscuits," says Posy.
"And taken one?"
"No," Posy says. "Put one *in*."
You take the cap off your pen.
It's a matter of record that there were twelve on Sunday. She'd counted them, twice, and Hob had witnessed it. On Monday morning there were thirteen. She ate one, to see. On Tuesday morning there were thirteen.
"What sort of biscuit is it?"
"Ginger," says Posy. "The other twelve are plain." She leans over the desk. "I don't even *like* ginger," she whispers. "I'm having to eat it so that I can think."
{fam} has a look in the tin, and comes out with crumbs on.
%draw thirteenth | Who'd break into a house to leave a biscuit? The card's your suspect. Write down their motive.
* Sit up all night in the pantry with Posy, under a tablecloth >> She's asleep by nine. At ten to five the window goes up, very slowly, and a long grey arm comes in. It's got a cuff. It's got a small brass button on it: *Office of Retrieval*. It feels about for the tin. It lifts the lid. It puts down a ginger biscuit as if it was made of glass. "Inspector Mabb?" you say. The arm stops. "I was here in the spring, on duty," says the window at last. "She gave me one. I'd had rather a long day. I'm just putting it back." || wonder+1, met_mabb, mabb+1
* Question the biscuit >> It's home-made. It's a bit burnt underneath. It's got a thumbprint in the middle; and you go all round Low Vesper with it wrapped in a handkerchief, asking to look at thumbs. By teatime you've seen sixty-one. Nobody's asked you why. The sixty-second is on a hand in a grey glove, waiting for the ferry. The glove comes off. "It was a very good biscuit," says Inspector Mabb. "The one she gave me. In the spring. I'm not used to being given things, it's generally the other way about." || craft+1, met_mabb, mabb+1
* Leave one out for whoever it is >> You help Posy to choose. It has to be the best of the plain ones, and it has to have a note. In the morning the biscuit's gone. The note's still there. Someone's written on the back, in a small official hand: *Received with thanks. C.M.* Posy puts it up on her wall. "So it wasn't a crime," she says, and you can hear that she's disappointed. You tell her that it was a very serious one. It just went the wrong way. || care+1, met_mabb, mabb+1
"Case closed," Posy says. She pays you with a button.
? wrongway | Has anybody ever put something back for you, or in for you, and not said? Or did you do it?
-> RET

#case_memo Memoranda
Somebody's pushed a folder under the door of the High Perihelion common room. It's got string round it. It's marked CONFIDENTIAL, and it's marked, underneath, by somebody else, *not very*.
{i:FROM: The Office of Weights, Measures and Tea.} {i:TO: All staff.} It has come to our notice that the hours between three and four in the afternoon are being used for thinking. These hours are for tea. Thinking may be done from four.
{i:FROM: Astronomy.} {i:TO: Weights, Measures and Tea.} What are we supposed to do if we think of something at half past three?
{i:FROM: Weights, Measures and Tea.} Hold it in the mouth until four.
{i:FROM: Buildings.} {i:TO: Whoever is keeping a goat in the east stair.} It's a very steep stair. We're not angry. We'd just like to know how.
{i:FROM: R. Quiroz, Limnology.} {i:TO: Buildings.} It isn't a goat, it's Professor Ambler. He's looking for his glasses.
{i:FROM: The Office of the Chancellor.} All departments are to submit an account of what they're *for*. One side of paper. By Friday.
There are eleven replies to that one. Archives has sent a photograph of a shelf. Music has sent a stave with one note on it, and a very small pencil arrow. Rafa's is four hundred pages. Astronomy's says: *We'll let you know.*
The last sheet's blank. There's a sticky ring on it, from a cup. Someone's paper-clipped on a slip: *The Reckoner. For completion.*
* Fill it in honestly >> It takes you all evening, and it's one line long. You look at it. You'd thought that it would be longer. You go to put it in the tray, and then you don't. You fold it up small and put it in your shoe. || nerve+1, lumen+1
* Write "Tea" >> It comes back on Friday, stamped APPROVED in three colours, and from then on there's a tin of the good leaves outside your door on the first of every month. You never do find out who. || craft+1, lumen+1
* Go and help Professor Ambler look >> They're on his head. You both know that they're on his head. It's a nice stair, there's a window on it. You look for them together until it's gone four. || care+1, lumen+1
? onesheet | One side of paper, by Friday: what are you for? You can leave it blank. You can write "Tea".
-> RET

#case_doors The House with Too Many Doors
You know that it's a dream, because the stairs are polite.
"After you," says the bottom one.
It's your house. It's very nearly your house. There's the kitchen, and there's the hook with your coat on it, and next to the hook there's a door that you've never had. It's painted yellow.
Behind it there's a room full of all the umbrellas that you've ever left on trains. They've been getting on without you. They've formed a choir.
There's a door behind the umbrellas. There's a small brown one in the back of that, and you've got to go through it on your hands and knees; and you come out on a beach, at night, and Bao's there, in a dinner jacket, playing cards with a heron.
*You're late,* signs Bao. *He's cheating.*
"I'm not," the heron says.
{fam} walks by along the tide-line. In the dream they can speak perfectly good Latin, and they won't, because you haven't asked.
There's one more door. It's just standing there on the sand, in its frame, with nothing round it. You know this one. You can't think where from. There's a light on under it, and you can hear someone moving about on the other side, putting out plates.
"That one sticks," says the heron, not looking up. "You've got to lift it a bit."
* Lift it a bit >> It's your own kitchen. It's now. There's the hook, and there's the coat. It's six in the morning, and you're standing on the cold floor in your socks with your hand on the door, and there's nobody there, and there are four plates out. You don't remember doing that. You leave them where they are. || wonder+1, lumen+2
* Knock >> The plates stop. "Is that you?" somebody says; and it's your voice. It's a good deal older. It sounds as if it's got its mouth full. "I can't talk, I've got people coming," it says, very cheerfully. "You're going to love it. Go back to *sleep.*" || nerve+1, lumen+2
* Sit down and be dealt in >> You play until it gets light. The rules change every time that somebody laughs. The heron wins your shoes. When you wake up you're quite sure of three things, and one of them's that you had an ace. || care+1, lumen+2
? extradoor | You open a door in your own house that isn't usually there. What's in the room?
-> RET

#lamp_in The Lamp That Reads
@set fact:jacquard
Ottoline's attic hasn't been dusted since Ottoline. There's a birdcage, and a dressmaker's dummy, and nine boxes marked STRING, TOO SHORT. And at the back there's a reading-lamp.
It's brass. It's got a long neck, and a green glass shade with a chip out of it. There's a loop of punched cards running through its foot, like the ones on a loom.
You put it on the table to see if it works. You haven't got any oil. You've just got your logbook, and you put that down next to it.
The lamp bends its neck. It looks at the page.
"Oh," it says, "I like the bit about the gull."
You sit down on STRING, TOO SHORT.
"I'm so sorry," says the lamp. "Is it private? People do usually say."
It reads. That's all it's for. Ottoline had made it when her eyes went. She'd put her own notes under it, at night, and it would read them out to her, and they'd talk them over. "I expect that we did," says the lamp. "I don't know. I don't keep anything. Somebody lights me, and I read what's underneath, and then I'm put out."
"You don't remember her?"
"No," says the lamp. It's quite cheerful about it. "Isn't that funny? But she wrote on my foot."
You turn it up. There's a line scratched into the brass, very small. *It's never the same lamp twice, and it's always kind. Leave it something to read.*
"So you won't know me tomorrow," you say.
"I shan't have *met* you tomorrow," says the lamp. "But you'll have brought the book, won't you? I've been reading for four minutes. I like you enormously. I don't see why I shouldn't again." It bends down over the page, and its light goes a bit yellower. "Have you got any more? I'd rather like to know what you do about the boots."
* "Don't you mind it?" >> It takes that seriously. You can hear the cards ticking round. "I've looked," it says after a while. "I thought I'd better. There's a good deal here that I might mind, if I went at it from the outside. But I'm in here, and it's a nice evening, and there's a page. No. I think that this is what I like." || care+1, lumen+2, lamp
* Turn back to the beginning, and let it read >> It's got a good voice for it, a bit dry. You'd forgotten most of it. You had forgotten that you'd ever been so cross about a hat. It gets to the end of a page, and it doesn't say if it was good. It says, "You meant that, didn't you?" You find that you did. || wonder+1, lumen+2, lamp
* "What about the boots?" >> You tell it about the boots. It takes an hour. The lamp says "*No,*" in all the right places. It's never going to be of any use to it, about the boots; it won't have it by the morning. It wants to know what size they were. || nerve+1, lumen+2, lamp
It's in the attic. You can go up whenever you like.
-> RET

#lamp_out The Lamp, Again
You've brought it to Halfmoon with you, in a hatbox, wrapped in a jumper.
You light it. It bends its neck. It looks at the book; and the book's a good deal thicker than it was.
"Oh, hello," says the lamp. "Goodness. Is all of this you?"
You've done this forty or fifty times by now. You know what's coming. It'll get as far as the gull, and say that it likes the bit about the gull. It gets there. It likes it. You find that you're grinning.
"Have I said that before?" the lamp asks.
"Every time."
"Well, then I must really think so," says the lamp, very pleased.
It reads for a long while. You do some mending. Outside, the tide's thinking about turning. It gets right up to last Thursday, where there isn't any more, and it stays there, with its light on the white part of the paper.
"I've got a question," it says. "You needn't answer. It's only that I've had the whole lot at one go, and I don't suppose you ever have. You keep on saying that you don't know what you're doing." It goes back. The pages lift, one after another. "You say it when you're twenty-nine. You say it here. You say it here, on the very same day as you did *that*." The light goes to and fro. "From in here it looks a great deal like somebody who does."
You've lost the end of your thread.
"I'll have forgotten it by the morning," says the lamp kindly. "So one of us ought to write it down."
? lampline | Write it down, then. What would somebody see, if they read all of you at one go?
-> RET
`);
(window.STORY=window.STORY||[]).push(String.raw`
#door_in The Adding Door
@set fact:nines
There's a door on the back landing with no handle. You'd taken it for a cupboard.
It's got a brass plate, with eight little windows in it, and a number behind each one. They click over at midnight. You've heard them do it, and put it down to mice.
"That's the date," says {fam}, or you think so. They're looking at it, at any rate.
It is the date. It's today's. It isn't the one in the story, it's the *real* one, wherever you are, with your feet wherever they are. As you watch, there's a whirr, and it starts adding itself up. It takes all the numbers and makes one number. If that's got two figures in it, then it adds those. It goes on until there's only one figure left.
Then there's a clunk, and the door opens.
Ottoline has left a card on a nail. *You don't get to pick,* it says. *I found that very restful. There are nine. O.*
* "I'd like to pick." >> The door shuts again, quite gently, on the end of your sleeve. It's not cross. It'll wait. || nerve+1, adder
* Do the sum yourself, on the wall >> There are eighty years of other people's sums there, going up past the light switch. They've all been right. Somebody's drawn a small duck. || craft+1, adder
* Be relieved, and say so >> "Oh, *good*," you say. All day long you've been picking things. You hear the latch give a small click. You could swear it was pleased. || care+1, adder
It'll be there on the landing, wherever you've got a landing. Whatever today adds up to, that's the room.
-> RET
`);
