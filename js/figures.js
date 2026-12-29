/* Slack Water: the painted people. Standing picture, and a round one cut from it */
(function(){
PICS.figure=k=>D.people[k]?`<img src="art/who/${k}.jpg" width="540" height="860" alt="${D.people[k].n}, standing" decoding="async">`:'';
PICS.portrait=k=>D.people[k]?`<img class="cam" src="art/who/${k}_c.jpg" width="260" height="260" alt="${D.people[k].n}" decoding="async">`:'';
})();
