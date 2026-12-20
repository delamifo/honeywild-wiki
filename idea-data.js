// Standalone design proposals. Nothing in this file is an obtainable bee or item.
const beeIdeas = (() => {
  // Name, activity, chance, attempt interval, cooldown, effect.
  const token = (name, activity, chance, interval, cooldown, effect) =>
    ({name, activity, chance, interval, cooldown, effect});
  const colorBoost = color => token(color + ' Boost', 'Gather', 100/3, 4.5, 4.5,
    'Each stack grants +20% ' + color.toLowerCase() + ' nectar for 20 seconds. All sources share one limit of 10 stacks.');
  const tokens = {
    red: colorBoost('Red'), blue: colorBoost('Blue'), white: colorBoost('White'),
    link: token('Token Link', 'Both', 100/3, 5, 5, 'Collect all your linkable bee drops at any distance. Links cannot collect one another. An extra Link helps only if more drops appear.'),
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
    ribbon: token('Finish Line', 'Gather', 30, 6, 20, 'Cross the ribbon between this drop and your last cut within 6 seconds. Your next three tool cuts within 10 seconds gather 15% more nectar.'),
    lullaby: token('Power Nap', 'Gather', 25, 8, 26, 'Shorten the remaining rest of the two most tired sleeping bees by 4 seconds. Each sleeper can benefit once per rest.'),
    pact: token('Ember Pact', 'Combat', 30, 6, 24, 'Demon spends 3 energy to deal double damage on its next two hits within 8 seconds. It needs at least 5 energy to cover the pact and both hits.'),
    rain: token('Pocket Shower', 'Gather', 30, 6, 24, 'Your next three cuts within 9 seconds each wet one flower for 15 seconds. Leave them for Frost or harvest them yourself.'),
    siren: token('Refrain', 'Both', 30, 6, 22, 'Pick up three different bee tokens in 10 seconds. The third note restores 4 energy to your three most tired awake bees. Links count once. Drops collected through a Link add no notes.'),
    caramel: token('Soft Caramel', 'Gather', 25, 6, 22, 'Reach your hive within 15 seconds. Taffy carries 40% more nectar on its next two conversion trips, using only what is in the bag.'),
    eclipse: token('Totality', 'Combat', 25, 7, 28, 'Mark one enemy for 6 seconds. The first three different Damage bees to hit it each deal 40% extra damage on that hit.'),
    jaw: token('Whale Fall', 'Gather', 30, 6, 24, 'Return to the hive within 25 seconds with a bag at least 75% full. Leviathan takes one triple load from the bag. The next three other bees to deliver each take 25% more. One surge per return.'),
    clover: token('Lucky Patch', 'Gather', 35, 5, 14, 'Mark four neighboring flowers for 8 seconds. Cut a marked flower for 25% more tool nectar, once per flower.'),
    drift: token('Seed Drift', 'Gather', 30, 6, 18, 'Plant a seed on your next cut. Move at least 6 studs away and return within 12 seconds to gather one extra Dandelion load from that flower.'),
    comb: token('Wax Seal', 'Gather', 30, 5, 20, 'Your next three full hive deliveries within 30 seconds take 20% less time. Partial loads save the seal for a full one.'),
    steam: token('Kettle Call', 'Gather', 30, 6, 24, 'Start conversion within 20 seconds. Every third hive delivery takes half the usual time, up to three times on this visit.'),
    mender: token('Patch Up', 'Both', 30, 5, 18, 'Restore 5 energy to your most tired awake bee. At full energy the patch is wasted.'),
    dusk: token('Dusk Bell', 'Both', 25, 6, 24, 'Give your hive +10% ability rate for 12 seconds. At dusk or night, your next non-Link pickup extends it once by 6 seconds.'),
    garland: token('Garland', 'Gather', 30, 6, 24, 'For 12 seconds, the first three different Gatherer species to finish a full gather each add a petal. At three petals, their next gathers within 8 seconds take half the usual time. Each bee gets one faster gather. A partial set expires without a bonus.'),
    scoop: token('Second Scoop', 'Gather', 35, 5, 18, 'For the next 15 seconds, Pail can finish two partial loads from a second flower. Each time, take only the missing nectar from the richest adjacent flower. A full load spends no charge.'),
    mosaic: token('Color Match', 'Gather', 30, 6, 22, 'Your next tool cut within 6 seconds picks a flower color. For 15 seconds, each of Mosaic’s next three gathers on that color also takes up to 8 nectar from one adjacent flower of a different color. No neighbor means no extra nectar.')
  };

  // Base gather amount / seconds, convert amount / seconds, speed, energy, attack, optional independent hit interval.
  const bees = [];
  function bee(name, rarity, role, color, trait, stats, drops, character, use, ascended, look, extras = {}) {
    bees.push({id:name.toLowerCase(), name:name+' Bee', rarity, role, color, trait, stats,
      drops:drops ? drops.split(' ') : [], character, use, ascended, look, ascDrops:[], ...extras});
  }

  bee('Barb','Regular','Damage','Red','Duelist',[6,4,45,5,12,36,1.4],'sting',
    'Picks fights with its own reflection. Still waiting for a rematch.',
    'A cheap first fighter. Save its one hard hit for a sturdy target.',
    'Sharp Sting gains one extra charge. The next two hits within 6 seconds each deal 50% more damage.', 'Barbed red eyes and a sharp sideways smile.');
  bee('Poppy','Regular','Gatherer','Red','Bloom',[12,4,55,5,11,38,0.8],'red',
    'Keeps a spare poppy behind one antenna in case a friend forgets theirs.',
    'A single red boost. Take it to red fields and let other bees do the fighting.',
    'When Poppy rolls Red Boost, it has a 10% chance to drop three Red Boost tokens instead of one.', 'Scarlet poppy eyes with dark seed centers and a tiny smile.');
  bee('Pebble','Regular','Damage','Colorless','Guard',[5,5,40,5,10,40,3.1],'',
    'Sleeps in the gravel. Sometimes the gravel snores back.',
    'Heavy basic hits with no pickups to chase until Ascension. Weak gathering and small hive loads pay for its attack.',
    'Unlocks the combat token Pebble Throw.', 'Two chipped granite eyes and a stubborn frown.', {ascDrops:['throw']});
  bee('Whistle','Regular','Support','Colorless','Relay',[6,4,65,5,12,40,1.1],'link',
    'Calls everyone in for dinner, including bees that have already eaten.',
    'An early way to collect loose drops. Its own gathering is weak.',
    '+3% bee speed.', 'Gold whistle eyes and a little round mouth.');
  bee('Dew','Regular','Gatherer','Blue','Bloom',[12,4,55,5,11,38,0.8],'blue',
    'Practices holding a single drop on its head all the way home.',
    'One blue boost. Makes a blue patch worth staying on for a few more cuts.',
    'When Dew rolls Blue Boost, it has a 10% chance to drop three Blue Boost tokens instead of one.', 'Two bright water drops and a ripple smile.');
  bee('Buckler','Regular','Damage','Blue','Guard',[5,5,30,3,11,50,1.7,3.5],'guard',
    'Wears the lid of a tiny pot. Refuses to say where the pot went.',
    'Time a shield for the next source of damage. A small hit can use it up before a big one.',
    'Shell Up lasts 50% longer and blocks 10 more percentage points of damage. It now blocks 30% for one hit within 7.5 seconds.', 'Two riveted blue shields and a determined mouth.');

  bee('Match','Uncommon','Damage','Red','Duelist',[7,3,60,4,13,28,3.3,4],'fuse',
    'Counts down from three. Usually starts at two.',
    'Plant one delayed hit. Short-lived targets can waste the spark.',
    'Short Fuse detonates twice as fast, after 1 second. Stun the mob for 0.1 seconds per full 100 explosion damage, up to 2.5 seconds.', 'Twin glowing fuse eyes, a charred match and a spark above the head.');
  bee('Skipper','Uncommon','Damage','Blue','Scout',[7,2.5,55,3,14.5,30,1.6,2.6],'speed',
    'Races ripples across the pond and disputes every photo finish.',
    'Chase quick targets. The bee attacks often but tires early.',
    'Speed Up now stacks up to 9 times. Each stack adds 0.3 percentage points to the chance that an incoming mob attack misses you, up to 2.7 points.', 'Twin skipping waves and a playful wink.');
  bee('Pepper','Uncommon','Damage','Red','Duelist',[8,4,60,5,12,40,3.1],'red pepper',
    'Insists it is perfectly mild. Sneezes sparks when anyone agrees.',
    'Shares Poppy’s field boost and adds a damage buff for red bees. It gathers less per trip.',
    'Pepper Reinforcement also grants +3% red nectar per bee in the hive for its duration. All colors count.', 'Curved chili eyes with green stems and a fiery frown.');
  bee('Courier','Uncommon','Support','Blue','Relay',[7,4,70,4,15,36,1.2],'link',
    'Delivers every letter on time. Occasionally delivers the mailbox too.',
    'The same Link as Whistle on a fast converter. Give it a short route home.',
    'Share 10% of the current passive bonus with every other bee. Courier keeps its full bonus. Multiple Couriers share only the strongest aura.', 'Blue envelope eyes with folded paper corners.', {
      passive:['Day Route','One phase is active at a time. Morning gives +10% ability rate, midday +20% bee speed, evening +3 base damage and night ×1.35 maximum energy. Night changes capacity without refilling energy.'],
      phases:[['Morning','+10% ability rate','+1%'],['Midday','+20% bee speed','+2%'],['Evening','+3 base damage','+0.3'],['Night','×1.35 max energy','×1.035']]
    });
  bee('Thimble','Uncommon','Converter','Colorless','Keeper',[6,4,111,4.4,11,44,1.1,3.33],'convert',
    'Saves drops of nectar in a silver thimble and never spills a stitch.',
    'Collect stacks on the way home. Thimble takes bigger loads when tired teammates fall asleep.',
    'Converting Boost grants ×1.12 per stack and lasts 20 seconds longer, for 80 seconds. Night Stitch also grants Thimble +1% bee speed per sleeping bee.', 'Silver thimble eyes with tiny punched dimples.', {
      passive:['Night Stitch','Each sleeping teammate multiplies Thimble’s own conversion rate by 1.30. Two sleepers give ×1.69. Recount at each hive load. This cannot create nectar beyond what is in the bag.']
    });
  bee('Fencer','Uncommon','Damage','Colorless','Duelist',[7,4,55,5,13,38,2.6],'critical',
    'Bows to every opponent, even a mushroom.',
    'A steady single-target attacker that supplies critical chance to the hive.',
    'Each active Critical stack also grants +1% critical power. Raise the shared limit by one, from 8 to 9 stacks.', 'Two fine blades with gold guards and a confident smile.');

  bee('Mantis','Rare','Damage','Colorless','Duelist',[9,4,80,5,14,39,3.8],'pincer',
    'Waits motionless for the perfect opening. Sneezes just before it arrives.',
    'Take three paired swings to power your next harvest. The partner will need a full rest afterward.',
    'Crosscut keeps the pair together for 5 extra seconds, up to 17 seconds.', 'Folded green scythes with sharp inner edges.');
  bee('Porcupine','Rare','Damage','Colorless','Guard',[9,4,85,5,11,46,4.2],'quill guard',
    'Wants a hug. Offers a very detailed safety briefing first.',
    'Stand inside a pack and time the shield. Safe kiting leaves the quills unused.',
    'Quill Fan can hit a fourth enemy.', 'Banded quill eyes and a worried little frown.');
  bee('Squall','Rare','Gatherer','Blue','Scout',[17,3.5,72,5,15,34,1.8],'static',
    'Races the wind to the end of the field and always demands a head start.',
    'Line up a full row, then cut into the wind. Turning at the edge wastes the gust.',
    'Tailwind reaches a fifth flower.', 'Two curled wind eyes under a pale front of cloud.');
  bee('Lantern','Rare','Support','Colorless','Relay',[8,4,85,5,12,42,1.6],'lantern link',
    'Leaves a light on for the very last bee in the field.',
    'Buy time for a long detour while you wait for Link. A tidy field gives Lantern little to do.',
    'Last Light can preserve a third drop.', 'Two amber lanterns lit from within.');
  bee('Ribbon','Rare','Support','Colorless','Bloom',[9,4,85,5,13,39,1.5],'ribbon white',
    'Ties bows around every branch it passes. Getting home is easy.',
    'Draw a path through white flowers. Stopping in place wastes Finish Line.',
    'Finish Line covers four tool cuts.', 'Folded pink ribbon eyes and a heart-shaped mouth.');
  bee('Drowsy','Rare','Support','Blue','Keeper',[7,5,100,4,10,52,1.2],'lullaby',
    'Can fall asleep halfway through a yawn and finish it tomorrow.',
    'Shorten overlapping rests in a busy hive. A well-rested team needs little help.',
    'Power Nap saves 5 seconds per sleeper.', 'Two lavender sleeping moons and a tiny yawn.');

  bee('Demon','Epic','Damage','Red','Duelist',[10,4,95,5,14,34,5.4],'pact red',
    'Collects scary titles. Secretly warms cold tea for the nursery.',
    'Spend energy for two heavy hits. A long boss fight can leave Demon asleep.',
    'Ember Pact costs 2 energy and requires 4.', 'Curved ivory horns, golden eyes and two fangs.');
  bee('Nimbus','Epic','Gatherer','Blue','Bloom',[27,4,130,5,12,42,2.2],'rain blue',
    'Finds the driest flower in a field and gives it a private rainstorm.',
    'Set up wet flowers for Frost. Its blue boost still helps when no ice bee is nearby.',
    'Pocket Shower wets a fourth flower.', 'A white cloud, dangling lightning and a laughing face.');
  bee('Siren','Epic','Support','Blue','Relay',[9,4,108,5,14,39,2.1],'siren speed',
    'Sings two notes, then waits for someone else to finish the tune.',
    'Collect different drops by hand to keep tired bees awake. Repeating one drop never completes the tune.',
    'Refrain restores energy to a fourth awake bee.', 'Coral shell eyes with pearl centers and a singing mouth.');
  bee('Taffy','Epic','Converter','Red','Keeper',[11,4,210,4,12,46,2.3],'caramel speed',
    'Can stretch one sweet across the entire hive. Has never managed to share it.',
    'Take the last drop on your way out. A long walk can cost both boosted trips.',
    'Soft Caramel gives 5 more seconds to reach home.', 'Twisted caramel curls and a sticky grin.');

  bee('Eclipse','Legendary','Damage','Colorless','Relay',[13,4,145,5,14,42,5.8],'eclipse link',
    'Rehearses a grand entrance at noon. Sometimes forgets to turn the sun back on.',
    'Coordinate three different Damage bees on a boss. Extra copies cannot fill all three places.',
    'Totality accepts a fourth distinct Damage species.', 'Twin eclipses with gold coronas.');
  bee('Leviathan','Legendary','Converter','Blue','Keeper',[13,4,270,5,11,54,3.4],'jaw convert',
    'Keeps a tiny harbor bell for every bag it has emptied. The hive is getting loud.',
    'Bring back a nearly full bag to unload in one surge. Short runs rarely fill it enough.',
    'Whale Fall needs a 60% full bag instead of 75%.', 'Two deep blue waves breaking over a whale’s smile.');

  bee('Marigold','Regular','Gatherer','Red','Bloom',[13,4,40,5,10,35,0.7],'red',
    'Counts its petals after every landing and always finds one more.',
    'An extra source of Red Boost. Bigger gathers than Poppy, but a slower return and smaller hive loads.',
    'Gather one extra nectar per trip during Red Boost.', 'Orange rosette eyes with amber centers.');
  bee('Mason','Regular','Converter','Colorless','Keeper',[5,5,94,4,10,41,0.9],'',
    'Stacks wax blocks by size and sleeps on the smallest one.',
    'Steady hive work with no pickup to chase. Small field loads make it a poor first gatherer.',
    'Mason carries 12 more nectar per hive trip.', 'Two little terracotta brick walls and a level mouth.');
  bee('Beacon','Regular','Support','Blue','Relay',[5,4,52,5,11,42,1],'link',
    'Flashes twice for a friend and three times for a snack.',
    'Another early Link carrier. Trade Whistle’s larger hive loads for a blue Relay slot.',
    'This bee gains 5 energy.', 'Twin beacon lights with bright lemon centers.');
  bee('Clover','Uncommon','Gatherer','Colorless','Bloom',[15,4,57,5,12,39,1],'clover',
    'Presses its favorite leaves between two flakes of wax.',
    'Stay on a small patch and cut each marked flower once. A depleted patch wastes the marks.',
    'Lucky Patch lasts 3 seconds longer.', 'Two four-leaf clovers and a crooked smile.');
  bee('Wax','Uncommon','Converter','Colorless','Keeper',[6,5,103,4,12,39,1.2],'comb',
    'Seals every jar with a tiny six-sided thumbprint.',
    'Time the trip home for three full deliveries. A nearly empty bag wastes most of the seal.',
    'Wax Seal covers one extra full delivery.', 'Amber wax seals with hexagonal imprints.');
  bee('Mender','Uncommon','Support','Colorless','Guard',[6,4,68,5,13,38,1.3],'mender',
    'Patches torn wings. Sometimes patches perfectly good wings for practice.',
    'Keep one tired bee on its feet. Sleeping bees need Drowsy instead.',
    'Patch Up restores 7 energy.', 'Two crossed bandages with pink pads.');
  bee('Dandelion','Rare','Gatherer','Colorless','Scout',[18,3.5,82,5,14,38,1.9],'drift white',
    'Makes wishes for the whole hive and forgets to save one for itself.',
    'Loop back to a seeded flower before the next gust. A straight route loses the bonus.',
    'Seed Drift gives you 5 more seconds to return.', 'Pale seed heads on green stems.');
  bee('Kettle','Rare','Converter','Red','Keeper',[8,4,152,4.5,11,45,1.7],'steam convert',
    'Whistles when the bag is full, even if nobody asked.',
    'Best with a full bag and many small deliveries. Huge loads can finish the job before the third whistle.',
    'Kettle Call also speeds up the twelfth delivery.', 'Teal kettle eyes with little steam curls.');
  bee('Vesper','Rare','Support','Colorless','Relay',[8,4,80,5,14,40,1.4],'dusk link',
    'Rings a bell for the last flower to close each evening.',
    'Use a manual pickup to extend the evening chorus. Daylight leaves a shorter window.',
    'Dusk Bell adds 8 seconds at dusk or night.', 'Indigo bells with small golden clappers.');
  bee('Sickle','Rare','Gatherer','Red','Bloom',[22,4,54,5,11,44,1.3],'red',
    'Trims the whole field to one height. Leaves the tallest poppy standing.',
    'A dependable red harvester with a single familiar boost. It takes big cuts but carries little back at the hive.',
    'After a full gather, Sickle takes 0.5 seconds less on its next gather. A partial gather resets the bonus.', 'Two curved silver blades with amber handles.');
  bee('Zipper','Epic','Gatherer','Colorless','Scout',[15,2,68,5,17,28,1.5],'speed',
    'Draws a zigzag between the flowers and calls it a shortcut.',
    'Its quick, small gathers suit a field other bees have picked over. Fast work burns through 28 energy, so pair it with a bee that helps it rest.',
    'Every third consecutive full gather costs Zipper no energy. A partial gather breaks the streak.', 'Two bright zipper pulls with interlocking silver teeth.');
  bee('Orchid','Legendary','Gatherer','Red','Bloom',[35,3.5,110,5,12,39,2.5],'garland',
    'Saves a place in every garland for the very first flower it ever visited.',
    'Takes huge loads from untouched flowers. On a depleted field it struggles to fill a load or finish a garland. Give it two different gathering partners.',
    'A completed Garland gives its three contributors 12 seconds to use their faster gather.', 'Violet orchid eyes with golden throats and a crown of three petals.');
  bee('Reed','Uncommon','Gatherer','Blue','Scout',[13,3,44,5,14,32,1],'blue',
    'Plays a tune on a hollow stem. Dew knows the second verse.',
    'A quick Blue Boost bee for your first blue patch. It gathers more often than Dew but tires sooner and carries less at the hive.',
    'Reed gathers 2 extra nectar from wet blue flowers.', 'Two green reeds with golden seed heads above a ripple smile.');
  bee('Pail','Epic','Gatherer','Red','Keeper',[32,4.5,90,5,10,47,1.9],'scoop',
    'Draws a tiny fill line inside every bucket. Goes back for the last drop.',
    'Work along the edge of a freshly cut patch. A full neighbor can make up for a thin flower. Gaps between flowers cost this slow flier time.',
    'Second Scoop can finish three partial loads instead of two.', 'Two red pails with silver handles and a glint of honey.');
  bee('Mosaic','Legendary','Gatherer','Colorless','Bloom',[24,2.5,98,5,14,33,2.4],'mosaic',
    'Arranges petals into stained glass. Always leaves one piece for a friend.',
    'Cut the most common color where two flower colors meet. Frequent medium loads keep it busy, but a single-color patch wastes Color Match.',
    'Color Match can take up to 12 nectar from the neighboring flower each time.', 'Faceted red, white and blue tile eyes under a tiny glass crest.');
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
    ['Night Shift','Triangle','Lunar','Lantern','Drowsy','The three members fly 15% faster at night.'],
    ['Gift Box','Line','Basic','Ribbon','Taffy','Basic and Taffy convert 12% more per trip.'],
    ['Black Sun','Triangle','Shadow','Demon','Eclipse','Demon gains 5 energy. Shadow and Eclipse gain 8% attack.'],
    ['Reef Patrol','Line','Frost','Siren','Leviathan','When Refrain completes, Leviathan has 10 extra seconds to bring Whale Fall home. One extension per surge.'],
    ['Seed Exchange','Triangle','Sprout','Clover','Marigold','Clover’s marks also give Marigold +2 nectar per gather on a marked flower.'],
    ['Kiln Crew','Line','Honeycomb','Wax','Mason','Mason finishes its next full load 15% faster after Wax Seal ends.'],
    ['Lighthouse','Triangle','Rain','Beacon','Mender','Patch Up restores 2 extra energy during rain.'],
    ['Tea Break','Line','Candy','Kettle','Vesper','The first Kettle Call delivery after Dusk Bell takes 20% less time.'],
    ['Fair Wind','Triangle','Petal','Dandelion','Squall','Tailwind crossing a Seed Drift flower lets Dandelion collect the seed from up to 3 studs away.'],
    ['First Cut','Line','Sprout','Sickle','Marigold','When Sickle takes a full load, the next gather by each of Sprout and Marigold within 8 seconds collects up to 3 more nectar. One stored bonus per bee.'],
    ['Quiet Hour','Triangle','Quick','Zipper','Drowsy','A Power Nap that reaches Zipper shortens its rest by an extra 3 seconds. Quick and Drowsy each gain 4 energy.'],
    ['Flower Crown','Triangle','Petal','Orchid','Poppy','A full gather from this Petal Bee can supply one petal to Garland and earn the faster gather. Poppy and Orchid each gain 5 energy.'],
    ['Pond Song','Line','Rain','Reed','Dew','During Blue Boost, Reed and Dew each take 0.4 seconds less to gather on wet flowers. Extra stacks do not shorten the time further.'],
    ['Bucket Brigade','Line','Honeycomb','Pail','Mason','When Second Scoop fills a load, Mason’s next hive delivery carries 25 extra nectar. Store up to two deliveries.'],
    ['Stained Glass','Triangle','Crystal','Mosaic','Ribbon','When Color Match collects a second color, the next tool cut within 5 seconds gathers 12% more white nectar. Store one cut at a time.']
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
  return {bees, tokens, recipes, tags};
})();
