// Standalone design proposals. Nothing in this file is an obtainable bee or item.
const beeIdeas = (() => {
  // Name, activity, chance, attempt interval, cooldown, effect.
  const token = (name, activity, chance, interval, cooldown, effect) =>
    ({name, activity, chance, interval, cooldown, effect});
  const colorBoost = color => token(color + ' Boost', 'Gather', 100/3, 4.5, 4.5,
    'Each stack grants +20% ' + color.toLowerCase() + ' nectar for 20 seconds. All sources share one limit of 10 stacks.');
  const tokens = {
    // Only the corresponding Ascended bee adds these rolls to its kit.
    brick: token('Wax Brick','Gather',35,5,20,'Mason presses up to 94 nectar from your bag into a brick. It flies home alone to unload the brick, then returns to you. You can stay in the field.'),
    kite: token('Paper Kite','Gather',30,6,22,'A kite hangs above the drop for 8 seconds. Make a tool cut to pull it to you. The string gathers up to 12 nectar from each of the first eight flowers along the straight line.'),
    thermos: token('Thermos','Gather',30,6,26,'Bring the flask home within 25 seconds. The first hive delivery fills it with steam. Your first tool cut after this visit releases the steam, gathering up to 10 from each flower in a 3 × 3 square. If Kettle Call whistled during that visit, the steam also wets those flowers for 12 seconds. Carry one flask at a time.'),
    burrow: token('Buried Acorn','Combat',35,5,16,'Plant a nut underfoot for 8 seconds. A tiny tree sprouts beneath the first enemy to cross it and deals twice Acorn’s damage. Its branches catch up to two other enemies within 6 studs for one hit each.'),
    bobbin: token('Spool of Thread','Gather',30,6,22,'Stitch together your next two tool cuts within 8 seconds. Walk across the thread once in the next 6 seconds to reel in up to three eligible drops within 5 studs of it. They land at your feet with their remaining time.'),
    bellflower: token('Bellflower','Gather',25,6,26,'Plant a bell for 12 seconds. The first three different Gatherer species to finish a gather within 8 studs each ring it once. Ring one takes up to 8 from the center, ring two up to 8 from each of its eight neighbors, and ring three up to 8 from each of the 16 flowers around them.'),
    // Shared jobs from the existing roster use familiar names. Amounts below are gallery proposals.
    bomb: token('Nectar Bomb','Gather',25,4,8,'Burst on pickup. Collect up to 21 nectar from the center and 14 from each of its eight neighbors. A full square yields 133.'),
    flame: token('Ember Spark','Gather',30,5,14,'Light the center and four side neighbors for 6 seconds. Each second, collect up to 3 nectar per burning flower. Keep up to three patches. Overlaps tick once.'),
    water: token('Watering Can','Gather',25,6,30,'Water a random 3 × 3 patch in your field for 120 seconds. Double its capacity without instantly filling it. Another watering refreshes the timer.'),
    freeze: token('Ice Bomb','Gather',35,6,14,'Freeze wet flowers in a 3 × 3 square for 5 seconds. Empty a frozen flower to shatter it, gathering up to 6 from each side neighbor. A shatter cannot start another shatter.'),
    prism: token('Prism','Gather',20,7,20,'Send six rays from the drop. Collect up to 12 nectar each from the flowers immediately east and west and the four diagonal neighbors.'),
    lightning: token('Lightning','Gather',20,6,18,'Strike the center and the nearest 14 other flowers within two tiles. Draw up to 6 from each, or 9 from blue flowers. Skips empty tiles.'),
    mark: token('Nectar Mark','Gather',25,5,20,'Draw a circle with a 7-stud radius for 5 seconds. Stand inside to gain +25% nectar per connected mark, up to 5 stacks.'),
    luck: token('Beginner’s Luck','Both',22,7,22,'Roll one surprise for 20 seconds. Gain +10% honey from tokens, nectar or conversion, or +5 percentage points of critical chance. All four are equally likely.'),
    petals: token('Petal Pop','Gather',40,4,10,'Collect 8 nectar from the center and up to 8 from each diagonal flower. Red petals point to the four corners.'),
    bubble: token('Pop Bubble','Gather',40,4,10,'Pop a bubble for up to 10 nectar from the center and 6 from each side neighbor. Wet those five flowers for 8 seconds.'),
    rake: token('Garden Rake','Gather',35,5,12,'Your next tool cut within 6 seconds pulls a row of five flowers toward you. Take up to 10 nectar per flower across the row, perpendicular to your last movement.'),
    cut: token('Reap','Gather',35,5,15,'Sweep the eight flowers around the drop for up to 12 nectar each. Leave the middle flower standing for a full gather.'),
    zip: token('Zip Stitch','Gather',35,5,15,'Walk away from the drop. For 6 seconds Zipper follows your trail, collecting up to 10 nectar on each of the first eight different flowers you cross.'),
    spill: token('Bucket Tip','Gather',30,6,18,'Tip a pail over a 2 × 3 strip ahead of you. Take up to 16 nectar per flower, then leave the strip wet for 12 seconds.'),
    surf: token('Skip Strike','Combat',40,4,12,'Bounce a stone off the current enemy for one basic hit. It skips to up to two different enemies within 8 studs, dealing half a hit to each.'),
    skewer: token('Pepper Skewer','Combat',35,5,14,'Throw a hot skewer through the target for one hit and strike the first mob up to 8 studs behind it for a second hit.'),
    riposte: token('Parry','Combat',35,5,14,'Catch the next melee attack aimed at you within 4 seconds. Block one hit and strike the attacker for twice the defending bee’s damage. One parry can be ready at a time.'),
    carry: token('Handcart','Gather',30,5,18,'Return to the hive within 25 seconds. The bee that dropped this token immediately moves one normal load from the bag into the hive before starting its usual deliveries. One cart per bee.'),
    post: token('Special Delivery','Both',30,6,18,'Send Courier to fetch your farthest eligible bee drop within 35 studs. Courier brings it back for pickup at your feet, preserving its remaining lifetime during flight. Cannot move drops that require manual pickup.'),
    mend: token('Safety Pin','Both',30,6,20,'Pin your next fading gathering token in place for 6 seconds just before it expires. The pin waits 12 seconds for a drop and cannot save one that has already been pinned.'),
    butter: token('Butter Trail','Combat',35,5,16,'Leave a buttery trail on your next 10 studs of movement within 5 seconds. The first three ordinary enemies that cross it slip for 1 second and take one Toast hit each. Bosses only take the hit.'),
    blanket: token('Patchwork Quilt','Both',25,7,24,'Walk over two different types of bee drop within 8 seconds to stitch a blanket. It catches up to three other fading drops within 12 studs and lays them at your feet with 5 seconds left. Each drop can be caught only once.'),
    tumble: token('Oops!','Gather',35,5,14,'Run over the pot to tip it toward your last step (forward if still) and gather up to 12 nectar from each of three flowers in a line. Leave it for 5 seconds and it breaks on the center for up to 12.'),
    picnic: token('Picnic Basket','Gather',25,7,28,'Noob sets a picnic on the field. For 12 seconds each of the first four different teammates to gather nearby collects a second normal load from one adjacent flower and recovers 2 energy. Stay within 8 studs of the basket.'),
    lanternfly: token('Firefly','Gather',30,6,18,'Light a path to the richest flower within 3 tiles. Reach it in 6 seconds to gather up to 18 nectar there and 8 from each side neighbor. Ties favor the nearest flower.'),
    mitt: token('Mitten Punch','Combat',40,4,12,'Punch the current enemy for one basic hit. If it is winding up a melee attack, interrupt that swing. An enemy can lose only one swing every 8 seconds. Bosses keep their swing.'),
    acorn: token('Acorn Drop','Combat',35,5,14,'Hang an acorn above the target. It falls after 2 seconds for two hits of damage. Land a basic hit on that mob before it falls to crack the shell and scatter three pieces for half a hit each. One piece per nearby enemy within 6 studs.'),
    red: colorBoost('Red'), blue: colorBoost('Blue'), white: colorBoost('White'),
    link: token('Token Link', 'Both', 100/3, 5, 5, 'Collect up to five of your eligible drops at any distance, starting with the closest bee abilities. Links cannot collect one another.'),
    speed: token('Speed Up', 'Both', 100/3, 4.5, 4.5, 'Move 5% faster for 15 seconds. Up to eight stacks.'),
    critical: token('Critical', 'Both', 100/3, 4.5, 4.5, 'Gain 2.5 percentage points of critical chance for 45 seconds. Up to eight stacks.'),
    sting: token('Sharp Sting', 'Combat', 40, 4, 10, 'This bee’s next hit within 6 seconds deals 50% more damage. One charge.'),
    guard: token('Shell Up', 'Combat', 35, 5, 15, 'Take 20% less damage from the next damage source within 5 seconds. One shield per player.'),
    throw: token('Pebble Throw', 'Combat', 35, 5, 14, 'On pickup, throw a pebble at the current enemy for Pebble’s damage × (3 × bee level). At level 1 with 3.1 attack, that’s 9.3 damage. Only Ascended Pebble drops it.'),
    pepper: token('Pepper Reinforcement', 'Both', 30, 6, 20, 'Give every red bee in your hive +1 damage for 15 seconds. Another pickup refreshes the timer.'),
    convert: token('Converting Boost', 'Gather', 100/3, 5, 9, 'Each stack grants ×1.10 conversion at the hive for 60 seconds. Up to five stacks, each with its own timer. Multiply active stacks together.'),
    // Future mob effect resistance should reduce or prevent the stun separately from bomb damage.
    fuse: token('Short Fuse', 'Combat', 30, 6, 16, 'Stick a bomb to the current mob. After 2 seconds it explodes on that mob for (2 × Match’s damage) + min(20, 10 + Match’s max energy ÷ 10). At 3.3 attack and 28 energy, it deals 19.4 damage. The bomb expires if its target dies.'),
    pincer: token('Crosscut', 'Combat', 35, 5, 16, 'Mantis jumps onto a random awake, unpaired ally. For up to 12 seconds they fly stacked. On each of the ally’s attacks, both hit once at their own damage. After three successful paired attacks, Mantis bites the ally, drains its energy to zero and gives you +15% tool nectar for 20 seconds. The pair separates if combat ends. A missed pair doesn’t count.'),
    quill: token('Quill Fan', 'Combat', 30, 5, 18, 'The next time a mob hits you within 5 seconds, strike up to three nearby enemies for 80% of Porcupine’s attack each.'),
    static: token('Tailwind', 'Gather', 30, 6, 18, 'The next tool cut within 6 seconds sends a gust through four flowers in the direction you walked. Squall gathers half its usual amount from each. The gust stops at the field edge.'),
    lantern: token('Last Light', 'Gather', 25, 6, 24, 'Give the nearest two of your gathering drops with 3 seconds or less left another 3 seconds. A drop can be lit only once.'),
    ribbon: token('Finish Line', 'Gather', 30, 6, 20, 'Cross the ribbon between this drop and your last cut within 6 seconds. Each of your next three tool cuts within 10 seconds also collects up to 8 from each of two flowers beside the cut.'),
    lullaby: token('Power Nap', 'Gather', 25, 8, 26, 'Shorten the remaining rest of the two most tired sleeping bees by 4 seconds. Each sleeper can benefit once per rest.'),
    pact: token('Ember Pact', 'Combat', 30, 6, 24, 'Demon spends 3 energy to deal double damage on its next two hits within 8 seconds. It needs at least 5 energy to cover the pact and both hits.'),
    rain: token('Pocket Shower', 'Gather', 30, 6, 24, 'Your next three cuts within 9 seconds each wet one flower for 15 seconds. Leave them for Frost or harvest them yourself.'),
    siren: token('Refrain', 'Both', 30, 6, 22, 'Pick up three different bee tokens in 10 seconds. The third note restores 4 energy to your three most tired awake bees. Links count once. Drops collected through a Link add no notes.'),
    caramel: token('Soft Caramel', 'Gather', 25, 6, 22, 'Reach your hive within 15 seconds. Taffy carries 40% more nectar on its next two conversion trips, using only what is in the bag.'),
    eclipse: token('Totality', 'Combat', 25, 7, 28, 'Mark one enemy for 6 seconds. The first three different Damage species to hit it each deal 40% extra damage on that hit.'),
    jaw: token('Whale Fall', 'Gather', 30, 6, 24, 'Return to the hive within 25 seconds with a bag at least 75% full. Leviathan takes one triple load from the bag. The next three other bees to deliver each take 25% more. One surge per return.'),
    clover: token('Lucky Patch', 'Gather', 35, 5, 14, 'Mark the four flowers directly above, below, left and right of the drop for 8 seconds. Cut a marked flower to harvest up to 12 nectar from it and 6 from the next clockwise mark. Each mark starts one sweep.'),
    drift: token('Seed Drift', 'Gather', 30, 6, 18, 'Plant a seed on your next cut. Move at least 6 studs away and return within 12 seconds to gather one extra Dandelion load from that flower.'),
    comb: token('Wax Seal', 'Gather', 30, 5, 20, 'Seal your next three full hive deliveries within 30 seconds. Each sealed load sends a second half-load straight from the bag to the hive. A partial load keeps its seal.'),
    steam: token('Kettle Call', 'Gather', 30, 6, 24, 'Start conversion within 20 seconds. On every third hive delivery, Kettle sounds a whistle and immediately unloads one more Kettle load from the bag. Up to three whistles this visit.'),
    mender: token('Patch Up', 'Both', 30, 5, 18, 'Restore 5 energy to your most tired awake bee. At full energy the patch is wasted.'),
    dusk: token('Dusk Bell', 'Both', 25, 6, 24, 'Ring the bell to call your two farthest awake bees back to your next flower. At dusk or night, your next pickup within 8 seconds also brings your closest fading drop to your feet.'),
    garland: token('Garland', 'Gather', 30, 6, 24, 'For 12 seconds, the first three different Gatherer species to finish a full gather each add a petal. At three petals, their next gathers within 8 seconds take half the usual time. Each bee gets one faster gather. A partial set expires without a bonus.'),
    scoop: token('Second Scoop', 'Gather', 35, 5, 18, 'For the next 15 seconds, Pail can finish two partial loads from a second flower. Each time, take only the missing nectar from the richest adjacent flower. A full load spends no charge.'),
    mosaic: token('Color Match', 'Gather', 30, 6, 22, 'Your next tool cut within 6 seconds picks a flower color. For 15 seconds, each of Mosaic’s next three gathers on that color also takes up to 8 nectar from one adjacent flower of a different color. No neighbor means no extra nectar.')
  };

  // Base gather amount / seconds, convert amount / seconds, speed, energy, attack, optional independent hit interval.
  const bees = [];
  function bee(name, rarity, role, color, trait, stats, drops, character, use, [ascName, ascended, drop], look, extras = {}) {
    bees.push({id:name.toLowerCase(), name:name+' Bee', rarity, role, color, trait, stats,
      drops:drops ? drops.split(' ') : [], character, use, ascName, ascended, look, ascDrops:drop ? [drop] : [], ...extras});
  }

  bee('Barb','Regular','Damage','Red','Duelist',[6,4,45,5,12,36,1.4],'sting',
    'Picks fights with its own reflection. Still waiting for a rematch.',
    'A cheap first fighter. Save its one hard hit for a sturdy target.',
    ['Double Sting', 'Sharp Sting grants one extra charge. The next two hits within 6 seconds each deal 50% more damage. If the first hit finishes a mob, Barb flies straight to the nearest enemy within 8 studs for the second.'], 'Barbed red eyes and a sharp sideways smile.');
  bee('Poppy','Regular','Gatherer','Red','Bloom',[12,4,55,5,11,38,0.8],'petals red',
    'Keeps a spare poppy behind one antenna in case a friend forgets theirs.',
    'Pop four petals around the center. Red Boost helps the next cuts, even if a petal lands on an empty flower.',
    ['Poppy Bouquet', 'When Poppy rolls Red Boost, it has a 10% chance to drop three Red Boost tokens instead of one. Collect the whole bouquet and Petal Pop blooms once at the last pickup.'], 'Scarlet poppy eyes with dark seed centers and a tiny smile.');
  bee('Pebble','Regular','Damage','Colorless','Guard',[5,5,40,5,10,40,3.1],'',
    'Sleeps in the gravel. Sometimes the gravel snores back.',
    'Heavy basic hits with no pickups to chase until Ascension. Weak gathering and small hive loads pay for its attack.',
    ['Pebble Throw', 'Pick up a stone in combat and throw it at your target for Pebble’s damage × (3 × bee level).', 'throw'], 'Two chipped granite eyes and a stubborn frown.');
  bee('Whistle','Regular','Support','Colorless','Relay',[6,4,65,5,12,40,1.1],'link',
    'Calls everyone in for dinner, including bees that have already eaten.',
    'An early way to collect loose drops. Its own gathering is weak.',
    ['Roll Call', 'Keep +3% bee speed. When Whistle’s Link finds no eligible drops, it calls your farthest awake bee straight to your side for its next action.'], 'Gold whistle eyes and a little round mouth.');
  bee('Dew','Regular','Gatherer','Blue','Bloom',[12,4,55,5,11,38,0.8],'bubble blue',
    'Practices holding a single drop on its head all the way home.',
    'Pop a bubble for nectar and leave a wet cross for Reed or an ice bee.',
    ['Bubble Chain', 'When Dew rolls Blue Boost, it has a 10% chance to drop three Blue Boost tokens instead of one. Collect all three to send a bubble rolling ahead. It wets the next five flowers and gathers up to 6 from each.'], 'Two bright water drops and a ripple smile.');
  bee('Buckler','Regular','Damage','Blue','Guard',[5,5,30,3,11,50,1.7,3.5],'guard',
    'Wears the lid of a tiny pot. Refuses to say where the pot went.',
    'Time a shield for the next source of damage. A small hit can use it up before a big one.',
    ['Shell Toss', 'Shell Up lasts 50% longer and blocks 10 more percentage points of damage. Block 30% of one hit within 7.5 seconds, then fling the shell back at the attacker for the damage it stopped.'], 'Two riveted blue shields and a determined mouth.');

  bee('Match','Uncommon','Damage','Red','Duelist',[7,3,60,4,13,28,3.3,4],'fuse bomb',
    'Counts down from three. Usually starts at two.',
    'Stick a timed bomb to a mob in a fight. Out in the field, its Nectar Bomb takes a square of flowers.',
    ['Flashbang', 'Short Fuse now detonates twice as fast, after 1 second. Stun the mob for 0.1 seconds per full 100 explosion damage, up to 2.5 seconds.'], 'Twin glowing fuse eyes, a charred match and a spark above the head.');
  bee('Skipper','Uncommon','Damage','Blue','Scout',[7,2.5,55,3,14.5,30,1.6,2.6],'surf speed',
    'Races ripples across the pond and disputes every photo finish.',
    'Bounce a stone through a pack, then chase the next target. A lone enemy wastes both skips.',
    ['Duck and Skip', 'Speed Up stacks up to 9 times. Each stack adds 0.3 percentage points to the chance an incoming mob attack misses you, up to 2.7 points. On a miss, Skipper skips a stone back for one hit. Once every 6 seconds.'], 'Twin skipping waves and a playful wink.');
  bee('Pepper','Uncommon','Damage','Red','Duelist',[8,4,60,5,12,40,3.1],'skewer pepper red',
    'Insists it is perfectly mild. Sneezes sparks when anyone agrees.',
    'Line up two enemies for a skewer. Pepper Reinforcement arms the other red bees. Away from combat it shares Red Boost with Poppy.',
    ['Hot Stuff', 'Pepper Reinforcement also grants +3% red nectar per bee in the hive for its duration. All colors count. Skewer two mobs during the buff to light an Ember Spark under the second if it’s in a field.'], 'Curved chili eyes with green stems and a fiery frown.');
  bee('Courier','Uncommon','Support','Blue','Relay',[7,4,70,4,15,36,1.2],'post link',
    'Delivers every letter on time. Occasionally delivers the mailbox too.',
    'Pull a faraway drop closer when you want to save it for later. Link picks up a group straight away.',
    ['Round the Clock', 'Share 10% of the current passive bonus with every other bee. The whole hive changes shifts together. Courier keeps its full bonus. Multiple Couriers share only the strongest aura.'], 'Blue envelope eyes with folded paper corners.', {
      passive:['Day Route','One phase is active at a time. Morning gives +10% ability rate, midday +20% bee speed, evening +3 base damage and night ×1.35 maximum energy. Night changes capacity without refilling energy.'],
      phases:[['Morning','+10% ability rate','+1%'],['Midday','+20% bee speed','+2%'],['Evening','+3 base damage','+0.3'],['Night','×1.35 max energy','×1.035']]
    });
  bee('Thimble','Uncommon','Converter','Colorless','Keeper',[6,4,111,4.4,11,44,1.1,3.33],'carry convert',
    'Saves drops of nectar in a silver thimble and never spills a stitch.',
    'Load the handcart before you leave. Sleeping teammates let Thimble carry more, even on the first delivery.',
    ['Dream Stitch', 'Converting Boost grants ×1.12 per stack and lasts 20 seconds longer, for 80 seconds. Night Stitch also grants Thimble +1% bee speed per sleeping bee. When the last sleeper wakes during conversion, it delivers one normal load from the bag immediately.'], 'Silver thimble eyes with tiny punched dimples.', {
      passive:['Night Stitch','Each sleeping teammate multiplies Thimble’s own conversion rate by 1.30. Two sleepers give ×1.69. Recount at each hive load. This cannot create nectar beyond what is in the bag.']
    });
  bee('Fencer','Uncommon','Damage','Colorless','Duelist',[7,4,55,5,13,38,2.6],'riposte critical',
    'Bows to every opponent, even a mushroom.',
    'Time a parry for a hard melee hit. Critical helps the whole hive between counters.',
    ['Touché', 'Each active Critical stack also grants +1% critical power. Raise the shared limit by one, from 8 to 9. A successful Parry at nine stacks turns the counter into a guaranteed critical hit.'], 'Two fine blades with gold guards and a confident smile.');

  bee('Mantis','Rare','Damage','Colorless','Duelist',[9,4,80,5,14,39,3.8],'pincer sting',
    'Waits motionless for the perfect opening. Sneezes just before it arrives.',
    'Take three paired swings to power your next harvest. A Sting charge empowers the Mantis half of a swing.',
    ['Take My Place', 'After Crosscut’s third paired hit, the bite still drains the partner to zero and gives you the harvest buff. Mantis carries it home. On its return, Mantis takes the partner’s next gather using the partner’s base load.'], 'Folded green scythes with sharp inner edges.');
  bee('Porcupine','Rare','Damage','Colorless','Guard',[9,4,85,5,11,46,4.2],'quill guard bomb',
    'Wants a hug. Offers a very detailed safety briefing first.',
    'Stand inside a pack to trigger the quills. In a field, use Nectar Bomb to clear a square.',
    ['Pin Cushion', 'Quill Fan leaves one quill in each mob it hits for 6 seconds. The next basic hit by any of your bees on a pinned mob pulls the quill through it, striking the first enemy up to 8 studs behind it for one Porcupine hit.'], 'Banded quill eyes and a worried little frown.');
  bee('Squall','Rare','Gatherer','Blue','Scout',[17,3.5,72,5,15,34,1.8],'static lightning speed',
    'Races the wind to the end of the field and always demands a head start.',
    'Sweep ahead with Tailwind. Lightning clears the patch around you when you turn.',
    ['Paper Kite', 'Leave a kite at the pickup and aim its string with your next cut. Pull it across a long diagonal or back over flowers Tailwind missed.', 'kite'], 'Two curled wind eyes under a pale front of cloud.');
  bee('Lantern','Rare','Support','Colorless','Relay',[8,4,85,5,12,42,1.6],'lanternfly lantern link',
    'Leaves a light on for the very last bee in the field.',
    'Follow a firefly to a rich flower. Last Light saves the drops you leave behind.',
    ['Bottled Light', 'Last Light bottles the first drop it saved that would still expire. Make a tool cut to uncork it there with 5 seconds left. Store one for up to 20 seconds. A released drop can’t be bottled again.'], 'Two amber lanterns lit from within.');
  bee('Ribbon','Rare','Support','Colorless','Bloom',[9,4,85,5,13,39,1.5],'ribbon mend white',
    'Ties bows around every branch it passes. Getting home is easy.',
    'Cross a ribbon and cut two extra flowers beside each swing. Pin a fading drop before doubling back.',
    ['Spool of Thread', 'Sew two cuts together, then cross the stitch to pull nearby drops to your feet. You choose where to lay the line.', 'bobbin'], 'Folded pink ribbon eyes and a heart-shaped mouth.');
  bee('Drowsy','Rare','Support','Blue','Keeper',[7,5,100,4,10,52,1.2],'lullaby mender',
    'Can fall asleep halfway through a yawn and finish it tomorrow.',
    'Shorten a nap or give a tired bee one last burst of energy. A well-rested hive gains little.',
    ['Sleepwalking', 'The first sleeper touched by Power Nap dreams of the field. Its shadow makes one gather at the last flower you cut while the real bee keeps sleeping. Once per nap, using its own base load.'], 'Two lavender sleeping moons and a tiny yawn.');

  bee('Demon','Epic','Damage','Red','Duelist',[10,4,95,5,14,34,5.4],'pact flame skewer red',
    'Collects scary titles. Secretly warms cold tea for the nursery.',
    'Spend energy on two heavy hits. Line up a skewer in combat, or leave flames gathering in the field.',
    ['Playing with Fire', 'Land both Ember Pact hits on the same enemy to set it alight for 4 seconds. The first three different flowers it walks over each yield up to 12 nectar. If it stays still, the last flame deals one Demon hit instead.'], 'Curved ivory horns, golden eyes and two fangs.');
  bee('Nimbus','Epic','Gatherer','Blue','Bloom',[27,4,130,5,12,42,2.2],'lightning rain freeze blue',
    'Finds the driest flower in a field and gives it a private rainstorm.',
    'Wet a patch, freeze it, then use Lightning to empty frozen flowers. A dry patch still gives a normal strike.',
    ['Storm Cloud', 'The third Pocket Shower cut leaves a cloud over a 3 × 3 patch for 8 seconds. Cut under the cloud to freeze its wet flowers and call Lightning onto the cut. The strike can shatter the ice. One strike per cloud.'], 'A white cloud, dangling lightning and a laughing face.');
  bee('Siren','Epic','Support','Blue','Relay',[9,4,108,5,14,39,2.1],'siren dusk speed',
    'Sings two notes, then waits for someone else to finish the tune.',
    'Call your bees back, then collect different drops by hand to keep them awake. Repeating one drop never completes the tune.',
    ['Encore', 'Finish Refrain to record the last eligible harvest among its three notes. Your next tool cut within 6 seconds plays its pattern again at the new flower. It remembers Nectar Bomb, Petal Pop, Pop Bubble, Prism or Reap. One replay per song.'], 'Coral shell eyes with pearl centers and a singing mouth.');
  bee('Taffy','Epic','Converter','Red','Keeper',[11,4,210,4,12,46,2.3],'carry caramel mend speed',
    'Can stretch one sweet across the entire hive. Has never managed to share it.',
    'Pin a fading pickup and get the cart home while the caramel is soft. A long walk can cost both boosted trips.',
    ['Taffy Pull', 'Stretch a ribbon from the last flower you cut to your hive when you cash in Soft Caramel. After both boosted deliveries, walk onto the ribbon within 10 seconds to snap back to that flower. One ride, only if you can still enter that field.'], 'Twisted caramel curls and a sticky grin.');

  bee('Eclipse','Legendary','Damage','Colorless','Relay',[13,4,145,5,14,42,5.8],'eclipse riposte mark link',
    'Rehearses a grand entrance at noon. Sometimes forgets to turn the sun back on.',
    'Coordinate three attackers, then parry the boss. In the field, stand inside Nectar Marks and connect loose drops.',
    ['Second Sun', 'If the first marked mob falls before all three species hit, Totality jumps to the nearest enemy within 10 studs for the remaining time. If three species land their hits, their shadows each strike the current target once at half damage. One jump and one finale.'], 'Twin eclipses with gold coronas.');
  bee('Leviathan','Legendary','Converter','Blue','Keeper',[13,4,270,5,11,54,3.4],'jaw spill carry convert',
    'Keeps a tiny harbor bell for every bag it has emptied. The hive is getting loud.',
    'Wet a strip with Bucket Tip. Come home with a heavy bag for the cart and the whale’s surge.',
    ['Undertow', 'Whale Fall pulls the next three different delivery bees home together. Each unloads its usual boosted cargo. If they all deliver, the return wave carries those bees back to your first cut in the next field for an immediate gather each.'], 'Two deep blue waves breaking over a whale’s smile.');

  bee('Marigold','Regular','Gatherer','Red','Bloom',[13,4,40,5,10,35,0.7],'flame red',
    'Counts its petals after every landing and always finds one more.',
    'Light a patch and work the flowers around it. The flame keeps collecting while you walk.',
    ['Last Ember', 'When Ember Spark finishes its sixth tick, the fire jumps to the four diagonal flowers. Gather up to 8 from each, then the embers go out.'], 'Orange rosette eyes with amber centers.');
  bee('Mason','Regular','Converter','Colorless','Keeper',[5,5,94,4,10,41,0.9],'',
    'Stacks wax blocks by size and sleeps on the smallest one.',
    'Steady hive work with no pickup to chase. Small field loads make it a poor first gatherer.',
    ['Wax Brick', 'Press up to 94 nectar into a wax brick and send Mason to unload it while the rest of the hive keeps gathering.', 'brick'], 'Two little terracotta brick walls and a level mouth.');
  bee('Beacon','Regular','Support','Blue','Relay',[5,4,52,5,11,42,1],'lanternfly link',
    'Flashes twice for a friend and three times for a snack.',
    'Follow the firefly to a rich flower. Use Link for the drops you passed on the way.',
    ['Follow Me', 'Reach Firefly’s flower before the light fades. The firefly now flies back along your route, bringing the first eligible drop it passes within 3 studs to your feet.'], 'Twin beacon lights with bright lemon centers.');
  bee('Clover','Uncommon','Gatherer','Colorless','Bloom',[15,4,57,5,12,39,1],'clover',
    'Presses its favorite leaves between two flakes of wax.',
    'Trace a four-leaf loop with your tool. Each cut sweeps two flowers at once.',
    ['Four-Leaf Wish', 'Cut all four Lucky Patch flowers in clockwise order, starting anywhere. The leaves fold inward and Clover takes one full gather from the middle flower. Once per patch.'], 'Two four-leaf clovers and a crooked smile.');
  bee('Wax','Uncommon','Converter','Colorless','Keeper',[6,5,103,4,12,39,1.2],'comb convert',
    'Seals every jar with a tiny six-sided thumbprint.',
    'Save three wax seals for the return trip. A bag with just a little nectar leaves most of them unused.',
    ['Return Address', 'Use all three Wax Seals on full deliveries. Wax stamps the empty bag. Your next full gather goes straight to the hive instead of into the bag, then the stamp breaks.'], 'Amber wax seals with hexagonal imprints.');
  bee('Mender','Uncommon','Support','Colorless','Guard',[6,4,68,5,13,38,1.3],'mender',
    'Patches torn wings. Sometimes patches perfectly good wings for practice.',
    'Keep one tired bee on its feet. Sleeping bees need Drowsy instead.',
    ['Second Wind', 'Patch Up leaves a bandage on the bee it healed for 10 seconds. If its energy hits zero from working during that time, the bandage tears and restores 3 energy before it falls asleep. Once per rest.'], 'Two crossed bandages with pink pads.');
  bee('Dandelion','Rare','Gatherer','Colorless','Scout',[18,3.5,82,5,14,38,1.9],'drift petals white',
    'Makes wishes for the whole hive and forgets to save one for itself.',
    'Plant a seed and pop the surrounding petals on your way back. Save the seeded flower for the return.',
    ['Gone to Seed', 'After you move 6 studs away from Seed Drift, cut a different flower instead of walking back. The seed blows to that cut and collects its extra load there. Returning first still harvests the original flower.'], 'Pale seed heads on green stems.');
  bee('Kettle','Rare','Converter','Red','Keeper',[8,4,152,4.5,11,45,1.7],'steam water convert',
    'Whistles when the bag is full, even if nobody asked.',
    'Water a patch on your way out. Bring enough nectar home for three whistles.',
    ['Thermos', 'Store steam from your first hive delivery. Pour it over a fresh patch with your first cut back in the field. A Kettle Call whistle turns the steam to rain.', 'thermos'], 'Teal kettle eyes with little steam curls.');
  bee('Vesper','Rare','Support','Colorless','Relay',[8,4,80,5,14,40,1.4],'dusk lanternfly link',
    'Rings a bell for the last flower to close each evening.',
    'Call distant bees to the next flower. At night, pick up a second token to reel in a fading drop.',
    ['Lights Out', 'At dusk or night, Dusk Bell’s two returning bees each carry the first eligible drop within 3 studs of their route to your next flower. By day they light a Firefly path there instead. One light per call.'], 'Indigo bells with small golden clappers.');
  bee('Sickle','Rare','Gatherer','Red','Bloom',[22,4,54,5,11,44,1.3],'cut red',
    'Trims the whole field to one height. Leaves the tallest poppy standing.',
    'Reap the ring of eight flowers and leave the middle for a full gather. Your hive loads are small.',
    ['Second Harvest', 'Reap leaves a stalk in the center for 6 seconds. Take a full gather there with any bee to swing a second, wider ring. It collects up to 4 nectar from each of the 16 flowers around the first ring.'], 'Two curved silver blades with amber handles.');
  bee('Zipper','Epic','Gatherer','Colorless','Scout',[15,2,68,5,17,28,1.5],'zip speed',
    'Draws a zigzag between the flowers and calls it a shortcut.',
    'Sew a trail through eight flowers. Short, quick gathers suit picked-over fields but burn through 28 energy.',
    ['Zip It Up', 'Cross your own Zip Stitch trail after visiting at least four different flowers. The loop zips shut, collecting up to 10 from each of the first eight flowers inside it, nearest first. One loop per stitch.'], 'Two bright zipper pulls with interlocking silver teeth.');
  bee('Orchid','Legendary','Gatherer','Red','Bloom',[35,3.5,110,5,12,39,2.5],'cut garland flame petals red',
    'Saves a place in every garland for the very first flower it ever visited.',
    'Complete a garland with two other species. Reap an outer ring and keep the center full. Place fire away from the flowers you want for Garland.',
    ['Bellflower', 'Plant a flower three different Gatherer species can ring together. Each ring harvests a wider circle. The same full gathers can also weave Garland.', 'bellflower'], 'Violet orchid eyes with golden throats and a crown of three petals.');
  bee('Reed','Uncommon','Gatherer','Blue','Scout',[13,3,44,5,14,32,1],'rake blue',
    'Plays a tune on a hollow stem. Dew knows the second verse.',
    'Rake a short row across your path. Pair with Dew for wet blue flowers.',
    ['Irrigation', 'If Garden Rake crosses a wet flower, water runs along the row. The rake also harvests up to 6 from each flower in the parallel row one tile farther ahead. Both rows stay wet for 8 seconds.'], 'Two green reeds with golden seed heads above a ripple smile.');
  bee('Pail','Epic','Gatherer','Red','Keeper',[32,4.5,90,5,10,47,1.9],'spill scoop water',
    'Draws a tiny fill line inside every bucket. Goes back for the last drop.',
    'Tip a bucket over the next two rows. Save a full neighbor so Second Scoop can top up a partial gather.',
    ['Splash Back', 'Bucket Tip leaves a puddle in each of the six tiles it hits. Step in any one within 8 seconds to flip the bucket once. It gathers up to 12 per flower in a fresh 2 × 3 strip facing the way you step.'], 'Two red pails with silver handles and a glint of honey.');
  bee('Mosaic','Legendary','Gatherer','Colorless','Bloom',[24,2.5,98,5,14,33,2.4],'mosaic prism mark white',
    'Arranges petals into stained glass. Always leaves one piece for a friend.',
    'Pick a color by cutting, then split a prism at the edge of two colors. A single-color field wastes the extra draw.',
    ['Looking Glass', 'After Color Match takes nectar from a second color, store its color for 10 seconds. Center Prism on that color to split its rays and also gather up to 12 from each of the three middle flowers. One reflection per match.'], 'Faceted red, white and blue tile eyes under a tiny glass crest.');
  bee('Mitt','Uncommon','Damage','Blue','Guard',[7,4,45,4,12,42,2.1,3],'mitt',
    'Lost its other mitten. Tried punching a snowbank to see if it was in there.',
    'Wait for a mob to pull back for a swing, then grab the mitten. A mistimed punch still does damage.',
    ['Catch!', 'Grab Mitten Punch as a hostile projectile approaches. Mitt bats the nearest one within 5 studs back for one hit and cancels that projectile. With none nearby, punch as usual.'], 'Sleepy blue mitten eyes, a tiny yawn and a white rib-knit cuff.');
  bee('Acorn','Rare','Damage','Colorless','Duelist',[10,4,80,5,13,35,3.5,3.3],'acorn critical',
    'Counts its winter stash every morning. Keeps forgetting the one on its head.',
    'Hit the enemy under the acorn before it drops. The shell cracks and hits the rest of the pack.',
    ['Buried Acorn', 'Plant a trap in the path of a chasing mob. A tiny tree springs up under the first enemy and swats its neighbors.', 'burrow'], 'A chestnut cap, stern eyes, cheek stripes and two tiny buck teeth.');
  bee('Button','Regular','Converter','Colorless','Keeper',[5,4,85,4,11,40,1],'carry',
    'Sews a spare button onto every bag. Nobody has ever seen it use the same color twice.',
    'Take the little handcart home for one instant load. Button is slow at gathering, so let a friend fill the bag.',
    ['Hitch a Ride', 'Clip a second seat onto Handcart. Your slowest awake teammate rides home with Button and unloads one normal load of its own when the cart arrives.'], 'One pink button eye, one blue and a smile made of thread.');
  bee('Toast','Rare','Damage','Red','Guard',[12,4,75,5,12,38,3.2,3.2],'butter flame bomb',
    'Insists on sharing breakfast. Always lands butter side down.',
    'Run a loop to slip up a pack of mobs. When the coast is clear, light the edge of a flower patch and burst the middle.',
    ['Toast Rack', 'When Butter Trail ends, the first and last crumbs become a toaster for 4 seconds. The first mob to cross between them takes two Toast hits and pops into the air for half a second. Bosses stay grounded.'], 'Toast-shaped eyes under a melting pat of butter.');
  bee('Quilt','Legendary','Support','Colorless','Relay',[18,4,195,5,14,55,2.4],'blanket lullaby mend link',
    'Keeps sewing pockets onto the same blanket. There’s a pocket for every friend who ever fell asleep on it.',
    'Pick up two drops by hand to save a whole cluster on the other side of a fight. Pin a lone drop or tuck tired teammates in for a nap.',
    ['Slumber Party', 'Finish both stitches of Patchwork Quilt. Each drop the blanket saves tucks in a different sleeping bee. When that bee wakes, it delivers one normal load from the bag before taking off. Up to three sleepers per blanket, once per rest.'], 'Two patchwork hearts and a folded hood with a stitched hem.');

  // A single optional starter path. Never add these six stages to the hatch pool.
  const noob = [
    ['Regular','First day','Waves at every flower. Waits for it to wave back.',
      'A tiny smile and two straight eyes.',[8,4,50,5,10,30,1],[],
      'Choose Noob for one starting slot. It can gather, convert and hit. No tokens or passive yet.'],
    ['Uncommon','Butterfingers','Wanted to wear a hat. Found a honey pot.',
      'A crooked pot with a little spill.',[11,4,70,5,11,35,1.4],['tumble'],
      'Let Noob finish 10 gathers. Steer the falling pot by walking in the direction you want it to tip.'],
    ['Rare','Almost got it','Finally got the pot on straight. Still waters the weeds.',
      'The familiar tall eyes and wide smile under a level pot.',[15,4,100,5,11,40,2],['tumble','luck','mark','water'],
      'Open 10 hive cells and finish 5 hive deliveries with Noob. This is where the familiar Rare bee joins the path.'],
    ['Epic','Trick shot','Learned to catch the pot on the first bounce. Usually.',
      'A folded paper crown and a strip of tape on one cheek.',[20,4,150,5,12,44,2.6],['tumble','bomb','luck','mark','water'],
      'Open 15 cells and gather from red, blue and white flowers with Noob. Drop a Nectar Bomb in the middle of a full patch.'],
    ['Legendary','Pot luck','Patches up its paper crown after every rainy day.',
      'A hand-stitched blue and gold crown and a cheek star.',[25,3.5,210,5,13,48,3.2],['tumble','bomb','luck','mark','water'],
      'Open 25 cells and tip the pot across three flowers with nectar five times. A full three-flower tip now bounces at the last flower and takes up to 8 from each side of the line.'],
    ['Special','Saved you a seat','Brought enough sandwiches for the entire hive. Even the bees that used to laugh at the pot.',
      'A homemade star crown, a raised eyebrow and a fluffy collar.',[26,3.5,240,5,14,55,3.5],['picnic','tumble','bomb','luck','mark','water'],
      'Open 35 cells and bring home a full bag from three different fields with Noob. Keep the pot’s sideways bounce and unpack a picnic so four friends can take a second bite.']
  ].map(([rarity,title,character,look,stats,drops,lesson],i)=>({id:'noob'+i,name:'Noob Bee',rarity,title,character,look,stats,drops,lesson}));
  // Lucky Mistake changes Oops! without using another saved ability slot.
  const luckyMistake = {ascName:'Lucky Mistake', ascended:'Leave the Oops! pot alone for 5 seconds. When the pot breaks, it still takes up to 12 from the center, then randomly triggers Petal Pop, Pop Bubble or Nectar Mark there. Each has a one-in-three chance. Tip it yourself to keep the straight harvest instead.'};
  // Candidate alternatives for discussion, with a single place in the hive for either version.
  const replacements = {
    marigold:['Ember Bee','Keep the spark and red stacks on a simple field bee.'],
    demon:['Epic Bee I','Keep the red fighter slot and spend energy on heavy swings.'],
    nimbus:['Epic Bee II','Turn a blue rhythm into a wet, freeze and shatter sequence.'],
    mosaic:['Epic Bee III','Keep the white stack and mark, then move the two-color puzzle up to Legendary.'],
    siren:['Music Bee','Move the music slot from colorless to blue and play a melody by collecting three different drops.'],
    taffy:['Candy Bee','Keep Speed Up for the walk home. The cart and caramel would move Candy’s slot to red Epic.'],
    leviathan:['Tsunami Bee','Spend the big wave on one coordinated hive return.']
  };
  const order = ['Regular','Uncommon','Rare','Epic','Legendary'];
  bees.sort((a,b)=>order.indexOf(a.rarity)-order.indexOf(b.rarity));

  // Each proposed recipe has one familiar anchor and two new species.
  const recipes = [
    ['First Watch','Line','Basic','Barb','Whistle','Barb attacks 15% faster. Whistle gains 5 energy and Basic gains 10 energy.'],
    ['Red Bed','Triangle','Basic','Poppy','Pepper','Each Red Boost stack grants +21% red nectar instead of +20%. Three stacks give +63% and ten give +210%.'],
    ['Stone Wall','Line','Terra','Pebble','Buckler','Bonus: Terra, Pebble and Buckler Bees need 15% less time to rest at the hive.'],
    ['Pond Race','Triangle','Bubble','Dew','Skipper','Each active Speed Up stack grants +2% blue nectar. Eight stacks give +16%, or +18% with nine.'],
    ['Express Mail','Line','Quick','Courier','Thimble','Passives of Quick, Courier and Thimble Bees become 5% stronger. Multiply the bonus portion by 1.05. This grants no new passive to a bee without one.'],
    ['Quick Draw','Triangle','Ember','Match','Fencer','For Ember, Match and Fencer, each hit on the same enemy reduces that bee’s hit interval by 5%, up to 25%. Switching enemies or leaving combat resets the streak.'],
    ['Briar Patch','Triangle','Rose','Mantis','Porcupine','All your bees gain +5% attack while you stand in a Nectar Mark.'],
    ['Weather Station','Line','Storm','Squall','Nimbus','During rain, Squall gathers 15% more with each Tailwind flower.'],
    ['Night Lights','Triangle','Lunar','Lantern','Drowsy','The three members fly 15% faster at night.'],
    ['Gift Box','Line','Basic','Ribbon','Taffy','Basic and Taffy convert 12% more per trip.'],
    ['Black Sun','Triangle','Shadow','Demon','Eclipse','Demon gains 5 energy. Shadow and Eclipse gain 8% attack.'],
    ['Reef Patrol','Line','Frost','Siren','Leviathan','When Refrain completes, Leviathan has 10 extra seconds to bring Whale Fall home. One extension per surge.'],
    ['Seed Exchange','Triangle','Sprout','Clover','Marigold','Clover’s marks also give Marigold +2 nectar per gather on a marked flower.'],
    ['Kiln Crew','Line','Honeycomb','Wax','Mason','Mason finishes its next full load 15% faster after Wax Seal ends.'],
    ['Harbor Lights','Triangle','Rain','Beacon','Mender','Patch Up restores 2 extra energy during rain.'],
    ['Tea Break','Line','Candy','Kettle','Vesper','The first Kettle Call whistle after Dusk Bell also wakes the teammate with the shortest nap left.'],
    ['Fair Wind','Triangle','Petal','Dandelion','Squall','Tailwind crossing a Seed Drift flower lets Dandelion collect the seed from up to 3 studs away.'],
    ['First Cut','Line','Sprout','Sickle','Marigold','When Sickle takes a full load, the next gather by each of Sprout and Marigold within 8 seconds collects up to 3 more nectar. One stored bonus per bee.'],
    ['Quiet Hour','Triangle','Quick','Zipper','Drowsy','A Power Nap that reaches Zipper shortens its rest by an extra 3 seconds. Quick and Drowsy each gain 4 energy.'],
    ['Petal Parade','Triangle','Petal','Orchid','Poppy','A full gather from this Petal Bee can supply one petal to Garland and earn the faster gather. Poppy and Orchid each gain 5 energy.'],
    ['Pond Song','Line','Rain','Reed','Dew','During Blue Boost, Reed and Dew each take 0.4 seconds less to gather on wet flowers. Extra stacks do not shorten the time further.'],
    ['Bucket Brigade','Line','Honeycomb','Pail','Mason','When Second Scoop fills a load, Mason’s next hive delivery carries 25 extra nectar. Store up to two deliveries.'],
    ['Stained Glass','Triangle','Crystal','Mosaic','Ribbon','When Color Match collects a second color, the next tool cut within 5 seconds gathers 12% more white nectar. Store one cut at a time.'],
    ['Winter Stash','Triangle','Terra','Mitt','Acorn','After a clean Mitten Punch, the next acorn dropped within 8 seconds lands already cracked.'],
    ['Mending Basket','Line','Honeycomb','Button','Thimble','When Button brings a cart home, Thimble takes one extra half-load from the bag. Once per visit.'],
    ['Breakfast Club','Triangle','Happy','Toast','Kettle','The first Kettle whistle of the visit restores 3 energy each to Happy, Toast and Kettle.'],
    ['Tucked In','Triangle','Lunar','Quilt','Drowsy','A finished blanket also shortens the longest remaining nap by 3 seconds. Once per blanket.']
  ];
  // Each row gives the copy count, distinct species count and highest active tier.
  const tags = {
    Damage: ['attack for Damage bees', [[3,2,3],[6,3,6],[10,5,9]]],
    Support: ['basic hit damage for the whole hive', [[2,1,4],[4,2,8],[6,3,11]]],
    Gatherer: ['gather amount for Gatherers', [[2,1,5],[4,2,10],[6,3,15]]],
    Converter: ['hive load for Converters', [[2,1,8],[4,2,16],[6,2,20]]],
    Duelist: ['attack for Duelists hitting a lone enemy', [[2,2,4],[5,3,8]]],
    Guard: ['mob damage reduction for the player', [[2,2,3],[4,3,6]]],
    Scout: ['flight speed for Scouts', [[2,1,6],[4,2,12]]],
    Bloom: ['tool nectar from flowers that match an active color boost', [[2,2,4],[5,3,8]]],
    Keeper: ['rest speed for the whole hive', [[2,2,5],[5,3,10]]],
    Relay: ['extra lifetime for gathering tokens', [[2,2,5],[4,3,10]]]
  };
  return {bees, tokens, recipes, tags, noob, luckyMistake, replacements};
})();
