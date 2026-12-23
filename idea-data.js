// Standalone design proposals. Nothing in this file is an obtainable bee or item.
const beeIdeas = (() => {
  // Name, activity, chance, attempt interval, cooldown, effect.
  const token = (name, activity, chance, interval, cooldown, effect) =>
    ({name, activity, chance, interval, cooldown, effect});
  const colorBoost = color => token(color + ' Boost', 'Gather', 100/3, 4.5, 4.5,
    'Each stack grants +20% ' + color.toLowerCase() + ' nectar for 20 seconds. All sources share one limit of 10 stacks.');
  const tokens = {
    skipcoal: token('Skipping Coal','Gather',35,5,12,'A coal bounces in the direction you last walked. It lands on the pickup flower, skips one flower between hops and gathers 50%, 100% and 150% of Ember’s Gather on its three landings. The field edge stops it.'),
    bean: token('Beanstalk','Gather',35,5,14,'Plant a bean. After 2 seconds it grows toward your last step in a Y shape. The seed, one flower ahead and the two leaves diagonally beyond it each yield 75% of Sprout’s Gather. The seed flower then regrows 25% of its capacity.'),
    ferry: token('Bubble Ferry','Gather',30,5,16,'A bubble carries your most tired awake teammate to its next flower within 10 seconds. That gather costs no energy. The bubble pops, wetting the flower and its four side neighbors for 8 seconds. One rider at a time.'),
    peace: token('Happy Peace','Combat',28,5.5,16,'Make one nearby mob friendly for 3 seconds. MiniBoss, Boss, Corrupted and AntiControl mobs are immune.'),
    embrace: token('Sweet Embrace','Gather',20,8,65,'Gain ×1.75 nectar of every color and +40% Loot Luck for 12 + 2 × bee level seconds. A second hug refreshes the timer without stacking.'),
    relay: token('Quickstep Relay','Both',30,5,15,'Quick flies at ×1.5 speed for 5 seconds, then dashes to three allies. Each gets ×1.25 speed for 5 seconds.'),
    dash: token('Dash','Gather',30,5,15,'Quick races to your oldest loose pickup within 18 studs. It gathers 65% of Gather from up to six flowers along the route and brings back that pickup if linkable. With no pickup it runs to you.'),
    downpour: token('Cloudburst','Gather',25,6,18,'A cloud pours on a 3 × 3 patch for three beats, one second apart. Each beat takes 30% of Gather from each flower, then wets it for 8 seconds. A watered flower also regrows 10% of its capacity per beat.'),
    citrus: token('Citrus Peel','Combat',25,6,18,'Hit one enemy for 10 + 10 × bee level damage. You lose 10 HP and your tool has a 50% chance to miss for 5 seconds.'),
    purple: colorBoost('Purple'),
    zest: token('Zest','Both',30,5,16,'Roll a lime toward the closest mob, or forward along your last cut. It squeezes up to six flowers for 80% of Gather each. On contact deal 200% of Attack. If Citrus Peel is active, clear its miss chance.'),
    honey: token('Honey','Gather + idle',25,60,120,'Receive a small random amount of honey, scaled by Honey From Tokens.'),
    boulder: token('Boulder Roll','Both',25,6,18,'Roll a stone through the next five flowers toward an enemy or along your last cut. Take 80% of Gather from each, then hit the first mob for 200% of Attack plus 40% of Attack per harvested flower.'),
    oyster: token('Open Oyster','Gather',30,6,18,'Two shell halves open on either side of the pickup. Walk through one within 6 seconds to sweep its three flowers for 125% of Gather each. Cross the center into the other half in time to harvest that row too.'),
    crescent: token('Crescent Sweep','Both',30,6,18,'A silver crescent sweeps the five flowers ahead of you in a half ring. Each yields 90% of Gather. The blade hits each mob it passes once for 180% of Attack.'),
    moonbeam: token('Moonbeam','Gather',25,6,24,'A moon follows you for 8 seconds. Each second its beam moves to the fullest unlit flower within two tiles and gathers 85% of Gather. A lit tile stays silver until the beam fades.'),
    snowflake: token('Snowflake','Gather',18,8,25,'Increase the capacity of a 3 × 3 flower patch to ×1.25 for 25 seconds.'),
    prism: token('Prism','Gather',25,7,30,'A glass prism grows on the pickup flower for 15 seconds. Hit its base with your tool three times to shatter it. Only the break grants ×1.5 white nectar, +25% critical power and ×1.2 bee speed for 20 seconds. One prism per player. Breaking another refreshes the buffs.'),
    shard: token('Crystal Shard','Gather',35,5,12,'Launch a shard toward your prism or, without one, along your last cut. Take 75% of Gather from up to six flowers in its path. A direct hit counts as one strike on the prism.'),
    night: token('Night Mark','Both',30,6,45,'Only drops at night. Stand inside its 10-stud circle for ×2 nectar, ×1.5 bee damage, +50% critical power and +30% player speed. Lasts 20 seconds or until dawn. A new circle replaces the old one. It never stacks or joins other marks. Unclaimed drops vanish at dawn.'),
    evil: token('Evil Mark','Combat',50,3,50,'A 7-stud combat mark lasts 5 seconds. While inside, gain +25% bee damage per connected Evil Mark.'),
    circuit: token('Honey Circuit','Both',25,6,18,'Gain +5% Honey From Tokens and +10% nectar for 20 seconds.'),
    hex: token('Comb Press','Gather',30,6,20,'Leave a wax cell for 8 seconds. Step back onto it to convert 25% of the nectar in your bag to honey, capped at 150% of Convert. Unclaimed cells expire without spending nectar.'),
    chain: token('Guiding Chain','Both',30,5,7,'Collect nearby linkable tokens while gathering or fighting. Skip other links and chains.'),
    crimson: token('Crimson Burst','Gather',22,6.5,18,'Burst on the nearest red flower, gathering twice the usual blast there and one blast on each of up to ten nearby flowers. A blast takes 75% of Gather + 100% of Attack. Red flowers yield 50% more. Without red, center on the pickup.'),
    symphony: token('Symphony','Both',100/3,15,45,'Gain +3 percentage points of critical chance and +33% critical power for 45 seconds.'),
    breaker: token('Breaking Wave','Gather',25,6,22,'Face a lane to send a wave three flowers wide and five rows long. Each flower yields 60% of Gather and stays wet for 8 seconds. A field edge stops the wave.'),
    foam: token('Sea Foam','Gather',35,5,14,'Up to five wet flowers near you grow foam bubbles for 8 seconds. Step on one to pop it for 120% of Gather from its flower. Without wet flowers, foam forms on the pickup flower.'),
    ebb: token('Ebb Tide','Gather',25,6,20,'Pull foam back to your feet. Pop up to five bubbles at their normal yield. Gather 60% of Gather from each distinct flower crossed on the way back, up to eight flowers. With no foam, draw from the four side neighbors.'),
    wishstar: token('Wishing Star','Both',25,6,22,'Place a star above your last cut. After 3 seconds it falls, taking 90% of Gather from a 3 × 3 patch and hitting each mob there for 250% of Attack.'),
    orbit: token('Orbit','Both',30,6,20,'Three little stars circle you for 8 seconds. Each bursts on first contact with a mob for 160% of Attack. At expiry each unused star takes 110% of Gather from a different nearby flower.'),
    twinkle: token('Twinkle','Gather',35,5,15,'Light the five points of a star around you for 8 seconds. Walking through a point gathers 90% of Gather there. Touch three to draw the remaining points to you and harvest them too.'),
    snowstorm: token('Snowstorm','Gather',40,7,28,'For 12 seconds the storm freezes fresh flowers within 16 studs every second. Start at two per second. At −100°, −300°, −500° and −1,000°, freeze four, six, eight and twelve respectively. No water needed.'),
    comet: token('Ice Comet','Gather',35,5,18,'Freeze up to five flowers and gather a burst scaled by 1 + 10% × bee level. At −500° or colder a crystal appears. At −1,000° two can appear. Approach within 3.75 studs in 18 seconds to burst each one, freezing and gathering one tile or a 3 × 3 patch at −1,000°.'),
    cold: token('Cold Storage','Gather',50,5,12,'Keep one bag space free for 1 second, 2 seconds at −500° or 3 at −1,000°. After instant conversion, convert only overflow at 25% strength. At −1,000° also gain +10% Ice Nectar.'),
    wind: token('Polar Wind','Gather',60,3,6,'Cool down by 10 degrees plus one per level, or two per level from level 10.'),
    charm1: token('Charm I','Both + idle',100/9,5,60,'Gain +50% nectar from the current field in a matching color for 30 seconds.'),
    charm2: token('Charm II','Both + idle',100/9,5,60,'Create a two-tile aura with a +3% field multiplier for 45 seconds.'),
    charm3: token('Charm III','Both + idle',100/9,5,60,'Gain one random Charm III stat effect.'),
    heartlink: token('Heart Link','Both + idle',14,8,75,'Link two active bees for 8 seconds. The next ability from each linked bee has +25% potency.'),
    bell: token('Christmas Bell','Gather',50,7,65,'Cross the bell in the middle of the field 25 times for a permanent Eternal Echo.'),
    carol: token('Carol','Gather',40,6,18,'One random bee instantly releases one available gathering token.'),
    resonance: token('Golden Resonance','Gather',35,6,22,'Three waves gather up to 25 flowers each. They pulse 0.55 seconds apart and reach 4, 8 and 12 studs. Each wave is stronger. Changing fields stops the waves.'),
    wish: token('Christmas Wish','Gather',30,10,55,'Gain one random change to new bombs or marks for 45 seconds.'),
    // Only the corresponding Ascended bee adds these rolls to its kit.
    brick: token('Wax Brick','Gather',35,5,20,'Mason flies home with 25% of the nectar in your bag, capped at 100% of its Convert. Each consecutive full Mason gather raises that cap by 25% of Convert, up to 200% before the Rank 1 combo. Dispatching a brick or taking a partial gather resets the streak.'),
    kite: token('Paper Kite','Gather',30,6,22,'A kite hangs above the drop for 8 seconds. Cut a flower to reel it in. Each flower along the string yields 70% of Gather, up to 6 flowers plus one at levels 3 and 6.'),
    thermos: token('Thermos','Gather',30,6,26,'Bring the flask home within 25 seconds. The first hive delivery fills it with steam. The first cut back in the field splits 60% of Kettle’s Convert equally among nine flowers in a 3 × 3 square. A Kettle Call whistle also wets those flowers for 12 seconds. One flask at a time.'),
    burrow: token('Buried Acorn','Combat',35,5,16,'Plant a nut underfoot for 8 seconds. A tiny tree sprouts beneath the first enemy to cross it and deals twice Acorn’s damage. Its branches catch up to two other enemies within 6 studs for one hit each.'),
    bobbin: token('Spool of Thread','Gather',30,6,22,'Stitch together your next two tool cuts within 8 seconds. Walk across the thread once in the next 6 seconds to reel in up to three eligible drops within 5 studs of it. They land at your feet with their remaining time.'),
    bellflower: token('Bellflower','Gather',25,6,26,'Plant a bell for 12 seconds. The first three different Gatherer species to finish a gather within 8 studs each ring it once. Ring one takes 100% of Orchid’s Gather from the center. Ring two takes 40% per flower in the inner ring of eight. Ring three takes 20% per flower in the outer ring of sixteen.'),
    // Shared jobs from the existing roster use familiar names. Amounts below are gallery proposals.
    bomb: token('Nectar Bomb','Gather',25,4,8,'Burst on pickup. Each of the eight neighbors yields 75% of Gather + 100% of Attack as nectar. The center yields twice that amount.'),
    flame: token('Ember Spark','Gather',30,5,14,'Light the center and four side neighbors. Each burning flower yields 20% of Gather every second for 6 seconds, plus one second at levels 3 and 6. Keep up to three patches. Overlaps tick once.'),
    water: token('Watering Can','Gather',25,6,30,'Water a random 3 × 3 patch in your field for 120 seconds. Double its capacity without instantly filling it. Another watering refreshes the timer.'),
    freeze: token('Ice Bomb','Gather',35,6,14,'Freeze wet flowers in a 3 × 3 square for 5 seconds (15 at Christmas). Empty a frozen flower to shatter it, gathering 25% of the caster’s Gather from each side neighbor. A shatter cannot start another shatter.'),
    rays: token('Six Rays','Gather',20,7,20,'Send six rays from the drop. Each takes 50% of Gather from one flower. They hit the flowers east and west of the drop and all four diagonal neighbors.'),
    lightning: token('Lightning','Gather',20,6,18,'Zap strikes 7 random flowers across the current field, plus 1 per bee level. No flower is hit twice. Each yields 25% of Gather. Blue flowers yield 50% more. Skip empty tiles and stop when no targets remain.'),
    mark: token('Nectar Mark','Gather',25,5,20,'Draw a circle with a 7-stud radius for 5 seconds. Stand inside to gain +25% nectar per connected mark, up to 5 stacks.'),
    luck: token('Beginner’s Luck','Both',22,7,22,'Roll one surprise for 20 seconds. Gain +10% honey from tokens, nectar or conversion, or +5 percentage points of critical chance. All four are equally likely.'),
    petals: token('Petal Pop','Gather',40,4,10,'Pop the center and four diagonal flowers. Each yields 65% of Gather. The four flowers directly beside the drop stay untouched.'),
    bubble: token('Pop Bubble','Gather',40,4,10,'The center yields 85% of Gather and the four side neighbors yield 50% each. Wet those five flowers for 8 seconds.'),
    rake: token('Garden Rake','Gather',35,5,12,'Your next tool cut within 6 seconds pulls a row of five flowers toward you. Take 75% of Gather per flower, perpendicular to your last movement.'),
    cut: token('Reap','Gather',35,5,15,'Sweep the eight flowers around the drop for 55% of Gather each. Leave the middle flower standing for a full gather.'),
    zip: token('Zip Stitch','Gather',35,5,15,'Walk away from the drop. Zipper follows for 6 seconds, collecting 65% of Gather on each of the first eight different flowers you cross.'),
    spill: token('Bucket Tip','Gather',30,6,18,'Tip a pail over a 2 × 3 strip ahead of you. Each flower yields 35% of Gather + 5% of Convert as nectar. Leave the strip wet for 12 seconds.'),
    surf: token('Skip Strike','Combat',40,4,12,'Bounce a stone off the current enemy for one basic hit. It skips to up to two different enemies within 8 studs, dealing half a hit to each.'),
    skewer: token('Pepper Skewer','Combat',35,5,14,'Throw a hot skewer through the target for one hit and strike the first mob up to 8 studs behind it for a second hit.'),
    riposte: token('Parry','Combat',35,5,14,'Catch the next melee attack aimed at you within 4 seconds. Block one hit and strike the attacker for twice the defending bee’s damage. One parry can be ready at a time.'),
    carry: token('Handcart','Gather',30,5,18,'Return to the hive within 25 seconds. Before the usual deliveries, the casting bee immediately unloads 100% of its Convert from the bag. One cart per bee.'),
    post: token('Special Delivery','Both',30,6,18,'Send Courier to fetch your farthest eligible bee drop within 35 studs. Courier brings it back for pickup at your feet, preserving its remaining lifetime during flight. Cannot move drops that require manual pickup.'),
    mend: token('Safety Pin','Both',30,6,20,'Pin your next fading gathering token in place for 6 seconds just before it expires. The pin waits 12 seconds for a drop and cannot save one that has already been pinned.'),
    butter: token('Butter Trail','Combat',35,5,16,'Leave a buttery trail on your next 10 studs of movement within 5 seconds. The first three ordinary enemies that cross it slip for 1 second and take one Toast hit each. Bosses only take the hit.'),
    blanket: token('Patchwork Quilt','Both',25,7,24,'Walk over two different types of bee drop within 8 seconds to stitch a blanket. It catches up to three other fading drops within 12 studs and lays them at your feet with 5 seconds left. Each drop can be caught only once.'),
    tumble: token('Oops!','Gather',35,5,14,'Step on the pot to aim it along your last step, or forward if still. Collect 80% of Noob’s Gather per flower in a line of three. After 5 seconds an untouched pot breaks for 80% of Gather on the center alone.'),
    picnic: token('Picnic Basket','Gather',25,7,28,'Stay within 8 studs of the basket. For 12 seconds the first four different teammates to gather nearby each take 100% of their own Gather from one adjacent flower and recover 5% of their own max energy.'),
    lanternfly: token('Firefly','Gather',30,6,18,'Follow a firefly to the richest flower within 3 tiles. Reach it in 6 seconds to gather 150% of Gather there and 60% per side neighbor. Ties favor the nearest flower.'),
    mitt: token('Mitten Punch','Combat',40,4,12,'Punch the current enemy for one basic hit. If it is winding up a melee attack, interrupt that swing. An enemy can lose only one swing every 8 seconds. Bosses keep their swing.'),
    acorn: token('Acorn Drop','Combat',35,5,14,'Hang an acorn above the target. It falls after 2 seconds for two hits of damage. Land a basic hit on that mob before it falls to crack the shell and scatter three pieces for half a hit each. One piece per nearby enemy within 6 studs.'),
    red: colorBoost('Red'), blue: colorBoost('Blue'), white: colorBoost('White'),
    link: token('Token Link', 'Both', 100/3, 5, 5, 'Collect up to five of your eligible drops at any distance, starting with the closest bee abilities. Links cannot collect one another.'),
    speed: token('Speed Up', 'Both', 100/3, 4.5, 4.5, 'Move 5% faster for 15 seconds. Up to eight stacks.'),
    critical: token('Critical', 'Both', 100/3, 4.5, 4.5, 'Gain 2.5 percentage points of critical chance for 45 seconds. Up to eight stacks.'),
    sting: token('Sharp Sting', 'Combat', 40, 4, 10, 'This bee’s next hit within 6 seconds deals 50% more damage. One charge.'),
    guard: token('Shell Up', 'Combat', 35, 5, 15, 'Take 20% less damage from the next damage source within 5 seconds. One shield per player.'),
    throw: token('Pebble Throw', 'Combat', 35, 5, 14, 'Throw a pebble at the current enemy for Pebble’s Attack × (3 × bee level). Only Ascended Pebble drops it.'),
    pepper: token('Pepper Reinforcement', 'Both', 30, 6, 20, 'Give every red bee in your hive +1 damage for 15 seconds. Another pickup refreshes the timer.'),
    convert: token('Converting Boost', 'Gather', 100/3, 5, 9, 'Each stack grants ×1.10 conversion at the hive for 60 seconds. Up to five stacks, each with its own timer. Multiply active stacks together.'),
    // Future mob effect resistance should reduce or prevent the stun separately from bomb damage.
    fuse: token('Short Fuse', 'Combat', 30, 6, 16, 'Stick a bomb to the current mob. After 2 seconds it explodes for (2 × Match’s Attack) + min(20, 10 + Match’s max energy ÷ 10). The bomb expires if its target dies.'),
    pincer: token('Crosscut', 'Combat', 35, 5, 16, 'Mantis jumps onto a random awake, unpaired ally. For up to 12 seconds they fly stacked. On each of the ally’s attacks, both hit once at their own damage. After three successful paired attacks, Mantis bites the ally, drains its energy to zero and gives you +15% tool nectar for 20 seconds. The pair separates if combat ends. A missed pair doesn’t count.'),
    quill: token('Quill Fan', 'Combat', 30, 5, 18, 'The next time a mob hits you within 5 seconds, strike up to three nearby enemies for 80% of Porcupine’s attack each.'),
    static: token('Tailwind', 'Gather', 30, 6, 18, 'Your next tool cut within 6 seconds sends a gust through four flowers in the direction you walked. Squall takes 50% of Gather from each. The gust stops at the field edge.'),
    lantern: token('Last Light', 'Gather', 25, 6, 24, 'Give the nearest two of your gathering drops with 3 seconds or less left another 3 seconds. A drop can be lit only once.'),
    ribbon: token('Finish Line', 'Gather', 30, 6, 20, 'Cross the ribbon between this drop and your last cut within 6 seconds. Each of your next three tool cuts within 10 seconds also takes 70% of Ribbon’s Gather from each of two flowers beside the cut.'),
    lullaby: token('Power Nap', 'Gather', 25, 8, 26, 'Shorten the remaining rest of the two most tired sleeping bees by 4 seconds. Each sleeper can benefit once per rest.'),
    pact: token('Ember Pact', 'Combat', 30, 6, 24, 'Demon spends 3 energy to deal double damage on its next two hits within 8 seconds. It needs at least 5 energy to cover the pact and both hits.'),
    rain: token('Pocket Shower', 'Gather', 30, 6, 24, 'Your next three cuts within 9 seconds each wet one flower for 15 seconds. Leave them for Frost or harvest them yourself.'),
    siren: token('Refrain', 'Both', 30, 6, 22, 'Pick up three different bee tokens in 10 seconds. The third note restores 10% of each recipient’s maximum energy to your three most tired awake bees. Links count once. Linked drops add no notes.'),
    caramel: token('Soft Caramel', 'Gather', 25, 6, 22, 'Reach your hive within 15 seconds. The casting bee carries 40% more nectar on its next two conversion trips, using only what is in the bag.'),
    eclipse: token('Totality', 'Combat', 25, 7, 28, 'Mark one enemy for 6 seconds. The first three different Damage species to hit it each deal 40% extra damage on that hit.'),
    jaw: token('Whale Fall', 'Gather', 30, 6, 24, 'Return within 25 seconds with a bag at least 75% full. Whale Fall takes 300% of Leviathan’s Convert from the bag. The next three other bees to deliver each take an extra 25% of their own Convert. One surge per return.'),
    clover: token('Lucky Patch', 'Gather', 35, 5, 14, 'Mark the four flowers directly above, below, left and right of the drop for 8 seconds. Cutting a mark harvests 80% of Gather there and 40% on the next clockwise mark. Each mark starts one sweep.'),
    drift: token('Seed Drift', 'Gather', 30, 6, 18, 'Plant a seed on your next cut. Move at least 6 studs away and return within 12 seconds to take 100% of Dandelion’s Gather from that flower.'),
    comb: token('Wax Seal', 'Gather', 30, 5, 20, 'Seal your next three full hive deliveries within 30 seconds. Each sends another 50% of the delivering bee’s Convert from the bag into the hive. A partial load keeps its seal.'),
    steam: token('Kettle Call', 'Gather', 30, 6, 24, 'Start conversion within 20 seconds. Every third hive delivery, Kettle whistles and immediately unloads 100% of its Convert from the bag. Up to three whistles this visit.'),
    mender: token('Patch Up', 'Both', 30, 5, 18, 'Restore 12% of the most tired awake bee’s maximum energy. At full energy the patch is wasted.'),
    dusk: token('Dusk Bell', 'Both', 25, 6, 24, 'Ring the bell to call your two farthest awake bees back to your next flower. At dusk or night, your next pickup within 8 seconds also brings your closest fading drop to your feet.'),
    garland: token('Garland', 'Gather', 30, 6, 24, 'For 12 seconds, the first three different Gatherer species to finish a full gather each add a petal. At three petals, their next gathers within 8 seconds take half the usual time. Each bee gets one faster gather. A partial set expires without a bonus.'),
    scoop: token('Second Scoop', 'Gather', 35, 5, 18, 'For the next 15 seconds, Pail can finish two partial loads from a second flower. Each time, take only the missing nectar from the richest adjacent flower. A full load spends no charge.'),
    mosaic: token('Color Match', 'Gather', 30, 6, 22, 'Your next tool cut within 6 seconds picks a flower color. For 15 seconds, each of Mosaic’s next three gathers on that color takes 35% of Gather from one adjacent flower of a different color. No neighbor means no extra nectar.')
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
    ['Bubble Chain', 'When Dew rolls Blue Boost, it has a 10% chance to drop three Blue Boost tokens instead of one. Collect all three to send a bubble rolling ahead. It wets the next five flowers and collects 50% of Dew’s Gather from each.'], 'Two bright water drops and a ripple smile.');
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
    ['Take My Place', 'After Crosscut’s third paired hit, the bite still drains the partner to zero and gives you the harvest buff. Mantis carries it home. On its return, Mantis makes one gather worth 100% of the partner’s Gather.'], 'Folded green scythes with sharp inner edges.');
  bee('Porcupine','Rare','Damage','Colorless','Guard',[9,4,85,5,11,46,4.2],'quill guard bomb',
    'Wants a hug. Offers a very detailed safety briefing first.',
    'Stand inside a pack to trigger the quills. In a field, use Nectar Bomb to clear a square.',
    ['Pin Cushion', 'Quill Fan leaves one quill in each mob it hits for 6 seconds. The next basic hit by any of your bees on a pinned mob pulls the quill through it, striking the first enemy up to 8 studs behind it for one Porcupine hit.'], 'Banded quill eyes and a worried little frown.');
  bee('Squall','Rare','Gatherer','Blue','Scout',[17,3.5,72,5,15,34,1.8],'static lightning speed',
    'Races the wind to the end of the field and always demands a head start.',
    'Sweep ahead with Tailwind. Lightning reaches the flowers you left behind.',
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
    ['Sleepwalking', 'The first sleeper touched by Power Nap dreams of the field. Its shadow makes one gather at the last flower you cut while the real bee keeps sleeping. Once per nap, using its own level-adjusted Gather.'], 'Two lavender sleeping moons and a tiny yawn.');

  bee('Demon','Epic','Damage','Red','Duelist',[10,4,95,5,14,34,5.4],'pact flame skewer red crimson',
    'Collects scary titles. Secretly warms cold tea for the nursery.',
    'Spend energy on two heavy hits. Line up a skewer in combat, or leave flames gathering in the field.',
    ['Playing with Fire', 'Land both Ember Pact hits on the same enemy to set it alight for 4 seconds. The first three different flowers it walks over each yield 50% of Demon’s Gather + 100% of its Attack as nectar. If it stays still, the last flame deals one Demon hit instead.'], 'Curved ivory horns, golden eyes and two fangs.');
  bee('Nimbus','Epic','Gatherer','Blue','Bloom',[27,4,130,5,12,42,2.2],'lightning rain freeze blue',
    'Finds the driest flower in a field and gives it a private rainstorm.',
    'Wet a patch, freeze it, then use Lightning to empty frozen flowers. A dry patch still gives a normal strike.',
    ['Storm Cloud', 'The third Pocket Shower cut leaves a cloud over a 3 × 3 patch for 8 seconds. Cut under the cloud to freeze its wet flowers and call Lightning. Its first strike lands on the cut if there is nectar left. The strike can shatter the ice. One strike per cloud.'], 'A white cloud, dangling lightning and a laughing face.');
  bee('Siren','Epic','Support','Blue','Relay',[9,4,108,5,14,39,2.1],'siren dusk speed symphony',
    'Sings two notes, then waits for someone else to finish the tune.',
    'Call your bees back, then collect different drops by hand to keep them awake. Repeating one drop never completes the tune.',
    ['Encore', 'Finish Refrain to record the last eligible harvest among its three notes. Your next tool cut within 6 seconds plays its pattern again at the new flower. It remembers Nectar Bomb, Petal Pop, Pop Bubble, Six Rays or Reap. Use the original caster’s stats, without its Rank or Ascended extras. One replay per song.'], 'Coral shell eyes with pearl centers and a singing mouth.');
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
    ['Last Ember', 'On Ember Spark’s last tick, fire jumps to the four diagonal flowers. Take 60% of Gather from each, then the embers go out.'], 'Orange rosette eyes with amber centers.');
  bee('Mason','Regular','Converter','Colorless','Keeper',[5,5,94,4,10,41,0.9],'',
    'Stacks wax blocks by size and sleeps on the smallest one.',
    'Steady hive work with no pickup to chase. Small field loads make it a poor first gatherer.',
    ['Wax Brick', 'Press 25% of your bag’s nectar into a brick. Each consecutive full gather raises the cap from 100% toward 200% of Mason’s Convert. Mason flies it home alone.', 'brick'], 'Two little terracotta brick walls and a level mouth.');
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
    ['Second Harvest', 'Reap leaves a stalk in the center for 6 seconds. Take a full gather there with any bee to swing a second, wider ring. The 16 outer flowers each yield 20% of Gather.'], 'Two curved silver blades with amber handles.');
  bee('Zipper','Epic','Gatherer','Colorless','Scout',[15,2,68,5,17,28,1.5],'zip speed',
    'Draws a zigzag between the flowers and calls it a shortcut.',
    'Sew a trail through eight flowers. Short, quick gathers suit picked-over fields but burn through energy quickly.',
    ['Zip It Up', 'Cross your own Zip Stitch trail after visiting at least four different flowers. The loop zips shut, collecting 65% of Gather per flower inside it, up to eight, nearest first. One loop per stitch.'], 'Two bright zipper pulls with interlocking silver teeth.');
  bee('Orchid','Legendary','Gatherer','Red','Bloom',[35,3.5,110,5,12,39,2.5],'cut garland flame petals red',
    'Saves a place in every garland for the very first flower it ever visited.',
    'Complete a garland with two other species. Reap an outer ring and keep the center full. Place fire away from the flowers you want for Garland.',
    ['Bellflower', 'Plant a flower three different Gatherer species can ring together. Each ring harvests a wider circle. The same full gathers can also weave Garland.', 'bellflower'], 'Violet orchid eyes with golden throats and a crown of three petals.');
  bee('Reed','Uncommon','Gatherer','Blue','Scout',[13,3,44,5,14,32,1],'rake blue',
    'Plays a tune on a hollow stem. Dew knows the second verse.',
    'Rake a short row across your path. Pair with Dew for wet blue flowers.',
    ['Irrigation', 'If Garden Rake crosses a wet flower, water runs along the row. The rake also harvests 45% of Gather per flower in the parallel row one tile farther ahead. Both rows stay wet for 8 seconds.'], 'Two green reeds with golden seed heads above a ripple smile.');
  bee('Pail','Epic','Gatherer','Red','Keeper',[32,4.5,90,5,10,47,1.9],'spill scoop water',
    'Draws a tiny fill line inside every bucket. Goes back for the last drop.',
    'Tip a bucket over the next two rows. Save a full neighbor so Second Scoop can top up a partial gather.',
    ['Splash Back', 'Bucket Tip leaves a puddle in each of the six tiles it hits. Step in any one within 8 seconds to flip the bucket once. It takes 40% of Gather per flower in a fresh 2 × 3 strip facing the way you step.'], 'Two red pails with silver handles and a glint of honey.');
  bee('Mosaic','Legendary','Gatherer','Colorless','Bloom',[24,2.5,98,5,14,33,2.4],'mosaic rays mark white',
    'Arranges petals into stained glass. Always leaves one piece for a friend.',
    'Pick a color by cutting, then cast Six Rays at the edge of two colors. A single-color field wastes the extra draw.',
    ['Looking Glass', 'After Color Match takes nectar from a second color, store its color for 10 seconds. Center Six Rays on that color to split its rays and also take 50% of Gather from each of the three middle flowers. One reflection per match.'], 'Faceted red, white and blue tile eyes under a tiny glass crest.');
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

  // Returning species keep their original stat lines. Kits below are wiki proposals.
  const debutCount=bees.length;
  bee('Ember','Regular','Gatherer','Red','Bloom',[11,4,70,4,12,40,1.5],'skipcoal',
    'Keeps one coal warm all winter so the first spring picnic can start on time.',
    'Turn down a long row just before pickup. The last bounce gathers three times as much as the first.',
    ['Flying Sparks','On the third landing the coal splits sideways. Each spark harvests the flower beside the landing for 50% of Gather. A short throw loses the split.'],'Brown flames with bright yellow cores.');
  bee('Sprout','Regular','Gatherer','Colorless','Bloom',[12,4,65,4,11,40,1.1],'bean',
    'Grew two leaves before it grew wings. Still waters them every morning.',
    'Face into the patch so both leaves have room. Save the seed flower for your next tool cut.',
    ['Twin Roots','While the bean is growing, cut its seed flower with your tool. Two roots reach sideways from the seed at harvest, each taking 75% of Gather and restoring 25% of that flower’s capacity. Once per bean.'],'Two dark leaves with tiny veins.');
  bee('Bubble','Regular','Support','Blue','Bloom',[10,4,80,4,12,40,1.2],'ferry',
    'Has been holding the same perfect bubble since breakfast.',
    'Let Bubble keep a tired gatherer working. Frost can freeze the wet landing patch.',
    ['Round Trip','The bubble left after a successful ride picks up a different tired teammate within 6 seconds. Its next gather gets the same free ride and wet landing. The second bubble always pops.'],'Round glassy eyes and a tiny surprised mouth.');
  bee('Happy','Uncommon','Support','Colorless','Guard',[12,4,50,5,12,40,1.5],'peace embrace mend',
    'Saves the last warm seat for whoever arrives late.',
    'Let Happy Peace turn a fight around. Keep Sweet Embrace for a big harvest or the moment a mob drops loot.',
    ['Group Hug','If a befriended mob is nearby when you pick up Sweet Embrace, it stays friendly through the hug and guards you. Only the first hug can extend its friendship.'],'Laughing mouth under two closed arcs.');
  bee('Quick','Uncommon','Support','Colorless','Scout',[8,4,40,4,15,40,1.1],'relay dash speed',
    'Gets to the finish line early enough to hold the ribbon.',
    'Leave a pickup at the far edge of a row. Dash will bring it back and cut a lane on the way.',
    ['Return Leg','Dash turns around and follows you home along a fresh lane. It may bring back one more linkable pickup and gathers only from flowers missed on the way out.'],'Tapered racing eyes.',{passive:['Flying Start','After a relay, Quick gains +20% flight speed until its next gather.']});
  bee('Rain','Uncommon','Gatherer','Blue','Bloom',[11,4,75,4,12,40,1.1],'water downpour rain',
    'Taps on the hive roof at bedtime. Knows exactly when to stop.',
    'Overlap Cloudburst with Watering Can, then leave a trail of wet flowers for Frost.',
    ['Drifting Shower','Walk out of Cloudburst after the first beat. Its remaining beats follow you, carrying the watering effect to newly covered tiles for 8 seconds.'],'Blue drops with violet tips.',{passive:['After Rain','Every third wet flower Rain gathers from sends a drop to the driest adjacent flower, restoring 25% of its capacity. Drops cannot trigger more drops.']});
  bee('Sour','Rare','Damage','Colorless','Duelist',[15,4,100,5,13,40,2],'citrus purple zest',
    'Insists the lemon is sweet. Its face tells a different story.',
    'Use Zest just after Citrus Peel to clear your tool penalty. The health cost stays.',
    ['Double Squeeze','A lime that clears the miss penalty splits in two on impact. Each half seeks a different nearby mob for 100% of Attack or squeezes one purple flower for 100% of Gather.'],'Pinched lime eyes and a wiggly mouth.');
  bee('Candy','Uncommon','Converter','Colorless','Keeper',[16,4,125,4,13,40,2],'caramel honey speed',
    'Always has one more wrapped sweet tucked behind a wing.',
    'Pick up Soft Caramel on the way home and spend Speed Up getting there before it sets.',
    ['Toffee Parcel','Collect Honey while Soft Caramel is soft to wrap one boosted load. Candy delivers it directly from your bag and leaves the second trip for your return. One parcel per caramel.'],'Pink and cream peppermint spirals.');
  bee('Terra','Rare','Damage','Colorless','Guard',[18,4,135,5,11,40,3],'boulder bomb mark',
    'Polishes pebbles until it can see the whole hive in them.',
    'Line up a boulder through a patch of flowers before it reaches a mob. Drop a bomb inside a mark for a second harvest.',
    ['Fault Line','Roll a boulder through a Nectar Mark to crack its path for 8 seconds. Your next Nectar Bomb also bursts on the last cracked tile. Overlapping tiles pay once.'],'Olive and amber stone eyes.');
  bee('Pearl','Epic','Gatherer','Colorless','Keeper',[16,4,190,4,12,40,2.2],'oyster white critical',
    'Adopts grains of sand and gives each a name.',
    'Run across both halves of Open Oyster. Use the middle crossing to line up your next white harvest.',
    ['Mother of Pearl','Complete both halves to leave a pearl in the center for 8 seconds. Pick it up to close the shell and gather 150% of Gather from each of the three middle flowers.'],'Opal teardrops.',{passive:['Lustre','Each critical gather by Pearl stores one layer of nacre, up to three. When a shell opens, spend all layers. Each lets one depleted shell flower regrow 30% capacity before the sweep.']});
  bee('Lunar','Legendary','Gatherer','Colorless','Scout',[18,4,145,5,12,40,3.2],'crescent moonbeam lullaby',
    'Counts the blankets in the hive twice before it goes out to watch the moon.',
    'Move the beam along a fresh row. Wait for a full moon, then sweep back over the silver tiles.',
    ['Eclipse Walk','A full circle leaves a second moon at the cast point for 8 seconds. Walk back into it to replay the sweep around your new position. Each flower can pay once across the two circles.'],'Two violet crescents facing the same way.',{passive:['Wax and Wane','Each new flower lit by Moonbeam fills a quarter of the moon. At full moon, the next Crescent Sweep spends all four quarters to harvest the eight surrounding flowers in a complete ring. It works by day too.']});
  bee('Frost','Epic','Gatherer','Blue','Bloom',[22,4,170,5,12,40,4.2],'snowflake blue bubble freeze',
    'Hangs snowflakes in the windows and starts again when the sun comes out.',
    'Wet a patch with Pop Bubble, freeze it and empty the center to shatter the ice.',
    ['Permafrost','Preserve a patch and gather a burst of blue nectar from it.'],'Blue snowflakes on pale blue.',{signature:[16,25,100]});
  bee('Storm','Epic','Damage','Blue','Scout',[24,4,150,5,14,40,5.2],'lightning critical',
    'Travels under one very small cloud. It rumbles whenever Storm laughs.',
    'Zap can reach the far side of the field. Keep a few blue patches full between strikes.',
    ['Conductor','Each critical Zap strike arcs to the nearest untouched flower for 50% of the original strike. One jump per critical hit. Arcs cannot jump again.'],'Twin yellow lightning bolts under a white cloud.');
  bee('Crystal','Legendary','Gatherer','Colorless','Bloom',[21,4,190,5,13,40,4.5],'prism shard rays critical',
    'Holds little pieces of sunlight up to the window to see which one fits.',
    'Stand by the glass and strike its base, or line up a Crystal Shard from across the field. The buffs arrive when it breaks.',
    ['Kaleidoscope','Breaking a prism casts Six Rays from its base. The first ray to harvest a flower of a new color branches once into its two side neighbors at 50% of Gather each. No flower pays twice.'],'Blue and violet crystal eyes.');
  bee('Shadow','Mythic','Support','Colorless','Relay',[19,4,165,5,14,40,5.5],'night evil mark link',
    'Waits at the edge of the lantern light to walk the last bee home.',
    'By day, connect regular marks and collect drops with Token Link. After dark, choose where to stand for the four Night Mark bonuses.',
    ['Moving Midnight','The first Token Link you collect while inside Night Mark lets you carry the circle for 5 seconds. It settles where you stop. The original timer and dawn cutoff still apply.'],'Mirrored glossy violet crescents.',{odds:'Standard Jel proposal · P(Mythic) = P(Legendary) ÷ 150. At 0.1% Legendary, that is about 0.000667% or 1 in 150,000 per roll. Take this share from Regular. Shadow is the only proposed Mythic.'});
  bee('Honeycomb','Epic','Converter','Colorless','Relay',[18,4,230,4,12,40,3.8],'circuit hex chain',
    'Knows all six neighbors by the sound of their front doors.',
    'Give Honeycomb a busy central cell. Pick up the wax from Comb Press before it cools.',
    ['Wax Post','Guiding Chain can claim an active wax cell from anywhere in the field. It then picks up nearby loose tokens around the cell too. One extra sweep per press.'],'A pair of golden honey hexagons.',{passive:['Next Door','Each occupied hive cell touching Honeycomb adds 15% of its Convert to the Comb Press limit. Six neighbors raise the cap from 150% to 240%. Empty cells and the outer wall give nothing.']});
  bee('Tsunami','Legendary','Gatherer','Blue','Scout',[16,3,200,5,14,40,3],'breaker foam ebb',
    'Builds sandcastles at low tide and waves goodbye to every single one.',
    'Aim Breaking Wave along the longest lane. Leave the bubbles out and walk sideways before you call them back with Ebb Tide.',
    ['Rip Current','Step through three foam bubbles yourself in one cast to turn the next Breaking Wave around at the field edge or fifth row. The return takes 40% of Gather per wet flower and brings back loose foam.'],'Cresting wave above two foam-tipped curls and a white splash.');
  bee('Sparkle','Legendary','Damage','Red','Duelist',[20,4,300,8,14,40,6],'wishstar orbit twinkle',
    'Stays up to count shooting stars. Always loses count at the brightest one.',
    'Mark a mob’s path with Wishing Star. Move in close to spend Orbit, or let the stars land in the flowers.',
    ['Constellation','Finish a Twinkle pattern before Wishing Star lands to connect the points to the impact. Each mob crossed by a line takes 150% of Attack once, even where lines cross.'],'Long golden four-point stars.',{passive:['Stars · Coming soon','Proposed interaction once Stars arrive. Earning a Star banks one extra satellite for the next Orbit, up to three. Orbit spends the satellites without consuming your Stars. No effect before that system opens.']});
  bee('Blizzard','Legendary','Gatherer','Blue','Bloom',[25,3,235,5,14,40,5],'snowstorm comet cold wind',
    'Every winter it brings a snow globe home. Nobody has ever seen it shake one.',
    'Cool the field with Polar Wind, lead the storm through fresh rows and save Ice Comet for the frozen patch.',
    ['Winter storm kit','Keep the four winter tokens. No extra Ascended signature.'],'Blue snowflakes on ice white.',{passive:['Below Zero','For every full 100 degrees below zero, Blizzard gains +10% gather amount, −2% of its base gather time and +0.1 damage. At −1,000° that gives double gather in 80% of the time and +1 damage.'],fixed:true});
  bee('Charm','Special','Support','Colorless','Relay',[12,4,110,5,12,40,3],'charm1 charm2 charm3 heartlink',
    'Keeps a tiny portrait of every friend inside its locket.',
    'Stay near Kindred Heart and time the linked pair’s next abilities together.',
    ['Kindred Heart','Create a supportive mark that rewards staying near it.'],'Golden filigree, rose eyes and jeweled hearts.',{fixed:true});
  bee('Bellkeeper','Special','Support','Colorless','Keeper',[25,3,275,4,15,40,5],'bell carol resonance wish',
    'Listens for the very last echo before it rings the bell again.',
    'Cross the bell in the middle of the field. Let Golden Resonance clear the flowers around it.',
    ['Winter bell kit','Keep the four winter tokens. No extra Ascended signature.'],'Two purple notes and a smile on mint green.',{fixed:true});
  bees.slice(debutCount).forEach(b=>b.returning=true);

  // A single optional starter path. Never add these seven stages to the hatch pool.
  // Design examples. An ingredient and a task preview each promotion. No prices or inventory writes.
  const promotions = [
    null,
    ['Treat','Let Noob finish 10 gathers.'],
    ['Sun Seed','Open 10 hive cells and complete 5 hive deliveries with Noob.'],
    ['Pollen Puff','Open 15 cells and gather from red, blue and white flowers with Noob.'],
    ['Pins','Open 25 cells and tip the pot across three flowers with nectar five times.'],
    ['Moon Pebble','Open 30 cells and tip the pot inside your own Nectar Mark three times.'],
    ['Melon + Treat','Open 35 cells and bring home a full bag from each of three different fields with Noob.']
  ];
  const noob = [
    ['Regular','First day','Waves at every flower. Waits for it to wave back.',
      'A tiny smile and two straight eyes.',[8,4,50,5,10,30,1],[],
      'Choose Noob for one starting slot. It can gather, convert and hit. No tokens or passive yet.'],
    ['Uncommon','Butterfingers','Wanted to wear a hat. Found a honey pot.',
      'A crooked pot with a little spill.',[11,4,70,5,11,35,1.4],['tumble'],
      'Steer the falling pot by walking in the direction you want it to tip.'],
    ['Rare','Almost got it','Finally got the pot on straight. Still waters the weeds.',
      'The familiar tall eyes and wide smile under a level pot.',[15,4,100,5,11,40,2],['tumble','luck','mark','water'],
      'A current Rare Noob can join here. Place a Nectar Mark, then tip the pot inside it.'],
    ['Epic','Trick shot','Learned to catch the pot on the first bounce. Usually.',
      'A folded paper crown and a strip of tape on one cheek.',[20,4,150,5,12,44,2.6],['tumble','bomb','luck','mark','water'],
      'Drop a Nectar Bomb in the middle of a full patch.'],
    ['Legendary','Pot luck','Patches up its paper crown after every rainy day.',
      'A hand-stitched blue and gold crown and a cheek star.',[25,3.5,210,5,13,48,3.2],['tumble','bomb','luck','mark','water'],
      'A full three-flower tip now bounces at the last flower and takes 40% of Gather from each side of the line.'],
    ['Mythic','Midnight snack','Promised to stay up until the picnic. Made a nightcap just in case.',
      'A violet nightcap with a gold star and a crescent on one cheek.',[25,3.5,225,5,13.5,51,3.4],['tumble','bomb','luck','mark','water'],
      'A full tip that starts inside your mark also wets the last flower for 8 seconds. No Mythic roll needed.'],
    ['Special','Saved you a seat','Brought enough sandwiches for the entire hive. Even the bees that used to laugh at the pot.',
      'A homemade star crown, a raised eyebrow and a fluffy collar.',[26,3.5,240,5,14,55,3.5],['picnic','tumble','bomb','luck','mark','water'],
      'Keep the sideways bounce and the wet landing. Unpack a picnic so four friends can take a second bite.']
  // Keep the original Special art ID stable. Stage order comes from this array.
  ].map(([rarity,title,character,look,stats,drops,lesson],i)=>({id:'noob'+[0,1,2,3,4,6,5][i],name:'Noob Bee',rarity,title,character,look,stats,drops,lesson,partnerRank:i+1,promotion:promotions[i]}));
  // Lucky Mistake changes Oops! without using another saved ability slot.
  const luckyMistake = {ascName:'Lucky Mistake', ascended:'Leave the Oops! pot alone for 5 seconds. When the pot breaks, it still takes 80% of Noob’s Gather from the center, then randomly triggers Petal Pop, Pop Bubble or Nectar Mark there. Each has a one-in-three chance. Tip it yourself to keep the straight harvest instead.'};
  // Candidate alternatives for discussion, with a single place in the hive for either version.
  const replacements = {
    demon:['Epic Bee I','Crimson Burst joins Demon’s heavy attacks.'],
    nimbus:['Epic Bee II','Turn a blue rhythm into a wet, freeze and shatter sequence.'],
    mosaic:['Epic Bee III','Keep the white stack and mark, then move the two-color puzzle up to Legendary.'],
    siren:['Music Bee','Siren keeps Symphony and adds a pickup melody.'],
  };
  const order = ['Regular','Uncommon','Rare','Epic','Legendary','Mythic','Special'];
  bees.sort((a,b)=>order.indexOf(a.rarity)-order.indexOf(b.rarity));

  // Three named cells. Noob slots use the minimum rarity table below.
  const recipes = [
    ['First Watch','Line','Noob','Barb','Whistle','Barb attacks 15% faster. Whistle gains 5 energy and Noob gains 10 energy.'],
    ['Red Bed','Triangle','Noob','Poppy','Pepper','Each Red Boost stack grants +21% red nectar instead of +20%. Three stacks give +63% and ten give +210%.'],
    ['Stone Wall','Line','Terra','Pebble','Buckler','Bonus: Terra, Pebble and Buckler Bees need 15% less time to rest at the hive.'],
    ['Pond Race','Triangle','Bubble','Dew','Skipper','Each active Speed Up stack grants +2% blue nectar. Eight stacks give +16%, or +18% with nine.'],
    ['Express Mail','Line','Quick','Courier','Thimble','Passives of Quick, Courier and Thimble Bees become 5% stronger. Multiply the bonus portion by 1.05. This grants no new passive to a bee without one.'],
    ['Quick Draw','Triangle','Ember','Match','Fencer','For Ember, Match and Fencer, each hit on the same enemy reduces that bee’s hit interval by 5%, up to 25%. Switching enemies or leaving combat resets the streak.'],
    ['Briar Patch','Triangle','Fencer','Mantis','Porcupine','All your bees gain +5% attack while you stand in a Nectar Mark.'],
    ['Weather Station','Line','Storm','Squall','Nimbus','During rain, Squall gathers 15% more with each Tailwind flower.'],
    ['Night Lights','Triangle','Lunar','Lantern','Drowsy','The three members fly 15% faster at night.'],
    ['Gift Box','Line','Noob','Ribbon','Taffy','Noob and Taffy convert 12% more per trip.'],
    ['Black Sun','Triangle','Shadow','Demon','Eclipse','Demon gains 5 energy. Shadow and Eclipse gain 8% attack.'],
    ['Reef Patrol','Line','Frost','Siren','Leviathan','When Refrain completes, Leviathan has 10 extra seconds to bring Whale Fall home. One extension per surge.'],
    ['Seed Exchange','Triangle','Sprout','Clover','Marigold','Clover’s marks also let Marigold collect 15% more nectar on a marked flower.'],
    ['Kiln Crew','Line','Honeycomb','Wax','Mason','Mason finishes its next full load 15% faster after Wax Seal ends.'],
    ['Harbor Lights','Triangle','Rain','Beacon','Drowsy','Patch Up restores another 5% of the recipient’s maximum energy during rain.'],
    ['Tea Break','Line','Candy','Kettle','Vesper','The first Kettle Call whistle after Dusk Bell also wakes the teammate with the shortest nap left.'],
    ['Fair Wind','Triangle','Poppy','Dandelion','Squall','Tailwind crossing a Seed Drift flower lets Dandelion collect the seed from up to 3 studs away.'],
    ['First Cut','Line','Sprout','Sickle','Marigold','When Sickle takes a full load, the next gather by each of Sprout and Marigold within 8 seconds takes 25% more nectar. One stored bonus per bee.'],
    ['Quiet Hour','Triangle','Quick','Zipper','Drowsy','A Power Nap that reaches Zipper shortens its rest by an extra 3 seconds. Quick and Drowsy each gain 4 energy.'],
    ['Petal Parade','Triangle','Dandelion','Orchid','Poppy','A full gather from this Dandelion Bee can supply one petal to Garland and earn the faster gather. Poppy and Orchid each gain 5 energy.'],
    ['Pond Song','Line','Rain','Reed','Dew','During Blue Boost, Reed and Dew each take 0.4 seconds less to gather on wet flowers. Extra stacks do not shorten the time further.'],
    ['Bucket Brigade','Line','Honeycomb','Pail','Mason','When Second Scoop fills a load, Mason’s next hive delivery carries an extra 25% of Mason’s Convert. Store up to two deliveries.'],
    ['Stained Glass','Triangle','Crystal','Mosaic','Ribbon','When Color Match collects a second color, the next tool cut within 5 seconds gathers 12% more white nectar. Store one cut at a time.'],
    ['Winter Stash','Triangle','Terra','Mitt','Acorn','After a clean Mitten Punch, the next acorn dropped within 8 seconds lands already cracked.'],
    ['Mending Basket','Line','Honeycomb','Button','Thimble','When Button brings a cart home, Thimble takes one extra half-load from the bag. Once per visit.'],
    ['Breakfast Club','Triangle','Happy','Toast','Kettle','The first Kettle whistle of the visit restores 8% of maximum energy to each of Happy, Toast and Kettle.'],
    ['Tucked In','Triangle','Lunar','Quilt','Drowsy','A finished blanket also shortens the longest remaining nap by 3 seconds. Once per blanket.'],
    ['Puddle Jump','Triangle','Rain','Dew','Frost','A bubble popped on a watered flower freezes its center for 5 seconds. Once per Pop Bubble.'],
    ['Rock Candy','Line','Terra','Candy','Sour','A boulder that hits a mob during Citrus Peel cracks a sweet. Pick it up within 6 seconds to recover half the HP spent. One sweet per peel.'],
    ['Shell Beach','Line','Tsunami','Pearl','Dew','A returning Ebb Tide that crosses an open shell gathers the untouched half. It can complete the shell only once.'],
    ['Star Chart','Triangle','Sparkle','Storm','Lunar','A Zap that hits a silver tile lights the nearest unlit Twinkle point for free. One point per Zap.'],
    ['Deep Freeze','Line','Frost','Blizzard','Rain','Cloudburst on a frozen flower preserves the ice through one shatter. A flower can be preserved once per freeze.'],
    ['Glassworks','Triangle','Crystal','Ember','Mosaic','A Skipping Coal landing at the base of a prism counts as one hit. Only one coal can score a hit per prism.'],
    ['Midnight Carol','Triangle','Shadow','Bellkeeper','Siren','If Carol releases a token inside Night Mark, collect it to send Golden Resonance’s first wave across the circle. Once per Carol.'],
    ['Wax Seal','Line','Honeycomb','Courier','Quick','Dash can deliver a wax cell before it cools. If it does, Quickstep Relay starts on the return trip. Once per press.'],
    ['Sunroom','Triangle','Sprout','Happy','Poppy','During Sweet Embrace, the first Petal Pop restores the same five flowers by 25% of capacity after gathering.'],
    ['Night Shift','Line','Lunar','Pearl','Shadow','A Moonbeam that lights the center of an open shell earns a second quarter for Lunar’s moon. Once per shell.'],
    ['Kitchen Band','Triangle','Candy','Toast','Siren','While Symphony is playing, picking up Honey wraps a Soft Caramel for the walk home. A second wrapper refreshes the timer.'],
    ['First Snow','Line','Noob','Blizzard','Bellkeeper','After Carol releases a token, Noob places a Snowflake on its last gathered flower. Once per Carol, only in the same field.'],
    ['Bean Pot','Triangle','Noob','Sprout','Ember','Noob plants a bean in its pot on the first flower Skipping Coal jumps over. A Beanstalk grows there along the throw at 50% of Sprout’s normal yield. Once per coal.'],
    ['Night Bus','Line','Noob','Bubble','Quick','Complete a three-flower pot tip that starts inside your Nectar Mark. Quick calls a free Bubble Ferry for the most tired awake teammate. If a ride is underway, restore 10% of that rider’s maximum energy instead. Once per pot.'],
    ['Extra Chair','Triangle','Noob','Happy','Candy','A full Picnic Basket sets a fifth place. The fifth different teammate to gather beside it takes the usual second bite and brings Honey to the table. One Honey per basket, with a shared 120-second cooldown.']
  ];
  // Key old recipes by stable source ID and new ones by title. Existing Rare Noobs
  // retain all six of their named formations. A rarer starter inherits every prior slot.
  const noobUnlocks = {
    Regular:['First Watch','FoundingCrew','FirstHarvest','FirstTurn','GardenPath'],
    Uncommon:['Red Bed','FirstFlight','PantryShelves','GardenRow','MorningShift','Bean Pot'],
    Rare:['RainCheck','RoundTrip','WarmUp','TeamLunch','BrightIdea','DrumCircle'],
    Epic:['FieldPals','ChalkLine','CornerBooth','WingPop','StoneGuard','Weave','SproutFork'],
    Legendary:['SupplyChain','Gift Box','OreDividend','StoneSteps','SeedVault','FruitStand','SecondWind'],
    Mythic:['OldRoots','WorkSong','SeedDrill','Night Bus'],
    Special:['Nursery','DeepRoots','First Snow','Extra Chair','HeartOfSpring']
  };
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
  // Preview only. Match BeeData for base stats. Each ability uses one scaled stat snapshot.
  const rounding = n=>Math.round((n+1e-10)*100)/100;
  const levelChoices = level=>[2,3,4,6].filter(n=>level>=n).length;
  function trainingBonuses({level,training}) {
    const steps=levelChoices(level);
    const picks=training<0?0:Math.min(steps,training);
    return {gather:1+picks*.05,rate:training<0?1:1+(steps-picks)/100};
  }
  function durations(token,setup,bee) {
    const rate=bee?.partnerRank?1:trainingBonuses(setup).rate;
    return [rounding(token.interval/rate),rounding(token.cooldown/rate)];
  }
  function projection(bee,{level,training,rank,match}) {
    const [baseG,gs,baseC,cs,flight,energy,baseA,hit]=bee.stats;
    // The partner's current rank supplies the complete stat line, including energy.
    // Never stack normal levels, training picks or a normal rank-token combo on top.
    const partnerRank=bee.partnerRank;
    const steps=partnerRank?0:level-1;
    const choices=partnerRank?{gather:1,rate:1}:trainingBonuses({level,training});
    const factor=1+steps/10;
    const scaled=n=>rounding(n*factor);
    const affinity={Regular:10,Uncommon:20,Rare:30,Epic:40,Legendary:50,Mythic:60,Special:bee.id==='noob5'?60:10}[bee.rarity];
    const speed=scaled(flight);
    const A=scaled(baseA), C=scaled(baseC), E=energy+steps;
    const G=scaled(baseG)*choices.gather;
    const color=match?1+affinity/100:1;
    const role=bee.role||'Support';
    const charged=!partnerRank && !bee.fixed && rank && level>=5;
    // One proposed charge from a rank-token pickup. Never multiply a whole cast twice.
    const extraGather=charged && role==='Gatherer' ? .15*G:0;
    const extraLoad=charged && role==='Converter' ? .5*C:0;
    const ticks=6+Math.floor((steps+1)/3);
    const time=hit??rounding(3*Math.max(.55,Math.min(1.6,12/speed)));
    return {G,C,A,E,speed,gs,cs,time,rate:choices.rate,affinity,color,level:partnerRank?null:level,partnerRank,role,charged,extraGather,extraLoad,ticks,
      gather:G*color,drain:baseG*choices.gather,
      tile:amount=>(amount+extraGather)*color,
      brick:(bag,streak)=>Math.min(bag,Math.round(Math.min(bag*.25,C*(1+Math.min(4,streak)*.25)+extraLoad)))
    };
  }
  // Each pair gives a normal tile and an Ascended extension. Collect the rank bonus once per distinct flower.
  function footprint(id, p, dx, dy, elapsed, upgraded) {
    const x=Math.abs(dx),y=Math.abs(dy);
    const {G,A,ticks}=p;
    const d=Math.max(x,y);
    let main=0, extra=0;
    switch(id){
      case 'skipcoal':
        if(!y && (dx===0||dx===2||dx===4)) main=(.5+dx/4)*G;
        if(upgraded && dx===4 && y===1) extra=.5*G;
        break;
      case 'bean':
        if((!y && (dx===0||dx===1)) || (dx===2 && y===1)) main=.75*G;
        if(upgraded && dx===0 && y===1) extra=.75*G;
        break;
      case 'bomb': if(d<=1) main=(.75*G+A)*(d===0?2:1);break;
      case 'flame':
        if(x+y<=1) main=.20*G*elapsed;
        if(upgraded && elapsed===ticks && x===1 && y===1) extra=.60*G;
        break;
      case 'petals': if(d<=1 && x===y) main=.65*G;break;
      case 'bubble': if(x+y<=1) main=(d===0 ? .85 : .50)*G;break;
      case 'cut':
        if(d===1) main=.55*G;
        if(upgraded && d===2) extra=.20*G;
        break;
      case 'rays':
        if(x===1 && y<=1) main=.50*G;
        if(upgraded && !x && y<=1) extra=.50*G;
        break;
    }
    return {value:main+extra>0?p.tile(main+extra):0,extra:extra>0};
  }
  const patterns={bomb:'match',flame:'marigold',petals:'poppy',bubble:'dew',cut:'sickle',rays:'mosaic',skipcoal:'ember',bean:'sprout'};
  function fieldCast(id,p,origin=12,elapsed=p.ticks,upgraded=false) {
    let total=0, touched=0;
    const tiles=Array.from({length:25},(_,i)=>{
      const x=i%5-origin%5;
      const y=Math.floor(i/5)-Math.floor(origin/5);
      const tile=footprint(id,p,x,y,elapsed,upgraded);
      if(tile.value>0){touched++;total+=tile.value;}
      return tile;
    });
    return {tiles,touched,total:rounding(total)};
  }
  // Separate candidates for review. They do not enter the normal drop lists or alter saved kits.
  const harvestIdeas = {
    moonmoth:{
      ...token('Moon Moth','Gather',20,8,90,'Gain ×1.75 Tool Nectar. Each swing picks three extra flowers at random around your tool’s pattern. All the flowers in that swing get the multiplier.'),
      owner:'lunar', theme:'Tool nectar', slot:'Add a fourth drop',
      tip:'Try a smaller tool. Adding the same three flowers makes a bigger difference when your swing starts small.',
      detail:'Suggested duration is 8 + level seconds. Start with the tool’s real pattern, rotated to face the swing. Sample distinct, nonempty flowers touching it, including diagonals. Stay in the same field segment. Take fewer if the edge is bare. Each extra flower uses one ordinary tool hit and cannot trigger another swing.'
    },
    jackpot:{
      ...token('Lucky Break','Gather',22,7,70,'Multiply all fresh nectar by 1.25 + 0.05 × level for 10 + 0.5 × level seconds. Ascended Clover makes the bonus 50% stronger and the buff 25% shorter.'),
      owner:'clover', theme:'All nectar', slot:'Add a second drop',
      tip:'Collect it just before a big harvest. Ascended Clover packs the extra nectar into a shorter window.',
      detail:'Ascension scales the part above ×1. Multiply (0.25 + 0.05 × level) by 1.5, then add 1. Multiply the original time by 0.75. The boost applies to tool, bee and ability harvests of every color. Converting stored nectar gets no bonus.'
    },
    teatime:{
      ...token('Tea Time','Gather',25,6,45,'Three teapots appear at random places in the field. Collect all three to give every bee Additional Convert Amount for 45 seconds. At level 1 that’s +12 per load. It takes about 3.17 million personal Convert to reach +275.'),
      owner:'kettle', theme:'Hive conversion', slot:'Add a fourth drop',
      tip:'Pick up the last pot just before flying home. A bee keeps the larger load if Tea Time ends on the way to its cell.',
      detail:'Put each pot on a different reachable tile. Collect them by hand in any order. Leave the field before the third and the set clears. C is Kettle’s own Convert before shared bonuses. Up to 228 Convert, the bonus is 12 × (C ÷ 152)^(2/3). Above 228, multiply the unrounded bonus at 228 by (C ÷ 228)^0.30. It first reaches the +275 cap at 3,165,623 whole Convert. The larger numbers in the selector illustrate future progression. Add the result to every bee’s load, including Kettle’s, before Convert Rate and Convert Rate At Hive. Round the final load once and cap it at the nectar left in the bag. Spin time stays the same.'
    },
    snowball:{
      ...token('Snowball Run','Gather',30,6,28,'A snowball rolls across the field for 3 + 0.2 × level seconds. It grows as it gathers, and larger snowballs take more nectar. Ice Nectar grows it three times as fast. After 1.5 seconds total in fire, it melts.'),
      owner:'frost', theme:'Moving harvest', slot:'Add a fifth drop',
      tip:'An intact snowball gathers eight more flowers. Melting ends the run with one Vaporise burst instead and grants Melted Winter, +5% Ice Nectar for 10 seconds.',
      detail:'Suggested tuning uses one fresh flower every 0.2s. Each gives 25% of Frost’s Gather × size. Size starts at ×1 and rises by 0.2 per Gather collected before bonuses, up to ×3. Count frozen nectar three times for growth only. An intact finish takes 50% of Gather × size from each of eight fresh neighbors. A melt uses one roll hit × (7 + remaining water seconds ÷ 15) and applies Vaporise Nectar once. The sample uses a dry finish. The ball keeps its earlier harvest either way.'
    },
    wishfan:{
      ...token('Make a Wish','Gather',35,5,20,'Scatter eight seeds on random flowers. Each flower pays ×(5 + 0.1 × level) on its next successful harvest. A tool, a bee or even a bomb can use the seed.'),
      owner:'dandelion', theme:'Single-use flowers', slot:'Try in place of Petal Pop',
      tip:'Aim a bomb at a cluster of seeds. Only the marked flowers pay extra. Blast the same spot again to see what’s left.',
      detail:'Choose distinct flowers in the field. One seed per flower. Multiply that flower’s normal payout once and leave the physical drain unchanged. An empty hit leaves the seed in place. The first successful hit spends it, even in a multi-hit ability. Unused seeds clear when you leave or scatter a new set.'
    }
  };

  // These small maps illustrate one field segment. Limit candidates before sampling.
  function scatterFlowers(available,count,pattern=null,random=Math.random){
    const choices=[...new Set(available)].filter(i=>!pattern || (!pattern.includes(i) &&
      pattern.some(j=>Math.abs(i%5-j%5)<=1 && Math.abs(Math.floor(i/5)-Math.floor(j/5))<=1)));
    const picked=[];
    while(choices.length && picked.length<count) {
      picked.push(choices.splice(Math.floor(random()*choices.length),1)[0]);
    }
    return picked;
  }

  // G is already leveled. Only the unboosted roll feeds growth. Fire intervals
  // may be separated. End at the threshold before paying a simultaneous tick.
  function snowballRun(p,{ice=false,fire=[]}){
    const duration=3000+200*p.level;
    let contact=0,elapsed=duration,covered=0;
    for(const [from,end] of [...fire].sort((a,b)=>a[0]-b[0])){
      const start=Math.max(from,covered);
      const time=Math.max(0,Math.min(end,duration)-start);
      covered=Math.max(covered,end);
      if(contact+time>=1500){
        elapsed=start+1500-contact;
        contact=1500;
        break;
      }
      contact+=time;
    }
    const melted=contact===1500;
    let size=1,rolled=0;
    const steps=[];
    for(let ms=200;ms<=elapsed && (!melted || ms<elapsed);ms+=200){
      const hit=p.G*.25*size;
      rolled+=p.tile(hit);
      size=Math.min(3,size+.2*(hit/p.G)*(ice?3:1));
      steps.push(size);
    }
    const finish=melted?p.tile(.25*p.G*size*7):8*p.tile(.5*p.G*size);
    return {duration:duration/1000,elapsed:elapsed/1000,contact:contact/1000,melted,size,steps,rolled,finish,total:rolled+finish};
  }

  function harvestResult(id,p,state={}){
    const L=p.level;
    switch(id){
      case 'moonmoth':{
        const flowers=state.pattern.length+state.extra.length;
        return {duration:8+L,flowers,tool:1.75,equivalent:flowers*1.75};
      }
      case 'jackpot':{
        const bonus=(.25+.05*L)*(state.ascended?1.5:1);
        return {multiplier:1+bonus,duration:(10+.5*L)*(state.ascended ? .75 : 1)};
      }
      case 'teatime':{
        const count=new Set(state.collected).size;
        // Keep the original curve through level 6. Only later personal Convert grows more slowly.
        const C=p.C;
        const early=12*(Math.min(C,228)/152)**(2/3);
        const bonus=Math.min(275,early*(Math.max(C,228)/228)**.30);
        const amount=count===3?bonus:0;
        return {count,bonus,amount,duration:count===3?45:0,load:C=>Math.round(C+amount)};
      }
      case 'snowball':return snowballRun(p,state);
      case 'wishfan':{
        const multiplier=5+.1*L;
        const hits=[...new Set(state.patch)];
        const used=state.base>0?hits.filter(i=>state.seeds.includes(i)):[];
        const perSeed=state.base*multiplier;
        const total=(hits.length-used.length)*state.base+used.length*perSeed;
        return {multiplier,perSeed,total,used,remaining:state.seeds.filter(i=>!used.includes(i))};
      }
    }
  }
  return {harvestIdeas,scatterFlowers,harvestResult,projection,durations,levelChoices,fieldCast,patterns,noobUnlocks,bees, tokens, recipes, tags, noob, luckyMistake, replacements};
})();
