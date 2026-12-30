/* Auto-generated lightweight data chunk. */
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  root.WikiData = root.WikiData || {};
  Object.assign(root.WikiData, {
  "pages": [
    {
      "category": "beginner-guide",
      "id": "getting-started",
      "title": "Getting Started",
      "summary": "Choose the tutorial or pick your own site in Dwarf Fortress. Read the embark map, check for aquifers and find your wagon again after zooming out.",
      "stats": [
        "A new world",
        "Fortress mode",
        "A mouse and keyboard"
      ],
      "sections": [
        {
          "h": "Choose who picks the site",
          "body": "<p>For a first look at the controls, let the tutorial pick your home. If you want to decide where to dig, you can still use the standard crew and supplies.</p><p>Choose <strong>Create new world</strong> from the main menu. Try Medium for world map size and 100 years for history. These are starting suggestions. The history setting caps how many years the game can simulate before you start your fortress.</p><p>When generation finishes, choose <strong>Play now</strong>, then <strong>Fortress</strong>. The next choice determines how much setup you do.</p>"
        },
        {
          "h": "Take the guided route or open the map",
          "body": "<ul><li><strong>Start tutorial</strong> picks the site, dwarves and supplies for you. Once you arrive, use the <strong>?</strong> beside the minimap to replay a lesson. Roll up a lesson with <strong>^</strong> if it covers a button.</li><li><strong>Skip tutorial</strong> lets you choose your site. Look for <strong>Find embark location</strong> on the zoomed-out map. If you can only see the local view, right-click to close any open menu, then right-click to zoom out.</li></ul>"
        },
        {
          "h": "Trim a wet edge off a promising site",
          "body": "<p>For an easy first dig, look for calm surroundings with trees, soil and no aquifer. The finder can return partial matches. Left-click a candidate to zoom in and inspect the local squares under your proposed rectangle. Check the <a href=\"/guides/best-embark-locations/\">site warnings</a> before committing.</p><p>Imagine the only aquifer warnings are in the east column of the default 4 × 4 selection. Use the arrows at the top left to narrow it to 3 × 4, then position it over the western three columns. You keep 12 of the original 16 squares. Check all 12 again for soil, trees and water warnings.</p><p>Each local square spans 48 × 48 tiles in play. Trimming one column takes 48 tiles off the width of your map, from 192 to 144. If that costs you the only woodland, try another site.</p>"
        },
        {
          "h": "Stop at the wagon",
          "body": "<p>After you choose a site manually, use <strong>Play Now!</strong> for a preset party and equipment. On arrival, check the pause state. Press Space if time is running. Version 53.18 fixes an extra pause that could occur after resuming with pause on load enabled.</p><p>Pan with WASD. Scroll the wheel to change levels, or hold Ctrl while scrolling to zoom. If you lose sight of the wagon, press F1 to return to it. Find a dry spot nearby to begin <a href=\"/beginner-guide/first-fortress-tutorial/\">your first shelter</a>.</p>"
        }
      ],
      "related": [
        {
          "href": "/beginner-guide/first-fortress-tutorial",
          "label": "Dig your first stair"
        },
        {
          "href": "/guides/best-embark-locations",
          "label": "Compare two sites"
        },
        {
          "href": "/fortress/fortress-design",
          "label": "Plan the entrance"
        },
        {
          "href": "/guides/best-fortress-layouts",
          "label": "Leave room to expand"
        },
        {
          "href": "/beginner-guide/common-beginner-mistakes",
          "label": "Find a stalled job"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Steam Fortress mode, default PC controls. Setup follows the 53.17 wiki. The pause fix applies to 53.18.",
      "references": [
        {
          "label": "Dwarf Fortress Wiki on world settings, the tutorial and wagon controls",
          "url": "https://dwarffortresswiki.org/index.php/Quickstart_guide"
        },
        {
          "label": "How the history limit works",
          "url": "https://dwarffortresswiki.org/index.php/World_generation"
        },
        {
          "label": "Local squares, site resources and party setup",
          "url": "https://dwarffortresswiki.org/index.php/Embark"
        },
        {
          "label": "Bay 12 Games on the 53.18 pause fix",
          "url": "https://bay12games.com/dwarves/index.html#2026-12-17"
        }
      ]
    },
    {
      "category": "beginner-guide",
      "id": "first-fortress-tutorial",
      "title": "First Fortress Tutorial",
      "summary": "Dig down from the wagon, move supplies under cover and set up a dormitory. Plant plump helmets and check that your first brewing job finishes.",
      "stats": [
        "A miner with a pick",
        "Dry soil below ground",
        "Logs and workshop materials",
        "Plump helmets and spawn",
        "An empty barrel for brewing"
      ],
      "sections": [
        {
          "h": "Dig one stair before marking rooms",
          "body": "<p>Pause at the wagon. Check first whether time is already stopped, especially with pause on load enabled. Version 53.18 fixes a second pause after resuming on embark.</p><ol><li>Choose flat ground near the wagon with dry soil below it. Press <strong>m</strong>, then <strong>t</strong> for stairs. Click the surface, scroll down one level and click again in the same column.</li><li>Press Space to resume. Watch for a miner to dig the stair. If nothing happens, check for an available miner and a pick. If the game removes a mining mark after a wet or warm warning, stop and choose another route.</li><li>Pause again. On the lower level, press <strong>m</strong> and mark a short passage from the stair. Dig storage and workshop space on one side and a sleeping room on the other. Leave some underground soil for crops.</li></ol><p>Let the miners finish. You should be able to follow a continuous path from the wagon to the lower floor. Plan a separate approach for trade wagons, which cannot use stairs.</p>"
        },
        {
          "h": "Bring food and people inside",
          "body": "<p>Press <strong>p</strong> to draw a stockpile beside the passage. Click <strong>Accept</strong> and choose <strong>Food</strong>. Let time run and check for supplies moving off the wagon. Leave the stockpile unlinked for now.</p><p>In another cleared space, press <strong>z</strong>, choose <strong>Meeting Area</strong>, draw the zone and accept it. This gives the group an indoor gathering place. The stair is still open to the surface, so plan <a href=\"/military/defenses/\">how to close the entrance</a> before expanding.</p>"
        },
        {
          "h": "Make a bed, then place it",
          "body": "<p>Allow a 3 × 3 space for a carpenter’s workshop. Press <strong>b, o, p</strong> in sequence to build it. If wood runs short, use <strong>l</strong> to mark a tree for a woodcutter with an axe.</p><p>Once the shop is ready, click it and choose <strong>Add new task</strong>, then <strong>Make bed</strong>. Each bed takes one log. Three bed jobs take three logs in addition to anything spent on construction. Start with one if wood is scarce.</p><p>Press <strong>b, f, b</strong> to place a finished bed in the sleeping room. Watch for its installation, then open <strong>z</strong>, choose <strong>Dormitory</strong>, paint over the beds and accept. You can add <a href=\"/fortress/bedrooms-happiness/\">private bedrooms</a> later.</p>"
        },
        {
          "h": "Count spawn before sizing the farm",
          "body": "<p>Use <strong>b, o, f, p</strong> to lay out a farm plot on underground soil. When it is built, click the plot and choose plump helmets on each season tab. Check that a dwarf can plant with Farming (Fields) enabled.</p><p>A 2 × 3 plot has six tiles. One planting across the whole plot takes six plump helmet spawn. With only five available, at least one tile will stay empty until more spawn arrive. Check the <a href=\"/industry/farming/\">crop and season settings</a> if the whole plot sits idle.</p>"
        },
        {
          "h": "Check the first batch of wine",
          "body": "<p>Plump helmets can feed dwarves raw or become dwarven wine. In <strong>Labor</strong> (<strong>y</strong>), open <strong>Kitchen</strong>. Allow brewing for plump helmets and switch off cooking for the mushrooms, their spawn and the drinks you want to keep.</p><p>Build a still with <strong>b, o, f, l</strong> in a clear 3 × 3 space. With a brewer, a stack of plump helmets and an empty barrel available, add one <strong>Brew drink from plant</strong> task. Look for dwarven wine in the barrel. If the job cancels, <a href=\"/beginner-guide/common-beginner-mistakes/\">trace the ingredients</a> before ordering more.</p>"
        }
      ],
      "related": [
        {
          "href": "/industry/farming",
          "label": "Choose a crop for each season"
        },
        {
          "href": "/industry/brewing",
          "label": "Keep drinks in stock"
        },
        {
          "href": "/fortress/bedrooms-happiness",
          "label": "Move out of the dormitory"
        },
        {
          "href": "/military/defenses",
          "label": "Protect the entrance"
        },
        {
          "href": "/beginner-guide/common-beginner-mistakes",
          "label": "Check a cancelled job"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12",
        "reddit",
        "steamDiscussions"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Steam Fortress mode, default PC controls. Steps follow the 53.17 wiki. The startup pause note covers 53.18.",
      "references": [
        {
          "label": "Dwarf Fortress Wiki on digging, meeting areas and workshop shortcuts",
          "url": "https://dwarffortresswiki.org/index.php/Quickstart_guide"
        },
        {
          "label": "Stair connections, mining warnings and wagon access",
          "url": "https://dwarffortresswiki.org/index.php/Stairs"
        },
        {
          "label": "Mining and pick availability",
          "url": "https://dwarffortresswiki.org/index.php/Mining"
        },
        {
          "label": "Creating a stockpile and hauling supplies",
          "url": "https://dwarffortresswiki.org/index.php/Stockpile"
        },
        {
          "label": "Woodcutting tools and logs",
          "url": "https://dwarffortresswiki.org/index.php/Wood_cutter"
        },
        {
          "label": "Carpenter’s workshop shortcut and tasks",
          "url": "https://dwarffortresswiki.org/index.php/Carpenter%27s_workshop"
        },
        {
          "label": "One log per bed, the Make bed task and placement",
          "url": "https://dwarffortresswiki.org/index.php/Bed"
        },
        {
          "label": "Drawing a shared sleeping zone",
          "url": "https://dwarffortresswiki.org/index.php/Dormitory"
        },
        {
          "label": "Seed use per tile and planting labor",
          "url": "https://dwarffortresswiki.org/index.php/Farming"
        },
        {
          "label": "Underground plots, spawn and dwarven wine",
          "url": "https://dwarffortresswiki.org/index.php/Plump_helmet"
        },
        {
          "label": "Cooking and brewing permissions",
          "url": "https://dwarffortresswiki.org/index.php/Kitchen"
        },
        {
          "label": "Plant brewing tasks and containers",
          "url": "https://dwarffortresswiki.org/index.php/Still"
        },
        {
          "label": "Bay 12 Games on resuming a new fortress in 53.18",
          "url": "https://bay12games.com/dwarves/index.html#2026-12-17"
        }
      ]
    },
    {
      "category": "beginner-guide",
      "id": "common-beginner-mistakes",
      "title": "Common Beginner Mistakes",
      "summary": "Trace a cancelled brewing job, find a work order that went to a different workshop and fix a bed order that starts too late or makes too many.",
      "stats": [
        "An active fortress",
        "A workshop to inspect",
        "A manager for work orders"
      ],
      "sections": [
        {
          "h": "Find the failed job first",
          "body": "<p>Before adding another order, read the latest cancellation. In 53.18, announcements show the newest entry first unless you choose oldest first. Match the job name to the task you expected to finish.</p><ul><li>If a brewer needs a container, check what the still can take.</li><li>If a shop is idle, check whether you asked that shop to do the job.</li><li>If the order itself is waiting, inspect its status and conditions with <strong>o</strong>.</li></ul>"
        },
        {
          "h": "The still needs a barrel, but you own one",
          "body": "<p>Suppose you moved the harvest to a new plant stockpile and set it to give to the still. The first brew after that change fails. Your empty barrels are still in the furniture stockpile across the hall.</p><p>Open the still’s stockpile links. Once you restrict its inputs, the still draws only from piles set to give to it. Link the furniture pile as another supplier, or remove the plant-only restriction. A pile taking finished drinks from the still sends nothing back on that link.</p><p>Check for an available empty barrel or suitable large pot and a brewable plant. Under <strong>Labor → Kitchen</strong>, make sure the plant is allowed for brewing. On the still’s <strong>Tasks</strong> tab, add one <strong>Brew drink from plant</strong> job. Wait for it to finish before restarting a <a href=\"/industry/brewing/\">larger brewing order</a>.</p>"
        },
        {
          "h": "You ordered beds, but this shop is idle",
          "body": "<p>Check the other carpenter’s workshop. A general work order can send jobs to either eligible shop. In 53.18 the game prefers shops with fewer tasks. To use one shop specifically, create the order from its <strong>Work orders</strong> tab.</p><p>For a single bed, check first that the original order has not already produced one. Then try <strong>Tasks → Add new task → Make bed</strong> at the intended shop. If the task sits there, look for a log, check the path to it and see whether the <strong>Workers</strong> tab reserves that shop for a busy dwarf.</p><p>If local jobs work but an order waits for validation, open <strong>Nobles</strong> with <strong>n</strong>. Check who is Manager. Use <strong>z</strong> to create an Office zone, assign it to that dwarf and install a chair inside. Check for a green Study icon in Nobles and give the manager time to work.</p>"
        },
        {
          "h": "Your bed order stops at five or runs past it",
          "body": "<p>Open the order with <strong>o</strong> and compare its quantity with the condition that starts it. Suppose a batch makes two beds and its only condition is <strong>Less Than 5</strong> matching beds.</p><ul><li>With five at the next check, it waits. <strong>At Most 5</strong> would include five.</li><li>With four, the condition passes. If both jobs finish and the new beds count, four plus two makes six, assuming no beds were used in the meantime. The condition controls when the batch starts.</li></ul><p>If you want to go from four to five, try a quantity of one. If nothing starts, check the schedule and every other condition. They must all pass at the same check. When the beds are ready, <a href=\"/fortress/bedrooms-happiness/\">place them in rooms</a> before ordering replacements.</p>"
        }
      ],
      "related": [
        {
          "href": "/industry/industry-chains",
          "label": "Trace a missing workshop input"
        },
        {
          "href": "/industry/brewing",
          "label": "Check the still"
        },
        {
          "href": "/industry/cooking",
          "label": "Keep ingredients out of meals"
        },
        {
          "href": "/fortress/bedrooms-happiness",
          "label": "Put beds to use"
        },
        {
          "href": "/beginner-guide/first-fortress-tutorial",
          "label": "Set up a small shelter"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12",
        "reddit",
        "steamDiscussions"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Steam Fortress mode, default PC controls. Order settings follow the 53.17 wiki. Announcement order and workshop selection cover 53.18.",
      "references": [
        {
          "label": "Bay 12 Games on 53.18 announcements and workshop preference",
          "url": "https://bay12games.com/dwarves/index.html#2026-12-17"
        },
        {
          "label": "Dwarf Fortress Wiki on link direction and empty barrels",
          "url": "https://dwarffortresswiki.org/index.php/Stockpile"
        },
        {
          "label": "Brewing inputs and tasks",
          "url": "https://dwarffortresswiki.org/index.php/Still"
        },
        {
          "label": "Local tasks, worker restrictions and work orders",
          "url": "https://dwarffortresswiki.org/index.php/Workshop"
        },
        {
          "label": "Appointing a manager and assigning an office",
          "url": "https://dwarffortresswiki.org/index.php/Manager"
        },
        {
          "label": "Condition checks, comparisons and repeat schedules",
          "url": "https://dwarffortresswiki.org/index.php/Work_orders"
        },
        {
          "label": "Wood and the Make bed task",
          "url": "https://dwarffortresswiki.org/index.php/Bed"
        }
      ]
    },
    {
      "category": "beginner-guide",
      "id": "beginner-layouts",
      "title": "Beginner Fortress Layouts",
      "summary": "Start with a clear route between the entrance, food and beds. Use a straight hall in a narrow hillside or a central junction where you have room to expand in several directions.",
      "stats": [
        "A straight hillside hall",
        "A junction below a surface stair",
        "Size the first dining room",
        "Walk the plan before copying it"
      ],
      "sections": [
        {
          "h": "A straight hillside hall",
          "body": "<p>For a dry hillside, dig one main corridor inward. Put a workshop room near the entrance with a small stockpile of its most common input alongside it. Put the dining room farther in, with a short branch to the bedrooms. Keep the corridor clear of the workrooms so a delivery can reach the next door without crossing the production area.</p>"
        },
        {
          "h": "A junction below a surface stair",
          "body": "<p>If you enter through a central stair, leave a landing around it. Put dining and food storage together on one side and bedrooms opposite. Keep the workshop branch separate and reserve the last direction for expansion. If workers heading to bed and haulers keep converging at the stair, join two branches with a second passage.</p>"
        },
        {
          "h": "Size the first dining room",
          "body": "<p>For four simultaneous diners, plan four tables and four chairs. Each chair goes beside its own table. In a room measuring four tiles by three, the furniture takes eight of twelve tiles. Place four tables along one long wall, the chairs in the middle row and leave the last row open as an aisle. Designate the dining hall zone and leave it communal.</p>"
        },
        {
          "h": "Walk the plan before copying it",
          "body": "<p>Trace a meal from stockpile to chair, a boulder from storage to workshop and a resident from the stair to bed. Check that each bed is installed in a bedroom zone. If a trip feels long, move the relevant supply pile or add a connection before digging a second copy of the entire wing.</p>"
        }
      ],
      "related": [
        {
          "label": "Furnish a first wing",
          "href": "/blueprints/starter-fortress"
        },
        {
          "label": "Place supply piles",
          "href": "/blueprints/industry-layouts"
        },
        {
          "label": "Make room for couples",
          "href": "/fortress/bedrooms-happiness"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Dining hall designation and one adjacent chair per table",
          "url": "https://dwarffortresswiki.org/index.php/Dining_hall"
        },
        {
          "label": "Installed beds, bedroom zones and sharing",
          "url": "https://dwarffortresswiki.org/index.php/Bedroom"
        },
        {
          "label": "Receiving piles near workshop inputs",
          "url": "https://dwarffortresswiki.org/index.php/Stockpile"
        },
        {
          "label": "Crowded corridor guidance underlying the alternative route",
          "url": "https://dwarffortresswiki.org/index.php/Maximizing_framerate"
        }
      ]
    },
    {
      "category": "beginner-guide",
      "id": "steam-vs-classic",
      "title": "Steam vs Classic Version",
      "summary": "Choose Classic for a free start with text symbols. Choose Steam if pixel art, music and Workshop subscriptions make the game easier for you to read and manage.",
      "stats": [
        "What changes on the map?",
        "Try one room in Classic",
        "When Steam saves setup time",
        "Which instructions should you follow?"
      ],
      "sections": [
        {
          "h": "What changes on the map?",
          "body": "<p>Modern Classic and Premium share the main game systems and basic interface. Classic represents creatures and terrain with colored symbols. A dwarf appears as a smiling face. The paid Steam edition includes a sprite set, music and sound assets. If a screenshot is difficult to follow, compare the location of landmarks and the job being selected before trying to match its artwork.</p>"
        },
        {
          "h": "Try one room in Classic",
          "body": "<p>Download Classic from Bay 12 and try a small task. Create a dining hall zone, then place a chair beside a table and see whether you can pick out the furniture and nearby dwarves. If the symbols make this easy, you can learn fortress management there. If you keep losing the chair in the room, compare that same scene with the illustrated examples in the dining hall reference.</p>"
        },
        {
          "h": "When Steam saves setup time",
          "body": "<p>Steam offers automatic updates and Workshop subscriptions. It also includes the Premium graphics and new-player tutorials. If you expect to use a Workshop collection, check the game version the authors support before starting a long campaign. If you just want to explore, the Classic download lets you try Fortress, Adventure and Legends without buying the art package.</p>"
        },
        {
          "h": "Which instructions should you follow?",
          "body": "<p>Check the version number on the guide as well as the edition. An old Classic walkthrough can show controls from before the modern interface. For example, Bay 12 offers Classic 53.18, while a page marked 0.47 describes a much earlier release. Prefer a matching version when you need a specific menu or shortcut.</p>"
        }
      ],
      "related": [
        {
          "label": "Learn the first fort",
          "href": "/beginner-guide/first-fortress-tutorial"
        },
        {
          "label": "Compare visual changes",
          "href": "/mods/graphics-packs"
        },
        {
          "label": "Use Workshop subscriptions",
          "href": "/mods/steam-workshop-guide"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "PC Classic and Steam Premium. Edition differences from the community wiki and Steam listing. Bay 12 published Classic 53.18 on December 17, 2026. Examples are planning advice.",
      "references": [
        {
          "label": "Bay 12 Classic download, release dates and interface changes",
          "url": "https://www.bay12games.com/dwarves/"
        },
        {
          "label": "Steam listing, illustrated graphics, music and tutorial features",
          "url": "https://store.steampowered.com/app/975370/Dwarf_Fortress/?l=english"
        },
        {
          "label": "Classic and Premium feature comparison, distribution and game modes",
          "url": "https://dwarffortresswiki.org/index.php/Premium"
        },
        {
          "label": "Dining zone and chair placement with examples in both displays",
          "url": "https://dwarffortresswiki.org/index.php/Dining_hall"
        }
      ]
    },
    {
      "category": "fortress",
      "id": "fortress-design",
      "title": "Fortress Design",
      "summary": "Start with a stair and one busy hallway. Plan where the brewer will pick up plants and empty barrels before you dig a larger workshop floor.",
      "stats": [
        "Connected stairs",
        "A main hallway",
        "Space for a still",
        "Plant storage",
        "Empty barrels or pots"
      ],
      "sections": [
        {
          "h": "Decide what belongs on the same floor",
          "body": "<p>For a small fort in dry rock, put the stair near the center of your working area. Dig a corridor two tiles wide past the landing. Give the still a side room and keep a strip of clear floor near it for supplies. Leave space on the far side of the hallway for the next workshop.</p><p>On the floor below, take a short branch off the same stair for <a href=\"/fortress/bedrooms-happiness/\">private bedrooms</a>. Keep this branch separate from the workshop route so haulers need no shortcut through the bedrooms.</p><p>When carving the stair, select the same footprint across at least two levels. Check that the upper level has a way down and the lower one a way up. If you see a warning about wet or warm stone, stop and inspect the next level before you dig further.</p>"
        },
        {
          "h": "Compare two trips before expanding",
          "body": "<p>Suppose your brewable plants sit 12 tiles from the still and empty barrels sit 8 tiles away. For this sketch, measure along straight, open corridors from the same starting tile. Count one return trip per input.</p><p>Fetching the plants and a barrel covers <strong>24 + 16 = 40 tiles</strong>. If you put a small supply of each four tiles away instead, the two trips total <strong>8 + 8 = 16 tiles</strong>. That saves the brewer 24 tiles per pair of trips.</p><p>Someone still has to refill those piles. If the brewer is waiting for supplies, follow a hauler from the source before moving another room. Check both routes. The shorter trip at the still may mean a longer one for the hauler.</p>"
        },
        {
          "h": "Fix a still that ignores the barrels",
          "body": "<p>Try one <strong>Brew drink from plant</strong> job with a brewable plant and an available empty barrel or watertight large pot. Start with the nearby piles unlinked. Check that a brewer can get to both inputs.</p><p>If the plant pile is set to give to the still, that workshop only draws inputs from piles linked to supply it. A barrel in an unlinked pile can be right outside the door and still be unavailable. Link a pile that supplies empty containers as well, or remove the input restriction. Then try the same job again.</p>"
        },
        {
          "h": "Keep the main route clear",
          "body": "<p>If dwarves keep cutting through a work area, give them a direct hallway first. Then try High traffic on the hall and Low on the shortcut. A dwarf can still cross a Restricted tile to complete a job. Caravans and animals choose their own paths. Use a <a href=\"/military/defenses/\">physical barrier</a> where a route actually needs to close.</p>"
        }
      ],
      "related": [
        {
          "href": "/industry/brewing",
          "label": "Check what the brewer needs"
        },
        {
          "href": "/fortress/bedrooms-happiness",
          "label": "Dig a four-room sleeping wing"
        },
        {
          "href": "/fortress/hospitals",
          "label": "Place a hospital near water"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode, unmodded PC, 53.17. The layout and travel distances are examples. The comparison excludes refilling stockpiles, waiting and travel between floors.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Stairs",
          "label": "Stairs · mining between levels and warnings"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Traffic",
          "label": "Traffic · hallway widths, priorities and limits"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Bedroom",
          "label": "Bedroom · travel distance and multiple levels"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Workshop",
          "label": "Workshop · fetching materials and work time"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Stockpile",
          "label": "Stockpile · input links and the barrel problem"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Still",
          "label": "Still · brewing jobs and usable containers"
        },
        {
          "url": "https://www.bay12games.com/dwarves/",
          "label": "Bay 12 Games · release notes for 53.17"
        }
      ]
    },
    {
      "category": "fortress",
      "id": "bedrooms-happiness",
      "title": "Bedrooms and Happiness",
      "summary": "Before digging another bedroom, check who owns the old one. A misplaced assignment can leave a dwarf without a room even when you have spare beds.",
      "stats": [
        "A placed bed",
        "A Bedroom zone",
        "Doors for this plan",
        "Room ownership",
        "Furniture for storage"
      ],
      "sections": [
        {
          "h": "Find the missing room",
          "body": "<p>A bed sitting in a workshop cannot take a sleeper. Build the bed in place and draw a <strong>Bedroom</strong> zone around it. A dwarf without a bedroom can claim an unowned one by sleeping there. You can also choose the owner yourself.</p><p>When moving a resident, check the old room as well. Assigning a new bedroom can leave the previous one in the same dwarf’s name. Release the old assignment before cutting a fresh room for someone else.</p><p>For a sudden wave of migrants, designate a <strong>Dormitory</strong> over a group of spare beds while you prepare private rooms. It offers shared sleeping space, but a dwarf can still have a bad thought about lacking a proper room.</p>"
        },
        {
          "h": "Dig four rooms off one hallway",
          "body": "<p>Each room below has a two-by-two interior. The two open rows in the middle form a hall running left to right. Each door opens onto that hall.</p><pre class=\"layout-plan\" aria-label=\"Four two-by-two bedrooms with individual doors on a central hallway\">#######\n#BC#BC#\n#H.#H.#\n##D##D#\n.......\n.......\n##D##D#\n#H.#H.#\n#BC#BC#\n#######</pre><p><strong>#</strong> is wall, <strong>.</strong> is open floor and <strong>D</strong> is a door. Place a bed at <strong>B</strong>. Save <strong>C</strong> for a cabinet to hold clothes and <strong>H</strong> for a chest to hold other belongings.</p><p>Build four beds and four doors first. Select <strong>Bedroom</strong>, switch to <strong>Multi</strong> and drag over the block. Check for four separate zones. If one is missing, look for an open gap in its walls, a missing door or a bed that never got built.</p>"
        },
        {
          "h": "Count households and check the result",
          "body": "<p>Four single adults can each have a room here. A married couple can share one room and bed. If that couple joins the four singles, you need five rooms for six adults. Add one room or check for an unused assignment elsewhere.</p><p>A good bedroom can give a pleasant thought after sleep. Check the resident’s thoughts to see how they reacted. If the problem is room quality, look for a red <strong>Overlapping</strong> label before placing better furniture. Rooms can share a wall, but overlapping floor space can wipe out their value.</p><p>For a noble, compare the bedroom and furniture shown in the nobles menu with what the position requires. The compact design above is a starting point for ordinary residents.</p>"
        }
      ],
      "related": [
        {
          "href": "/fortress/fortress-design",
          "label": "Connect bedrooms to the stair"
        },
        {
          "href": "/fortress/hospitals",
          "label": "Keep patient beds separate"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode, unmodded PC, 53.17. Example for civilian households. The four-room plan assumes ordinary adults. Personal reactions can differ.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Bedroom",
          "label": "Bedroom · placement, ownership and sharing"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Zone",
          "label": "Zone · Multi, furniture, room value and overlapping floors"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Dormitory",
          "label": "Dormitory · temporary shared sleeping space"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Thought",
          "label": "Thought · sleeping conditions and room quality"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Bed",
          "label": "Bed · building and sleeping"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Noble",
          "label": "Noble · required rooms and furniture"
        },
        {
          "url": "https://www.bay12games.com/dwarves/",
          "label": "Bay 12 Games · release notes for 53.17"
        }
      ]
    },
    {
      "category": "fortress",
      "id": "tavern-systems",
      "title": "Tavern Systems",
      "summary": "Decide who may enter before staffing a tavern. Dwarves gathering for a drink and a keeper serving guests use different arrangements.",
      "stats": [
        "Patron access",
        "Meeting area",
        "Drink stockpile",
        "Mug chest",
        "Service"
      ],
      "sections": [
        {
          "h": "Choose a patron rule",
          "body": "<p>Create an inn or tavern from a meeting area or dining room. Open its location settings. For a private hall, select citizens only. To include long-term residents while keeping short-term guests out, choose the intermediate restriction. Open it to everyone if you want visitors.</p><p>For example, a permanent resident in your story may still be a long-term resident in the game. If that patron disappears after you tighten access, inspect their status before rebuilding the room.</p>"
        },
        {
          "h": "A keeper has drink but no serving mugs",
          "body": "<p>Imagine a stocked drinking hall with mugs in a bin beside the tables. Citizens use the mugs, but you want an assigned keeper to serve guests. Put a chest inside the tavern for its serving mugs. A bin of public mugs does not replace that chest.</p><ol><li>Check that the location has a keeper or performer assigned.</li><li>Inspect the chest for mugs set aside for service.</li><li>Confirm the drink stockpile contains alcohol. Follow an empty stockpile back to the <a href=\"/industry/brewing/\">still and its containers</a>.</li></ol>"
        },
        {
          "h": "When more service makes things worse",
          "body": "<p>Keepers and performers can offer patrons more alcohol than they would choose on their own. If drunkenness is the problem, try removing serving assignments and observe the hall before adding a second keeper. Keep access and staffing changes separate so you can tell which change mattered.</p>"
        }
      ],
      "related": [
        {
          "label": "Brewing Guide",
          "href": "/industry/brewing"
        },
        {
          "label": "Bedrooms and Happiness",
          "href": "/fortress/bedrooms-happiness"
        },
        {
          "label": "Temple Systems",
          "href": "/fortress/temple-systems"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Fortress mode · Unmodded PC · Community wiki mechanics",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Tavern",
          "label": "Tavern designations, patron access and drink service"
        }
      ]
    },
    {
      "category": "fortress",
      "id": "temple-systems",
      "title": "Temple Systems",
      "summary": "For a temple petition, dedicate the location to the exact religious organization that asked. A shrine to the same deity can still miss the agreement.",
      "stats": [
        "Meeting area",
        "Organization",
        "Shrine value",
        "Priesthood",
        "Difficulty"
      ],
      "sections": [
        {
          "h": "A prayer space before the first petition",
          "body": "<p>Use a meeting area to create a temple. A general space with no particular deity is a useful starting point for prayer. Instruments and chests support temple music, but you can start with a room for worship while you arrange those supplies.</p>"
        },
        {
          "h": "Two rooms, one agreement",
          "body": "<p>Suppose a sect asks for a temple. A room worth 2,300 is dedicated to the deity, while a smaller room worth 1,650 belongs to the petitioning sect. The second room is the one to inspect. With the default ordinary temple threshold of 2,000, it needs another 350 in location value.</p><p>Read the displayed value again after improving the room. Keep the larger worship space if other dwarves use it. Its value cannot be added to the smaller room’s score just because both groups honor the same deity.</p>"
        },
        {
          "h": "Check the promise before spending more",
          "body": "<ol><li>Compare the named organization on the agreement with the location dedication.</li><li>Check the requested rank. A temple complex normally requires 10,000 value. Custom difficulty can change thresholds.</li><li>For the ordinary temple, check recognition of the priesthood as well as room value. Once the target is met, investigate the office before adding more decoration.</li></ol>"
        }
      ],
      "related": [
        {
          "label": "Tavern Systems",
          "href": "/fortress/tavern-systems"
        },
        {
          "label": "Libraries",
          "href": "/fortress/libraries"
        },
        {
          "label": "Bedrooms and Happiness",
          "href": "/fortress/bedrooms-happiness"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Fortress mode · Unmodded PC · Community wiki mechanics",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Temple",
          "label": "Dedication, petition value and priesthood"
        }
      ]
    },
    {
      "category": "fortress",
      "id": "libraries",
      "title": "Libraries",
      "summary": "If your scribes make no copies, check the target first. A target of one includes the original. Set two to request one extra copy per work.",
      "stats": [
        "Copy target",
        "Scribes",
        "Scholars",
        "Bookcases",
        "Blank quires"
      ],
      "sections": [
        {
          "h": "Give each object a destination",
          "body": "<p>Separate the reading collection from the writing supply. Place bookcases for finished works, tables and chairs for readers, and chests for blank scrolls and quires. If you want a reading room first, buy books from a caravan while you set up local production.</p>"
        },
        {
          "h": "Plan the first copying run",
          "body": "<p>Imagine three distinct works with one original each. A target of two asks for three additional copies, one per title. If the first work already has a duplicate, only the other two need copying. Count titles rather than raw volumes before ordering more writing material.</p><p>The target applies across the collection. Buying another original can create another copying job even if you did not change the setting.</p>"
        },
        {
          "h": "Paper in storage, nothing to write on",
          "body": "<ol><li>Inspect the chest. Sheets of paper still need to become writing material. Make blank quires at a craftsdwarf’s workshop or supply blank scrolls.</li><li>Open the location menu. Assign a scribe for copies or a scholar for original writing.</li><li>Check the copy target against the actual books on hand. A setting of zero or one leaves a scribe without duplication work.</li></ol>"
        }
      ],
      "related": [
        {
          "label": "Temple Systems",
          "href": "/fortress/temple-systems"
        },
        {
          "label": "Trade Depot",
          "href": "/industry/trade-depot"
        },
        {
          "label": "Tavern Systems",
          "href": "/fortress/tavern-systems"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Fortress mode · Unmodded PC · Community wiki mechanics",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Library",
          "label": "Book storage, writing materials and copy targets"
        }
      ]
    },
    {
      "category": "fortress",
      "id": "hospitals",
      "title": "Hospitals",
      "summary": "If a wounded dwarf is waiting, check where care stopped. An immobile patient outside may need a rescuer. A patient in bed may still need a diagnosis.",
      "stats": [
        "Hospital location",
        "Patient beds",
        "Diagnosis coverage",
        "Orderlies",
        "Water and supplies"
      ],
      "sections": [
        {
          "h": "Make the beds part of a hospital",
          "body": "<p>Draw a <strong>Meeting Area</strong> over the treatment space. Use the plus button to assign a location, select <strong>Hospital</strong> and create one. If this is an extension, choose the existing hospital instead. Open its details and check the equipment counts.</p><p>Place beds inside the zone for resting patients. Put a table nearby for operations and a chest inside the zone for reserved supplies. A hospital can draw on supplies elsewhere, too. If the chest is empty, check both the requested quantities and whether a dwarf can reach the stock.</p>"
        },
        {
          "h": "Check the next job",
          "body": "<p><strong>The patient is still outside.</strong> Check the path back and the Orderlies work detail. Recovering wounded is part of that detail by default. If the route is dangerous, secure it before sending more dwarves through.</p><p><strong>The patient is in bed but has no treatment plan.</strong> Check the chief medical dwarf on the nobles screen. Then check the occupations at this hospital. Assign a doctor or diagnostician who can examine the patient. Appointing a chief alone does not tell you who is available to diagnose.</p><p><strong>A procedure is listed but nobody starts.</strong> Open the patient’s health screen. Check the relevant staff and supplies together. A doctor can perform surgery or set bones. The default Orderlies detail covers suturing and dressing wounds. Look for thread for sutures and cloth for dressings. If you use a burrow for staff, check that it includes those supplies.</p>"
        },
        {
          "h": "Check the route to water",
          "body": "<p>Patients need fresh water to drink, even in a fort stocked with alcohol. Make a safe source and a usable bucket accessible. The Orderlies detail also covers feeding patients. Keep soap available for wound cleaning to reduce infection risk.</p>"
        },
        {
          "h": "Count the tables before making traction benches",
          "body": "<p>For a small ward, suppose you want one operating table and two traction benches. Each bench holds one patient at a time for immobilization. At a mechanic’s workshop, each bench takes one table, one mechanism and either a rope or a chain.</p><p>Start with <strong>three tables</strong>, two mechanisms and two ropes, or substitute a chain for either rope. Building the two benches consumes two of the tables. If you started with only two, you would have no separate operating table left. Place the finished benches inside the hospital and check the equipment count again.</p>"
        }
      ],
      "related": [
        {
          "href": "/fortress/fortress-design",
          "label": "Check material routes"
        },
        {
          "href": "/fortress/bedrooms-happiness",
          "label": "Plan beds for the rest of the fort"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode, unmodded PC, 53.17. Example ward for dwarves. The furniture count is a shopping list. The community health reference also lists unresolved treatment bugs.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Health_care",
          "label": "Health care · hospital setup, duties, treatment and supplies"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Location",
          "label": "Location · assign an area and inspect its contents"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Chief_medical_dwarf",
          "label": "Chief medical dwarf · appointment and responsibilities"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Labor",
          "label": "Labor · default Orderlies work detail"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Water",
          "label": "Water · drinking for wounded dwarves"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Soap",
          "label": "Soap · wound cleaning"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Mechanic%27s_workshop",
          "label": "Mechanic’s workshop · traction bench ingredients"
        },
        {
          "url": "https://www.bay12games.com/dwarves/",
          "label": "Bay 12 Games · release notes for 53.17"
        }
      ]
    },
    {
      "category": "fortress",
      "id": "justice-system",
      "title": "Justice System",
      "summary": "Read the witnesses in Open cases before choosing a suspect. Then check dungeon capacity, because an available guard and an available cell are separate requirements.",
      "stats": [
        "Find the responsible officer",
        "Follow a witness report",
        "Check the sentence and the dungeon",
        "A restraint exists but the count is low"
      ],
      "sections": [
        {
          "h": "Find the responsible officer",
          "body": "<p>Use Nobles and administrators to check the sheriff early in a fortress. After a mayor is elected, the captain of the guard replaces that position. Review the captain’s office because questioning can take place there. The hammerer has a separate role in severe sentences and cannot substitute for reviewing a case.</p>"
        },
        {
          "h": "Follow a witness report",
          "body": "<p>In Justice, select an entry under Open cases and read the injured party, witnesses and status. Suppose a witness reports a killing. Use interrogation to ask about relevant suspects before assigning guilt. Success depends in part on social skills. A failed interview leaves the question open. Murder requires a player conviction, while many mandate violations are processed automatically.</p>"
        },
        {
          "h": "Check the sentence and the dungeon",
          "body": "<p>Look in Convicts for pending sentences. Under Fortress guard, compare the number of cages and restraints recognized in dungeon zones with the requested count. If the panel shows two out of four, two more recognized places meet that request. Check which places are actually available too. A shortage can turn an intended jail sentence into a beating.</p>"
        },
        {
          "h": "A restraint exists but the count is low",
          "body": "<p>Build the restraint and include it in a Dungeon zone. Recheck the count before adding another room. A chain gives access to nearby tiles. Put a bed and food within reach. A caged prisoner depends on others for food and water. Check the supply route when the fortress is busy.</p>"
        }
      ],
      "related": [
        {
          "label": "Mandates and export bans",
          "href": "/fortress/nobility"
        },
        {
          "label": "Manage stress",
          "href": "/guides/stop-tantrum-spirals"
        },
        {
          "label": "Care for injuries",
          "href": "/fortress/hospitals"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC, community wiki 53.17. Jail design notes include older material. Examples are planning advice.",
      "references": [
        {
          "label": "Sheriff appointment and transition to captain after a mayor",
          "url": "https://dwarffortresswiki.org/index.php/Noble"
        },
        {
          "label": "Case tabs, witnesses, social skills, conviction rules, dungeon count and imprisonment fallback",
          "url": "https://dwarffortresswiki.org/index.php/Justice"
        },
        {
          "label": "Dungeon zones, restraint access and food delivery",
          "url": "https://dwarffortresswiki.org/index.php/Jail"
        },
        {
          "label": "Distinct role in severe sentences",
          "url": "https://dwarffortresswiki.org/index.php/Hammerer"
        }
      ]
    },
    {
      "category": "fortress",
      "id": "nobility",
      "title": "Nobility",
      "summary": "Open Nobles and administrators before building a suite. Check the officeholder’s required rooms and furniture, then read any active mandates separately.",
      "stats": [
        "Who needs a room?",
        "Plan for the next title",
        "Can you buy what the noble wants?",
        "When the monarch can arrive"
      ],
      "sections": [
        {
          "h": "Who needs a room?",
          "body": "<p>The expedition leader is selected at embark. A mayor eventually replaces that leader through election. Landholding titles follow a separate path. When the liaison offers a barony, check candidates’ preferences before recommending a citizen. Their favorite items can influence later mandates. The appointment takes effect when the liaison leaves the map.</p>"
        },
        {
          "h": "Plan for the next title",
          "body": "<p>A local baron can become a count and then a duke as the settlement qualifies for promotion. Reopen the position after each change. Compare the required and current study or throne room, bedroom, dining room, tomb and furniture. Upgrade the entry that falls short. A larger dining room will do little for a missing tomb.</p>"
        },
        {
          "h": "Can you buy what the noble wants?",
          "body": "<ul><li><strong>Room demand.</strong> Match the requested furniture, material and location. If a requested window borders the room, check that the room zone reaches the window.</li><li><strong>Production mandate.</strong> Manufacture the requested goods locally. Purchasing the same items from a caravan will not satisfy the order.</li><li><strong>Export ban.</strong> Hold back the affected goods. Selling a prohibited item can implicate the dwarf who hauled it to the depot.</li></ul>"
        },
        {
          "h": "When the monarch can arrive",
          "body": "<p>An existing monarch can move to a qualifying fortress. Check whether the fortress is a duchy with a living duke or duchess and whether overall happiness is high enough. A duchy title alone does not guarantee a visit. A local succession can follow different rules. If the monarch settles here, expect the fortress to become the capital and lose the usual dwarven liaison visits. Finish any important trade negotiations while that option remains available.</p>"
        }
      ],
      "related": [
        {
          "label": "Check an open case",
          "href": "/fortress/justice-system"
        },
        {
          "label": "Private rooms",
          "href": "/fortress/bedrooms-happiness"
        },
        {
          "label": "Screen a shipment",
          "href": "/industry/trade-depot"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC, community wiki 53.17. The demand article contains older notes. No fixed promotion deadline assumed. Examples are planning advice.",
      "references": [
        {
          "label": "Office list, elections, landholding triggers and room columns",
          "url": "https://dwarffortresswiki.org/index.php/Noble"
        },
        {
          "label": "Nomination, timing and personal preferences",
          "url": "https://dwarffortresswiki.org/index.php/Baron"
        },
        {
          "label": "Promotion from baron",
          "url": "https://dwarffortresswiki.org/index.php/Count"
        },
        {
          "label": "Promotion from count",
          "url": "https://dwarffortresswiki.org/index.php/Duke"
        },
        {
          "label": "Furniture, material and room boundaries",
          "url": "https://dwarffortresswiki.org/index.php/Demand"
        },
        {
          "label": "Production versus export rules and consequences for haulers",
          "url": "https://dwarffortresswiki.org/index.php/Mandate"
        },
        {
          "label": "Existing ruler, local succession exception and liaison changes",
          "url": "https://dwarffortresswiki.org/index.php/Monarch"
        }
      ]
    },
    {
      "category": "industry",
      "id": "farming",
      "title": "Farming Guide",
      "summary": "Plant plump helmets on subterranean soil or muddy stone. Set each season separately and save enough spawn to replant the plot.",
      "stats": [
        "Subterranean soil or mud",
        "Plump helmet spawn",
        "An available planter",
        "A crop for this season"
      ],
      "sections": [
        {
          "h": "Find ground that can grow plump helmets",
          "body": "<p>Dig into a soil layer that has never been open to the sky. If you are working in rock, look for a floor already covered in mud. Bare stone cannot support a farm plot. Choose <strong>Build → Workshops → Farming → Farm Plot</strong> and mark the opposite corners of a small rectangle.</p><p>If the crop list looks wrong, check whether the tiles count as above ground or subterranean. A roof over a former surface field does not turn it into mushroom ground. A plot that straddles the boundary can offer a crop that grows on only part of the plot.</p>"
        },
        {
          "h": "Budget spawn for the first planting",
          "body": "<p>One planted tile uses one seed. Plump helmet seeds are called <strong>spawn</strong>. A 3 × 3 plot has nine tiles. With seven accessible spawn you can plant at most seven of them before more spawn arrives. If you prefer a full field and a spare, start with 2 × 3 tiles instead. Six can be planted and one spawn stays in reserve.</p><p>Once the plot is built, click it and choose plump helmets for each season you want to use. They can grow in all four. A fallow season leaves the plot idle. Check <strong>Labor → Kitchen → Seeds</strong> for your stock, then make sure a planter can reach it.</p>"
        },
        {
          "h": "Keep the next crop out of the kitchen",
          "body": "<p>In the Kitchen tab, disable cooking for both plump helmets and their spawn. Leave brewing enabled. Eating the mushrooms raw or <a href=\"/industry/brewing/\">brewing them into wine</a> can return spawn, subject to seed limits. <a href=\"/industry/cooking/\">Cooking the mushrooms</a> gives you no spawn back.</p>"
        },
        {
          "h": "When a planter reports missing seeds",
          "body": "<ul><li><strong>No seedlings anywhere.</strong> Check the current season, the Planters work detail and the route to the plot. Look for a forbidden seed bag or a locked door.</li><li><strong>The count looks high enough.</strong> A hauler may have the whole bag in transit. Watch where it goes before you order extra seed. If this keeps happening, try a seed stockpile near the farm with its barrel limit set to zero. That removes the barrel from the trip, though a bag can still be busy.</li></ul>"
        },
        {
          "h": "When extra tiles cost no extra potash",
          "body": "<p>Fertilizer is optional. For one application, divide the plot area by four, discard the fraction and add one potash. A 3 × 4 plot needs four potash. So does a 3 × 5 plot. A 4 × 4 plot needs five. If you have four potash and fifteen spawn, the 3 × 5 rectangle lets you fertilize all fifteen tiles. The calculation covers input costs. The harvest also depends on planting skill and growing conditions.</p>"
        }
      ],
      "related": [
        {
          "label": "Brewing Guide",
          "href": "/industry/brewing"
        },
        {
          "label": "Cooking Guide",
          "href": "/industry/cooking"
        },
        {
          "label": "Survive First Winter",
          "href": "/guides/survive-first-winter"
        },
        {
          "label": "Ultimate Food Guide",
          "href": "/guides/ultimate-food-guide"
        },
        {
          "label": "First Fortress Tutorial",
          "href": "/beginner-guide/first-fortress-tutorial"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode · Unmodded PC · Dwarf Fortress Wiki’s 53.17 branch",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Farming",
          "label": "Farm plots, crop selection and the potash table"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Plump_helmet",
          "label": "Plump helmets, spawn and dwarven wine"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Seed",
          "label": "Seed production, caps and hauling conflicts"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Kitchen",
          "label": "Kitchen permissions, meal recipes and storage"
        }
      ]
    },
    {
      "category": "industry",
      "id": "brewing",
      "title": "Brewing Guide",
      "summary": "Each plump helmet yields five drinks at a still. Count the plant stacks as well as the mushrooms to work out how many empty containers you need.",
      "stats": [
        "A still",
        "A brewer",
        "Brewable plants",
        "Empty barrels or watertight large pots"
      ],
      "sections": [
        {
          "h": "Make a first batch of dwarven wine",
          "body": "<p>Build a still under <strong>Workshops → Farming</strong>. Have a dwarf available for Brewing and an empty barrel or watertight large pot in reach. Open <strong>Labor → Kitchen</strong> and make sure plump helmets are allowed for brewing. Disable cooking for them if you need the next crop.</p><p>At the still, add <strong>Brew drink from plant</strong>. Plump helmets use the plant job. Fruit has a separate task and honey uses Make mead. If other plants are also eligible, check what the brewer actually took before predicting which drink you will get.</p>"
        },
        {
          "h": "Why six mushrooms can need two barrels",
          "body": "<p>One brewing job takes one plant stack and puts its output into one empty container. Each mushroom in the stack yields five units of dwarven wine. Consider these two arrangements of the same harvest, with no containers emptied or reused during brewing.</p><ul><li><strong>One stack of six.</strong> One job produces 30 drinks in one container.</li><li><strong>A stack of four and a stack of two.</strong> Two jobs produce 20 and 10 drinks in separate containers. The total is still 30.</li></ul><p>With just one empty barrel and split stacks, only one of those jobs can finish before another container becomes available. If the smaller stack goes first, you have 10 drinks, even though you started with enough plants for 30.</p>"
        },
        {
          "h": "Read a cancelled brewing job",
          "body": "<ol><li><strong>No plant.</strong> Check that the stack has not rotted, that brewing is allowed and that you chose the plant task. Check the <a href=\"/industry/farming/\">farm plot</a> if the latest crop never arrived.</li><li><strong>No container.</strong> Count empties. A barrel with some drink left in it cannot receive the next batch.</li><li><strong>Everything seems to be in stock.</strong> Inspect stockpiles set to give to this still. Once you restrict its inputs, the linked piles must supply the containers as well as the plants. A barrel elsewhere may be out of reach for this job.</li><li><strong>The job waits.</strong> Check Brewing labour and the route from the brewer to the stock, then to the still. Check burrow restrictions too.</li></ol>"
        },
        {
          "h": "Check what the kitchen took",
          "body": "<p>If the still produced wine but the drink supply keeps shrinking, open the <a href=\"/industry/cooking/\">Kitchen permissions</a> for alcohol. Wine used in meals no longer counts as drink. Brewing plump helmets can also replenish spawn until seed limits apply. If the field is still empty, inspect the seed bags separately.</p>"
        }
      ],
      "related": [
        {
          "label": "Farming Guide",
          "href": "/industry/farming"
        },
        {
          "label": "Cooking Guide",
          "href": "/industry/cooking"
        },
        {
          "label": "Survive First Winter",
          "href": "/guides/survive-first-winter"
        },
        {
          "label": "Ultimate Food Guide",
          "href": "/guides/ultimate-food-guide"
        },
        {
          "label": "Industry Chains",
          "href": "/industry/industry-chains"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode · Unmodded PC · Dwarf Fortress Wiki’s 53.17 branch",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Still",
          "label": "Still jobs, empty containers and brewing reactions"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Brewing",
          "label": "Brewer labour, batch size and cancellations"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Plump_helmet",
          "label": "Plump helmets, spawn and dwarven wine"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Stockpile",
          "label": "Stockpile links and workshop inputs"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Kitchen",
          "label": "Kitchen permissions, meal recipes and storage"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Seed",
          "label": "Seed production, caps and hauling conflicts"
        }
      ]
    },
    {
      "category": "industry",
      "id": "cooking",
      "title": "Cooking Guide",
      "summary": "Protect seeds and drinks in Labor → Kitchen, then match the meal order to the number of available stacks. Every recipe needs at least one solid ingredient.",
      "stats": [
        "A kitchen",
        "A dwarf with Cooking labour",
        "At least two eligible stacks",
        "One or more solid ingredients"
      ],
      "sections": [
        {
          "h": "Protect next season’s supplies first",
          "body": "<p>Open <strong>Labor → Kitchen</strong> before you queue meals. Turn off cooking for the seeds you need to plant and for any drinks you want to keep. Cooking alcohol converts it into food. It cannot also meet drink demand.</p><p>Check the crop itself too. If you grow <a href=\"/industry/farming/\">plump helmets</a>, protecting only the spawn still lets a cook use the mushrooms. Cooking them produces no new spawn. Leave <a href=\"/industry/brewing/\">brewing</a> enabled if you want wine and a way to recover more spawn.</p>"
        },
        {
          "h": "Choose an order by counting stacks",
          "body": "<p>At a kitchen with an available cook, choose the order that fits your ingredients. A stack is a group of items stored together. Its size tells you how many units it contains.</p><ul><li><strong>Prepare Easy Meal</strong> takes two stacks and makes biscuits.</li><li><strong>Prepare Fine Meal</strong> takes three stacks and makes stew.</li><li><strong>Prepare Lavish Meal</strong> takes four stacks and makes roast.</li></ul><p>The stacks may be of the same ingredient. At least one must be solid. Milk, syrup and wine alone cannot make a stew, even though you have three stacks.</p>"
        },
        {
          "h": "What three stacks can make",
          "body": "<p>Suppose a cook can use three stacks containing four pieces of meat, three pieces of cheese and two eggs. One fine meal job can use all three stacks to make <strong>4 + 3 + 2 = 9</strong> portions of stew. A lavish meal job still needs a fourth stack. If the cook instead uses just the meat and cheese for an easy meal, that gives seven biscuits and leaves both eggs.</p><p>These are example inputs. Check which ingredients the cook selected before counting the remainder. An order for one meal job can consume a whole stack you meant to save.</p>"
        },
        {
          "h": "When an order fails",
          "body": "<p><strong>After a permission change</strong>, check whether you disallowed a selected ingredient. This can cancel a job in progress. Recount eligible stacks before ordering a replacement. If the kitchen takes only from linked stockpiles, count what those piles can supply.</p><p><strong>When meals stay in the workshop</strong>, check the output pile. Barrels and pots hold at most 60 prepared meals. A stack of 61 cannot fit, so leave a tile free of containers in a stockpile that accepts prepared meals.</p>"
        }
      ],
      "related": [
        {
          "label": "Farming Guide",
          "href": "/industry/farming"
        },
        {
          "label": "Brewing Guide",
          "href": "/industry/brewing"
        },
        {
          "label": "Ultimate Food Guide",
          "href": "/guides/ultimate-food-guide"
        },
        {
          "label": "Survive First Winter",
          "href": "/guides/survive-first-winter"
        },
        {
          "label": "First Fortress Tutorial",
          "href": "/beginner-guide/first-fortress-tutorial"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode · Unmodded PC · Dwarf Fortress Wiki’s 53.17 branch",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Kitchen",
          "label": "Kitchen permissions, meal recipes and storage"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Cook",
          "label": "Cooking labour and meal orders"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Plump_helmet",
          "label": "Plump helmets, spawn and dwarven wine"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Stockpile",
          "label": "Stockpile links and workshop inputs"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Still",
          "label": "Still jobs, empty containers and brewing reactions"
        }
      ]
    },
    {
      "category": "industry",
      "id": "smithing",
      "title": "Smithing Guide",
      "summary": "To equip more miners, queue picks at a metalsmith’s forge. Each ordinary iron pick needs one iron bar, plus one unit of fuel at a conventional forge.",
      "stats": [
        "Iron picks",
        "Weaponsmith",
        "Anvil",
        "Coke",
        "Charcoal"
      ],
      "sections": [
        {
          "h": "Separate the workshop from the order",
          "body": "<p>Start with a conventional metalsmith’s forge built with a fire-safe anvil and fire-safe building material. Put the pick order there and check the weaponsmithing labor. Count usable metal bars and coke or charcoal already available to the forge. Budget ore processing separately.</p>"
        },
        {
          "h": "Why four bars produce only two picks",
          "body": "<p>You want four miners equipped and already own one usable pick. Order three more. You have four iron bars and two charcoal. With no other jobs consuming them, you can finish two picks, leaving two bars and no fuel. One more charcoal or coke lets you finish the last pick. Sending another dwarf to mine iron would solve the wrong problem.</p>"
        },
        {
          "h": "Check the material before changing labor",
          "body": "<p>Iron and copper both work for picks. Silver is an easy trap because it works for some other weapons. A pile of silver bars cannot fill a pick order. If your iron is reserved for a <a href=\"/industry/steel-production/\">steel batch</a>, check the supply of copper before spending it.</p><p>After the order finishes, check that each <a href=\"/industry/mining/\">miner can reach a pick</a>. A finished tool and a dwarf assigned to use it are separate checks.</p>"
        }
      ],
      "related": [
        {
          "label": "Mining Guide",
          "href": "/industry/mining"
        },
        {
          "label": "Dwarf Fortress Steel Calculator",
          "href": "/industry/steel-production"
        },
        {
          "label": "Industry Chains",
          "href": "/industry/industry-chains"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Fortress mode · Unmodded PC · Community wiki mechanics",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Pick",
          "label": "Pick materials and bar cost"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Metalsmith%27s_forge",
          "label": "Workshop requirements and fuel per forging job"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Weaponsmith",
          "label": "Jobs assigned to weaponsmiths"
        }
      ]
    },
    {
      "category": "industry",
      "id": "mining",
      "title": "Mining Guide",
      "summary": "Choose Dig for a corridor that keeps its floor. A channel opens the floor and can connect your tunnel to the level below.",
      "stats": [
        "Pick access",
        "Mining detail",
        "Channels",
        "Damp stone",
        "Warm stone"
      ],
      "sections": [
        {
          "h": "Mark the corridor on two levels",
          "body": "<p>Imagine a stockpile directly above your proposed passage. Select the passage level and check both ends against the stockpile footprint above. An ordinary dig removes wall tiles and leaves the ceiling and floor intact. If you instead channel from the stockpile level, you cut through its floor and may leave a ramp below.</p><p>For a horizontal route, mark a short stretch with Dig first. Inspect the result from above before extending it. Leave any intended vertical connection for a separate job so you can check where it lands.</p>"
        },
        {
          "h": "Three miners, two picks",
          "body": "<p>Suppose three available dwarves have the Mining work detail, but only two picks are available to that group. At most two can dig at once. If both are working, adding a fourth name cannot help. <a href=\"/industry/smithing/\">Forge another pick</a> or let one miner finish.</p><p>If nobody starts, check the work detail, an accessible pick and a walkable approach to the first marked wall. Test a single reachable wall beside the stairway before marking a second tunnel.</p>"
        },
        {
          "h": "When a tile flashes",
          "body": "<p>Pause at a damp or warm warning. Check neighboring tiles for water or magma and examine the level underneath before channeling. Trace where liquid could run if the wall vanished. A miner with an escape route can still leave an open path to your main stair. If you cannot account for the liquid, cancel that stretch and route around it.</p>"
        }
      ],
      "related": [
        {
          "label": "Smithing Guide",
          "href": "/industry/smithing"
        },
        {
          "label": "Water Engineering Guide",
          "href": "/guides/water-engineering"
        },
        {
          "label": "Fortress Design",
          "href": "/fortress/fortress-design"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Fortress mode · Unmodded PC · Community wiki mechanics",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Mining",
          "label": "Digging, channels, work details and liquid warnings"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Pick",
          "label": "Pick materials and bar cost"
        }
      ]
    },
    {
      "category": "industry",
      "id": "stoneworking",
      "title": "Stoneworking",
      "summary": "Set aside whole boulders for furniture before cutting blocks. A stoneworker can turn one rock into four blocks, but those blocks cannot become your next table.",
      "stats": [
        "Choose the workshop by the order",
        "Split a pile of five rocks",
        "Budget for the gate controls",
        "When a carver walks across the map"
      ],
      "sections": [
        {
          "h": "Choose the workshop by the order",
          "body": "<ul><li><strong>Cabinets, tables and doors.</strong> Assign a stone carver at a stoneworker’s workshop. Use the same shop for a blank slab, then have an engraver add the memorial.</li><li><strong>Building blocks.</strong> Give the block job to a stonecutter at the stoneworker’s workshop. Blocks suit walls and bridges. Reserve some for buildings that require them, such as wells and asheries.</li><li><strong>Stone mechanisms.</strong> Send suitable hard stone to a mechanic’s workshop and use a dwarf with mechanics enabled.</li></ul>"
        },
        {
          "h": "Split a pile of five rocks",
          "body": "<p>Suppose a construction plan calls for twelve blocks and you have five ordinary usable boulders. Cut three into four blocks each. That meets the building order and leaves two whole rocks for other jobs. Cutting everything would leave you short of raw material for the next furniture order. Keep ore and stone intended for other reactions out of this batch.</p>"
        },
        {
          "h": "Budget for the gate controls",
          "body": "<p>One lever uses one mechanism. Connecting it to a single bridge takes two more, so have three ready before testing that gate. Look for finished mechanisms in furniture storage. Blocks belong in a bars and blocks stockpile.</p>"
        },
        {
          "h": "When a carver walks across the map",
          "body": "<p>If most of your usable stone is in a distant excavation, try a temporary workshop there. For a permanent shop, put suitable boulders nearby. If a direct stockpile link already restricts the workshop, check which materials that pile accepts before ordering another mining job.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan a workshop wing",
          "href": "/blueprints/industry-layouts"
        },
        {
          "label": "Dig new rooms",
          "href": "/industry/mining"
        },
        {
          "label": "Gate mechanisms",
          "href": "/blueprints/defense-layouts"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Furniture list, slabs, engraving, stonecutting and temporary workshops",
          "url": "https://dwarffortresswiki.org/index.php/Stoneworker%27s_workshop"
        },
        {
          "label": "Four blocks per boulder, required buildings, economic stone and raw material limits",
          "url": "https://dwarffortresswiki.org/index.php/Blocks"
        },
        {
          "label": "Stone mechanism production, storage, lever construction and two mechanisms per link",
          "url": "https://dwarffortresswiki.org/index.php/Mechanism"
        },
        {
          "label": "Workshop input distance and linked stockpile restrictions",
          "url": "https://dwarffortresswiki.org/index.php/Stockpile"
        }
      ]
    },
    {
      "category": "industry",
      "id": "cloth-industry",
      "title": "Cloth Industry from Pig Tails",
      "summary": "Process pig tails at a farmer’s workshop and weave the thread at a loom. Save thread for sutures before making bags or clothing.",
      "stats": [
        "Harvested pig tails",
        "Farmer’s workshop",
        "Loom",
        "Clothier’s shop"
      ],
      "sections": [
        {
          "h": "Keep part of the harvest for thread",
          "body": "<p>Pig tails grow underground in summer and autumn. Check the seasonal choices on your <a href=\"/industry/farming/\">farm plot</a>. If the harvest keeps turning into dwarven ale, open <strong>Labor → Kitchen</strong> and disable brewing for pig tails while you build a thread supply. Keep another crop available for <a href=\"/industry/brewing/\">the still</a>.</p>"
        },
        {
          "h": "Choose the job for the material you have",
          "body": "<ol><li><strong>Pig tails.</strong> At the farmer’s workshop choose <strong>Process Plants</strong>. The similarly named job that processes plants into a bag is for quarry bushes. Spin Thread is for wool or hair.</li><li><strong>Pig tail thread.</strong> At a loom choose <strong>Weave Cloth (Plant Thread)</strong>. If thread disappears before you can pick the task, check for cloth. Looms weave automatically by default.</li><li><strong>Plant cloth.</strong> At the clothier’s shop order a bag or a shirt. Use <strong>Specify cloth</strong> to narrow the material. For clothing intended for a different race, check <strong>Specify size</strong> too.</li></ol>"
        },
        {
          "h": "Divide seven spools between three uses",
          "body": "<p>A <a href=\"/fortress/hospitals/\">hospital</a> uses thread for sutures and cloth for wound dressings. To control the split, turn off automatic weaving under <strong>Labor → Standing orders → Automated Workshops</strong> before the next batch.</p><p>Suppose you have seven full spools of pig tail thread. Keep two for sutures and weave the other five. Each gives one item of cloth. Two bag jobs use one cloth each, so <strong>5 − 2 = 3</strong> cloth items remain for dressings or clothing.</p><p>Those reserves are a planning choice. Count them again before starting another run. If the <a href=\"/industry/glass-industry/\">glass furnace</a> still needs an empty bag, check whether anyone has already filled the new ones with seeds.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan a farm plot",
          "href": "/industry/farming"
        },
        {
          "label": "Check brewing permissions",
          "href": "/industry/brewing"
        },
        {
          "label": "Stock a hospital",
          "href": "/fortress/hospitals"
        },
        {
          "label": "Fill bags with sand",
          "href": "/industry/glass-industry"
        },
        {
          "label": "Check workshop links",
          "href": "/industry/industry-chains"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode on PC 53.17, unmodded plant cloth production.",
      "references": [
        {
          "label": "Pig tail seasons, uses and plant data",
          "url": "https://dwarffortresswiki.org/index.php/Pig_tail"
        },
        {
          "label": "Kitchen permissions for brewing",
          "url": "https://dwarffortresswiki.org/index.php/Still"
        },
        {
          "label": "Plant processing and spinning jobs",
          "url": "https://dwarffortresswiki.org/index.php/Farmer%27s_workshop"
        },
        {
          "label": "Weaving yield and automatic jobs",
          "url": "https://dwarffortresswiki.org/index.php/Loom"
        },
        {
          "label": "Clothing, material and size controls",
          "url": "https://dwarffortresswiki.org/index.php/Clothier%27s_shop"
        },
        {
          "label": "Sutures and thread",
          "url": "https://dwarffortresswiki.org/index.php/Thread"
        },
        {
          "label": "Wound dressings and woven cloth",
          "url": "https://dwarffortresswiki.org/index.php/Cloth"
        },
        {
          "label": "Bag materials and seed storage",
          "url": "https://dwarffortresswiki.org/index.php/Bag"
        },
        {
          "label": "Bay 12 Games — 53.17 release",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "industry",
      "id": "leather-industry",
      "title": "Leather Industry",
      "summary": "Get fresh skin to a tanner first. Once it becomes leather, choose a leather works for gear or a craftsdwarf’s workshop for small trade goods.",
      "stats": [
        "Find a usable hide",
        "If the hide is still waiting",
        "Reserve leather for the right jobs",
        "Decide whether armor is worth it"
      ],
      "sections": [
        {
          "h": "Find a usable hide",
          "body": "<p>A hunt or a butchered domestic animal can supply skin. Some small animals yield no hide at all. If a large animal provides one hide, wait for tanning to finish before counting usable leather. A large skin can produce several pieces. If animal supplies are unreliable, look for finished leather in a dwarven or human caravan.</p>"
        },
        {
          "h": "If the hide is still waiting",
          "body": "<p>Build a tanner’s shop near the butcher and enable tanning for a worker. Check the tannery automation under Standing Orders. A fresh skin nearby can trigger a job automatically. If the shop misses it, queue <strong>Tan a Hide</strong> manually. Rotten skin cannot be rescued by a new order.</p>"
        },
        {
          "h": "Reserve leather for the right jobs",
          "body": "<p>A leather works makes supplies such as bags, quivers, waterskins and armor. Suppose you count four pieces of finished leather and need three leather armor jobs costing one unit each. Those jobs leave one piece. If a bag is the urgent requirement, schedule it before committing the entire stock to armor.</p>"
        },
        {
          "h": "Decide whether armor is worth it",
          "body": "<p>Leather armor is light but offers limited protection against blunt blows. Switching to leather from a rarer animal can change the item’s value without improving that protection. Save valuable material for an order where value matters and compare stronger armor options for a squad facing frequent impacts.</p>"
        }
      ],
      "related": [
        {
          "label": "Buy finished leather",
          "href": "/industry/trade-depot"
        },
        {
          "label": "Make use of animal fat",
          "href": "/industry/soap-industry"
        },
        {
          "label": "Choose armor",
          "href": "/military/armor"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Sources, small and large animals, spoilage, workshop products, armor unit cost and protection",
          "url": "https://dwarffortresswiki.org/index.php/Leather"
        },
        {
          "label": "Tanner labor, nearby hides, automatic tanning and manual fallback",
          "url": "https://dwarffortresswiki.org/index.php/Tanner%27s_shop"
        }
      ]
    },
    {
      "category": "industry",
      "id": "glass-industry",
      "title": "Glass Industry and Sand Collection",
      "summary": "Collect sand in a bag and order a green glass window directly at a glass furnace. The raw glass job makes material for a gem cutter.",
      "stats": [
        "A sand collection zone",
        "An empty bag",
        "An item hauler",
        "A glass furnace",
        "Fuel for ordinary glassmaking"
      ],
      "sections": [
        {
          "h": "Find a tile that yields sand",
          "body": "<p>Look for exposed sand such as red or white sand. Sandy loam, loamy sand and sandy clay will fail. Designate a <strong>Sand Collection</strong> zone on a reachable sand floor. One usable tile can supply repeated trips.</p><p>If the zone worked yesterday and now reports no valid sand, inspect the ground. Grass can cover the sand. A paved road over the tile clears the grass and lets collection continue.</p>"
        },
        {
          "h": "Follow the bag from the zone to the furnace",
          "body": "<p>Order <strong>Collect Sand</strong> at the glass furnace. An item hauler needs an <a href=\"/industry/cloth-industry/\">empty bag</a>. The job occupies that furnace until collection finishes. If you have a second furnace, you can dedicate one to collection.</p><p>Look in the zone for the filled bag. To move sand closer to the glassmaker, enable <strong>Sand bags</strong> in a furniture stockpile. If the furnace has <a href=\"/industry/industry-chains/\">linked suppliers</a>, check that they cover both sand bags and fuel for ordinary green glass.</p>"
        },
        {
          "h": "Budget four green glass window jobs",
          "body": "<p>Each job needs one bagful of sand. An ordinary furnace also burns one unit of charcoal or coke per glassmaking job. A magma glass furnace provides the heat without that fuel.</p><p>Suppose you have three filled bags and five bars of coke ready for the window jobs. You can finish three now and still have two bars. Collect one more bagful to finish the fourth. That leaves <strong>5 − 4 = 1</strong> bar of coke. This budget covers window production only.</p>"
        },
        {
          "h": "When the job calls for pearlash",
          "body": "<ul><li><strong>Green glass</strong> uses sand. The sand’s color makes no difference.</li><li><strong>Clear glass</strong> adds one bar of pearlash to the sand.</li><li><strong>Crystal glass</strong> uses a bar of pearlash and a rough rock crystal in place of the sand recipe. A cut gem will not work.</li></ul><p>Short on both pearlash and rock crystal? Choose green glass. If the local ground has no sand, look for bags of sand at the <a href=\"/industry/trade-depot/\">trade depot</a>. Raw glass from a caravan cannot fill a normal window order.</p>"
        }
      ],
      "related": [
        {
          "label": "Make cloth bags",
          "href": "/industry/cloth-industry"
        },
        {
          "label": "Check supplier links",
          "href": "/industry/industry-chains"
        },
        {
          "label": "Look for caravan supplies",
          "href": "/industry/trade-depot"
        },
        {
          "label": "Choose an embark site",
          "href": "/guides/best-embark-locations"
        },
        {
          "label": "Plan a workshop layout",
          "href": "/fortress/fortress-design"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode on PC 53.17, unmodded glassmaking and window jobs.",
      "references": [
        {
          "label": "Valid sand tiles, ground cover and hauling",
          "url": "https://dwarffortresswiki.org/index.php/Sand"
        },
        {
          "label": "Collection jobs, windows and furnace inputs",
          "url": "https://dwarffortresswiki.org/index.php/Glass_furnace"
        },
        {
          "label": "Glass recipes, trade and heat sources",
          "url": "https://dwarffortresswiki.org/index.php/Glass_industry"
        },
        {
          "label": "Uses and limits of raw glass",
          "url": "https://dwarffortresswiki.org/index.php/Glass"
        },
        {
          "label": "Sand bags in furniture stockpiles",
          "url": "https://dwarffortresswiki.org/index.php/Bag"
        },
        {
          "label": "Workshop input restrictions",
          "url": "https://dwarffortresswiki.org/index.php/Stockpile"
        },
        {
          "label": "Bay 12 Games — 53.17 release",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "industry",
      "id": "soap-industry",
      "title": "Soap Industry",
      "summary": "Soap needs lye and either tallow or plant oil. If your hospital is short, count the liquid in storage and check whether the kitchen is using the tallow for meals.",
      "stats": [
        "Build the lye side first",
        "Choose a fat source",
        "Work out what is missing",
        "Count soap instead of every bar"
      ],
      "sections": [
        {
          "h": "Build the lye side first",
          "body": "<p>Burn a log into ash at a wood furnace. An ashery requires a block, a barrel and a bucket to build. For the lye job itself, make another empty bucket available and supply a bar of ash. Check that a worker can perform lye making. In freezing weather, move frozen lye somewhere warm enough to thaw before trying to use it.</p>"
        },
        {
          "h": "Choose a fat source",
          "body": "<p>After butchering an animal, render fat at a kitchen. Check that the resulting tallow is reserved for soap if you also cook meals. For a plant route, use a screw press to extract oil from suitable seeds or olives. Take the chosen ingredient and lye to a soap maker’s workshop.</p>"
        },
        {
          "h": "Work out what is missing",
          "body": "<p>Suppose one barrel contains five units of lye, but you have only three units of tallow and no oil. Each soap bar consumes one unit of each ingredient, so you can make three bars and have two units of lye left. A single job can process a stack. Check actual output before repeating the order.</p>"
        },
        {
          "h": "Count soap instead of every bar",
          "body": "<p>For an ingredient condition, select Liquid as the type and Lye as the material. A count of containers would see just one barrel in this example. For finished stock, use Bars with the Soap items adjective and leave the material unrestricted. Enable soap in a bars and blocks stockpile. Hospital staff can use it to clean wounds, and cleaning uses portions of a bar.</p>"
        }
      ],
      "related": [
        {
          "label": "Wound care",
          "href": "/fortress/hospitals"
        },
        {
          "label": "Kitchen permissions",
          "href": "/industry/cooking"
        },
        {
          "label": "Make ashery blocks",
          "href": "/industry/stoneworking"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Production routes, equal ingredient units, batch jobs, work order filters, hospital use and storage",
          "url": "https://dwarffortresswiki.org/index.php/Soap"
        },
        {
          "label": "Building parts and available construction labors",
          "url": "https://dwarffortresswiki.org/index.php/Ashery"
        },
        {
          "label": "Ash, empty bucket, lye making and temperature limits",
          "url": "https://dwarffortresswiki.org/index.php/Lye"
        },
        {
          "label": "Kitchen rendering and competing food use",
          "url": "https://dwarffortresswiki.org/index.php/Tallow"
        }
      ]
    },
    {
      "category": "industry",
      "id": "trade-depot",
      "title": "Trade Depot",
      "summary": "Reserve a five-by-five depot site and adjacent wagon space. Check the approach from the map edge before you line it with traps or minecart tracks.",
      "stats": [
        "Draw the parking space first",
        "Why can pack animals get through?",
        "Move the shipment when merchants arrive",
        "Get someone to the bargaining table"
      ],
      "sections": [
        {
          "h": "Draw the parking space first",
          "body": "<p>A depot occupies 5 × 5 tiles. A wagon needs an adjacent 3 × 4 parking space. That is 25 depot tiles plus 12 parking tiles for one wagon, or 37 distinct tiles before adding its route. Keep the rectangles intact. A long strip of 37 open tiles will not fit the building.</p>"
        },
        {
          "h": "Why can pack animals get through?",
          "body": "<p>Walk the intended wagon route on the map, from the edge through the entrance to the parking area. Natural boulders, traps and tracks can block a wagon even if a pack animal gets through. Check that the depot and its construction materials are allowed. A wagon can bypass an inaccessible depot on arrival.</p>"
        },
        {
          "h": "Move the shipment when merchants arrive",
          "body": "<p>Open the depot and choose <strong>Move goods to/from depot</strong>. If gems seem missing, check the bins containing them. Selecting goods queues hauling jobs. Check the Haulers work detail if the shipment sits in storage, then confirm the goods reached the depot.</p>"
        },
        {
          "h": "Get someone to the bargaining table",
          "body": "<p>Request your broker at the depot. If you have no broker, request anyone and allow for less reliable valuations. Once the representative and goods arrive, open Trade. Pick desired goods on the left and your offer on the right. Check caravan weight and leave the merchants a profit. Their mood and the trader’s skill affect which deal they accept.</p>"
        }
      ],
      "related": [
        {
          "label": "Caravan seasons",
          "href": "/creatures/civilized-races"
        },
        {
          "label": "Fortress entrances",
          "href": "/blueprints/defense-layouts"
        },
        {
          "label": "Siege interruptions",
          "href": "/military/sieges"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Building and parking footprints, obstructions, depot permissions, bins and trade hauling",
          "url": "https://dwarffortresswiki.org/index.php/Trade_depot"
        },
        {
          "label": "Broker and alternate trader, trade screen, caravan weight, mood and profit",
          "url": "https://dwarffortresswiki.org/index.php/Trade"
        }
      ]
    },
    {
      "category": "industry",
      "id": "steel-production",
      "title": "Dwarf Fortress Steel Calculator",
      "summary": "Find the iron, flux and fuel still missing for your target. See how many pig iron jobs to run before making steel.",
      "stats": [
        "Target stock of steel",
        "Usable iron and pig iron",
        "Raw flux stones",
        "Charcoal or coke",
        "One smelter type"
      ],
      "sections": [
        {
          "h": "What to count before placing orders",
          "body": "<p>Use whole bars and stones that the smelter can actually draw from. Leave out anything reserved for another project. Count <strong>ordinary iron</strong> separately from <strong>pig iron</strong>. Each existing pig iron bar can save a preparation job, but the final reaction still needs ordinary iron.</p><p>Count loose calcite, chalk, dolomite, limestone or marble as flux. Cut blocks cannot substitute. Add charcoal and coke together for the fuel supply. If your stock consists of ore, logs or raw coal, follow the <a href=\"/guides/make-steel/\">first-batch guide</a> to prepare the inputs. The plan excludes that work and any later forging.</p>"
        },
        {
          "h": "Worked example with one steel bar already made",
          "body": "<p>Suppose you want <strong>5 steel bars in total</strong>. You already have 1 steel bar, 3 iron bars, 1 pig iron bar, 3 flux stones and 5 bars of fuel. At a regular smelter, you are <strong>one fuel bar short</strong>.</p><ol><li>You need 5 − 1 = 4 more steel bars. Each steel job makes two, so you need two steel jobs.</li><li>Reserve two ordinary iron bars for those jobs. They also need two pig iron bars. You already have one, so make one more pig iron first.</li><li>That gives three smelter jobs in all. Each uses one ordinary iron bar, one flux stone and two fuel bars. You have enough iron and flux. The fuel cost is 3 × 2 = 6 bars, with 5 available.</li></ol><p>To check this against the stockpile, pause after the pig iron job. You should have two pig iron bars, two iron bars, two flux stones and three fuel bars if nothing else used them. One steel job can run now. Bring in another fuel bar before the last job, or supply all six before you start.</p>"
        },
        {
          "h": "Need steel before the next fuel delivery?",
          "body": "<p>With the same starting stock, you can finish <strong>two new steel bars immediately</strong>. Spend the pig iron already on hand on one steel job. You now have three steel bars in all, two ordinary iron, two flux stones and three fuel bars. The next pair needs both a pig iron job and a steel job. That costs four fuel bars, so wait for one more.</p><p>To find your own stopping point, count how many jobs your iron, flux and fuel each allow. Use the smallest count. Spend one job per pair while stored pig iron lasts, then two jobs per pair. Stop at your target. With one job left and no pig iron, you can prepare a bar but cannot finish another pair.</p>"
        },
        {
          "h": "Why magma still needs fuel",
          "body": "<p>For a regular smelter, one bar of charcoal or coke provides heat and another supplies carbon in each reaction. A magma smelter supplies its own heat. Both the pig iron job and the steel job still consume carbon.</p><p>Run the same example entirely with magma and the three jobs use three fuel bars, leaving two in storage. If you split the jobs across different smelter types, count two fuel bars for each regular job and one for each magma job by hand.</p>"
        },
        {
          "h": "Check the order count by hand",
          "body": "<ul><li><strong>Steel jobs.</strong> Subtract finished steel from your target. If the target is already met, stop. Otherwise divide the missing bars by two and round up to a whole job.</li><li><strong>Pig iron jobs.</strong> Set aside one pig iron bar per steel job. Make only the missing pig iron, then run the steel jobs.</li><li><strong>Iron and flux.</strong> Add the two job counts. That sum is how many ordinary iron bars you need and also how many flux stones you need. Compare each supply separately with the stockpile.</li></ul><p>If the gap is three steel bars, two jobs make four. You finish one bar above the target. If you already have three pig iron bars for those two jobs, skip preparation and keep the spare pig iron for later.</p>"
        }
      ],
      "related": [
        {
          "href": "/guides/make-steel/",
          "label": "Make your first steel bars"
        },
        {
          "href": "/industry/smithing/",
          "label": "Use finished bars at a forge"
        },
        {
          "href": "/industry/mining/",
          "label": "Find more raw materials"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Dwarf Fortress v53 · Standard fortress recipes. This plan starts with metal bars and refined fuel and ends with steel bars.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Steel",
          "label": "Dwarf Fortress Wiki · Steel reactions and yields"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Pig_iron",
          "label": "Dwarf Fortress Wiki · Pig iron recipe"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Flux",
          "label": "Dwarf Fortress Wiki · Flux stone and trade"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Fuel",
          "label": "Dwarf Fortress Wiki · Refined fuel and magma"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Iron",
          "label": "Dwarf Fortress Wiki · Iron ore and bar yields"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Stockpile",
          "label": "Dwarf Fortress Wiki · Stockpile links"
        }
      ]
    },
    {
      "category": "industry",
      "id": "industry-chains",
      "title": "Industry Chains",
      "summary": "When a production line stalls, find the last item a dwarf actually finished. Then check who can take it, which job needs it and what else that job consumes.",
      "stats": [
        "A product to trace",
        "Input stockpile links",
        "Output stockpile links",
        "A manager for work orders"
      ],
      "sections": [
        {
          "h": "Find the first missing ingredient",
          "body": "<p>Suppose your glass furnace has sand nearby and a dwarf keeps cancelling the window job. Check the piles set to <strong>give to</strong> the furnace. Once you link an input pile, the workshop can draw only from its linked suppliers.</p><p>If the only supplier holds sand bags, even a room full of charcoal next door leaves an ordinary furnace short of fuel. Link a pile that supplies charcoal or coke, or remove the input restriction. Try one <a href=\"/industry/glass-industry/\">green glass window</a> before adding more orders.</p>"
        },
        {
          "h": "Look inside the workshop for finished goods",
          "body": "<p>Follow the links in the other direction if work finishes but the shelves stay empty. Suppose a pile takes shirts from your clothier’s shop. The shop now makes bags as well. If none of its linked destinations accepts bags, the bags can sit in the shop while a suitable unlinked pile stays empty.</p><p>Connect a destination that accepts bags. Before you order <a href=\"/industry/cloth-industry/\">more cloth</a>, see whether the bags you needed were already waiting for a hauler.</p>"
        },
        {
          "h": "Read the conditions on a waiting order",
          "body": "<p>With a manager appointed, open Work Orders and look at the conditions and how often they are checked. All conditions must pass together. For a two-job steel order, try <strong>fewer than 10 steel bars</strong> and <strong>at least 2 pig iron bars</strong>.</p><ul><li>With 9 steel and 1 pig iron, the second condition fails. Make the missing pig iron first.</li><li>With 10 steel and 2 pig iron, the first condition fails. The order can wait.</li><li>With 9 steel and 2 pig iron, both pass. Check the rest of the ingredients before counting on the output.</li></ul>"
        },
        {
          "h": "Why a target of 10 can leave you with 13",
          "body": "<p>Each steel job makes two bars. If both jobs finish and nothing else changes, <strong>9 + 2 × 2 = 13</strong> steel bars. The condition determines when the batch starts. Choose a smaller batch if you want less surplus.</p><p>Starting with pig iron already made, those two jobs at a normal smelter also need two ordinary iron bars, two flux stones and four bars of charcoal or coke. Use the <a href=\"/industry/steel-production/\">steel calculator</a> to include any <a href=\"/guides/make-steel/\">pig iron preparation</a> or switch to magma heat.</p>"
        }
      ],
      "related": [
        {
          "label": "Trace a missing brewing container",
          "href": "/industry/brewing"
        },
        {
          "label": "Check glassmaking inputs",
          "href": "/industry/glass-industry"
        },
        {
          "label": "Turn thread into bags",
          "href": "/industry/cloth-industry"
        },
        {
          "label": "Prepare iron for steel",
          "href": "/guides/make-steel"
        },
        {
          "label": "Calculate a steel batch",
          "href": "/industry/steel-production"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode on PC 53.17, unmodded workshops and example work orders.",
      "references": [
        {
          "label": "Stockpile links and workshop restrictions",
          "url": "https://dwarffortresswiki.org/index.php/Stockpile"
        },
        {
          "label": "Glass furnace inputs and window jobs",
          "url": "https://dwarffortresswiki.org/index.php/Glass_furnace"
        },
        {
          "label": "Clothier’s shop products",
          "url": "https://dwarffortresswiki.org/index.php/Clothier%27s_shop"
        },
        {
          "label": "Work order conditions, comparisons and frequency",
          "url": "https://dwarffortresswiki.org/index.php/Work_orders"
        },
        {
          "label": "Steel and pig iron reactions",
          "url": "https://dwarffortresswiki.org/index.php/Steel"
        },
        {
          "label": "Bay 12 Games — 53.17 release",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "military",
      "id": "squad-setup",
      "title": "Squad Setup",
      "summary": "For a first melee squad, give four dwarves a place to train and a month in which to do it. Use a direct Train order to check the room before setting up a rotation.",
      "stats": [
        "Militia commander",
        "Squad positions",
        "Melee uniform",
        "Training barracks",
        "Active routine"
      ],
      "sections": [
        {
          "h": "Count the commander in the first four",
          "body": "<p>Open <strong>Nobles</strong> and appoint a militia commander. Open <strong>Squads</strong> and choose <strong>Create new squad</strong>. The commander leads this first squad. Choose a uniform that matches what your fortress can supply.</p><p>Open the squad’s <strong>Positions</strong> with the face icon. For this example, keep the commander and fill three more slots. A squad holds up to ten dwarves, so six positions can stay empty. Adding someone who already belongs to another squad moves them out of it. Check their existing post first.</p><p>Select the squad and open <strong>Equip</strong>. If you made a new uniform, use <strong>Assign uniform</strong> to apply it. Inspect <a href=\"/military/armor/\">what each soldier actually wears</a> once they are on duty.</p>"
        },
        {
          "h": "Test the room with a direct order",
          "body": "<ol><li>Paint a <strong>Barracks</strong> zone in a room the squad can reach. Select the zone, add this squad and enable <strong>Training</strong> for it. Sleeping and equipment storage have separate controls.</li><li>Check the squad in the Squads menu and click the axe for <strong>Train</strong>. Let the game run. Look for drills, a demonstration or sparring. Four soldiers need not all be sparring at once.</li><li>Cancel the direct order with the crossed circle when you finish this check. The squad can now follow its routine. Leave the barracks assigned.</li></ol>"
        },
        {
          "h": "Choose how many months to commit",
          "body": "<p>With the squad selected, open <strong>Schedule</strong>. On the default routines, <strong>Constant Training</strong> calls for training all year. <strong>Staggered Training</strong> alternates three months of training with three months off. <strong>Ready</strong> keeps military gear on without scheduling drills.</p><p>For four dwarves who still have civilian jobs, I would start with Staggered Training. In a twelve-month year, two three-month training blocks give six scheduled training months per soldier. Across four positions that is <strong>24 soldier-months</strong>, compared with 48 on Constant Training. This measures the schedule. It cannot predict attendance or how much civilian work gets done.</p>"
        },
        {
          "h": "If the barracks goes quiet",
          "body": "<p>If the direct order worked, open <strong>View monthly schedule</strong> and inspect the current month in the active routine. Open the cell to check the actual order. Players can rename a cell, so its label alone can mislead you.</p><p>If the direct order also failed, check the room’s squad assignment and Training toggle again. For crossbow practice, a barracks only provides melee training. Check the squad’s archery range separately.</p>"
        }
      ],
      "related": [
        {
          "label": "Check the armor assignments",
          "href": "/military/armor"
        },
        {
          "label": "Plan a gate for the squad to guard",
          "href": "/military/defenses"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode, unmodded PC, 53.17. Default melee routines. Four soldiers are an example. Community references may retain older details.",
      "references": [
        {
          "label": "Command, positions, equipment and direct orders",
          "url": "https://dwarffortresswiki.org/index.php/Squad"
        },
        {
          "label": "Training permissions and ranged practice",
          "url": "https://dwarffortresswiki.org/index.php/Barracks"
        },
        {
          "label": "Default routines and monthly orders",
          "url": "https://dwarffortresswiki.org/index.php/Scheduling"
        },
        {
          "label": "Seasons and months",
          "url": "https://dwarffortresswiki.org/index.php/Calendar"
        },
        {
          "label": "Bay 12 Games · release and squad interface notes",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "military",
      "id": "weapons",
      "title": "Weapons",
      "summary": "Give trained axedwarves axes for lightly protected foes. Against armor, compare your spear metal with the armor or field a hammerdwarf who can fight through it.",
      "stats": [
        "Battle axes and spears",
        "Hammer weight",
        "Reanimated enemies",
        "Picks and crossbows"
      ],
      "sections": [
        {
          "h": "Start with the target",
          "body": "<p>Check the soldiers’ existing weapon skills before ordering replacements. A dwarf who lands good blows with an axe gives up that experience advantage when handed a spear.</p><ul><li><strong>Ordinary unarmored opponents.</strong> Battle axes cut broad wounds and can sever limbs. Short swords mix cuts, thrusts and pommel blows. Keep a practiced swordsdwarf in mind if you already have a good sword.</li><li><strong>A large living creature.</strong> A spear can reach organs deep inside the body. A lodged point can delay the next attack while its wielder pulls it free.</li><li><strong>Armored troops.</strong> Armor can turn a cut into a weak impact. A war hammer can break bones through protection. A good spear is another option if your metal can penetrate the armor.</li></ul>"
        },
        {
          "h": "Spend the steel where it helps",
          "body": "<p>For cutting and piercing, steel has an advantage against iron armor. Bronze and iron perform roughly alike in many matchups. A copper spear struggles against either, though a hit can still hurt. Blunt weapons benefit from density. Silver makes a heavy hammer that can tire a recruit, so consider steel for a part-time militia.</p><p>Suppose the forge has <strong>two steel bars and one silver bar</strong>. Two experienced speardwarves need weapons and an experienced hammerdwarf needs a replacement. At one bar per ordinary metal weapon, order two steel spears and one silver war hammer. That uses all three bars. If the hammerdwarf is a novice and you want steel for everyone, you need one more steel bar. This count covers weapons alone.</p>"
        },
        {
          "h": "When severed limbs can come back",
          "body": "<p>Near a necromancer, a severed body part can become another attacker. Consider a mace if keeping the battlefield clear matters most. The community’s reanimation comparisons found axes could finish fights quickly while leaving more pieces to deal with. Treat that as a tradeoff specific to those tests. A plan built around piercing vital organs is a poor fit for a reanimated corpse.</p>"
        },
        {
          "h": "Why is a weapon missing?",
          "body": "<p>Check civilian jobs before counting spares. A woodcutter needs a battle axe, a miner needs a pick and a hunter needs a crossbow. Cutting trees gives no axedwarf training. Mining skill does help a dwarf fight with a pick. Set aside separate equipment for uniforms and verify what each soldier is actually carrying.</p><p>For marksdwarves, inspect the bolts as well as the crossbow. Bolts make piercing attacks, so their material matters against armor. Give the squad room to keep shooting. In close combat a marksdwarf can end up bashing with the crossbow.</p>"
        }
      ],
      "related": [
        {
          "label": "Squad equipment",
          "href": "/military/squad-setup"
        },
        {
          "label": "Armor coverage",
          "href": "/military/armor"
        },
        {
          "label": "Steel production",
          "href": "/industry/steel-production"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Fortress mode on PC, unmodded. Ordinary fortress weapons and a metal-only forge order. Mechanics follow the 53.17 community wiki. Examples are hypothetical.",
      "references": [
        {
          "label": "Weapon attacks, materials, forge costs, civilian tools and combat comparisons",
          "url": "https://dwarffortresswiki.org/index.php/Weapon"
        },
        {
          "label": "Necromancer sieges and reanimated remains",
          "url": "https://dwarffortresswiki.org/index.php/Siege"
        }
      ]
    },
    {
      "category": "military",
      "id": "armor",
      "title": "Armor",
      "summary": "With twelve iron bars and four soldiers, you can forge a mail shirt and helm for each. Four breastplates use the same stock and leave nothing for helmets. Check the uncovered areas before placing the order.",
      "stats": [
        "Armorsmith",
        "Metalsmith’s forge",
        "Iron bars",
        "Forge fuel",
        "Assigned uniform"
      ],
      "sections": [
        {
          "h": "Decide which body parts need cover",
          "body": "<p>Check the armor already in use. A breastplate covers the torso. A mail shirt reaches the torso, neck, upper arms and upper legs. I would start with mail if four recruits have no body armor and iron is scarce.</p><p>There is a tradeoff. Flexible mail helps against cuts but offers less protection from a crushing blow than rigid plate. If the recruits already have mail and helms, a breastplate over mail adds a rigid layer on the torso. It will not fill an empty hand or foot slot.</p>"
        },
        {
          "h": "Spend twelve bars at the forge",
          "body": "<p>Suppose an armorsmith has twelve spare iron bars, an ordinary metalsmith’s forge and enough fuel. These are two alternative orders for four dwarves.</p><ul><li><strong>Mail and helms.</strong> Four mail shirts at two bars each use eight bars. Four helms at one bar each use the last four. Eight forging jobs need eight units of fuel.</li><li><strong>Breastplates.</strong> Four breastplates at three bars each use all twelve bars in four jobs. Allow four units of fuel. Adding four helms would raise the total to sixteen bars and eight units of fuel.</li></ul><p>Each ordinary forging job here uses one unit of coke or charcoal. This count begins with finished bars. Smelting, weapons, shields and the rest of the uniform need their own budgets.</p>"
        },
        {
          "h": "Fill the gaps in the uniform",
          "body": "<p>A helm and mail shirt still leave hands, lower arms, feet and lower legs exposed. Gauntlets extend from hands onto lower arms. High boots reach the lower legs. Low boots stop at the feet.</p><p>Under <strong>Equip</strong>, use <strong>Add uniform</strong> to define the kit, then <strong>Assign uniform</strong> to give it to the selected squad. A generic footwear entry covers both feet. Do the same for handwear. Each soldier needs their own equipment even if you alternate their shifts.</p>"
        },
        {
          "h": "Find out why a soldier is missing gear",
          "body": "<ol><li>Select the squad, open <strong>Equip</strong> and inspect the soldier’s <strong>Details</strong>. If nothing is assigned for that slot, compare your stock with the material and item you requested. An exact match rule can leave the slot empty.</li><li>If an item is assigned but unworn, check the <a href=\"/military/squad-setup/\">duty routine</a> and access to the item. A soldier on civilian duty may have no reason to collect it yet.</li><li>For missing boots, check the version before changing the entire uniform. Bay 12 fixed soldiers failing to remove conflicting shoes in 53.12. On 53.17 I would check the actual assignment first.</li></ol>"
        }
      ],
      "related": [
        {
          "label": "Set up duty and training",
          "href": "/military/squad-setup"
        },
        {
          "label": "Budget steel production",
          "href": "/industry/steel-production"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Unmodded fortress mode, PC 53.17. Iron at an ordinary forge. The order comparison covers selected pieces only. Community tables may contain older notes.",
      "references": [
        {
          "label": "Coverage, layers and armor types",
          "url": "https://dwarffortresswiki.org/index.php/Armor"
        },
        {
          "label": "Forge costs, labor and fuel",
          "url": "https://dwarffortresswiki.org/index.php/Metalsmith%27s_forge"
        },
        {
          "label": "Item table · bars to make each piece",
          "url": "https://dwarffortresswiki.org/index.php/Melt_item"
        },
        {
          "label": "Uniform templates and equipment status",
          "url": "https://dwarffortresswiki.org/index.php/Squad"
        },
        {
          "label": "Bay 12 Games · April 14 boot fix and November 9 release",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "military",
      "id": "defenses",
      "title": "Defenses",
      "summary": "To close an entrance with solid ground under it, use a raising bridge. A retracting bridge disappears and leaves the floor below open. Check the direction, link the lever and try both positions before a siege.",
      "stats": [
        "Solid anchor edge",
        "Raising bridge",
        "Interior lever",
        "Three mechanisms",
        "Mechanic"
      ],
      "sections": [
        {
          "h": "Face the wall across the corridor",
          "body": "<p>Imagine a roofed passage three tiles wide, running north to south. The fortress is south. Leave solid walls to the east and west. Build a bridge three tiles across and two tiles along the passage, over the existing floor.</p><p>Choose <strong>raise south</strong> so the southern row becomes a wall. The selected edge needs solid support. When raised, this bridge gives you a barrier three tiles wide, one tile thick and one level high. Choosing east or west instead would put the wall along the side of the passage and leave a route around it.</p><p>A retracting span makes sense over a gap where you want to remove the crossing. In this corridor, you need to add an obstacle to the existing floor.</p>"
        },
        {
          "h": "Count building materials and mechanisms separately",
          "body": "<p>For the deck, multiply width by length, divide by four, round down and add one. This three-by-two bridge has six tiles. Six divided by four is 1.5, so set aside <strong>two building materials</strong>, such as two stone blocks. A four-by-two bridge uses three blocks because eight divided by four is already two before adding one.</p><p>For a single bridge and a new lever, budget <strong>three mechanisms</strong>. One builds the lever. Two more connect it to the bridge. If you have only two mechanisms, you can build the lever but cannot finish the link.</p>"
        },
        {
          "h": "Make a test pull from inside",
          "body": "<ol><li>Build the lever on an accessible tile inside the fortress, away from the bridge. Name it for the gate it controls.</li><li>Select the lever, choose <strong>Link lever</strong> and click the completed bridge. Let a mechanic finish the link. Check that the right bridge appears in the lever’s linked buildings.</li><li>Clear the deck and keep traffic away. Choose <strong>Pull lever</strong>. A dwarf must reach the lever and pull it, then the bridge takes time to respond. Watch the southern edge for a wall across all three tiles.</li><li>Check the footprint again before pulling a second time. Confirm that the passage reopens. Raising can throw occupants and lowering can crush them.</li></ol>"
        },
        {
          "h": "Find the route the gate missed",
          "body": "<p>With the gate up, trace a path from the outside to the stairs. Look for a side tunnel, another entrance or a route over the top. The wall blocks only its own row and level.</p><p>Give the order while the deck is clear. A sufficiently large creature standing on it can prevent movement. Keep a <a href=\"/military/squad-setup/\">trained squad</a> inside as a fallback if the gate never closes.</p>"
        }
      ],
      "related": [
        {
          "label": "Train a reserve squad",
          "href": "/military/squad-setup"
        },
        {
          "label": "Check the guards’ armor",
          "href": "/military/armor"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode, unmodded PC, 53.17. Proposed dry, roofed corridor on one level. The design assumes a clear deck. Community references may retain older details.",
      "references": [
        {
          "label": "Direction, material formula and movement hazards",
          "url": "https://dwarffortresswiki.org/index.php/Bridge"
        },
        {
          "label": "Linking, pulling and device delays",
          "url": "https://dwarffortresswiki.org/index.php/Lever"
        },
        {
          "label": "Mechanism cost per lever and link",
          "url": "https://dwarffortresswiki.org/index.php/Mechanism"
        },
        {
          "label": "Bay 12 Games · lever interface and 53.17 release",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "military",
      "id": "sieges",
      "title": "Sieges",
      "summary": "When the siege warning appears, find anyone still outside and check the route home. Watch the walls for miners and the ditch for builders.",
      "stats": [
        "Goblin siege triggers",
        "Civilian burrows",
        "Invader construction",
        "Safe reopening"
      ],
      "sections": [
        {
          "h": "Who can reach this fortress?",
          "body": "<p>Start with the neighbors shown at embark. An army has to reach your site on the world map. Even a large town can escape a particular enemy if terrain cuts off every approach. A moat on your local map is a separate problem for troops that have already arrived.</p><p>For goblins, the default population threshold is <strong>80 on Normal</strong> and <strong>40 on Hard</strong>. Both presets also require two earlier raids by that civilization before its first siege. Meeting those conditions still leaves a chance of an ambush. Check the save’s enemy settings for changes to population triggers, minimum raids and whether civilizations can attack. Undead can arrive before the usual population threshold.</p>"
        },
        {
          "h": "Bring the work indoors",
          "body": "<p>Pause and locate woodcutters, hunters and haulers on the exposed side. Give civilians an active burrow with food, drink and jobs inside. Check the positions of the workers themselves before shutting the entrance. Burrows limit job choices, and dwarves can still walk outside the painted tiles.</p><p>Suppose the dormitory and brewery both belong to the burrow, but the only path between them crosses the courtyard. A trip for a drink can take someone into the open. Keep the dormitory and an indoor supply of drinks together on the protected side, then check the route again. Keep reserves for a missed delivery, too. A caravan may skip the visit if the siege lasts through its arrival window.</p>"
        },
        {
          "h": "Watch where the attack is going",
          "body": "<ul><li><strong>Blocks appear at the ditch.</strong> Engineers can lay floors over a gap or build stairs up a wall. Watch the landing on your side and move defenders to cover it.</li><li><strong>Miners leave the gate.</strong> Check the rock beside your tunnels. Invaders with digging enabled can cut through natural walls, opening a shortcut behind the entrance.</li><li><strong>A ram heads for a construction.</strong> Pick an inner fallback position before the breach. Keep a route from there to the occupied rooms clear of outside traffic.</li></ul><p>See the <a href=\"/military/defenses/\">entrance design guide</a> to plan a second barrier before the next attack.</p>"
        },
        {
          "h": "When can hauling resume?",
          "body": "<p>The SIEGE tag can disappear once the remaining attackers have decided to retreat. They still have to walk off the map. Follow their exit and inspect new stairs, gaps and routes to the depot before releasing outside jobs. Repair the shortcut that actually got used first.</p>"
        }
      ],
      "related": [
        {
          "label": "Defensive entrances",
          "href": "/military/defenses"
        },
        {
          "label": "Squad orders",
          "href": "/military/squad-setup"
        },
        {
          "label": "Trade depot access",
          "href": "/industry/trade-depot"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Fortress mode on PC, unmodded. Default Normal and Hard enemy settings for the goblin example. Mechanics follow the 53.17 community wiki. Examples are hypothetical.",
      "references": [
        {
          "label": "Siege routes, exceptions, caravans and retreat",
          "url": "https://dwarffortresswiki.org/index.php/Siege"
        },
        {
          "label": "Difficulty presets, population triggers and raid minimums",
          "url": "https://dwarffortresswiki.org/index.php/Difficulty"
        },
        {
          "label": "Burrow assignments and travel between jobs",
          "url": "https://dwarffortresswiki.org/index.php/Burrow"
        },
        {
          "label": "Bay 12 Games, Siege Update of November 3, 2025",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "military",
      "id": "war-animals",
      "title": "War Animals",
      "summary": "For a first escort, choose an uncaged adult dog with the war training option. Assign a trainer, check the training location, then assign the trained animal to a dwarf.",
      "stats": [
        "Which animals qualify?",
        "Prepare the training job",
        "Choose an escort or a fixed post",
        "Why is nobody following the woodcutter?"
      ],
      "sections": [
        {
          "h": "Which animals qualify?",
          "body": "<p>Open Pets/Livestock and inspect the available training icons. A tame animal still needs a species that supports war training. Hunting and war are separate choices. A puppy has to grow up first. A wild animal in a cage needs taming before you consider the extra training.</p>"
        },
        {
          "h": "Prepare the training job",
          "body": "<p>Enable animal training for an available dwarf. For an eligible uncaged animal, provide an animal training zone or use its existing pasture. A second zone over the pasture is unnecessary. Choose war training in the animal list. Pick a particular trainer if you need to control who takes the job.</p>"
        },
        {
          "h": "Choose an escort or a fixed post",
          "body": "<p>A trained war animal is more aggressive than an ordinary animal. For an escort, assign it through the dwarf’s Work Animals panel or the livestock list and check its actual location. Work animals can also visit meeting areas. For a fixed position, use a pasture and verify that the animal stays where the approach needs watching.</p>"
        },
        {
          "h": "Why is nobody following the woodcutter?",
          "body": "<p>Check for a finished training job, an individual assignment and a conflicting pasture. A trained dog without a work assignment may follow the trainer. If you intend to transfer it from a gate post, remove the pasture assignment and check it again on the next trip. An escort may buy time to escape, but a dangerous route can still cost you the animal.</p>"
        }
      ],
      "related": [
        {
          "label": "Civilian protection",
          "href": "/military/defenses"
        },
        {
          "label": "Squad routines",
          "href": "/military/squad-setup"
        },
        {
          "label": "Caravan animals",
          "href": "/industry/trade-depot"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Eligible species, age, training zones and pastures, owner assignments and movement",
          "url": "https://dwarffortresswiki.org/index.php/Animal_trainer"
        },
        {
          "label": "War training eligibility and increased aggression",
          "url": "https://dwarffortresswiki.org/index.php/War_animal"
        }
      ]
    },
    {
      "category": "military",
      "id": "megaproject-defenses",
      "title": "Megaproject Defenses",
      "summary": "Plan the retreat before choosing a moat, crushing bridge or minecart lane. Walk through what your squad will do if the main defense fails with enemies already inside it.",
      "stats": [
        "What if nobody enters the moat?",
        "Can you shut off the flow?",
        "When an atom smasher loses",
        "A cart lane needs a recovery plan"
      ],
      "sections": [
        {
          "h": "What if nobody enters the moat?",
          "body": "<p>Start with a dry trench and watch the next approach. In version 53, a siege with engineers can build a crossing. Miners can cut through natural rock and constructed walls. Station a reserve inside the perimeter with a route to the sides of the trench. Filling it with magma makes a fall more dangerous for defenders too.</p>"
        },
        {
          "h": "Can you shut off the flow?",
          "body": "<p>A lever pull does not close a floodgate immediately. Even a dropped item can jam the gate open. For a magma moat, check the gate and exposed mechanism for magma safety and trace where overflow would go with the gate stuck. Keep the control room and retreat path outside that area.</p>"
        },
        {
          "h": "When an atom smasher loses",
          "body": "<p>Lowering a raising bridge can crush creatures beneath it, including your own dwarves. A single creature of size 1,200,000 or greater on the bridge can block operation. Lowering onto one that large can dismantle the bridge itself. The limit applies to individuals. A crowd of small targets does not combine into one oversized target. Keep a separate inner barrier.</p>"
        },
        {
          "h": "A cart lane needs a recovery plan",
          "body": "<p>A speeding minecart can injure a creature that fails to dodge. Low traffic designations still allow dwarves onto tracks, and a derailed cart can scatter its load. Separate the track from hauling routes and check where loose cargo could land. If recovering a cart requires a civilian to cross the active lane, redesign the route before using it in a siege.</p>"
        }
      ],
      "related": [
        {
          "label": "Read a siege force",
          "href": "/military/sieges"
        },
        {
          "label": "Check magma supply",
          "href": "/guides/lava-engineering"
        },
        {
          "label": "Plan a fallback",
          "href": "/blueprints/defense-layouts"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Engineer crossings and mining attacks",
          "url": "https://dwarffortresswiki.org/index.php/Siege"
        },
        {
          "label": "Dry trenches and risks to defenders",
          "url": "https://dwarffortresswiki.org/index.php/Moat"
        },
        {
          "label": "Obstruction, delay and magma exposure",
          "url": "https://dwarffortresswiki.org/index.php/Floodgate"
        },
        {
          "label": "Crushing, deconstruction and individual size limits",
          "url": "https://dwarffortresswiki.org/index.php/Bridge"
        },
        {
          "label": "Track access, collisions and scattered cargo",
          "url": "https://dwarffortresswiki.org/index.php/Minecart"
        }
      ]
    },
    {
      "category": "creatures",
      "id": "civilized-races",
      "title": "Civilized Races",
      "summary": "Choose a dwarven civilization for its embark supplies. Then check which neighbors can reach you before setting aside goods for trade.",
      "stats": [
        "Choosing your home civilization",
        "Planning for friendly caravans",
        "Sorting a mixed shipment",
        "Reading the gaps on the map"
      ],
      "sections": [
        {
          "h": "Choosing your home civilization",
          "body": "<p>In an unmodded fortress you start with a dwarven civilization. Compare the items offered by each available civilization on the site selection screen before settling on a loadout. Dwarves, elves, humans, goblins and kobolds found the main civilizations, and individuals can join a different group over time. A visitor’s species alone tells you little about political ties.</p>"
        },
        {
          "h": "Planning for friendly caravans",
          "body": "<p>Friendly elves normally trade in spring, humans in summer and dwarves in autumn. Access and progress matter for foreign caravans. If you settle in spring, plan to support the fort until autumn even when humans and elves appear nearby. An early foreign visit is a bonus.</p>"
        },
        {
          "h": "Sorting a mixed shipment",
          "body": "<p>Suppose your best stone crafts sit in a wooden bin. For an elven caravan, offer plain stone pieces individually. Check decorations for animal materials and leave the wooden bin off the offer. A container can travel to the depot without becoming part of the deal.</p>"
        },
        {
          "h": "Reading the gaps on the map",
          "body": "<p>Goblins may send child snatchers before you see a siege. Watch exposed paths while the fort is small. Kobolds steal goods and live in caves that can be missing from the embark neighbor list. If items disappear, check the route from the stockpile to the surface even when the neighbor list looks quiet.</p>"
        }
      ],
      "related": [
        {
          "label": "Trade depot",
          "href": "/industry/trade-depot"
        },
        {
          "label": "Siege warning signs",
          "href": "/military/sieges"
        },
        {
          "label": "Cavern communities",
          "href": "/creatures/underground-creatures"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Founding peoples, playable civilizations, supplies and kobold caves",
          "url": "https://dwarffortresswiki.org/index.php/Civilization"
        },
        {
          "label": "Caravan seasons, accessibility and elven restrictions on containers and decorations",
          "url": "https://dwarffortresswiki.org/index.php/Trade"
        },
        {
          "label": "Early child snatchers and later sieges",
          "url": "https://dwarffortresswiki.org/index.php/Goblin"
        }
      ]
    },
    {
      "category": "creatures",
      "id": "underground-creatures",
      "title": "Underground Creatures",
      "summary": "If a weaver heads into a newly opened cavern, check the loom’s web collection job. Identify what made the silk and trace the return path before sending anyone after it.",
      "stats": [
        "Cave spider silk",
        "Crundles and troglodytes",
        "Animal people",
        "Water and air routes",
        "Magma sea wildlife"
      ],
      "sections": [
        {
          "h": "Why did a worker go downstairs?",
          "body": "<p>With a loom and weaving labor enabled, available webs can trigger collection automatically. Open <strong>Labor → Standing Orders → Automated Workshops</strong> and turn off <strong>Automatically collect webs</strong> while you inspect the opening. Check each loom for an existing collection task and suspend it. Removing a cloth stockpile alone will leave the job possible.</p><p>Check the web’s label. Some webs can already be present at embark where web makers live, so a strand alone tells you little about when a spider passed through. A first breach reveals only part of a cavern.</p>"
        },
        {
          "h": "What did you find?",
          "body": "<ul><li><strong>Cave spider.</strong> These tiny spiders leave silk and can bite. A giant cave spider is a separate predator that shoots webs to immobilize prey and has venomous fangs. Leave its silk alone until the approach is secure.</li><li><strong>Crundles.</strong> These small climbing creatures travel in packs. Even a group that backs away can interrupt workers, and an unarmed dwarf is vulnerable. Check the top of a low wall before relying on it.</li><li><strong>Troglodytes.</strong> Groups in the upper caverns can rush entrances. Pull unarmed workers away from the approach and check who is guarding it.</li><li><strong>Forgotten beast.</strong> These individually generated megabeasts need a separate assessment. Read the <a href=\"/creatures/forgotten-beasts/\">body and attack warnings</a> before committing a squad.</li></ul>"
        },
        {
          "h": "What if the first contact says Hostile?",
          "body": "<p>The community wiki describes small tribes of underground animal people that can carry the Hostile label while ignoring unprovoked dwarves. Give them room and watch what they do. A breach can also be followed by a separate ambush from any cavern layer. Attackers such as olm men may stay hidden until close, so a quiet first encounter gives no assurance about the next trip. Avoid chasing a retreating group into the water.</p>"
        },
        {
          "h": "Where can the next group enter?",
          "body": "<p>A default world has three cavern layers. World generation can change that count. The creature data list troglodytes at underground depths 1–2 in dry caverns and crundles at 2–3 in wet or dry caverns. These describe possible habitats. A layer number alone cannot predict what you will meet. Open map edges allow more creatures to enter. A native swimmer can appear in cavern water connected to a map edge. Bay 12 fixed a problem in 53.01 that sometimes kept cavern creatures from entering. If an older version seemed unusually quiet, scout the route again after updating.</p><p>Imagine a silk trail on a dry bank with a pool behind it. A low wall across the bank still leaves water, climbing routes and open air. Check the entire height to the ceiling for fliers and whether the pool connects around the wall. If you cannot control those approaches, close the branch back to the fort and leave collection suspended. Keep the main stairs separate so a creature below an open shaft cannot disrupt routine traffic there.</p>"
        },
        {
          "h": "Check the magma works separately",
          "body": "<p>The magma sea has its own residents, including fire imps and magma crabs. A rare magma man has a hard obsidian exterior and dangerous physical attacks. Inspect access from the magma side before reopening a work area, even if every route to the ordinary caverns is closed.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan a cavern entrance",
          "href": "/world/caverns"
        },
        {
          "label": "Magma access",
          "href": "/world/magma"
        },
        {
          "label": "Fortress defenses",
          "href": "/military/defenses"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Fortress mode on PC, unmodded. Default world generation unless customized. Encounter behavior depends on the group. Mechanics follow the 53.17 community wiki. Examples are hypothetical.",
      "references": [
        {
          "label": "Web labels, initial webs and automated collection",
          "url": "https://dwarffortresswiki.org/index.php/Web"
        },
        {
          "label": "Cave spider vermin and bites",
          "url": "https://dwarffortresswiki.org/index.php/Cave_spider"
        },
        {
          "label": "Giant cave spider web attacks",
          "url": "https://dwarffortresswiki.org/index.php/Giant_cave_spider"
        },
        {
          "label": "Crundle packs and climbing",
          "url": "https://dwarffortresswiki.org/index.php/Crundle"
        },
        {
          "label": "Troglodyte habitat and attacks",
          "url": "https://dwarffortresswiki.org/index.php/Troglodyte"
        },
        {
          "label": "Cavern layers, visibility, migration, entrances and stair safety",
          "url": "https://dwarffortresswiki.org/index.php/Cavern"
        },
        {
          "label": "Tribal encounters and the Hostile label",
          "url": "https://dwarffortresswiki.org/index.php/Animal_person"
        },
        {
          "label": "Cavern ambushes and retreat into water",
          "url": "https://dwarffortresswiki.org/index.php/Ambush"
        },
        {
          "label": "Generated forgotten beasts",
          "url": "https://dwarffortresswiki.org/index.php/Forgotten_beast"
        },
        {
          "label": "Magma sea residents",
          "url": "https://dwarffortresswiki.org/index.php/Magma_sea"
        },
        {
          "label": "Magma man composition and attacks",
          "url": "https://dwarffortresswiki.org/index.php/Magma_man"
        },
        {
          "label": "Bay 12 Games, November 3, 2025 entry fix in 53.01",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "creatures",
      "id": "forgotten-beasts",
      "title": "Forgotten Beasts",
      "summary": "Read the beast’s body material, movement and special attack separately. A fragile creature can still harm a squad before the first blow lands.",
      "stats": [
        "Generated bodies",
        "Flight and webbing",
        "Dust and venom",
        "Trap exceptions"
      ],
      "sections": [
        {
          "h": "Where can a forgotten beast appear?",
          "body": "<p>Forgotten beasts are individually generated underground megabeasts. They can appear in caverns or in the deeper region the community calls HFS. Reclaiming an old fortress also carries a chance of finding one on arrival. On a reclaim, check the existing tunnels before sending workers down, even if your new group has yet to open a cavern.</p><p>The game pauses with an announcement when a beast becomes visible. Check its location. Some stay underground without approaching your rooms. The <strong>Megabeasts can attack</strong> difficulty setting controls ordinary forgotten beast attacks separately from civilization invasions.</p>"
        },
        {
          "h": "What can the body survive?",
          "body": "<p>Ash or steam can fall apart on the first hit. A rock or metal body can withstand much more punishment, and a shapeless mass can be hard to injure. Read the material even when the animal in the description sounds familiar.</p><p>Imagine a walking beast of stone in an isolated chamber and a flying beast of ash above an open stair. Check the stair first. The stone creature might survive a long fight, but the flier has a route into occupied space. Inspect the air above ledges and pits as well as the walking paths.</p>"
        },
        {
          "h": "How can the attack reach a dwarf?",
          "body": "<ul><li><strong>Webs.</strong> A web shooter can fire at a target it cannot walk to. Pull observers back from exposed ledges across a gap. The shooter resists webs itself.</li><li><strong>Deadly dust.</strong> A cloud can throw dwarves against walls. Keep the squad out of the cloud’s path and away from drops.</li><li><strong>Venom, blood or secretions.</strong> Check which hazard the description actually names. Symptoms vary by beast. Some contaminants can spread through contact with spatters, so inspect the return route before sending haulers through the fight site.</li><li><strong>Fire.</strong> A body made of fire can be fragile and still endanger nearby dwarves when it dies. Avoid a close finish if the creature is staying away.</li></ul>"
        },
        {
          "h": "Will the trap corridor work?",
          "body": "<p>Expect a beast to avoid ordinary traps. A webbed trap can catch a beast that does not spin webs, an exception that makes the creature’s own abilities important. For an existing gate, check that the bridge raises into a wall. A retracting deck leaves open space. A beast standing on or under the bridge can prevent it from moving, so close it while the crossing is clear.</p><p>Use the <a href=\"/guides/forgotten-beasts/\">cavern defense walkthrough</a> for a check on civilian jobs and military orders and a worked example with two entrances.</p>"
        }
      ],
      "related": [
        {
          "label": "Cavern access",
          "href": "/world/caverns"
        },
        {
          "label": "Forgotten beast containment",
          "href": "/guides/forgotten-beasts"
        },
        {
          "label": "Defensive gates",
          "href": "/military/defenses"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Fortress mode on PC, unmodded. Creature identification, including a reclaim and a gate already in place. Mechanics follow the 53.17 community wiki. Examples are hypothetical.",
      "references": [
        {
          "label": "Forgotten beast appearance, body materials, attack types and trap avoidance",
          "url": "https://dwarffortresswiki.org/index.php/Forgotten_beast"
        },
        {
          "label": "Difficulty and megabeast attacks",
          "url": "https://dwarffortresswiki.org/index.php/Difficulty"
        },
        {
          "label": "Raising and retracting bridges",
          "url": "https://dwarffortresswiki.org/index.php/Bridge"
        }
      ]
    },
    {
      "category": "creatures",
      "id": "titans",
      "title": "Titans",
      "summary": "When the titan announcement pauses the game, inspect the surface approach and the creature’s body. Close a clear raising bridge before the titan reaches it.",
      "stats": [
        "Find the exposed route",
        "Which gate can still move?",
        "Read the material and the attack together",
        "If the trap hall fails"
      ],
      "sections": [
        {
          "h": "Find the exposed route",
          "body": "<p>Titans are generated surface megabeasts. Population and wealth attract them, and one can also appear during a reclaim. An announcement comes when the creature becomes visible. Locate anyone outside and check open courtyards, pasture routes and roof access before resuming. With a flier, trace the space above the walls too.</p>"
        },
        {
          "h": "Which gate can still move?",
          "body": "<p>Imagine a titan already standing on your outer drawbridge. A titan on or under the span can prevent it from moving. Check the inner crossing immediately. Once it is clear, raise it to make a wall. A retracting bridge leaves an opening that a flier could cross. Confirm the barrier actually formed.</p>"
        },
        {
          "h": "Read the material and the attack together",
          "body": "<p>A creature made of powder may break apart quickly. A hard metal body can survive repeated hits. Against a web shooter, pull melee soldiers out of reach even if the body looks fragile. If the creature has a venomous attack, look for spatters before reopening the approach. Some generated effects can spread by contact.</p>"
        },
        {
          "h": "If the trap hall fails",
          "body": "<p>Titans can destroy buildings and generally avoid traps. Webbed traps can trigger on a titan that cannot spin webs. Unless you already have that combination, keep workers behind walls and assess containment before offering battle. To change future attacks, the megabeast setting also affects forgotten beasts. Advanced world generation lets you set the titan count for a new world.</p>"
        }
      ],
      "related": [
        {
          "label": "Entrance defenses",
          "href": "/military/defenses"
        },
        {
          "label": "Squad setup",
          "href": "/military/squad-setup"
        },
        {
          "label": "Underground counterpart",
          "href": "/creatures/forgotten-beasts"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Surface arrival, reclaim, generated threats, flight, webbing, venom, traps and bridge limits",
          "url": "https://dwarffortresswiki.org/index.php/Titan"
        },
        {
          "label": "Raised wall versus retracted floor",
          "url": "https://dwarffortresswiki.org/index.php/Bridge"
        },
        {
          "label": "Shared megabeast attack setting",
          "url": "https://dwarffortresswiki.org/index.php/Difficulty"
        }
      ]
    },
    {
      "category": "creatures",
      "id": "necromancers",
      "title": "Necromancers",
      "summary": "If corpses keep getting up, check who can see the remains before sending more soldiers. Keep your corpse stockpile inside and inspect every route from the battlefield to the fort.",
      "stats": [
        "Check the combat log",
        "Locate exposed remains",
        "Check bridge direction",
        "Inspect hauling routes",
        "Review visitors and residents"
      ],
      "sections": [
        {
          "h": "Why a quiet battlefield can turn dangerous",
          "body": "<p>Look in the combat log for a gesture followed by a corpse starting to move. A necromancer can animate visible organic remains. Even a detached head or hand can be a candidate. A count of intact bodies can understate the danger.</p><p>An ambusher can raise the dead while still hidden. If you see movement near an outdoor corpse pile, stop sending haulers to that pile while you investigate. A missing enemy marker gives you little assurance.</p>"
        },
        {
          "h": "Check the gate before pulling the lever",
          "body": "<p>Imagine a road to the gate and a second entrance through a side tunnel. A raising bridge guards the road. Your corpse stockpile sits just outside it.</p><ol><li>Check for dwarves still on the bridge or stranded beyond it. Raising the bridge can throw anyone on the deck into the air.</li><li>Once clear, activate the linked lever and confirm the bridge actually forms a wall across the road. A retracting bridge removes its floor instead. Check what lies beneath it.</li><li>Inspect the side tunnel. Closing one of two independent entrances still leaves one way inside. Keep the hauling crew back until you can account for both routes.</li></ol><p>If the stockpile stays outside, closing the gate still leaves the bodies exposed to a necromancer on the road. Move storage behind an interior wall when the route is safe.</p>"
        },
        {
          "h": "Why a burrow can still send a dwarf outside",
          "body": "<p>Suppose you assign two indoor work areas to the same burrow but their only connecting corridor passes through the courtyard. A dwarf may leave the marked tiles to get between those areas. Trace the walk yourself. Use one connected interior workspace during the threat, and check actual dwarf positions before closing exits.</p>"
        },
        {
          "h": "If the next corpse rises indoors",
          "body": "<p>Check for a necromancer among visitors and residents as well as outside attackers. A citizen can learn necromancy by reading a text containing the secrets of life and death. Review the books available in your library before assuming a gate failed.</p>"
        }
      ],
      "related": [
        {
          "href": "/military/defenses",
          "label": "Fortress defenses"
        },
        {
          "href": "/military/sieges",
          "label": "Sieges"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Fortress mode, v53.17 community reference. The road and tunnel are a layout example. Check your own bridge and paths before sealing a gate.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Necromancer",
          "label": "Dwarf Fortress Wiki · Animation, ambushes and residents"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Bridge",
          "label": "Dwarf Fortress Wiki · Raising and retracting bridges"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Burrow",
          "label": "Dwarf Fortress Wiki · Travel outside assigned tiles"
        }
      ]
    },
    {
      "category": "creatures",
      "id": "werebeasts",
      "title": "Werebeasts",
      "summary": "After a werebeast attack, check each bite for torn tissue. Separate exposed dwarves before the next full moon, even if their injuries have healed.",
      "stats": [
        "When the warning arrives",
        "Which injuries transmit the curse?",
        "Keep the next full moon out of the ward",
        "When the patient looks healthy again"
      ],
      "sections": [
        {
          "h": "When the warning arrives",
          "body": "<p>A werebeast can ambush from the surface and stay hidden until spotted. A carrier can even arrive with a caravan and transform inside. Check where the attacker actually is before closing the perimeter. Move civilians away from the fight and inspect internal routes to crowded rooms.</p>"
        },
        {
          "h": "Which injuries transmit the curse?",
          "body": "<p>The curse can originate with a deity or pass from a transformed creature through a bite. Check the combat record for the bite itself.</p><ul><li><strong>Torn skin, fat or muscle from a bite.</strong> Treat the bitten dwarf as infected. Expect a transformation at the next full moon.</li><li><strong>A bruise or dent alone.</strong> That bite does not transmit the curse. Read on for other attacks on the same dwarf.</li><li><strong>Scratches or shaking.</strong> These can cause injuries without transmitting the curse. Check for a separate tearing bite before clearing the patient.</li></ul>"
        },
        {
          "h": "Keep the next full moon out of the ward",
          "body": "<p>If one patient has a scratched arm and another has a bite that tore skin, separate the second patient from the shared recovery area. If the account is incomplete, keep that patient apart too. Provide supplies for ordinary days and avoid relying on furniture as the only barrier. A transformed werebeast can destroy buildings.</p>"
        },
        {
          "h": "When the patient looks healthy again",
          "body": "<p>Transformations restore the body, and the beast changes back when the full moon ends. The underlying curse persists. Keep a record of confirmed cases before returning anyone to shared quarters or squad practice. There is no ordinary cure.</p>"
        }
      ],
      "related": [
        {
          "label": "Treatment rooms",
          "href": "/fortress/hospitals"
        },
        {
          "label": "Defensive gates",
          "href": "/military/defenses"
        },
        {
          "label": "Squad routines",
          "href": "/military/squad-setup"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Origins, surface and caravan encounters, bites and tissue damage, lunar transformations, building destruction and isolation",
          "url": "https://dwarffortresswiki.org/index.php/Werebeast"
        }
      ]
    },
    {
      "category": "creatures",
      "id": "dragons",
      "title": "Dragons",
      "summary": "Move dwarves and livestock off the dragon’s approach. A dragon walks on the ground, but its fire can reach a ledge above the target and set nearby grass alight.",
      "stats": [
        "Look beyond the target tile",
        "Choose where to meet it",
        "Keep the trap corridor empty",
        "Should you train a captured dragon?"
      ],
      "sections": [
        {
          "h": "Look beyond the target tile",
          "body": "<p>Dragonfire spreads in a cone and can cross two adjacent levels. Check the tiles above the approach, especially if the entrance sits below a pasture or a firing position. Expect the dragon to stay on the ground. Its breath has a different reach.</p>"
        },
        {
          "h": "Choose where to meet it",
          "body": "<p>Compare a grass apron with a clear stone passage. A shield can block a blast, yet the grass around a soldier can burn. If a fight is unavoidable, use the stone approach and move bystanders out of the line of fire. Spears and crossbows give you piercing attacks that can reach vital organs. The dragon can still be dangerous in melee.</p>"
        },
        {
          "h": "Keep the trap corridor empty",
          "body": "<p>Dragons can trigger cage traps. If your entrance already has a prepared trap route, clear the animals and workers from it. A blast aimed at an animal can destroy the cage or mechanism before the dragon reaches the trap. Inspect any damaged route before relying on it for the next approach.</p>"
        },
        {
          "h": "Should you train a captured dragon?",
          "body": "<p>A dragon can receive hunting or war training, but a civilization with little experience of the species may struggle to tame it. Check where a trained animal might breathe fire during a fight. If its route runs through a busy meeting area or across grass beside the fortress, keep the capture contained until you have a safer position.</p>"
        }
      ],
      "related": [
        {
          "label": "Shield and weapon choices",
          "href": "/military/weapons"
        },
        {
          "label": "Gate planning",
          "href": "/military/defenses"
        },
        {
          "label": "Working animals",
          "href": "/military/war-animals"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Ground movement, piercing attacks, cage trap vulnerability, difficult training and danger from trained dragons",
          "url": "https://dwarffortresswiki.org/index.php/Dragon"
        },
        {
          "label": "Cone spread across levels, terrain ignition and limits of a shield",
          "url": "https://dwarffortresswiki.org/index.php/Dragonfire"
        }
      ]
    },
    {
      "category": "world",
      "id": "world-generation",
      "title": "World Generation",
      "summary": "For a first fortress, try a Small map with mineral occurrence set to Everywhere. If you want a busy past to explore, give history more time and watch how many sites survive.",
      "stats": [
        "Choose the scale of the world",
        "Decide what you want to find",
        "Is it restarting or just taking a while?",
        "Keep a promising result"
      ],
      "sections": [
        {
          "h": "Choose the scale of the world",
          "body": "<p>Select <strong>Create new world</strong> from the main menu. A Small map spans 65 by 65 region tiles, or 4,225 in all. Medium spans 129 by 129, or 16,641. Those counts describe the whole world. They do not predict how fast your fortress will run. Larger worlds generally take longer to generate, and distant events can still cost simulation time during play.</p>"
        },
        {
          "h": "Decide what you want to find",
          "body": "<ul><li><strong>First metalworking project.</strong> Choose Everywhere to make ores and gems common. Mineral occurrence also affects which metals civilizations can use and which items you may see when preparing to embark.</li><li><strong>Ruins to explore.</strong> Allow a longer history so civilizations have time to settle, fight and abandon sites. Some megabeasts may die in those years. If a young world with more surviving monsters matters more to you, try a shorter history.</li></ul>"
        },
        {
          "h": "Is it restarting or just taking a while?",
          "body": "<p>A rising rejection count means candidate worlds failed the generation criteria. If you changed the constraints under <strong>Detailed mode</strong>, try returning to <strong>Basic options</strong> and generating with a preset. If years are already advancing, the map passed that stage. The history setting is a maximum. You can interrupt history and save early if the world has developed enough for your plans.</p>"
        },
        {
          "h": "Keep a promising result",
          "body": "<p>Inspect the finished map using the legend. Select <strong>Play now</strong> to start there or exit to the main menu to use it later. Both choices save the world.</p>"
        }
      ],
      "related": [
        {
          "label": "Compare embark biomes",
          "href": "/world/biomes"
        },
        {
          "label": "Check the water table",
          "href": "/world/aquifers"
        },
        {
          "label": "Explore a generated world",
          "href": "/adventure-mode/quests-exploration"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded PC world generation for Fortress and Adventure modes. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Map dimensions, mineral settings, history and saving",
          "url": "https://dwarffortresswiki.org/index.php/World_generation"
        },
        {
          "label": "Basic options and Detailed mode",
          "url": "https://dwarffortresswiki.org/index.php/Advanced_world_generation"
        }
      ]
    },
    {
      "category": "world",
      "id": "biomes",
      "title": "Biomes",
      "summary": "Check each tile in your embark rectangle. A forest edge can supply timber beside a dry plain, while a mountain tile adds rock without providing soil.",
      "stats": [
        "Read a boundary on the map",
        "Keep a usable starting tile",
        "Separate vegetation from temperature",
        "Compare the two sides of a forest"
      ],
      "sections": [
        {
          "h": "Read a boundary on the map",
          "body": "<p>A biome groups terrain with particular plants and animals. Move the pointer across the proposed site and compare vegetation, water, soil and the stone layers. A biome boundary can add a resource, but the same stone layers can extend across it. If you want flux, check for flux on the site instead of counting biome names.</p>"
        },
        {
          "h": "Keep a usable starting tile",
          "body": "<p>A rectangle made entirely of mountain, ocean or lake terrain cannot take a normal embark. Mountains have abundant ore but lack soil. If your plan needs early crops and wood, shift toward accessible land with soil and include part of a broadleaf or conifer forest. Check the resulting rectangle again before accepting.</p>"
        },
        {
          "h": "Separate vegetation from temperature",
          "body": "<p>A desert indicates low rainfall and sparse plant growth. It can still be cold. Check the climate before relying on surface water. A temperate river may freeze part of the year, while murky pools in a hot dry region can disappear in summer.</p>"
        },
        {
          "h": "Compare the two sides of a forest",
          "body": "<p>Suppose both sides offer wood, but one is more savage and the other has evil surroundings. Savagery and alignment both contribute to the surroundings label. Evil regions can add hazardous weather. For a first farm, look for a quieter, non-evil side with soil and verify the water supply there too.</p>"
        }
      ],
      "related": [
        {
          "label": "Seasonal water",
          "href": "/world/weather-climate"
        },
        {
          "label": "Check for aquifers",
          "href": "/world/aquifers"
        },
        {
          "label": "Starting sites",
          "href": "/guides/best-embark-locations"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Embark tiles, vegetation, ore and soil, terrain exclusions, drainage, surroundings and stone continuity",
          "url": "https://dwarffortresswiki.org/index.php/Biome"
        },
        {
          "label": "Temperature effects on pools and rivers",
          "url": "https://dwarffortresswiki.org/index.php/Climate"
        },
        {
          "label": "Regional hazards in evil surroundings",
          "url": "https://dwarffortresswiki.org/index.php/Weather"
        }
      ]
    },
    {
      "category": "world",
      "id": "caverns",
      "title": "Caverns",
      "summary": "If you want underground grazing, discover a cavern with floor fungus and close the access tunnel. You can grow grazing cover inside your fortress without sending the herd into the cavern.",
      "stats": [
        "Separate exploration tunnel",
        "First layer · floor fungus",
        "Second layer · cave moss",
        "Unsmooth stone with mud"
      ],
      "sections": [
        {
          "h": "When to stop digging",
          "body": "<p>Decide what you need from the cavern before your miner reaches it. If you want grass for grazers, look for <strong>floor fungus</strong> in the first layer. Once you discover a cavern containing it, the fungus can spread to suitable ground elsewhere underground. You can wall off the access tunnel at that point.</p><p>For a scouting trip, use a separate tunnel instead of extending your central stairs straight into unknown space. If you intend to keep exploring for timber, wait until you can spare defenders. Giant cave spiders and other creatures can make even the first layer dangerous.</p>"
        },
        {
          "h": "Check above and below the opening",
          "body": "<p>A wall across a side passage addresses that passage only. Inspect the bottom of your main stairs one level at a time. Flying creatures can reach a staircase through an opening underneath it, even when you see no walking path from the cavern floor.</p><p>Imagine you found two connections, a horizontal mining tunnel and an open stair shaft. After closing the tunnel you still have the shaft. Trace it from the cavern ceiling back toward your living quarters before counting the cavern as isolated.</p>"
        },
        {
          "h": "Which room can support an underground herd?",
          "body": "<p>Compare two empty underground rooms, each five tiles wide and four long. One has natural soil. The other has a smoothed stone floor. Each has 20 tiles, but only the soil room offers 20 possible growing spots for floor fungus as it stands. Choose that room and wait for visible growth before moving your grazers.</p><p>If you only have rock, look for <strong>unsmoothed stone with mud</strong>. Adding more mud to an already muddy tile does not speed growth. The tile count measures potential cover. It cannot tell you how many animals the room will feed.</p>"
        },
        {
          "h": "If the floor stays bare",
          "body": "<p>First confirm that the cavern you discovered actually contained the plant you want. Check the floor material next. Digging deeper will not fix a smoothed floor. If you specifically want <strong>cave moss</strong>, look in the second layer. Grazers can eat either plant, so I would stop at floor fungus if feeding the herd is the only goal.</p>"
        }
      ],
      "related": [
        {
          "label": "Check the magma forge footprint",
          "href": "/world/magma"
        },
        {
          "label": "Plan your mining routes",
          "href": "/industry/mining"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "scope": "Fortress Mode, v53.17 community references. The room example assumes empty tiles underground. Growth and animal capacity depend on your map.",
      "datePublished": "2026-05-24",
      "lastUpdated": "2026-12-18",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Cavern",
          "label": "Dwarf Fortress Wiki · Exploration, layers, barriers and flying creatures"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Floor_fungus",
          "label": "Dwarf Fortress Wiki · First-layer grazing cover and soil requirements"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Cave_moss",
          "label": "Dwarf Fortress Wiki · Second-layer grazing cover and mud conditions"
        }
      ]
    },
    {
      "category": "world",
      "id": "magma",
      "title": "Magma Guide",
      "summary": "A magma forge needs an opening under an outer tile. Check the position and depth before digging another channel or moving an anvil.",
      "stats": [
        "3 × 3 forge",
        "Eight outer positions",
        "4/7 minimum depth",
        "Magma-safe anvil"
      ],
      "sections": [
        {
          "h": "Mark the footprint on two levels",
          "body": "<p>Plan a three-by-three magma forge on the workshop level. Count nine positions and cross out the center. That leaves eight possible positions for the heat opening. You only need one. Check the tile directly below it, one level down. The magma there must be at least <strong>4/7</strong> deep.</p><p>For example, choose the northwest corner. Put your cursor on that corner and look down one level without moving sideways. If the deep magma is below the center instead, try shifting the planned footprint one tile before changing the pool.</p>"
        },
        {
          "h": "Three layouts that look almost right",
          "body": "<ul><li><strong>7/7 below the center only.</strong> The depth is enough, but the position fails. Move the plan so the opening falls on the outer ring.</li><li><strong>3/7 below an open corner.</strong> The position works but the depth is short by one step. Look for a deeper spot.</li><li><strong>4/7 below a solid corner floor.</strong> The depth and position work, but the floor separates the forge from its heat source. Plan an opening at that position before construction.</li></ul>"
        },
        {
          "h": "Check materials and protect the opening",
          "body": "<p>Choose magma-safe construction materials and a magma-safe anvil. If an unusual artifact anvil is missing from the list, check its material before blaming the layout.</p><p>Allow for a fall or a creature coming up from below. The workshop itself does not seal the hole. Keep the planned opening away from through traffic and check access from the magma side before putting the forge into service.</p><p>The forge draws heat without consuming the magma. If a working setup loses depth, inspect the pool and its connections before planning regular top-ups for smithing.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan smithing jobs",
          "href": "/industry/smithing"
        },
        {
          "label": "Check steel production",
          "href": "/industry/steel-production"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "scope": "Fortress Mode, v53.17 community references. Placement checks for a magma forge. The examples assume a single possible heat opening.",
      "datePublished": "2026-05-24",
      "lastUpdated": "2026-12-18",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Magma_forge",
          "label": "Dwarf Fortress Wiki · Anvil, construction materials and placement"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Magma",
          "label": "Dwarf Fortress Wiki · Workshop heat, depth, access and consumption"
        }
      ]
    },
    {
      "category": "world",
      "id": "aquifers",
      "title": "Aquifer Guide",
      "summary": "When a damp stair cancels, inspect the aquifer type before digging again. Seal a light layer one level at a time. Look for a dry route around heavy water first.",
      "stats": [
        "Read the warning before resuming",
        "Seal a narrow light crossing",
        "Trace a leak that appears in the floor",
        "When water beats the builders"
      ],
      "sections": [
        {
          "h": "Read the warning before resuming",
          "body": "<p>An aquifer is a layer of water-bearing soil or stone. At embark, examine the tiles within the rectangle. A varied aquifer designation means both light and heavy types occur in the area. Damp stone can cancel a stair designation. Keep that interruption available while scouting so you can inspect each new exposure.</p>"
        },
        {
          "h": "Seal a narrow light crossing",
          "body": "<ol><li>Keep the first shaft small. A rough light aquifer wall can supply water to its north, south, east and west neighbors and directly below. A diagonal alone does not feed the tile.</li><li>Work one level at a time. Replace exposed leaking sides with constructed walls or smooth suitable stone. Check the same footprint at every damp level before widening anything below.</li><li>Watch for returning water. Keep the first level immediately beneath an unsealed layer narrow. Leave space below that before opening a broad workshop floor.</li></ol>"
        },
        {
          "h": "Trace a leak that appears in the floor",
          "body": "<p>Imagine a dry-looking stair with a new storeroom one level beneath the aquifer. The room extends east beyond the sealed shaft. Look directly above the wet tiles on that eastern side. A rough aquifer wall there can drip into the room. Seal the source above before spending labor replacing the floor.</p>"
        },
        {
          "h": "When water beats the builders",
          "body": "<p>Heavy aquifers can flood a cut almost immediately. Stop widening the hole if construction keeps stalling. Probe a different part of the embark for a dry crossing, especially across a biome boundary. If none exists, a pump method needs to keep the work area dry long enough to seal the sides. Prepare that system separately before exposing more wall.</p>"
        }
      ],
      "related": [
        {
          "label": "Site boundaries",
          "href": "/world/biomes"
        },
        {
          "label": "Dig a pilot shaft",
          "href": "/industry/mining"
        },
        {
          "label": "Fortress access",
          "href": "/fortress/fortress-design"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Embark labels, damp cancellations, light flow directions, sealing, heavy bypass and pumping methods",
          "url": "https://dwarffortresswiki.org/index.php/Aquifer"
        }
      ]
    },
    {
      "category": "world",
      "id": "weather-climate",
      "title": "Weather and Climate",
      "summary": "Check the climate before counting a river or pond as winter water. Then plan outdoor jobs around the weather your dwarves actually face.",
      "stats": [
        "Will the pond last through summer?",
        "Will the river still flow in winter?",
        "When to bring work under cover",
        "If the rain looks strange"
      ],
      "sections": [
        {
          "h": "Will the pond last through summer?",
          "body": "<p>With temperature simulation enabled, murky pools in a scorching climate dry up immediately. A river behaves differently and can still supply water. In a hot, dry biome a pool can shrink during the dry season and refill with ordinary rain. If that pool is your only supply, store water before summer and look for a second source.</p>"
        },
        {
          "h": "Will the river still flow in winter?",
          "body": "<p>Temperate rivers and pools may freeze for part of the year. In cold regions the thaw can be short. In freezing climates, investigate underground sources or a way to melt ice. Do this while the original supply is still usable. A dwarf caught in freezing water can die, so check outdoor water jobs before the freeze.</p>"
        },
        {
          "h": "When to bring work under cover",
          "body": "<p>Ordinary rain can clean exposed tiles and upset dwarves caught outside. Snowstorms add a danger of freezing. If your starting supplies are scattered over a snowy embark, make shelter and a short covered route the priority before scheduling distant hauling.</p>"
        },
        {
          "h": "If the rain looks strange",
          "body": "<p>Evil surroundings can generate unusual rain and clouds whose effects vary by world. A cloud and a shower can have different effects in the same region. Suspend exposed work and keep a protected water reserve. A normal rain plan that relies on ponds refilling can fail here.</p>"
        }
      ],
      "related": [
        {
          "label": "Choose a biome",
          "href": "/world/biomes"
        },
        {
          "label": "Winter supplies",
          "href": "/guides/survive-first-winter"
        },
        {
          "label": "Water engineering",
          "href": "/guides/water-engineering"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Temperature setting, seasonal effects and differences among scorching, hot, temperate, cold and freezing regions",
          "url": "https://dwarffortresswiki.org/index.php/Climate"
        },
        {
          "label": "Rain, snow exposure, ice danger and generated evil weather",
          "url": "https://dwarffortresswiki.org/index.php/Weather"
        }
      ]
    },
    {
      "category": "adventure-mode",
      "id": "character-creation",
      "title": "Character Creation",
      "summary": "For a first adventure, choose Hero for directions and Normal for the starting budget. Match one weapon to a skill, then check how your character will handle a fall into water.",
      "stats": [
        "A playable world",
        "A starting site",
        "A destiny",
        "A difficulty",
        "A skill and gear plan"
      ],
      "sections": [
        {
          "h": "Choose guidance and starting points separately",
          "body": "<p><strong>Destiny</strong> answers “How will I find my way?” Hero gives compass guidance to nearby sites. Choose Ordinary if you want to navigate without it. If the character you want disappears when you change destiny, try Ordinary before discarding the world. Starting site restrictions can limit the choices.</p><p><strong>Difficulty</strong> sets three separate budgets. If you want compass help with fewer points, try Hero with Hard. For more room to experiment without directions, try Ordinary with Easy.</p><ul><li><strong>Hard</strong> gives 15 attribute, 35 skill and 55 equipment points.</li><li><strong>Normal</strong> gives 35 attribute, 95 skill and 255 equipment points.</li><li><strong>Easy</strong> gives 105 attribute, 161 skill and 1,255 equipment points.</li></ul><p>Moving from Hard to Normal gives you 20 more attribute points, 60 more skill points and 200 more equipment points. If only your gear is over budget, try changing the loadout first. You may prefer to keep the smaller skill and attribute budgets.</p>"
        },
        {
          "h": "Build a traveler around one weapon",
          "body": "<p>For a first trip between settlements, try a member of a human civilization. Check the available starting weapons before settling on a specialty. A weapon archetype distributes skill and attribute points for you. Blank slate gives you a reason to inspect each choice yourself.</p><ol><li><strong>Pick a matched pair.</strong> For a spear, look for Spearman. For a sword, look for Swordsman. If your chosen weapon is missing, change the weapon and skill together or check a different civilization.</li><li><strong>Plan for the first missed attack.</strong> Pair a shield with Shield User if available. Check Dodger if you prefer to evade. Fighter supports melee across weapons, while the weapon skill is specific to your choice.</li><li><strong>Check awareness.</strong> Observer helps you anticipate attacks. If your plan depends on seeing a charge coming, compare the Observer rank on two presets before choosing between them.</li></ol>"
        },
        {
          "h": "The river test for a blank slate",
          "body": "<p>Imagine your traveler can either take a longer dry route or follow a bank above deep water. Check the actual Swimmer rank, even if you chose a preset.</p><ul><li><strong>Novice:</strong> a controlled swim and a fall have different risks. A stunned novice can start drowning. Take the dry route if a fall is plausible.</li><li><strong>Adequate:</strong> this is the threshold the wiki documents for avoiding that panic response while stunned. It does not guarantee a safe crossing. Check for a way out before entering.</li></ul><p>If both presets carry the same weapon and only one reaches Adequate, pick that one for the river route. On the dry route you might instead favor the better Observer. This is a choice between two hypothetical characters, not a claim about the ranks of a named preset.</p>"
        },
        {
          "h": "Before you start as an outsider",
          "body": "<p>Look for a backpack and waterskin in your starting equipment. An outsider has a broad weapon selection but lacks those starting items. If you want to learn the controls before solving a supply problem, choose a civilization and check its gear list instead.</p>"
        }
      ],
      "related": [],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Adventure Mode · v53 reference for the Destiny and Difficulty screens. Use the values shown in your build if they differ. Suggested choices are examples.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Adventurer_mode",
          "label": "Dwarf Fortress Wiki · Destiny, difficulty budgets, civilization and archetypes"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Swimmer",
          "label": "Dwarf Fortress Wiki · Swimming ranks and falls into water"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Observer",
          "label": "Dwarf Fortress Wiki · Anticipating attacks"
        }
      ]
    },
    {
      "category": "adventure-mode",
      "id": "combat-guide",
      "title": "Adventure Mode Combat",
      "summary": "Check your footing before aiming. Choose a body part and an attack together, then decide whether the extra accuracy is worth the time.",
      "stats": [
        "Dodge space",
        "Aimed attacks",
        "Quick or precise",
        "Opportunity markers"
      ],
      "sections": [
        {
          "h": "Would you fight here?",
          "body": "<p>Imagine an enemy at the end of a narrow ledge and a broad patch of ground behind you. If you still have room to choose, make the enemy come to you on the broad ground. A successful dodge can take you over an edge into a pit or water. A better Dodger skill helps you avoid blows, but the landing still matters.</p>"
        },
        {
          "h": "Read the target and the attack together",
          "body": "<p>In an aimed attack, choose a body part and then examine the attacks available against it. Look for the difficulty label on the actual move. If you see a <strong>!</strong> on a body part, inspect the next list. The opening belongs to a particular attack. Picking a different attack against that same part can waste it.</p><p>Suppose you planned to hit the head, but that attack looks difficult and an arm shows an opening. Check which move has the advantage on the arm. If your immediate goal is to land a hit, I would take the favorable arm attack instead of committing to a difficult head strike.</p>"
        },
        {
          "h": "Choose how much time to spend",
          "body": "<ul><li><strong>Quick</strong> trades power for speed. Use it when you want a shorter commitment and can accept a weaker hit.</li><li><strong>Heavy</strong> hits harder but takes longer. Consider it when the target already looks easy to hit.</li><li><strong>Precise</strong> improves accuracy at a large time cost. If a target looks difficult, compare another body part before choosing this option.</li></ul><p>Before attacking again, check your new position. If you are now beside a drop, reconsider where the next dodge could end.</p>"
        }
      ],
      "related": [
        {
          "label": "Choose starting combat skills",
          "href": "/adventure-mode/character-creation"
        },
        {
          "label": "Plan your next journey",
          "href": "/adventure-mode/quests-exploration"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "scope": "Adventure Mode, v53.17 community references. Use the attack choices shown in your build. Examples assume an opponent with a head and arms.",
      "datePublished": "2026-05-24",
      "lastUpdated": "2026-12-18",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Combat",
          "label": "Dwarf Fortress Wiki · Aimed attacks, openings and attack styles"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Combat_skill",
          "label": "Dwarf Fortress Wiki · Dodger and falls across levels"
        }
      ]
    },
    {
      "category": "adventure-mode",
      "id": "survival",
      "title": "Adventure Survival",
      "summary": "Before leaving a settlement, fill a waterskin, pack food and pick a place to sleep. Turn back while you can still reach shelter in daylight.",
      "stats": [
        "Leave with a usable drink",
        "Pack food for the return",
        "Choose a crossing while rested",
        "Let the daylight decide"
      ],
      "sections": [
        {
          "h": "Leave with a usable drink",
          "body": "<p>A human traveler can drink from a stream or a town well. At a well, interact with the bucket to lower and raise it, then use the filled bucket to refill the waterskin. Check the contents before moving on. In freezing country, a campfire can melt snow or frozen supplies.</p>"
        },
        {
          "h": "Pack food for the return",
          "body": "<p>Use the eating and drinking menu to see which supplies are usable. Set aside a return meal before committing to a detour. Butchering can supply meat from a suitable carcass, but relying on a hunt adds another task before dark. Goblins have different requirements and can go without food and drink.</p>"
        },
        {
          "h": "Choose a crossing while rested",
          "body": "<p>A novice swimmer can lose the ability to swim when stunned. If a route ends at a drop into water, look for a bridge or check upstream for a crossing. Regroup on the far bank before continuing.</p>"
        },
        {
          "h": "Let the daylight decide",
          "body": "<p>Suppose you reach a village late and the next lead is beyond a river. Reduced night vision makes an ambush harder to see. Ask a resident for permission to stay overnight and use the sleep option indoors. Drowsiness gets worse without sleep. Resume the search after resting rather than spending the night exposed to wildlife.</p>"
        }
      ],
      "related": [
        {
          "label": "Travel companions",
          "href": "/adventure-mode/companions"
        },
        {
          "label": "Finding your target",
          "href": "/adventure-mode/quests-exploration"
        },
        {
          "label": "Character skills",
          "href": "/adventure-mode/character-creation"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Adventurer mode on PC, community references for 53.17. Menu names can vary by build. Human traveler unless specified. Examples are planning advice.",
      "references": [
        {
          "label": "Drowsiness, night visibility, wildlife, drinking and goblin needs",
          "url": "https://dwarffortresswiki.org/index.php/Adventure_mode"
        },
        {
          "label": "Well bucket, campfire thawing and bridge crossings",
          "url": "https://dwarffortresswiki.org/index.php/Adventurer_mode_gameplay"
        },
        {
          "label": "Butchering and novice swimming limitations",
          "url": "https://dwarffortresswiki.org/index.php/Adventurer_mode_character_creation"
        },
        {
          "label": "Permission to sleep in a building",
          "url": "https://dwarffortresswiki.org/index.php/Talking"
        }
      ]
    },
    {
      "category": "adventure-mode",
      "id": "quests-exploration",
      "title": "Quests and Exploration",
      "summary": "Ask about local troubles, then ask where the person or site is. A rumor gives you a lead. A commander’s assignment also gives you someone to report back to.",
      "stats": [
        "Get a lead you can follow",
        "Narrow the search twice",
        "Choose help for the trip",
        "Close a service assignment"
      ],
      "sections": [
        {
          "h": "Get a lead you can follow",
          "body": "<p>In conversation, choose <strong>Inquire about any troubles</strong>. A local might mention an abduction or a nearby conflict. Bring up that incident and ask for directions. If the speaker refers you to someone else, follow the referral before leaving the settlement. Check what your character actually knows in the quest log. An outsider starts without the usual local information.</p>"
        },
        {
          "h": "Narrow the search twice",
          "body": "<p>Suppose you are looking for a named creature. Ask for its whereabouts to find the site and region. On arrival, ask a local the same question. They may point to a particular building. If the answer says the target is moving, checking every house in the last town may waste the remaining daylight. Get a more recent report before choosing your next stop.</p>"
        },
        {
          "h": "Choose help for the trip",
          "body": "<p>If the lead involves a prisoner, mention the abduction to a warrior and ask for help with the rescue. After freeing the prisoner, bring up the journey together to ask about living family members. Reaching the prison and getting the rescued person home are separate milestones.</p>"
        },
        {
          "h": "Close a service assignment",
          "body": "<p>For a quest from your squad commander, return after completing the objective and give a report about your service. Check that the agreement disappears before asking for another. A commander can run out of assignments. Ask residents about fresh troubles if that happens.</p>"
        }
      ],
      "related": [
        {
          "label": "Travel supplies",
          "href": "/adventure-mode/survival"
        },
        {
          "label": "Recruit a guide",
          "href": "/adventure-mode/companions"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Adventurer mode on PC, community references for 53.17. Menu names can vary by build. Examples are planning advice.",
      "references": [
        {
          "label": "Troubles, incident discussion and referrals",
          "url": "https://dwarffortresswiki.org/index.php/Talking"
        },
        {
          "label": "Quest log, whereabouts, moving targets, prisoner rescue and reporting to commanders",
          "url": "https://dwarffortresswiki.org/index.php/Quest"
        },
        {
          "label": "Outsider knowledge and daylight limitations",
          "url": "https://dwarffortresswiki.org/index.php/Adventure_mode"
        }
      ]
    },
    {
      "category": "adventure-mode",
      "id": "companions",
      "title": "Companion Systems",
      "summary": "Ask for a guide if you need directions to a destination. Ask someone to join an adventure if you want company after you reach it.",
      "stats": [
        "Who do you control?",
        "Match the invitation to the job",
        "Regroup at river crossings",
        "End a travel agreement"
      ],
      "sections": [
        {
          "h": "Who do you control?",
          "body": "<p>You can add another character during party creation and choose whose home the group starts from. A recruited traveler follows an agreement, while a hearthperson has sworn allegiance. Choose a starting party member when you want direct control over another character.</p>"
        },
        {
          "h": "Match the invitation to the job",
          "body": "<p>Use <strong>Ask listener to join you</strong> and choose a destination or an adventure. A guide’s job ends at the destination. If you are looking for help with an abduction, discuss the incident with a warrior instead. A rescue agreement ends once the prisoner has a home.</p>"
        },
        {
          "h": "Regroup at river crossings",
          "body": "<p>Imagine you cross a bridge and a companion is missing on the far bank. Check the companion list for their direction and whether they are above or below you. Distant companions can drop off the list. Return to the crossing and wait in a sheltered spot before traveling on. If the party keeps separating, try the next bridge upstream and gather everyone before fast travel.</p>"
        },
        {
          "h": "End a travel agreement",
          "body": "<p>Speak directly to a companion and bring up the journey together. Use the option to cancel the agreement when you want to part ways. If a guide already left on arrival, choose the adventure invitation when recruiting your next traveling partner.</p>"
        }
      ],
      "related": [
        {
          "label": "Explore a rumor",
          "href": "/adventure-mode/quests-exploration"
        },
        {
          "label": "Form a starting party",
          "href": "/adventure-mode/character-creation"
        },
        {
          "label": "River crossings",
          "href": "/adventure-mode/survival"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Adventurer mode on PC, community references for 53.17. Menu names can vary by build. The gameplay reference retains older interface details. No key bindings assumed. Examples are planning advice.",
      "references": [
        {
          "label": "Invitations and ending the journey",
          "url": "https://dwarffortresswiki.org/index.php/Talking"
        },
        {
          "label": "Adding party members and choosing a starting home",
          "url": "https://dwarffortresswiki.org/index.php/Adventurer_mode_character_creation"
        },
        {
          "label": "Controlled party, hearthpeople, guide agreements, distance and river crossings",
          "url": "https://dwarffortresswiki.org/index.php/Adventurer_mode_gameplay"
        },
        {
          "label": "Warrior assistance for a rescue",
          "url": "https://dwarffortresswiki.org/index.php/Quest"
        }
      ]
    },
    {
      "category": "mods",
      "id": "best-mods",
      "title": "Best Mods",
      "summary": "For fortress construction, start with DFHack’s buildingplan when materials are missing, suspendmanager when jobs block each other, or Quickfort when you repeat a layout.",
      "stats": [
        "Best for laying out rooms early",
        "Best for construction that blocks access",
        "Best for a repeated bedroom wing",
        "When to use the Workshop instead"
      ],
      "sections": [
        {
          "h": "Best for laying out rooms early",
          "body": "<p>Choose <strong>buildingplan</strong> if you want to place a row of beds before the carpenter finishes them. The plan waits for suitable items and assigns them as they become available. If a bed stays suspended, inspect its material and quality filters before ordering more furniture.</p>"
        },
        {
          "h": "Best for construction that blocks access",
          "body": "<p>Choose <strong>suspendmanager</strong> for a wall whose corner may become unreachable. When enabled, it can delay jobs that would block access to another construction and resume jobs after temporary problems clear. If buildingplan also runs, a plan can still wait after all its materials arrive. Check the construction sequence before forcing it to resume.</p>"
        },
        {
          "h": "Best for a repeated bedroom wing",
          "body": "<p>Use <strong>gui/blueprint</strong> to record an existing section and <strong>gui/quickfort</strong> to preview the result elsewhere. Check the highlighted area against the stairs before applying it. The blueprint can inherit buildingplan material filters. If the new wing stalls, inspect those filters before assuming the layout is faulty.</p>"
        },
        {
          "h": "When to use the Workshop instead",
          "body": "<p>These are tools in the same DFHack release. If your goal is different artwork or a new creature, start with the corresponding Steam Workshop category. Check requirements and use a trial world before committing a save. For a management problem, try one tool against one stalled job first so you can tell what changed.</p>"
        }
      ],
      "related": [
        {
          "label": "Install DFHack",
          "href": "/mods/dfhack-installation"
        },
        {
          "label": "Workshop world mods",
          "href": "/mods/steam-workshop-guide"
        },
        {
          "label": "Compare graphics packs",
          "href": "/mods/graphics-packs"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "PC Fortress mode. Recommendations based on the DFHack 53.18-r1 documentation for Dwarf Fortress 53.18. No performance testing or Workshop popularity ranking. Examples are planning advice.",
      "references": [
        {
          "label": "DFHack 53.18-r1 compatibility and backup guidance",
          "url": "https://github.com/DFHack/dfhack/releases/tag/53.18-r1"
        },
        {
          "label": "Planned buildings, item filters and interaction with suspendmanager",
          "url": "https://docs.dfhack.org/en/stable/docs/tools/buildingplan.html"
        },
        {
          "label": "Construction access and temporary job interruptions",
          "url": "https://docs.dfhack.org/en/stable/docs/tools/suspendmanager.html"
        },
        {
          "label": "Recording a fortress section",
          "url": "https://docs.dfhack.org/en/stable/docs/tools/gui/blueprint.html"
        },
        {
          "label": "Blueprint preview, placement and material filter inheritance",
          "url": "https://docs.dfhack.org/en/stable/docs/tools/gui/quickfort.html"
        },
        {
          "label": "Steam graphics and creature categories",
          "url": "https://steamcommunity.com/app/975370/workshop/"
        },
        {
          "label": "World-specific mod selection",
          "url": "https://dwarffortresswiki.org/index.php/Mod"
        }
      ]
    },
    {
      "category": "mods",
      "id": "steam-workshop-guide",
      "title": "Steam Workshop Guide",
      "summary": "Subscribe in Steam, wait for the download and select the mod when creating a new world. For an existing save, check which version that world already uses.",
      "stats": [
        "Before you subscribe",
        "Set the order for a new world",
        "Prove that the feature works",
        "When a save stops loading"
      ],
      "sections": [
        {
          "h": "Before you subscribe",
          "body": "<p>Open the Dwarf Fortress Workshop and read the item description. Check the supported game version, required items, conflicts and any extra software. If the description calls for DFHack, check its release against your copy of the game. Record the item name and version alongside the world you intend to use.</p>"
        },
        {
          "h": "Set the order for a new world",
          "body": "<p>Open the Mods list on the world creation screen after the downloads finish. Select the items you need. Leave vanilla definitions first unless the author specifies otherwise. Suppose a furniture pack needs a library loaded first. Put the library ahead of the furniture pack. A declared conflict with another pack means the two cannot be used together even if you reverse their order.</p>"
        },
        {
          "h": "Prove that the feature works",
          "body": "<p>Generate a small test world and check one promised feature, such as a changed creature graphic. Save and reload before starting a longer fort. Ordinary world mods become part of that world’s configuration. Unsubscribing in Steam is a poor way to try to remove a dependency from an existing world.</p>"
        },
        {
          "h": "When a save stops loading",
          "body": "<p>If the game reports a missing mod, verify the subscription and download on this computer. Moving a save alone does not bring its mods. If the game offers a newer version, back up the save and check the author’s compatibility notes. Where the load prompt allows it, keep the previous version until you have tested the update. A displayed version name alone cannot establish compatibility.</p>"
        }
      ],
      "related": [
        {
          "label": "Graphics troubleshooting",
          "href": "/mods/graphics-packs"
        },
        {
          "label": "Choose tools by task",
          "href": "/mods/best-mods"
        },
        {
          "label": "DFHack installation",
          "href": "/mods/dfhack-installation"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Steam edition on PC. Standard world mods under the 53.17 community documentation. Additional tools may have their own instructions. Examples are planning advice.",
      "references": [
        {
          "label": "Official Steam Workshop for Dwarf Fortress",
          "url": "https://steamcommunity.com/app/975370/workshop/"
        },
        {
          "label": "Downloads, world generation, installed copies, missing mods and load prompts",
          "url": "https://dwarffortresswiki.org/index.php/Mod"
        },
        {
          "label": "Required item IDs, relative order, conflicts and numeric compatibility",
          "url": "https://dwarffortresswiki.org/index.php/Mod_info_token"
        },
        {
          "label": "Bay 12 on world-specific mods and saves",
          "url": "https://www.bay12games.com/dwarves/"
        },
        {
          "label": "DFHack project release and matching game version",
          "url": "https://github.com/DFHack/dfhack/releases/tag/53.18-r1"
        }
      ]
    },
    {
      "category": "mods",
      "id": "graphics-packs",
      "title": "Graphics Packs",
      "summary": "Choose a pack by the detail you struggle to read. A creature reskin can help distinguish animals, while a character tileset changes the symbols used for text display.",
      "stats": [
        "Pick one visual problem",
        "Try one pack in a new world",
        "Why are only some images different?",
        "If you maintain the pack"
      ],
      "sections": [
        {
          "h": "Pick one visual problem",
          "body": "<p>For the Steam edition, browse the graphics category and inspect images at the zoom you use. If livestock blend together, look for creature graphics. If letters or symbols are hard to read, check whether the package targets the character set. A character tileset maps 256 symbols. A premium creature graphic can show different images for an adult, a young animal and a corpse.</p>"
        },
        {
          "h": "Try one pack in a new world",
          "body": "<p>Check which edition the author supports. For a world mod, subscribe and let the download finish, then enable it during world creation. Load required art libraries before a pack that references them. Use a disposable world and inspect the same creature in several states before combining packs. Keep any required mods installed on each computer where you load the world.</p>"
        },
        {
          "h": "Why are only some images different?",
          "body": "<p>If adults changed but young animals did not, check whether the pack defines a separate child image. A more specific condition can override the default graphic. Check for another mod targeting the same creature by creating a comparison world with just the chosen pack and its requirements.</p>"
        },
        {
          "h": "If you maintain the pack",
          "body": "<p>A tile page connects an image to the identifier used in a graphics file. For a sheet measuring 128 by 64 pixels with 32-pixel square tiles, expect four columns and two rows, or eight tile positions. Check the image path, dimensions and referenced tile page before redrawing a sprite. A pack using a previously loaded sheet may reuse its identifier.</p>"
        }
      ],
      "related": [
        {
          "label": "Install a Workshop mod",
          "href": "/mods/steam-workshop-guide"
        },
        {
          "label": "Choose a mod",
          "href": "/mods/best-mods"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "PC, Steam graphics mods and character sets. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Premium tile pages, image sizes, load dependencies and creature conditions",
          "url": "https://dwarffortresswiki.org/index.php/Graphics"
        },
        {
          "label": "Character tileset format and symbol count",
          "url": "https://dwarffortresswiki.org/index.php/Tileset"
        },
        {
          "label": "Steam Workshop graphics category",
          "url": "https://steamcommunity.com/app/975370/workshop/"
        },
        {
          "label": "Subscription, world activation and per-computer installation",
          "url": "https://dwarffortresswiki.org/index.php/Mod"
        }
      ]
    },
    {
      "category": "mods",
      "id": "dfhack-installation",
      "title": "DFHack Installation",
      "summary": "Install DFHack for Dwarf Fortress 53.17 on Windows. Choose Steam or a manual ZIP, then test the launcher before opening a save.",
      "stats": [
        "64-bit Windows",
        "Dwarf Fortress 53.17",
        "DFHack 53.17-r2",
        "A separate save backup"
      ],
      "sections": [
        {
          "h": "Match the release before opening a save",
          "body": "<p>Close the game and keep a separate copy of any saves you care about. For Dwarf Fortress <strong>53.17</strong>, the matching DFHack release covered here is <strong>53.17-r2</strong>. The release supports Steam, Itch and Classic. The <code>r2</code> identifies the DFHack revision.</p><p>If your game has moved past 53.17, stop here and look for a release that supports your version. An older DFHack build cannot support a newer game release. Choose one installation method below.</p>"
        },
        {
          "h": "Start the Steam app once",
          "body": "<p>For a Steam copy of the game, install the separate <strong>DFHack</strong> app from the Steam store. Looking through Workshop subscriptions will miss it. Start DFHack itself from your library once so it can install into the game folder. After that, launching either app can start the game with DFHack.</p><p>For example, if both apps show as installed but you have only opened Dwarf Fortress, close the game and launch DFHack before trying any manual file changes.</p>"
        },
        {
          "h": "Check the folder level for a manual install",
          "body": "<p>On the GitHub release page linked below, expand <strong>Assets</strong> and choose the Windows 64-bit release ZIP. Skip the source code archives. Extract the package and copy all its contents into the Dwarf Fortress folder that already contains <code>data</code>.</p><p>Check the result from that folder. You should see <code>data</code> and <code>hack</code> side by side. If you have to enter another folder to find <code>hack</code>, you copied the wrapper folder. Check the extraction location before trying again.</p>"
        },
        {
          "h": "Test at the title screen",
          "body": "<p>Open the game and press <strong>Ctrl+Shift+D</strong> or the backtick key. If the launcher appears, type <code>gui/launcher</code>. Look for the help text in the lower panel, then press Esc. This checks the interface without loading your fortress.</p><p>Once the fortress is open, try <a href=\"/mods/dfhack-commands/\">finding a location by name</a>. If the launcher works but play feels slower, <a href=\"/mods/performance-optimization/\">compare the two FPS readings</a> before changing any settings.</p>"
        }
      ],
      "related": [
        {
          "label": "Find a room with DFHack",
          "href": "/mods/dfhack-commands"
        },
        {
          "label": "Read the FPS counter",
          "href": "/mods/performance-optimization"
        },
        {
          "label": "Choose a first embark site",
          "href": "/guides/best-embark-locations"
        },
        {
          "label": "Plan a fortress layout",
          "href": "/guides/best-fortress-layouts"
        },
        {
          "label": "Check the hospital setup",
          "href": "/fortress/hospitals"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Dwarf Fortress 53.17 with DFHack 53.17-r2 on 64-bit Windows. Steam app for a Steam copy or manual installation.",
      "references": [
        {
          "label": "DFHack version matching and archive installation",
          "url": "https://docs.dfhack.org/en/53.17-r2/docs/Installing.html"
        },
        {
          "label": "DFHack on Steam and the first launch",
          "url": "https://store.steampowered.com/app/2346660/DFHack"
        },
        {
          "label": "DFHack launcher shortcuts and help preview",
          "url": "https://docs.dfhack.org/en/53.17-r2/docs/tools/gui/launcher.html"
        },
        {
          "label": "DFHack 53.17-r2 release and supported editions",
          "url": "https://github.com/DFHack/dfhack/releases/tag/53.17-r2"
        },
        {
          "label": "Bay 12 Games — 53.17 release",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "mods",
      "id": "dfhack-commands",
      "title": "Best DFHack Commands",
      "summary": "Find a hospital, check a walking route or trace wagon access with DFHack. Preview a command before you run it and learn what the map colors mean.",
      "stats": [
        "DFHack 53.17-r2",
        "A loaded fortress",
        "The command launcher"
      ],
      "sections": [
        {
          "h": "Read the help before you run a tool",
          "body": "<p>Press <strong>Ctrl+Shift+D</strong> to open the launcher. Type <code>gui/pathable</code> and stop before pressing Enter. The lower panel shows how the tool works. Press Esc to leave it unopened. If the launcher never appears, check the <a href=\"/mods/dfhack-installation/\">first launch steps</a>.</p><p>To browse from a blank line, run <code>ls inspection</code> with Enter. This lists commands tagged for inspection. Run <code>help gui/pathable</code> to read the instructions for that tool. If the panel still shows output while you type a new name, press Ctrl+T to return to help.</p>"
        },
        {
          "h": "Find the hospital entrance",
          "body": "<p>Suppose a patient needs supplies and you have forgotten which level holds the hospital. Run <code>gui/sitemap</code>, search the locations for your hospital and click its entry to center the map. If the location spans several zones, click the same entry again to cycle through them.</p><p>Pick a floor tile at the entrance as a starting point. If the room itself needs attention, check the <a href=\"/fortress/hospitals/\">hospital furniture and supplies</a> separately.</p>"
        },
        {
          "h": "Trace a route back to the stockpile",
          "body": "<p>Run <code>gui/pathable</code> in <strong>Follow mouse</strong> mode. Hover over that entrance and look at the visible tiles leading to the supply pile. In graphics mode a yellow box marks a reachable tile, a red X marks one the tool reports as out of reach and a dot in the box marks the origin. In ASCII mode look for green, red and cyan respectively.</p><p>If the route lights up but a workshop still lacks material, check its <a href=\"/industry/industry-chains/\">input stockpile links</a>. A route on the map tells you nothing about which pile the workshop may use.</p>"
        },
        {
          "h": "Use a different check for wagons",
          "body": "<p>For a wagon approach, switch to <strong>Depot</strong> mode. It checks tiles wagons can traverse toward the trade depot. The targets now mark entry tiles at the map edge. Keep that result separate from the route you traced on foot.</p><p>The map check misses routes that require climbing or flight. A red mark near a cavern opening cannot rule out a <a href=\"/guides/forgotten-beasts/\">flying threat</a> coming through it.</p>"
        }
      ],
      "related": [
        {
          "label": "Check your DFHack installation",
          "href": "/mods/dfhack-installation"
        },
        {
          "label": "Compare simulation speed and graphics",
          "href": "/mods/performance-optimization"
        },
        {
          "label": "Inspect the hospital",
          "href": "/fortress/hospitals"
        },
        {
          "label": "Trace missing materials",
          "href": "/industry/industry-chains"
        },
        {
          "label": "Review the fortress entrance",
          "href": "/military/defenses"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode on PC 53.17 with DFHack 53.17-r2 and default launcher keys.",
      "references": [
        {
          "label": "DFHack launcher keys and help panel",
          "url": "https://docs.dfhack.org/en/53.17-r2/docs/tools/gui/launcher.html"
        },
        {
          "label": "DFHack command and tag search",
          "url": "https://docs.dfhack.org/en/53.17-r2/docs/tools/ls.html"
        },
        {
          "label": "DFHack help syntax",
          "url": "https://docs.dfhack.org/en/53.17-r2/docs/tools/help.html"
        },
        {
          "label": "DFHack location search",
          "url": "https://docs.dfhack.org/en/53.17-r2/docs/tools/gui/sitemap.html"
        },
        {
          "label": "DFHack path colors, modes and limitations",
          "url": "https://docs.dfhack.org/en/53.17-r2/docs/tools/gui/pathable.html"
        },
        {
          "label": "Dwarf Fortress Wiki on workshop supply links",
          "url": "https://dwarffortresswiki.org/index.php/Stockpile"
        },
        {
          "label": "DFHack 53.17-r2 release and supported editions",
          "url": "https://github.com/DFHack/dfhack/releases/tag/53.17-r2"
        },
        {
          "label": "Bay 12 Games — 53.17 release",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "mods",
      "id": "performance-optimization",
      "title": "Performance Optimization",
      "summary": "Read both FPS numbers before changing a fortress. Compare the same save under two settings and check what DFHack measured while play was unpaused.",
      "stats": [
        "A repeatable view",
        "Game and graphics caps",
        "An unpaused sample",
        "DFHack for optional checks"
      ],
      "sections": [
        {
          "h": "Which number is slow?",
          "body": "<p>In Settings, open <strong>Game</strong> and turn on <strong>Show frames-per-second</strong>. With play running, read the number on the left for simulation ticks per second. The number in parentheses counts graphical frames per second.</p><p>If the fortress progresses slowly, check the <strong>Game frames-per-second cap</strong> under Game. For choppy drawing, look at the <strong>Graphical FPS cap</strong> under Video. Write down both caps before changing either. If a rate is already at its cap, you need a higher limit to test whether it can go faster.</p>"
        },
        {
          "h": "Try one reversible change",
          "body": "<p>Start from the same save and camera position for each run. Compare equal stretches of unpaused play. If you are testing the graphics limit, keep the simulation cap fixed and change only the graphical cap. Record both readings at the same intervals, then restore the original setting and repeat.</p><p>For a hypothetical test, raise the graphical cap from 30 to 50. Suppose the readings change from <strong>72 (30)</strong> to <strong>72 (42)</strong>. In this example the display draws 42 - 30 = 12 more frames per second. Simulation speed changes by 72 - 72 = 0 ticks per second. The new graphical rate is still below its cap.</p>"
        },
        {
          "h": "Check which DFHack tools were active",
          "body": "<p>If you use <a href=\"/mods/dfhack-installation/\">DFHack</a>, load the fortress and press <strong>Ctrl+Shift+E</strong> to open its control panel. Under Automation, look for tools switched on in the <strong>Enabled</strong> list. Autostart covers tools set to run when the game or a new fort starts. Record the active tools before comparing saves.</p><p>DFHack writes <code>dfhack-perf-counters.dat</code> alongside the save files. By default its report covers unpaused time from loading to saving. A report from a long session includes activity outside your test window. Use a fresh load for a cleaner comparison.</p>"
        },
        {
          "h": "When only one job has stopped",
          "body": "<p>If the simulation keeps moving and a single workshop is idle, check that job first. Use the <a href=\"/mods/dfhack-commands/\">route display</a> to inspect access, then check the <a href=\"/industry/industry-chains/\">workshop supply links</a>. Neither FPS number tells you whether a worker can fetch a particular item.</p>"
        }
      ],
      "related": [
        {
          "label": "Use the route display",
          "href": "/mods/dfhack-commands"
        },
        {
          "label": "Check DFHack versions",
          "href": "/mods/dfhack-installation"
        },
        {
          "label": "Find a stalled workshop job",
          "href": "/industry/industry-chains"
        },
        {
          "label": "Trace workshop access",
          "href": "/fortress/fortress-design"
        },
        {
          "label": "Review a fortress layout",
          "href": "/guides/best-fortress-layouts"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode on PC 53.17. Optional tools use DFHack 53.17-r2 and default shortcuts.",
      "references": [
        {
          "label": "Dwarf Fortress Wiki on game and graphics caps",
          "url": "https://dwarffortresswiki.org/index.php/Settings"
        },
        {
          "label": "Dwarf Fortress Wiki on simulation and graphics rates",
          "url": "https://dwarffortresswiki.org/index.php/Frames_per_second"
        },
        {
          "label": "DFHack performance monitoring",
          "url": "https://docs.dfhack.org/en/53.17-r2/docs/Core.html"
        },
        {
          "label": "DFHack active tools and startup settings",
          "url": "https://docs.dfhack.org/en/53.17-r2/docs/tools/gui/control-panel.html"
        },
        {
          "label": "DFHack route display",
          "url": "https://docs.dfhack.org/en/53.17-r2/docs/tools/gui/pathable.html"
        },
        {
          "label": "Dwarf Fortress Wiki on workshop supply links",
          "url": "https://dwarffortresswiki.org/index.php/Stockpile"
        },
        {
          "label": "DFHack 53.17-r2 release and supported editions",
          "url": "https://github.com/DFHack/dfhack/releases/tag/53.17-r2"
        },
        {
          "label": "Bay 12 Games — 53.17 release",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "guides",
      "id": "stop-tantrum-spirals",
      "title": "How to Stop Tantrum Spirals",
      "summary": "Start with the dwarves hurt in the last fight and the makers of destroyed masterworks. Both can carry stress from one tantrum into the next incident.",
      "stats": [
        "Find the second person at risk",
        "Reduce contact during the outburst",
        "Remove the repeated cause",
        "Judge recovery over time"
      ],
      "sections": [
        {
          "h": "Find the second person at risk",
          "body": "<p>A tantrum interrupts work and can lead to fights, thrown objects and damaged buildings. A personal injury or the loss of a masterwork can distress another dwarf. Read recent thoughts and longer-term stress descriptions for the people affected. The first dwarf to calm down may be only the start of the problem.</p>"
        },
        {
          "h": "Reduce contact during the outburst",
          "body": "<p>Keep passersby away from the active fight. Suspend nonessential jobs around the damaged area and let injured dwarves get care. If a dwarf has repeated angry breakdowns, plan a quiet room away from the busiest paths, with a bed, table, chair and access to supplies. Check those routes before moving work there.</p>"
        },
        {
          "h": "Remove the repeated cause",
          "body": "<p>Suppose the injured hauler is also making daily trips past bodies left by a siege. Reroute routine deliveries inside, arrange a separate cleanup and check the hauler’s next thoughts. If several workers instead report sleeping or dining problems, check personal bedrooms and actual seating before adding more decorations.</p>"
        },
        {
          "h": "Judge recovery over time",
          "body": "<p>A tantrum is a temporary breakdown. Long-term stress can persist after work resumes. Recheck the same dwarves after normal jobs restart and look for repeated complaints or worsening stress descriptions. No fixed recovery time or guaranteed cure follows from a room upgrade.</p>"
        }
      ],
      "related": [
        {
          "label": "Treat injuries",
          "href": "/fortress/hospitals"
        },
        {
          "label": "Improve private rooms",
          "href": "/fortress/bedrooms-happiness"
        },
        {
          "label": "Cold and rain",
          "href": "/world/weather-climate"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Fortress mode on PC. The 53.17 wiki flags gaps in tantrum mechanics and carries older stress notes. This is a triage plan. Examples are planning advice.",
      "references": [
        {
          "label": "Mental breakdowns, fights, damaged masterworks, stress prevention and uncertainty about timing",
          "url": "https://dwarffortresswiki.org/index.php/Tantrum_spiral"
        },
        {
          "label": "Short-term mood and longer-term warning descriptions",
          "url": "https://dwarffortresswiki.org/index.php/Stress"
        }
      ]
    },
    {
      "category": "guides",
      "id": "best-fortress-layouts",
      "title": "Best Fortress Layouts",
      "summary": "Plan an eight-bedroom wing around a hallway or split it across two floors. Compare tile counts, doors, stairs and access before digging.",
      "stats": [
        "Eight private rooms",
        "One bed per room",
        "Two-tile hallway",
        "Matching stairs",
        "Separate wagon route"
      ],
      "sections": [
        {
          "h": "One long hall or two short floors?",
          "body": "<p>Use a <strong>single hallway</strong> if you have a clear stretch of rock and want to see every bedroom at once. Split the rooms between <strong>two floors</strong> if an existing stair makes a shorter wing easier to fit. Either way, keep the main workshop route outside the bedrooms.</p><p>Start with a sketch for eight rooms. The dimensions below are design choices. Count the open floors of the rooms and hallway separately from doors, connecting stairs and walls.</p>"
        },
        {
          "h": "Sketch four doors on each side",
          "body": "<p>Make each room two tiles wide along the hall and three tiles deep. Four rooms in a row need eight tiles of room frontage and three single-tile dividing walls. Run an <strong>11-tile hall</strong> between two facing rows, two tiles wide. Reserve a wall between the hall and each row, with one doorway per room.</p><p>Eight rooms use 48 interior tiles. The hall occupies 22 more. That gives <strong>70 floor tiles</strong> before doorways and stairs. Place a bed in each room and designate separate bedroom zones. If a room stays empty, <a href=\"/fortress/bedrooms-happiness/\">check who owns the bedroom</a>.</p>"
        },
        {
          "h": "Split the plan across two levels",
          "body": "<p>Put two rooms on each side per floor. Two room fronts and one divider need five tiles of hall length. At two tiles wide that is ten hallway tiles per floor. Across both levels you have the same 48 bedroom tiles plus 20 hallway tiles, or <strong>68 floor tiles</strong>.</p><p>The difference is just two tiles before stair access. Check that the lower stair goes up and the upper one leads down at the same position. Choose this plan for the shorter footprint when you already have a stair nearby.</p>"
        },
        {
          "h": "Trace the routes before you expand",
          "body": "<p>Trace three trips on the plan. Can a dwarf reach every bedroom from the stair? Can a worker carry materials from a stockpile to a workshop without using the bedroom hall? Can a caravan wagon reach the depot without stairs? Wagons need ramps for changes in elevation.</p><p>If the bedroom hall is the only path to the workshops, sketch a separate <a href=\"/fortress/fortress-design/\">stockpile and workshop route</a>. Before extending a stair into the caverns, decide where a <a href=\"/military/defenses/\">raising bridge</a> could close the approach during a <a href=\"/guides/forgotten-beasts/\">forgotten beast encounter</a>.</p>"
        }
      ],
      "related": [
        {
          "label": "Check bedroom ownership",
          "href": "/fortress/bedrooms-happiness"
        },
        {
          "label": "Plan workshop hauling routes",
          "href": "/fortress/fortress-design"
        },
        {
          "label": "Test a raising bridge",
          "href": "/military/defenses"
        },
        {
          "label": "Respond to a forgotten beast",
          "href": "/guides/forgotten-beasts"
        },
        {
          "label": "Compare embark sites",
          "href": "/guides/best-embark-locations"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode, unmodded PC 53.17. Two original eight-room plans. Floor counts exclude doorways, walls, approaches and stairs.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Bedroom",
          "label": "Dwarf Fortress Wiki · Placed beds and bedroom zones"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Bedroom_design",
          "label": "Dwarf Fortress Wiki · Room shapes and door placement"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Stairs",
          "label": "Dwarf Fortress Wiki · Connections between floors and wagon access"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Design_strategies",
          "label": "Dwarf Fortress Wiki · Workshop and stockpile placement"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Bridge",
          "label": "Dwarf Fortress Wiki · Raising bridges as barriers"
        },
        {
          "url": "https://www.bay12games.com/dwarves/",
          "label": "Bay 12 Games · PC release history"
        }
      ]
    },
    {
      "category": "guides",
      "id": "survive-first-winter",
      "title": "How to Survive First Winter",
      "summary": "Before the first freeze, test a brewing job, protect food from spoilage and check where carers can fetch water if the surface pools turn to ice.",
      "stats": [
        "Accessible food stockpile",
        "Still and brewable plants",
        "Empty barrels or watertight pots",
        "Water for patients"
      ],
      "sections": [
        {
          "h": "What happens if the pond freezes tonight?",
          "body": "<p>On a cold embark, trace the walk from the beds of injured dwarves to a water source. If the only stop is a surface pond, prepare a sheltered underground water supply before the freeze. Healthy dwarves can drink alcohol, but patients who need someone to bring them water still need water.</p>"
        },
        {
          "h": "Run a brewing test in autumn",
          "body": "<p>At the still, choose Brew Drink from Plant. Check that a brewer can reach both the plants and an empty barrel or watertight pot. Brewing plump helmets produces wine and returns spawn for planting. Set aside a stack to brew before committing the rest of the harvest to meals.</p>"
        },
        {
          "h": "How many vessels will you need?",
          "body": "<p>Suppose you have two separate stacks of plump helmets, one of four and one of two. At five drinks per mushroom, the batches yield 20 and 10 drinks. Both jobs together produce 30 drinks, but the first batch occupies its container. Set aside a second empty vessel for the other stack. This example counts output only. It gives no guarantee of a winter’s supply.</p>"
        },
        {
          "h": "Check the store and the route home",
          "body": "<p>Look for prepared meals waiting at the kitchen. Move them into a food stockpile before they spoil. At the first thaw, check whether a route between the fort and a gathering area crosses a frozen pool. Mark the ice as restricted traffic and favour a path around the bank. A dwarf on the ice can fall in when it melts.</p>"
        }
      ],
      "related": [
        {
          "href": "/industry/brewing",
          "label": "Troubleshoot the still"
        },
        {
          "href": "/industry/farming",
          "label": "Plan the next planting"
        },
        {
          "href": "/industry/cooking",
          "label": "Manage kitchen inputs"
        },
        {
          "href": "/guides/why-fortresses-fail",
          "label": "Trace a stalled supply chain"
        },
        {
          "href": "/beginner-guide/first-fortress-tutorial",
          "label": "Set up the first fortress"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12",
        "reddit",
        "steamDiscussions"
      ],
      "lastUpdated": "2026-12-24",
      "scope": "Unmodded Fortress mode on PC. For sites where surface water can freeze. The two stacks are an example.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Ice",
          "label": "Ice and the risks of a freezing or thawing pool"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Brewing",
          "label": "Brewer, plant yield, seeds, containers and workshop links"
        },
        {
          "url": "https://dwarffortresswiki.org/Losing",
          "label": "Losing a fortress through thirst, starvation or cavern breaches"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Miasma",
          "label": "Miasma, spoiled food and reasons a workshop cannot use an item"
        }
      ]
    },
    {
      "category": "guides",
      "id": "best-embark-locations",
      "title": "Best Embark Locations",
      "summary": "Choose a first fortress site by comparing soil, trees, surroundings and aquifers. Decide when iron and flux are worth a harder dig.",
      "stats": [
        "Local map tiles",
        "Soil depth",
        "Trees for beds",
        "Aquifer type",
        "Iron and flux"
      ],
      "sections": [
        {
          "h": "Pick a site for the first job",
          "body": "<p>For a first fortress, look for <strong>Calm surroundings, trees, soil and no listed aquifer</strong>. That combination makes it easier to cut wood for beds and dig a farm before you tackle water management. Calm is a low-savagery, neutral setting. You can still encounter danger.</p><p>If your first goal is a workshop that turns local ore into steel, add iron ore and flux stone to the checklist. Keep two candidate sites on your list until you have compared the ground under both.</p>"
        },
        {
          "h": "Check the tiles inside the rectangle",
          "body": "<p>Hover over the local map one tile at a time. A single embark can cross biome boundaries. At the default four tiles by four, that gives you 16 tiles to check. Mark where the trees and soil overlap with your intended entrance.</p><p>Read the soil depth in the site information. Deep soil gives you room to dig an <a href=\"/industry/farming/\">underground farm</a> without first irrigating stone. Check where your <a href=\"/guides/best-fortress-layouts/\">first bedrooms</a> will go before you fill that space with workshops.</p>"
        },
        {
          "h": "Decide how much water work to accept",
          "body": "<ul><li><strong>Light aquifer.</strong> Water seeps in slowly. If you want to learn how to get through one, plan to dig and wall off one level at a time.</li><li><strong>Heavy aquifer.</strong> Water enters quickly. Consider moving the embark if the first project depends on digging straight down.</li><li><strong>Varied aquifer.</strong> Both types occur in the rectangle. Check each tile before choosing where to dig.</li></ul><p>A neighboring biome can introduce water-bearing terrain near a boundary. Treat the map as a planning aid and check the actual dig.</p>"
        },
        {
          "h": "Break a tie between two sites",
          "body": "<p>Imagine two wooded sites with soil. A shows no aquifer and no local flux. B shows a heavy aquifer, iron ore and flux. Pick A to practice farming and housing. Consider B if you already have a way through the water and want to <a href=\"/guides/make-steel/\">smelt local steel</a>.</p><p>The ore and flux labels only answer part of the supply question. You still need coke or charcoal for the reactions. Use the <a href=\"/industry/steel-production/\">steel calculator</a> to check your fuel budget before committing to the larger project.</p>"
        }
      ],
      "related": [
        {
          "label": "Set up underground farming",
          "href": "/industry/farming"
        },
        {
          "label": "Plan a bedroom wing",
          "href": "/guides/best-fortress-layouts"
        },
        {
          "label": "Plan workshop hauling routes",
          "href": "/fortress/fortress-design"
        },
        {
          "label": "Make the first steel bars",
          "href": "/guides/make-steel"
        },
        {
          "label": "Steel calculator",
          "href": "/industry/steel-production"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode, unmodded PC 53.17. First-site checklist with two hypothetical map choices.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Embark",
          "label": "Dwarf Fortress Wiki · Site details, local biomes and resources"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Surroundings",
          "label": "Dwarf Fortress Wiki · Calm and other surroundings"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Aquifer",
          "label": "Dwarf Fortress Wiki · Light, heavy and varied aquifers"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Steel",
          "label": "Dwarf Fortress Wiki · Iron, flux and fuel"
        },
        {
          "url": "https://www.bay12games.com/dwarves/",
          "label": "Bay 12 Games · PC release history"
        }
      ]
    },
    {
      "category": "guides",
      "id": "make-steel",
      "title": "How to Make Your First Steel Bars",
      "summary": "Start with two iron bars. Turn one into pig iron, then combine it with the iron bar you saved. The second job produces two steel bars. Each step consumes a fresh flux stone and fuel.",
      "stats": [
        "Working smelter",
        "Furnace operator",
        "2 ordinary iron bars",
        "2 flux stones",
        "4 fuel bars or 2 with magma"
      ],
      "sections": [
        {
          "h": "Set aside two piles for the first batch",
          "body": "<p>Use a smelter and a dwarf who can perform furnace operating work. At a regular smelter, gather <strong>two iron bars, two flux stones and four bars of charcoal or coke</strong>. Think of them as two equal sets of supplies, one for each job. With a working magma smelter you only need one fuel bar per set because magma supplies the heat.</p><p>For flux, look for a boulder of calcite, chalk, dolomite, limestone or marble. You can use a different kind for the second job. If your stoneworker has already cut the rock into blocks, set those aside for construction and find uncut stone.</p>"
        },
        {
          "h": "Run one pig iron job, then one steel job",
          "body": "<ol><li><strong>Make pig iron once.</strong> Spend one ordinary iron bar, one flux stone and the first set of fuel. Wait for one pig iron bar to appear. Check that the other ordinary iron bar is still available.</li><li><strong>Make steel once.</strong> Use that pig iron with the remaining ordinary iron, the second flux stone and the rest of the batch fuel. Look for two steel bars after the job finishes.</li></ol><p>If you turn both starting iron bars into pig iron, the second reaction has no ordinary iron left to use. With two pig iron bars and no ordinary iron, get one more ordinary iron bar for each steel job you want to run. Keep the pig iron you already made.</p>"
        },
        {
          "h": "Starting with ore instead of bars",
          "body": "<p>One boulder of hematite, magnetite or limonite smelts into <strong>four iron bars</strong>. At a regular smelter this costs one extra fuel bar before either steelmaking step. For just the first pair of steel bars, allow five fuel bars in all. You will still have two unused iron bars left.</p><p>To use all four iron bars, make pig iron twice, then steel twice. The two steel jobs produce four steel bars. With the ore job that makes five smelter jobs. Allow four flux stones. At a regular smelter, fuel comes to <strong>1 + 4 × 2 = 9 bars</strong>. With magma throughout, the ore job needs no fuel and the four later jobs use four bars in total. Both counts assume your charcoal or coke is ready.</p>"
        },
        {
          "h": "Find the missing ingredient",
          "body": "<ul><li><strong>The smelter needs refined coal.</strong> Check for charcoal or coke. Logs must first become charcoal at a wood furnace. Bituminous coal and lignite must be processed into coke. A regular smelter needs fuel to start that conversion, so keep a starter bar back if you rely on raw coal.</li><li><strong>The job needs flux despite a full stone pile.</strong> Check the actual stone type and whether the pile holds blocks. If local mining is unproductive, check whether dwarven merchants offer the stone you need through <a href=\"/industry/trade-depot/\">trade</a>.</li><li><strong>Everything is present but the job cannot find it.</strong> Check which stockpiles supply this smelter. A direct supply link restricts where the workshop can draw materials. Make sure the linked piles cover iron, fuel, flux and, for the last step, pig iron.</li></ul><p>Once the first batch works, count what you have left. The <a href=\"/industry/steel-production/\">steel calculator</a> lets you apply those leftovers to the next target.</p>"
        }
      ],
      "related": [
        {
          "href": "/industry/steel-production/",
          "label": "Plan a larger steel run"
        },
        {
          "href": "/industry/mining/",
          "label": "Mine ore and stone"
        },
        {
          "href": "/industry/trade-depot/",
          "label": "Bring in missing supplies"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Dwarf Fortress v53 · Standard fortress smelting. The first batch starts with iron bars and no pig iron. The separate ore example starts with a single boulder.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Steel",
          "label": "Dwarf Fortress Wiki · Steel reactions and yields"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Pig_iron",
          "label": "Dwarf Fortress Wiki · Pig iron recipe"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Iron",
          "label": "Dwarf Fortress Wiki · Iron ore and bar yields"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Flux",
          "label": "Dwarf Fortress Wiki · Flux stone and trade"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Fuel",
          "label": "Dwarf Fortress Wiki · Refined fuel and magma"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Smelter",
          "label": "Dwarf Fortress Wiki · Smelter and labor"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Stockpile",
          "label": "Dwarf Fortress Wiki · Stockpile links"
        }
      ]
    },
    {
      "category": "guides",
      "id": "best-military-setup",
      "title": "Best Military Setup for Beginners",
      "summary": "Set up a first melee squad in Dwarf Fortress and rehearse a gate defense. Learn why a Station order can send soldiers outside the wall.",
      "stats": [
        "Militia commander",
        "Melee equipment",
        "Barracks for training",
        "Indoor assembly point"
      ],
      "sections": [
        {
          "h": "Start with the jobs you can spare",
          "body": "<p>For a first defense, I would train one melee squad and give it a place to gather inside the entrance. Suppose you have five candidates, but one of them is your only brewer. Leave the brewer at work. Pick a commander and three recruits from the four who remain.</p>"
        },
        {
          "h": "Give the squad a home",
          "body": "<p>Appoint the militia commander in Nobles. In Squads, choose Create new squad and select a uniform that matches the gear you have. The commander already counts toward your four. Fill the next three positions, select the squad and open Equip to check the assignments.</p>"
        },
        {
          "h": "Separate training from a call to arms",
          "body": "<p>Paint a Barracks zone inside the fort. Add the squad and enable Training for it. Assigning beds alone leaves that step undone. Pick Staggered Training under Schedule if the recruits still have civilian jobs. It alternates three months of training with three months off. Ready keeps soldiers in military gear without ordering drills, which makes it useful for the exercise below.</p>"
        },
        {
          "h": "Try the gate while the map is quiet",
          "body": "<p>Switch to Ready, select the squad and click the green Station arrow. Before choosing a tile, check the whole area where the soldiers could gather. The Dwarf Fortress Wiki describes a square reaching three tiles in each direction. That gives seven tiles across, including the center. A soldier can pick a reachable tile on the far side of a wall.</p>"
        },
        {
          "h": "Count back from the doorway",
          "body": "<p>Imagine a straight entrance hall. Call the threshold row zero and count toward the dining hall. A station on row two reaches from row −1 outside to row five inside. Move the center to row four and the square spans rows one through seven. That keeps the threshold out of the square. Check the side passages too, especially if a wall turns a corner nearby.</p>"
        },
        {
          "h": "Bring them back",
          "body": "<p>Watch where the soldiers stop. If anyone takes the outside route, move the station deeper inside and repeat. Soldiers can pursue an enemy they spot, so even a good assembly point cannot hold them in place during a fight. Once everyone is safely inside, cancel the direct order with the crossed circle and switch back to the training schedule.</p>"
        }
      ],
      "related": [
        {
          "label": "Squad Setup",
          "href": "/military/squad-setup"
        },
        {
          "label": "Defenses",
          "href": "/military/defenses"
        },
        {
          "label": "Weapons",
          "href": "/military/weapons"
        },
        {
          "label": "Steel Production",
          "href": "/industry/steel-production"
        },
        {
          "label": "Why Fortresses Fail",
          "href": "/guides/why-fortresses-fail"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12",
        "reddit",
        "steamDiscussions"
      ],
      "lastUpdated": "2026-12-30",
      "scope": "Fortress mode on PC, version 53.18. The entrance and roster are examples for a practice drill.",
      "references": [
        {
          "label": "Military quickstart · appointing the commander and choosing a uniform",
          "url": "https://dwarffortresswiki.org/index.php/Military_quickstart"
        },
        {
          "label": "Squad · equipment, Station area, pursuit and cancelling orders",
          "url": "https://dwarffortresswiki.org/index.php/Squad"
        },
        {
          "label": "Barracks · training and sleeping assignments",
          "url": "https://dwarffortresswiki.org/index.php/Barracks"
        },
        {
          "label": "Scheduling · Ready and Staggered Training",
          "url": "https://dwarffortresswiki.org/index.php/Scheduling"
        }
      ]
    },
    {
      "category": "guides",
      "id": "fps-optimization",
      "title": "FPS Optimization Guide",
      "summary": "Turn on the FPS display before changing the fortress. The first number measures simulation speed. The number in parentheses measures how often the screen redraws.",
      "stats": [
        "Read the two counters",
        "Test one change on a copy",
        "Trace recurring slowdowns",
        "For the next embark"
      ],
      "sections": [
        {
          "h": "Read the two counters",
          "body": "<p>Under Settings, open Game and enable <strong>Show frames-per-second</strong>. Run the game unpaused and check the Game frames-per-second cap. A fortress already running at the cap has little room to show an improvement on the first counter. If that number stays steady but the view stutters, compare the graphical counter before changing labor assignments.</p>"
        },
        {
          "h": "Test one change on a copy",
          "body": "<p>Suppose a busy harvest shows 54 simulation frames per second and a quiet period shows 90. That gap of 36 tells you when to investigate. It does not establish the cause. Replay a similar harvest with fewer assigned plant gatherers, keeping the view and speed cap fixed. Record the counters and whether the work still finishes. These figures are an example, not a benchmark.</p>"
        },
        {
          "h": "Trace recurring slowdowns",
          "body": "<ul><li><strong>During hauling.</strong> Inspect the busiest one-tile corridor. A second route may reduce repeated detours when workers meet.</li><li><strong>After long production runs.</strong> Pause repeat jobs that fill stockpiles with unwanted goods. More stacks can mean more hauling and inventory work.</li><li><strong>At the spring thaw.</strong> Check whether the slowdown passes after snow and ice melt. Avoid redesigning the fort around a brief seasonal spike.</li></ul>"
        },
        {
          "h": "For the next embark",
          "body": "<p>A three-by-three site contains nine surface map squares compared with sixteen in a four-by-four site. Try the smaller footprint if a large site was hard to manage. The area comparison cannot predict your speedup. Keep temperature simulation consistent during comparisons because switching it off can change how fire and hot terrain behave.</p>"
        }
      ],
      "related": [
        {
          "label": "Reduce workshop traffic",
          "href": "/blueprints/industry-layouts"
        },
        {
          "label": "Plan corridors",
          "href": "/beginner-guide/beginner-layouts"
        },
        {
          "label": "Compare embark sizes",
          "href": "/guides/best-embark-locations"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. The 53.17 performance reference contains older advice. Treat changes as experiments on your own save. Examples are planning advice.",
      "references": [
        {
          "label": "FPS display, simulation and graphics counters and speed cap",
          "url": "https://dwarffortresswiki.org/index.php/Frames_per_second"
        },
        {
          "label": "Gathering labor, crowded paths, item stacks, thaw, smaller embarks and temperature caveats",
          "url": "https://dwarffortresswiki.org/index.php/Maximizing_framerate"
        }
      ]
    },
    {
      "category": "guides",
      "id": "ultimate-food-guide",
      "title": "Ultimate Food Guide",
      "summary": "Before cooking your last plump helmets, decide how you will replace the crop. Brewing returns spawn and makes wine. Cooking destroys the spawn.",
      "stats": [
        "Plump helmets",
        "Spawn",
        "Brewing",
        "Meal stacks",
        "Solid food"
      ],
      "sections": [
        {
          "h": "Audit three different supplies",
          "body": "<p>Check edible food, drink and planting stock separately. If a field stands empty and you have no spare spawn, protect the harvested plump helmets from cooking. Eating them raw or brewing them can return spawn for the <a href=\"/industry/farming/\">next planting</a>. Pick between those uses according to whether you need food or drink more urgently.</p>"
        },
        {
          "h": "The last stack before winter",
          "body": "<p>Suppose your only available crop is a stack of two plump helmets. If the <a href=\"/industry/brewing/\">still</a> has an empty barrel or large pot and brewing is permitted, the stack yields ten drinks at five per plant. That uses both mushrooms, so count the food you will have left before committing the batch.</p><p>If you need an easy meal, those two plants in one stack do not meet the two-stack requirement on their own. Find another eligible ingredient stack or keep the mushrooms available for raw eating.</p>"
        },
        {
          "h": "A full pantry can still cancel a meal",
          "body": "<p>Easy meals take two ingredient stacks, fine meals three and lavish meals four. At least one must be solid. If the only eligible ingredients are milk and alcohol, dropping from lavish to easy still leaves the cook short of a solid ingredient.</p><p>Review <a href=\"/industry/cooking/\">kitchen permissions</a> before reopening the order. Check that the cook has an eligible solid ingredient and that cooking will leave the drink and spawn you need.</p>"
        }
      ],
      "related": [
        {
          "label": "Farming Guide",
          "href": "/industry/farming"
        },
        {
          "label": "Brewing Guide",
          "href": "/industry/brewing"
        },
        {
          "label": "Cooking Guide",
          "href": "/industry/cooking"
        },
        {
          "label": "How to Survive First Winter",
          "href": "/guides/survive-first-winter"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Fortress mode · Unmodded PC · Community wiki mechanics",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Kitchen",
          "label": "Meal stacks and solid ingredient requirement"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Plump_helmet",
          "label": "Spawn recovery and crop uses"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Still",
          "label": "Brewing containers and stack yield"
        }
      ]
    },
    {
      "category": "guides",
      "id": "water-engineering",
      "title": "Water Engineering Guide",
      "summary": "For an indoor well, trace the bucket’s path down and the highest possible water path back up. Then give the reservoir separate controls for filling and draining.",
      "stats": [
        "Start at the bucket",
        "Trace the return path",
        "Budget seven mechanisms",
        "If the water keeps rising"
      ],
      "sections": [
        {
          "h": "Start at the bucket",
          "body": "<p>Pick an open shaft beside a walkable floor. Channeling removes the floor and can leave a ramp below, so inspect the lower level before cutting through. A well needs a block, bucket, mechanism and rope or chain. Leave a clear vertical line to water at least 3/7 deep. A grate in that line blocks the bucket. Even a working well cannot make salt water fresh.</p>"
        },
        {
          "h": "Trace the return path",
          "body": "<p>A pipe that dips below a corridor and rises under the well can carry water back up under pressure. Check for a dam upstream of the outlet or a pump feeding the pipe. A pump can drive water up to its discharge level. The community pressure guide describes a diagonal-only connection that breaks pressure transmission. Water can still spread through the gap. Test it in an isolated basin before relying on it in your save.</p>"
        },
        {
          "h": "Budget seven mechanisms",
          "body": "<p>For one intake and one drain, install two floodgates on dry, flat floors with walls at the sides. Give each its own lever. Each control uses one mechanism for the lever and two for its link. The pair costs six mechanisms, plus one in the well. Test both gates dry and route the drain to a lower basin away from occupied rooms.</p>"
        },
        {
          "h": "If the water keeps rising",
          "body": "<p>Check the intake tile before sending anyone below. Gates take time to respond, and a loose stone can keep one open. A limited drain basin can fill while the supply keeps running. Verify that inflow has stopped before treating the reservoir as safe for maintenance.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan around an aquifer",
          "href": "/world/aquifers"
        },
        {
          "label": "Supply a hospital",
          "href": "/fortress/hospitals"
        },
        {
          "label": "Compare magma flow",
          "href": "/guides/lava-engineering"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Bucket clearance, depth, water quality and parts",
          "url": "https://dwarffortresswiki.org/index.php/Well"
        },
        {
          "label": "Which floors and ramps a channel changes",
          "url": "https://dwarffortresswiki.org/index.php/Channel"
        },
        {
          "label": "U-bends and pump discharge",
          "url": "https://dwarffortresswiki.org/index.php/Pressure"
        },
        {
          "label": "Diagonal flow, renewable sources and vertical drainage",
          "url": "https://dwarffortresswiki.org/index.php/Water"
        },
        {
          "label": "Installation, delay and item jams",
          "url": "https://dwarffortresswiki.org/index.php/Floodgate"
        },
        {
          "label": "Mechanisms for each independent control",
          "url": "https://dwarffortresswiki.org/index.php/Lever"
        }
      ]
    },
    {
      "category": "guides",
      "id": "lava-engineering",
      "title": "Lava Engineering Guide",
      "summary": "Choose the magma forge site before ordering a pump stack. A workshop over a steady pool can save you an entire lift, provided the smith has a floor to stand on.",
      "stats": [
        "Built but unable to take orders?",
        "If jobs disappear during a refill",
        "Can a channel reach the site?",
        "Price a four-level lift"
      ],
      "sections": [
        {
          "h": "Built but unable to take orders?",
          "body": "<p>Inspect the forge from above and then drop one level. Keep the middle of the three-by-three footprint solid. Open one of the eight outer tiles directly over magma at least 4/7 deep. Check for a magma-safe anvil and building materials. A finished workshop can still have a floor blocking its access to heat.</p>"
        },
        {
          "h": "If jobs disappear during a refill",
          "body": "<p>A dip below 4/7 can cancel the forge queue. If filling a moat draws down the same pool, separate the workshop supply before running another test. Keep fighting away from the opening. In modern versions the forge leaves a gap through which creatures can climb or a dodging dwarf can fall.</p>"
        },
        {
          "h": "Can a channel reach the site?",
          "body": "<p>Gravity can deliver magma downhill, but falling magma alone will not push it back up a U-bend. A thin 1/7 layer can evaporate. For an uphill route, sketch each pump in a straight line with the intake over the source, two pump tiles alongside it and room for discharge at the far end. The source liquid sits one level below the pump.</p>"
        },
        {
          "h": "Price a four-level lift",
          "body": "<p>Allow four pumps for four levels. Order four enormous corkscrews, four blocks and four pipe sections, all magma-safe. Those twelve components exclude power transmission and containment. Enclose the outlet before connecting power, which can start a pump immediately. If the route needs a floodgate, check both the gate and its exposed linking mechanism for magma safety.</p>"
        }
      ],
      "related": [
        {
          "label": "Locate a supply",
          "href": "/world/magma"
        },
        {
          "label": "Equip a smith",
          "href": "/industry/smithing"
        },
        {
          "label": "Review the moat",
          "href": "/military/megaproject-defenses"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Heat access, depth failures and the open tile",
          "url": "https://dwarffortresswiki.org/index.php/Magma_forge"
        },
        {
          "label": "Gravity, pumping and shallow evaporation",
          "url": "https://dwarffortresswiki.org/index.php/Magma"
        },
        {
          "label": "Intake placement, parts, lift and automatic startup",
          "url": "https://dwarffortresswiki.org/index.php/Screw_pump"
        },
        {
          "label": "Which pump and link parts face the magma",
          "url": "https://dwarffortresswiki.org/index.php/Magma-safe"
        },
        {
          "label": "Exposure when the gate opens",
          "url": "https://dwarffortresswiki.org/index.php/Floodgate"
        }
      ]
    },
    {
      "category": "guides",
      "id": "forgotten-beasts",
      "title": "Forgotten Beasts and Cavern Defense",
      "summary": "A forgotten beast has arrived. Check its attack, find every route into the fortress and decide whether you can close the cavern safely.",
      "stats": [
        "Read the attack warning",
        "Find the workers",
        "Trace cavern openings",
        "Check the bridge",
        "Review military orders"
      ],
      "sections": [
        {
          "h": "Read the attack before sending a squad",
          "body": "<p>Start with the beast’s description. Forgotten beasts vary in material, movement and special attacks. For a first response, look for <strong>webs, deadly dust or flight</strong> and check where your workers are relative to the beast.</p><ul><li><strong>Webs.</strong> Keep melee soldiers back. Webs can leave them helpless in close combat.</li><li><strong>Deadly dust.</strong> Avoid gathering dwarves in the approach. Dust can throw them around and expose them to harmful syndromes.</li><li><strong>Flight.</strong> Inspect open space above the route as well as the floor.</li></ul>"
        },
        {
          "h": "Check civilian jobs and military orders",
          "body": "<p>If you have an interior burrow, check that it is active and that the intended civilians are assigned. It restricts which jobs they will take. Check their actual positions before you seal anything.</p><p>Active military orders can override burrow assignments. Review the <a href=\"/military/squad-setup/\">squad’s orders</a> for training or combat on the cavern side of the gate. Look for anyone still outside the barrier before operating it.</p>"
        },
        {
          "h": "Close the route while the bridge is clear",
          "body": "<p>A raised bridge forms a wall one level high along its selected edge. Keep the span clear and close it early. A forgotten beast standing on the bridge can prevent it from rising. Confirm the position of the wall before assuming the route is closed.</p><p>A locked door is a poor fallback. Forgotten beasts can destroy buildings, including doors. They normally avoid traps, so an ordinary cage trap in the hallway is a risky last line of defense. Review the <a href=\"/military/defenses/\">bridge and lever setup</a> before the next breach.</p>"
        },
        {
          "h": "Look for the opening you missed",
          "body": "<p>Imagine the only two entrances are a gated hallway and a mining stair. Raising the gate leaves the stair open. Trace it through every level of your <a href=\"/guides/best-fortress-layouts/\">fortress layout</a>. With a flying beast, check for an open shaft above either entrance as well.</p><p>If you cannot account for every opening, keep workers away from the exposed side. If the beast is isolated, leave the barrier in place while you check on casualties and <a href=\"/fortress/hospitals/\">prepare the hospital</a>.</p>"
        }
      ],
      "related": [
        {
          "label": "Test a raising bridge",
          "href": "/military/defenses"
        },
        {
          "label": "Check squad orders",
          "href": "/military/squad-setup"
        },
        {
          "label": "Prepare a hospital",
          "href": "/fortress/hospitals"
        },
        {
          "label": "Plan a bedroom wing",
          "href": "/guides/best-fortress-layouts"
        },
        {
          "label": "Plan workshop hauling routes",
          "href": "/fortress/fortress-design"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Fortress mode, unmodded PC 53.17. Cavern containment with an existing gate. The two-entrance example assumes a walking beast.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Forgotten_beast",
          "label": "Dwarf Fortress Wiki · Attacks, trap avoidance and bridge limits"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Cavern",
          "label": "Dwarf Fortress Wiki · Cavern arrivals"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Burrow",
          "label": "Dwarf Fortress Wiki · Job limits and military orders"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Bridge",
          "label": "Dwarf Fortress Wiki · Raising direction and clearance"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Door",
          "label": "Dwarf Fortress Wiki · Locked doors and building destroyers"
        },
        {
          "url": "https://www.bay12games.com/dwarves/",
          "label": "Bay 12 Games · PC release history"
        }
      ]
    },
    {
      "category": "blueprints",
      "id": "starter-fortress",
      "title": "Starter Fortress Blueprint",
      "summary": "Start with a central stair and two short branches. Put beds on the quiet side and a carpenter, still and supplies on the working side.",
      "stats": [
        "Mark the junction before digging",
        "Furnish the first seven rooms",
        "Test the working side",
        "Extend the right branch"
      ],
      "sections": [
        {
          "h": "Mark the junction before digging",
          "body": "<p>Pick a dry level with an existing safe stair. This sketch uses compass directions, with room sizes chosen separately.</p><ul><li><strong>North.</strong> Leave room for the protected route to the entrance.</li><li><strong>West.</strong> Dig a corridor with individual bedroom alcoves on the sides.</li><li><strong>East.</strong> Put logs next to the carpenter and leave space nearby for the still, plants and empty barrels.</li><li><strong>South.</strong> Reserve a dining area and a route for later expansion.</li></ul>"
        },
        {
          "h": "Furnish the first seven rooms",
          "body": "<p>For seven adults who each need a bedroom, seven three-tile interiors occupy 21 floor tiles before walls and halls. Make wooden beds at the carpenter, install one in each room and designate the bedroom zones. Leave the other tiles available for cabinets and chests. Place tables and chairs in the dining space.</p>"
        },
        {
          "h": "Test the working side",
          "body": "<p>Have the carpenter make a wooden barrel. Reserve an empty one for brewing and bring a stack of three brewable plants to the still. One successful job makes 15 drinks at five per plant. Check the barrel and the plant supply before adding a second still. This tests the production route without predicting how long the drinks will last.</p>"
        },
        {
          "h": "Extend the right branch",
          "body": "<p>If a new resident needs a private room, extend the west corridor by one alcove. Eight interiors use 24 tiles in this plan. If the carpenter keeps waiting for wood, inspect the east stockpile and deliveries instead. A bigger room on the west side cannot fix a missing input.</p>"
        }
      ],
      "related": [
        {
          "label": "Private rooms",
          "href": "/fortress/bedrooms-happiness"
        },
        {
          "label": "Expand production",
          "href": "/blueprints/industry-layouts"
        },
        {
          "label": "First winter",
          "href": "/guides/survive-first-winter"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Installed beds, ownership, bedroom zones and three-tile rooms",
          "url": "https://dwarffortresswiki.org/index.php/Bedroom"
        },
        {
          "label": "Wooden beds, tables, chairs and barrels",
          "url": "https://dwarffortresswiki.org/index.php/Carpenter%27s_workshop"
        },
        {
          "label": "Local workshop supplies and hauling",
          "url": "https://dwarffortresswiki.org/index.php/Stockpile"
        },
        {
          "label": "Barrel requirement, plant stack and brewing yield",
          "url": "https://dwarffortresswiki.org/index.php/Still"
        }
      ]
    },
    {
      "category": "blueprints",
      "id": "industry-layouts",
      "title": "Industry Layouts",
      "summary": "Put a small receiving pile beside each busy workshop. Start with open access and link a workshop directly only when you can supply every ingredient it needs.",
      "stats": [
        "Wood yard with two destinations",
        "A brewery beside the harvest route",
        "Why a stocked smelter still stops",
        "Trace one item before adding workshops"
      ],
      "sections": [
        {
          "h": "Wood yard with two destinations",
          "body": "<p>Lay out a main wood pile beside the carpenter and a smaller one beside the wood furnace. Have the main pile take logs from collection points near the trees. Let the furnace pile take from the main one.</p><p>Suppose six logs arrive and you want four available for furniture. Two charcoal jobs consume two logs, leaving four if nothing else uses them. The pile links move wood. They cannot enforce that production budget, so check other queued orders.</p>"
        },
        {
          "h": "A brewery beside the harvest route",
          "body": "<p>Put a small plant pile without barrels beside the plots. Place a larger plant pile beside the still and set that pile to take only from the field pile. This gives harvesters a nearby destination and leaves the longer transfer to haulers. Keep empty barrels or large pots available to the brewer. Try one stack of two brewable plants. Expect ten drinks from that job.</p>"
        },
        {
          "h": "Why a stocked smelter still stops",
          "body": "<p>A conventional smelter linked only to an ore pile cannot draw fuel from a general store. Add a stockpile that supplies fuel or remove the restriction. If ore smelting works but melting still fails, check whether the items designated for melting are also available through the allowed inputs.</p>"
        },
        {
          "h": "Trace one item before adding workshops",
          "body": "<p>Follow a log, plant or ore from the collection point to its destination. If it arrives but production stops, inspect the remaining inputs. If products accumulate inside the workshop, check the output links too. An output excluded by every linked receiving pile can remain in the workshop.</p>"
        }
      ],
      "related": [
        {
          "label": "First fort floor plan",
          "href": "/blueprints/starter-fortress"
        },
        {
          "label": "Brew a test batch",
          "href": "/industry/brewing"
        },
        {
          "label": "Steel inputs",
          "href": "/industry/steel-production"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Workshop input limits, output filters, field and wood transfers, smelter fuel and melting",
          "url": "https://dwarffortresswiki.org/index.php/Stockpile"
        },
        {
          "label": "One log per charcoal job",
          "url": "https://dwarffortresswiki.org/index.php/Wood_furnace"
        },
        {
          "label": "Plant stacks, empty containers and five drinks per plant",
          "url": "https://dwarffortresswiki.org/index.php/Still"
        }
      ]
    },
    {
      "category": "blueprints",
      "id": "defense-layouts",
      "title": "Defense Layouts",
      "summary": "For a dry entrance, put a raising bridge across a roofed passage. Add a second independently controlled gate if workers need a place to retreat between closures.",
      "stats": [
        "One gate across the passage",
        "Two gates with a waiting area",
        "Count the parts",
        "Test with both decks empty"
      ],
      "sections": [
        {
          "h": "One gate across the passage",
          "body": "<p>Imagine a straight, three-tile-wide passage running south from the surface. Reserve a deck three tiles across and two deep, with a solid anchor on the south edge. Choose that edge as the raising side so the wall closes the whole passage. Retraction would leave the underlying floor exposed. Keep a ceiling directly above the passage because the raised wall is only one level high.</p>"
        },
        {
          "h": "Two gates with a waiting area",
          "body": "<p>From north to south, place the outer bridge, a clear waiting bay, the inner bridge and the occupied hall. Keep both controls in the hall. Place the waiting bay entirely outside both deck footprints. After the last worker enters the bay and clears the outer deck, close the outer gate. Check its position before opening the inner one.</p>"
        },
        {
          "h": "Count the parts",
          "body": "<p>Each six-tile bridge takes two building materials under the bridge formula. Divide six by four, round down to one and add one. Two decks take four materials. For independent controls, each lever takes one mechanism and each connection takes two more. Set aside six mechanisms for both controls. Walls, ceiling and approach are extra.</p>"
        },
        {
          "h": "Test with both decks empty",
          "body": "<p>Have a mechanic link each lever to its own bridge. Test the outer lever alone, then the inner one. Check both opening and closing before allowing traffic. Moving bridges can throw or crush occupants. A sufficiently large creature can prevent movement. During a siege, check the flanks as well, since invaders can dig or build around an entrance.</p>"
        }
      ],
      "related": [
        {
          "label": "Test your siege response",
          "href": "/military/sieges"
        },
        {
          "label": "Trade wagon space",
          "href": "/industry/trade-depot"
        },
        {
          "label": "Creature exceptions",
          "href": "/creatures/titans"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Anchor edge, wall height, material formula, occupancy and movement hazards",
          "url": "https://dwarffortresswiki.org/index.php/Bridge"
        },
        {
          "label": "One mechanism per lever, two per link and mechanic labor",
          "url": "https://dwarffortresswiki.org/index.php/Lever"
        },
        {
          "label": "Bay 12 Siege Update, November 3, 2025",
          "url": "https://www.bay12games.com/dwarves/"
        }
      ]
    },
    {
      "category": "blueprints",
      "id": "megaproject-examples",
      "title": "Megaproject Examples",
      "summary": "Pick a megaproject you can stop halfway and still use. Try a residential district for a growing population, a brewery for a production challenge or a gallery of bridges.",
      "stats": [
        "A district of 96 bedrooms",
        "A brewery with four production halls",
        "A processional gallery of twelve spans",
        "Choose a stopping point"
      ],
      "sections": [
        {
          "h": "A district of 96 bedrooms",
          "body": "<p>Build one wing of twelve private bedrooms. Give each a three-tile interior with a bed, cabinet and chest. Designate a separate bedroom zone for each. Check ownership and the walk to the main stair before repeating the wing. Eight wings give 96 rooms and 288 interior tiles, excluding walls and corridors. Married couples can share a room, so count actual households before building the last wing.</p>"
        },
        {
          "h": "A brewery with four production halls",
          "body": "<p>Reserve one still per hall and stage brewable plants and empty containers beside each. Try one job in the first hall with a stack of three plants and a suitable empty barrel. At five drinks per plant that makes 15 drinks. Four identical successful jobs give 60 drinks. That figure measures one batch across the halls. Watch whether haulers can replenish all four before expanding further.</p>"
        },
        {
          "h": "A processional gallery of twelve spans",
          "body": "<p>Plan twelve separate three-by-eight bridges on solid landings, with walkable approaches. Leave the decks static if you only need a walkway. Each deck covers 24 tiles and takes seven building materials under the bridge formula. Twelve decks total 288 deck tiles and 84 materials. This excludes the landings. Finish and walk the first span before laying out the rest.</p>"
        },
        {
          "h": "Choose a stopping point",
          "body": "<p>A bedroom wing is useful once occupied, a brewing hall once its inputs circulate and a bridge once the far landing connects. If the next section would consume materials needed by the occupied fort, leave that section on the drawing board.</p>"
        }
      ],
      "related": [
        {
          "label": "Bedroom furnishing",
          "href": "/fortress/bedrooms-happiness"
        },
        {
          "label": "Workshop routing",
          "href": "/blueprints/industry-layouts"
        },
        {
          "label": "Gate controls",
          "href": "/blueprints/defense-layouts"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Fortress mode on PC. Community documentation for 53.17. Examples are planning advice.",
      "references": [
        {
          "label": "Bedroom zones, shared rooms and three-tile furnishings",
          "url": "https://dwarffortresswiki.org/index.php/Bedroom"
        },
        {
          "label": "One plant stack, empty container and five drinks per unit",
          "url": "https://dwarffortresswiki.org/index.php/Still"
        },
        {
          "label": "Staging supplies at a workshop",
          "url": "https://dwarffortresswiki.org/index.php/Stockpile"
        },
        {
          "label": "Static decks, supports and material formula",
          "url": "https://dwarffortresswiki.org/index.php/Bridge"
        }
      ]
    },
    {
      "category": "updates",
      "id": "patch-notes",
      "title": "Patch Notes for Dwarf Fortress 53.15–53.17",
      "summary": "Which changes need a new world? Check extinct animal settings, tavern behavior and mining sounds before you abandon an existing fortress.",
      "stats": [
        "53.17 audio",
        "53.16 taverns",
        "53.15 wildlife"
      ],
      "sections": [
        {
          "h": "June 25, 2026 · 53.15 and new worlds",
          "body": "<p><strong>Generate a new world for the 100 added extinct animals and their animal people.</strong> Starting another fortress in a world you made before 53.15 leaves you with the old wildlife. For a graphics change alone, keep your save. Bay 12 expected existing animal people to show held equipment and some clothing in older worlds.</p><p>During generation, decide what kind of encounter you want. The five settings let you keep the animals extinct, restrict them to isolated areas, put them in untamed wilds, spread them throughout the wilderness or allow most civilizations to domesticate them.</p><p>Suppose you generated a world after the update but chose to keep the animals extinct. Check that choice before you spend another evening searching new embark sites. To change the wildlife for your next game, generate a separate world with the setting you want.</p>"
        },
        {
          "h": "August 5, 2026 · 53.16 and tavern deaths",
          "body": "<p>This patch addressed a patron ordering from every keeper in the tavern and drinking the entire round. A drunk patron can also decide to stop ordering, and a keeper can refuse service. Both decisions depend on personality.</p><p>If trouble continues, check the build and follow a single patron through a busy visit. Record which keepers serve that patron. A death on its own tells you little about whether the old ordering bug has returned. If you try fewer keepers, leave the room layout alone so you can compare the two visits.</p>"
        },
        {
          "h": "November 9, 2026 · 53.17 and mining sounds",
          "body": "<p>Fortress mode places mining sounds near the active dig site. Rock muffles the work, and a breakthrough into water can sound different from one into a cavern. Pause when the sound changes and inspect the exposed tile before extending the dig.</p><p>If the buttons are louder than the pickaxes, lower the interface volume separately in the options menu. Then move the view from the surface down to the active mine. Keep the other volume settings fixed so you can hear the surface ambience fade as you descend.</p>"
        }
      ],
      "related": [
        {
          "label": "Mining",
          "href": "/industry/mining/"
        },
        {
          "label": "Taverns",
          "href": "/fortress/tavern-systems/"
        },
        {
          "label": "World generation",
          "href": "/world/world-generation/"
        }
      ],
      "lastUpdated": "2026-12-28",
      "releaseSources": [
        {
          "label": "Bay 12 Games · Development log and dated change lists",
          "url": "https://www.bay12games.com/dwarves/"
        },
        {
          "label": "Bay 12 Games · Classic versions and release dates",
          "url": "https://www.bay12games.com/dwarves/older_versions.html"
        },
        {
          "label": "Dwarf Fortress · 53.15 dinosaur update",
          "url": "https://steamcommunity.com/games/975370/announcements/detail/701020331235606548"
        },
        {
          "label": "Dwarf Fortress · 53.16 anniversary update",
          "url": "https://steamcommunity.com/games/975370/announcements/detail/676253720257759385"
        },
        {
          "label": "Dwarf Fortress · 53.17 audio update",
          "url": "https://steamcommunity.com/games/975370/announcements/detail/711165499190280952"
        }
      ]
    },
    {
      "category": "updates",
      "id": "dev-diary-summaries",
      "title": "Dev Diary Summaries for Returning Overseers",
      "summary": "A timeline for returning players who want to know which diplomacy, animal and audio changes are already playable.",
      "stats": [
        "53.13",
        "53.14",
        "53.15",
        "53.17",
        "53.18"
      ],
      "sections": [
        {
          "h": "May 13, 2026 · What became playable?",
          "body": "<p>Bay 12 listed diplomacy among its plans in December 2025. The May release of 53.13 spells out which actions a messenger can actually take. If a trading partner has stopped visiting, appoint a messenger where you assign the manager and broker. Open the world screen and look for a mission to improve trade. For a new partner, try making contact or opening trade.</p><p>Messengers can negotiate peace too. If you want an alliance, check whether the monarch is in your fortress first. The release lists that as a requirement. An absent monarch is a reason to reconsider the goal before replacing a messenger.</p>"
        },
        {
          "h": "May 20 · Is a crash report still relevant?",
          "body": "<p>Version 53.14 fixed a crash connected to the previous announcement changes. For a report from that week, record the build that crashed and what appeared on screen. A report about diplomacy on 53.13 and one about a crash on 53.14 need separate checks.</p>"
        },
        {
          "h": "June 25 · Can an old world show new artwork?",
          "body": "<p>Yes. The 53.15 notes distinguish visible equipment on existing animal people from the populations added during world generation. If an animal person suddenly appears to carry a weapon, check when the world was made before you go looking for dinosaurs.</p>"
        },
        {
          "h": "November 9 · What audio shipped?",
          "body": "<p>The 53.17 release brings spatial mining sounds and biome ambience to fortress mode. Bay 12 also described the new system as a way to add more variety in the future. If a particular sound matters to you, look for it in the list of released effects before troubleshooting your speakers.</p>"
        },
        {
          "h": "December 17 · Why do my announcements look reversed?",
          "body": "<p>Version 53.18 puts recent announcements first and offers an option to restore the old order. If you are following a report written for an earlier version, check the sorting direction before you decide which event triggered the next one.</p><p>For example, suppose you see a cancellation above a supply warning. With newest first, the warning came earlier. With oldest first, the cancellation came earlier. The order tells you which event to investigate first. It cannot prove that one caused the other.</p>"
        }
      ],
      "related": [
        {
          "label": "Trading",
          "href": "/industry/trade-depot/"
        }
      ],
      "lastUpdated": "2026-12-28",
      "releaseSources": [
        {
          "label": "Bay 12 Games · Development log and dated change lists",
          "url": "https://www.bay12games.com/dwarves/"
        },
        {
          "label": "Bay 12 Games · Classic versions and release dates",
          "url": "https://www.bay12games.com/dwarves/older_versions.html"
        },
        {
          "label": "Dwarf Fortress · 53.13 diplomacy update",
          "url": "https://steamcommunity.com/games/975370/announcements/detail/693135146596958389"
        },
        {
          "label": "Bay 12 Games · Development plans as of December 18, 2025",
          "url": "https://www.bay12games.com/dwarves/dev.html"
        }
      ]
    },
    {
      "category": "guides",
      "id": "why-fortresses-fail",
      "title": "Why Fortresses Fail",
      "summary": "Pause at a repeated cancellation or a breach. Follow a single job or entry route to find what failed, then test one change before resuming expansion.",
      "stats": [
        "Recent cancellations",
        "Workshop inputs",
        "Storage and refuse routes",
        "Cavern access"
      ],
      "sections": [
        {
          "h": "“Needs unrotten” keeps appearing",
          "body": "<p>Pick the workshop named in the cancellation. An ingredient can be fresh and still unavailable because it is forbidden, marked for dumping, in use on another job or beyond reach. Follow one candidate item to the workshop. Correct the first restriction you find, then queue a single job and check for finished output.</p>"
        },
        {
          "h": "The still has plants but makes no drinks",
          "body": "<p>Imagine linking the still to a pile of plump helmets while all the empty barrels sit in a separate store. If the still takes inputs only from the plant pile, brewing can stall. Link the barrel supply too, or remove the input restriction. Watch for a completed batch before ordering more crops.</p>"
        },
        {
          "h": "A purple cloud keeps returning",
          "body": "<p>Inspect the underground work area for spoiled meals, corpses and body parts. A barrel of meat left in a corridor can still rot. Check for an available food stockpile and follow the route from the kitchen. If fresh meals reach storage but the smell returns, check for remains nearby. A dwarf’s stress can persist as memories resurface. Look for recurring causes in their <a href=\"/fortress/bedrooms-happiness\">thoughts</a>.</p>"
        },
        {
          "h": "A cavern attack reached the workshops",
          "body": "<p>Trace the creature’s path back to the opening. Which work areas are on that route? Choose a point you can close while leaving an internal path between the food stores and living quarters. Cage traps can catch ordinary wildlife, but they offer little protection against a Forgotten Beast. Before reopening the passage, decide where the squad can intercept an intruder.</p>"
        },
        {
          "h": "Replay the failure",
          "body": "<p>Sketch the route on your <a href=\"/beginner-guide/first-fortress-tutorial\">starting layout</a>. Write down the first warning you observed, the change you made and the result. A finished brewing job tests input access. It tells you nothing about whether the resulting drinks will be reachable with the entrance sealed. If the entire simulation is slow, investigate <a href=\"/guides/fps-optimization\">fortress performance</a> separately.</p>"
        }
      ],
      "related": [
        {
          "href": "/beginner-guide/common-beginner-mistakes",
          "label": "Review early mistakes"
        },
        {
          "href": "/guides/survive-first-winter",
          "label": "Prepare winter supplies"
        },
        {
          "href": "/guides/stop-tantrum-spirals",
          "label": "Respond to escalating distress"
        },
        {
          "href": "/military/squad-setup",
          "label": "Organise a squad"
        },
        {
          "href": "/world/caverns",
          "label": "Check cavern hazards"
        }
      ],
      "sources": [
        "communityWiki",
        "bay12",
        "reddit",
        "steamDiscussions"
      ],
      "lastUpdated": "2026-12-24",
      "scope": "Unmodded Fortress mode on PC. Selected failure scenarios and suggested tests. The examples do not rank causes of fortress loss.",
      "references": [
        {
          "url": "https://dwarffortresswiki.org/index.php/Miasma",
          "label": "Miasma, spoiled food and reasons a workshop cannot use an item"
        },
        {
          "url": "https://dwarffortresswiki.org/index.php/Brewing",
          "label": "Brewer, plant yield, seeds, containers and workshop links"
        },
        {
          "url": "https://dwarffortresswiki.org/Stress",
          "label": "Stress from events and recurring memories"
        },
        {
          "url": "https://dwarffortresswiki.org/Losing",
          "label": "Losing a fortress through thirst, starvation or cavern breaches"
        }
      ]
    }
  ]
});
})();
