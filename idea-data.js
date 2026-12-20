// Standalone design proposals. Nothing in this file is an obtainable bee or item.
const beeIdeas = (() => {
  // Name, activity, chance, attempt interval, cooldown, effect.
  const token = (name, activity, chance, interval, cooldown, effect) =>
    ({name, activity, chance, interval, cooldown, effect});
  const colorBoost = color => token(color + ' Boost', 'Gather', 100/3, 4.5, 4.5,
    'Gain 20% more ' + color.toLowerCase() + ' nectar for 20 seconds. All bees with this boost add to the same stack, up to 10.');
  const tokens = {
    red: colorBoost('Red'), blue: colorBoost('Blue'), white: colorBoost('White'),
    link: token('Token Link', 'Both', 100/3, 5, 5, 'Collect all your linkable bee drops at any distance. Links cannot collect one another. An extra Link helps only if more drops appear.'),
    speed: token('Speed Up', 'Both', 100/3, 4.5, 4.5, 'Move 5% faster for 15 seconds. Up to eight stacks.'),
    critical: token('Critical', 'Both', 100/3, 4.5, 4.5, 'Gain 2.5 percentage points of critical chance for 45 seconds. Up to eight stacks.'),
    sting: token('Sharp Sting', 'Combat', 40, 4, 10, 'This bee’s next hit within 6 seconds deals 50% more damage. One charge.'),
    guard: token('Shell Up', 'Combat', 35, 5, 15, 'Take 20% less damage from the next mob hit within 6 seconds. One shield per player.'),
    fuse: token('Short Fuse', 'Combat', 30, 6, 16, 'Stick a spark to the current enemy. Two seconds later it deals twice Match’s attack if that enemy is still alive.'),
    pincer: token('Crosscut', 'Combat', 35, 5, 16, 'If another bee hits the same enemy in the next 3 seconds, Mantis immediately cuts again for one normal hit.'),
    quill: token('Quill Fan', 'Combat', 30, 5, 18, 'The next time a mob hits you within 5 seconds, strike up to three nearby enemies for 80% of Porcupine’s attack each.'),
    static: token('Static Arc', 'Combat', 30, 6, 16, 'Squall’s next hit within 6 seconds jumps once to a second enemy within 10 studs for 70% damage.'),
    lantern: token('Last Light', 'Gather', 25, 6, 24, 'Give the nearest two of your gathering drops with 3 seconds or less left another 3 seconds. A drop can be lit only once.'),
    ribbon: token('Finish Line', 'Gather', 30, 6, 20, 'Cross the ribbon between this drop and your last cut within 6 seconds. Your next three tool cuts within 10 seconds gather 15% more nectar.'),
    lullaby: token('Power Nap', 'Gather', 25, 8, 26, 'Shorten the remaining rest of the two most tired sleeping bees by 4 seconds. Each sleeper can benefit once per rest.'),
    pact: token('Ember Pact', 'Combat', 30, 6, 24, 'Demon spends 3 energy to deal double damage on its next two hits within 8 seconds. It needs at least 5 energy to cover the pact and both hits.'),
    rain: token('Pocket Shower', 'Gather', 30, 6, 24, 'Your next three cuts within 9 seconds each wet one flower for 15 seconds. Leave them for Frost or harvest them yourself.'),
    siren: token('Undertow', 'Combat', 30, 6, 22, 'Pull up to three ordinary enemies 4 studs toward your target. Each pulled enemy takes one Siren hit. Bosses resist the pull.'),
    caramel: token('Soft Caramel', 'Gather', 25, 6, 22, 'Reach your hive within 15 seconds. Taffy carries 40% more nectar on its next two conversion trips, using only what is in the bag.'),
    eclipse: token('Totality', 'Combat', 25, 7, 28, 'Mark one enemy for 6 seconds. The first three different Damage bees to hit it each deal 40% extra damage on that hit.'),
    jaw: token('Deep Bite', 'Combat', 30, 6, 24, 'Leviathan must land three hits on one target in 10 seconds. The third deals double damage, or triple if the enemy is below 25% health.')
  };

  // Base gather amount / seconds, convert amount / seconds, speed, energy, attack.
  const bees = [];
  function bee(name, rarity, role, color, trait, stats, drops, character, use, ascended, look) {
    bees.push({id:name.toLowerCase(), name:name+' Bee', rarity, role, color, trait, stats,
      drops:drops ? drops.split(' ') : [], character, use, ascended, look});
  }

  bee('Barb','Regular','Damage','Red','Duelist',[6,4,45,5,12,36,2.2],'sting',
    'Picks fights with its own reflection. Still waiting for a rematch.',
    'A cheap first fighter. Save its one hard hit for a sturdy target.',
    'Sharp Sting lasts 3 seconds longer.', 'Slanted brows and a single striped spike.');
  bee('Poppy','Regular','Gatherer','Red','Bloom',[10,4,55,5,11,38,0.8],'red',
    'Keeps a spare poppy behind one antenna in case a friend forgets theirs.',
    'A single red boost. Take it to red fields and let other bees do the fighting.',
    'This bee gathers 12% more from red flowers.', 'A scarlet poppy, seed freckles and a tiny smile.');
  bee('Pebble','Regular','Damage','Colorless','Guard',[6,5,50,5,10,44,2.5],'',
    'Sleeps in the gravel. Sometimes the gravel snores back.',
    'Slow, sturdy basic hits. No token to chase, even in a long fight.',
    'Gains 6 maximum energy.', 'Stone plates, a chipped brow and a stubborn frown.');
  bee('Whistle','Regular','Support','Colorless','Relay',[6,4,45,5,12,40,1.5],'link',
    'Calls everyone in for dinner, including bees that have already eaten.',
    'An early way to collect loose drops. Its own gathering is weak.',
    'Gains 2 flight speed.', 'Round cheeks and a brass whistle beak.');
  bee('Dew','Regular','Gatherer','Blue','Bloom',[10,4,55,5,11,38,0.8],'blue',
    'Practices holding a single drop on its head all the way home.',
    'One blue boost. Makes a blue patch worth staying on for a few more cuts.',
    'This bee gathers 12% more from blue flowers.', 'A balanced water drop and two wide eyes.');
  bee('Buckler','Regular','Damage','Blue','Guard',[6,5,45,5,11,40,2.3],'guard',
    'Wears the lid of a tiny pot. Refuses to say where the pot went.',
    'Stand close and absorb a hit. Less useful if you can stay out of reach.',
    'Shell Up blocks 30% instead of 20%.', 'A riveted lid and a steel blue chin guard.');

  bee('Match','Uncommon','Damage','Red','Duelist',[7,4,60,5,12,36,3],'fuse',
    'Counts down from three. Usually starts at two.',
    'Plant one delayed hit. Short-lived targets can waste the spark.',
    'Short Fuse detonates after 1 second.', 'A glowing match tip and a sideways grin.');
  bee('Skipper','Uncommon','Damage','Blue','Scout',[7,4,55,5,15,34,2.4],'speed',
    'Races ripples across the pond and disputes every photo finish.',
    'Chase quick targets. The bee attacks often but tires early.',
    'Gains 5 maximum energy.', 'A tilted sailor cap and a racing stripe.');
  bee('Pepper','Uncommon','Damage','Red','Duelist',[8,4,60,5,12,40,3.1],'red',
    'Insists it is perfectly mild. Sneezes sparks when anyone agrees.',
    'Shares Poppy’s boost outside battle. It hits harder but gathers less per trip.',
    'First hit of each fight deals 30% extra damage.', 'A curled green stem and a pair of hot cheeks.');
  bee('Courier','Uncommon','Support','Blue','Relay',[7,4,70,4,15,36,1.2],'link',
    'Delivers every letter on time. Occasionally delivers the mailbox too.',
    'The same Link as Whistle on a fast converter. Give it a short route home.',
    'Carries 15 more nectar per hive trip.', 'A winged envelope and a navy mail cap.');
  bee('Thimble','Uncommon','Converter','Colorless','Keeper',[7,4,115,4,11,44,1.2],'white',
    'Saves drops of nectar in a silver thimble and never spills a stitch.',
    'A dependable unload after a white field. Keep it away from long fights.',
    'Its first full conversion trip takes 1 second less.', 'A dimpled silver cap with a pink thread loop.');
  bee('Fencer','Uncommon','Damage','Colorless','Duelist',[7,4,55,5,13,38,2.6],'critical',
    'Bows to every opponent, even a mushroom.',
    'A steady single-target attacker that supplies critical chance to the hive.',
    'This bee gains 15% critical power.', 'A fencing mask and a needle tipped with gold.');

  bee('Mantis','Rare','Damage','Colorless','Duelist',[9,4,80,5,14,39,3.8],'pincer',
    'Waits motionless for the perfect opening. Sneezes just before it arrives.',
    'Send a quick ally after Mantis. It needs a second bee to complete its cut.',
    'Crosscut waits 5 seconds for a partner.', 'Two leaf blades meet over focused green eyes.');
  bee('Porcupine','Rare','Damage','Colorless','Guard',[9,4,85,5,11,46,4.2],'quill guard',
    'Wants a hug. Offers a very detailed safety briefing first.',
    'Stand inside a pack and time the shield. Safe kiting leaves the quills unused.',
    'Quill Fan can hit a fourth enemy.', 'A fan of banded quills and tiny worried eyes.');
  bee('Squall','Rare','Damage','Blue','Scout',[9,4,70,5,14,36,3.6],'static',
    'Carries a storm cloud smaller than its temper.',
    'Stay near a pair of enemies. The arc has nowhere to go against a lone boss.',
    'Static Arc can jump 14 studs.', 'A slate storm cloud with two dangling bolts.');
  bee('Lantern','Rare','Support','Colorless','Relay',[8,4,85,5,12,42,1.6],'lantern link',
    'Leaves a light on for the very last bee in the field.',
    'Buy time for a long detour while you wait for Link. A tidy field gives Lantern little to do.',
    'Last Light can preserve a third drop.', 'A glowing forehead lamp over sleepy amber eyes.');
  bee('Ribbon','Rare','Support','Colorless','Bloom',[9,4,85,5,13,39,1.5],'ribbon white',
    'Ties bows around every branch it passes. Getting home is easy.',
    'Draw a path through white flowers. Stopping in place wastes Finish Line.',
    'Finish Line covers four tool cuts.', 'Looped silk bow and a little heart-shaped mouth.');
  bee('Drowsy','Rare','Support','Blue','Keeper',[7,5,100,4,10,52,1.2],'lullaby',
    'Can fall asleep halfway through a yawn and finish it tomorrow.',
    'Shorten overlapping rests in a busy hive. A well-rested team needs little help.',
    'Power Nap saves 5 seconds per sleeper.', 'A floppy nightcap, closed lids and a little bubble.');

  bee('Demon','Epic','Damage','Red','Duelist',[10,4,95,5,14,34,5.4],'pact red',
    'Collects scary titles. Secretly warms cold tea for the nursery.',
    'Spend energy for two heavy hits. A long boss fight can leave Demon asleep.',
    'Ember Pact costs 2 energy and requires 4.', 'Curved ivory horns, golden eyes and two fangs.');
  bee('Nimbus','Epic','Gatherer','Blue','Bloom',[20,4,130,5,12,42,2.2],'rain blue',
    'Finds the driest flower in a field and gives it a private rainstorm.',
    'Set up wet flowers for Frost. Its blue boost still helps when no ice bee is nearby.',
    'Pocket Shower wets a fourth flower.', 'A white cloud, dangling lightning and a laughing face.');
  bee('Siren','Epic','Damage','Blue','Guard',[11,4,100,5,13,42,5],'siren guard',
    'Hums a tune that brings every troublemaker a little too close.',
    'Pull ordinary enemies together for an ally’s area hit. Bosses ignore the pull.',
    'Undertow draws enemies 2 studs farther.', 'Coral fins, pearl dots and a singing mouth.');
  bee('Taffy','Epic','Converter','Red','Keeper',[11,4,210,4,12,46,2.3],'caramel speed',
    'Can stretch one sweet across the entire hive. Has never managed to share it.',
    'Take the last drop on your way out. A long walk can cost both boosted trips.',
    'Soft Caramel gives 5 more seconds to reach home.', 'Twisted wrappers and a caramel swirl.');

  bee('Eclipse','Legendary','Damage','Colorless','Relay',[13,4,145,5,14,42,5.8],'eclipse link',
    'Rehearses a grand entrance at noon. Sometimes forgets to turn the sun back on.',
    'Coordinate three different Damage bees on a boss. Extra copies cannot fill all three places.',
    'Totality accepts a fourth distinct Damage species.', 'A dark sun, gold corona and one luminous ring eye.');
  bee('Leviathan','Legendary','Damage','Blue','Duelist',[12,4,140,5,12,48,6.6],'jaw critical',
    'Claims to have swallowed a lake. Still gets seasick in a watering can.',
    'Stay on a single high-health target and time the last bite. A target swap ends the chain.',
    'Deep Bite deals triple damage below 35% health.', 'A dorsal fin, gills and a zigzag row of teeth.');

  // Each proposed recipe has one familiar anchor and two new species.
  const recipes = [
    ['First Watch','Line','Basic','Barb','Whistle','Barb attacks 15% faster. Whistle and Basic each gain 4 energy.'],
    ['Red Bed','Triangle','Basic','Poppy','Pepper','Gain 8% more red nectar during Red Boost. Extra stacks keep the same 8% bonus.'],
    ['Stone Wall','Line','Terra','Pebble','Buckler','The three members take 15% less time to rest.'],
    ['Pond Race','Triangle','Bubble','Dew','Skipper','Gain 6% more blue nectar during Speed Up.'],
    ['Express Mail','Line','Quick','Courier','Thimble','All three members carry 20 extra nectar per hive trip.'],
    ['Quick Draw','Triangle','Ember','Match','Fencer','Match and Fencer gain 10% attack against the same enemy.'],
    ['Briar Patch','Triangle','Rose','Mantis','Porcupine','These three bees gain 10% attack while you stand in a Nectar Mark.'],
    ['Weather Station','Line','Storm','Squall','Nimbus','Squall and Storm deal 12% more damage during rain.'],
    ['Night Shift','Triangle','Lunar','Lantern','Drowsy','The three members fly 15% faster at night.'],
    ['Gift Box','Line','Basic','Ribbon','Taffy','Basic and Taffy convert 12% more per trip.'],
    ['Black Sun','Triangle','Shadow','Demon','Eclipse','Demon gains 5 energy. Shadow and Eclipse gain 8% attack.'],
    ['Reef Patrol','Line','Frost','Siren','Leviathan','These three bees attack 10% faster with two or more enemies nearby.']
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
