/* Auto-generated lightweight data chunk. */
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  root.WikiData = root.WikiData || {};
  Object.assign(root.WikiData, {
  "site": {
    "name": "Dwarf Fortress Wiki",
    "shortName": "Dwarf Fortress Wiki",
    "baseUrl": "https://dwarf-fortress.gamewikihub.com",
    "titleSuffix": "Dwarf Fortress Wiki",
    "defaultDescription": "Plan your first Dwarf Fortress dig, troubleshoot a stalled still and use the steel calculator to work out how much iron and fuel you need.",
    "defaultOgImage": "/assets/images/hero/homepage-hero.svg",
    "lastUpdated": "2026-06-02",
    "buildStatus": "Steam and Classic guidance; verify exact mechanics against your game version."
  },
  "home": {
    "lastUpdated": "2026-12-18",
    "scope": "Fortress mode with standard crops and available ingredients. The example assumes the stacks stay separate and the wine stays in storage.",
    "references": [
      {
        "label": "Still",
        "url": "https://dwarffortresswiki.org/index.php/Still"
      },
      {
        "label": "Brewer",
        "url": "https://dwarffortresswiki.org/index.php/Brewer"
      },
      {
        "label": "Plump helmet",
        "url": "https://dwarffortresswiki.org/index.php/Plump_helmet"
      },
      {
        "label": "Kitchen",
        "url": "https://dwarffortresswiki.org/index.php/Kitchen"
      },
      {
        "label": "Farming",
        "url": "https://dwarffortresswiki.org/index.php/Farming"
      }
    ]
  },
  "sourceRegistry": {
    "bay12": {
      "label": "Bay 12 Games",
      "url": "https://www.bay12games.com/dwarves/",
      "note": "Official Dwarf Fortress source and developer updates."
    },
    "steam": {
      "label": "Dwarf Fortress Steam Page",
      "url": "https://store.steampowered.com/app/975370/Dwarf_Fortress/",
      "note": "Official Steam release and feature overview."
    },
    "communityWiki": {
      "label": "Dwarf Fortress Wiki",
      "url": "https://dwarffortresswiki.org/",
      "note": "Community mechanics reference for systems, items and creatures."
    },
    "dfhack": {
      "label": "DFHack Documentation",
      "url": "https://docs.dfhack.org/",
      "note": "Primary reference for DFHack tools, commands and automation."
    },
    "reddit": {
      "label": "r/dwarffortress Community Discussions",
      "url": "https://www.reddit.com/r/dwarffortress/",
      "note": "Used for recurring beginner questions, common mistakes, and strategy debates. Advice is summarized, not copied."
    },
    "steamDiscussions": {
      "label": "Steam Community Discussions",
      "url": "https://steamcommunity.com/app/975370/discussions/",
      "note": "Used for new-player confusion around the Steam edition UI, early fortress failures, and military setup questions."
    }
  },
  "categories": [
    {
      "id": "beginner-guide",
      "title": "Beginner Guide",
      "icon": "mug",
      "directory": {
        "lead": "Fix a cancelled brewing job in Dwarf Fortress, then follow the beginner guides from embark to a sheltered workshop and a working dormitory.",
        "heading": "Where are you stuck?",
        "tip": "If you already see the wagon, start with the first stair.",
        "body": "At the wagon, try one small project before planning a whole floor. Follow a bed from the workshop to its final position. If the bed never gets made, check the order. If you have a finished bed, go back to the tutorial for placement and the dormitory.",
        "cards": {
          "getting-started": "Still looking at the map? Choose between the tutorial and your own site, then learn how to find the wagon.",
          "first-fortress-tutorial": "At the wagon? Dig a stair, shelter the supplies and set up a dormitory. Follow your first crop through to a drink.",
          "common-beginner-mistakes": "Job cancelled? Check the brewing container, the workshop handling the order and the size of the batch."
        },
        "updated": "2026-12-31"
      },
      "summary": "Steam setup, first fortress tutorials, starter layouts and beginner mistakes."
    },
    {
      "id": "fortress",
      "title": "Fortress",
      "icon": "fortress",
      "directory": {
        "lead": "Trace a stalled job, an unclaimed room or a delay in hospital care before you dig more space.",
        "heading": "A bed is empty. What did you expect to happen?",
        "tip": "A spare bed tells you little about who owns the bedroom.",
        "body": "For a resident who needs a private room, inspect the bedroom assignment. For an injured dwarf waiting outside, check the route to the hospital and look for a rescue job. If the patient is already inside, check for a diagnosis. Each problem calls for a different check before you order another bed.",
        "cards": {
          "bedrooms-happiness": "Check ownership and household assignments before adding another row of bedrooms.",
          "hospitals": "Follow an injured dwarf from rescue to diagnosis. Check the hospital area, beds and access to water.",
          "fortress-design": "Still standing idle? Trace the route from the plant and barrel stockpiles and inspect the workshop links."
        },
        "updated": "2026-12-18"
      },
      "summary": "Bedrooms, taverns, temples, libraries, hospitals, justice, nobility and fortress design."
    },
    {
      "id": "industry",
      "title": "Industry",
      "icon": "anvil",
      "summary": "Farming, brewing, cooking, mining, smithing, soap, glass, cloth, leather and trade.",
      "directory": {
        "lead": "Trace a stalled workshop order back to its last finished ingredient. For steel, start by counting ordinary iron and pig iron separately.",
        "heading": "Do you need another pig iron job?",
        "tip": "For each pig iron bar you make, keep one ordinary iron bar for the steel job.",
        "body": "Suppose you have three ordinary iron bars and one pig iron bar. You want four steel bars. Set aside two ordinary bars for the two steel jobs. Turn only the third into pig iron. You now have two pairs, each worth two steel bars. With a conventional smelter, budget three flux stones and six units of fuel across those three jobs. If all three jobs use magma, you still need three units of fuel for carbon.",
        "cards": {
          "steel-production": "Change the target or enter the pig iron you already have to check the remaining materials.",
          "industry-chains": "If the ingredients look right, check which workshop can take the order and how large a batch it requests.",
          "farming": "Check the season and the planting stock before expanding a plot.",
          "brewing": "Match the stacks of plants to the empty containers available at the still.",
          "cooking": "Review the kitchen settings before committing planting stock to meals."
        },
        "updated": "2026-12-18"
      }
    },
    {
      "id": "military",
      "title": "Military",
      "icon": "shield",
      "summary": "Squads, weapons, armor, defenses, sieges, war animals and megaproject weapons.",
      "directory": {
        "lead": "Test the gate, the barracks and the equipment list separately. A squad at the entrance can hide a gap in the defenses.",
        "heading": "Will the gate actually block the road?",
        "tip": "Clear the bridge before testing the lever. Watch which edge rises into a wall.",
        "body": "Imagine an entrance with solid ground under the whole bridge. A retracting bridge disappears and leaves the road open. Choose a raising bridge with the wall edge across the road. Starting from scratch, reserve three mechanisms for the controls. One builds the lever and two link it to the bridge. Clear the deck before the test because a raising bridge can fling anyone standing on it.",
        "cards": {
          "defenses": "Check the wall position and test the linked lever before relying on the gate.",
          "squad-setup": "If a melee squad stands idle, check its training assignment in the barracks and its orders.",
          "armor": "Open the Equip screen to compare the uniform with what each soldier is actually wearing."
        },
        "updated": "2026-12-18"
      }
    },
    {
      "id": "creatures",
      "title": "Creatures",
      "icon": "dragon",
      "summary": "Civilized races, underground creatures, forgotten beasts, titans, necromancers and werebeasts.",
      "directory": {
        "lead": "Start with the alert and the route into your fortress. A threat under the workshops calls for a different search than one on the surface.",
        "heading": "Which entrance should you check first?",
        "tip": "Look for a line of sight to the remains if the combat log reports a necromancer raising the dead.",
        "body": "Suppose your surface gate is shut but a forgotten beast appears in the caverns. Trace the stairs from the cavern work site back to the dining hall. A closed front gate does nothing for that route. If the beast shoots webs, even a gap it cannot cross may leave your workers exposed. For a titan, start with surface approaches instead.",
        "cards": {
          "necromancers": "If the combat log shows the dead rising, check who can see the bodies before sending more soldiers into the same space."
        },
        "updated": "2026-12-18"
      }
    },
    {
      "id": "world",
      "title": "World",
      "icon": "mountain",
      "summary": "World generation, biomes, caverns, magma, aquifers, weather and climate.",
      "directory": {
        "lead": "Compare aquifer labels before you embark. A site that looks ideal on the surface can put fast-flowing water in the path of your main stairs.",
        "heading": "Light or varied aquifer?",
        "tip": "When a miner strikes damp stone, check for water beside or above the tile before assuming you found an aquifer.",
        "body": "Imagine two sites with the same timber and ores. One shows a light aquifer and the other says varied. Choose the light site if your priority is reaching dry stone quickly. A varied site includes both light and heavy aquifers. The default four-by-four selection covers 16 embark tiles, and the label does not tell you which kind lies under your planned staircase. Even at the light site, try a small shaft first. Work down one level at a time and wall off leaks before opening the next level. Waiting for an aquifer to run dry will leave the miners waiting forever.",
        "cards": {
          "aquifers": "Check what the damp stone warning means before you resume digging.",
          "world-generation": "Decide which settings to change before you generate another world.",
          "biomes": "Compare the resources and hazards at your candidate sites.",
          "weather-climate": "Check the local climate before planning surface work.",
          "caverns": "Plan how to close the access route before you send workers below.",
          "magma": "Check the forge layout before opening a channel."
        },
        "updated": "2026-12-18"
      }
    },
    {
      "id": "adventure-mode",
      "title": "Adventure Mode",
      "icon": "sword",
      "directory": {
        "lead": "Choose a skill before you leave town or check where a dodge will put you once a fight starts.",
        "heading": "Would you dodge toward the river?",
        "body": "Imagine a dwarf with no swimming experience fighting on the bank. A manual dodge moves one tile. If that tile is 7/7 surface water, an untrained dwarf starts drowning. Look for an empty tile along the bank instead. A creature standing on your escape tile blocks the dodge. Even a trained swimmer can drown under another layer of water.",
        "tip": "Check the landing tile before choosing a dodge direction.",
        "cards": {
          "character-creation": "Planning a river crossing? Check the swimming choice alongside your starting weapon and skill.",
          "combat-guide": "Already fighting? Check the ground around you before taking time to aim at a particular body part."
        },
        "updated": "2026-12-18"
      },
      "summary": "Character creation, combat, survival, quests, exploration and companions."
    },
    {
      "id": "mods",
      "title": "Mods & DFHack",
      "icon": "gear",
      "directory": {
        "lead": "Check a DFHack version, choose a route diagnostic or compare performance on the same save.",
        "heading": "Can a dwarf reach the depot but a wagon cannot?",
        "body": "In DFHack 53.17-r2, open gui/pathable and choose the mode that matches the problem. Follow mouse checks which tiles are reachable from the tile under the cursor. Depot checks wagon access to the trade depot. If you checked the walking route first, switch to Depot before widening any tunnels.",
        "tip": "Check the Dwarf Fortress version before installing DFHack. A newer game build can require a newer release.",
        "cards": {
          "dfhack-installation": "Check the Windows setup for Dwarf Fortress 53.17 and test the launcher.",
          "dfhack-commands": "Look up the route overlay and its map colors before changing your entrance.",
          "performance-optimization": "If the problem is speed, compare the two FPS readings under controlled conditions."
        },
        "updated": "2026-12-18"
      },
      "summary": "Best mods, Steam Workshop, graphics packs, DFHack installation and commands."
    },
    {
      "id": "guides",
      "title": "Guides",
      "icon": "scroll",
      "directory": {
        "lead": "Choose a fortress guide for a cavern breach, an embark decision, bedroom planning or a stalled steel job.",
        "heading": "Is the danger already inside?",
        "tip": "For a cavern breach, include mining stairs when you look for a second route.",
        "body": "If a forgotten beast has appeared, pause to trace the paths between it and your working dwarves. A gate across the main hall leaves a gap if mining stairs bypass it. Check those routes before deciding whether to close the gate or move a squad. For a quiet fort, start with the next decision you can still change.",
        "cards": {
          "forgotten-beasts": "Read the attack description, check civilian jobs and look for a second route around the bridge.",
          "best-embark-locations": "Choosing between two sites? Compare soil, trees and aquifers inside the proposed boundary.",
          "best-fortress-layouts": "Before digging, compare a single bedroom hall with a plan split across floors. Check the walls and stairs.",
          "make-steel": "Have pig iron but no steel? Check for a separate iron bar, flux and fuel at the smelter."
        },
        "updated": "2026-12-18"
      },
      "summary": "High-traffic strategy guides for fortress collapse, tantrums, winter survival, embark choices, food, military, FPS and engineering."
    },
    {
      "id": "blueprints",
      "title": "Blueprints",
      "icon": "grid",
      "directory": {
        "lead": "Choose a starting layout or trace a missing input through an existing workshop floor.",
        "heading": "Why is the workshop ignoring nearby stone?",
        "body": "Sketch a workshop with two stockpiles beside it. Only the west pile gives to the workshop, and that pile is empty. Granite in the east pile can sit one tile away and still be unavailable. Once you link an input pile, the workshop takes materials only from its linked suppliers. Check the direction of the link and the materials allowed in each pile before you move the workshop.",
        "tip": "Draw an arrow from each supplying pile to its workshop. Check which supplies those arrows leave out.",
        "cards": {
          "starter-fortress": "Planning the first floor? Mark your entrance and the space you want to reserve for new workshops.",
          "industry-layouts": "Expanding an industry? Trace one material from its input stockpile through the workshop to storage."
        },
        "updated": "2026-12-18"
      },
      "summary": "Fortress layouts, industry layouts, defense patterns and megaproject inspiration."
    },
    {
      "id": "updates",
      "title": "Updates",
      "icon": "horn",
      "summary": "Steam update summaries, patch notes, dev diary summaries and roadmap watchpoints.",
      "directory": {
        "lead": "Start with the version on your save. The December 2026 changes to burrows and work orders call for different checks than the older changes to world generation.",
        "heading": "Where did the next work order go?",
        "tip": "In 53.18, burrow assignment shows work details, squads and other burrows. Check those columns before moving a group.",
        "body": "Bay 12 released 53.18 on December 17, 2026. Work orders now favor workshops with fewer tasks. If two workshops can do the same job and one has a longer queue, check the quieter shop before submitting a duplicate order. The change describes a preference, so check both queues. If you are looking for the extinct animals introduced in 53.15, a workshop check will not help. That release requires a newly generated world for those animals. Check the extinct animal setting during generation, since one option keeps them extinct.",
        "cards": {
          "patch-notes": "Compare the 53.15 animal settings, the 53.16 tavern fix and the mining sounds in 53.17.",
          "dev-diary-summaries": "Match a development announcement to a release before expecting a feature in your fortress."
        },
        "updated": "2026-12-18"
      }
    }
  ],
  "tips": [
    "Alcohol is not optional. It is fortress morale in a barrel.",
    "A single central staircase is convenient until it is a highway for disaster.",
    "Do not breach caverns without a way to seal the breach.",
    "A hospital without soap is optimism with beds.",
    "Steel is a logistics exam: ore, flux, fuel and work orders.",
    "Train the militia before the goblins submit the bug report.",
    "FPS death is usually pathing, population, item count or unlocked caverns."
  ],
  "infoPages": {
    "about": {
      "title": "About this fan guide",
      "summary": "How to use GameWikiHub’s Dwarf Fortress tutorials, check a steel calculation and flag version differences.",
      "body": "<p>GameWikiHub publishes this independent Dwarf Fortress fan guide. We have no affiliation with Bay 12 Games or Kitfox Games.</p><h3>Choose a starting point</h3><p>For a new embark, follow the <a href=\"/beginner-guide/first-fortress-tutorial/\">first fortress tutorial</a>. If you already have a working fort and need steel, open the <a href=\"/industry/steel-production/\">steel calculator</a>.</p><h3>How to check a worked example</h3><p>In the steel planner, enter the total you want in stock. If you own four bars and want six more, set the target to ten and steel on hand to four. Match the smelter type before comparing fuel costs. Keep ore processing and forging separate from the smelting budget.</p><h3>When your game differs</h3><p>Check your game version and whether a mod changes the recipe. Compare the workshop job with the inputs listed in the guide. If they still disagree, <a href=\"/contact/\">send the recipe and version</a> so we can reproduce the difference.</p>"
    },
    "privacy-policy": {
      "title": "Privacy Policy",
      "body": "<p><strong>Effective date:</strong> December 30, 2026</p> <p>You can read these guides without an account.</p> <h3>When you email us</h3> <p>We receive your email address and the details you send so we can respond to corrections and privacy requests. Our contact address forwards messages to a private QQ Mail inbox. Only the site operator currently has access to that inbox.</p> <p>There is no scheduled deletion. Messages may remain in the inbox indefinitely, subject to the mail provider’s retention practices. Please leave out sensitive details.</p> <h3>Automatically processed information</h3> <p>Hosting, analytics, security and advertising providers may process technical information such as IP address, browser type, device type, pages visited, referring pages, approximate location and timestamps.</p> <h3>Cookies and advertising</h3> <p>Pages on this network load Google AdSense code. Google and other vendors use advertising cookies where permitted. These let Google and its partners show ads based on previous visits to this site or other websites. They may also process IP addresses and device identifiers to measure ads and detect fraud.</p> <p>You can turn off personalized ads in <a href=\"https://www.google.com/settings/ads\">Google Ads Settings</a>. This does not turn off all ads. See <a href=\"https://policies.google.com/technologies/partner-sites\">how Google uses site data</a> and <a href=\"https://optout.aboutads.info/\">choices for participating third parties</a>.</p> <p>See the <a href=\"https://gamewikihub.com/privacy-policy#choices\">GameWikiHub privacy policy</a> for network-wide data practices and privacy choices. To change a choice, return to the site where you made it in the same browser and look for Google’s privacy controls. If they are missing, contact us with the page address and your region.</p> <p>You can block cookies or clear site data in your browser. Clearing data may remove saved preferences and consent choices for that site.</p> <h3>Web fonts</h3> <p>These pages link to Google Fonts. When your browser requests a font stylesheet, it connects to Google.</p> <h3>Third-party links</h3> <p>External links to official resources, stores, community wikis, documentation or mod sites are governed by those sites&apos; own policies.</p> <h3>Contact</h3> <p>Questions about this policy can be sent through the <a href=\"/contact/\">contact page</a>.</p>",
      "summary": "Information about advertising, cookies, Google Fonts and contacting GameWikiHub about your privacy."
    },
    "contact": {
      "title": "Report a correction or privacy issue",
      "summary": "Send a Dwarf Fortress guide correction, a reproducible calculator issue or a privacy request to GameWikiHub.",
      "body": "<p>Email <a style=\"overflow-wrap:anywhere\" href=\"mailto:contact@gamewikihub.com\">contact@gamewikihub.com</a> about <a href=\"/about/\">how we check this fan guide</a>, corrections or privacy requests.</p><h3>Reporting a guide error</h3><p>Include the page link, game version, active mods that affect the issue and the sentence you think needs changing. A patch note or the exact job text helps us check the claim.</p><h3>Reporting a calculator issue</h3><p>For the <a href=\"/industry/steel-production/\">steel planner</a>, copy this example and replace the blanks with your values.</p><blockquote>Target ___, steel on hand ___, iron ___, pig iron ___, flux ___, coke and charcoal ___, smelter type ___. The planner showed ___ for missing fuel. I expected ___ because ___.</blockquote><p><a href=\"mailto:contact@gamewikihub.com?subject=Dwarf%20Fortress%20guide%20correction\">Start a correction email</a></p><h3>Privacy and removals</h3><p>Read the <a href=\"/privacy-policy/\">privacy policy</a> and email the affected URL and your request. Leave out passwords, save files and unrelated personal details.</p>"
    }
  }
});
})();
