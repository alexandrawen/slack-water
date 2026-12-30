/* Slack Water: the Year of Letters, a wedding, and some extra cases and islands */
(window.STORY = window.STORY || []).push(String.raw`
#l_open The Year of Letters
@ch 8
@age 36
There's one weight missing, and nobody knows where it is.
You spend a week on it, all of you, around the table at Halfmoon. Thessaly remembers hiding six. Hob remembers being sick six times. In the end Leila takes a ruler, and cuts the chart of the world up into ten.
"It's just sense," she says, not looking at anyone. "One person can't. If we each take a piece, and go over it properly, in a year..."
Nobody says *so that's that, then*. You've lived in one another's pockets for six years. You know who snores. You'd thought, as people do, that this was simply how it was going to be from now on.
But Bao's been asked to run a school. The infirmary in Meridian has written to Leila. There's an oven in Port Lorne with Hob's name on it. It isn't only the weight. It's that they're all thirty-something, and life has begun to send out its invitations.
"One year," says Junie. "Then everyone's back at mine. I don't care who's dying." She's got a sack over her shoulder. "In the meantime you'll write. Properly. Not *the weather is changeable*. I'll know. I read them all."
The jetty empties, one boat at a time. By the evening there's nobody on it but you.
You've got a rented room by a harbour you don't know, with one chair in it.
"There's only the one chair," says {fam}. You both look at it. "I don't mind," says {fam}. "I'll have the chair."
? scattered | Your friends have scattered, for good reasons. Write about the first evening. What do you eat? What do you almost turn around and say, and to whom?
-> l_hub

#l_hub The Mailbag
[!lc] Your landlady shouts up the stairs that there's *post*. There's a great deal of it. You spread it out on the bed. You've got to answer at least six before Junie comes back for the sack.
[lc>=1 & lc<6] Rain on the window. Another envelope. You've answered {n:lc}.
[lc>=6] That's six answered. You could seal the sack now, or stop up late, and do a few more.
*[!n_lt_teo] A thick envelope, sawdust in the fold -> lt_teo
*[!n_lt_anselm] A parcel, tied up with wool -> lt_anselm
*[!n_lt_perigee] Eleven postcards, all of them numbered -> lt_perigee
*[!n_lt_leila] A letter with footnotes -> lt_leila
*[!n_lt_ilvane] A wet one. It hasn't got a stamp -> lt_ilvane
*[!n_lt_oye] Oye's handwriting, very fast -> lt_oye
*[!n_lt_bao] A drawing, folded into eight -> lt_bao
*[!n_lt_hob] A grocery bill, with writing on the back -> lt_hob
*[!n_lt_thessaly] An envelope dated for next year -> lt_thessaly
*[!n_lt_mabb & met_mabb] A plain brown one marked *Trail Gone Cold* -> lt_mabb
*[lc>=3 & !n_l_alone] Put the letters away. Go out, and have your dinner by yourself -> l_alone
*[lc>=6] Seal up the sack -> l_end

#lt_teo
@set lc+1
{i:Dear you,}
{i:I am writing this my self. Leila says I must do a page a week. It has taken me since Tuesday. Dont tell her about the spelling.}
{i:I am at a yard in the north. They build them out of iron here. They dont even talk to them. I showed a lad how to feel for a true line with your thumb and he looked at me like I had done a magic trick.}
{i:No weight. I looked in all the bilges.}
{i:I had something to say but it is hard with a pen. When I talk it goes away and nobody can check it. This just SITS there. How do you stand it.}
{i:Anyway I think there is a boat in me that isnt for going any where. I thought youd know what I mean. T.}
[love=teo] {i:P.S. The bed is too big. I have put a plank down the middle.}
* Write back a page about what her handwriting looks like >> You tell her it leans into the wind. In a month, a reply comes. All it says is: {i:I read it 4 times. By my self.} || teo+2, care+1
* Ask her to describe the boat >> You get nine pages. There aren't any full stops. It's the best letter that anybody has ever sent you. || teo+2, wonder+1
-> l_hub

#lt_anselm
@set lc+1
In the parcel there's a cardigan. It's got two left sleeves.
{i:My dear friend,}
{i:I've gone home. I mean to the point. I couldn't tell anyone, I was embarrassed; I said I was going to look for the weight in the northern lights (houses, not skies). But I got off the ferry, and just stood there. There's no lamp in it, there's no sea. I've been keeping the stairs clean.}
{i:I've begun lighting a fire on the gallery every night, in the big wok. There's nobody out there to see it. I thought that that would make me feel foolish. The odd thing is that people have been walking up. They bring a log. Last night there were nineteen of us, and somebody'd brought a cello.}
{i:I used to think I was the one who looked after the light. Do you suppose it's just what people come and stand next to?}
[love=anselm] {i:I have knitted myself the matching one. It has got two right sleeves. If we stand very close together we make two cardigans.}
* Tell him yes >> {i:Yes,} you write. {i:That's all it's ever been.} You wear the cardigan. You get used to it. You go in circles, slightly. || anselm+2, care+1
* Send him a log >> It costs eleven times as much as the log. He burns it on the Longest Night, and writes and tells you what colour it was. || anselm+2, wonder+1
-> l_hub

#lt_perigee
@set lc+1
{i:1. DARLING. I'm a respectable person. I teach deportment to the daughters of a bishop.}
{i:2. I've shown them how to fall off the bishop.}
{i:3. I'm no longer a respectable person.}
{i:4. No weight here, by the way. I've looked in the font.}
{i:5. I went by the Fair last week. I'd a ticket, like anyone. There's a new Moon. They're nineteen, and terribly good. They wobble at the third step, and make it look like it's on purpose.}
{i:6. I taught them that. No, I didn't. I'd never met them. We all just find it.}
{i:7. I cried on a lion.}
{i:8. I wasn't sad. It's only that I'd always thought that if I got down, there'd be a gap.}
{i:9. There isn't a gap! Isn't that dreadful! Isn't it lovely!}
{i:10. Who are you, when nobody's bought a ticket? I ask because I've found out I'm someone who likes ***soup.***}
{i:11. That's all. That's the whole news. Soup.}
[love=perigee] {i:12. I've drawn a line on the map from me to you, and walk along it for a bit every evening before bed.}
* Send them eleven postcards back, each with one word on >> {i:SOUP. IS. THE. BEST. NEWS. I. HAVE. HAD. ALL. YEAR. DARLING.} || perigee+2, nerve+1
* Answer number ten, honestly, for yourself >> It takes up four sheets, and you surprise yourself on the third. || perigee+2, wonder+1
-> l_hub

#lt_leila
@set lc+1
{i:Dear Colleague,¹}
{i:The infirmary has asked me to design them a light that doesn't hurt anything. I have had forty-one failures.² The surgeon calls me "the pencil lady."³}
{i:I've not located the weight. I have located nine errors in the municipal catalogue of brassware.⁴}
{i:I write chiefly to report an anomalous finding. For eleven years I was unhappy, and got an extraordinary amount done. I'm now intermittently quite happy, and get done about two thirds as much. I've plotted it. I don't know what to do with the graph.}
{i:¹ I started with "Dear," and lost my nerve. ² Forty-two; it has just gone out. ³ I pretend to mind it. ⁴ They thanked me. Then they moved the catalogue.}
[love=leila] {i:⁵ I miss you to four decimal places.}
* Send back the graph, with a new label for the axis >> You cross out *Output*. You write in *Leila*. She has it framed. || leila+2, craft+1
* Suggest a forty-third way >> {i:Have you tried asking it?} you write. There's a gap of six weeks, and then a telegram: {i:IT SAID ONLY IF I READ TO IT STOP HAVE BOUGHT NOVELS STOP.} || leila+2, wonder+1
-> l_hub

#lt_ilvane
@set lc+1
It's written on kelp. You've got to read it in the bath.
{i:Reckoner. I am not writing to you. I'm testing the ink.}
{i:It has come to my attention that you people do this when you are apart. I think it's an extraordinary custom. You put down what you mean, where anybody could get hold of it; and you send it off, and can't see their face.}
{i:I have been told to stay away from the surface. I therefore spend an hour each evening eleven inches beneath it.}
{i:There was a bird today. It sat down on top of me. I didn't move, in case it left. Is that the sort of thing that one puts?}
[love=ilvane] {i:I wrote a sentence here and I've let the tide have it. You may ask me for it, in person, in salt water.}
* "Yes. That's exactly the sort of thing that one puts." >> The next one's fourteen feet long. It's entirely about the bird. || ilvane+2, care+1
* Send him a bird of your own >> You describe the sparrow on your windowsill that hates you. You get a formal letter of condolence, addressed to the sparrow. || ilvane+2, wonder+1
-> l_hub

#lt_oye
@set lc+1
{i:I'm HOME. I'm at my actual home. I hadn't been for fourteen years. I got off the boat with a speech ready and my cousin said "You've missed lunch," and gave me a baby.}
{i:I went to the College to fetch the drawer. Did I tell you I was going to? I didn't tell you. I'd have lost my nerve. I went straight in at the front, and I said, I've come for my language. They said, have you got a form. I said, I'm the form.}
{i:I've GOT it. It's on my mother-tongue's own kitchen table. It's nine hundred little cards in some dead man's handwriting, and half are WRONG. My aunties are going through them with a red pencil, screaming with laughter. "That's not a boat. That's something ELSE."}
{i:You asked me once how I always knew what was right. I don't. I'm scared all the time. I just go in loud.}
{i:So. How are you, and if you say "changeable" I'm going to come over there.}
* Tell her how you are >> It takes eight sides and a bit up the margin. She sends it back with *9/10, SEE ME* on it, in red. || oye+2, care+1
* Write: {i:Changeable.} >> She comes over there. It's four days by boat. She stays for a week, she sleeps on the chair, and you laugh until the landlady bangs on the ceiling. || oye+3, lumen+1
-> l_hub

#lt_bao
@set lc+1
It's a drawing of eleven children standing at the edge of a pier. Each of them is making a different face. Underneath are their names, in Bao's square capitals, and what each one's afraid of. **SHARKS. DEEP. COLD. OTHER KIDS. DEEP. MY SWIMMING THINGS. DEEP. "NOTHING" (LIAR). GEESE.**
She's put an arrow next to that one. **FINALLY. A SENSIBLE PERSON.**
And then on the back, smaller:
**4 OF THEM ARE DEAF. THEIR FOLKS DON'T SIGN. ONE'S 9 AND NOBODY HAD EVER TOLD HER A JOKE. SO I TOLD HER ONE. SHE LAUGHED SO HARD SHE FELL IN.**
**I USED TO THINK I LIKED IT DOWN THERE BECAUSE IT'S QUIET FOR EVERYBODY. I THINK I LIKED IT BECAUSE IT'S FAIR.**
**I WANT IT TO BE FAIR UP HERE. I'M GOING TO NEED A BIGGER PIER.**
* Send the nine-year-old a joke >> It's the one about the octopus and the bagpipes. You draw it out, in signs, in eight little panels. You get one back. It's *filthy*. || bao+2, care+1
* Send money for the pier >> You send all of it. You didn't need a second chair. || bao+2, nerve+1
-> l_hub

#lt_hob
@set lc+1
{i:2 doz eggs. Flour. Lard. Ginger (more).}
{i:You asked for the pancake one. Its on the other sheet. I never wrote it down before I dont hold with it. You have to feel it. But then I thought well who's going to.}
{i:I am seventy next birthday but one. My knees are. I've got a girl in the kitchen here called Dot, shes 16, she burns everything. I shout at her. The other day I heard my self say "Do it wrong again slower" and I thought, who said that? Who used to say that to me? And I had to go and stand in the cold store.}
{i:There was somebody who taught me to cook. I know there was. I've got her hands on the back of mine.}
{i:Eat something. H.}
@set recipe:pancakes, clue_hands
* Make the pancakes, and tell him how they came out >> The first one's a disgrace. {i:Good,} he writes back. {i:Do it wrong again slower.} || hob+2, craft+1
* Ask him about the hands >> {i:Scar on the thumb,} comes the answer, after three weeks. {i:Left one. Oyster knife. How do I know that.} || hob+2, wonder+1
-> l_hub

#lt_thessaly
@set lc+1
{i:Dear one, I'm practising. I've sent this early in case I forget to, and it gets late.}
{i:I'm in a small town on the way to a large one. I've been here for five weeks. I know the names of eleven people, I'm doing them on purpose, one a day; I say good morning to them, with the name in. The baker is called Agnes. She's got a bad hip. She is going to be here for about thirty more years, and I'm going to be here on ***Thursdays.***}
{i:I had always thought it was better not to look too closely. You go so fast, all of you. It's like being fond of sparks.}
{i:But Ottoline said once, I've just remembered, she was being sick over the side, she said: "Tess, it isn't short. It's the longest thing that anybody ever does."}
{i:Why did she call me Tess? Nobody calls me Tess.}
@set clue_tess
* Tell her about your landlady >> Her name's Mrs. Orme. She's got a parrot, and a past. You find you know a good deal more than you thought you did. || thessaly+2, care+1
* Ask her to come on a Thursday >> She does come. It's the wrong month. But it is a Thursday; and she's brought you a bun from Agnes, and she's so proud. || thessaly+2, wonder+1
-> l_hub

#lt_mabb
@set lc+1
{i:Sir or Madam or as applicable,}
{i:Following my last report I have been moved to Lost Property. I believe it's intended as a punishment.}
{i:I'm having a wonderful time.}
{i:People come in, and they say, "I've lost an umbrella." I say, "Tell me about the umbrella." It turns out it's never about the umbrella. I've reunited four sisters. I've found a tuba.}
{i:I've taken the liberty of making inquiries about your brass item. Six are accounted for. In regard to the seventh, I've asked everybody who's ever handed in anything from the sea, for a hundred and forty miles, and I've come to a conclusion which I set down here for what it's worth.}
{i:I don't think it's been lost. I think somebody's ***holding*** it.}
{i:Yours, C. Mabb. (Connie.)}
@set mabb+1, clue_held
* "Dear Connie," >> It's the first time you've ever seen anyone sign off a letter with a drawing of a very small, very correct cat. || mabb+2, care+1
* Tell her you've lost ten years, and can she help >> {i:Can you describe them?} she writes back, by return. {i:Colour, approximate size, any distinguishing marks?} It takes you all evening. It's the best evening that you've had in weeks. || mabb+2, wonder+1
-> l_hub

#l_alone Table for One
@set fact:venus
You've been putting it off for a month. You've been having toast.
You put on your good coat, and go down to the place on the corner with the steamed-up windows. "Just the one?" says the waiter, and you hear your own voice say, "Just the one," and nothing falls on you.
"What's good?" you ask him.
"Everything's good," says the waiter, wounded. "It's a question of who you are tonight."
%colour menu | The menu's in a language that you can't read. There are four little coloured squares down the side. He's got his pencil ready.
= Tonight you're someone who can take it >> "The {colour} one," says the waiter. "Ah." He brings it out himself. It's red. It's moving slightly. The whole kitchen's come to the hatch to watch. You eat it all. Tears run off your chin. They give you a round of applause, and a pint of milk. || nerve+2
= Tonight you're someone's favourite nephew >> The {colour} one turns out to be what the cook makes for his own family. "You're too thin," he says, coming out in his apron, and stands over you. "Who's looking after you?" "I am," you say. He looks you up and down. "Hm," says the cook. "Not bad. More greens." || care+2
= Tonight you're a mystery >> You point to the {colour} one. The waiter goes pale. He comes back with an envelope on a plate. "We were told that somebody would ask for it," he whispers. In it there's a photograph of a lighthouse, and a train ticket for yesterday. "Is this for me?" "It's for whoever orders it," he says. The noodles are superb, too. || wonder+2
= Tonight you're someone who wants pudding first >> The {colour} one is pudding. "*First?*" says the waiter. You think of everybody who's ever told you how to do things in the right order. "First," you say. He writes it down, slowly, like a man who has seen a great light. || lumen+2, nerve+1
You have the dumplings, and the greens. You have the soup, for Perigee. You don't bring a book, because Oye bet you that you'd bring a book. For ten minutes or so you've got no idea what to do with your face.
There's a fact on the paper mat under your soup. There's one on everybody's. {i:On Venus,} says yours, {i:a day is longer than a year.} You look at that until the dumplings come. It turns so slowly, and goes round so fast, that it's had its birthday before it's bedtime. You've had weeks like that.
And after that you begin to hear the room. There's a couple breaking up very politely. There's a man teaching his daughter how to use chopsticks. There's rain, and the kitchen shouting. You're warm. You've got all your own teeth. You're thirty-six, you're having your dinner; and somewhere around the second pot of tea you notice, with some surprise, who it is that you've been having it with.
"Oh," you think. "It's you. Hello."
%still tea | The second pot. / The cup's just too hot to hold, and then it's exactly right. / You notice the moment it changes. / You're not waiting for anyone.
You leave an enormous tip.
{fam} is waiting up when you get in. "Well?" says {fam}. "What were you like?"
"I was quite good company, actually."
"I could have told you *that*," says {fam}.
@set lumen+2, wonder+1, care+1, alone_ok
? alone | Take yourself out to dinner. Where do you go? What do you order? What are you like, as company?
-> l_hub

#l_end The Last One in the Sack
You've got one sheet left. You look at it for a good while.
Then you uncap the pen, and you write to Ottoline Marsh.
{i:Dear Ottoline. I never met you. I'm in your coat.}
You tell her everything. It isn't as if she'll get it. You just put it in with the rest, addressed to the Reckoning House; and it goes off, over the dry sea floor, in Junie's sack.
"There's no such person," says your landlady, looking at the envelope. "Not at that address. I know for a fact, my sister's in the post."
"I know," you say.
Mrs. Orme looks at you. She goes away, and she comes back with a stamp. "On the house," says Mrs. Orme.
%still window | The landlady's parrot has gone quiet. / Down in the harbour someone's coiling a rope, and doing it beautifully, for nobody. / The lamp's making a small gold room on the paper. / You've got so many people to write to.
? ottoline | Write a letter to someone you never met, or never will, who made some room for you in the world.
Nobody's found the seventh weight. But there's a card at the very bottom of the bag, thick, cream, and smelling of engine oil.
**JUNIPER ACHTERBERG & PRUDENCE GALE**
**ARE GETTING MARRIED, IF YOU CAN BELIEVE IT**
**LOW VESPER HARBOUR (ON IT)**
**BRING A PUDDING**
-> w_open : *Pru?* Pru off the FERRY?

#w_open If You Can Believe It
@ch 8
@age 37
@who junie
"She was on your ferry!" yells Junie, running at you down the length of the quay. "Eight years ago! She told me all about you on our first date! *This streak of misery with ink on its hands,* she said! It's all your fault!"
There's no water in the harbour, so they've laid a floor. There are lanterns strung from mast to mast between the boats, which are all sitting about at odd angles on the sand, like guests who have come early. The motorcycle's got ribbons on it.
And here they come. It's all of them. They come down off the hill road, off the carrier's cart, and out of the sky under a rather dubious balloon: thinner, or fatter, or browner. Hob's got a stick. Leila has a new coat. Perigee's cut all their hair off. Everybody stands in a ring at the bottom of the steps, suddenly shy. It's been a year.
"Well, you all look terrible," says Oye, and bursts into tears; and that's that done.
%ask pudding | You brought a pudding. What is it, and what happened to it on the way? | e.g. a trifle, and Committee
-> w_jobs

#w_jobs Two Hours to Go
@set fact:ringfinger
Everything's gone wrong. It's going to be perfect. You've got time to fix just one thing.
Junie's lost a glove, and can't remember which finger it is. "The left. The fourth," says Leila. "The Romans thought there was a vein in it that went straight to the heart. There isn't. It's just the same as the others." She does up Junie's cuff. "I don't know why that makes it better," says Leila crossly, and blows her nose.
* The cake: Hob's having a crisis >> Someone's sat on it. You look at one another, over the ruins. "Right," says Hob, rolling up his sleeves. "What've we got?" You make four hundred egg tarts in ninety minutes, the two of you, back to back, not saying a word, like a pair of old burglars. || hob+2, craft+1, recipe:tarts
* The bride: Junie's up a mast and she won't come down >> You climb up. She's in her dress, with her goggles on. "What if I'm only good at arriving?" says Junie. "I'm ever so good at arriving. What if I'm no good at the bit where you stay?" You think it over. "You've been delivering that town its post for sixteen years," you say. "In the snow. What do you call that?" There's a long pause. "Oh, bum," says Junie. "I've been staying the whole time." || junie+3, care+1
* The other bride: Pru has lost her vows >> She'd written them on the inside of a sandwich wrapper. You find it in the donkey. It's mostly legible. *You are the only person I ever met who drives like I feel.* You have to go and stand behind a boat. || care+2, wonder+1
* The music: Perigee has promised a band, and there isn't one >> There's Mr. Bellweather on the bell. There's Bao, on drums. She can feel them through her feet, and she's *merciless*. There's you, with a comb and a bit of paper. By ten o'clock, people have begun to say it's the best band they've ever heard, and by midnight you are. || nerve+2, perigee+1, bao+1
-> w_assembly

#w_vows On It
The vicar's a hundred and four, and does the whole thing from memory, though it turns out to be the memory of a different service, and there's a bit in it about launching a lifeboat. Nobody minds. It's rather to the point.
"I don't do forever," Junie says, when it's her turn. "I mean I will, I just don't know how to look at it. It's too big. So I thought I'd just do it like the post." She's got hold of both of Pru's hands. "I'll come tomorrow. And then I'll come tomorrow."
You look along the row. Everyone's looking straight ahead with great concentration. Anselm's crying into the vicar's hat.
[love=teo] Teo's hand comes into yours, sideways, without her looking. There's a ring in it. She's turned it on a lathe, out of a bit of the *Second Opinion's* old keel. She just leaves it there in your palm, like something she's found, and goes on watching the brides, scarlet to the ears.
[love=anselm] "Would you—" says Anselm, to the hat. "I don't mean today. I wouldn't want to take their... But if I were to... I've got a poem..." "Yes," you say. "You haven't heard the poem," he says. "Yes anyway," you say.
[love=perigee] "I'm very bad at staying down," Perigee says in your ear. "You'd have to hold on to my foot." You look at them. They're not being funny. "That's a proposal, darling," they add, in a small cross voice. "I'm told that there's usually a net."
[love=leila] Leila passes you a folded piece of paper. It's a proof. It's four pages long, with a diagram. It sets out from the premise that you exist, and proceeds by way of nine lemmas; and the last line says, *therefore, marry me*, and then, in pencil: *(check this)*. You check it. It holds.
[love=ilvane] There's a puddle by your foot. There wasn't one before. In it is a pearl the size of a hazelnut, black as a mussel, and a scrap of kelp that says, in terrible handwriting: {i:I'm given to understand that this is done with JEWELLERY.}
[love=kit] Kit's not looking at you. He's looking at the brides, with his ears going red. "I did think," he says, "I might not go home tonight. I might just not go. And see how that went." He opens his hand. It's a ring, plaited out of squeezebox wire. "And then the next night the same."
[love=rafa] Rafa gets down on one knee, and it's on a cake. "No, wait," says Rafa. He gets up. He's got icing to the thigh. He looks for the ring in every pocket he has, and hands you the things to hold: a snail, a pencil, half of a roll. It's on his own finger. He'd put it there so that he wouldn't lose it.
"I'm not crying," says {fam}, from inside your hat. "I'm from the sea."
? vows | Write a vow. It doesn't have to be to a person. Make it small enough that you could keep it tomorrow.
-> w_dance

#w_dance The Dancing
@set fact:violets
It goes on till morning. Hob dances. Nobody has ever seen him do it. He gets up out of his chair as if someone had asked him, and he puts out his hand, a bit to the left of where anybody's standing, and he *dances:* light as anything, with his eyes shut, on two bad knees, leading somebody round the floor of the empty sea.
Thessaly's watching him with her hand on her breastbone.
"There's one missing," she says to you. "I counted. There's us, and there's one missing. I'm not sad. It's only that I'd like to know who I'm missing. It seems so rude."
%colour lantern | Somebody's hung four lanterns at the corners of the floor. "Choose one, and stand under it," Fitz tells you. "I'm not allowed to say. It's Honoria."
= Under this one it's a waltz >> You stand beneath the {colour} one, and Inspector Mabb steps smartly up. "I've been practising," says Connie Mabb. "With an umbrella." She's flawless. When it dips, she says, "Mind the ferrule," and goes scarlet. || mabb+2, lumen+1
= Under this one it's a duel >> You stand beneath the {colour} one. There's a small sharp cough. It's the goose. Everybody clears the floor. You bow; it bows. It's the most frightening polka of your life. Bao watches it from up a mast. || nerve+2, bao+1, goose
= Under this one it's a secret >> You stand beneath the {colour} one, and it goes out. In the dark, somebody small takes hold of your sleeve. "I only wanted to say," says the Pascoe girl, very fast, "that I've not missed one. Not one night." And she's gone before you can see her face. || care+2, wonder+1
= Under this one it's a riot >> You stand beneath the {colour} one, and that's where the band is. "You!" roars Hob. "Get up here! We're a {$instrument} short!" You do the one song. You know the one. The whole harbour's got the chorus. || hob+1, oye+1, perigee+1, lumen+2
Pru's got violets in her buttonhole. So has Junie; so, you see, have half of the women over fifty. "It's an old one, that," says Honoria Threlkeld, who's wearing some herself. "It was for Sappho. She wrote about a girl with a violet crown. You'd send them to a lady, in my day, and she'd know precisely what you meant, and the postman wouldn't."
You dance too. You dance with everyone. You dance with Connie Mabb, who leads. Quite late, you go and sit down on the gunwale of a stranded boat with your shoes off, hot and happy and hoarse, and look at them all under the lanterns.
%thank wedding | They're all out there, under the lanterns, treading on each other's feet. Think of one thing you're grateful for tonight, and say it to whoever's nearest. | "I know," says Fitz, who's nearest, looking straight ahead. "Shut up. I know." He gives you his handkerchief, and then he has to have it back.
You'd worried that it would be different. It is different. You've all of you come back a slightly different shape, and somehow or other it still goes together.
"You're doing it again," says {fam}.
"Doing what?"
"Counting them." {fam} leans on your foot. "They're all here. I've checked."
? danced | It's your turn to look at everyone from the edge of the dance floor. Who's there? Who's changed, and who hasn't, and which one's better?
-> c6_ilv

#c6_ilv The Summons
@who ilvane
He's waiting where the lanterns stop. Beyond that there's only wet sand, going down, and a long way off a thin bright line which is what's left of the sea. He's up to his ankles in a pool that wasn't there a minute ago. He looks as though he hasn't slept; if they do.
"The Undertow summons the Reckoner of Low Vesper," says Ilvane, in the voice, and then in a different one: "It's early. It's a year early. She's bored of waiting. I tried to..." The light in his throat stutters. He's standing in salt water; he cannot lie in it. "I asked for more time for you," he says stiffly. "I should like it noted that I'd never asked her for anything before."
"What happened?"
"She laughed. It was heard as far as Greenland." He looks past you, at the lights and the ribbons, at an old man asleep in a chair with cake on him. "Is this what it's for?" he says. "All of it? I'd wondered." And then: "She has the seventh. She's always had it. It's round somebody's neck."
He holds out a hand. It's cold and very clean, and it isn't altogether steady. "You may bring a light and a name. You mustn't eat. You mustn't say thank you. And for pity's sake," says the Prince, "don't tell her anything you wouldn't want kept."
[ilvane>=4] He doesn't let go of your hand, all the way across the sand. Neither of you says anything about it.
* Take his hand, and walk >> It's two miles. Behind you the music gets smaller. The water, when you come to it, closes over your head like a door being pulled to by someone considerate. || ilvane+1, nerve+1
* Look back, once >> They've all come to the edge of the light, in a row, in their good clothes. Nobody's waving. Bao signs, large and slow, so that you can read it: *THE COMING UP IS THE PART WE PRACTISED.* || bao+1, care+1
* Ask {fam} if you're ready >> "Good heavens, no," says {fam}, and gets a better grip on your collar. "Down we go." || fam+1, wonder+1
-> in_tea : Down

#case_thursday The Missing Thursday
@set fact:eleven
"It's Friday," says the grocer.
"It was Wednesday yesterday," says everybody.
"It's happened before," says the vicar. "Seventeen fifty-two. The whole country went to bed on Wednesday, the second of September, and got up on Thursday, the fourteenth. It was only to catch up with the Pope."
It has happened three weeks running. Low Vesper goes to bed on Wednesday and gets up on Friday, and there's a cake on the side with one slice gone, and nobody can remember eating it.
You sit up with string round your toe. At midnight it comes over the hill: it's round, and shaggy, and about the size of a cow, and it's got a sort of satchel. It goes from house to house, very softly, lifting the Thursday out through the letter box.
"What'll you do if you catch it?" says Junie, who's come to keep you awake, and is asleep.
You follow it to the old lime kiln. They're all in there, hung up like washing, three pale gold Thursdays, gently swinging. It's sitting underneath, looking up at them. It hasn't done anything with them. It just thinks they're lovely.
* Walk through one >> It's all there. It's ordinary. A woman hangs out sheets. Hob's swearing at an onion. A child asks why, and why, and why. You'd have let it go by without a murmur. In here, it glows like a lantern. You come out with your eyes stinging, and vow to be more careful with them. || wonder+2
* Ask if you can swap it for something >> You offer Tuesday mornings. It considers. It'd rather have *that bit in the evening when you've got your shoes off*. Nobody will hear of it. In the end you settle on daylight saving. || craft+1, nerve+1
* Invite it to a Thursday >> It has never been to one from the *inside*. It comes to lunch at the Galley. It sits very politely, and takes up two places, and looks at everything, and when the pudding's brought in it cries. It hasn't stolen another since. It's got a standing reservation. || care+2, hob+1
@set comp:thursdayer, shells+2, lumen+1
? thursday | Describe last Thursday as though somebody had stolen it, and you were trying to get it back from the police.
-> RET

#case_ghostboat The Ferry at Five Past Four
Every morning, at five past four, a ferry comes in. It isn't on the timetable. It's quite empty. It bumps the quay, waits for eleven minutes, and goes away again.
"I get up for it," says Anselm. "It seems unkind not to. I do its ropes."
@who anselm
You go down with him, in the dark, with a flask. Here it comes, out of the mist, all lit up, with nobody at the wheel. There's a wanderer in the engine, a long patient many-jointed thing. It learned the route once, from a real boat, and it has gone on doing it, for sixty years, for the company.
"It's waiting for someone," Anselm says. "I've never had the heart to tell it."
* Get on >> You both do. It's so *pleased*. It takes you all round the bay, blowing its whistle at things. It shows you the seals, and it shows you the sunrise. It brings you back by five, and you have to run after it with your tickets, because it won't take the money. || nerve+1, anselm+2
* Find it some passengers >> There's the baker, who's up anyway. There's a new mother with a baby who will only sleep if it's moving. There's old Mr. Teague, who doesn't sleep. By the end of the month it's got regulars. By the end of the season it's got a *band*. || care+2, anselm+1
* Do the ropes, properly, with your whole attention >> There's something to be said for it. You make her fast. You say, "Morning." You say, "Mind how you go." The ferry goes off down the bay with its lights on, and you and Anselm stand there with your tea, not saying anything, and it's five past four in the morning and you wouldn't be anywhere else. || anselm+2, wonder+1
@set comp:fiveoclock, shells+1, lumen+1
? ferry4am | Who's kept a small, pointless, faithful habit that you happen to know about? What do you do that nobody has ever thanked you for?
-> RET

#isl_glass Vitrine
@set fact:glassking
Everyone on Vitrine is made of glass. That's what they'll tell you. They go about wrapped up in quilts, and stand well back from each other, and nobody's shaken hands here for thirty years.
"I'm terribly fragile," says the mayor, from inside of four eiderdowns.
"What happens if somebody bumps into you?" says Oye.
"I should imagine that it would be dreadful," says the mayor. "I've never tried."
"There was a king who had it," Thessaly says behind her hand. "Charles the Sixth of France. He'd iron rods sewn into his clothes, in case anybody bumped into him. There were quite a lot of them, for a while. There was a man who thought that he was a lamp."
%colour eiderdown | "You must wear one too," he says. "I insist. It's a health matter." Four eiderdowns are on the pegs.
= It's stuffed with feathers >> You put on the {colour} one, and sneeze. It goes off like a goose. For the next hour it's snowing in the main square of Vitrine, and people have put out their hands to it before they've remembered not to. || nerve+1, lumen+1
= It's stuffed with letters >> The {colour} one crackles. There are hundreds of them, all beginning *I didn't like to say this in person.* "Oh," says the mayor, going pink. "That's where they went." You leave him on a bench, unpicking the seam. || care+2
= It's stuffed with somebody >> The {colour} one says, "D'you *mind?*" There's a girl of nine in there. She's been hiding in it since breakfast. "It's so boring being glass," she says. "Can I come out with you?" She rides round on Teo's shoulders all day, and she doesn't break once. || teo+1, care+1, lumen+1
= It isn't stuffed with anything >> The {colour} one's empty. It weighs nothing. It doesn't do a thing. You walk about in it with your heart going, and people bow to you, and get out of your way; and you see how you'd never want to take it off, and how you'd have to. || wonder+2
You're fairly sure he's not. But there is something here: a glint at the corner of the eye, a wanderer as clear as water, going from one to the next. It isn't doing them any harm. It lands on whoever's just been hurt, and it shows them exactly where. And it never occurred to anyone that you could be shown where you'd break and then just carry on *having lunch*.
@who perigee
"Oh, I know this one," says Perigee, quietly. "I'm in this act."
* Drop a plate, on purpose, in the main square >> Everybody screams. It smashes. There's a silence. Then you get down with some paste and a brush, and you mend it, there on the cobbles, with gold. It takes an hour. When you've finished, a small boy comes up. He's holding a cup without a handle. Behind him there's a queue. || craft+2, nerve+1
* Offer the mayor a handshake >> He looks at your hand for so long that your arm begins to ache. When he takes it, he makes a sound like a kettle. Nothing breaks. "Again," says the mayor. || care+2
* Let it land on you >> It does. It's cold. It shows you just where. You'd known, more or less. Perigee puts their thumb on the place, not pressing. "Mine's here," they say, and show you. You both go in to lunch. || perigee+2, wonder+1
@set comp:vitrine, lumen+1
? glass | Where would you break? Who knows? What have you mended so well that the mend's become the best bit?
-> NIGHT

#isl_market The Night Market at Slack
@set fact:buttons
It isn't an island. It's forty boats tied together in the middle of nowhere, for the twenty minutes when the tide stands still. You can't buy anything with money.
"What've you got?" says the woman on the first boat. She sells voices. On the next one there's a man who's selling second-hand weather. Hob has already traded his sea shanty for a *ham*.
@who ilvane
There's somebody you know, in a hood. He's standing in front of a stall of buttons, looking hunted.
"I'm not here," says the Prince of the Court Below. "I come for the buttons. We don't have them, everything's done with hooks. If you tell a soul, I'll drown you."
"You had buttons for four thousand years," he tells you coldly, holding one to the light, "before it struck any of you to make a *hole.*"
%colour stall | You've got twenty minutes, and there are four lanterns that you like the look of. First one?
= Second-hand luck >> "It's only had the one owner," says the man under the {colour} lantern. "He was struck by lightning." "How's that lucky?" "He was inside at the time." You take a small bag of it. It's rather warm. || lumen+3
= Unfinished sentences >> The {colour} stall's got them in trays. *If only you'd. I always meant. The thing about your mother is.* "People buy them for the endings," says the girl. You get *I'd have come with you if*. You carry it about for years. One day you finish it. || wonder+2
= A tooth-puller who takes out worries >> "Open wide," she says, under the {colour} lantern. There's a tug. She holds it up in the tweezers: it's tiny, it's got little legs. "Is that all it was?" you say. "They always look bigger from the inside," she says. "D'you want to keep it?" || nerve+1, care+1
= A mirror that tells you what you'd be like as a boat >> You look into it, under the {colour} lantern. "Wide in the hip," says the stallholder, looking over your shoulder. "Steers a bit to the left. You wouldn't call it fast. But, my word, you could cross an ocean in that." || teo+1, nerve+1
Now you've got fifteen.
* Buy him a button >> It's red, with four holes, off somebody's old coat. It costs you the memory of a very boring lecture. He holds it as if it were alive. He doesn't say thank you: he can't. He goes a sort of lilac. "I shall have to do something about this," he says, dreadfully. || ilvane+3, care+1
* Trade a sorrow for a skill >> The old man weighs it in his hand. "It's had a lot of wear," he says. "It's a good one, though. You sure?" You find you can whistle, now, with two fingers, loud enough to stop a horse. Some nights you miss the other thing. || nerve+2, whistle
* Sell a story >> You stand on a crate, and tell them about the jam at St. Mallow, or Marguerite's plates. You can hear forty boats go quiet. They pay you in light, tipped straight into your cupped hands. || wonder+1, lumen+3
* Trade your place in the queue to somebody who's crying >> You never do get to the front. You get twenty minutes of a stranger's life instead, on an upturned bucket, and at the end of it she blows her nose and gives you half an orange. || care+3
-> isl_market2

#isl_market2
A bell rings. The tide's turning. All along the line people are throwing off ropes, shouting goodbye, and *same time next year*. In less than a minute there's nothing there but dark water, and forty small lights, all going different ways.
"Did you get what you came for?" somebody shouts across to you.
"No!" you shout back. "I got something *else!*"
"That's how you know it was open!" they yell; and they're gone.
@set comp:slackling, lumen+1
? market | You're at the market that takes anything but money. What do you put down on the counter? What do you bring home?
-> NIGHT
`);
