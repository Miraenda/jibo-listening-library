'use strict';
/* Listening Library — prefilled catalog (OGG-only since v1.0.2).
 * Every URL below was taken from the archive.org metadata API
 * (https://archive.org/metadata/<identifier>) at build time;
 * the recordings are public-domain LibriVox recordings.
 *
 * v1.5.0 (Dec 27, 2026): SEVENTY-FIVE books, 4,104 chapters,
 * built by build/generate-catalog-v150.js from the Space
 * version's 80-book catalog, OGG-only:
 *  - the 72 books whose chapters are all OGG (the original
 *    eighteen below among them, byte-for-byte unchanged);
 *  - The Book of the Thousand Nights and a Night in Volumes
 *    1-10 only (400 chapters) — Volumes 11-14 are MP3-only
 *    and left out;
 *  - The Idiot in its complete OGG recording (two items:
 *    Parts 1-2 read by Martin Geeson, Parts 3-4 by Alia
 *    Makki and Jan Moorehouse; the Eva M. Martin translation)
 *    — not the MP3-only Bruce Pirie Version 2;
 *  - The King in Yellow in its OGG Version 1 (two items:
 *    Peter Yearsley; Maria Celano, Betsie Bush and Sandra).
 * Held out entirely (MP3-only on LibriVox): Dead Souls, At
 * the Mountains of Madness, The Call of Cthulhu, The Case
 * of Charles Dexter Ward, The Shadow Over Innsmouth.
 * Multi-volume works (War and Peace, Anna Karenina, Les
 * Misérables, The Wealth of Nations, the Nights) are single
 * entries whose chapters run across their LibriVox items in
 * order; chapter titles keep the API's own wording, with the
 * Space's structural prefixes restored where a volume's
 * files restart their numbering (War and Peace's "Book N:",
 * Anna Karenina's Books 4, 7 and 8). Books whose items carry
 * no file title metadata at all (A Little Princess) take
 * their chapter titles from the LibriVox API's section list.
 * The original eighteen keep the v1.3.0 TITLE_FIXES
 * corrections ("Black Dogg", "the Blnd Man", "Chatper",
 * "Seveh"/"Seveb", "Bascombe").
 * The shelf DISPLAYS the books alphabetized by title, ignoring
 * a leading A / An / The — that sort lives in index.js, so
 * this file's order is just the build order, not shelf order.
 * Each chapter's single "url" is its Ogg Vorbis file, addressed
 * DIRECTLY on the item's storage node (the metadata response's
 * "server" + "dir" fields, recorded per book as "server") —
 * since v1.0.3 there is no archive.org/download redirect in
 * any prefilled chapter URL. "cover" is the book's shelf cover
 * colour, as a "#RRGGBB" string. */
const BOOKS = [
  {
    "id": "treasure_island_1307_librivox",
    "title": "Treasure Island",
    "author": "Robert Louis Stevenson",
    "reader": "Mark F. Smith",
    "runtime": "7:34:01",
    "server": "dn601305.us.archive.org",
    "cover": "#43105F",
    "chapters": [
      {
        "title": "01 - At the \"Admiral Benbow\"",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_01_stevenson.ogg"
      },
      {
        "title": "02 - Black Dog Appears and Disappears",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_02_stevenson.ogg"
      },
      {
        "title": "03 - The Black Spot",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_03_stevenson.ogg"
      },
      {
        "title": "04 - The Sea Chest",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_04_stevenson.ogg"
      },
      {
        "title": "05 - The Last of the Blind Man",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_05_stevenson.ogg"
      },
      {
        "title": "06 - The Captain's Papers",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_06_stevenson.ogg"
      },
      {
        "title": "07 - I Go to Bristol",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_07_stevenson.ogg"
      },
      {
        "title": "08 - At the Sign of the \"Spy-Glass\"",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_08_stevenson.ogg"
      },
      {
        "title": "09 - Powder and Arms",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_09_stevenson.ogg"
      },
      {
        "title": "10 - The Voyage",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_10_stevenson.ogg"
      },
      {
        "title": "11 - What I Heard in the Apple Barrel",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_11_stevenson.ogg"
      },
      {
        "title": "12 - Council of War",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_12_stevenson.ogg"
      },
      {
        "title": "13 - How My Shore Adventure Began",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_13_stevenson.ogg"
      },
      {
        "title": "14 - The First Blow",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_14_stevenson.ogg"
      },
      {
        "title": "15 - The Man of the Island",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_15_stevenson.ogg"
      },
      {
        "title": "16 - How the Ship Was Abandoned",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_16_stevenson.ogg"
      },
      {
        "title": "17 - The Jolly-Boat's Last Trip",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_17_stevenson.ogg"
      },
      {
        "title": "18 - End of the First Day's Fighting",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_18_stevenson.ogg"
      },
      {
        "title": "19 - The Garrison in the Stockade",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_19_stevenson.ogg"
      },
      {
        "title": "20 - Silver's Embassy",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_20_stevenson.ogg"
      },
      {
        "title": "21 - The Attack",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_21_stevenson.ogg"
      },
      {
        "title": "22 - How My Sea Adventure Began",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_22_stevenson.ogg"
      },
      {
        "title": "23 - The Ebb Tide Runs",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_23_stevenson.ogg"
      },
      {
        "title": "24 - The Cruise of the Coracle",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_24_stevenson.ogg"
      },
      {
        "title": "25 - I Strike the Jolly Roger",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_25_stevenson.ogg"
      },
      {
        "title": "26 - Israel Hands",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_26_stevenson.ogg"
      },
      {
        "title": "27 - Pieces of Eight",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_27_stevenson.ogg"
      },
      {
        "title": "28 - In the Enemy's Camp",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_28_stevenson.ogg"
      },
      {
        "title": "29 - The Black Spot Again",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_29_stevenson.ogg"
      },
      {
        "title": "30 - On Parole",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_30_stevenson.ogg"
      },
      {
        "title": "31 - The Treasure Hunt - Flint's Pointer",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_31_stevenson.ogg"
      },
      {
        "title": "32 - The Voice Among the Trees",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_32_stevenson.ogg"
      },
      {
        "title": "33 - The Fall of a Chieftain",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_33_stevenson.ogg"
      },
      {
        "title": "34 - And Last",
        "url": "https://dn601305.us.archive.org/0/items/treasure_island_1307_librivox/treasureisland_34_stevenson.ogg"
      }
    ]
  },
  {
    "id": "moby_dick_librivox",
    "title": "Moby Dick; or, The Whale",
    "author": "Herman Melville",
    "reader": "Stewart Wills",
    "runtime": "24:37:50",
    "server": "dn801705.us.archive.org",
    "cover": "#6E1423",
    "chapters": [
      {
        "title": "Chapter 000: Etymology and Extracts",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_000_melville.ogg"
      },
      {
        "title": "Chapter 001-002",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_001_002_melville.ogg"
      },
      {
        "title": "Chapter 003",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_003_melville.ogg"
      },
      {
        "title": "Chapter 004-007",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_004_007_melville.ogg"
      },
      {
        "title": "Chapter 008-009",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_008_009_melville.ogg"
      },
      {
        "title": "Chapter 010-012",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_010_012_melville.ogg"
      },
      {
        "title": "Chapter 013-015",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_013_015_melville.ogg"
      },
      {
        "title": "Chapter 016",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_016_melville.ogg"
      },
      {
        "title": "Chapter 017-021",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_017_021_melville.ogg"
      },
      {
        "title": "Chapter 022-025",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_022_025_melville.ogg"
      },
      {
        "title": "Chapter 026-027",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_026_027_melville.ogg"
      },
      {
        "title": "Chapter 028-031",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_028_031_melville.ogg"
      },
      {
        "title": "Chapter 032",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_032_melville.ogg"
      },
      {
        "title": "Chapter 033-035",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_033_035_melville.ogg"
      },
      {
        "title": "Chapter 036-040",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_036_040_melville.ogg"
      },
      {
        "title": "Chapter 041",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_041_melville.ogg"
      },
      {
        "title": "Chapter 042-044",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_042_044_melville.ogg"
      },
      {
        "title": "Chapter 045-047",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_045_047_melville.ogg"
      },
      {
        "title": "Chapter 048-050",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_048_050_melville.ogg"
      },
      {
        "title": "Chapter 051-053",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_051_053_melville.ogg"
      },
      {
        "title": "Chapter 054",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_054_melville.ogg"
      },
      {
        "title": "Chapter 055-058",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_055_058_melville.ogg"
      },
      {
        "title": "Chapter 059-063",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_059_063_melville.ogg"
      },
      {
        "title": "Chapter 064-067",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_064_067_melville.ogg"
      },
      {
        "title": "Chapter 068-071",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_068_071_melville.ogg"
      },
      {
        "title": "Chapter 072-073",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_072_073_melville.ogg"
      },
      {
        "title": "Chapter 074-077",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_074_077_melville.ogg"
      },
      {
        "title": "Chapter 078-080",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_078_080_melville.ogg"
      },
      {
        "title": "Chapter 081-082",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_081_082_melville.ogg"
      },
      {
        "title": "Chapter 083-086",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_083_086_melville.ogg"
      },
      {
        "title": "Chapter 087-088",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_087_088_melville.ogg"
      },
      {
        "title": "Chapter 089-091",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_089_091_melville.ogg"
      },
      {
        "title": "Chapter 092-096",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_092_096_melville.ogg"
      },
      {
        "title": "Chapter 097-100",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_097_100_melville.ogg"
      },
      {
        "title": "Chapter 101-104",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_101_104_melville.ogg"
      },
      {
        "title": "Chapter 105-108",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_105_108_melville.ogg"
      },
      {
        "title": "Chapter 109-113",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_109_113_melville.ogg"
      },
      {
        "title": "Chapter 114-118",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_114_118_melville.ogg"
      },
      {
        "title": "Chapter 119-123",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_119_123_melville.ogg"
      },
      {
        "title": "Chapter 124-127",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_124_127_melville.ogg"
      },
      {
        "title": "Chapter 128-132",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_128_132_melville.ogg"
      },
      {
        "title": "Chapter 133",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_133_melville.ogg"
      },
      {
        "title": "Chapter 134",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_134_melville.ogg"
      },
      {
        "title": "Chapter 135 and Epilogue",
        "url": "https://dn801705.us.archive.org/0/items/moby_dick_librivox/mobydick_135_melville.ogg"
      }
    ]
  },
  {
    "id": "pride_prejudice_krs_librivox",
    "title": "Pride and Prejudice",
    "author": "Jane Austen",
    "reader": "Karen Savage",
    "runtime": "10:23:00",
    "server": "dn801706.us.archive.org",
    "cover": "#1F3864",
    "chapters": [
      {
        "title": "Chapter 01",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_01_austen.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_02_austen.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_03_austen.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_04_austen.ogg"
      },
      {
        "title": "Chapter 5",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_05_austen.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_06_austen.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_07_austen.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_08_austen.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_09_austen.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_10_austen.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_11_austen.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_12_austen.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_13_austen.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_14_austen.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_15_austen.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_16_austen.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_17_austen.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_18_austen.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_19_austen.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_20_austen.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_21_austen.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_22_austen.ogg"
      },
      {
        "title": "Chapter 23",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_23_austen.ogg"
      },
      {
        "title": "Chapter 24",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_24_austen.ogg"
      },
      {
        "title": "Chapter 25",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_25_austen.ogg"
      },
      {
        "title": "Chapter 26",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_26_austen.ogg"
      },
      {
        "title": "Chapter 27",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_27_austen.ogg"
      },
      {
        "title": "Chapter 28",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_28_austen.ogg"
      },
      {
        "title": "Chapter 29",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_29_austen.ogg"
      },
      {
        "title": "Chapter 30",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_30_austen.ogg"
      },
      {
        "title": "Chapter 31",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_31_austen.ogg"
      },
      {
        "title": "Chapter 32",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_32_austen.ogg"
      },
      {
        "title": "Chapter 33",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_33_austen.ogg"
      },
      {
        "title": "Chapter 34",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_34_austen.ogg"
      },
      {
        "title": "Chapter 35",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_35_austen.ogg"
      },
      {
        "title": "Chapter 36",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_36_austen.ogg"
      },
      {
        "title": "Chapter 37",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_37_austen.ogg"
      },
      {
        "title": "Chapter 38",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_38_austen.ogg"
      },
      {
        "title": "Chapter 39",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_39_austen.ogg"
      },
      {
        "title": "Chapter 40",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_40_austen.ogg"
      },
      {
        "title": "Chapter 41",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_41_austen.ogg"
      },
      {
        "title": "Chapter 42",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_42_austen.ogg"
      },
      {
        "title": "Chapter 43",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_43_austen.ogg"
      },
      {
        "title": "Chapter 44",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_44_austen.ogg"
      },
      {
        "title": "Chapter 45",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_45_austen.ogg"
      },
      {
        "title": "Chapter 46",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_46_austen.ogg"
      },
      {
        "title": "Chapter 47",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_47_austen.ogg"
      },
      {
        "title": "Chapter 48",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_48_austen.ogg"
      },
      {
        "title": "Chapter 49",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_49_austen.ogg"
      },
      {
        "title": "Chapter 50",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_50_austen.ogg"
      },
      {
        "title": "Chapter 51",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_51_austen.ogg"
      },
      {
        "title": "Chapter 52",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_52_austen.ogg"
      },
      {
        "title": "Chapter 53",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_53_austen.ogg"
      },
      {
        "title": "Chapter 54",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_54_austen.ogg"
      },
      {
        "title": "Chapter 55",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_55_austen.ogg"
      },
      {
        "title": "Chapter 56",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_56_austen.ogg"
      },
      {
        "title": "Chapter 57",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_57_austen.ogg"
      },
      {
        "title": "Chapter 58",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_58_austen.ogg"
      },
      {
        "title": "Chapter 59",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_59_austen.ogg"
      },
      {
        "title": "Chapter 60",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_60_austen.ogg"
      },
      {
        "title": "Chapter 61",
        "url": "https://dn801706.us.archive.org/0/items/pride_prejudice_krs_librivox/pride_and_prejudice_61_austen.ogg"
      }
    ]
  },
  {
    "id": "frankenstein_cs_librivox",
    "title": "Frankenstein",
    "author": "Mary Shelley",
    "reader": "Cori Samuel",
    "runtime": "7:59:15",
    "server": "dn801309.us.archive.org",
    "cover": "#1E5631",
    "chapters": [
      {
        "title": "01 - Dedication and Preface",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_01_shelley.ogg"
      },
      {
        "title": "02 - Vol. I, Letter I",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_02_shelley.ogg"
      },
      {
        "title": "03 - Vol. I, Letter II",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_03_shelley.ogg"
      },
      {
        "title": "04 - Vol. I, Letter III",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_04_shelley.ogg"
      },
      {
        "title": "05 - Vol. I, Letter IV",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_05_shelley.ogg"
      },
      {
        "title": "06 - Vol. I, Chapter I",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_06_shelley.ogg"
      },
      {
        "title": "07 - Vol. I, Chapter II",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_07_shelley.ogg"
      },
      {
        "title": "08 - Vol. I, Chapter III",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_08_shelley.ogg"
      },
      {
        "title": "09 - Vol. I, Chapter IV",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_09_shelley.ogg"
      },
      {
        "title": "10 - Vol. I, Chapter V",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_10_shelley.ogg"
      },
      {
        "title": "11 - Vol. I, Chapter VI",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_11_shelley.ogg"
      },
      {
        "title": "12 - Vol. I, Chapter VII",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_12_shelley.ogg"
      },
      {
        "title": "13 - Vol. II, Chapter I",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_13_shelley.ogg"
      },
      {
        "title": "14 - Vol. II, Chapter II",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_14_shelley.ogg"
      },
      {
        "title": "15 - Vol. II, Chapter III",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_15_shelley.ogg"
      },
      {
        "title": "16 - Vol. II, Chapter IV",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_16_shelley.ogg"
      },
      {
        "title": "17 - Vol. II, Chapter V",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_17_shelley.ogg"
      },
      {
        "title": "18 - Vol. II, Chapter VI",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_18_shelley.ogg"
      },
      {
        "title": "19 - Vol. II, Chapter VII",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_19_shelley.ogg"
      },
      {
        "title": "20 - Vol. II, Chapter VIII",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_20_shelley.ogg"
      },
      {
        "title": "21 - Vol. II, Chapter IX",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_21_shelley.ogg"
      },
      {
        "title": "22 - Vol. III, Chapter I",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_22_shelley.ogg"
      },
      {
        "title": "23 - Vol. III, Chapter II",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_23_shelley.ogg"
      },
      {
        "title": "24 - Vol. III, Chapter III",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_24_shelley.ogg"
      },
      {
        "title": "25 - Vol. III, Chapter IV",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_25_shelley.ogg"
      },
      {
        "title": "26 - Vol. III, Chapter V",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_26_shelley.ogg"
      },
      {
        "title": "27 - Vol. III, Chapter VI",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_27_shelley.ogg"
      },
      {
        "title": "28 - Vol. III, Chapter VII",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_28_shelley.ogg"
      },
      {
        "title": "29 - Vol. III, Letters",
        "url": "https://dn801309.us.archive.org/0/items/frankenstein_cs_librivox/frankenstein_29_shelley.ogg"
      }
    ]
  },
  {
    "id": "alices_adventures_1005_librivox",
    "title": "Alice's Adventures in Wonderland",
    "author": "Lewis Carroll",
    "reader": "Eric Leach",
    "runtime": "2:31:21",
    "server": "dn601704.us.archive.org",
    "cover": "#5E2750",
    "chapters": [
      {
        "title": "01 - Poem & Down the Rabbit-hole",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_01_carroll.ogg"
      },
      {
        "title": "02 - The Pool of Tears",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_02_carroll.ogg"
      },
      {
        "title": "03 - A Caucus-race and a Long Tale",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_03_carroll.ogg"
      },
      {
        "title": "04 - The Rabbit sends in a Little Bill",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_04_carroll.ogg"
      },
      {
        "title": "05 - Advice from a Caterpillar",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_05_carroll.ogg"
      },
      {
        "title": "06 - Pig and Pepper",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_06_carroll.ogg"
      },
      {
        "title": "07 - A Mad Tea-party",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_07_carroll.ogg"
      },
      {
        "title": "08 - The Queen's Croquet-ground",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_08_carroll.ogg"
      },
      {
        "title": "09 - The Mock Turtle's Story",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_09_carroll.ogg"
      },
      {
        "title": "10 - The Lobster Quadrille",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_10_carroll.ogg"
      },
      {
        "title": "11 - Who Stole the Tarts?",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_11_carroll.ogg"
      },
      {
        "title": "12 - Alice's Evidence",
        "url": "https://dn601704.us.archive.org/0/items/alices_adventures_1005_librivox/wonderland_12_carroll.ogg"
      }
    ]
  },
  {
    "id": "adventures_sherlockholmes_1007_librivox",
    "title": "The Adventures of Sherlock Holmes",
    "author": "Arthur Conan Doyle",
    "reader": "Mark F. Smith",
    "runtime": "11:14:43",
    "server": "dn601701.us.archive.org",
    "cover": "#0F4C4C",
    "chapters": [
      {
        "title": "01 - A Scandal in Bohemia",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_01_doyle.ogg"
      },
      {
        "title": "02 - The Red-Headed League",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_02_doyle.ogg"
      },
      {
        "title": "03 - A Case of Identity",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_03_doyle.ogg"
      },
      {
        "title": "04 - The Boscombe Valley Mystery",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_04_doyle.ogg"
      },
      {
        "title": "05 - The Five Orange Pips",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_05_doyle.ogg"
      },
      {
        "title": "06 - The Man With the Twisted Lip",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_06_doyle.ogg"
      },
      {
        "title": "07 - The Adventure of the Blue Carbuncle",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_07_doyle.ogg"
      },
      {
        "title": "08 - The Adventure of the Speckled Band",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_08_doyle.ogg"
      },
      {
        "title": "09 - The Adventure of the Engineer's Thumb",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_09_doyle.ogg"
      },
      {
        "title": "10 - The Adventure of the Noble Bachelor",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_10_doyle.ogg"
      },
      {
        "title": "11 - The Adventure of the Beryl Coronet",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_11_doyle.ogg"
      },
      {
        "title": "12 - The Adventure of the Copper Beeches",
        "url": "https://dn601701.us.archive.org/0/items/adventures_sherlockholmes_1007_librivox/adventuresherlockholmes_12_doyle.ogg"
      }
    ]
  },
  {
    "id": "jane_eyre_ver03_0809_librivox",
    "title": "Jane Eyre",
    "author": "Charlotte Brontë",
    "reader": "Elizabeth Klett",
    "runtime": "18:36:29",
    "server": "ia601607.us.archive.org",
    "cover": "#7B2D26",
    "chapters": [
      {
        "title": "01 - Chapter 01",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_01_bronte.ogg"
      },
      {
        "title": "02 - Chapter 02",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_02_bronte.ogg"
      },
      {
        "title": "03 - Chapter 03",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_03_bronte.ogg"
      },
      {
        "title": "04 - Chapter 04",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_04_bronte.ogg"
      },
      {
        "title": "05 - Chapter 05",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_05_bronte.ogg"
      },
      {
        "title": "06 - Chapter 06",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_06_bronte.ogg"
      },
      {
        "title": "07 - Chapter 07",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_07_bronte.ogg"
      },
      {
        "title": "08 - Chapter 08",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_08_bronte.ogg"
      },
      {
        "title": "09 - Chapter 9",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_09_bronte.ogg"
      },
      {
        "title": "10 - Chapter 10",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_10_bronte.ogg"
      },
      {
        "title": "11 - Chapter 11",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_11_bronte.ogg"
      },
      {
        "title": "12 - Chapter 12",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_12_bronte.ogg"
      },
      {
        "title": "13 - Chapter 13",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_13_bronte.ogg"
      },
      {
        "title": "14 - Chapter 14",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_14_bronte.ogg"
      },
      {
        "title": "15 - Chapter 15",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_15_bronte.ogg"
      },
      {
        "title": "16 - Chapter 16",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_16_bronte.ogg"
      },
      {
        "title": "17 - Chapter 17",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_17_bronte.ogg"
      },
      {
        "title": "18 - Chapter 18",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_18_bronte.ogg"
      },
      {
        "title": "19 - Chapter 19",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_19_bronte.ogg"
      },
      {
        "title": "20 - Chapter 20",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_20_bronte.ogg"
      },
      {
        "title": "21 - Chapter 21",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_21_bronte.ogg"
      },
      {
        "title": "22 - Chapter 22",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_22_bronte.ogg"
      },
      {
        "title": "23 - Chapter 23",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_23_bronte.ogg"
      },
      {
        "title": "24 - Chapter 24",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_24_bronte.ogg"
      },
      {
        "title": "25 - Chapter 25",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_25_bronte.ogg"
      },
      {
        "title": "26 - Chapter 26",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_26_bronte.ogg"
      },
      {
        "title": "27 - Chapter 27",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_27_bronte.ogg"
      },
      {
        "title": "28 - Chapter 28",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_28_bronte.ogg"
      },
      {
        "title": "29 - Chapter 29",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_29_bronte.ogg"
      },
      {
        "title": "30 - Chapter 30",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_30_bronte.ogg"
      },
      {
        "title": "31 - Chapter 31",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_31_bronte.ogg"
      },
      {
        "title": "32 - Chapter 32",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_32_bronte.ogg"
      },
      {
        "title": "33 - Chapter 33",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_33_bronte.ogg"
      },
      {
        "title": "34 - Chapter 34",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_34_bronte.ogg"
      },
      {
        "title": "35 - Chapter 35",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_35_bronte.ogg"
      },
      {
        "title": "36 - Chapter 36",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_36_bronte.ogg"
      },
      {
        "title": "37 - Chapter 37",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_37_bronte.ogg"
      },
      {
        "title": "38 - Chapter 38, Conclusion",
        "url": "https://ia601607.us.archive.org/8/items/jane_eyre_ver03_0809_librivox/janeeyre_38_bronte.ogg"
      }
    ]
  },
  {
    "id": "tale_of_two_cities_1012_librivox",
    "title": "A Tale of Two Cities",
    "author": "Charles Dickens",
    "reader": "Paul Adams",
    "runtime": "15:29:14",
    "server": "dn801704.us.archive.org",
    "cover": "#26324A",
    "chapters": [
      {
        "title": "01 - Bk1 Ch01 - The Period",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_01_dickens.ogg"
      },
      {
        "title": "02 - Bk1 Ch02 - The Mail",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_02_dickens.ogg"
      },
      {
        "title": "03 - Bk1 Ch03 - The Night Shadows",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_03_dickens.ogg"
      },
      {
        "title": "04 - Bk1 Ch04 - The Preparation",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_04_dickens.ogg"
      },
      {
        "title": "05 - Bk1 Ch05 - The Wine Shop",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_05_dickens.ogg"
      },
      {
        "title": "06 - Bk1 Ch06 - The Shoemaker",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_06_dickens.ogg"
      },
      {
        "title": "07 - Bk2 Ch01 - Five Years Later",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_07_dickens.ogg"
      },
      {
        "title": "08 - Bk2 Ch02 - A Sight",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_08_dickens.ogg"
      },
      {
        "title": "09 - Bk2 Ch03 - A Disappointment",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_09_dickens.ogg"
      },
      {
        "title": "10 - Bk2 Ch04 - Congratulatory",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_10_dickens.ogg"
      },
      {
        "title": "11 - Bk2 Ch05 - The Jackal",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_11_dickens.ogg"
      },
      {
        "title": "12 - Bk2 Ch06 - Hundreds of People",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_12_dickens.ogg"
      },
      {
        "title": "13 - Bk2 Ch07 - Monseigneur in Town",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_13_dickens.ogg"
      },
      {
        "title": "14 - Bk2 Ch08 - Monseigneur in the Country",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_14_dickens.ogg"
      },
      {
        "title": "15 - Bk2 Ch09 - The Gorgon's Head",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_15_dickens.ogg"
      },
      {
        "title": "16 - Bk2 Ch10 - Two Promises",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_16_dickens.ogg"
      },
      {
        "title": "17 - Bk2 Ch11 - A Companion Picture",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_17_dickens.ogg"
      },
      {
        "title": "18 - Bk2 Ch12 - The Fellow of Delicacy",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_18_dickens.ogg"
      },
      {
        "title": "19 - Bk2 Ch13 - The Fellow of no Delicacy",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_19_dickens.ogg"
      },
      {
        "title": "20 - Bk2 Ch14 - The Honest Tradesman",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_20_dickens.ogg"
      },
      {
        "title": "21 - Bk2 Ch15 - Knitting",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_21_dickens.ogg"
      },
      {
        "title": "22 - Bk2 Ch16 - Still Knitting",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_22_dickens.ogg"
      },
      {
        "title": "23 - Bk2 Ch17 - One Night",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_23_dickens.ogg"
      },
      {
        "title": "24 - Bk2 Ch18 - Nine Days",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_24_dickens.ogg"
      },
      {
        "title": "25 - Bk2 Ch19 - An Opinion",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_25_dickens.ogg"
      },
      {
        "title": "26 - Bk2 Ch20 - A Plea",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_26_dickens.ogg"
      },
      {
        "title": "27 - Bk2 Ch21 - Echoing Footsteps",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_27_dickens.ogg"
      },
      {
        "title": "28 - Bk2 Ch22 - The Sea Still Rises",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_28_dickens.ogg"
      },
      {
        "title": "29 - Bk2 Ch23 - Fire Rises",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_29_dickens.ogg"
      },
      {
        "title": "30 - Bk2 Ch24 - Drawn to the Loadstone Rock",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_30_dickens.ogg"
      },
      {
        "title": "31 - Bk3 Ch01 - In Secret",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_31_dickens.ogg"
      },
      {
        "title": "32 - Bk3 Ch02 - The Grindstone",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_32_dickens.ogg"
      },
      {
        "title": "33 - Bk3 Ch03 - The Shadow",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_33_dickens.ogg"
      },
      {
        "title": "34 - Bk3 Ch04 - Calm in Storm",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_34_dickens.ogg"
      },
      {
        "title": "35 - Bk3 Ch05 - The Wood Sawyer",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_35_dickens.ogg"
      },
      {
        "title": "36 - Bk3 Ch06 - Triumph",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_36_dickens.ogg"
      },
      {
        "title": "37 - Bk3 Ch07 - A Knock at the Door",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_37_dickens.ogg"
      },
      {
        "title": "38 - Bk3 Ch08 - A Hand at Cards",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_38_dickens.ogg"
      },
      {
        "title": "39 - Bk3 Ch09 - The Game Made",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_39_dickens.ogg"
      },
      {
        "title": "40 - Bk3 Ch10 - The Substance of the Shadow",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_40_dickens.ogg"
      },
      {
        "title": "41 - Bk3 Ch11 - Dusk",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_41_dickens.ogg"
      },
      {
        "title": "42 - Bk3 Ch12 - Darkness",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_42_dickens.ogg"
      },
      {
        "title": "43 - Bk3 Ch13 - Fifty-two",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_43_dickens.ogg"
      },
      {
        "title": "44 - Bk3 Ch14 - The Knitting Done",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_44_dickens.ogg"
      },
      {
        "title": "45 - Bk3 Ch15 - The Footsteps Die Out For Ever",
        "url": "https://dn801704.us.archive.org/0/items/tale_of_two_cities_1012_librivox/taleoftwocities_45_dickens.ogg"
      }
    ]
  },
  {
    "id": "dracula_ks_1608_librivox",
    "title": "Dracula",
    "author": "Bram Stoker",
    "reader": "Kara Shallenberg",
    "runtime": "15:58:53",
    "server": "dn801707.us.archive.org",
    "cover": "#4A235A",
    "chapters": [
      {
        "title": "01-Jonathan Harker’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_01_stoker.ogg"
      },
      {
        "title": "02-Jonathan Harker’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_02_stoker.ogg"
      },
      {
        "title": "03-Jonathan Harker’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_03_stoker.ogg"
      },
      {
        "title": "04-Jonathan Harker’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_04_stoker.ogg"
      },
      {
        "title": "05-Letters—Lucy and Mina",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_05_stoker.ogg"
      },
      {
        "title": "06-Mina Murray’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_06_stoker.ogg"
      },
      {
        "title": "07-Cutting from “The Dailygraph,” 8 August",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_07_stoker.ogg"
      },
      {
        "title": "08-Mina Murray’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_08_stoker.ogg"
      },
      {
        "title": "09-Mina Murray’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_09_stoker.ogg"
      },
      {
        "title": "10-Letter, Dr. Seward to Hon. Arthur Holmwood",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_10_stoker.ogg"
      },
      {
        "title": "11-Lucy Westenra’s Diary",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_11_stoker.ogg"
      },
      {
        "title": "12-Dr. Seward’s Diary",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_12_stoker.ogg"
      },
      {
        "title": "13-Dr. Seward’s Diary",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_13_stoker.ogg"
      },
      {
        "title": "14-Mina Harker’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_14_stoker.ogg"
      },
      {
        "title": "15-Dr. Seward’s Diary",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_15_stoker.ogg"
      },
      {
        "title": "16-Dr. Seward’s Diary",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_16_stoker.ogg"
      },
      {
        "title": "17-Dr. Seward’s Diary",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_17_stoker.ogg"
      },
      {
        "title": "18-Dr. Seward’s Diary",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_18_stoker.ogg"
      },
      {
        "title": "19-Jonathan Harker’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_19_stoker.ogg"
      },
      {
        "title": "20-Jonathan Harker’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_20_stoker.ogg"
      },
      {
        "title": "21-Dr. Seward’s Diary",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_21_stoker.ogg"
      },
      {
        "title": "22-Jonathan Harker’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_22_stoker.ogg"
      },
      {
        "title": "23-Dr. Seward’s Diary",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_23_stoker.ogg"
      },
      {
        "title": "24-Dr. Seward’s Phonograph Diary, spoken by Van Helsing",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_24_stoker.ogg"
      },
      {
        "title": "25-Dr. Seward’s Diary",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_25_stoker.ogg"
      },
      {
        "title": "26-Dr. Seward’s Diary",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_26_stoker.ogg"
      },
      {
        "title": "27-Mina Harker’s Journal",
        "url": "https://dn801707.us.archive.org/0/items/dracula_ks_1608_librivox/dracula_27_stoker.ogg"
      }
    ]
  },
  {
    "id": "time_machine_ms_librivox",
    "title": "The Time Machine",
    "author": "H. G. Wells",
    "reader": "Mark F. Smith",
    "runtime": "3:39:09",
    "server": "dn601307.us.archive.org",
    "cover": "#1B4F72",
    "chapters": [
      {
        "title": "Chapter 01",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_01_wells.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_02_wells.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_03_wells.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_04_wells.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_05_wells.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_06_wells.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_07_wells.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_08_wells.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_09_wells.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_10_wells.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_11_wells.ogg"
      },
      {
        "title": "Chapter 12 & Epilogue",
        "url": "https://dn601307.us.archive.org/0/items/time_machine_ms_librivox/timemachine_12_wells.ogg"
      }
    ]
  },
  {
    "id": "anne_greengables_librivox",
    "title": "Anne of Green Gables",
    "author": "L. M. Montgomery",
    "reader": "Karen Savage",
    "runtime": "8:37:32",
    "server": "dn801705.us.archive.org",
    "cover": "#641E16",
    "chapters": [
      {
        "title": "01 - Mrs Rachel Lynde Is Surprised",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_01_montgomery.ogg"
      },
      {
        "title": "02 - Matthew Cuthbert Is Surprised",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_02_montgomery.ogg"
      },
      {
        "title": "03 - Marilla Cuthbert Is Surprised",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_03_montgomery.ogg"
      },
      {
        "title": "04 - Morning at Green Gables",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_04_montgomery.ogg"
      },
      {
        "title": "05 - Anne's History",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_05_montgomery.ogg"
      },
      {
        "title": "06 - Marilla Makes Up Her Mind",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_06_montgomery.ogg"
      },
      {
        "title": "07 - Anne Says Her Prayers",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_07_montgomery.ogg"
      },
      {
        "title": "08 - Anne's Bringing-Up Is Begun",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_08_montgomery.ogg"
      },
      {
        "title": "09 - Mrs. Rachel Lynde Is Properly Horrified",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_09_montgomery.ogg"
      },
      {
        "title": "10 - Anne's Apology",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_10_montgomery.ogg"
      },
      {
        "title": "11 - Anne's Impressions of Sunday School",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_11_montgomery.ogg"
      },
      {
        "title": "12 - A Solemn Vow and Promise",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_12_montgomery.ogg"
      },
      {
        "title": "13 - The Delights of Anticipation",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_13_montgomery.ogg"
      },
      {
        "title": "14 - Anne's Confession",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_14_montgomery.ogg"
      },
      {
        "title": "15 - A Tempest in the School Teapot",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_15_montgomery.ogg"
      },
      {
        "title": "16 - Diana Is Invited to Tea with Tragic Results",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_16_montgomery.ogg"
      },
      {
        "title": "17 - A New Interest in Life",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_17_montgomery.ogg"
      },
      {
        "title": "18 - Anne to the Rescue",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_18_montgomery.ogg"
      },
      {
        "title": "19 - A Concert, a Catastrophe,",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_19_montgomery.ogg"
      },
      {
        "title": "20 - A Good Imagination Gone Wrong",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_20_montgomery.ogg"
      },
      {
        "title": "21 - A New Departure in Flavorings",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_21_montgomery.ogg"
      },
      {
        "title": "22 - Anne is Invited Out to Tea",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_22_montgomery.ogg"
      },
      {
        "title": "23 - Anne Comes to Grief in an Affair of Honor",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_23_montgomery.ogg"
      },
      {
        "title": "24 - Miss Stacy and Her Pupils Get Up a Concert",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_24_montgomery.ogg"
      },
      {
        "title": "25 - Matthew Insists on Puffed Sleeves",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_25_montgomery.ogg"
      },
      {
        "title": "26 - The Story Club Is Formed",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_26_montgomery.ogg"
      },
      {
        "title": "27 - Vanity and Vexation of Spirit",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_27_montgomery.ogg"
      },
      {
        "title": "28 - An Unfortunate Lily Maid",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_28_montgomery.ogg"
      },
      {
        "title": "29 - An Epoch in Anne's Life",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_29_montgomery.ogg"
      },
      {
        "title": "30 - The Queens Class Is Organized",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_30_montgomery.ogg"
      },
      {
        "title": "31 - Where the Brook and River Meet",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_31_montgomery.ogg"
      },
      {
        "title": "32 - The Pass List Is Out",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_32_montgomery.ogg"
      },
      {
        "title": "33 - The Hotel Concert",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_33_montgomery.ogg"
      },
      {
        "title": "34 - A Queen's Girl",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_34_montgomery.ogg"
      },
      {
        "title": "35 - The Winter at Queen's",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_35_montgomery.ogg"
      },
      {
        "title": "36 - The Glory and the Dream",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_36_montgomery.ogg"
      },
      {
        "title": "37 - The Reaper Whose Name Is Death",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_37_montgomery.ogg"
      },
      {
        "title": "38 - The Bend in the Road",
        "url": "https://dn801705.us.archive.org/0/items/anne_greengables_librivox/anne_of_green_gables_38_montgomery.ogg"
      }
    ]
  },
  {
    "id": "picture_dorian_gray_1204_librivox",
    "title": "The Picture of Dorian Gray",
    "author": "Oscar Wilde",
    "reader": "Bob Neufeld",
    "runtime": "9:30:14",
    "server": "dn801702.us.archive.org",
    "cover": "#283747",
    "chapters": [
      {
        "title": "00 - The Preface",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_00_wilde.ogg"
      },
      {
        "title": "01 - Chapter 1",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_01_wilde.ogg"
      },
      {
        "title": "02 - Chapter 2",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_02_wilde.ogg"
      },
      {
        "title": "03 - Chapter 3",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_03_wilde.ogg"
      },
      {
        "title": "04 - Chapter 4",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_04_wilde.ogg"
      },
      {
        "title": "05 - Chapter 5",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_05_wilde.ogg"
      },
      {
        "title": "06 - Chapter 6",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_06_wilde.ogg"
      },
      {
        "title": "07 - Chapter 7",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_07_wilde.ogg"
      },
      {
        "title": "08 - Chapter 08",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_08_wilde.ogg"
      },
      {
        "title": "09 - Chapter 9",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_09_wilde.ogg"
      },
      {
        "title": "10 - Chapter 10",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_10_wilde.ogg"
      },
      {
        "title": "11 - Chapter 11",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_11_wilde.ogg"
      },
      {
        "title": "12 - Chapter 12",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_12_wilde.ogg"
      },
      {
        "title": "13 - Chapter 13",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_13_wilde.ogg"
      },
      {
        "title": "14 - Chapter 14",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_14_wilde.ogg"
      },
      {
        "title": "15 - Chapter 15",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_15_wilde.ogg"
      },
      {
        "title": "16 - Chapter 16",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_16_wilde.ogg"
      },
      {
        "title": "17 - Chapter 17",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_17_wilde.ogg"
      },
      {
        "title": "18 - Chapter 18",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_18_wilde.ogg"
      },
      {
        "title": "19 - Chapter 19",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_19_wilde.ogg"
      },
      {
        "title": "20 - Chapter 20",
        "url": "https://dn801702.us.archive.org/0/items/picture_dorian_gray_1204_librivox/pictureofdoriangray_20_wilde.ogg"
      }
    ]
  },
  {
    "id": "wuthering_heights_rg_librivox",
    "title": "Wuthering Heights",
    "author": "Emily Brontë",
    "reader": "Ruth Golding",
    "runtime": "14:48:42",
    "server": "dn801707.us.archive.org",
    "cover": "#6B4E2E",
    "chapters": [
      {
        "title": "01 - Chapter I",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_01_bronte.ogg"
      },
      {
        "title": "02 - Chapter II",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_02_bronte.ogg"
      },
      {
        "title": "03 - Chapter III",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_03_bronte.ogg"
      },
      {
        "title": "04 - Chapter IV",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_04_bronte.ogg"
      },
      {
        "title": "05 - Chapter V",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_05_bronte.ogg"
      },
      {
        "title": "06 - Chapter VI",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_06_bronte.ogg"
      },
      {
        "title": "07 - Chapter VII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_07_bronte.ogg"
      },
      {
        "title": "08 - Chapter VIII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_08_bronte.ogg"
      },
      {
        "title": "09 - Chapter IX",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_09_bronte.ogg"
      },
      {
        "title": "10 - Chapter X",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_10_bronte.ogg"
      },
      {
        "title": "11 - Chapter XI",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_11_bronte.ogg"
      },
      {
        "title": "12 - Chapter XII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_12_bronte.ogg"
      },
      {
        "title": "13 - Chapter XIII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_13_bronte.ogg"
      },
      {
        "title": "14 - Chapter XIV",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_14_bronte.ogg"
      },
      {
        "title": "15 - Chapter XV",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_15_bronte.ogg"
      },
      {
        "title": "16 - Chapter XVI",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_16_bronte.ogg"
      },
      {
        "title": "17 - Chapter XVII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_17_bronte.ogg"
      },
      {
        "title": "18 - Chapter XVIII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_18_bronte.ogg"
      },
      {
        "title": "19 - Chapter XIX",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_19_bronte.ogg"
      },
      {
        "title": "20 - Chapter XX",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_20_bronte.ogg"
      },
      {
        "title": "21 - Chapter XXI",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_21_bronte.ogg"
      },
      {
        "title": "22 - Chapter XXII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_22_bronte.ogg"
      },
      {
        "title": "23 - Chapter XXIII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_23_bronte.ogg"
      },
      {
        "title": "24 - Chapter XXIV",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_24_bronte.ogg"
      },
      {
        "title": "25 - Chapter XXV",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_25_bronte.ogg"
      },
      {
        "title": "26 - Chapter XXVI",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_26_bronte.ogg"
      },
      {
        "title": "27 - Chapter XXVII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_27_bronte.ogg"
      },
      {
        "title": "28 - Chapter XXVIII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_28_bronte.ogg"
      },
      {
        "title": "29 - Chapter XXIX",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_29_bronte.ogg"
      },
      {
        "title": "30 - Chapter XXX",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_30_bronte.ogg"
      },
      {
        "title": "31 - Chapter XXXI",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_31_bronte.ogg"
      },
      {
        "title": "32 - Chapter XXXII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_32_bronte.ogg"
      },
      {
        "title": "33 - Chapter XXXIII",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_33_bronte.ogg"
      },
      {
        "title": "34 - Chapter XXXIV",
        "url": "https://dn801707.us.archive.org/0/items/wuthering_heights_rg_librivox/wutheringheights_34_bronte.ogg"
      }
    ]
  },
  {
    "id": "great_expectations_mfs_0812_librivox",
    "title": "Great Expectations",
    "author": "Charles Dickens",
    "reader": "Mark F. Smith",
    "runtime": "20:26:03",
    "server": "dn801700.us.archive.org",
    "cover": "#2E2A6E",
    "chapters": [
      {
        "title": "01",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_01_dickens.ogg"
      },
      {
        "title": "02",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_02_dickens.ogg"
      },
      {
        "title": "03",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_03_dickens.ogg"
      },
      {
        "title": "04",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_04_dickens.ogg"
      },
      {
        "title": "05",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_05_dickens.ogg"
      },
      {
        "title": "06",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_06_dickens.ogg"
      },
      {
        "title": "07",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_07_dickens.ogg"
      },
      {
        "title": "08",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_08_dickens.ogg"
      },
      {
        "title": "09",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_09_dickens.ogg"
      },
      {
        "title": "10",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_10_dickens.ogg"
      },
      {
        "title": "11",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_11_dickens.ogg"
      },
      {
        "title": "12",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_12_dickens.ogg"
      },
      {
        "title": "13",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_13_dickens.ogg"
      },
      {
        "title": "14",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_14_dickens.ogg"
      },
      {
        "title": "15",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_15_dickens.ogg"
      },
      {
        "title": "16",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_16_dickens.ogg"
      },
      {
        "title": "17",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_17_dickens.ogg"
      },
      {
        "title": "18",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_18_dickens.ogg"
      },
      {
        "title": "19",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_19_dickens.ogg"
      },
      {
        "title": "20",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_20_dickens.ogg"
      },
      {
        "title": "21",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_21_dickens.ogg"
      },
      {
        "title": "22",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_22_dickens.ogg"
      },
      {
        "title": "23",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_23_dickens.ogg"
      },
      {
        "title": "24",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_24_dickens.ogg"
      },
      {
        "title": "25",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_25_dickens.ogg"
      },
      {
        "title": "26",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_26_dickens.ogg"
      },
      {
        "title": "27",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_27_dickens.ogg"
      },
      {
        "title": "28",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_28_dickens.ogg"
      },
      {
        "title": "29",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_29_dickens.ogg"
      },
      {
        "title": "30",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_30_dickens.ogg"
      },
      {
        "title": "31",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_31_dickens.ogg"
      },
      {
        "title": "32",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_32_dickens.ogg"
      },
      {
        "title": "33",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_33_dickens.ogg"
      },
      {
        "title": "34",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_34_dickens.ogg"
      },
      {
        "title": "35",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_35_dickens.ogg"
      },
      {
        "title": "36",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_36_dickens.ogg"
      },
      {
        "title": "37",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_37_dickens.ogg"
      },
      {
        "title": "38",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_38_dickens.ogg"
      },
      {
        "title": "39",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_39_dickens.ogg"
      },
      {
        "title": "40",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_40_dickens.ogg"
      },
      {
        "title": "41",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_41_dickens.ogg"
      },
      {
        "title": "42",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_42_dickens.ogg"
      },
      {
        "title": "43",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_43_dickens.ogg"
      },
      {
        "title": "44",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_44_dickens.ogg"
      },
      {
        "title": "45",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_45_dickens.ogg"
      },
      {
        "title": "46",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_46_dickens.ogg"
      },
      {
        "title": "47",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_47_dickens.ogg"
      },
      {
        "title": "48",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_48_dickens.ogg"
      },
      {
        "title": "49",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_49_dickens.ogg"
      },
      {
        "title": "50",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_50_dickens.ogg"
      },
      {
        "title": "51",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_51_dickens.ogg"
      },
      {
        "title": "52",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_52_dickens.ogg"
      },
      {
        "title": "53",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_53_dickens.ogg"
      },
      {
        "title": "54",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_54_dickens.ogg"
      },
      {
        "title": "55",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_55_dickens.ogg"
      },
      {
        "title": "56",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_56_dickens.ogg"
      },
      {
        "title": "57",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_57_dickens.ogg"
      },
      {
        "title": "58",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_58_dickens.ogg"
      },
      {
        "title": "59 (final)",
        "url": "https://dn801700.us.archive.org/0/items/great_expectations_mfs_0812_librivox/greatexpectations_59_dickens.ogg"
      }
    ]
  },
  {
    "id": "little_women_1212_librivox",
    "title": "Little Women",
    "author": "Louisa May Alcott",
    "reader": "Abigail Rasmussen",
    "runtime": "19:38:27",
    "server": "dn801308.us.archive.org",
    "cover": "#7E2547",
    "chapters": [
      {
        "title": "01 - Playing Pilgrims",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_01_alcott.ogg"
      },
      {
        "title": "02 - A Merry Christmas",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_02_alcott.ogg"
      },
      {
        "title": "03 - The Laurence Boy",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_03_alcott.ogg"
      },
      {
        "title": "04 - Burdens",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_04_alcott.ogg"
      },
      {
        "title": "05 - Being Neighborly",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_05_alcott.ogg"
      },
      {
        "title": "06 - Beth Finds the Palace Beautiful",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_06_alcott.ogg"
      },
      {
        "title": "07 - Amy's Valley of Humiliation",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_07_alcott.ogg"
      },
      {
        "title": "08 - Jo Meets Apollyon",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_08_alcott.ogg"
      },
      {
        "title": "09 - Meg Goes to Vanity Fair",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_09_alcott.ogg"
      },
      {
        "title": "10 - The P.C. and P.O.",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_10_alcott.ogg"
      },
      {
        "title": "11 - Experiments",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_11_alcott.ogg"
      },
      {
        "title": "12 - Camp Laurence",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_12_alcott.ogg"
      },
      {
        "title": "13 - Castles in the Air",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_13_alcott.ogg"
      },
      {
        "title": "14 - Secrets",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_14_alcott.ogg"
      },
      {
        "title": "15 - A Telegram",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_15_alcott.ogg"
      },
      {
        "title": "16 - Letters",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_16_alcott.ogg"
      },
      {
        "title": "17 - Little Faithful",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_17_alcott.ogg"
      },
      {
        "title": "18 - Dark Days",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_18_alcott.ogg"
      },
      {
        "title": "19 - Amy's Will",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_19_alcott.ogg"
      },
      {
        "title": "20 - Confidential",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_20_alcott.ogg"
      },
      {
        "title": "21 - Laurie Makes Mischief, and Jo Makes Peace",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_21_alcott.ogg"
      },
      {
        "title": "22 - Pleasant Meadows",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_22_alcott.ogg"
      },
      {
        "title": "23 - Aunt March Settles the Question",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_23_alcott.ogg"
      },
      {
        "title": "24 - Gossip",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_24_alcott.ogg"
      },
      {
        "title": "25 - The First Wedding",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_25_alcott.ogg"
      },
      {
        "title": "26 - Artistic Attempts",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_26_alcott.ogg"
      },
      {
        "title": "27 - Literary Lessons",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_27_alcott.ogg"
      },
      {
        "title": "28 - Domestic Experiences",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_28_alcott.ogg"
      },
      {
        "title": "29 - Calls",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_29_alcott.ogg"
      },
      {
        "title": "30 - Consequences",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_30_alcott.ogg"
      },
      {
        "title": "31 - Our Foreign Correspondent",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_31_alcott.ogg"
      },
      {
        "title": "32 - Tender Troubles",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_32_alcott.ogg"
      },
      {
        "title": "33 - Jo's Journal",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_33_alcott.ogg"
      },
      {
        "title": "34 - Friend",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_34_alcott.ogg"
      },
      {
        "title": "35 - Heartache",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_35_alcott.ogg"
      },
      {
        "title": "36 - Beth's Secret",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_36_alcott.ogg"
      },
      {
        "title": "37 - New Impressions",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_37_alcott.ogg"
      },
      {
        "title": "38 - On the Shelf",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_38_alcott.ogg"
      },
      {
        "title": "39 - Lazy Laurence",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_39_alcott.ogg"
      },
      {
        "title": "40 - The Valley of the Shadow",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_40_alcott.ogg"
      },
      {
        "title": "41 - Learning to Forget",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_41_alcott.ogg"
      },
      {
        "title": "42 - All Alone",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_42_alcott.ogg"
      },
      {
        "title": "43 - Surprises",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_43_alcott.ogg"
      },
      {
        "title": "44 - My Lord and Lady",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_44_alcott.ogg"
      },
      {
        "title": "45 - Daisy and Demi",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_45_alcott.ogg"
      },
      {
        "title": "46 - Under the Umbrella",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_46_alcott.ogg"
      },
      {
        "title": "47 - Harvest Time",
        "url": "https://dn801308.us.archive.org/0/items/little_women_1212_librivox/littlewomen_47_alcott.ogg"
      }
    ]
  },
  {
    "id": "scarletletterver2_1501_librivox",
    "title": "The Scarlet Letter",
    "author": "Nathaniel Hawthorne",
    "reader": "Cori Samuel",
    "runtime": "9:25:01",
    "server": "dn601704.us.archive.org",
    "cover": "#8A1A1A",
    "chapters": [
      {
        "title": "01 - 00a - The Custom-House—Introductory to 'The Scarlet Letter'",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_00a_hawthorne.ogg"
      },
      {
        "title": "02 - 00b - The Custom-House—Continued",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_00b_hawthorne.ogg"
      },
      {
        "title": "03 - 00c - The Custom-House—Concluded",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_00c_hawthorne.ogg"
      },
      {
        "title": "04 - 01 - The Prison-door",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_01_hawthorne.ogg"
      },
      {
        "title": "05 - 02 - The Market-Place",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_02_hawthorne.ogg"
      },
      {
        "title": "06 - 03 - The Recognition",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_03_hawthorne.ogg"
      },
      {
        "title": "07 - 04 - The Interview",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_04_hawthorne.ogg"
      },
      {
        "title": "08 - 05 - Hester at Her Needle",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_05_hawthorne.ogg"
      },
      {
        "title": "09 - 06 - Pearl",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_06_hawthorne.ogg"
      },
      {
        "title": "10 - 07 - The Governor's Hall",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_07_hawthorne.ogg"
      },
      {
        "title": "11 - 08 - The Elf-Child and the Minister",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_08_hawthorne.ogg"
      },
      {
        "title": "12 - 09 - The Leech",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_09_hawthorne.ogg"
      },
      {
        "title": "13 - 10 - The Leech and His Patient",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_10_hawthorne.ogg"
      },
      {
        "title": "14 - 11 - The Interior of a Heart",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_11_hawthorne.ogg"
      },
      {
        "title": "15 - 12 - The Minister's Vigil",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_12_hawthorne.ogg"
      },
      {
        "title": "16 - 13 - Another View of Hester",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_13_hawthorne.ogg"
      },
      {
        "title": "17 - 14 - Hester and the Physician",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_14_hawthorne.ogg"
      },
      {
        "title": "18 - 15 - Hester and Pearl",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_15_hawthorne.ogg"
      },
      {
        "title": "19 - 16 - A Forest Walk",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_16_hawthorne.ogg"
      },
      {
        "title": "20 - 17 - The Pastor and His Parishioner",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_17_hawthorne.ogg"
      },
      {
        "title": "21 - 18 - A Flood of Sunshine",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_18_hawthorne.ogg"
      },
      {
        "title": "22 - 19 - The Child at the Brook-side",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_19_hawthorne.ogg"
      },
      {
        "title": "23 - 20 - The Minister in a Maze",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_20_hawthorne.ogg"
      },
      {
        "title": "24 - 21 - The New England Holiday",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_21_hawthorne.ogg"
      },
      {
        "title": "25 - 22 - The Procession",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_22_hawthorne.ogg"
      },
      {
        "title": "26 - 23 - The Revelation of the Scarlet Letter",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_23_hawthorne.ogg"
      },
      {
        "title": "27 - 24 - Conclusion",
        "url": "https://dn601704.us.archive.org/0/items/scarletletterver2_1501_librivox/scarletletter_24_hawthorne.ogg"
      }
    ]
  },
  {
    "id": "crime_punishment_1511_librivox",
    "title": "Crime and Punishment",
    "author": "Fyodor Dostoevsky",
    "reader": "Expatriate",
    "runtime": "19:52:38",
    "server": "dn801701.us.archive.org",
    "cover": "#4A0E18",
    "chapters": [
      {
        "title": "00 - Preface",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_00_dostoyevsky.ogg"
      },
      {
        "title": "01 - Part I, Chapter 01",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_01_dostoyevsky.ogg"
      },
      {
        "title": "02 - Part I, Chapter 02a",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_02_dostoyevsky.ogg"
      },
      {
        "title": "03 - Part I, Chapter 02b",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_03_dostoyevsky.ogg"
      },
      {
        "title": "04 - Part I, Chapter 03",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_04_dostoyevsky.ogg"
      },
      {
        "title": "05 - Part I, Chapter 04",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_05_dostoyevsky.ogg"
      },
      {
        "title": "06 - Part I, Chapter 05",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_06_dostoyevsky.ogg"
      },
      {
        "title": "07 - Part I, Chapter 06",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_07_dostoyevsky.ogg"
      },
      {
        "title": "08 - Part I, Chapter 07",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_08_dostoyevsky.ogg"
      },
      {
        "title": "09 - Part II, Chapter 01a",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_09_dostoyevsky.ogg"
      },
      {
        "title": "10 - Part II, Chapter 01b",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_10_dostoyevsky.ogg"
      },
      {
        "title": "11 - Part II, Chapter 02",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_11_dostoyevsky.ogg"
      },
      {
        "title": "12 - Part II, Chapter 03",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_12_dostoyevsky.ogg"
      },
      {
        "title": "13 - Part II, Chapter 04",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_13_dostoyevsky.ogg"
      },
      {
        "title": "14 - Part II, Chapter 05",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_14_dostoyevsky.ogg"
      },
      {
        "title": "15 - Part II, Chapter 06a",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_15_dostoyevsky.ogg"
      },
      {
        "title": "16 - Part II, Chapter 06b",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_16_dostoyevsky.ogg"
      },
      {
        "title": "17 - Part II, Chapter 07a",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_17_dostoyevsky.ogg"
      },
      {
        "title": "18 - Part II, Chapter 07b",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_18_dostoyevsky.ogg"
      },
      {
        "title": "19 - Part III, Chapter 01",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_19_dostoyevsky.ogg"
      },
      {
        "title": "20 - Part III, Chapter 02",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_20_dostoyevsky.ogg"
      },
      {
        "title": "21 - Part III, Chapter 03",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_21_dostoyevsky.ogg"
      },
      {
        "title": "22 - Part III, Chapter 04",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_22_dostoyevsky.ogg"
      },
      {
        "title": "23 - Part III, Chapter 05a",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_23_dostoyevsky.ogg"
      },
      {
        "title": "24 - Part III, Chapter 05b",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_24_dostoyevsky.ogg"
      },
      {
        "title": "25 - Part III, Chapter 06",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_25_dostoyevsky.ogg"
      },
      {
        "title": "26 - Part IV, Chapter 01",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_26_dostoyevsky.ogg"
      },
      {
        "title": "27 - Part IV, Chapter 02",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_27_dostoyevsky.ogg"
      },
      {
        "title": "28 - Part IV, Chapter 03",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_28_dostoyevsky.ogg"
      },
      {
        "title": "29 - Part IV, Chapter 04a",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_29_dostoyevsky.ogg"
      },
      {
        "title": "30 - Part IV, Chapter 04b",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_30_dostoyevsky.ogg"
      },
      {
        "title": "31 - Part IV, Chapter 05a",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_31_dostoyevsky.ogg"
      },
      {
        "title": "32 - Part IV, Chapter 05b",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_32_dostoyevsky.ogg"
      },
      {
        "title": "33 - Part IV, Chapter 06",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_33_dostoyevsky.ogg"
      },
      {
        "title": "34 - Part V, Chapter 01a",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_34_dostoyevsky.ogg"
      },
      {
        "title": "35 - Part V, Chapter 01b",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_35_dostoyevsky.ogg"
      },
      {
        "title": "36 - Part V, Chapter 02",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_36_dostoyevsky.ogg"
      },
      {
        "title": "37 - Part V, Chapter 03",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_37_dostoyevsky.ogg"
      },
      {
        "title": "38 - Part V, Chapter 04a",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_38_dostoyevsky.ogg"
      },
      {
        "title": "39 - Part V, Chapter 04b",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_39_dostoyevsky.ogg"
      },
      {
        "title": "40 - Part V, Chapter 05",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_40_dostoyevsky.ogg"
      },
      {
        "title": "41 - Part VI, Chapter 01",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_41_dostoyevsky.ogg"
      },
      {
        "title": "42 - Part VI, Chapter 02",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_42_dostoyevsky.ogg"
      },
      {
        "title": "43 - Part VI, Chapter 03",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_43_dostoyevsky.ogg"
      },
      {
        "title": "44 - Part VI, Chapter 04",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_44_dostoyevsky.ogg"
      },
      {
        "title": "45 - Part VI, Chapter 05",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_45_dostoyevsky.ogg"
      },
      {
        "title": "46 - Part VI, Chapter 06",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_46_dostoyevsky.ogg"
      },
      {
        "title": "47 - Part VI, Chapter 07",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_47_dostoyevsky.ogg"
      },
      {
        "title": "48 - Part VI, Chapter 08",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_48_dostoyevsky.ogg"
      },
      {
        "title": "49 - Epilogue, Chapter 01",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_49_dostoyevsky.ogg"
      },
      {
        "title": "50 - Epilogue, Chapter 02",
        "url": "https://dn801701.us.archive.org/0/items/crime_punishment_1511_librivox/crimepunishment_50_dostoyevsky.ogg"
      }
    ]
  },
  {
    "id": "brotherskaramazov2_1606_librivox",
    "title": "The Brothers Karamazov",
    "author": "Fyodor Dostoevsky",
    "reader": "Tony Addison",
    "runtime": "46:24:44",
    "server": "dn801702.us.archive.org",
    "cover": "#232326",
    "chapters": [
      {
        "title": "01 - Book One, Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_01_dostoyevsky.ogg"
      },
      {
        "title": "02 - Book One Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_02_dostoyevsky.ogg"
      },
      {
        "title": "03 - Book One Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_03_dostoyevsky.ogg"
      },
      {
        "title": "04 - Book One Chapter Four",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_04_dostoyevsky.ogg"
      },
      {
        "title": "05 - Book One Chapter Five",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_05_dostoyevsky.ogg"
      },
      {
        "title": "06 - Book Two Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_06_dostoyevsky.ogg"
      },
      {
        "title": "07 - Book Two Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_07_dostoyevsky.ogg"
      },
      {
        "title": "08 - Book Two Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_08_dostoyevsky.ogg"
      },
      {
        "title": "09 - Book Two Chapter Four",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_09_dostoyevsky.ogg"
      },
      {
        "title": "10 - Book Two Chapter Five",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_10_dostoyevsky.ogg"
      },
      {
        "title": "11 - Book Two Chapter Six",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_11_dostoyevsky.ogg"
      },
      {
        "title": "12 - Book Two Chapter Seven",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_12_dostoyevsky.ogg"
      },
      {
        "title": "13 - Book Two Chapter Eight",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_13_dostoyevsky.ogg"
      },
      {
        "title": "14 - Book Three Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_14_dostoyevsky.ogg"
      },
      {
        "title": "15 - Book Three Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_15_dostoyevsky.ogg"
      },
      {
        "title": "16 - Book Three Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_16_dostoyevsky.ogg"
      },
      {
        "title": "17 - Book Three Chapter Four",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_17_dostoyevsky.ogg"
      },
      {
        "title": "18 - Book Three Chapter Five",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_18_dostoyevsky.ogg"
      },
      {
        "title": "19 - Book Three Chapter Six",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_19_dostoyevsky.ogg"
      },
      {
        "title": "20 - Book Three Chapter Seven",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_20_dostoyevsky.ogg"
      },
      {
        "title": "21 - Book Three Chapter Eight",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_21_dostoyevsky.ogg"
      },
      {
        "title": "22 - Book Three Chapter Nine",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_22_dostoyevsky.ogg"
      },
      {
        "title": "23 - Book Three Chapter Ten",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_23_dostoyevsky.ogg"
      },
      {
        "title": "24 - Book Three Chapter Eleven",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_24_dostoyevsky.ogg"
      },
      {
        "title": "25 - Book Four Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_25_dostoyevsky.ogg"
      },
      {
        "title": "26 - Book Four Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_26_dostoyevsky.ogg"
      },
      {
        "title": "27 - Book Four Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_27_dostoyevsky.ogg"
      },
      {
        "title": "28 - Book Four Chapter Four",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_28_dostoyevsky.ogg"
      },
      {
        "title": "29 - Book Four Chapter Five",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_29_dostoyevsky.ogg"
      },
      {
        "title": "30 - Book Four Chapter Six",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_30_dostoyevsky.ogg"
      },
      {
        "title": "31 - Book Four Chapter Seven",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_31_dostoyevsky.ogg"
      },
      {
        "title": "32 - Book Five Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_32_dostoyevsky.ogg"
      },
      {
        "title": "33 - Book Five Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_33_dostoyevsky.ogg"
      },
      {
        "title": "34 - Book Five Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_34_dostoyevsky.ogg"
      },
      {
        "title": "35 - Book Five Chapter Four",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_35_dostoyevsky.ogg"
      },
      {
        "title": "36 - Book Five Chapter Five Part One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_36_dostoyevsky.ogg"
      },
      {
        "title": "37 - Book Five Chapter Five Part Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_37_dostoyevsky.ogg"
      },
      {
        "title": "38 - Book Five Chapter Six",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_38_dostoyevsky.ogg"
      },
      {
        "title": "39 - Book Five Chapter Seven",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_39_dostoyevsky.ogg"
      },
      {
        "title": "40 - Book Six Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_40_dostoyevsky.ogg"
      },
      {
        "title": "41 - Book Six Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_41_dostoyevsky.ogg"
      },
      {
        "title": "42 - Book Six Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_42_dostoyevsky.ogg"
      },
      {
        "title": "43 - Book Seven Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_43_dostoyevsky.ogg"
      },
      {
        "title": "44 - Book Seven Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_44_dostoyevsky.ogg"
      },
      {
        "title": "45 - Book Seven Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_45_dostoyevsky.ogg"
      },
      {
        "title": "46 - Book Seven Chapter Four",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_46_dostoyevsky.ogg"
      },
      {
        "title": "47 - Book Eight Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_47_dostoyevsky.ogg"
      },
      {
        "title": "48 - Book Eight Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_48_dostoyevsky.ogg"
      },
      {
        "title": "49 - Book Eight Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_49_dostoyevsky.ogg"
      },
      {
        "title": "50 - Book Eight Chapter Four",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_50_dostoyevsky.ogg"
      },
      {
        "title": "51 - Book Eight Chapter Five",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_51_dostoyevsky.ogg"
      },
      {
        "title": "52 - Book Eight Chapter Six",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_52_dostoyevsky.ogg"
      },
      {
        "title": "53 - Book Eight Chapter Seven",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_53_dostoyevsky.ogg"
      },
      {
        "title": "54 - Book Eight Chapter Eight",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_54_dostoyevsky.ogg"
      },
      {
        "title": "55 - Book Nine Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_55_dostoyevsky.ogg"
      },
      {
        "title": "56 - Book Nine Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_56_dostoyevsky.ogg"
      },
      {
        "title": "57 - Book Nine Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_57_dostoyevsky.ogg"
      },
      {
        "title": "58 - Book Nine Chapter Four",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_58_dostoyevsky.ogg"
      },
      {
        "title": "59 - Book Nine Chapter Five",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_59_dostoyevsky.ogg"
      },
      {
        "title": "60 - Book Nine Chapter Six",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_60_dostoyevsky.ogg"
      },
      {
        "title": "61 - Book Nine Chapter Seven",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_61_dostoyevsky.ogg"
      },
      {
        "title": "62 - Book Nine Chapter Eight",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_62_dostoyevsky.ogg"
      },
      {
        "title": "63 - Book Nine Chapter Nine",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_63_dostoyevsky.ogg"
      },
      {
        "title": "64 - Book Ten Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_64_dostoyevsky.ogg"
      },
      {
        "title": "65 - Book Ten Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_65_dostoyevsky.ogg"
      },
      {
        "title": "66 - Book Ten Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_66_dostoyevsky.ogg"
      },
      {
        "title": "67 - Book Ten Chapter Four",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_67_dostoyevsky.ogg"
      },
      {
        "title": "68 - Book Ten Chapter Five",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_68_dostoyevsky.ogg"
      },
      {
        "title": "69 - Book Ten Chapter Six",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_69_dostoyevsky.ogg"
      },
      {
        "title": "70 - Book Ten Chapter Seven",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_70_dostoyevsky.ogg"
      },
      {
        "title": "71 - Book Eleven Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_71_dostoyevsky.ogg"
      },
      {
        "title": "72 - Book Eleven Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_72_dostoyevsky.ogg"
      },
      {
        "title": "73 - Book Eleven Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_73_dostoyevsky.ogg"
      },
      {
        "title": "74 - Book Eleven Chapter Four",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_74_dostoyevsky.ogg"
      },
      {
        "title": "75 - Book Eleven Chapter Five",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_75_dostoyevsky.ogg"
      },
      {
        "title": "76 - Book Eleven Chapter Six",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_76_dostoyevsky.ogg"
      },
      {
        "title": "77 - Book Eleven Chapter Seven",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_77_dostoyevsky.ogg"
      },
      {
        "title": "78 - Book Eleven Chapter Eight",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_78_dostoyevsky.ogg"
      },
      {
        "title": "79 - Book Eleven Chapter Nine",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_79_dostoyevsky.ogg"
      },
      {
        "title": "80 - Book Eleven Chapter Ten",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_80_dostoyevsky.ogg"
      },
      {
        "title": "81 - Book Twelve Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_81_dostoyevsky.ogg"
      },
      {
        "title": "82 - Book Twelve Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_82_dostoyevsky.ogg"
      },
      {
        "title": "83 - Book Twelve Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_83_dostoyevsky.ogg"
      },
      {
        "title": "84 - Book Twelve Chapter Four",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_84_dostoyevsky.ogg"
      },
      {
        "title": "85 - Book Twelve Chapter Five",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_85_dostoyevsky.ogg"
      },
      {
        "title": "86 - Book Twelve Chapter Six",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_86_dostoyevsky.ogg"
      },
      {
        "title": "87 - Book Twelve Chapter Seven",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_87_dostoyevsky.ogg"
      },
      {
        "title": "88 - Book Twelve Chapter Eight",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_88_dostoyevsky.ogg"
      },
      {
        "title": "89 - Book Twelve Chapter Nine",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_89_dostoyevsky.ogg"
      },
      {
        "title": "90 - Book Twelve Chapter Ten",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_90_dostoyevsky.ogg"
      },
      {
        "title": "91 - Book Twelve Chapter Eleven",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_91_dostoyevsky.ogg"
      },
      {
        "title": "92 - Book Twelve Chapter Twelve",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_92_dostoyevsky.ogg"
      },
      {
        "title": "93 - Book Twelve Chapter Thirteen",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_93_dostoyevsky.ogg"
      },
      {
        "title": "94 - Book Twelve Chapter Fourteen",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_94_dostoyevsky.ogg"
      },
      {
        "title": "95 - Epilogue Chapter One",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_95_dostoyevsky.ogg"
      },
      {
        "title": "96 - Epilogue Chapter Two",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_96_dostoyevsky.ogg"
      },
      {
        "title": "97 - Epilogue Chapter Three",
        "url": "https://dn801702.us.archive.org/0/items/brotherskaramazov2_1606_librivox/brotherskaramazov_97_dostoyevsky.ogg"
      }
    ]
  },
  {
    "id": "huck_finn_librivox",
    "title": "The Adventures of Huckleberry Finn",
    "author": "Mark Twain",
    "reader": "Annie Coleman Rothenberg",
    "runtime": "10:42:07",
    "server": "ia800503.us.archive.org",
    "cover": "#58554E",
    "chapters": [
      {
        "title": "Ch. 1",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_01_twain_apc.ogg"
      },
      {
        "title": "Ch. 2",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_02_twain_apc.ogg"
      },
      {
        "title": "Ch. 3",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_03_twain_apc.ogg"
      },
      {
        "title": "Ch. 4",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_04_twain_apc.ogg"
      },
      {
        "title": "Ch. 5",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_05_twain_apc.ogg"
      },
      {
        "title": "Ch. 6",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_06_twain_apc.ogg"
      },
      {
        "title": "Ch. 7",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_07_twain_apc.ogg"
      },
      {
        "title": "Ch. 8",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_08_twain_apc.ogg"
      },
      {
        "title": "Ch. 9",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_09_twain_apc.ogg"
      },
      {
        "title": "Ch. 10",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_10_twain_apc.ogg"
      },
      {
        "title": "Ch. 11",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_11_twain_apc.ogg"
      },
      {
        "title": "Ch. 12",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_12_twain_apc.ogg"
      },
      {
        "title": "Ch. 13",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_13_twain_apc.ogg"
      },
      {
        "title": "Ch. 14",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_14_twain_apc.ogg"
      },
      {
        "title": "Ch. 15",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_15_twain_apc.ogg"
      },
      {
        "title": "Ch. 16",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_16_twain_apc.ogg"
      },
      {
        "title": "Ch. 17",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_17_twain_apc.ogg"
      },
      {
        "title": "Ch. 18",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_18_twain_apc.ogg"
      },
      {
        "title": "Ch. 19",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_19_twain_apc.ogg"
      },
      {
        "title": "Ch. 20",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_20_twain_apc.ogg"
      },
      {
        "title": "Ch. 21",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_21_twain_apc.ogg"
      },
      {
        "title": "Ch. 22",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_22_twain_apc.ogg"
      },
      {
        "title": "Ch. 23",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_23_twain_apc.ogg"
      },
      {
        "title": "Ch. 24",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_24_twain_apc.ogg"
      },
      {
        "title": "Ch. 25",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_25_twain_apc.ogg"
      },
      {
        "title": "Ch. 26",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_26_twain_apc.ogg"
      },
      {
        "title": "Ch. 27",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_27_twain_apc.ogg"
      },
      {
        "title": "Ch. 28",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_28_twain_apc.ogg"
      },
      {
        "title": "Ch. 29",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_29_twain_apc.ogg"
      },
      {
        "title": "Ch. 30",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_30_twain_apc.ogg"
      },
      {
        "title": "Ch. 31",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_31_twain_apc.ogg"
      },
      {
        "title": "Ch. 32",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_32_twain_apc.ogg"
      },
      {
        "title": "Ch. 33",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_33_twain_apc.ogg"
      },
      {
        "title": "Ch. 34",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_34_twain_apc.ogg"
      },
      {
        "title": "Ch. 35",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_35_twain_apc.ogg"
      },
      {
        "title": "Ch. 36",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_36_twain_apc.ogg"
      },
      {
        "title": "Ch. 37",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_37_twain_apc.ogg"
      },
      {
        "title": "Ch. 38",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_38_twain_apc.ogg"
      },
      {
        "title": "Ch. 39",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_39_twain_apc.ogg"
      },
      {
        "title": "Ch. 40",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_40_twain_apc.ogg"
      },
      {
        "title": "Ch. 41",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_41_twain_apc.ogg"
      },
      {
        "title": "Ch. 42",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_42_twain_apc.ogg"
      },
      {
        "title": "Ch. the Last",
        "url": "https://ia800503.us.archive.org/9/items/huck_finn_librivox/huckfinn_43_twain_apc.ogg"
      }
    ]
  },
  {
    "id": "tom_sawyer_librivox",
    "title": "The Adventures of Tom Sawyer",
    "author": "Mark Twain",
    "reader": "John Greenman",
    "runtime": "6:46:12",
    "server": "dn601304.us.archive.org",
    "cover": "#49585D",
    "chapters": [
      {
        "title": "Chapter 01-02",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_01-02_twain.ogg"
      },
      {
        "title": "Chapter 03-04",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_03-04_twain.ogg"
      },
      {
        "title": "Chapter 05-06",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_05-06_twain.ogg"
      },
      {
        "title": "Chapter 07-08",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_07-08_twain.ogg"
      },
      {
        "title": "Chapter 09-10",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_09-10_twain.ogg"
      },
      {
        "title": "Chapter 11-12",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_11-12_twain.ogg"
      },
      {
        "title": "Chapter 13-15",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_13-14-15_twain.ogg"
      },
      {
        "title": "Chapter 16-17",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_16-17_twain.ogg"
      },
      {
        "title": "Chapter 18-20",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_18-19-20_twain.ogg"
      },
      {
        "title": "Chapter 21-23",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_21-22-23_twain.ogg"
      },
      {
        "title": "Chapter 24-25",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_24-25_twain.ogg"
      },
      {
        "title": "Chapter 26",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_26_twain.ogg"
      },
      {
        "title": "Chapter 27-28",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_27-28_twain.ogg"
      },
      {
        "title": "Chapter 29",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_29_twain.ogg"
      },
      {
        "title": "Chapter 30",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_30_twain.ogg"
      },
      {
        "title": "Chapter 31-32",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_31-32_twain.ogg"
      },
      {
        "title": "Chapter 33-35",
        "url": "https://dn601304.us.archive.org/0/items/tom_sawyer_librivox/TSawyer_33-34-35_twain.ogg"
      }
    ]
  },
  {
    "id": "andersens_fairytales_librivox",
    "title": "Andersen's Fairy Tales",
    "author": "Hans Christian Andersen",
    "reader": "LibriVox Volunteers",
    "runtime": "5:51:04",
    "server": "dn801307.us.archive.org",
    "cover": "#784C46",
    "chapters": [
      {
        "title": "01 - The Emperor",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_01_andersen.ogg"
      },
      {
        "title": "02 - The Swineherd",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_02_andersen.ogg"
      },
      {
        "title": "03 - The Real Princess",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_03_andersen.ogg"
      },
      {
        "title": "04 - The Shoes of Fortune",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_04_andersen.ogg"
      },
      {
        "title": "05 - The Fir Tree",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_05_andersen.ogg"
      },
      {
        "title": "06 - The Snow Queen",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_06_andersen.ogg"
      },
      {
        "title": "07 - The Leap Frog",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_07_andersen.ogg"
      },
      {
        "title": "08 - The Elderbush",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_08_andersen.ogg"
      },
      {
        "title": "09 - The Bell",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_09_andersen.ogg"
      },
      {
        "title": "10 - The Old House",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_10_andersen.ogg"
      },
      {
        "title": "11 - The Happy Family",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_11_andersen.ogg"
      },
      {
        "title": "12 - The Story of a Mother",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_12_andersen.ogg"
      },
      {
        "title": "13 - The False Collar",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_13_andersen.ogg"
      },
      {
        "title": "14 - The Shadow",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_14_andersen.ogg"
      },
      {
        "title": "15 - The Little Match Girl",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_15_andersen.ogg"
      },
      {
        "title": "16 - The Dream of Little Tuk",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_16_andersen.ogg"
      },
      {
        "title": "17 - The Naughty Boy",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_17_andersen.ogg"
      },
      {
        "title": "18 - The Red Shoes",
        "url": "https://dn801307.us.archive.org/0/items/andersens_fairytales_librivox/fairytales_18_andersen.ogg"
      }
    ]
  },
  {
    "id": "around_the_world1_librivox",
    "title": "Around the World in Eighty Days",
    "author": "Jules Verne",
    "reader": "TBOL3",
    "runtime": "8:48:01",
    "server": "dn601708.us.archive.org",
    "cover": "#585552",
    "chapters": [
      {
        "title": "Chapter 01",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_01_verne.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_02_verne.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_03_verne.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_04_verne.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_05_verne.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_06_verne.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_07_verne.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_08_verne.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_09_verne.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_10_verne.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_11_verne.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_12_verne.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_13_verne.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_14_verne.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_15_verne.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_16_verne.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_17_verne.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_18_verne.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_19_verne.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_20_verne.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_21_verne.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_22_verne.ogg"
      },
      {
        "title": "Chapter 23",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_23_verne.ogg"
      },
      {
        "title": "Chapter 24",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_24_verne.ogg"
      },
      {
        "title": "Chapter 25",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_25_verne.ogg"
      },
      {
        "title": "Chapter 26",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_26_verne.ogg"
      },
      {
        "title": "Chapter 27",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_27_verne.ogg"
      },
      {
        "title": "Chapter 28",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_28_verne.ogg"
      },
      {
        "title": "Chapter 29",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_29_verne.ogg"
      },
      {
        "title": "Chapter 30",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_30_verne.ogg"
      },
      {
        "title": "Chapter 31",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_31_verne.ogg"
      },
      {
        "title": "Chapter 32",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_32_verne.ogg"
      },
      {
        "title": "Chapter 33",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_33_verne.ogg"
      },
      {
        "title": "Chapter 34",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_34_verne.ogg"
      },
      {
        "title": "Chapter 35",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_35_verne.ogg"
      },
      {
        "title": "Chapter 36",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_36_verne.ogg"
      },
      {
        "title": "Chapter 37",
        "url": "https://dn601708.us.archive.org/0/items/around_the_world1_librivox/around80days_37_verne.ogg"
      }
    ]
  },
  {
    "id": "bleak_house_cl_librivox",
    "title": "Bleak House",
    "author": "Charles Dickens",
    "reader": "Cynthia Lyons",
    "runtime": "43:30:19",
    "server": "dn601700.us.archive.org",
    "cover": "#5A544E",
    "chapters": [
      {
        "title": "01 - In Chancery",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_01_dickens.ogg"
      },
      {
        "title": "02 - In Fashion",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_02_dickens.ogg"
      },
      {
        "title": "03 - A Progress",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_03_dickens.ogg"
      },
      {
        "title": "04 - Telescopic Philanthropy",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_04_dickens.ogg"
      },
      {
        "title": "05 - A Morning Adventure",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_05_dickens.ogg"
      },
      {
        "title": "06 - Quite at Home",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_06_dickens.ogg"
      },
      {
        "title": "07 - The Ghost's Walk",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_07_dickens.ogg"
      },
      {
        "title": "08 - Covering a Multitude of Sins",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_08_dickens.ogg"
      },
      {
        "title": "09 - Signs and Tokens",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_09_dickens.ogg"
      },
      {
        "title": "10 - The Law-Writer",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_10_dickens.ogg"
      },
      {
        "title": "11 - Our Dear Brother",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_11_dickens.ogg"
      },
      {
        "title": "12 - On the Watch",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_12_dickens.ogg"
      },
      {
        "title": "13 - Esther's Narrative",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_13_dickens.ogg"
      },
      {
        "title": "14 - Deportment",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_14_dickens.ogg"
      },
      {
        "title": "15 - Bell Yard",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_15_dickens.ogg"
      },
      {
        "title": "16 - Tom-all-Alone's",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_16_dickens.ogg"
      },
      {
        "title": "17 - Esther's Narrative",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_17_dickens.ogg"
      },
      {
        "title": "18 - Lady Dedlock",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_18_dickens.ogg"
      },
      {
        "title": "19 - Moving on",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_19_dickens.ogg"
      },
      {
        "title": "20 - A New Lodger",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_20_dickens.ogg"
      },
      {
        "title": "21 - The Smallweed Family",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_21_dickens.ogg"
      },
      {
        "title": "22 - Mr. Bucket",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_22_dickens.ogg"
      },
      {
        "title": "23 - Esther's Narrative",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_23_dickens.ogg"
      },
      {
        "title": "24 - An Appeal Case",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_24_dickens.ogg"
      },
      {
        "title": "25 - Mrs. Snagsby Sees it All",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_25_dickens.ogg"
      },
      {
        "title": "26 - Sharpshooters",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_26_dickens.ogg"
      },
      {
        "title": "27 - More Old Soldiers than One",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_27_dickens.ogg"
      },
      {
        "title": "28 - The Ironmaster",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_28_dickens.ogg"
      },
      {
        "title": "29 - The Young Man",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_29_dickens.ogg"
      },
      {
        "title": "30 - Esther's Narrative",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_30_dickens.ogg"
      },
      {
        "title": "31 - Nurse and Patient",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_31_dickens.ogg"
      },
      {
        "title": "32 - The Appointed Time",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_32_dickens.ogg"
      },
      {
        "title": "33 - Interlopers",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_33_dickens.ogg"
      },
      {
        "title": "34 - A Turn of the Screw",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_34_dickens.ogg"
      },
      {
        "title": "35 - Esther's Narrative",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_35_dickens.ogg"
      },
      {
        "title": "36 - Chesney Wold",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_36_dickens.ogg"
      },
      {
        "title": "37 - Jarndyce and Jarndyce",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_37_dickens.ogg"
      },
      {
        "title": "38 - A Struggle",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_38_dickens.ogg"
      },
      {
        "title": "39 - Attorney and Client",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_39_dickens.ogg"
      },
      {
        "title": "40 - National and Domestic",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_40_dickens.ogg"
      },
      {
        "title": "41 - In Mr. Tulkinghorn's Room",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_41_dickens.ogg"
      },
      {
        "title": "42 - In Mr. Tulkinghorn's Chambers",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_42_dickens.ogg"
      },
      {
        "title": "43 - Esther's Narrative",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_43_dickens.ogg"
      },
      {
        "title": "44 - The Letter and the Answer",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_44_dickens.ogg"
      },
      {
        "title": "45 - In Trust",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_45_dickens.ogg"
      },
      {
        "title": "46 - Stop him!",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_46_dickens.ogg"
      },
      {
        "title": "47 - Jo's Will",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_47_dickens.ogg"
      },
      {
        "title": "48 - Closing In",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_48_dickens.ogg"
      },
      {
        "title": "49 - Dutiful Friendship",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_49_dickens.ogg"
      },
      {
        "title": "50 - Esther's Narrative",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_50_dickens.ogg"
      },
      {
        "title": "51 - Enlightened",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_51_dickens.ogg"
      },
      {
        "title": "52 - Obstinacy",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_52_dickens.ogg"
      },
      {
        "title": "53 - The Track",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_53_dickens.ogg"
      },
      {
        "title": "54 - Springing a Mine",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_54_dickens.ogg"
      },
      {
        "title": "55 - Flight",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_55_dickens.ogg"
      },
      {
        "title": "56 - Pursuit",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_56_dickens.ogg"
      },
      {
        "title": "57 - Esther's Narrative",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_57_dickens.ogg"
      },
      {
        "title": "58 - A Wintry Day and Night",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_58_dickens.ogg"
      },
      {
        "title": "59 - Esther's Narrative",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_59_dickens.ogg"
      },
      {
        "title": "60 - Perspective",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_60_dickens.ogg"
      },
      {
        "title": "61 - A Discovery",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_61_dickens.ogg"
      },
      {
        "title": "62 - Another Discovery",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_62_dickens.ogg"
      },
      {
        "title": "63 - Steel and Iron",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_63_dickens.ogg"
      },
      {
        "title": "64 - Esther's Narrative",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_64_dickens.ogg"
      },
      {
        "title": "65 - Beginning the World",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_65_dickens.ogg"
      },
      {
        "title": "66 - Down in Lincolnshire",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_66_dickens.ogg"
      },
      {
        "title": "67 - The Close of Esther's Narrative",
        "url": "https://dn601700.us.archive.org/0/items/bleak_house_cl_librivox/bleak_house_67_dickens.ogg"
      }
    ]
  },
  {
    "id": "bookof1001nights_vol01_0810_librivox",
    "title": "The Book of the Thousand Nights and a Night",
    "author": "Anonymous",
    "reader": "LibriVox Volunteers",
    "runtime": "196:54:17",
    "server": "dn601707.us.archive.org",
    "cover": "#464E72",
    "chapters": [
      {
        "title": "01 - Section One",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_01_burton.ogg"
      },
      {
        "title": "02 - Section Two",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_02_burton.ogg"
      },
      {
        "title": "03 - Section Three",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_03_burton.ogg"
      },
      {
        "title": "04 - Section Four",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_04_burton.ogg"
      },
      {
        "title": "05 - Section Five",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_05_burton.ogg"
      },
      {
        "title": "06 - Section Six",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_06_burton.ogg"
      },
      {
        "title": "07 - Section Seven",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_07_burton.ogg"
      },
      {
        "title": "08 - Section Eight",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_08_burton.ogg"
      },
      {
        "title": "09 - Section Nine",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_09_burton.ogg"
      },
      {
        "title": "10 - Section Ten",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_10_burton.ogg"
      },
      {
        "title": "11 - Section Eleven",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_11_burton.ogg"
      },
      {
        "title": "12 - Section Twelve",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_12_burton.ogg"
      },
      {
        "title": "13 - Section Thirteen",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_13_burton.ogg"
      },
      {
        "title": "14 - Section Fourteen",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_14_burton.ogg"
      },
      {
        "title": "15 - Section Fifteen",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_15_burton.ogg"
      },
      {
        "title": "16 - Section Sixteen",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_16_burton.ogg"
      },
      {
        "title": "17 - Section Seventeen",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_17_burton.ogg"
      },
      {
        "title": "18 - Section Eighteen",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_18_burton.ogg"
      },
      {
        "title": "19 - Section Nineteen",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_19_burton.ogg"
      },
      {
        "title": "20 - Section Twenty",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_20_burton.ogg"
      },
      {
        "title": "21 - Section Twenty One",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_21_burton.ogg"
      },
      {
        "title": "22 - Section Twenty-Two",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_22_burton.ogg"
      },
      {
        "title": "23 - Section Twenty-Three",
        "url": "https://dn601707.us.archive.org/0/items/bookof1001nights_vol01_0810_librivox/thousand_nights_vol01_23_burton.ogg"
      },
      {
        "title": "01 - Section One",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_01_burton.ogg"
      },
      {
        "title": "02 - Section Two",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_02_burton.ogg"
      },
      {
        "title": "03 - Section Three",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_03_burton.ogg"
      },
      {
        "title": "04 - Section Four",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_04_burton.ogg"
      },
      {
        "title": "05 - Section Five",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_05_burton.ogg"
      },
      {
        "title": "06 - Thirty-ninth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_06_burton.ogg"
      },
      {
        "title": "07 - Fortieth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_07_burton.ogg"
      },
      {
        "title": "08 - Forty-first night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_08_burton.ogg"
      },
      {
        "title": "09 - Forty-second Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_09_burton.ogg"
      },
      {
        "title": "10 - Forty-third Night, Forty-fourth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_10_burton.ogg"
      },
      {
        "title": "11 - Forty-fifth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_11_burton.ogg"
      },
      {
        "title": "12 - Forty-sixth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_12_burton.ogg"
      },
      {
        "title": "13 - Forty-seventh Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_13_burton.ogg"
      },
      {
        "title": "14 - Forty-eighth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_14_burton.ogg"
      },
      {
        "title": "15 - The Forty-ninth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_15_burton.ogg"
      },
      {
        "title": "16 - Fiftieth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_16_burton.ogg"
      },
      {
        "title": "17 - Fifty-first Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_17_burton.ogg"
      },
      {
        "title": "18 - Fifty-second Night, Fifty-third Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_18_burton.ogg"
      },
      {
        "title": "19 - Fifty-fourth Night, Fifty-fifth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_19_burton.ogg"
      },
      {
        "title": "20 - Fifty-sixth Night, Fifty-seventh Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_20_burton.ogg"
      },
      {
        "title": "21 - Fifty-eighth Night, the Fifty-ninth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_21_burton.ogg"
      },
      {
        "title": "22 - Sixtieth Night, the Sixty-first night, the Sixty-second Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_22_burton.ogg"
      },
      {
        "title": "23 - Sixty-Third Night, the Sixty-Fourth Night, the Sixty-Fifth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_23_burton.ogg"
      },
      {
        "title": "24 - Sixty-sixth Night, the Sixty-seventh Night, the Sixty-eighth night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_24_burton.ogg"
      },
      {
        "title": "25 - Sixty-ninth Night, the Seventieth Night,the Seventy-first Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_25_burton.ogg"
      },
      {
        "title": "26 - Seventy-second Night, Seventy-third Night, Seventy-fourth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_26_burton.ogg"
      },
      {
        "title": "27 - Seventy-fifth Night, Seventy-sixth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_27_burton.ogg"
      },
      {
        "title": "28 - Seventy-seventh Night, Seventy-eighth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_28_burton.ogg"
      },
      {
        "title": "29 - Seventy-ninth Night, Eightieth Night, Eighty-first Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_29_burton.ogg"
      },
      {
        "title": "30 - Eighty-second Night, Eighty-third Night, Eighty-fourth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_30_burton.ogg"
      },
      {
        "title": "31 - Eighty-fifth Night, the Eighty-sixth Night, the Eighty-seventh Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_31_burton.ogg"
      },
      {
        "title": "32 - Eighty-eighth Night, the Eighty-ninth Night, the Ninetieth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_32_burton.ogg"
      },
      {
        "title": "33 - Ninety-first Night, the Ninety-second Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_33_burton.ogg"
      },
      {
        "title": "34 - Ninety-third Night, the Ninety-fourth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_34_burton.ogg"
      },
      {
        "title": "35 - Ninety-fifth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_35_burton.ogg"
      },
      {
        "title": "36 - Ninety-sixth Night, the Ninety-seventh Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_36_burton.ogg"
      },
      {
        "title": "37 - Ninety-eighth Night, the Ninety-ninth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_37_burton.ogg"
      },
      {
        "title": "38 - One Hundredth Night, the One Hundred and First Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_38_burton.ogg"
      },
      {
        "title": "39 - One Hundred and Second Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_39_burton.ogg"
      },
      {
        "title": "40 - One Hundred and Third Night, the One Hundred and Fourth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_40_burton.ogg"
      },
      {
        "title": "41 - The One Hundred and Fifth Night, the One Hundred and Sixth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_41_burton.ogg"
      },
      {
        "title": "42 - One Hundred and Seventh Night, Eighth Night and the Ninth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_42_burton.ogg"
      },
      {
        "title": "43 - One Hundred and Tenth Night, Eleventh Night and Twelfth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_43_burton.ogg"
      },
      {
        "title": "44 - One Hundred and Thirteenth Night, the One Hundred and Fourteenth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_44_burton.ogg"
      },
      {
        "title": "45 - One Hundred and Fifteenth Night, the One Hundred and Sixteenth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_45_burton.ogg"
      },
      {
        "title": "46 - One Hundred and Seventeenth Night, the One Hundred and Eighteenth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_46_burton.ogg"
      },
      {
        "title": "47 - One Hundred and Nineteenth Night, Twentieth Night and Twenty-first Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_47_burton.ogg"
      },
      {
        "title": "48 - One Hundred and Twenty-second, Twenty-third and Twenty-fourth Nights",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights2_0908_librivox/thousand_nights_vol02_48_burton.ogg"
      },
      {
        "title": "01 - One Hundred and Twenty-Fifth to Twenty-eighth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_01_burton.ogg"
      },
      {
        "title": "02 - One Hundred and Twenty-ninth to Thirty-first Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_02_burton.ogg"
      },
      {
        "title": "03 - One Hundred and Thirty-second to Thirty-third Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_03_burton.ogg"
      },
      {
        "title": "04 - One Hundred and Thirty-fourth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_04_burton.ogg"
      },
      {
        "title": "05 - One Hundred and Thirty-fifth to Thirty-sixth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_05_burton.ogg"
      },
      {
        "title": "06 - One Hundred and Thirty-seventh Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_06_burton.ogg"
      },
      {
        "title": "07 - One Hundred and Thirty-eighth to Thirty-ninth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_07_burton.ogg"
      },
      {
        "title": "08 - One Hundred and Fortieth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_08_burton.ogg"
      },
      {
        "title": "09 - One Hundred and Forty-first Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_09_burton.ogg"
      },
      {
        "title": "10 - One Hundred and Forty-second Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_10_burton.ogg"
      },
      {
        "title": "11 - One Hundred and Forty-third Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_11_burton.ogg"
      },
      {
        "title": "12 - One Hundred and Forty-fourth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_12_burton.ogg"
      },
      {
        "title": "13 - One Hundred and Forty-fifth to Forty-sixth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_13_burton.ogg"
      },
      {
        "title": "14 - One Hundred and Forty-seventh to Forty-eighth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_14_burton.ogg"
      },
      {
        "title": "15 - One Hundred and Forty-ninth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_15_burton.ogg"
      },
      {
        "title": "16 - One Hundred and Fiftieth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_16_burton.ogg"
      },
      {
        "title": "17 - One Hundred and Fifty-first to Fifty-second Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_17_burton.ogg"
      },
      {
        "title": "18 - One Hundred and Fifty-third Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_18_burton.ogg"
      },
      {
        "title": "19 - One Hundred and Fifty-fourth to Fifty-sixth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_19_burton.ogg"
      },
      {
        "title": "20 - One Hundred and Fifty-seventh to Fifty-ninth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_20_burton.ogg"
      },
      {
        "title": "21 - One Hundred and Sixtieth to Sixty-second Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_21_burton.ogg"
      },
      {
        "title": "22 - One Hundred and Sixty-third to Sixty-fourth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_22_burton.ogg"
      },
      {
        "title": "23 - One Hundred and Sixty-fifth to Sixty-seventh Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_23_burton.ogg"
      },
      {
        "title": "24 - One Hundred and Sixty-eighth to Sixty-ninth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_24_burton.ogg"
      },
      {
        "title": "25 - One Hundred and Seventieth to Seventy-fourth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_25_burton.ogg"
      },
      {
        "title": "26 - One Hundred and Seventy-fifth to Seventy-ninth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_26_burton.ogg"
      },
      {
        "title": "27 - One Hundred and Eightieth to Eighty-third Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_27_burton.ogg"
      },
      {
        "title": "28 - One Hundred and Eighty-fourth to Eighty-seventh Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_28_burton.ogg"
      },
      {
        "title": "29 - One Hundred and Eighty-eighth to Ninety-second Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_29_burton.ogg"
      },
      {
        "title": "30 - One Hundred and Ninety-third to Ninety-sixth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_30_burton.ogg"
      },
      {
        "title": "31 - One Hundred and Ninety-seventh to Two Hundred and Second Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_31_burton.ogg"
      },
      {
        "title": "32 - Two Hundred and Third Night to Sixth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_32_burton.ogg"
      },
      {
        "title": "33 - Two Hundred and Seventh Night to Ninth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_33_burton.ogg"
      },
      {
        "title": "34 - Two Hundred and Tenth to Fourteenth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_34_burton.ogg"
      },
      {
        "title": "35 - Two Hundred and Fifteenth to Sixteenth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_35_burton.ogg"
      },
      {
        "title": "36 - Two Hundred and Seventeenth to Twentieth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_36_burton.ogg"
      },
      {
        "title": "37 - Two Hundred and Twenty-first to Twenty-sixth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_37_burton.ogg"
      },
      {
        "title": "38 - Two Hundred and Twenty-seventh to Thirty-first Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_38_burton.ogg"
      },
      {
        "title": "39 - Two Hundred and Thirty-second to Thirty-fourth Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_39_burton.ogg"
      },
      {
        "title": "40 - Two Hundred and Thirty-fifth to Thirty-seventh Night",
        "url": "https://dn801708.us.archive.org/0/items/book_1001_nights3_1005_librivox/thousand_nights_vol03_40_burton.ogg"
      },
      {
        "title": "01 - Two Hundred and Thirty-eighth Night to Two Hundred and Fortieth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_01_burton.ogg"
      },
      {
        "title": "02 - Two Hundred and Forty-First Night to Two Hundred and Forty-third Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_02_burton.ogg"
      },
      {
        "title": "03 - Two Hundred and Forty-fourth Night to Two Hundred and Forty-sixth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_03_burton.ogg"
      },
      {
        "title": "04 - Two Hundred and Forty-seventh Night to Two Hundred and Fiftieth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_04_burton.ogg"
      },
      {
        "title": "05 - Two Hundred and Fifty-first Night to Two Hundred and Fifty-fourth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_05_burton.ogg"
      },
      {
        "title": "06 - Two Hundred and Fifty-fifth Night to Two Hundred and Fifty-seventh Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_06_burton.ogg"
      },
      {
        "title": "07 - Two Hundred and Fifty-eighth Night to Two Hundred and Sixtieth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_07_burton.ogg"
      },
      {
        "title": "08 - Two Hundred and Sixty-first Night to Two Hundred and Sixty-third Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_08_burton.ogg"
      },
      {
        "title": "09 - Two Hundred and Sixty-fourth Night to Two Hundred and Sixty-sixth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_09_burton.ogg"
      },
      {
        "title": "10 - Two Hundred and Sixty-seventh Night to Two Hundred and Sixty-ninth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_10_burton.ogg"
      },
      {
        "title": "11 - Two Hundred and Seventieth Night to Two Hundred and Seventy-second Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_11_burton.ogg"
      },
      {
        "title": "12 - Two Hundred and Seventy-third Night to Two Hundred and Seventy-fifth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_12_burton.ogg"
      },
      {
        "title": "13 - Two Hundred and Seventy-sixth Night to Two Hundred and Seventy-ninth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_13_burton.ogg"
      },
      {
        "title": "14 - Two Hundred and Eightieth Night to Two Hundred and Eighty-third Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_14_burton.ogg"
      },
      {
        "title": "15 - Two Hundred and Eighty-fourth Night to Two Hundred and Eighty-sixth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_15_burton.ogg"
      },
      {
        "title": "16 - Two Hundred and Eighty-seventh Night to Two Hundred and Eighty-ninth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_16_burton.ogg"
      },
      {
        "title": "17 - Two Hundred and Ninetieth Night to Two Hundred and Ninety-second Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_17_burton.ogg"
      },
      {
        "title": "18 - Two Hundred and Ninety-third Night to Two Hundred and Ninety-fifth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_18_burton.ogg"
      },
      {
        "title": "19 - Two Hundred and Ninety-sixth Night to Two Hundred and Ninety-eighth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_19_burton.ogg"
      },
      {
        "title": "20 - Two Hundred and Ninety-ninth Night to Three Hundred and First Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_20_burton.ogg"
      },
      {
        "title": "21 - Three Hundred and Second to Three Hundred and fourth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_21_burton.ogg"
      },
      {
        "title": "22 - Three Hundred and Fifth Night to Three Hundred and Seventh Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_22_burton.ogg"
      },
      {
        "title": "23 - Three Hundred and Eighth Night to Three Hundred and Tenth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_23_burton.ogg"
      },
      {
        "title": "24 - Three Hundred and Eleventh Night to Three Hundred and Thirteenth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_24_burton.ogg"
      },
      {
        "title": "25 - Three Hundred and Fourteenth Night to Three Hundred and Sixteenth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_25_burton.ogg"
      },
      {
        "title": "26 - Three Hundred and Seventeenth Night to Three Hundred and Twentieth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_26_burton.ogg"
      },
      {
        "title": "27 - Three Hundred and Twenty-first Night to Three Hundred and Twenty-fourth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_27_burton.ogg"
      },
      {
        "title": "28 - Three Hundred and Twenty-fifth Night to Three Hundred and Twenty-seventh Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_28_burton.ogg"
      },
      {
        "title": "29 - Three Hundred and Twenty-eighth Night to Three Hundred and Thirtieth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_29_burton.ogg"
      },
      {
        "title": "30 - Three Hundred and Thirty-first Night to Three Hundred and Thirty-third Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_30_burton.ogg"
      },
      {
        "title": "31 - Three Hundred and Thirty-fourth Night to Three Hundred and Thirty-sixth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_31_burton.ogg"
      },
      {
        "title": "32 - Three Hundred and Thirty-seventh Night to Three Hundred and Thirty-ninth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_32_burton.ogg"
      },
      {
        "title": "33 - Three Hundred and Fortieth Night to Three Hundred and Forty-second Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_33_burton.ogg"
      },
      {
        "title": "34 - Three Hundred and Forty-third Night to Three Hundred and Forty-sixth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_34_burton.ogg"
      },
      {
        "title": "35 - Three Hundred and Forty-seventh Night to Three Hundred and Fiftieth Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_35_burton.ogg"
      },
      {
        "title": "36 - Three Hundred and Fifty-first Night to Three Hundred and Fifty-third Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_36_burton.ogg"
      },
      {
        "title": "37 - Three Hundred and Fifty-fourth Night to Three Hundred and Fifty-seventh Night",
        "url": "https://dn801309.us.archive.org/0/items/thousand_nights_and_a_night_vol04_1103_librivox/thousand_nights_vol04_37_burton.ogg"
      },
      {
        "title": "01 - Three Hundred and Fifty-seventh Night to Three Hundred and Sixtieth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_01_burton.ogg"
      },
      {
        "title": "02 - Three Hundred and Sixty-first Night to Three Hundred and Sixty-fourth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_02_burton.ogg"
      },
      {
        "title": "03 - Three Hundred and Sixty-fifth Night to Three Hundred and Sixty-eighth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_03_burton.ogg"
      },
      {
        "title": "04 - Three Hundred and Sixty-ninth Night to Three Hundred and Seventy-second Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_04_burton.ogg"
      },
      {
        "title": "05 - Three Hundred and Seventy-third Night to Three Hundred and Seventy-sixth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_05_burton.ogg"
      },
      {
        "title": "06 - Three Hundred and Seventy-seventh Night to Three Hundred and Eightieth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_06_burton.ogg"
      },
      {
        "title": "07 - Three Hundred and Eighty-first Night to Three Hundred and Eighty-fourth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_07_burton.ogg"
      },
      {
        "title": "08 - Three Hundred and Eighty-fifth Night to Three Hundred and Eighty-eighth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_08_burton.ogg"
      },
      {
        "title": "09 - Three Hundred and Eighty-ninth Night to Three Hundred and Ninety-second Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_09_burton.ogg"
      },
      {
        "title": "10 - Three Hundred and Ninety-third Night to Three Hundred and Ninety-sixth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_10_burton.ogg"
      },
      {
        "title": "11 - Three Hundred and Ninety-seventh Night to Four Hundredth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_11_burton.ogg"
      },
      {
        "title": "12 - Four Hundred and First Night to Four Hundred and Fourth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_12_burton.ogg"
      },
      {
        "title": "13 - Four Hundred and Fifth Night to Four Hundred and Eighth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_13_burton.ogg"
      },
      {
        "title": "14 - Four Hundred and Ninth Night to Four Hundred and Twelfth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_14_burton.ogg"
      },
      {
        "title": "15 - Four Hundred and Thirteenth Night to Four Hundred and Eighteenth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_15_burton.ogg"
      },
      {
        "title": "16 - Four Hundred and Nineteenth Night to Four Hundred and Twentieth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_16_burton.ogg"
      },
      {
        "title": "17 - Four Hundred and Twenty-first Night to Four Hundred and Twenty-fourth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_17_burton.ogg"
      },
      {
        "title": "18 - Four Hundred and Twenty-fifth Night to Four Hundred and Twenty-eighth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_18_burton.ogg"
      },
      {
        "title": "19 - Four Hundred and Twenty-ninth Night to Four Hundred and Thirty-second Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_19_burton.ogg"
      },
      {
        "title": "20 - Four Hundred and Thirty-third Night to Four Hundred and Thirty-sixth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_20_burton.ogg"
      },
      {
        "title": "21 - Four Hundred and Thirty-seventh Night to Four Hundred and Fortieth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_21_burton.ogg"
      },
      {
        "title": "22 - Four Hundred and Forty-first Night to Four Hundred and Forty-fourth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_22_burton.ogg"
      },
      {
        "title": "23 - Four Hundred and Forty-fifth Night to Four Hundred and Forty-eighth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_23_burton.ogg"
      },
      {
        "title": "24 - Four Hundred and Forty-ninth Night to Four Hundred and Fifty-second Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_24_burton.ogg"
      },
      {
        "title": "25 - Four Hundred and Fifty-third Night to Four Hundred and Fifty-sixth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_25_burton.ogg"
      },
      {
        "title": "26 - Four Hundred and Fifty-seventh Night to Four Hundred and Sixtieth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_26_burton.ogg"
      },
      {
        "title": "27 - Four Hundred and Sixty-first Night to Four Hundred and Sixty-fourth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_27_burton.ogg"
      },
      {
        "title": "28 - Four Hundred and Sixty-fifth Night to Four Hundred and Sixty-eighth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_28_burton.ogg"
      },
      {
        "title": "29 - Four Hundred and Sixty-ninth Night to Four Hundred and Seventy-second Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_29_burton.ogg"
      },
      {
        "title": "30 - Four Hundred and Seventy-third Night to Four Hundred and Seventy-sixth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_30_burton.ogg"
      },
      {
        "title": "31 - Four Hundred and Seventy-seventh Night to Four Hundred and Eightieth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_31_burton.ogg"
      },
      {
        "title": "32 - Four Hundred and Eighty-first Night to Four Hundred and Eighty-fourth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_32_burton.ogg"
      },
      {
        "title": "33 - Four Hundred and Eighty-fifth Night to Four Hundred and Eighty-eighth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_33_burton.ogg"
      },
      {
        "title": "34 - Four Hundred and Eighty-ninth Night to Four Hundred and Ninety-second Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_34_burton.ogg"
      },
      {
        "title": "35 - Four Hundred and Ninety-third Night to Four Hundred and Ninety-sixth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_35_burton.ogg"
      },
      {
        "title": "36 - Four Hundred and Ninety-seventh Night to Five Hundredth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_36_burton.ogg"
      },
      {
        "title": "37 - Five Hundred and First Night to Five Hundred and Fourth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_37_burton.ogg"
      },
      {
        "title": "38 - Five Hundred and Fifth Night to Five Hundred and Eighth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_38_burton.ogg"
      },
      {
        "title": "39 - Five Hundred and Ninth Night to Five Hundred and Twelfth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_39_burton.ogg"
      },
      {
        "title": "40 - Five Hundred and Thirteenth Night to Five Hundred and Sixteenth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_40_burton.ogg"
      },
      {
        "title": "41 - Five Hundred and Seventeenth Night to Five Hundred and Twentieth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_41_burton.ogg"
      },
      {
        "title": "42 - Five Hundred and Twenty-first Night to Five Hundred and Twenty-fourth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_42_burton.ogg"
      },
      {
        "title": "43 - Five Hundred and Twenty-fifth Night to Five Hundred and Twenty-eighth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_43_burton.ogg"
      },
      {
        "title": "44 - Five Hundred and Twenty-ninth Night to Five Hundred and Thirty-second Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_44_burton.ogg"
      },
      {
        "title": "45 - Five Hundred and Thirty-third Night to Five Hundred and Thirty-sixth Night",
        "url": "https://dn801305.us.archive.org/0/items/thousand_nights_05_1110_librivox/thousand_nights_vol05_45_burton.ogg"
      },
      {
        "title": "01 - Five Hundred and Thirty-seventh Night to Five Hundred and Thirty-ninth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_01_burton.ogg"
      },
      {
        "title": "02 - Five Hundred and Fortieth Night to Five Hundred and Forty-second Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_02_burton.ogg"
      },
      {
        "title": "03 - Five Hundred and Forty-third Night to Five Hundred and Forty-fifth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_03_burton.ogg"
      },
      {
        "title": "04 - Five Hundred and Forty-sixth Night to Five Hundred and Forty-eighth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_04_burton.ogg"
      },
      {
        "title": "05 - Five Hundred and Forty-ninth Night to Five Hundred and Fifty-first Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_05_burton.ogg"
      },
      {
        "title": "06 - Five Hundred and Fifty-second Night to Five Hundred and Fifty-fourth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_06_burton.ogg"
      },
      {
        "title": "07 - Five Hundred and Fifty-fifth Night to Five Hundred and Fifty-seventh Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_07_burton.ogg"
      },
      {
        "title": "08 - Five Hundred and Fifty-eighth Night to Five Hundred and Sixtieth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_08_burton.ogg"
      },
      {
        "title": "09 - Five Hundred and Sixty-first Night to Five Hundred and Sixty-third Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_09_burton.ogg"
      },
      {
        "title": "10 - Five Hundred and Sixty-fourth Night to Five Hundred and Sixty-fifth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_10_burton.ogg"
      },
      {
        "title": "11 - Five Hundred and Sixty-sixth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_11_burton.ogg"
      },
      {
        "title": "12 - Five Hundred and Sixty-seventh Night to Five Hundred and Sixty-ninth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_12_burton.ogg"
      },
      {
        "title": "13 - Five Hundred and Seventieth Night to Five Hundred and Seventy-second Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_13_burton.ogg"
      },
      {
        "title": "14 - Five Hundred and Seventy-third Night to Five Hundred and Seventy-fifth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_14_burton.ogg"
      },
      {
        "title": "15 - Five Hundred and Seventy-sixth Night to Five Hundred and Seventy-seventh Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_15_burton.ogg"
      },
      {
        "title": "16 - Five Hundred and Seventy-eighth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_16_burton.ogg"
      },
      {
        "title": "17 - Five Hundred and Seventy-ninth Night to Five Hundred and Eighty-first Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_17_burton.ogg"
      },
      {
        "title": "18 - Five Hundred and Eighty-second Night to Five Hundred and Eighty-forth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_18_burton.ogg"
      },
      {
        "title": "19 - Five Hundred and Eighty-fifth Night to Five Hundred and Eighty-seventh Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_19_burton.ogg"
      },
      {
        "title": "20 - Five Hundred and Eighty-eighth Night to Five Hundred and Ninetieth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_20_burton.ogg"
      },
      {
        "title": "21 - Five Hundred and Ninety-first Night to Five Hundred and Ninety-third Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_21_burton.ogg"
      },
      {
        "title": "22 - Five Hundred and Ninety-fourth Nigh to Five Hundred and Ninety-sixth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_22_burton.ogg"
      },
      {
        "title": "23 - Five Hundred and Ninety-seventh Night to Five Hundred and Ninety-ninth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_23_burton.ogg"
      },
      {
        "title": "24 - Six Hundredth Night to Six Hundred and Second Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_24_burton.ogg"
      },
      {
        "title": "25 - Six Hundred and Third Night to Six Hundred and Fifth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_25_burton.ogg"
      },
      {
        "title": "26 - Six Hundred and Sixth Night to Six Hundred and Eighth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_26_burton.ogg"
      },
      {
        "title": "27 - Six Hundred and Ninth Night to Six Hundred and Eleventh Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_27_burton.ogg"
      },
      {
        "title": "28 - Six Hundred and Twelfth Night to Six Hundred and Fourteenth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_28_burton.ogg"
      },
      {
        "title": "29 - Six Hundred and Fifteenth Night to Six Hundred and Sixteenth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_29_burton.ogg"
      },
      {
        "title": "30 - Six Hundred and Seventeenth Night to Six Hundred and Nineteenth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_30_burton.ogg"
      },
      {
        "title": "31 - Six Hundred and Twentieth Night to Six Hundred and Twenty-second Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_31_burton.ogg"
      },
      {
        "title": "32 - Six Hundred and Twenty-third Night to Six Hundred and Twenty-fifth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_32_burton.ogg"
      },
      {
        "title": "33 - Six Hundred and Twenty-sixth Night to Six Hundred and Twenty-eighth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_33_burton.ogg"
      },
      {
        "title": "34 - Six Hundred and Twenty-ninth Night to Six Hundred and Thirty-first Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_34_burton.ogg"
      },
      {
        "title": "35 - Six Hundred and Thirty-second Night to Six Hundred and Thirty-fourth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_35_burton.ogg"
      },
      {
        "title": "36 - Six Hundred and Thirty-fifth Night to Six Hundred and Thirty-sixth Night",
        "url": "https://dn801304.us.archive.org/0/items/thousand_nights_6_1209_librivox/thousand_nights_vol06_36_burton.ogg"
      },
      {
        "title": "01 - Six Hundred and Thirty-seventh Night to Six Hundred and Thirty-ninth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_01_burton.ogg"
      },
      {
        "title": "02 - Six Hundred and Fortieth Night to Six Hundred and Forty-second Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_02_burton.ogg"
      },
      {
        "title": "03 - Six Hundred and Forty-third Night to Six Hundred and Forty-fifth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_03_burton.ogg"
      },
      {
        "title": "04 - Six Hundred and Forty-sixth Night to Six Hundred and Forty-eighth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_04_burton.ogg"
      },
      {
        "title": "05 - Six Hundred and Forty-ninth Night to Six Hundred and Fifty-first Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_05_burton.ogg"
      },
      {
        "title": "06 - Six Hundred and Fifth-second Night to Six Hundred and Fifty-fourth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_06_burton.ogg"
      },
      {
        "title": "07 - Six Hundred and Fifty-fifth Night to Six Hundred and Fifty-seventh Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_07_burton.ogg"
      },
      {
        "title": "08 - Six Hundred and Fifty-eighth Night to Six Hundred and Sixtieth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_08_burton.ogg"
      },
      {
        "title": "09 - Six Hundred and Sixty-firth Night to Six Hundred and Sixty-third Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_09_burton.ogg"
      },
      {
        "title": "10 - Six Hundred and Sixty-fourth Night to Six Hundred and and Sixty-sixth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_10_burton.ogg"
      },
      {
        "title": "11 - Six Hundred and Sixty-seventh Night to Six Hundred and Sixty-ninth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_11_burton.ogg"
      },
      {
        "title": "12 - Six Hundred and Seventieth Night to Six Hundred and Seventy-second Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_12_burton.ogg"
      },
      {
        "title": "13 - Six Hundred and Seventy-third Night to Six Hundred and Seventy-fifth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_13_burton.ogg"
      },
      {
        "title": "14 - Six Hundred and Seventy-sixth Night to Six Hundred and Seventy-eighth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_14_burton.ogg"
      },
      {
        "title": "15 - Six Hundred and Seventy-ninth Night to Six Hundred and Eighty-first Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_15_burton.ogg"
      },
      {
        "title": "16 - Six Hundred and Eighty-second Night to Six Hundred and Eighty-fourth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_16_burton.ogg"
      },
      {
        "title": "17 - Six Hundred and Eighty-fifth Night to Six Hundred and Eighty-seventh Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_17_burton.ogg"
      },
      {
        "title": "18 - Six Hundred and Eighty-eighth Night to Six Hundred and Ninetieth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_18_burton.ogg"
      },
      {
        "title": "19 - Six Hundred and Ninety-first Night to Six Hundred and Ninety-third Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_19_burton.ogg"
      },
      {
        "title": "20 - Six Hundred and Ninety-fourth Night to Six Hundred and Ninety-sixth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_20_burton.ogg"
      },
      {
        "title": "21 - Six Hundred and Ninety-seventh Night to Six Hundred and Ninety-ninth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_21_burton.ogg"
      },
      {
        "title": "22 - Seven Hundredth Night to Seven Hundred and Second Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_22_burton.ogg"
      },
      {
        "title": "23 - Seven Hundred and Third Night to Seven Hundred and Fifth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_23_burton.ogg"
      },
      {
        "title": "24 - Seven Hundred and Sixth Night to Seven Hundred and Eighth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_24_burton.ogg"
      },
      {
        "title": "25 - Seven Hundred and Ninth Night to Seven Hundred and Eleventh Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_25_burton.ogg"
      },
      {
        "title": "26 - Seven Hundred and Twelfth Night to Seven Hundred and Fourteenth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_26_burton.ogg"
      },
      {
        "title": "27 - Seven Hundred and Fifteenth Night to Seven Hundred and Seventeenth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_27_burton.ogg"
      },
      {
        "title": "28 - Seven Hundred and Eighteenth Night to Seven Hundred and Twentieth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_28_burton.ogg"
      },
      {
        "title": "29 - Seven Hundred and Twenty-first Night to Seven Hundred and Twenty-third Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_29_burton.ogg"
      },
      {
        "title": "30 - Seven Hundred and Twenty-fourth Night to Seven Hundred and Twenty-sixth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_30_burton.ogg"
      },
      {
        "title": "31 - Seven Hundred and Twenty-seventh Night to Seven Hundred and Twenty-ninth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_31_burton.ogg"
      },
      {
        "title": "32 - Seven Hundred and Thirtieth Night to Seven Hundred and Thirty-second Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_32_burton.ogg"
      },
      {
        "title": "33 - Seven Hundred and Thirty-third Night to Seven Hundred and Thirty-fifth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_33_burton.ogg"
      },
      {
        "title": "34 - Seven Hundred and Thirty-sixth Night to Seven Hundred and Thirty-eighth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_34_burton.ogg"
      },
      {
        "title": "35 - Seven Hundred and Thirty-ninth Night to Seven Hundred and Forty-first Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_35_burton.ogg"
      },
      {
        "title": "36 - Seven Hundred and Forty-second Night to Seven Hundred and Forty-fourth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_36_burton.ogg"
      },
      {
        "title": "37 - Seven Hundred and Forty-fifth Night to Seven Hundred and Forty-seventh Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_37_burton.ogg"
      },
      {
        "title": "38 - Seven Hundred and Forty-eighth Night to Seven Hundred and Fiftieth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_38_burton.ogg"
      },
      {
        "title": "39 - Seven Hundred and Fifty-first Night to Seven Hundred and Fifty-third Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_39_burton.ogg"
      },
      {
        "title": "40 - Seven Hundred and Fifty-fourth Night to Seven Hundred and Fifty-sixth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_40_burton.ogg"
      },
      {
        "title": "41 - Seven Hundred and Fifty-seventh Night to Seven Hundred and Fifty-ninth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_41_burton.ogg"
      },
      {
        "title": "42 - Seven Hundred and Sixtieth Night to Seven Hundred and Sixty-second Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_42_burton.ogg"
      },
      {
        "title": "43 - Seven Hundred and Sixty-third Night to Seven Hundred and Sixty-fifth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_43_burton.ogg"
      },
      {
        "title": "44 - Seven Hundred and Sixty-sixth Night to Seven Hundred and Sixty-eighth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_44_burton.ogg"
      },
      {
        "title": "45 - Seven Hundred and Sixty-ninth Night to Seven Hundred and Seventy-first Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_45_burton.ogg"
      },
      {
        "title": "46 - Seven Hundred and Seventy-second Night to Seven Hundred and Seventy-fourth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_46_burton.ogg"
      },
      {
        "title": "47 - Seven Hundred and Seventy-fifth Night to Seven Hundred and Seventy-sixth Night",
        "url": "https://dn801706.us.archive.org/0/items/thousand_nights_7_1310_librivox/thousand_nights_vol07_47_burton.ogg"
      },
      {
        "title": "01 - Night 777-778",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_01_anonymous.ogg"
      },
      {
        "title": "02 - Night 779-781",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_02_anonymous.ogg"
      },
      {
        "title": "03 - Night 782-784",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_03_anonymous.ogg"
      },
      {
        "title": "04 - Night 785-787",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_04_anonymous.ogg"
      },
      {
        "title": "05 - Night 788-790",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_05_anonymous.ogg"
      },
      {
        "title": "06 - Night 791-793",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_06_anonymous.ogg"
      },
      {
        "title": "07 - Night 794-796",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_07_anonymous.ogg"
      },
      {
        "title": "08 - Night 797-799",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_08_anonymous.ogg"
      },
      {
        "title": "09 - Night 800-802",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_09_anonymous.ogg"
      },
      {
        "title": "10 - Night 803-805",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_10_anonymous.ogg"
      },
      {
        "title": "11 - Night 806-808",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_11_anonymous.ogg"
      },
      {
        "title": "12 - Night 809-812",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_12_anonymous.ogg"
      },
      {
        "title": "13 - Night 813-818",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_13_anonymous.ogg"
      },
      {
        "title": "14 - Night 819-822",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_14_anonymous.ogg"
      },
      {
        "title": "15 - Night 823-825",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_15_anonymous.ogg"
      },
      {
        "title": "16 - Night 826-829",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_16_anonymous.ogg"
      },
      {
        "title": "17 - Night 830-831",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_17_anonymous.ogg"
      },
      {
        "title": "18 - Night 832-834",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_18_anonymous.ogg"
      },
      {
        "title": "19 - Night 835-837",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_19_anonymous.ogg"
      },
      {
        "title": "20 - Night 838-840",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_20_anonymous.ogg"
      },
      {
        "title": "21 - Night 841-842",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_21_anonymous.ogg"
      },
      {
        "title": "22 - Night 843-844",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_22_anonymous.ogg"
      },
      {
        "title": "23 - Night 845 part 1",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_23_anonymous.ogg"
      },
      {
        "title": "24 - Night 845 part 2",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_24_anonymous.ogg"
      },
      {
        "title": "25 - Night 846",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_25_anonymous.ogg"
      },
      {
        "title": "26 - Night 847-849",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_26_anonymous.ogg"
      },
      {
        "title": "27 - Night 850-852",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_27_anonymous.ogg"
      },
      {
        "title": "28 - Night 853-855",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_28_anonymous.ogg"
      },
      {
        "title": "29 - Night 856-858",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_29_anonymous.ogg"
      },
      {
        "title": "30 - Night 859-861",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_30_anonymous.ogg"
      },
      {
        "title": "31 - Night 862-864",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_31_anonymous.ogg"
      },
      {
        "title": "32 - Night 865-867",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_32_anonymous.ogg"
      },
      {
        "title": "33 - Night 868-870",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_33_anonymous.ogg"
      },
      {
        "title": "34 - Night 871-873",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_34_anonymous.ogg"
      },
      {
        "title": "35 - Night 874-876",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_35_anonymous.ogg"
      },
      {
        "title": "36 - Night 877-879",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_36_anonymous.ogg"
      },
      {
        "title": "37 - Night 880-882",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_37_anonymous.ogg"
      },
      {
        "title": "38 - Night 883-885",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_38_anonymous.ogg"
      },
      {
        "title": "39 - Night 886-888",
        "url": "https://dn601701.us.archive.org/0/items/thousand_nights_and_a_night_volume_8_1708_librivox/thousandnights8_39_anonymous.ogg"
      },
      {
        "title": "01 - Night 889 - 890",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_01_anonymous.ogg"
      },
      {
        "title": "02 - Night 891 - 892",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_02_anonymous.ogg"
      },
      {
        "title": "03 - Night 893 - 894",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_03_anonymous.ogg"
      },
      {
        "title": "04 - Night 895 - 896",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_04_anonymous.ogg"
      },
      {
        "title": "05 - Night 897 - 898",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_05_anonymous.ogg"
      },
      {
        "title": "06 - Night 899 - 900",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_06_anonymous.ogg"
      },
      {
        "title": "07 - Night 901 - 902",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_07_anonymous.ogg"
      },
      {
        "title": "08 - Night 903 - 904",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_08_anonymous.ogg"
      },
      {
        "title": "09 - Night 905 - 906",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_09_anonymous.ogg"
      },
      {
        "title": "10 - Night 907 - 908",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_10_anonymous.ogg"
      },
      {
        "title": "11 - Night 909 - 910",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_11_anonymous.ogg"
      },
      {
        "title": "12 - Night 911 - 912",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_12_anonymous.ogg"
      },
      {
        "title": "13 - Night 913 - 914",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_13_anonymous.ogg"
      },
      {
        "title": "14 - Night 915 - 916",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_14_anonymous.ogg"
      },
      {
        "title": "15 - Night 917 - 918",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_15_anonymous.ogg"
      },
      {
        "title": "16 - Night 919 - 920",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_16_anonymous.ogg"
      },
      {
        "title": "17 - Night 921 - 922",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_17_anonymous.ogg"
      },
      {
        "title": "18 - Night 923 - 924",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_18_anonymous.ogg"
      },
      {
        "title": "19 - Night 925 - 926",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_19_anonymous.ogg"
      },
      {
        "title": "20 - Night 927 - 928",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_20_anonymous.ogg"
      },
      {
        "title": "21 - Night 929 - 930",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_21_anonymous.ogg"
      },
      {
        "title": "22 - Night 931 - 932",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_22_anonymous.ogg"
      },
      {
        "title": "23 - Night 933 - 934",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_23_anonymous.ogg"
      },
      {
        "title": "24 - Night 935 - 936",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_24_anonymous.ogg"
      },
      {
        "title": "25 - Night 937 - 938",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_25_anonymous.ogg"
      },
      {
        "title": "26 - Night 939 - 940",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_26_anonymous.ogg"
      },
      {
        "title": "27 - Night 941 - 942",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_27_anonymous.ogg"
      },
      {
        "title": "28 - Night 943 - 944",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_28_anonymous.ogg"
      },
      {
        "title": "29 - Night 945 - 946",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_29_anonymous.ogg"
      },
      {
        "title": "30 - Night 947 - 948",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_30_anonymous.ogg"
      },
      {
        "title": "31 - Night 949 - 950",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_31_anonymous.ogg"
      },
      {
        "title": "32 - Night 951 - 952",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_32_anonymous.ogg"
      },
      {
        "title": "33 - Night 953 - 954",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_33_anonymous.ogg"
      },
      {
        "title": "34 - Night 955 - 956",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_34_anonymous.ogg"
      },
      {
        "title": "35 - Night 957 - 958",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_35_anonymous.ogg"
      },
      {
        "title": "36 - Night 959 - 960",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_36_anonymous.ogg"
      },
      {
        "title": "37 - Night 961 - 962",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_37_anonymous.ogg"
      },
      {
        "title": "38 - Night 963 - 964",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_38_anonymous.ogg"
      },
      {
        "title": "39 - Night 965 - 966",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_39_anonymous.ogg"
      },
      {
        "title": "40 - Night 967 - 968",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_40_anonymous.ogg"
      },
      {
        "title": "41 - Night 969 - 970",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_41_anonymous.ogg"
      },
      {
        "title": "42 - Night 971 - 972",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_42_anonymous.ogg"
      },
      {
        "title": "43 - Night 973 - 974",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_43_anonymous.ogg"
      },
      {
        "title": "44 - Night 975 - 976",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_44_anonymous.ogg"
      },
      {
        "title": "45 - Night 977",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_45_anonymous.ogg"
      },
      {
        "title": "46 - Night 978",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_46_anonymous.ogg"
      },
      {
        "title": "47 - Night 979 - 980",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_47_anonymous.ogg"
      },
      {
        "title": "48 - Night 981 - 982",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_48_anonymous.ogg"
      },
      {
        "title": "49 - Night 983 - 984",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_49_anonymous.ogg"
      },
      {
        "title": "50 - Night 985 - 986",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_50_anonymous.ogg"
      },
      {
        "title": "51 - Night 987 - 988",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_51_anonymous.ogg"
      },
      {
        "title": "52 - Night 989",
        "url": "https://dn601706.us.archive.org/0/items/thousand_nights_volume_09_1901_librivox/arabiannightsvolume9_52_anonymous.ogg"
      },
      {
        "title": "01 - Night 990",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_01_anonymous.ogg"
      },
      {
        "title": "02 - Night 991",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_02_anonymous.ogg"
      },
      {
        "title": "03 - Night 992",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_03_anonymous.ogg"
      },
      {
        "title": "04 - Night 993",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_04_anonymous.ogg"
      },
      {
        "title": "05 - Night 994",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_05_anonymous.ogg"
      },
      {
        "title": "06 - Night 995",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_06_anonymous.ogg"
      },
      {
        "title": "07 - Night 996",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_07_anonymous.ogg"
      },
      {
        "title": "08 - Night 997",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_08_anonymous.ogg"
      },
      {
        "title": "09 - Night 998",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_09_anonymous.ogg"
      },
      {
        "title": "10 - Night 999",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_10_anonymous.ogg"
      },
      {
        "title": "11 - Night 1000",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_11_anonymous.ogg"
      },
      {
        "title": "12 - Night 1001",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_12_anonymous.ogg"
      },
      {
        "title": "13 - Conclusion",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_13_anonymous.ogg"
      },
      {
        "title": "14 - Terminal Essay - Preliminary",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_14_anonymous.ogg"
      },
      {
        "title": "15 - The Origin of the Nights - A - The Birth Place",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_15_anonymous.ogg"
      },
      {
        "title": "16 - The Origin of the Nights - B - The Date",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_16_anonymous.ogg"
      },
      {
        "title": "17 - The Origin of the Nights - C",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_17_anonymous.ogg"
      },
      {
        "title": "18 - The Nights in Europe",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_18_anonymous.ogg"
      },
      {
        "title": "19 - The Matter of the Nights, part 1",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_19_anonymous.ogg"
      },
      {
        "title": "20 - The Matter of the Nights, part 2",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_20_anonymous.ogg"
      },
      {
        "title": "21 - The Matter of the Nights, part 3",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_21_anonymous.ogg"
      },
      {
        "title": "22 - The Manner of the Nights",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_22_anonymous.ogg"
      },
      {
        "title": "23 - Social Condition - A - Al-Islam",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_23_anonymous.ogg"
      },
      {
        "title": "24 - Social Condition - B - Woman",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_24_anonymous.ogg"
      },
      {
        "title": "25 - Social Condition - C - Pornography",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_25_anonymous.ogg"
      },
      {
        "title": "26 - Social Condition - D - Pederasty, part 1",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_26_anonymous.ogg"
      },
      {
        "title": "27 - Social Condition - D - Pederasty, part 2",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_27_anonymous.ogg"
      },
      {
        "title": "28 - Social Condition - D - Pederasty, part 3",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_28_anonymous.ogg"
      },
      {
        "title": "29 - On the Prose-Rhyme and the Poetry of the Nights - A - The Saj'a",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_29_anonymous.ogg"
      },
      {
        "title": "30 - On the Prose-Rhyme and the Poetry of the Nights - B - The Verse, part 1",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_30_anonymous.ogg"
      },
      {
        "title": "31 - On the Prose-Rhyme and the Poetry of the Nights - B - The Verse, part 2",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_31_anonymous.ogg"
      },
      {
        "title": "32 - On the Prose-Rhyme and the Poetry of the Nights - B - The Verse, part 3",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_32_anonymous.ogg"
      },
      {
        "title": "33 - L'Envoy",
        "url": "https://dn601304.us.archive.org/0/items/arabiannights10_1907_librivox/arabiannightsvolume10_33_anonymous.ogg"
      }
    ]
  },
  {
    "id": "A_Christmas_Carol",
    "title": "A Christmas Carol",
    "author": "Charles Dickens",
    "reader": "LibriVox Volunteers",
    "runtime": "3:14:29",
    "server": "dn801306.us.archive.org",
    "cover": "#5A5546",
    "chapters": [
      {
        "title": "Preface and Stave 1",
        "url": "https://dn801306.us.archive.org/0/items/A_Christmas_Carol/A_Christmas_Carol_Preface_and_Stave_1_Dickens.ogg"
      },
      {
        "title": "Stave 2",
        "url": "https://dn801306.us.archive.org/0/items/A_Christmas_Carol/A_Christmas_Carol_Stave_2_Dickens.ogg"
      },
      {
        "title": "Stave 3",
        "url": "https://dn801306.us.archive.org/0/items/A_Christmas_Carol/A_Christmas_Carol_Stave_3_Dickens.ogg"
      },
      {
        "title": "Stave 4",
        "url": "https://dn801306.us.archive.org/0/items/A_Christmas_Carol/A_Christmas_Carol_Stave_4_Dickens.ogg"
      },
      {
        "title": "Stave 5",
        "url": "https://dn801306.us.archive.org/0/items/A_Christmas_Carol/A_Christmas_Carol_Stave_5_Dickens.ogg"
      }
    ]
  },
  {
    "id": "collected_lovecraft_0810_librivox",
    "title": "The Collected Public Domain Works of H. P. Lovecraft",
    "author": "H. P. Lovecraft",
    "reader": "LibriVox Volunteers",
    "runtime": "7:39:39",
    "server": "dn601701.us.archive.org",
    "cover": "#57554D",
    "chapters": [
      {
        "title": "The Alchemist",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/alchemist_lovecraft_kw.ogg"
      },
      {
        "title": "The Beast In The Cave",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/beast_in_the_cave_lovecraft_sc.ogg"
      },
      {
        "title": "Beyond the Wall of Sleep",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/beyond_the_wall_of_sleep_lovecraft_dw.ogg"
      },
      {
        "title": "The Cats of Ulthar",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/cats_of_ulthar_lovecraft_jp.ogg"
      },
      {
        "title": "Celephais",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/celephais_lovecraft_gsf.ogg"
      },
      {
        "title": "The Crawling Chaos",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/crawling_chaos_lovecraft_sj.ogg"
      },
      {
        "title": "Dagon",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/dagon_lovecraft_mras.ogg"
      },
      {
        "title": "The Doom That Came to Sarnath",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/doom_that_came_to_sarnath_lovecraft_mb.ogg"
      },
      {
        "title": "Ex Oblivione",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/exoblivione_lovecraft_jp.ogg"
      },
      {
        "title": "Facts Concerning the Late Arthur Jermyn and His Family",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/facts_concerning_the_late_arthur_jermyn_and_his_family_lovecraft_vh.ogg"
      },
      {
        "title": "Herbert West: Reanimator - part A",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/herbert_west_reanimator_A_lovecraft_mb.ogg"
      },
      {
        "title": "Herbert West: Reanimator - part B",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/herbert_west_reanimator_B_lovecraft_mb.ogg"
      },
      {
        "title": "Memory",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/memory_lovecraft_vu_.ogg"
      },
      {
        "title": "The Music of Erich Zann",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/music_of_erich_zann_lovecraft_ch.ogg"
      },
      {
        "title": "The Nameless City",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/nameless_city_lovecraft_sc.ogg"
      },
      {
        "title": "Nyarlathotep",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/nyarlathotep_lovecraft_dh.ogg"
      },
      {
        "title": "The Picture in the House",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/picture_in_the_house_lovecraft_sz.ogg"
      },
      {
        "title": "Polaris",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/polaris_lovecraft_jp.ogg"
      },
      {
        "title": "A Reminiscence Of Dr. Samuel Johnson",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/reminiscence_of_dr_samuel_johnson_lovecraft_ch.ogg"
      },
      {
        "title": "The Statement of Randolph Carter",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/statement_of_randolph_carter_lovecraft_jc.ogg"
      },
      {
        "title": "The Street",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/street_lovecraft_sj.ogg"
      },
      {
        "title": "The Terrible Old Man",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/terrible_old_man_lovecraft_kw.ogg"
      },
      {
        "title": "The Tomb",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/tomb_lovecraft_jp.ogg"
      },
      {
        "title": "The Tree",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/tree_lovecraft_mras.ogg"
      },
      {
        "title": "The White Ship",
        "url": "https://dn601701.us.archive.org/0/items/collected_lovecraft_0810_librivox/white_ship_lovecraft_dw.ogg"
      }
    ]
  },
  {
    "id": "count_monte_cristo_0711_librivox",
    "title": "The Count of Monte Cristo",
    "author": "Alexandre Dumas",
    "reader": "LibriVox Volunteers",
    "runtime": "49:43:15",
    "server": "dn601309.us.archive.org",
    "cover": "#545556",
    "chapters": [
      {
        "title": "001 - Marseilles--The Arrival",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_001_dumas.ogg"
      },
      {
        "title": "002 - Father and Son",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_002_dumas.ogg"
      },
      {
        "title": "003 - The Catalans",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_003_dumas.ogg"
      },
      {
        "title": "004 - Conspiracy",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_004_dumas.ogg"
      },
      {
        "title": "005 - The Marriage-Feast",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_005_dumas.ogg"
      },
      {
        "title": "006 - The Deputy Procureur du Roi",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_006_dumas.ogg"
      },
      {
        "title": "007 - The Examination",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_007_dumas.ogg"
      },
      {
        "title": "008 - The Chateau D'If",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_008_dumas.ogg"
      },
      {
        "title": "009 - The Evening of the Betrothal",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_009_dumas.ogg"
      },
      {
        "title": "010 - The King's Closet at the Tuileries",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_010_dumas.ogg"
      },
      {
        "title": "011 - The Corsican Ogre",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_011_dumas.ogg"
      },
      {
        "title": "012 - Father and Son",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_012_dumas.ogg"
      },
      {
        "title": "013 - The Hundred Days",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_013_dumas.ogg"
      },
      {
        "title": "014 - The Two Prisoners",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_014_dumas.ogg"
      },
      {
        "title": "015 - Number 34 and Number 27",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_015_dumas.ogg"
      },
      {
        "title": "016 - A Learned Italian",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_016_dumas.ogg"
      },
      {
        "title": "017 - The Abbe's Chamber",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_017_dumas.ogg"
      },
      {
        "title": "018 - The Treasure",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_018_dumas.ogg"
      },
      {
        "title": "019 - The Third Attack",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_019_dumas.ogg"
      },
      {
        "title": "020 - The Cemetary of Chateau D'If",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_020_dumas.ogg"
      },
      {
        "title": "021 - The Island of Tiboulen",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_021_dumas.ogg"
      },
      {
        "title": "022 - The Smugglers",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_022_dumas.ogg"
      },
      {
        "title": "023 - The Island of Monte Cristo",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_023_dumas.ogg"
      },
      {
        "title": "024 - The Secret Cave",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_024_dumas.ogg"
      },
      {
        "title": "025 - The Unknown",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_025_dumas.ogg"
      },
      {
        "title": "025alt - The Unknown",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_025alt_dumas.ogg"
      },
      {
        "title": "026 - The Pont du Gard Inn",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_026_dumas.ogg"
      },
      {
        "title": "026alt -The Pont du Gard Inn",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_026alt_dumas.ogg"
      },
      {
        "title": "027 - The Story",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_027_dumas.ogg"
      },
      {
        "title": "028: The Prison Register",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_028_dumas.ogg"
      },
      {
        "title": "029 - The House of Morrel & Son",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_029_dumas.ogg"
      },
      {
        "title": "030 - The Fifth of September",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_030_dumas.ogg"
      },
      {
        "title": "031 - Italy: Sinbad the Sailor",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_031_dumas.ogg"
      },
      {
        "title": "031alt - Italy: Sinbad the Sailor",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_031alt_dumas.ogg"
      },
      {
        "title": "032 - The Waking",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_032_dumas.ogg"
      },
      {
        "title": "032alt - The Waking",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_032alt_dumas.ogg"
      },
      {
        "title": "033 - Roman Bandits",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_033_dumas.ogg"
      },
      {
        "title": "033alt - Roman Bandits",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_033alt_dumas.ogg"
      },
      {
        "title": "034a - The Colosseum",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_034a_dumas.ogg"
      },
      {
        "title": "034b - The Colosseum",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_034b_dumas.ogg"
      },
      {
        "title": "035 - La Mazzolata",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_035_dumas.ogg"
      },
      {
        "title": "036 - The Carnival at Rome",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_036_dumas.ogg"
      },
      {
        "title": "037 - The Catacombs of Saint Sebastian",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_037_dumas.ogg"
      },
      {
        "title": "038 - The Compact",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_038_dumas.ogg"
      },
      {
        "title": "039 - The Guest",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_039_dumas.ogg"
      },
      {
        "title": "040 - The Breakfast",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_040_dumas.ogg"
      },
      {
        "title": "041 - The Presentation",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_041_dumas.ogg"
      },
      {
        "title": "042 - The House at Auteuil",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_042_dumas.ogg"
      },
      {
        "title": "043 - The House at Auteuil",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_043_dumas.ogg"
      },
      {
        "title": "043alt - The House at Auteuil",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_043alt_dumas.ogg"
      },
      {
        "title": "044 - The Vendetta",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_044_dumas.ogg"
      },
      {
        "title": "044alt - The Vendetta",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_044alt_dumas.ogg"
      },
      {
        "title": "045 - The Rain of Blood",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_045_dumas.ogg"
      },
      {
        "title": "045alt - The Rain of Blood",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_045alt_dumas.ogg"
      },
      {
        "title": "046 - Unlimited Credit",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_046_dumas.ogg"
      },
      {
        "title": "047 - The Dappled Greys",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_047_dumas.ogg"
      },
      {
        "title": "048 - The Ideology",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_048_dumas.ogg"
      },
      {
        "title": "049 - Haidee",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_049_dumas.ogg"
      },
      {
        "title": "050 - The Morrel Family",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_050_dumas.ogg"
      },
      {
        "title": "051 - Pyramus and Thisbe",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_051_dumas.ogg"
      },
      {
        "title": "052 - Toxicology",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_052_dumas.ogg"
      },
      {
        "title": "053 - Robert le Diable",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_053_dumas.ogg"
      },
      {
        "title": "054 - A Flurry in Stocks",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_054_dumas.ogg"
      },
      {
        "title": "055 - Major Cavalcanti",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_055_dumas.ogg"
      },
      {
        "title": "056 Andrea Cavalcanti",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_056_dumas.ogg"
      },
      {
        "title": "057 - In the Lucerne Patch",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_057_dumas.ogg"
      },
      {
        "title": "058 - M. Noirtier de Villefort",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_058_dumas.ogg"
      },
      {
        "title": "059 - The Will",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_059_dumas.ogg"
      },
      {
        "title": "060 - The Telegraph",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_060_dumas.ogg"
      },
      {
        "title": "061 - How a Gardener...",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_061_dumas.ogg"
      },
      {
        "title": "062 - Ghosts",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_062_dumas.ogg"
      },
      {
        "title": "063 - The Dinner",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_063_dumas.ogg"
      },
      {
        "title": "064 - The Beggar",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_064_dumas.ogg"
      },
      {
        "title": "065 - A Conjugal Scene",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_065_dumas.ogg"
      },
      {
        "title": "066 - Matrimonial Projects",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_066_dumas.ogg"
      },
      {
        "title": "067 - At the Office of the King's Attorney",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_067_dumas.ogg"
      },
      {
        "title": "068 - A Summer Ball",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_068_dumas.ogg"
      },
      {
        "title": "069 - The Inquiry",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_069_dumas.ogg"
      },
      {
        "title": "070 - The Ball",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_070_dumas.ogg"
      },
      {
        "title": "071 - Bread and Salt",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_071_dumas.ogg"
      },
      {
        "title": "072 - Madame de Saint-Meran",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_072_dumas.ogg"
      },
      {
        "title": "073 - The Promise, part 1",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_073a_dumas.ogg"
      },
      {
        "title": "073 - The Promise, part 2",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_073b_dumas.ogg"
      },
      {
        "title": "074 - The Villefort Family Vault",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_074_dumas.ogg"
      },
      {
        "title": "075 - A Signed Statement",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_075_dumas.ogg"
      },
      {
        "title": "076 - The Progress of Cavalcanti the Younger",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_076_dumas.ogg"
      },
      {
        "title": "077 - Haidee",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_077_dumas.ogg"
      },
      {
        "title": "078 - We Hear from Yanina",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_078_dumas.ogg"
      },
      {
        "title": "079 - The Lemonade",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_079_dumas.ogg"
      },
      {
        "title": "080 - The Accusation",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_080_dumas.ogg"
      },
      {
        "title": "081 - The Room of the Retired Baker",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_081_dumas.ogg"
      },
      {
        "title": "082 - The Burglary",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_082_dumas.ogg"
      },
      {
        "title": "083 - The Hand of God",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_083_dumas.ogg"
      },
      {
        "title": "084 - Beauchamp",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_084_dumas.ogg"
      },
      {
        "title": "085 - The Journey",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_085_dumas.ogg"
      },
      {
        "title": "086 - The Trial",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_086_dumas.ogg"
      },
      {
        "title": "087 - The Challenge",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_087_dumas.ogg"
      },
      {
        "title": "088 - The Insult",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_088_dumas.ogg"
      },
      {
        "title": "089 A Nocturnal Visit",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_089_dumas.ogg"
      },
      {
        "title": "090 - The Meeting",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_090_dumas.ogg"
      },
      {
        "title": "091 - Mother and Son",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_091_dumas.ogg"
      },
      {
        "title": "092 - The Suicide",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_092_dumas.ogg"
      },
      {
        "title": "093 - Valentine",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_093_dumas.ogg"
      },
      {
        "title": "094 - Maximilian's Avowal",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_094_dumas.ogg"
      },
      {
        "title": "094alt - Maximilian's Avowal",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_094alt_dumas.ogg"
      },
      {
        "title": "095 - Father and Daughter",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_095_dumas.ogg"
      },
      {
        "title": "096 - The Contract",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_096_dumas.ogg"
      },
      {
        "title": "097 - The Departure for Belgium",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_097_dumas.ogg"
      },
      {
        "title": "098 - The Bell and Bottle Tavern",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_098_dumas.ogg"
      },
      {
        "title": "099 - The Law",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_099_dumas.ogg"
      },
      {
        "title": "100 - The Apparition",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_100_dumas.ogg"
      },
      {
        "title": "101 - Locusta",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_101_dumas.ogg"
      },
      {
        "title": "102 - Valentine",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_102_dumas.ogg"
      },
      {
        "title": "103 - Maximilian",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_103_dumas.ogg"
      },
      {
        "title": "104 - Danglars Signature",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_104_dumas.ogg"
      },
      {
        "title": "105 - The Cemetery of Pere-la-Chaise",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_105_dumas.ogg"
      },
      {
        "title": "106 - Dividing the Proceeds",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_106_dumas.ogg"
      },
      {
        "title": "107 - The Lions' Den",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_107_dumas.ogg"
      },
      {
        "title": "108 - The Judge",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_108_dumas.ogg"
      },
      {
        "title": "109 - The Assizes",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_109_dumas.ogg"
      },
      {
        "title": "110 - The Indictment",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_110_dumas.ogg"
      },
      {
        "title": "111 - Expiation",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_111_dumas.ogg"
      },
      {
        "title": "112 - The Departure",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_112_dumas.ogg"
      },
      {
        "title": "113 - The Past",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_113_dumas.ogg"
      },
      {
        "title": "114 - Peppino",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_114_dumas.ogg"
      },
      {
        "title": "115 - Luigi Vampa's Bill of Fare",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_115_dumas.ogg"
      },
      {
        "title": "116 - The Pardon",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_116_dumas.ogg"
      },
      {
        "title": "117 - The Fifth of October",
        "url": "https://dn601309.us.archive.org/0/items/count_monte_cristo_0711_librivox/count_of_monte_cristo_117_dumas.ogg"
      }
    ]
  },
  {
    "id": "David_Copperfield_0805_librivox2",
    "title": "David Copperfield",
    "author": "Charles Dickens",
    "reader": "LibriVox Volunteers",
    "runtime": "35:41:10",
    "server": "dn601302.us.archive.org",
    "cover": "#595547",
    "chapters": [
      {
        "title": "00 - Preface by the Author",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_00_dickens.ogg"
      },
      {
        "title": "01 - I Am Born",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_01_dickens.ogg"
      },
      {
        "title": "02 - I Observe",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_02_dickens.ogg"
      },
      {
        "title": "03 - I Have a Change",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_03_dickens.ogg"
      },
      {
        "title": "04 - I Fall Into Disgrace",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_04_dickens.ogg"
      },
      {
        "title": "05 - I Am Sent Away From Hme",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_05_dickens.ogg"
      },
      {
        "title": "06 - I Enlarge My Circle of Acquaintance",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_06_dickens.ogg"
      },
      {
        "title": "07 - My First Half at Salem House",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_07_dickens.ogg"
      },
      {
        "title": "08 - My Holidays, Especially One Happy Afternoon",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_08_dickens.ogg"
      },
      {
        "title": "09 - I Have a Memorable Birthday",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_09_dickens.ogg"
      },
      {
        "title": "10 - I Become Neglected, And Am Provided For",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_10_dickens.ogg"
      },
      {
        "title": "11 - I Begin Life On My Own Account, And Don't Like It",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_11_dickens.ogg"
      },
      {
        "title": "12 - Liking Life On My Own Account No Better, I Form A Great Resolution",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_12_dickens.ogg"
      },
      {
        "title": "13 - The Sequel of My Resolution",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_13_dickens.ogg"
      },
      {
        "title": "14 - My Aunt Makes Up Her Mind About Me",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_14_dickens.ogg"
      },
      {
        "title": "15 - I Make Another Beginning",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_15_dickens.ogg"
      },
      {
        "title": "16 - I am a new boy in more se",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_16_dickens.ogg"
      },
      {
        "title": "17 - Somebody Turns Up",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_17_dickens.ogg"
      },
      {
        "title": "18 - A Retrospect",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_18_dickens.ogg"
      },
      {
        "title": "19 - I Look About Me and Make A Discovery",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_19_dickens.ogg"
      },
      {
        "title": "20 - Steerforth's Home",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_20_dickens.ogg"
      },
      {
        "title": "21 - Little Em'ly",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_21_dickens.ogg"
      },
      {
        "title": "22 - Some Old Scenes And",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_22_dickens.ogg"
      },
      {
        "title": "23 - I Corroborate Mr. Dick, And Choose A Profession",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_23_dickens.ogg"
      },
      {
        "title": "24 - My First Dissipation",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_24_dickens.ogg"
      },
      {
        "title": "25 - Good and Bad Angels",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_25_dickens.ogg"
      },
      {
        "title": "26 - I Fall Into Captivity",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_26_dickens.ogg"
      },
      {
        "title": "27 - Tommy Traddles",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_27_dickens.ogg"
      },
      {
        "title": "28 - Mr. Micawber's Gauntlet",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_28_dickens.ogg"
      },
      {
        "title": "29 - I visit Steerforth at his home, again",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_29_dickens.ogg"
      },
      {
        "title": "30 - A Loss",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_30_dickens.ogg"
      },
      {
        "title": "31 - A Greater Loss",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_31_dickens.ogg"
      },
      {
        "title": "32 - The Beginning of a Long Journey",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_32_dickens.ogg"
      },
      {
        "title": "33 - Blissful",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_33_dickens.ogg"
      },
      {
        "title": "34 - My Aunt Astonishes Me",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_34_dickens.ogg"
      },
      {
        "title": "35 - Depression",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_35_dickens.ogg"
      },
      {
        "title": "36 - Enthusiasm",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_36_dickens.ogg"
      },
      {
        "title": "37 - A Little Cold Water",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_37_dickens.ogg"
      },
      {
        "title": "38 - A Dissolution of Partnership",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_38_dickens.ogg"
      },
      {
        "title": "39 - Wickfield & Heep",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_39_dickens.ogg"
      },
      {
        "title": "40 - The Wanderer",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_40_dickens.ogg"
      },
      {
        "title": "41 - Dora's Aunts",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_41_dickens.ogg"
      },
      {
        "title": "42 - Mischief",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_42_dickens.ogg"
      },
      {
        "title": "43 - Another Retrospect",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_43_dickens.ogg"
      },
      {
        "title": "44 - Our Housekeeping",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_44_dickens.ogg"
      },
      {
        "title": "45 - Mr. Dick Fulfils My Aunt's Predictions",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_45_dickens.ogg"
      },
      {
        "title": "46 - Intelligence",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_46_dickens.ogg"
      },
      {
        "title": "47 - Martha",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_47_dickens.ogg"
      },
      {
        "title": "48 - Domestic",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_48_dickens.ogg"
      },
      {
        "title": "49 - I Am Involved In Mystery",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_49_dickens.ogg"
      },
      {
        "title": "50 - Mr. Peggotty's Dream Comes True",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_50_dickens.ogg"
      },
      {
        "title": "51 - The Beginning of a Longer Journey",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_51_dickens.ogg"
      },
      {
        "title": "52 - I Assist at an Explosion",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_52_dickens.ogg"
      },
      {
        "title": "53 - Another Retrospect",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_53_dickens.ogg"
      },
      {
        "title": "54 - Mr. Micawber's Transactions",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_54_dickens.ogg"
      },
      {
        "title": "55 - Tempest",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_55_dickens.ogg"
      },
      {
        "title": "56 - The New Wound, And The Old",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_56_dickens.ogg"
      },
      {
        "title": "57 - The Emigrants",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_57_dickens.ogg"
      },
      {
        "title": "58 - Absence",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_58_dickens.ogg"
      },
      {
        "title": "59 - Return",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_59_dickens.ogg"
      },
      {
        "title": "60 - Agnes",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_60_dickens.ogg"
      },
      {
        "title": "61 - I Am Shown Two Interesting Penitents",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_61_dickens.ogg"
      },
      {
        "title": "62 - A Light Shines on my Way",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_62_dickens.ogg"
      },
      {
        "title": "63 - A Visitor",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_63_dickens.ogg"
      },
      {
        "title": "64 - A Last Retrospect",
        "url": "https://dn601302.us.archive.org/0/items/David_Copperfield_0805_librivox2/davidcopperfield_64_dickens.ogg"
      }
    ]
  },
  {
    "id": "donquixotel_1_ormsby_1702_librivox",
    "title": "Don Quixote",
    "author": "Miguel de Cervantes",
    "reader": "Expatriate",
    "runtime": "38:32:41",
    "server": "dn801701.us.archive.org",
    "cover": "#56564B",
    "chapters": [
      {
        "title": "01 - Commendatory Verses",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_01_cervantes.ogg"
      },
      {
        "title": "02 - Preface & Dedication",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_02_cervantes.ogg"
      },
      {
        "title": "03 - Vol. 1, Pt. 1, Ch. 01",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_03_cervantes.ogg"
      },
      {
        "title": "04 - Vol. 1, Pt. 1, Ch. 02",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_04_cervantes.ogg"
      },
      {
        "title": "05 - Vol. 1, Pt. 1, Ch. 03",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_05_cervantes.ogg"
      },
      {
        "title": "06 - Vol. 1, Pt. 1, Ch. 04",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_06_cervantes.ogg"
      },
      {
        "title": "07 - Vol. 1, Pt. 1, Ch. 05",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_07_cervantes.ogg"
      },
      {
        "title": "08 - Vol. 1, Pt. 1, Ch. 06",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_08_cervantes.ogg"
      },
      {
        "title": "09 - Vol. 1, Pt. 1, Ch. 07",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_09_cervantes.ogg"
      },
      {
        "title": "10 - Vol. 1, Pt. 1, Ch. 08",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_10_cervantes.ogg"
      },
      {
        "title": "11 - Vol. 1, Pt. 1, Ch. 09",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_11_cervantes.ogg"
      },
      {
        "title": "12 - Vol. 1, Pt. 1, Ch. 10",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_12_cervantes.ogg"
      },
      {
        "title": "13 - Vol. 1, Pt. 1, Ch. 11",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_13_cervantes.ogg"
      },
      {
        "title": "14 - Vol. 1, Pt. 1, Ch. 12",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_14_cervantes.ogg"
      },
      {
        "title": "15 - Vol. 1, Pt. 1, Ch. 13",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_15_cervantes.ogg"
      },
      {
        "title": "16 - Vol. 1, Pt. 1, Ch. 14",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_16_cervantes.ogg"
      },
      {
        "title": "17 - Vol. 1, Pt. 1, Ch. 15",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_17_cervantes.ogg"
      },
      {
        "title": "18 - Vol. 1, Pt. 1, Ch. 16",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_18_cervantes.ogg"
      },
      {
        "title": "19 - Vol. 1, Pt. 1, Ch. 17",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_19_cervantes.ogg"
      },
      {
        "title": "20 - Vol. 1, Pt. 1, Ch. 18",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_20_cervantes.ogg"
      },
      {
        "title": "21 - Vol. 1, Pt. 1, Ch. 19",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_21_cervantes.ogg"
      },
      {
        "title": "22 - Vol. 1, Pt. 1, Ch. 20",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_22_cervantes.ogg"
      },
      {
        "title": "23 - Vol. 1, Pt. 1, Ch. 21",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_23_cervantes.ogg"
      },
      {
        "title": "24 - Vol. 1, Pt. 1, Ch. 22",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_24_cervantes.ogg"
      },
      {
        "title": "25 - Vol. 1, Pt. 1, Ch. 23",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_25_cervantes.ogg"
      },
      {
        "title": "26 - Vol. 1, Pt. 1, Ch. 24",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_26_cervantes.ogg"
      },
      {
        "title": "27 - Vol. 1, Pt. 1, Ch. 25",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_27_cervantes.ogg"
      },
      {
        "title": "28 - Vol. 1, Pt. 1, Ch. 26",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_28_cervantes.ogg"
      },
      {
        "title": "29 - Vol. 1, Pt. 1, Ch. 27",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_29_cervantes.ogg"
      },
      {
        "title": "30 - Vol. 1, Pt. 1, Ch. 28",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_30_cervantes.ogg"
      },
      {
        "title": "31 - Vol. 1, Pt. 1, Ch. 29",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_31_cervantes.ogg"
      },
      {
        "title": "32 - Vol. 1, Pt. 1, Ch. 30",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_32_cervantes.ogg"
      },
      {
        "title": "33 - Vol. 1, Pt. 1, Ch. 31",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_33_cervantes.ogg"
      },
      {
        "title": "34 - Vol. 1, Pt. 1, Ch. 32",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_34_cervantes.ogg"
      },
      {
        "title": "35 - Vol. 1, Pt. 1, Ch. 33",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_35_cervantes.ogg"
      },
      {
        "title": "36 - Vol. 1, Pt. 1, Ch. 34",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_36_cervantes.ogg"
      },
      {
        "title": "37 - Vol. 1, Pt. 1, Ch. 35",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_37_cervantes.ogg"
      },
      {
        "title": "38 - Vol. 1, Pt. 1, Ch. 36",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_38_cervantes.ogg"
      },
      {
        "title": "39 - Vol. 1, Pt. 1, Ch. 37",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_39_cervantes.ogg"
      },
      {
        "title": "40 - Vol. 1, Pt. 1, Ch. 38",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_40_cervantes.ogg"
      },
      {
        "title": "41 - Vol. 1, Pt. 1, Ch. 39",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_41_cervantes.ogg"
      },
      {
        "title": "42 - Vol. 1, Pt. 1, Ch. 40",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_42_cervantes.ogg"
      },
      {
        "title": "43 - Vol. 1, Pt. 1, Ch. 41",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_43_cervantes.ogg"
      },
      {
        "title": "44 - Vol. 1, Pt. 1, Ch. 42",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_44_cervantes.ogg"
      },
      {
        "title": "45 - Vol. 1, Pt. 1, Ch. 43",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_45_cervantes.ogg"
      },
      {
        "title": "46 - Vol. 1, Pt. 1, Ch. 44",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_46_cervantes.ogg"
      },
      {
        "title": "47 - Vol. 1, Pt. 1, Ch. 45",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_47_cervantes.ogg"
      },
      {
        "title": "48 - Vol. 1, Pt. 1, Ch. 46",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_48_cervantes.ogg"
      },
      {
        "title": "49 - Vol. 1, Pt. 1, Ch. 47",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_49_cervantes.ogg"
      },
      {
        "title": "50 - Vol. 1, Pt. 1, Ch. 48",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_50_cervantes.ogg"
      },
      {
        "title": "51 - Vol. 1, Pt. 1, Ch. 49",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_51_cervantes.ogg"
      },
      {
        "title": "52 - Vol. 1, Pt. 1, Ch. 50",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_52_cervantes.ogg"
      },
      {
        "title": "53 - Vol. 1, Pt. 1, Ch. 51",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_53_cervantes.ogg"
      },
      {
        "title": "54 - Vol. 1, Pt. 1, Ch. 52",
        "url": "https://dn801701.us.archive.org/0/items/donquixotel_1_ormsby_1702_librivox/donquixotevol1ormsby_54_cervantes.ogg"
      },
      {
        "title": "00 - Author's Preface",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_00_cervantes.ogg"
      },
      {
        "title": "01 - Vol. 2, Pt. 2, Ch. 01",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_01_cervantes.ogg"
      },
      {
        "title": "02 - Vol. 2, Pt. 2, Ch. 02",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_02_cervantes.ogg"
      },
      {
        "title": "03 - Vol. 2, Pt. 2, Ch. 03",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_03_cervantes.ogg"
      },
      {
        "title": "04 - Vol. 2, Pt. 2, Ch. 04",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_04_cervantes.ogg"
      },
      {
        "title": "05 - Vol. 2, Pt. 2, Ch. 05",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_05_cervantes.ogg"
      },
      {
        "title": "06 - Vol. 2, Pt. 2, Ch. 06",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_06_cervantes.ogg"
      },
      {
        "title": "07 - Vol. 2, Pt. 2, Ch. 07",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_07_cervantes.ogg"
      },
      {
        "title": "08 - Vol. 2, Pt. 2, Ch. 08",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_08_cervantes.ogg"
      },
      {
        "title": "09 - Vol. 2, Pt. 2, Ch. 09",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_09_cervantes.ogg"
      },
      {
        "title": "10 - Vol. 2, Pt. 2, Ch. 10",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_10_cervantes.ogg"
      },
      {
        "title": "11 - Vol. 2, Pt. 2, Ch. 11",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_11_cervantes.ogg"
      },
      {
        "title": "12 - Vol. 2, Pt. 2, Ch. 12",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_12_cervantes.ogg"
      },
      {
        "title": "13 - Vol. 2, Pt. 2, Ch. 13",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_13_cervantes.ogg"
      },
      {
        "title": "14 - Vol. 2, Pt. 2, Ch. 14",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_14_cervantes.ogg"
      },
      {
        "title": "15 - Vol. 2, Pt. 2, Ch. 15",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_15_cervantes.ogg"
      },
      {
        "title": "16 - Vol. 2, Pt. 2, Ch. 16",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_16_cervantes.ogg"
      },
      {
        "title": "17 - Vol. 2, Pt. 2, Ch. 17",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_17_cervantes.ogg"
      },
      {
        "title": "18 - Vol. 2, Pt. 2, Ch. 18",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_18_cervantes.ogg"
      },
      {
        "title": "19 - Vol. 2, Pt. 2, Ch. 19",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_19_cervantes.ogg"
      },
      {
        "title": "20 - Vol. 2, Pt. 2, Ch. 20",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_20_cervantes.ogg"
      },
      {
        "title": "21 - Vol. 2, Pt. 2, Ch. 21",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_21_cervantes.ogg"
      },
      {
        "title": "22 - Vol. 2, Pt. 2, Ch. 22",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_22_cervantes.ogg"
      },
      {
        "title": "23 - Vol. 2, Pt. 2, Ch. 23",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_23_cervantes.ogg"
      },
      {
        "title": "24 - Vol. 2, Pt. 2, Ch. 24",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_24_cervantes.ogg"
      },
      {
        "title": "25 - Vol. 2, Pt. 2, Ch. 25",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_25_cervantes.ogg"
      },
      {
        "title": "26 - Vol. 2, Pt. 2, Ch. 26",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_26_cervantes.ogg"
      },
      {
        "title": "27 - Vol. 2, Pt. 2, Ch. 27",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_27_cervantes.ogg"
      },
      {
        "title": "28 - Vol. 2, Pt. 2, Ch. 28",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_28_cervantes.ogg"
      },
      {
        "title": "29 - Vol. 2, Pt. 2, Ch. 29",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_29_cervantes.ogg"
      },
      {
        "title": "30 - Vol. 2, Pt. 2, Ch. 30",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_30_cervantes.ogg"
      },
      {
        "title": "31 - Vol. 2, Pt. 2, Ch. 31",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_31_cervantes.ogg"
      },
      {
        "title": "32 - Vol. 2, Pt. 2, Ch. 32",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_32_cervantes.ogg"
      },
      {
        "title": "33 - Vol. 2, Pt. 2, Ch. 33",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_33_cervantes.ogg"
      },
      {
        "title": "34 - Vol. 2, Pt. 2, Ch. 34",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_34_cervantes.ogg"
      },
      {
        "title": "35 - Vol. 2, Pt. 2, Ch. 35",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_35_cervantes.ogg"
      },
      {
        "title": "36 - Vol. 2, Pt. 2, Ch. 36",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_36_cervantes.ogg"
      },
      {
        "title": "37 - Vol. 2, Pt. 2, Ch. 37",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_37_cervantes.ogg"
      },
      {
        "title": "38 - Vol. 2, Pt. 2, Ch. 38",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_38_cervantes.ogg"
      },
      {
        "title": "39 - Vol. 2, Pt. 2, Ch. 39",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_39_cervantes.ogg"
      },
      {
        "title": "40 - Vol. 2, Pt. 2, Ch. 40",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_40_cervantes.ogg"
      },
      {
        "title": "41 - Vol. 2, Pt. 2, Ch. 41",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_41_cervantes.ogg"
      },
      {
        "title": "42 - Vol. 2, Pt. 2, Ch. 42",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_42_cervantes.ogg"
      },
      {
        "title": "43 - Vol. 2, Pt. 2, Ch. 43",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_43_cervantes.ogg"
      },
      {
        "title": "44 - Vol. 2, Pt. 2, Ch. 44",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_44_cervantes.ogg"
      },
      {
        "title": "45 - Vol. 2, Pt. 2, Ch. 45",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_45_cervantes.ogg"
      },
      {
        "title": "46 - Vol. 2, Pt. 2, Ch. 46",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_46_cervantes.ogg"
      },
      {
        "title": "47 - Vol. 2, Pt. 2, Ch. 47",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_47_cervantes.ogg"
      },
      {
        "title": "48 - Vol. 2, Pt. 2, Ch. 48",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_48_cervantes.ogg"
      },
      {
        "title": "49 - Vol. 2, Pt. 2, Ch. 49",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_49_cervantes.ogg"
      },
      {
        "title": "50 - Vol. 2, Pt. 2, Ch. 50",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_50_cervantes.ogg"
      },
      {
        "title": "51 - Vol. 2, Pt. 2, Ch. 51",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_51_cervantes.ogg"
      },
      {
        "title": "52 - Vol. 2, Pt. 2, Ch. 52",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_52_cervantes.ogg"
      },
      {
        "title": "53 - Vol. 2, Pt. 2, Ch. 53",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_53_cervantes.ogg"
      },
      {
        "title": "54 - Vol. 2, Pt. 2, Ch. 54",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_54_cervantes.ogg"
      },
      {
        "title": "55 - Vol. 2, Pt. 2, Ch. 55",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_55_cervantes.ogg"
      },
      {
        "title": "56 - Vol. 2, Pt. 2, Ch. 56",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_56_cervantes.ogg"
      },
      {
        "title": "57 - Vol. 2, Pt. 2, Ch. 57",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_57_cervantes.ogg"
      },
      {
        "title": "58 - Vol. 2, Pt. 2, Ch. 58",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_58_cervantes.ogg"
      },
      {
        "title": "59 - Vol. 2, Pt. 2, Ch. 59",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_59_cervantes.ogg"
      },
      {
        "title": "60 - Vol. 2, Pt. 2, Ch. 60",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_60_cervantes.ogg"
      },
      {
        "title": "61 - Vol. 2, Pt. 2, Ch. 61",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_61_cervantes.ogg"
      },
      {
        "title": "62 - Vol. 2, Pt. 2, Ch. 62",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_62_cervantes.ogg"
      },
      {
        "title": "63 - Vol. 2, Pt. 2, Ch. 63",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_63_cervantes.ogg"
      },
      {
        "title": "64 - Vol. 2, Pt. 2, Ch. 64",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_64_cervantes.ogg"
      },
      {
        "title": "65 - Vol. 2, Pt. 2, Ch. 65",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_65_cervantes.ogg"
      },
      {
        "title": "66 - Vol. 2, Pt. 2, Ch. 66",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_66_cervantes.ogg"
      },
      {
        "title": "67 - Vol. 2, Pt. 2, Ch. 67",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_67_cervantes.ogg"
      },
      {
        "title": "68 - Vol. 2, Pt. 2, Ch. 68",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_68_cervantes.ogg"
      },
      {
        "title": "69 - Vol. 2, Pt. 2, Ch. 69",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_69_cervantes.ogg"
      },
      {
        "title": "70 - Vol. 2, Pt. 2, Ch. 70",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_70_cervantes.ogg"
      },
      {
        "title": "71 - Vol. 2, Pt. 2, Ch. 71",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_71_cervantes.ogg"
      },
      {
        "title": "72 - Vol. 2, Pt. 2, Ch. 72",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_72_cervantes.ogg"
      },
      {
        "title": "73 - Vol. 2, Pt. 2, Ch. 73",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_73_cervantes.ogg"
      },
      {
        "title": "74 - Vol. 2, Pt. 2, Ch. 74",
        "url": "https://dn601708.us.archive.org/0/items/donquixotevol2_ormsby_1704_librivox/donquixotevol2ormsby_74_cervantes.ogg"
      }
    ]
  },
  {
    "id": "dunwich_horror_1511_librivox",
    "title": "The Dunwich Horror",
    "author": "H. P. Lovecraft",
    "reader": "Mark Nelson",
    "runtime": "1:55:30",
    "server": "dn801308.us.archive.org",
    "cover": "#534040",
    "chapters": [
      {
        "title": "01 - Part 1, Chapters 1 - 4",
        "url": "https://dn801308.us.archive.org/0/items/dunwich_horror_1511_librivox/dunwichhorror_01_lovecraft.ogg"
      },
      {
        "title": "02 - Part 2, Chapters 5 - 7",
        "url": "https://dn801308.us.archive.org/0/items/dunwich_horror_1511_librivox/dunwichhorror_02_lovecraft.ogg"
      },
      {
        "title": "03 - Part 3, Chapters 8 - 10",
        "url": "https://dn801308.us.archive.org/0/items/dunwich_horror_1511_librivox/dunwichhorror_03_lovecraft.ogg"
      }
    ]
  },
  {
    "id": "emma_solo_librivox",
    "title": "Emma",
    "author": "Jane Austen",
    "reader": "Sherry Crowther",
    "runtime": "18:02:30",
    "server": "dn801301.us.archive.org",
    "cover": "#493B31",
    "chapters": [
      {
        "title": "Vol. 1 Ch. 01",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_01_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 02",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_02_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 03",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_03_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 04",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_04_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 05",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_05_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 06",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_06_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 07",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_07_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 08",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_08_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 09",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_09_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 10",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_10_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 11",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_11_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 12",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_12_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 13",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_13_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 14",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_14_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 15",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_15_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 16",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_16_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 17",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_17_austen.ogg"
      },
      {
        "title": "Vol. 1 Ch. 18",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_01_18_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 01",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_01_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 02",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_02_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 03",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_03_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 04",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_04_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 05",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_05_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 06",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_06_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 07",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_07_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 08",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_08_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 09",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_09_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 10",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_10_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 11",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_11_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 12",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_12_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 13",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_13_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 14",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_14_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 15",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_15_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 16",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_16_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 17",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_17_austen.ogg"
      },
      {
        "title": "Vol. 2 Ch. 18",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_02_18_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 01",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_01_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 02",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_02_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 03",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_03_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 04",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_04_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 05",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_05_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 06",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_06_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 07",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_07_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 08",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_08_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 09",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_09_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 10",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_10_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 11",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_11_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 12",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_12_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 13",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_13_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 14",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_14_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 15",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_15_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 16",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_16_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 17",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_17_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 18",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_18_austen.ogg"
      },
      {
        "title": "Vol. 3 Ch. 19",
        "url": "https://dn801301.us.archive.org/0/items/emma_solo_librivox/emma_03_19_austen.ogg"
      }
    ]
  },
  {
    "id": "grimms_english_librivox",
    "title": "Grimms' Fairy Tales",
    "author": "Brothers Grimm",
    "reader": "LibriVox Volunteers",
    "runtime": "10:32:32",
    "server": "dn601305.us.archive.org",
    "cover": "#555354",
    "chapters": [
      {
        "title": "01 - The Golden Bird",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_01_goldenbird.ogg"
      },
      {
        "title": "02 - Hans in Luck",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_02_hans_in_luck.ogg"
      },
      {
        "title": "03 - Jorinda and Jorindel",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_03_jorindajorindel.ogg"
      },
      {
        "title": "04 - The Travelling Musicians",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_04_travellingmusicians.ogg"
      },
      {
        "title": "05 - Old Sultan",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_05_oldsultan.ogg"
      },
      {
        "title": "06 - The Straw, the Coal, and the Bean",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_06_thestraw.ogg"
      },
      {
        "title": "07 - Briar Rose",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_07_briarrose.ogg"
      },
      {
        "title": "08 - The Dog and the Sparrow",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_08_dogandsparrow.ogg"
      },
      {
        "title": "09 - The Twelve Dancing Princesses",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_09_twelveprincesses.ogg"
      },
      {
        "title": "10 - The Fisherman and his Wife",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_10_fishermanandwife.ogg"
      },
      {
        "title": "11 - The Willow-Wren and the Bear",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_11_willowwrenbear.ogg"
      },
      {
        "title": "12 - The Frog Prince",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_12_frogprince.ogg"
      },
      {
        "title": "13 - The Cat and Mouse in Partnership",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_13_catmousepartnership.ogg"
      },
      {
        "title": "14 - The Goose Girl",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_14_goosegirl.ogg"
      },
      {
        "title": "15 - The Adventures of Chanticleer and Partlet",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_15_chanticleer_and_partlet.ogg"
      },
      {
        "title": "16 - Rapunzel",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_16_rapunzel.ogg"
      },
      {
        "title": "17 - Fundevogel",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_17_fundevogel.ogg"
      },
      {
        "title": "18 - The Valiant Little Tailor",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_18_valianttailor.ogg"
      },
      {
        "title": "19 - Hansel and Gretel",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_19_hanselgretel.ogg"
      },
      {
        "title": "20 - The Mouse, The Bird, and The Sausage",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_20_mousebirdsausage.ogg"
      },
      {
        "title": "21 - Mother Holle",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_21_motherholle.ogg"
      },
      {
        "title": "22 - Little Red-Cap",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_22_littleredcap.ogg"
      },
      {
        "title": "23 - The Robber Bridegroom",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_23_robberbridegroom.ogg"
      },
      {
        "title": "24 - Tom Thumb",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_24_tom_thumb.ogg"
      },
      {
        "title": "25 - Rumpelstiltskin",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_25_rumpelstiltskin.ogg"
      },
      {
        "title": "26 - Clever Gretel",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_26_clevergretel.ogg"
      },
      {
        "title": "27 - The Old Man and His Grandson",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_27_oldmanandgrandson.ogg"
      },
      {
        "title": "28 - The Little Peasant",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_28_littlepeasant.ogg"
      },
      {
        "title": "29 - Frederick and Catherine",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_29_frederickandcatherine.ogg"
      },
      {
        "title": "30 - Sweetheart Roland",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_30_sweetheartroland.ogg"
      },
      {
        "title": "31 - Snowdrop",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_31_snowdrop.ogg"
      },
      {
        "title": "32 - The Pink",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_32_thepink.ogg"
      },
      {
        "title": "33 - Clever Elsie",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_33_cleverelsie.ogg"
      },
      {
        "title": "34 - The Miser in the Bush",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_34_miserinbush.ogg"
      },
      {
        "title": "35 - Ashputtel",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_35_ashputtel.ogg"
      },
      {
        "title": "36 - The White Snake",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_36_whitesnake.ogg"
      },
      {
        "title": "37 - The Wolf and the Seven Little Kids",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_37_wolfkids.ogg"
      },
      {
        "title": "38 - The Queen Bee",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_38_queenbee.ogg"
      },
      {
        "title": "39 - The Elves and the Shoemaker",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_39_theelves.ogg"
      },
      {
        "title": "40 - The Juniper Tree",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_40_junipertree.ogg"
      },
      {
        "title": "41 - The Turnip",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_41_turnip.ogg"
      },
      {
        "title": "42 - Clever Hans",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_42_cleverhans.ogg"
      },
      {
        "title": "43 - The Three Languages",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_43_thethreelanguages.ogg"
      },
      {
        "title": "44 - The Fox and The Cat",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_44_foxcat.ogg"
      },
      {
        "title": "45 - The Four Clever Brothers",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_45_fourcleverbrothers.ogg"
      },
      {
        "title": "46 - Lily and The Lion",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_46_lilyandthelion.ogg"
      },
      {
        "title": "47 - The Fox and the Horse",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_47_foxhorse.ogg"
      },
      {
        "title": "48 - The Blue Light",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_48_bluelight.ogg"
      },
      {
        "title": "49 - The Raven",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_49_theraven.ogg"
      },
      {
        "title": "50 - The Golden Goose",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_50_goldengoose.ogg"
      },
      {
        "title": "51 - The Water of Life",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_51_the_water_of_life.ogg"
      },
      {
        "title": "52 - The Twelve Huntsmen",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_52_twelvehuntsmen.ogg"
      },
      {
        "title": "53 - The King of The Golden Mountain",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_53_goldenmountain.ogg"
      },
      {
        "title": "54 - Doctor Knowall",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_54_drKnowall.ogg"
      },
      {
        "title": "55 - The Seven Ravens",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_55_sevenravens.ogg"
      },
      {
        "title": "56 - The Wedding of Mrs Fox",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_56_theweddingofmrsfox.ogg"
      },
      {
        "title": "57 - The Salad",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_57_the_salad.ogg"
      },
      {
        "title": "58 - The Story of The Youth...",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_58_youthfear.ogg"
      },
      {
        "title": "59 - King Grisly-Beard",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_59_king_grisly_beard.ogg"
      },
      {
        "title": "60 - Iron Hans",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_60_ironhans.ogg"
      },
      {
        "title": "61 - Cat-skin",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_61_catskin.ogg"
      },
      {
        "title": "62 - Snow White and Rose Red",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_62_snowwhiterosered.ogg"
      },
      {
        "title": "63 - Appendix - About the Brothers Grimm",
        "url": "https://dn601305.us.archive.org/0/items/grimms_english_librivox/grimm_63_appendix.ogg"
      }
    ]
  },
  {
    "id": "heart_of_darkness",
    "title": "Heart of Darkness",
    "author": "Joseph Conrad",
    "reader": "Kristin Luoma",
    "runtime": "4:10:12",
    "server": "dn801706.us.archive.org",
    "cover": "#60534A",
    "chapters": [
      {
        "title": "Chapter 1 Part 1",
        "url": "https://dn801706.us.archive.org/0/items/heart_of_darkness/heart_of_darkness_1a_conrad.ogg"
      },
      {
        "title": "Chapter 1 Part 2",
        "url": "https://dn801706.us.archive.org/0/items/heart_of_darkness/heart_of_darkness_1b_conrad.ogg"
      },
      {
        "title": "Chapter 2 Part 1",
        "url": "https://dn801706.us.archive.org/0/items/heart_of_darkness/heart_of_darkness_2a_conrad.ogg"
      },
      {
        "title": "Chapter 2 Part 2",
        "url": "https://dn801706.us.archive.org/0/items/heart_of_darkness/heart_of_darkness_2b_conrad.ogg"
      },
      {
        "title": "Chapter 3 Part 1",
        "url": "https://dn801706.us.archive.org/0/items/heart_of_darkness/heart_of_darkness_3a_conrad.ogg"
      },
      {
        "title": "Chapter 3 Part 2",
        "url": "https://dn801706.us.archive.org/0/items/heart_of_darkness/heart_of_darkness_3b_conrad.ogg"
      }
    ]
  },
  {
    "id": "heidi_solo_librivox",
    "title": "Heidi",
    "author": "Johanna Spyri",
    "reader": "Kara Shallenberg",
    "runtime": "9:45:20",
    "server": "dn601309.us.archive.org",
    "cover": "#5B5545",
    "chapters": [
      {
        "title": "Chapter 1 - Up the Mountain to Alm-Uncle",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_01_spyri.ogg"
      },
      {
        "title": "Chapter 2 - At Home with Grandfather",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_02_spyri.ogg"
      },
      {
        "title": "Chapter 3 - Out With The Goats",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_03_spyri.ogg"
      },
      {
        "title": "Chapter 4 - The Visit to Grandmother",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_04_spyri.ogg"
      },
      {
        "title": "Chapter 5 - Two Visits and What Came of Them",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_05_spyri.ogg"
      },
      {
        "title": "Chapter 6 - A New Chapter About New Things",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_06_spyri.ogg"
      },
      {
        "title": "Chapter 7 - Fraulein Rottenmeier Spends an Uncomfortable Day",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_07_spyri.ogg"
      },
      {
        "title": "Chapter 8 - There is Great Commotion in the Large House",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_08_spyri.ogg"
      },
      {
        "title": "Chapter 9 - Herr Sesemann Hears of Things Which are New to Him",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_09_spyri.ogg"
      },
      {
        "title": "Chapter 10 - Another Grandmother",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_10_spyri.ogg"
      },
      {
        "title": "Chapter 11 - Heidi Gains in One Way and Loses in Another",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_11_spyri.ogg"
      },
      {
        "title": "Chapter 12 - A Ghost in the House",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_12_spyri.ogg"
      },
      {
        "title": "Chapter 13 - A Summer Evening on the Mountain",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_13_spyri.ogg"
      },
      {
        "title": "Chapter 14 - Sunday Bells",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_14_spyri.ogg"
      },
      {
        "title": "Chapter 15 - Preparations for a Journey",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_15_spyri.ogg"
      },
      {
        "title": "Chapter 16 - A Visitor",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_16_spyri.ogg"
      },
      {
        "title": "Chapter 17 - A Compensation",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_17_spyri.ogg"
      },
      {
        "title": "Chapter 18 - Winter in Dorfli",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_18_spyri.ogg"
      },
      {
        "title": "Chapter 19 - The Winter Continues",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_19_spyri.ogg"
      },
      {
        "title": "Chapter 20 - News from Distant Friends",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_20_spyri.ogg"
      },
      {
        "title": "Chapter 21 - How Life Went on at Grandfather's",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_21_spyri.ogg"
      },
      {
        "title": "Chapter 22 - Something Unexpected Happens",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_22_spyri.ogg"
      },
      {
        "title": "Chapter 23 - Goodbye Til We Meet Again",
        "url": "https://dn601309.us.archive.org/0/items/heidi_solo_librivox/heidi_23_spyri.ogg"
      }
    ]
  },
  {
    "id": "houseofthedead_1311_librivox",
    "title": "The House of the Dead",
    "author": "Fyodor Dostoevsky",
    "reader": "Expatriate",
    "runtime": "11:30:35",
    "server": "dn801307.us.archive.org",
    "cover": "#5E534C",
    "chapters": [
      {
        "title": "01 - Pt. 1, Ch. 01",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_01_dostoyevsky.ogg"
      },
      {
        "title": "02 - Pt. 1, Ch. 02",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_02_dostoyevsky.ogg"
      },
      {
        "title": "03 - Pt. 1, Ch. 03",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_03_dostoyevsky.ogg"
      },
      {
        "title": "04 - Pt. 1, Ch. 04",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_04_dostoyevsky.ogg"
      },
      {
        "title": "05 - Pt. 1, Ch. 05",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_05_dostoyevsky.ogg"
      },
      {
        "title": "06 - Pt. 1, Ch. 06",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_06_dostoyevsky.ogg"
      },
      {
        "title": "07 - Pt. 1, Ch. 07",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_07_dostoyevsky.ogg"
      },
      {
        "title": "08 - Pt. 1, Ch. 08",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_08_dostoyevsky.ogg"
      },
      {
        "title": "09 - Pt. 1, Ch. 09",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_09_dostoyevsky.ogg"
      },
      {
        "title": "10 - Pt. 1, Ch. 10",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_10_dostoyevsky.ogg"
      },
      {
        "title": "11 - Pt. 1, Ch. 11",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_11_dostoyevsky.ogg"
      },
      {
        "title": "12 - Pt. 1, Ch. 12",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_12_dostoyevsky.ogg"
      },
      {
        "title": "13 - Pt. 2, Ch. 01",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_13_dostoyevsky.ogg"
      },
      {
        "title": "14 - Pt. 2, Ch. 02",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_14_dostoyevsky.ogg"
      },
      {
        "title": "15 - Pt. 2, Ch. 03",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_15_dostoyevsky.ogg"
      },
      {
        "title": "16 - Pt. 2, Ch. 04",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_16_dostoyevsky.ogg"
      },
      {
        "title": "17 - Pt. 2, Ch. 05",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_17_dostoyevsky.ogg"
      },
      {
        "title": "18 - Pt. 2, Ch. 06",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_18_dostoyevsky.ogg"
      },
      {
        "title": "19 - Pt. 2, Ch. 07",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_19_dostoyevsky.ogg"
      },
      {
        "title": "20 - Pt. 2, Ch. 08",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_20_dostoyevsky.ogg"
      },
      {
        "title": "21 - Pt. 2, Ch. 09",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_21_dostoyevsky.ogg"
      },
      {
        "title": "22 - Pt. 2, Ch. 10",
        "url": "https://dn801307.us.archive.org/0/items/houseofthedead_1311_librivox/houseofthedead_22_dostoyevsky.ogg"
      }
    ]
  },
  {
    "id": "hunchback_notre_dame_mn_libriox",
    "title": "The Hunchback of Notre Dame",
    "author": "Victor Hugo",
    "reader": "Mark Nelson",
    "runtime": "21:50:33",
    "server": "dn601701.us.archive.org",
    "cover": "#5B5449",
    "chapters": [
      {
        "title": "01 - Preface and Book 1: I - The Grand Hall",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_01_hugo.ogg"
      },
      {
        "title": "02 - Book 1: II - Pierre Gringoire",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_02_hugo.ogg"
      },
      {
        "title": "03 - Book 1: III - Monsieur the Cardinal",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_03_hugo.ogg"
      },
      {
        "title": "04 - Book 1: IV - Master Jacques Coppenole",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_04_hugo.ogg"
      },
      {
        "title": "05 - Book 1: V - Quasimodo",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_05_hugo.ogg"
      },
      {
        "title": "06 - Book 1: VI - Esmeralda",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_06_hugo.ogg"
      },
      {
        "title": "07 - Book 2: I - From Charybdis to Scylla",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_07_hugo.ogg"
      },
      {
        "title": "08 - Book 2: II - The Place de Grave",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_08_hugo.ogg"
      },
      {
        "title": "09 - Book 2: III - Kisses for Blows",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_09_hugo.ogg"
      },
      {
        "title": "10 - Book 2: IV - The Inconvenience of Following a Pretty Woman through the Streets in the Evening",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_10_hugo.ogg"
      },
      {
        "title": "11 - Book 2: V - Result of the Dangers",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_11_hugo.ogg"
      },
      {
        "title": "12 - Book 2: VI - The Broken Jug",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_12_hugo.ogg"
      },
      {
        "title": "13 - Book 2: VII - A Bridal Night",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_13_hugo.ogg"
      },
      {
        "title": "14 - Book 3: I - Notre-Dame",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_14_hugo.ogg"
      },
      {
        "title": "15 - Book 3: II - A Bird's-eye View of Paris",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_15_hugo.ogg"
      },
      {
        "title": "16 - Book 4: I - Good Souls",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_16_hugo.ogg"
      },
      {
        "title": "17 - Book 4: II - Claude Frollo",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_17_hugo.ogg"
      },
      {
        "title": "18 - Book 4: III - Immanis Pecoris Custos, Immanior Ipse",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_18_hugo.ogg"
      },
      {
        "title": "19 - Book 4: IV - The Dog and his Master",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_19_hugo.ogg"
      },
      {
        "title": "20 - Book 4: V - More about Claude Frollo",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_20_hugo.ogg"
      },
      {
        "title": "21 - Book 4: VI - Unpopularity",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_21_hugo.ogg"
      },
      {
        "title": "22 - Book 5: I - Abbas Beati Martini",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_22_hugo.ogg"
      },
      {
        "title": "23 - Book 5: II - This will Kill That",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_23_hugo.ogg"
      },
      {
        "title": "24 - Book 6: I - An Impartial Glance at the Ancient Magistracy",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_24_hugo.ogg"
      },
      {
        "title": "25 - Book 6: II - The Rat-Hole",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_25_hugo.ogg"
      },
      {
        "title": "26 - Book 6: III - History of a Leavened Cake of Maize",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_26_hugo.ogg"
      },
      {
        "title": "27 - Book 6: IV - A Tear for a Drop of Water",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_27_hugo.ogg"
      },
      {
        "title": "28 - Book 6: V - End of the Story of the Cake",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_28_hugo.ogg"
      },
      {
        "title": "29 - Book 7: I - The Danger of Confiding One's Secret to a Goat",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_29_hugo.ogg"
      },
      {
        "title": "30 - Book 7: II - A Priest and a Philosopher are two Different Things",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_30_hugo.ogg"
      },
      {
        "title": "31 - Book 7: III - The Bells",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_31_hugo.ogg"
      },
      {
        "title": "32 - Book 7: IV - ~ANArKH~",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_32_hugo.ogg"
      },
      {
        "title": "33 - Book 7: V - The Two Men Clothed in Black",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_33_hugo.ogg"
      },
      {
        "title": "34 - Book 7: VI - The Effect which Seven Oaths in the Open Air can Produce",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_34_hugo.ogg"
      },
      {
        "title": "35 - Book 7: VII - The Mysterious Monk",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_35_hugo.ogg"
      },
      {
        "title": "36 - Book 7: VIII - The Utility of Windows which Open on the River",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_36_hugo.ogg"
      },
      {
        "title": "37 - Book 8: I - The Crown Changed into a Dry Leaf",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_37_hugo.ogg"
      },
      {
        "title": "38 - Book 8: II - Continuation of the Crown which was Changed into a DryLeaf",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_38_hugo.ogg"
      },
      {
        "title": "39 - Book 8: III - End of the Crown which was Changed into a Dry Leaf",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_39_hugo.ogg"
      },
      {
        "title": "40 - Book 8: IV - ~Lasciate Ogni Speranza~ Leave all hope behind, ye who Enter here",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_40_hugo.ogg"
      },
      {
        "title": "41 - Book 8: V - The Mother",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_41_hugo.ogg"
      },
      {
        "title": "42 - Book 8: VI - Three Human Hearts differently Constructed",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_42_hugo.ogg"
      },
      {
        "title": "43 - Book 9: I - Delirium",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_43_hugo.ogg"
      },
      {
        "title": "44 - Book 9: II - Hunchbacked, One Eyed, Lame",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_44_hugo.ogg"
      },
      {
        "title": "45 - Book 9: III - Deaf",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_45_hugo.ogg"
      },
      {
        "title": "46 - Book 9: IV - Earthenware and Crystal",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_46_hugo.ogg"
      },
      {
        "title": "47 - Book 9: V - The Key to the Red Door",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_47_hugo.ogg"
      },
      {
        "title": "48 - Book 9: VI - Continuation of the Key to the Red Door",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_48_hugo.ogg"
      },
      {
        "title": "49 - Book 10: I - Gringoire has Many Good Ideas in Succession. Rue des Bernardins",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_49_hugo.ogg"
      },
      {
        "title": "50 - Book 10: II - Turn Vagabond",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_50_hugo.ogg"
      },
      {
        "title": "51 - Book 10: III - Long Live Mirth",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_51_hugo.ogg"
      },
      {
        "title": "52 - Book 10: IV - An Awkward Friend",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_52_hugo.ogg"
      },
      {
        "title": "53 - Book 10: V-1 - The Retreat in which Monsieur Louis of France says his Prayers",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_53_hugo.ogg"
      },
      {
        "title": "54 - Book 10: V-2 - The Retreat in which Monsieur Louis of France says his Prayers",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_54_hugo.ogg"
      },
      {
        "title": "55 - Book 10: VI - Little Sword in Pocket",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_55_hugo.ogg"
      },
      {
        "title": "56 - Book 10: VII - Chateaupers to the Rescue",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_56_hugo.ogg"
      },
      {
        "title": "57 - Book 11: I-1 - The Little Shoe",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_57_hugo.ogg"
      },
      {
        "title": "58 - Book 11: I-2 - The Little Shoe",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_58_hugo.ogg"
      },
      {
        "title": "59 - Book 11: II - The Beautiful Creature Clad in White",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_59_hugo.ogg"
      },
      {
        "title": "60 - Book 11: III - The Marriage of Phoebus",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_60_hugo.ogg"
      },
      {
        "title": "61 - Book 11: IV - The Marriage of Quasimodo",
        "url": "https://dn601701.us.archive.org/0/items/hunchback_notre_dame_mn_libriox/hunchbackofnotredame_61_hugo.ogg"
      }
    ]
  },
  {
    "id": "wealth_nations01_se",
    "title": "An Inquiry into the Nature and Causes of the Wealth of Nations",
    "author": "Adam Smith",
    "reader": "Stephen Escalera",
    "runtime": "36:33:54",
    "server": "dn801308.us.archive.org",
    "cover": "#5E5541",
    "chapters": [
      {
        "title": "00 - Introduction and Plan of the Work, Book 1",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_00_smith.ogg"
      },
      {
        "title": "01 - Ch. 01 - The Division of Labour",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_01_smith.ogg"
      },
      {
        "title": "02 - Ch. 02 - Of the Principle That Gives Occasion of Division of Labour",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_02_smith.ogg"
      },
      {
        "title": "03 - Ch. 03, That The Division Of Labour Is Limited By The Extent Of The Market",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_03_smith.ogg"
      },
      {
        "title": "04 - Ch 04 - Of the Origin and Use of Money",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_04_smith.ogg"
      },
      {
        "title": "05 - Ch. 05 - Of the Real and Nominal Price of Commodities, or of Their Price in Labour, and Their Price in Money (part 1)",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_05_smith.ogg"
      },
      {
        "title": "06 - Ch 05 - Of The Real And Nominal Price Of Commodities, Or Of Their Price In Labour, And Their Price In Money (part 2)",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_06_smith.ogg"
      },
      {
        "title": "07 - Ch. 06 - Of The Component Part Of The Price Of Commodities",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_07_smith.ogg"
      },
      {
        "title": "08 - Ch. 07 - Of The Natural And Market Price Of Commodities",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_08_smith.ogg"
      },
      {
        "title": "09 - Ch. 08 - Of the Wages of Labour, part 1",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_09_smith.ogg"
      },
      {
        "title": "10 - Ch. 08 - Of the Wages of Labour, part 2",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_10_smith.ogg"
      },
      {
        "title": "11 - Ch. 09 - Of the Profits of Stock",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_11_smith.ogg"
      },
      {
        "title": "12 - Ch 10 - Of Wages and Profit in the Different Employments of Labour and Stock, part 1",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_12_smith.ogg"
      },
      {
        "title": "13 - Ch 10 - Of Wages And Profit In The Different Employments Of Labour And Stock, part 2",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_13_smith.ogg"
      },
      {
        "title": "14 - Ch 10, Of Wages And Profit In The Different Employments Of Labour And Stock, part 3",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_14_smith.ogg"
      },
      {
        "title": "15 - Ch 10, Of Wages And Profit In The Different Employments Of Labour And Stock, part 4",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_15_smith.ogg"
      },
      {
        "title": "16 - Ch. 10 - Of Wages and Profit in the Different Employments of Labour and Stock, part 5",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_16_smith.ogg"
      },
      {
        "title": "17 - Ch. 11 - Of the Rent of Land, part 1",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_17_smith.ogg"
      },
      {
        "title": "18 - Ch. 11 - Of the Rent of Land, part 2",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_18_smith.ogg"
      },
      {
        "title": "19 - Ch. 11 - Of the Rent of Land, part 3",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_19_smith.ogg"
      },
      {
        "title": "20 - Ch. 11, Of the Rent of Land, part 4",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_20_smith.ogg"
      },
      {
        "title": "21 - Ch.11, Of the Rent of Land, part 05",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_21_smith.ogg"
      },
      {
        "title": "22 - Ch. 11, Of the Rent of Land, part 06",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_22_smith.ogg"
      },
      {
        "title": "23 - Ch. 11, Of the Rent of Land, part 7",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_23_smith.ogg"
      },
      {
        "title": "24 - Ch. 11, Of the Rent of Land, part 08",
        "url": "https://dn801308.us.archive.org/0/items/wealth_nations01_se/wealthofnations_24_smith.ogg"
      },
      {
        "title": "01 - Introduction & Ch. 1 - Of the Division of Stock",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations02_01_smith.ogg"
      },
      {
        "title": "02 - Ch.2 - Of Money, Considered as a Particular Branch..., part 01",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations02_02_smith.ogg"
      },
      {
        "title": "03 - Ch. 2, Of Money, Considered as a Particular Branch..., part 2",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations02_03_smith.ogg"
      },
      {
        "title": "04 - Ch. 2, Of Money, Considered as a Particular Branch..., part 3",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations02_04_smith.ogg"
      },
      {
        "title": "05 - Ch.3, Of The Accumulation Of Capital..., part 1",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations02_05_smith.ogg"
      },
      {
        "title": "06 - Ch. 3, Of The Accumulation Of Capital..., part 2",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations02_06_smith.ogg"
      },
      {
        "title": "07 - Ch. 4, Of Stock Lent At Interest",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations02_07_smith.ogg"
      },
      {
        "title": "08 - Ch. 5, Of the Different Employments of Capitals",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations02_08_smith.ogg"
      },
      {
        "title": "09 - Bk.3, Ch.1 - Of the Different Progress of Opulence in Different Nations",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations03_01_smith.ogg"
      },
      {
        "title": "10 - Bk.3, Ch.2 - Of the Discouragement of Agriculture...",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations03_02_smith.ogg"
      },
      {
        "title": "11 - Bk.3, Ch.3 - Of the Rise and Progress of Cities and Towns...",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations03_03_smith.ogg"
      },
      {
        "title": "12 - Bk.3, Ch.4 - How the Commerce of Towns Contributed...",
        "url": "https://dn801707.us.archive.org/0/items/wealth_nations02-03_smith_se_librivox/wealthofnations03_04_smith.ogg"
      },
      {
        "title": "01 - Intro & Ch 01, Part A Of the Principle of the Commercial or Mercantile System",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_01_smith.ogg"
      },
      {
        "title": "02 - Ch. 1, part B",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_02_smith.ogg"
      },
      {
        "title": "03 - Ch. 2, Part A - Of Restraints Upon Importation from Foreign Countries...",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_03_smith.ogg"
      },
      {
        "title": "04 - Ch.2, part B, Of Restraints Upon Importation from Foreign Countries...",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_04_smith.ogg"
      },
      {
        "title": "05 - Ch.3, Part A, Of The Extraordinary Restraints Upon The Importation Of Goods...",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_05_smith.ogg"
      },
      {
        "title": "06 - Ch.3, part B, Of The Extraordinary Restraints Upon The Importation Of Goods...",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_06_smith.ogg"
      },
      {
        "title": "07 - Ch.4, Of Drawbacks",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_07_smith.ogg"
      },
      {
        "title": "08 - Ch.5, part A, Of Bounties",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_08_smith.ogg"
      },
      {
        "title": "09 - Ch.5, part B, Of Bounties",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_09_smith.ogg"
      },
      {
        "title": "10 - Ch.5, part C, Of Bounties",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_10_smith.ogg"
      },
      {
        "title": "11 - Ch.5, part D, Of Bounties",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_11_smith.ogg"
      },
      {
        "title": "12 - Ch.6, Of Treaties of Commerce",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_12_smith.ogg"
      },
      {
        "title": "13 - Ch.7, Of Colonies, part A",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_13_smith.ogg"
      },
      {
        "title": "14 - Ch.7, Of Colonies, part B",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_14_smith.ogg"
      },
      {
        "title": "15 - Ch.7, Of Colonies, part C",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_15_smith.ogg"
      },
      {
        "title": "16 - Ch.7, Of Colonies, part D",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_16_smith.ogg"
      },
      {
        "title": "17 - Ch. 7, Of Colonies, part E",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_17_smith.ogg"
      },
      {
        "title": "18 - Ch.7, Of Colonies, part F",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_18_smith.ogg"
      },
      {
        "title": "19 - Ch.7, Of Colonies, Part G",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_19_smith.ogg"
      },
      {
        "title": "20 - Ch. 8, Conclusion of the Mercantile System, part A",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_20_smith.ogg"
      },
      {
        "title": "21 - Ch. 8, Conclusion of the Mercantile System, part B",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_21_smith.ogg"
      },
      {
        "title": "22 - Ch.9, Of the Agricultural Systems...Part A",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_22_smith.ogg"
      },
      {
        "title": "23 - Ch. 9, Of the Agriculture Systems..., part B",
        "url": "https://dn601309.us.archive.org/0/items/wealth_nations04_1001_librivox/wealthofnations4_23_smith.ogg"
      },
      {
        "title": "01 - Ch.1, Of The Expenses Of The Sovereign Or Commonwealth..., part A",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_01_smith.ogg"
      },
      {
        "title": "02 - Ch.1, Of The Expenses Of The Sovereign Or Commonwealth..., part B",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_02_smith.ogg"
      },
      {
        "title": "03 - Ch.1, Of The Expenses Of The Sovereign Or Commonwealth..., part C",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_03_smith.ogg"
      },
      {
        "title": "04 - Ch.1, Of The Expenses Of The Sovereign Or Commonwealth..., part D",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_04_smith.ogg"
      },
      {
        "title": "05 - Ch.1, Of The Expenses Of The Sovereign Or Commonwealth..., part E",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_05_smith.ogg"
      },
      {
        "title": "06 - Ch.1, Of The Expenses Of The Sovereign Or Commonwealth..., part F",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_06_smith.ogg"
      },
      {
        "title": "07 - Ch.1, Of The Expenses Of The Sovereign Or Commonwealth..., part G",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_07_smith.ogg"
      },
      {
        "title": "08 - Ch.1, Of The Expenses Of The Sovereign Or Commonwealth..., part H",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_08_smith.ogg"
      },
      {
        "title": "09 - Ch.2, Of the Sources of the General or Public Revenue of the Society, part A",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_09_smith.ogg"
      },
      {
        "title": "10 - Ch.2, Of the Sources of the General or Public Revenue of the Society, part B",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_10_smith.ogg"
      },
      {
        "title": "11 - Ch.2, Of the Sources of the General or Public Revenue of the Society, part C",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_11_smith.ogg"
      },
      {
        "title": "12 - Ch.2, Of the Sources of the General or Public Revenue of the Society, part D",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_12_smith.ogg"
      },
      {
        "title": "13 - Ch.2, Of the Sources of the General or Public Revenue of the Society, part E",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_13_smith.ogg"
      },
      {
        "title": "14 - Ch.2, Of the Sources of the General or Public Revenue of the Society, part F",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_14_smith.ogg"
      },
      {
        "title": "15 - Ch.2, Of the Sources of the General or Public Revenue of the Society, part G",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_15_smith.ogg"
      },
      {
        "title": "16 - Ch.3, Of Public Debts, part A",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_16_smith.ogg"
      },
      {
        "title": "17 - Ch.3, Of Public Debts, part B",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_17_smith.ogg"
      },
      {
        "title": "18 - Ch.3, Of Public Debts, part C",
        "url": "https://dn601701.us.archive.org/0/items/wealth_of_nations_1104_librivox/wealthofnations5_18_smith.ogg"
      }
    ]
  },
  {
    "id": "invisible_man_librivox",
    "title": "The Invisible Man",
    "author": "H. G. Wells",
    "reader": "Alex Foster",
    "runtime": "4:54:05",
    "server": "dn801303.us.archive.org",
    "cover": "#625347",
    "chapters": [
      {
        "title": "Invisible Man - Chapters 01-02",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_01-02_wells.ogg"
      },
      {
        "title": "Invisible Man - Chapters 03-04",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_03-04_wells-2.ogg"
      },
      {
        "title": "Invisible Man - Chapters 05-07",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_05-07_wells.ogg"
      },
      {
        "title": "Invisible Man - Chapters 08-10",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_08-10_wells.ogg"
      },
      {
        "title": "Invisible Man - Chapters 11-12",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_11-12_wells.ogg"
      },
      {
        "title": "Invisible Man - Chapters 13-14",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_13-14_wells.ogg"
      },
      {
        "title": "Invisible Man - Chapters 15-17",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_15-17_wells.ogg"
      },
      {
        "title": "Invisible Man - Chapters 18-19",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_18-19_wells2.ogg"
      },
      {
        "title": "Invisible Man - Chapter 20",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_20_wells.ogg"
      },
      {
        "title": "Invisible Man - Chapters 21-22",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_21-22_wells2.ogg"
      },
      {
        "title": "Invisible Man - Chapter 23",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_23_wells2.ogg"
      },
      {
        "title": "Invisible Man - Chapters 24-26",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_24-26_wells.ogg"
      },
      {
        "title": "Invisible Man - Chapters 27-28",
        "url": "https://dn801303.us.archive.org/0/items/invisible_man_librivox/invisible_man_27-28_wells.ogg"
      }
    ]
  },
  {
    "id": "journey_centre_earth_1108_librivox",
    "title": "Journey to the Centre of the Earth",
    "author": "Jules Verne",
    "reader": "LibriVox Volunteers",
    "runtime": "10:35:59",
    "server": "dn601709.us.archive.org",
    "cover": "#6D4F49",
    "chapters": [
      {
        "title": "01 - My Uncle makes a great Discovery",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_01_verne.ogg"
      },
      {
        "title": "02 - The Mysterious Parchment",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_02_verne.ogg"
      },
      {
        "title": "03 - An Astounding Discovery",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_03_verne.ogg"
      },
      {
        "title": "04 - We Start on the Journey",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_04_verne.ogg"
      },
      {
        "title": "05 - First Lessons in Climbing",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_05_verne.ogg"
      },
      {
        "title": "06 - Our Voyage to Iceland",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_06_verne.ogg"
      },
      {
        "title": "07 - Conversation and Discovery",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_07_verne.ogg"
      },
      {
        "title": "08 - The Eider-Down Hunter-- Off at Last",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_08_verne.ogg"
      },
      {
        "title": "09 - Our Start - We Meet with Adventures by the Way",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_09_verne.ogg"
      },
      {
        "title": "10 - Traveling in Iceland",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_10_verne.ogg"
      },
      {
        "title": "11 - We Reach Mount Sneffels - The &ldquo;Reykir&rdquo;",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_11_verne.ogg"
      },
      {
        "title": "12 - The Ascent of Mount Sneffels",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_12_verne.ogg"
      },
      {
        "title": "13 - The Shadow of Scartaris",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_13_verne.ogg"
      },
      {
        "title": "14 - The Real Journey Commences",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_14_verne.ogg"
      },
      {
        "title": "15 - We Continue Our Descent",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_15_verne.ogg"
      },
      {
        "title": "16 - The Eastern Tunnel",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_16_verne.ogg"
      },
      {
        "title": "17 - Deeper and Deeper - The Coal Mine",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_17_verne.ogg"
      },
      {
        "title": "18 - The Wrong Road!",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_18_verne.ogg"
      },
      {
        "title": "19 - The Western Gallery - A New Route",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_19_verne.ogg"
      },
      {
        "title": "20 - Water, Where is it? A Bitter Disappointment",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_20_verne.ogg"
      },
      {
        "title": "21 - Under the Ocean",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_21_verne.ogg"
      },
      {
        "title": "22 - Sunday Below Ground",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_22_verne.ogg"
      },
      {
        "title": "23 - Alone",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_23_verne.ogg"
      },
      {
        "title": "24 - Lost!",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_24_verne.ogg"
      },
      {
        "title": "25 - The Whispering Gallery",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_25_verne.ogg"
      },
      {
        "title": "26 - A Rapid Recovery",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_26_verne.ogg"
      },
      {
        "title": "27 - The Central Sea",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_27_verne.ogg"
      },
      {
        "title": "28 - Launching the Raft",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_28_verne.ogg"
      },
      {
        "title": "29 - On the Waters - A Raft Voyage",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_29_verne.ogg"
      },
      {
        "title": "30 - Terrific Saurian Combat",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_30_verne.ogg"
      },
      {
        "title": "31 - The Sea Monster",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_31_verne.ogg"
      },
      {
        "title": "32 - The Battle of the Elements",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_32_verne.ogg"
      },
      {
        "title": "33 - Our Route Reversed",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_33_verne.ogg"
      },
      {
        "title": "34 - A Voyage of Discovery",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_34_verne.ogg"
      },
      {
        "title": "35 - Discovery Upon Discovery",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_35_verne.ogg"
      },
      {
        "title": "36 - What is it?",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_36_verne.ogg"
      },
      {
        "title": "37 - The Mysterious Dagger",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_37_verne.ogg"
      },
      {
        "title": "38 - No Outlet - Blasting the Rock",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_38_verne.ogg"
      },
      {
        "title": "39 - The Explosion and its Results",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_39_verne.ogg"
      },
      {
        "title": "40 - The Ape Gigans",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_40_verne.ogg"
      },
      {
        "title": "41 - Hunger",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_41_verne.ogg"
      },
      {
        "title": "42 - The Volcanic Shaft",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_42_verne.ogg"
      },
      {
        "title": "43 - Daylight at Last",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_43_verne.ogg"
      },
      {
        "title": "44 - The Journey Ended",
        "url": "https://dn601709.us.archive.org/0/items/journey_centre_earth_1108_librivox/journeytothecentreoftheearth_44_verne.ogg"
      }
    ]
  },
  {
    "id": "jungle_book_mh_0808_librivox",
    "title": "The Jungle Book",
    "author": "Rudyard Kipling",
    "reader": "Meredith Hughes",
    "runtime": "5:02:29",
    "server": "dn601705.us.archive.org",
    "cover": "#4D5940",
    "chapters": [
      {
        "title": "01 - Mowgli's Brothers (part 1)",
        "url": "https://dn601705.us.archive.org/0/items/jungle_book_mh_0808_librivox/junglebook_kipling_01.ogg"
      },
      {
        "title": "02 - Mowgli's Brothers (part 2) + Hunting-Song of the Seeonee Pack",
        "url": "https://dn601705.us.archive.org/0/items/jungle_book_mh_0808_librivox/junglebook_kipling_02.ogg"
      },
      {
        "title": "03 - Kaa's Hunting (part 1)",
        "url": "https://dn601705.us.archive.org/0/items/jungle_book_mh_0808_librivox/junglebook_kipling_03.ogg"
      },
      {
        "title": "04 - Kaa's Hunting (part 2) + Road-Song of the Bandar-Log",
        "url": "https://dn601705.us.archive.org/0/items/jungle_book_mh_0808_librivox/junglebook_kipling_04.ogg"
      },
      {
        "title": "05 - Tiger! Tiger! (part 1)",
        "url": "https://dn601705.us.archive.org/0/items/jungle_book_mh_0808_librivox/junglebook_kipling_05.ogg"
      },
      {
        "title": "06 - Tiger! Tiger! (part 2) + Mowgli's Song",
        "url": "https://dn601705.us.archive.org/0/items/jungle_book_mh_0808_librivox/junglebook_kipling_06.ogg"
      },
      {
        "title": "07 - The White Seal (part 1)",
        "url": "https://dn601705.us.archive.org/0/items/jungle_book_mh_0808_librivox/junglebook_kipling_07.ogg"
      },
      {
        "title": "08 - The White Seal (part 2) + Lukannon",
        "url": "https://dn601705.us.archive.org/0/items/jungle_book_mh_0808_librivox/junglebook_kipling_08.ogg"
      },
      {
        "title": "09 - Rikki-Tikki-Tavi + Darzee's Chant",
        "url": "https://dn601705.us.archive.org/0/items/jungle_book_mh_0808_librivox/junglebook_kipling_09.ogg"
      },
      {
        "title": "10 - Toomai of the Elephants + Shiv and the Grasshopper",
        "url": "https://dn601705.us.archive.org/0/items/jungle_book_mh_0808_librivox/junglebook_kipling_10.ogg"
      },
      {
        "title": "11 - Her Majesty's Servants + Parade Song of the Camp Animals",
        "url": "https://dn601705.us.archive.org/0/items/jungle_book_mh_0808_librivox/junglebook_kipling_11.ogg"
      }
    ]
  },
  {
    "id": "kinder_hausmaerchen_1206_librivox",
    "title": "Kinder- und Hausmärchen (1812/15)",
    "author": "Brothers Grimm",
    "reader": "LibriVox Volunteers",
    "runtime": "17:03:55",
    "server": "dn601707.us.archive.org",
    "cover": "#7C4D32",
    "chapters": [
      {
        "title": "01 - Allerlei-Rauh",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_01_allerleirauh_grimm.ogg"
      },
      {
        "title": "02 - Jorinde und Joringel",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_02_jorindejoringel_grimm.ogg"
      },
      {
        "title": "03 - Von den Wichtelmaennern",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_03_wichtelmaenner_grimm.ogg"
      },
      {
        "title": "04 - Hansens Trine",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_04_hansenstrine_grimm.ogg"
      },
      {
        "title": "05 - Herr Korbes",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_05_herrkorbes_grimm.ogg"
      },
      {
        "title": "06 - Die Schwiegermutter",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_06_schwiegermutter_grimm.ogg"
      },
      {
        "title": "07 - Der Froschkoenig oder der Eiserne Heinrich",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_07_froschkoenig_grimm.ogg"
      },
      {
        "title": "08 - Der Wolf und die sieben jungen Geislein",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_08_siebengeislein_grimm.ogg"
      },
      {
        "title": "09 - Strohhalm, Kohle und Bohne auf der Reise",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_09_strohhalmkohlebohne_grimm.ogg"
      },
      {
        "title": "10 - Hurleburlebutz",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_10_hurleburlebutz_grimm.ogg"
      },
      {
        "title": "11 - Das Mordschloss",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_11_mordschloss_grimm.ogg"
      },
      {
        "title": "12 - Frau Holle",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_12_frauholle_grimm.ogg"
      },
      {
        "title": "13 - Von dem Teufel mit drei goldenen Haaren",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_13_teufel3goldenenhaaren_grimm.ogg"
      },
      {
        "title": "14 - Goldkinder",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_14_goldkinder_grimm.ogg"
      },
      {
        "title": "15 - Der Schmidt und der Teufel",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_15_schmidtteufel_grimm.ogg"
      },
      {
        "title": "16 - Rapunzel",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_16_rapunzel_grimm.ogg"
      },
      {
        "title": "17 - Haensel und Gretel",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_17_haenselundgretel_grimm.ogg"
      },
      {
        "title": "18 - Rumpelstilzchen",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_18_rumpelstilzchen_grimm.ogg"
      },
      {
        "title": "19 - Von dem Sommer- und Wintergarten",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_19_sommerwintergarten_grimm.ogg"
      },
      {
        "title": "20 - Maedchen ohne Haende",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_20_maedchenohnehaende_grimm.ogg"
      },
      {
        "title": "21 - Marienkind",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_21_marienkind_grimm.ogg"
      },
      {
        "title": "22 - Von dem boesen Flachspinnen",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_22_boesenflachspinnen_grimm.ogg"
      },
      {
        "title": "23 - Die Hand mit dem Messer",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_23_handmitdemmesser_grimm.ogg"
      },
      {
        "title": "24 - Von dem Tischgen deck dich, dem Goldesel",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_24_tischgendeckdich_grimm.ogg"
      },
      {
        "title": "25 - Prinzessin Maeusehaut",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_25_prinzessinmaeusehaut_grimm.ogg"
      },
      {
        "title": "26 - Von dem Tod des Huehnchens",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_26_toddeshuenchens_grimm.ogg"
      },
      {
        "title": "27 - Hans Dumm",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_27_hansdumm_grimm.ogg"
      },
      {
        "title": "28 - Blaubart",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_28_blaubart_grimm.ogg"
      },
      {
        "title": "29 - Von dem Schneider, der bald reich wurde",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_29_schneiderreichwurde_grimm.ogg"
      },
      {
        "title": "30 - Der Raeuberbraeutigam",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_30_raeuberbraeutigam_grimm.ogg"
      },
      {
        "title": "31 - Koenig Drosselbart",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_31_drosselbart_grimm.ogg"
      },
      {
        "title": "32 - Von Der Nachtigall und der Blindschleiche",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_32_blindschleichenachtigall_grimm.ogg"
      },
      {
        "title": "33 - Katz und Maus in Gesellschaft",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_33_katzmausgesellschaft_grimm.ogg"
      },
      {
        "title": "34 - Herr Fix und Fertig",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_34_fixundfertig_grimm.ogg"
      },
      {
        "title": "35 - Sneewittchen (Schneeweiszchen)",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_35_sneewittchen_grimm.ogg"
      },
      {
        "title": "36 - Die Nelke",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_36_nelke_grimm.ogg"
      },
      {
        "title": "37 - Die Wassernix",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_37_wassernix_grimm.ogg"
      },
      {
        "title": "38 - Der Okerlo",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_38_okerlo_grimm.ogg"
      },
      {
        "title": "39 - Die wunderliche Gasterei",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_39_gasterei_grimm.ogg"
      },
      {
        "title": "40 - Die drei Raben",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_40_dreiraben_grimm.ogg"
      },
      {
        "title": "41 - Von dem gestohlenen Heller",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_41_gestohlenenheller_grimm.ogg"
      },
      {
        "title": "42 - Wie Kinder Schlachtens mit einander gespielt haben",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_42_kinderschlachtens_grimm.ogg"
      },
      {
        "title": "43 - Der Tod und der Gaenshirt",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_43_todundgaenshirt_grimm.ogg"
      },
      {
        "title": "44 - Von den Fischer und siine Fru",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_44_fischerundsinefruu_grimm.ogg"
      },
      {
        "title": "45 - Der gestiefelte Kater",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_45_gestiefeltekater_grimm.ogg"
      },
      {
        "title": "46 - Van den Machandel-Boom",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_46_machandelboom_grimm.ogg"
      },
      {
        "title": "47 - Das Birnli will nit fallen",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_47_birnliwillnitfallen_grimm.ogg"
      },
      {
        "title": "48 - Rothkaeppchen",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_48_rothkaeppchen_grimm.ogg"
      },
      {
        "title": "49 - Der alte Grossvater und der Enkel",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_49_grossvaterundenkel_grimm.ogg"
      },
      {
        "title": "50 - Die weisse Schlange",
        "url": "https://dn601707.us.archive.org/0/items/kinder_hausmaerchen_1206_librivox/kinderundhausmaerchen1_50_weisseschlange_grimm.ogg"
      },
      {
        "title": "01 - Doctor Allwissend",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_01_doctorallwissend_grimm.ogg"
      },
      {
        "title": "02 - Das Todtenhemdchen",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_02_todtenhemdchen_grimm.ogg"
      },
      {
        "title": "03 - Das blaue Licht",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_03_blauelicht_grimm.ogg"
      },
      {
        "title": "04 - Das arme Maedchen",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_04_armesmaedchen_grimm.ogg"
      },
      {
        "title": "05 - Vom suessen Brei",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_05_suesserbrei_grimm.ogg"
      },
      {
        "title": "06 - Der undankbare Sohn",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_06_undankbarersohn_grimm.ogg"
      },
      {
        "title": "07 - Aschenputtel",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_07_aschenputtel_grimm.ogg"
      },
      {
        "title": "08 - Der Fuchs und die Gaense",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_08_fuchsundgaense_grimm.ogg"
      },
      {
        "title": "09 - Der Froschprinz",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_09_froschprinz_grimm.ogg"
      },
      {
        "title": "10 - Laeuschen und Floehchen",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_10_laeuschen_grimm.ogg"
      },
      {
        "title": "11 - Der alte Sultan",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_11_deraltesultan_grimm.ogg"
      },
      {
        "title": "12 - Der Liebste Roland",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_12_derliebsteroland_grimm.ogg"
      },
      {
        "title": "13 - Das Goldei",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_13_goldei_grimm.ogg"
      },
      {
        "title": "14 - Vogel Phoenix",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_14_phoenix_grimm.ogg"
      },
      {
        "title": "15 - Der Faule und der Fleissige",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_15_faulfleissig_grimm.ogg"
      },
      {
        "title": "16 - Die zertanzten Schuhe",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_16_diezertanztenschuhe_grimm.ogg"
      },
      {
        "title": "17 - Die sechs Diener",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_17_sechsdiener_grimm.ogg"
      },
      {
        "title": "18 - Der goldene Schluessel",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_18_goldenerschluessel.ogg"
      },
      {
        "title": "19 - Raethsel-Maerchen",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_19_raethselmaerchen.ogg"
      },
      {
        "title": "20 - Das Dietmarsische Luegen-Maerchen",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_20_dietmarsischeluegenmaerchen.ogg"
      },
      {
        "title": "21 - Von dem Maeuschen, Voegelchen und der Bratwurst",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_21_maeuschenvoegelchenbratwurst_grimm.ogg"
      },
      {
        "title": "22 - Der Teufel und seine Grossmutter",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_22_teufelundgrossmutter_grimm.ogg"
      },
      {
        "title": "23 - Gut Kegel- und Kartenspiel",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_23_gutkegelundkartenspiel_grimm.ogg"
      },
      {
        "title": "24 - Das Lumpengesindel",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_24_lumpengesindel_grimm.ogg"
      },
      {
        "title": "25 - Von einem tapfern Schneider (Version 2)",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_25_schneiderleinversion2_grimm.ogg"
      },
      {
        "title": "26 - Dornroeschen",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_26_dornroeschen_grimm.ogg"
      },
      {
        "title": "27 - Das Maerchen vom Schlauraffenland",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_27_schlauraffenland.ogg"
      },
      {
        "title": "28 - Die heilige Frau Kummerniss",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_28_heiligefraukummerniss.ogg"
      },
      {
        "title": "29 - Die drei Faulen",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_29_dreifaulen.ogg"
      },
      {
        "title": "30 - Von Johannes-Wassersprung und Caspar-Wassersprung",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_30_johannescasparwassersprung_grimm.ogg"
      },
      {
        "title": "31 - Der Herr Gevatter",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_31_herrgevatter_grimm.ogg"
      },
      {
        "title": "32 - Der Gevatter Tod",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_32_gevattertod_grimm.ogg"
      },
      {
        "title": "33 - Des Herrn und des Teufels Gethier",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_33_herrnundteufelsgethier.ogg"
      },
      {
        "title": "34 - Der Hahnenbalken",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_34_hahnenbalken.ogg"
      },
      {
        "title": "35 - Die alte Bettelfrau",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_35_altebettelfrau.ogg"
      },
      {
        "title": "36 - Von einem tapfern Schneider (Version 1)",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_36_tapfernschneider1_grimm.ogg"
      },
      {
        "title": "37 - Der gescheidte Hans (Version 1)",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_37_gescheidtehans1_grimm.ogg"
      },
      {
        "title": "38 - Der gescheidte Hans (Version 2)",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_38_gescheidtehans2_grimm.ogg"
      },
      {
        "title": "39 - Die sechs Schwaene",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_39_sechsschwaene_grimm.ogg"
      },
      {
        "title": "40 - Vom Fundevogel",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_40_fundevogel_grimm.ogg"
      },
      {
        "title": "41 - Die himmlische Hochzeit",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_41_himmlischehochzeit_grimm.ogg"
      },
      {
        "title": "42 - Der Fuchs und das Pferd",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_42_fuchsundpferd_grimm.ogg"
      },
      {
        "title": "43 - Der Sperling und seine vier Kinder",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_43_sperlingvierkinder_grimm.ogg"
      },
      {
        "title": "44 - Von der Serviette, dem Tornister, dem Kanonenhuetlein",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_44_serviette_grimm.ogg"
      },
      {
        "title": "45 - Von der Frau Fuechsin",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_45_fraufuechsin_grimm.ogg"
      },
      {
        "title": "46 - Von dem Dummling, Die weisse Taube",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_46_dummlingweissetaube_grimm.ogg"
      },
      {
        "title": "47 - Von dem Dummling, Die Bienenkoenigin",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_47_dummlingbienenkoenigin_grimm.ogg"
      },
      {
        "title": "48 - Von dem Dummling, Die drei Federn",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_48_dummlingdreifedern_grimm.ogg"
      },
      {
        "title": "49 - Von dem Dummling, Die goldene Gans",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_49_dummlinggoldenegans_grimm.ogg"
      },
      {
        "title": "50 - Der Geist im Glas",
        "url": "https://dn801302.us.archive.org/0/items/kinderundhausmaerchen_vol2_1209_librivox/kinderundhausmaerchen2_50_geistimglas_grimm.ogg"
      },
      {
        "title": "01 - Bruederchen und Schwesterchen",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_01_bruederchenundschwesterchen_grimm.ogg"
      },
      {
        "title": "02 - Die drei Maennlein im Walde",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_02_dreimaennlein_grimm.ogg"
      },
      {
        "title": "03 - Die zwoelf Brueder",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_03_zwoelfbrueder_grimm.ogg"
      },
      {
        "title": "04 - Der Koenig mit dem Loewen",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_04_koenigmitdemloewen_grimm.ogg"
      },
      {
        "title": "05 - Maerchen von der Unke",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_05_maerchenunke_grimm.ogg"
      },
      {
        "title": "06 - Vom Schreiner und Drechsler",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_06_schreinerunddrechsler_grimm.ogg"
      },
      {
        "title": "07 - Die kluge Bauerntochter",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_07_bauerntochter_grimm.ogg"
      },
      {
        "title": "08 - Der Teufel Gruenrock",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_08_teufelgruenrock.ogg"
      },
      {
        "title": "09 - Der Zaunkoenig und der Baer",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_09_zaunkoenigbaer.ogg"
      },
      {
        "title": "10 - Des Schneiders Daumerling Wanderschaft",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_10_schneidersdaumerling_grimm.ogg"
      },
      {
        "title": "11 - Fitchers Vogel",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_11_fitchersvogel_grimm.ogg"
      },
      {
        "title": "12 - Vom goldnen Vogel",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_12_vomgoldnenvogel_grimm.ogg"
      },
      {
        "title": "13 - Die klare Sonne bringt's an den Tag",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_13_sonne_grimm.ogg"
      },
      {
        "title": "14 - Von einem eigensinnigen Kinde",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_14_eigensinnig_grimm.ogg"
      },
      {
        "title": "15 - Vom treuen Gevatter Sperling",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_15_gevattersperling_grimm.ogg"
      },
      {
        "title": "16 - Prinz Schwan",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_16_prinzschwan_grimm.ogg"
      },
      {
        "title": "17 - Die drei Schwestern",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_17_dreischwestern_grimm.ogg"
      },
      {
        "title": "18 - Die Alte im Wald",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_18_alteimwald_grimm.ogg"
      },
      {
        "title": "19 - Die drei Brueder",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_19_dreibrueder_grimm.ogg"
      },
      {
        "title": "20 - Die faule Spinnerin",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_20_faulespinnerin_grimm.ogg"
      },
      {
        "title": "21 - Der arme Muellerbursch und das Kaetzchen",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_21_muellerburschundkaetzchen_grimm.ogg"
      },
      {
        "title": "22 - Der Dreschflegel vom Himmel",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_22_dreschflegelvomhimmel_grimm.ogg"
      },
      {
        "title": "23 - Der Loewe und der Frosch",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_23_loewefrosch_grimm.ogg"
      },
      {
        "title": "24 - Das Wasser des Lebens",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_24_wassert_grimm.ogg"
      },
      {
        "title": "25 - Vom klugen Schneiderlein",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_25_vomklugenschneiderlein_grimm.ogg"
      },
      {
        "title": "26 - Die Ruebe",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_26_ruebe_grimm.ogg"
      },
      {
        "title": "27 - Der Eisen-Ofen",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_27_eisenofen_grimm.ogg"
      },
      {
        "title": "28 - Simeliberg",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_28_simeliberg_grimm.ogg"
      },
      {
        "title": "29 - Die Kraehen",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_29_kraehen_grimm.ogg"
      },
      {
        "title": "30 - Die weisse und schwarze Braut",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_30_weisseschwarzebraut_grimm.ogg"
      },
      {
        "title": "31 - Fragmente",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_31_fragmente_grimm.ogg"
      },
      {
        "title": "32 - Dat Erdmaenneken",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_32_erdmaenneken_grimm.ogg"
      },
      {
        "title": "33 - De drei Vuegelkens",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_33_dreivuegelkens_grimm.ogg"
      },
      {
        "title": "34 - Dat Maeken von Brakel",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_34_maekenvonbrakel_grimm.ogg"
      },
      {
        "title": "35 - Die Gaensemagd",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_35_diegaensemadg_grimm.ogg"
      },
      {
        "title": "36 - Der Arme und der Reiche",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_36_armeundreiche_grimm.ogg"
      },
      {
        "title": "37 - Von einem jungen Riesen",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_37_jungenriesen_grimm.ogg"
      },
      {
        "title": "38 - Die drei Feldscherer",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_38_dreifeldscherer_grimm.ogg"
      },
      {
        "title": "39 - Das singende, springende Loeweneckerchen",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_39_loeweneckerchen_grimm.ogg"
      },
      {
        "title": "40 - Der Koenig vom goldenen Berg",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_40_koenigvomgoldenenberg_grimm.ogg"
      },
      {
        "title": "41 - Knoist un sine dre Suehne",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_41_knoist_grimm.ogg"
      },
      {
        "title": "42 - De drei schwatten Princessinnen",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_42_schwattenprincessinnen_grimm.ogg"
      },
      {
        "title": "43 - Ferenand getrue un Ferenand ungetrue",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_43_ferenand_grimm.ogg"
      },
      {
        "title": "44 - Die beiden Kuennigeskinner",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_44_beidenkuennigeskinner_grimm.ogg"
      },
      {
        "title": "45 - Das Eselein",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_45_eselein_grimm.ogg"
      },
      {
        "title": "46 - Der Jud' im Dorn",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_46_judimdorn_grimm.ogg"
      },
      {
        "title": "47 - Der gelernte Jaeger",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_47_gelerntejaeger_grimm.ogg"
      },
      {
        "title": "48 - Die Rabe",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_48_dierabe_grimm.ogg"
      },
      {
        "title": "49 - De wilde Mann",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_49_dewildemann_grimm.ogg"
      },
      {
        "title": "50 - Die lange Nase",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_50_dielangenase_grimm.ogg"
      },
      {
        "title": "51 - Die schoene Katrinelje und Pif, Paf, Poltrie",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_51_pifpafpoltrie_grimm.ogg"
      },
      {
        "title": "52 - Die Kinder in Hungersnoth",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_52_kinderhungersnot_grimm.ogg"
      },
      {
        "title": "53 - Das Hausgesinde",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_53_hausgesinde_grimm.ogg"
      },
      {
        "title": "54 - Hans mein Igel",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_54_hansmeinigel_grimm.ogg"
      },
      {
        "title": "55 - Der Soldat und der Schreiner",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_55_soldatundschreiner_grimm.ogg"
      },
      {
        "title": "56 - Die treuen Thiere",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_56_treuenthiere_grimm.ogg"
      },
      {
        "title": "57 - Die drei Handwerkspurschen",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_57_handwerkspurschen_grimm.ogg"
      },
      {
        "title": "58 - Des Teufels russiger Bruder",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_58_desteufelsbruder_grimm.ogg"
      },
      {
        "title": "59 - Das Laemmchen und Fischchen",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_59_laemmchenfischchen_grimm.ogg"
      },
      {
        "title": "60 - Das junggegluehte Maennlein",
        "url": "https://dn801705.us.archive.org/0/items/kinderundhausmaerchen03_1306_librivox/kinderundhausmaerchen3_60_junggegluehtemaennlein_grimm.ogg"
      }
    ]
  },
  {
    "id": "les_mis_vol01_0810_librivox",
    "title": "Les Misérables",
    "author": "Victor Hugo",
    "reader": "LibriVox Volunteers",
    "runtime": "66:31:18",
    "server": "dn601307.us.archive.org",
    "cover": "#58554A",
    "chapters": [
      {
        "title": "00 - Book 1, Preface",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_00_hugo.ogg"
      },
      {
        "title": "01 - Book 01, ch.01: M. Myriel",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_01_hugo.ogg"
      },
      {
        "title": "02 - Book 01, ch. 02: M. Myriel becomes M. Welcome",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_02_hugo.ogg"
      },
      {
        "title": "03 - Book 01, ch. 03: A Hard Bishopric for a Good Bishop",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_03_hugo.ogg"
      },
      {
        "title": "04 - Book 01, ch. 04: Works Corresponding to Words",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_04_hugo.ogg"
      },
      {
        "title": "05 - Book 01, ch. 05: Monsieur Bienvenu Made His Cassocks Last Too Long",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_05_hugo.ogg"
      },
      {
        "title": "06 - Book 01, ch. 06: Who Guarded His House for Him",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_06_hugo.ogg"
      },
      {
        "title": "07 - Book 01, ch. 07: Cravatte",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_07_hugo.ogg"
      },
      {
        "title": "08 - Book 01, ch. 08: Philosophy after Drinking",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_08_hugo.ogg"
      },
      {
        "title": "09 - Book 01, ch. 09: The Brother as depicted by the Sister",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_09_hugo.ogg"
      },
      {
        "title": "10 - Book 01, ch. 10: The Bishop in the Presence of an Unknown Light",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_10_hugo.ogg"
      },
      {
        "title": "11 - Book 01, ch. 11: A Restriction",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_11_hugo.ogg"
      },
      {
        "title": "12 - Book 01, ch. 12: The Solitude of Monsigneur Welcome",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_12_hugo.ogg"
      },
      {
        "title": "13 - Book 01, ch. 13: What He Believed",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_13_hugo.ogg"
      },
      {
        "title": "14 - Book 01, ch. 14: What He Thought",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_14_hugo.ogg"
      },
      {
        "title": "15 - Book 02, ch. 01: The Evening of a Day of Walking",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_15_hugo.ogg"
      },
      {
        "title": "16 - Book 02, ch 02: Prudence Counselled to Wisdom",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_16_hugo.ogg"
      },
      {
        "title": "17 - Book 02, ch. 03:The Heroism of Passive Obedience",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_17_hugo.ogg"
      },
      {
        "title": "18 - Book 02, ch. 04: Details concerning the Cheese-Dairies of Pontarlier",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_18_hugo.ogg"
      },
      {
        "title": "19 - Book 02, ch. 05: Tranquillity",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_19_hugo.ogg"
      },
      {
        "title": "20 - Book 02, ch. 06: Jean Valjean",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_20_hugo.ogg"
      },
      {
        "title": "21 - Book 02, ch. 07: The Interior of Despair",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_21_hugo.ogg"
      },
      {
        "title": "22 - Book 02, ch. 08: Billows and Shadows",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_22_hugo.ogg"
      },
      {
        "title": "23 - Book 02, ch. 09: New Troubles",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_23_hugo.ogg"
      },
      {
        "title": "24 - Book 02, ch. 10: The Man Aroused",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_24_hugo.ogg"
      },
      {
        "title": "25 - Book 2, ch. 11: What He Does",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_25_hugo.ogg"
      },
      {
        "title": "26 - Book 02, ch. 12: The Bishop Works",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_26_hugo.ogg"
      },
      {
        "title": "27 - Book 02, ch. 13: Little Gervais",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_27_hugo.ogg"
      },
      {
        "title": "28 - Book 03, ch. 01: The Year 1817",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_28_hugo.ogg"
      },
      {
        "title": "29 - Book 03, ch. 02: A Double Quartette",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_29_hugo.ogg"
      },
      {
        "title": "30 - Book 03, ch. 03: Four and Four",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_30_hugo.ogg"
      },
      {
        "title": "31 - Book 03, ch. 04: Tholomyes is so Merry that he sings a Spanish Ditty",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_31_hugo.ogg"
      },
      {
        "title": "32 - Book 03, ch. 05: At Bombardas",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_32_hugo.ogg"
      },
      {
        "title": "33 - Book 03, ch.06: A Chapter In Which They Adore Each Other",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_33_hugo.ogg"
      },
      {
        "title": "34 - Book 03, ch. 07: The Wisdom of Thomlomyes",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_34_hugo.ogg"
      },
      {
        "title": "35 - Book 03, ch. 08: The Death of a Horse",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_35_hugo.ogg"
      },
      {
        "title": "36 - Book 03, ch. 09: A Merry End to Mirth",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_36_hugo.ogg"
      },
      {
        "title": "37 - Book 04, ch. 01: One Mother Meets Another Mother",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_37_hugo.ogg"
      },
      {
        "title": "38 - Book 04, ch. 02: First Sketch of Two Unprepossesing Figures",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_38_hugo.ogg"
      },
      {
        "title": "39 - Book 04, ch. 03: The Lark",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_39_hugo.ogg"
      },
      {
        "title": "40 - Book 05, ch. 01: the History of a Progress in Black Glass Trinkets",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_40_hugo.ogg"
      },
      {
        "title": "41 - Book 05, ch. 02: Madeleine",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_41_hugo.ogg"
      },
      {
        "title": "42 - Book 05, ch. 03: Sums Deposited With Laffitte",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_42_hugo.ogg"
      },
      {
        "title": "43 - Book 05, ch. 04: Madeleine in Mourning",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_43_hugo.ogg"
      },
      {
        "title": "44 - Book 05, ch. 05: Vague Flashes on the Horizon",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_44_hugo.ogg"
      },
      {
        "title": "45 - Book 05, ch. 06: Father Fauchelevent",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_45_hugo.ogg"
      },
      {
        "title": "46 - Book 05, ch. 07: Fauchelevent becomes a Gardener in Paris",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_46_hugo.ogg"
      },
      {
        "title": "47 - Book 05, ch. 08: Madame Victurnien Expends Thirty Francs on Morality",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_47_hugo.ogg"
      },
      {
        "title": "48 - Book 05, ch. 09: Madame Victurnien's Success",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_48_hugo.ogg"
      },
      {
        "title": "49 - Book 05, ch. 10: Result of the Success",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_49_hugo.ogg"
      },
      {
        "title": "50 - Book 05, ch. 11: Christus nos Liberavit",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_50_hugo.ogg"
      },
      {
        "title": "51 - Book 05, ch. 12: M. Bamatabois's Inactivity",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_51_hugo.ogg"
      },
      {
        "title": "52 - Book 05, ch. 13: The Solution of Some Questions Connected with the Municipal Police",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_52_hugo.ogg"
      },
      {
        "title": "53 - Book 06, ch. 01: The Beginning of Repose",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_53_hugo.ogg"
      },
      {
        "title": "54 - Book 06, ch. 02: How Jean May Become Champ",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_54_hugo.ogg"
      },
      {
        "title": "55 - Book 07, ch. 01: Sister Simplice",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_55_hugo.ogg"
      },
      {
        "title": "56 - Book 07, ch. 02: The Perspicacity of Master Scaufflaire",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_56_hugo.ogg"
      },
      {
        "title": "57 - Book 07, ch. 03: A Tempest In A Skull",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_57_hugo.ogg"
      },
      {
        "title": "58 - Book 07, ch. 04: Forms Assumed by Suffering During Sleep",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_58_hugo.ogg"
      },
      {
        "title": "59 - Book 07, ch. 05: Hindrances",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_59_hugo.ogg"
      },
      {
        "title": "60 - Book 07, ch. 06: Sister Simplice put to the Proof",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_60_hugo.ogg"
      },
      {
        "title": "61 - Book 07, ch. 07: The Traveller on his Arrival takes Precautions for Departure",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_61_hugo.ogg"
      },
      {
        "title": "62 - Book 07, ch. 08 - An Entrance by Favor",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_62_hugo.ogg"
      },
      {
        "title": "63 - Book 07, ch. 09: The Champmathieu Affair",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_63_hugo.ogg"
      },
      {
        "title": "64 - Book 07, ch. 10: The System of Denials",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_64_hugo.ogg"
      },
      {
        "title": "65 - Book 07, ch. 11: Champmathieu More and More Astonished",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_65_hugo.ogg"
      },
      {
        "title": "66 - Book 08, ch. 01: In What Mirror M. Madeleine Contemplates his Hair",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_66_hugo.ogg"
      },
      {
        "title": "67 - Book 08, ch. 02: Fantine Happy",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_67_hugo.ogg"
      },
      {
        "title": "68 - Book 08, ch. 03: Javert Satisfied",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_68_hugo.ogg"
      },
      {
        "title": "69 - Book 08, ch. 04: Authority reasserts its Rights",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_69_hugo.ogg"
      },
      {
        "title": "70 - Book 08, ch. 05: A Suitable Tomb",
        "url": "https://dn601307.us.archive.org/0/items/les_mis_vol01_0810_librivox/lesmiserables_vol1_70_hugo.ogg"
      },
      {
        "title": "01 - Bk 01 Ch 01: What Is Met with on the Way to Nivelles",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_01_hugo.ogg"
      },
      {
        "title": "02 - Bk 01 Ch 02: Hougomont",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_02_hugo.ogg"
      },
      {
        "title": "03 - Bk 01 Ch 03: The 18th of June, 1815",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_03_hugo.ogg"
      },
      {
        "title": "04 - Bk 01 Ch 04: A",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_04_hugo.ogg"
      },
      {
        "title": "05 - Bk 01 Ch 05: The Quid Obscurum of Battles",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_05_hugo.ogg"
      },
      {
        "title": "06 - Bk 01 Ch 06: Four o'Clock in the Afternoon",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_06_hugo.ogg"
      },
      {
        "title": "07 - Bk 01 Ch 07: Napoleon in a Good Humour",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_07_hugo.ogg"
      },
      {
        "title": "08 - Bk 01 Ch 08: The Emperor Puts a Question to the Guide Lacoste",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_08_hugo.ogg"
      },
      {
        "title": "09 - Bk 01 Ch 09: The Unexpected",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_09_hugo.ogg"
      },
      {
        "title": "10 - Bk 01 Ch 10: The Plateau of Mont-Saint-Jean",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_10_hugo.ogg"
      },
      {
        "title": "11 - Bk 01 Ch 11: A Bad Guide to Napoleon: A Good Guide to Bulow",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_11_hugo.ogg"
      },
      {
        "title": "12 - Bk 01 Ch 12: The Guard",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_12_hugo.ogg"
      },
      {
        "title": "13 - Bk 01 Ch 13: The Catastrophe",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_13_hugo.ogg"
      },
      {
        "title": "14 - Bk 01 Ch 14: The Last Square",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_14_hugo.ogg"
      },
      {
        "title": "15 - Bk 01 Ch 15: Cambronne",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_15_hugo.ogg"
      },
      {
        "title": "16 - Bk 01 Ch 16: Quot Libras in Duce",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_16_hugo.ogg"
      },
      {
        "title": "17 - Bk 01 Ch 17: Is Waterloo to Be Considered Good",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_17_hugo.ogg"
      },
      {
        "title": "18 - Bk 01 Ch 18: A Recrudescence of Divine Right",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_18_hugo.ogg"
      },
      {
        "title": "19 - Bk 01 Ch 19: The Battle-Field at Night",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_19_hugo.ogg"
      },
      {
        "title": "20 - Bk 02 Ch 01: Number 24,601 Becomes Number 9,430",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_20_hugo.ogg"
      },
      {
        "title": "21 - Bk 02 Ch 02: In Which the Reader Will Peruse Two Verses...",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_21_hugo.ogg"
      },
      {
        "title": "22 - Bk 02 Ch 03: The Ankle-Chain...",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_22_hugo.ogg"
      },
      {
        "title": "23 - Bk 03 Ch 01: The Water Question at Montfermeil",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_23_hugo.ogg"
      },
      {
        "title": "24 - Bk 03 Ch 02: Two Complete Portraits",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_24_hugo.ogg"
      },
      {
        "title": "25 - Bk 03 Ch 03: Men Must Have Wine...",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_25_hugo.ogg"
      },
      {
        "title": "26 - Bk 03 Ch 04: Entrance on the Scene of a Doll",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_26_hugo.ogg"
      },
      {
        "title": "27 - Bk 03 Ch 05: The Little One All Alone",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_27_hugo.ogg"
      },
      {
        "title": "28 - Bk 03 Ch 06: Which Probably Proves Boulatruelle's Intelligence",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_28_hugo.ogg"
      },
      {
        "title": "29 - Bk 03 Ch 07: Cosette Side By Side with the Stranger in the Dark",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_29_hugo.ogg"
      },
      {
        "title": "30 - Bk 03 Ch 08: The Unpleasantness of Receiving Into One's House....",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_30_hugo.ogg"
      },
      {
        "title": "31 - Bk 03 Ch 09: Thenardier and His Manoeuvres",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_31_hugo.ogg"
      },
      {
        "title": "32 - Bk 03 Ch 10: He Who Seeks to Better Himself...",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_32_hugo.ogg"
      },
      {
        "title": "33 - Bk 03 Ch 11: Number 9,340 Reappears...",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_33_hugo.ogg"
      },
      {
        "title": "34 - Bk 04 Ch 01: Master Gorbeau",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_34_hugo.ogg"
      },
      {
        "title": "35 - Bk 04 Ch 02: A Nest for Owl and a Warbler",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_35_hugo.ogg"
      },
      {
        "title": "36 - Bk 04 Ch 03: Two Misfortunes Make One Piece of Good Fortune",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_36_hugo.ogg"
      },
      {
        "title": "37 - Bk 04 Ch 04: The Remarks of the Principal Tenant",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_37_hugo.ogg"
      },
      {
        "title": "38 - Bk 04 Ch 05: A Five-Franc Piece Falls on the Ground...",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_38_hugo.ogg"
      },
      {
        "title": "39 - Bk 05 Ch 01: The Zigzags of Strategy",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_39_hugo.ogg"
      },
      {
        "title": "40 - Bk 05 Ch 02: It Is Lucky that the Pont D'Austerlitz Bears Carriages",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_40_hugo.ogg"
      },
      {
        "title": "41 - Bk 05 Ch 03: To Wit, the Plan of Paris 1727",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_41_hugo.ogg"
      },
      {
        "title": "42 - Bk 05 Ch 04: The Gropings of Flight",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_42_hugo.ogg"
      },
      {
        "title": "43 - Bk 05 Ch 05: Which Would Be Impossible with Gas Lanterns",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_43_hugo.ogg"
      },
      {
        "title": "44 - Bk 05 Ch 06: The Beginning of an Enigma",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_44_hugo.ogg"
      },
      {
        "title": "45 - Bk 05 Ch 07: Continuation of the Enigma",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_45_hugo.ogg"
      },
      {
        "title": "46 - Bk 05 Ch 08: The Enigma Becomes Doubly Mysterious",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_46_hugo.ogg"
      },
      {
        "title": "47 - Bk 05 Ch 09: The Man with the Bell",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_47_hugo.ogg"
      },
      {
        "title": "48 - Bk 05 Ch 10: Which Explains How Javert Got on the Scent",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_48_hugo.ogg"
      },
      {
        "title": "49 - Bk 06 Ch 01: Number 62 Rue Petit-Picpus",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_49_hugo.ogg"
      },
      {
        "title": "50 - Bk 06 Ch 02: The Obedience of Martin Verga",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_50_hugo.ogg"
      },
      {
        "title": "51 - Bk 06 Ch 03: Austerities",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_51_hugo.ogg"
      },
      {
        "title": "52 - Bk 06 Ch 04: Gayeties",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_52_hugo.ogg"
      },
      {
        "title": "53 - Bk 06 Ch 05: Distractions",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_53_hugo.ogg"
      },
      {
        "title": "54 - Bk 06 Ch 06: The Little Convent",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_54_hugo.ogg"
      },
      {
        "title": "55 - Bk 06 Ch 07: Some Silhouettes of this Darkness",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_55_hugo.ogg"
      },
      {
        "title": "56 - Bk 06 Ch 08: Post Corda Lapides",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_56_hugo.ogg"
      },
      {
        "title": "57 - Bk 06 Ch 09: A Century Under a Guimpe",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_57_hugo.ogg"
      },
      {
        "title": "58 - Bk 06 Ch 10: Origin of the Perpetual Adoration",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_58_hugo.ogg"
      },
      {
        "title": "59 - Bk 06 Ch 11: End of the Petit-Picpus",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_59_hugo.ogg"
      },
      {
        "title": "60 - Bk 07 Ch 01: The Convent as an Abstract Idea",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_60_hugo.ogg"
      },
      {
        "title": "61 - Bk 07 Ch 02: The Convent As an Historical Fact",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_61_hugo.ogg"
      },
      {
        "title": "62 - Bk 07 Ch 03: On What Conditions One Can Respect the Past",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_62_hugo.ogg"
      },
      {
        "title": "63 - Bk 07 Ch 04: The Convent from the Point of View of Principles",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_63_hugo.ogg"
      },
      {
        "title": "64 - Bk 07 Ch 05: Prayer",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_64_hugo.ogg"
      },
      {
        "title": "65 - Bk 07 Ch 06: The Absolute Goodness of Prayer",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_65_hugo.ogg"
      },
      {
        "title": "66 - Bk 07 Ch 07: Precautions to Be Observed in Blame",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_66_hugo.ogg"
      },
      {
        "title": "67 - Bk 07 Ch 08: Faith, Law",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_67_hugo.ogg"
      },
      {
        "title": "68 - Bk 08Ch 01: Which Treats of the Manner of Entering a Convent",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_68_hugo.ogg"
      },
      {
        "title": "69 - Bk 08 Ch 02: Fauchelevent in the Presence of a Difficulty",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_69_hugo.ogg"
      },
      {
        "title": "70 - Bk 08 Ch 03: Mother Innocente",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_70_hugo.ogg"
      },
      {
        "title": "71 - Bk 08 Ch 04: In Which Jean Valjean Has Quite the Air...",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_71_hugo.ogg"
      },
      {
        "title": "72 - Bk 08 Ch 05: It Is Not Necessary to Be Drunk...",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_72_hugo.ogg"
      },
      {
        "title": "73 - Bk 08 Ch 06: Between Four Planks",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_73_hugo.ogg"
      },
      {
        "title": "74 - Bk 08 Ch 07: In Which Will Be Found the Origin of the Saying...",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_74_hugo.ogg"
      },
      {
        "title": "75 - Bk 08 Ch 08: A Successful Interrogatory",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_75_hugo.ogg"
      },
      {
        "title": "76 - Bk 08 Ch 09: Cloistered",
        "url": "https://dn801702.us.archive.org/0/items/les_mis_vol02_0906_librivox/lesmiserables_vol2_76_hugo.ogg"
      },
      {
        "title": "Bk 01 Ch 01-04",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_01_hugo.ogg"
      },
      {
        "title": "Bk 01 Ch 05-06",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_02_hugo.ogg"
      },
      {
        "title": "Bk 01 Ch 07-09",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_03_hugo.ogg"
      },
      {
        "title": "Bk 01 Ch 10-11",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_04_hugo.ogg"
      },
      {
        "title": "Bk 01 Ch 12-13",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_05_hugo.ogg"
      },
      {
        "title": "Bk 02 Ch 01-04",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_06_hugo.ogg"
      },
      {
        "title": "Bk 02 Ch 05-08",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_07_hugo.ogg"
      },
      {
        "title": "Bk 03 Ch 01",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_08_hugo.ogg"
      },
      {
        "title": "Bk 03 Ch 02",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_09_hugo.ogg"
      },
      {
        "title": "Bk 03 Ch 03",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_10_hugo.ogg"
      },
      {
        "title": "Bk 03 Ch 04",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_11_hugo.ogg"
      },
      {
        "title": "Bk 03 Ch 05",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_12_hugo.ogg"
      },
      {
        "title": "Bk 03 Ch 06",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_13_hugo.ogg"
      },
      {
        "title": "Bk 03 Ch 07",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_14_hugo.ogg"
      },
      {
        "title": "Bk 03 Ch 08",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_15_hugo.ogg"
      },
      {
        "title": "Bk 04 Ch 01",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_16_hugo.ogg"
      },
      {
        "title": "Bk 04 Ch 02",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_17_hugo.ogg"
      },
      {
        "title": "Bk 04 Ch 03",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_18_hugo.ogg"
      },
      {
        "title": "Bk 04 Ch 04",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_19_hugo.ogg"
      },
      {
        "title": "Bk 04 Ch 05",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_20_hugo.ogg"
      },
      {
        "title": "Bk 04 Ch 06",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_21_hugo.ogg"
      },
      {
        "title": "Bk 05 Ch 01-02",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_22_hugo.ogg"
      },
      {
        "title": "Bk 05 Ch 03",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_23_hugo.ogg"
      },
      {
        "title": "Bk 05 Ch 04",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_24_hugo.ogg"
      },
      {
        "title": "Bk 05 Ch 05-06",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_25_hugo.ogg"
      },
      {
        "title": "Bk 06 Ch 01-02",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_26_hugo.ogg"
      },
      {
        "title": "Bk 06 Ch 03-04",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_27_hugo.ogg"
      },
      {
        "title": "Bk 06 Ch 05-06",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_28_hugo.ogg"
      },
      {
        "title": "Bk 06 Ch 07-09",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_29_hugo.ogg"
      },
      {
        "title": "Bk 07 Ch 01-02",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_30_hugo.ogg"
      },
      {
        "title": "Bk 07 Ch 03-04",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_31_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 01-02",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_32_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 03",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_33_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 04",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_34_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 05-06",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_35_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 07-08",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_36_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 09",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_37_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 10-11",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_38_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 12",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_39_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 13",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_40_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 14",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_41_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 15-16",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_42_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 17-18",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_43_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 19",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_44_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 20 part 1",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_45_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 20 part 2",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_46_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 20 part 3",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_47_hugo.ogg"
      },
      {
        "title": "Bk 08 Ch 21-22",
        "url": "https://dn601308.us.archive.org/0/items/lesmis3_0911_0911/lesmiserables_vol3_48_hugo.ogg"
      },
      {
        "title": "01 - Bk 01 Ch 01",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_01_hugo.ogg"
      },
      {
        "title": "02 - Bk 01 Ch 02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_02_hugo.ogg"
      },
      {
        "title": "03 - Bk 01 Ch 03",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_03_hugo.ogg"
      },
      {
        "title": "04 - Bk 01 Ch 04",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_04_hugo.ogg"
      },
      {
        "title": "05 - Bk 01 Ch 05",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_05_hugo.ogg"
      },
      {
        "title": "06 - Bk 01 Ch 06",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_06_hugo.ogg"
      },
      {
        "title": "07 - Bk 02 Ch 01",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_07_hugo.ogg"
      },
      {
        "title": "08 - Bk 02 Ch 02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_08_hugo.ogg"
      },
      {
        "title": "09 - Bk 02 Ch 03-04",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_09_hugo.ogg"
      },
      {
        "title": "10 - Bk 03 Ch 01-02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_10_hugo.ogg"
      },
      {
        "title": "11 - Bk 03 Ch 03-04",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_11_hugo.ogg"
      },
      {
        "title": "12 - Bk 03 Ch 05-06",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_12_hugo.ogg"
      },
      {
        "title": "13 - Bk 03 Ch 07",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_13_hugo.ogg"
      },
      {
        "title": "14 - Bk 03 Ch 08",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_14_hugo.ogg"
      },
      {
        "title": "15 - Bk 04 Ch 01-02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_15_hugo.ogg"
      },
      {
        "title": "16 - Bk 05 Ch 01-02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_16_hugo.ogg"
      },
      {
        "title": "17 - Bk 05 Ch 03-04",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_17_hugo.ogg"
      },
      {
        "title": "18 - Bk 05 Ch 05-06",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_18_hugo.ogg"
      },
      {
        "title": "19 - Bk 06 Ch 01",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_19_hugo.ogg"
      },
      {
        "title": "20 - Bk 06 Ch 02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_20_hugo.ogg"
      },
      {
        "title": "21 - Bk 06 Ch 03",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_21_hugo.ogg"
      },
      {
        "title": "22 - Bk 07 Ch 01",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_22_hugo.ogg"
      },
      {
        "title": "23 - Bk 07 Ch 02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_23_hugo.ogg"
      },
      {
        "title": "24 - Bk 07 Ch 03-04",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_24_hugo.ogg"
      },
      {
        "title": "25 - Bk 08 Ch 01",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_25_hugo.ogg"
      },
      {
        "title": "26 - Bk 08 Ch 02-03",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_26_hugo.ogg"
      },
      {
        "title": "27 - Bk 08 Ch 04",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_27_hugo.ogg"
      },
      {
        "title": "28 - Bk 08 Ch 05-06",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_28_hugo.ogg"
      },
      {
        "title": "29 - Bk 08 Ch 07",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_29_hugo.ogg"
      },
      {
        "title": "30 - Bk 09 Ch 01-03",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_30_hugo.ogg"
      },
      {
        "title": "31 - Bk 10 Ch 01",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_31_hugo.ogg"
      },
      {
        "title": "32 - Bk 10 Ch 02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_32_hugo.ogg"
      },
      {
        "title": "33 - Bk 10 Ch 03",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_33_hugo.ogg"
      },
      {
        "title": "34 - Bk 10 Ch 04-05",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_34_hugo.ogg"
      },
      {
        "title": "35 - Bk 11 Ch 01-02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_35_hugo.ogg"
      },
      {
        "title": "36 - Bk 11 Ch 03-06",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_36_hugo.ogg"
      },
      {
        "title": "37 - Bk 12 Ch 01",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_37_hugo.ogg"
      },
      {
        "title": "38 - Bk 12 Ch 02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_38_hugo.ogg"
      },
      {
        "title": "39 - Bk 12 Ch 03-04",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_39_hugo.ogg"
      },
      {
        "title": "40 - Bk 12 Ch 05-06",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_40_hugo.ogg"
      },
      {
        "title": "41 - Bk 12 Ch 07-08",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_41_hugo.ogg"
      },
      {
        "title": "42 - Bk 13 Ch 01-02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_42_hugo.ogg"
      },
      {
        "title": "43 - Bk 13 Ch 03",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_43_hugo.ogg"
      },
      {
        "title": "44 - Bk 14 Ch 01-02",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_44_hugo.ogg"
      },
      {
        "title": "45 - Bk 14 Ch 03-05",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_45_hugo.ogg"
      },
      {
        "title": "46 - Bk 14 Ch 06-07",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_46_hugo.ogg"
      },
      {
        "title": "47 - Bk 15 Ch 01",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_47_hugo.ogg"
      },
      {
        "title": "48 - Bk 15 Ch 02-03",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_48_hugo.ogg"
      },
      {
        "title": "49 - Bk 15 Ch 04",
        "url": "https://dn601702.us.archive.org/0/items/lesmis4_1004_librivox/lesmiserables_vol4_49_hugo.ogg"
      },
      {
        "title": "01 - Bk 1 Ch 1",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_01_hugo.ogg"
      },
      {
        "title": "02 - Bk 1 Ch 2-3",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_02_hugo.ogg"
      },
      {
        "title": "03 - Bk 1 Ch 4",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_03_hugo.ogg"
      },
      {
        "title": "04 - Bk 1 Ch 5-6",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_04_hugo.ogg"
      },
      {
        "title": "05 - Bk 1 Ch 7-8",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_05_hugo.ogg"
      },
      {
        "title": "06 - Bk 1 Ch 9-11",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_06_hugo.ogg"
      },
      {
        "title": "07 - Bk 1 Ch 12-13",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_07_hugo.ogg"
      },
      {
        "title": "08 - Bk 1 Ch 14-15",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_08_hugo.ogg"
      },
      {
        "title": "09 - Bk 1 Ch 16",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_09_hugo.ogg"
      },
      {
        "title": "10 - Bk 1 Ch 17-19",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_10_hugo.ogg"
      },
      {
        "title": "11 - Bk 1 Ch 20",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_11_hugo.ogg"
      },
      {
        "title": "12 - Bk 1 Ch 21",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_12_hugo.ogg"
      },
      {
        "title": "13 - Bk 1 Ch 22",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_13_hugo.ogg"
      },
      {
        "title": "14 - Bk 1 Ch 23-24",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_14_hugo.ogg"
      },
      {
        "title": "15 - Bk 2 Ch 1-2",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_15_hugo.ogg"
      },
      {
        "title": "16 - Bk 2 Ch 3-4",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_16_hugo.ogg"
      },
      {
        "title": "17 - Bk 2 Ch 5-6",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_17_hugo.ogg"
      },
      {
        "title": "18 - Bk 3 Ch 1",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_18_hugo.ogg"
      },
      {
        "title": "19 - Bk 3 Ch 2-3",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_19_hugo.ogg"
      },
      {
        "title": "20 - Bk 3 Ch 4",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_20_hugo.ogg"
      },
      {
        "title": "21 - Bk 3 Ch 5-6",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_21_hugo.ogg"
      },
      {
        "title": "22 - Bk 3 Ch 7-8",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_22_hugo.ogg"
      },
      {
        "title": "23 - Bk 3 Ch 9-11",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_23_hugo.ogg"
      },
      {
        "title": "24 - Bk 3 Ch 12",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_24_hugo.ogg"
      },
      {
        "title": "25 - Bk 4 Ch 1",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_25_hugo.ogg"
      },
      {
        "title": "26 - Bk 5 Ch 1",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_26_hugo.ogg"
      },
      {
        "title": "27 - Bk 5 Ch 2",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_27_hugo.ogg"
      },
      {
        "title": "28 - Bk 5 Ch 3",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_28_hugo.ogg"
      },
      {
        "title": "29 - Bk 5 Ch 4-5",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_29_hugo.ogg"
      },
      {
        "title": "30 - Bk 5 Ch 6",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_30_hugo.ogg"
      },
      {
        "title": "31 - Bk 5 Ch 7",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_31_hugo.ogg"
      },
      {
        "title": "32 - Bk 5 Ch 8",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_32_hugo.ogg"
      },
      {
        "title": "33 - Bk 6 Ch 1",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_33_hugo.ogg"
      },
      {
        "title": "34 - Bk 6 Ch 2",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_34_hugo.ogg"
      },
      {
        "title": "35 - Bk 6 Ch 3-4",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_35_hugo.ogg"
      },
      {
        "title": "36 - Bk 7 Ch 1",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_36_hugo.ogg"
      },
      {
        "title": "37 - Bk 7 Ch 2",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_37_hugo.ogg"
      },
      {
        "title": "38 - Bk 8 Ch 1-2",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_38_hugo.ogg"
      },
      {
        "title": "39 - Bk 8 Ch 3-4",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_39_hugo.ogg"
      },
      {
        "title": "40 - Bk 9 Ch 1-3",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_40_hugo.ogg"
      },
      {
        "title": "41 - Bk 9 Ch 4",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_41_hugo.ogg"
      },
      {
        "title": "42 - Bk 9 Ch 5-6",
        "url": "https://dn601707.us.archive.org/0/items/lesmis5_1010_librivox/lesmiserables_vol5_42_hugo.ogg"
      }
    ]
  },
  {
    "id": "littleprincess_librivox",
    "title": "A Little Princess",
    "author": "Frances Hodgson Burnett",
    "reader": "Kara Shallenberg",
    "runtime": "7:35:57",
    "server": "dn801708.us.archive.org",
    "cover": "#625156",
    "chapters": [
      {
        "title": "Sara",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_01_burnett.ogg"
      },
      {
        "title": "A French Lesson",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_02_burnett.ogg"
      },
      {
        "title": "Ermengarde",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_03_burnett.ogg"
      },
      {
        "title": "Lottie",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_04_burnett.ogg"
      },
      {
        "title": "Becky",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_05_burnett.ogg"
      },
      {
        "title": "The Diamond Mines",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_06_burnett.ogg"
      },
      {
        "title": "The Diamond Mines Again",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_07_burnett.ogg"
      },
      {
        "title": "In The Attic",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_08_burnett.ogg"
      },
      {
        "title": "littleprincess_09_burnett",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_09_burnett.ogg"
      },
      {
        "title": "The Indian Gentleman",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_10_burnett.ogg"
      },
      {
        "title": "Ram Dass",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_11_burnett.ogg"
      },
      {
        "title": "The Other Side of the Wall",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_12_burnett.ogg"
      },
      {
        "title": "One of the Populace",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_13_burnett.ogg"
      },
      {
        "title": "What Melchisedec Heard and Saw",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_14_burnett.ogg"
      },
      {
        "title": "The Magic",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_15_burnett.ogg"
      },
      {
        "title": "The Visitor",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_16_burnett.ogg"
      },
      {
        "title": "“It is the Child”",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_17_burnett.ogg"
      },
      {
        "title": "“I Tried Not To Be”",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_18_burnett.ogg"
      },
      {
        "title": "Anne",
        "url": "https://dn801708.us.archive.org/0/items/littleprincess_librivox/littleprincess_19_burnett.ogg"
      }
    ]
  },
  {
    "id": "mansfield_park_librivox",
    "title": "Mansfield Park",
    "author": "Jane Austen",
    "reader": "LibriVox Volunteers",
    "runtime": "16:03:08",
    "server": "dn801308.us.archive.org",
    "cover": "#5E5440",
    "chapters": [
      {
        "title": "Chapter 01",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_01_austen.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_02_austen.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_03_austen.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_04_austen.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_05_austen.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_06_austen.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_07_austen.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_08_austen.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_09_austen.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_10_austen.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_11_austen.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_12_austen.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_13_austen.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_14_austen.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_15_austen.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_16_austen.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_17_austen.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_18_austen.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_19_austen.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_20_austen.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_21_austen.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_22_austen.ogg"
      },
      {
        "title": "Chapter 23",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_23_austen.ogg"
      },
      {
        "title": "Chapter 24",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_24_austen.ogg"
      },
      {
        "title": "Chapter 25",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_25_austen.ogg"
      },
      {
        "title": "Chapter 26",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_26_austen.ogg"
      },
      {
        "title": "Chapter 27",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_27_austen.ogg"
      },
      {
        "title": "Chapter 28",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_28_austen.ogg"
      },
      {
        "title": "Chapter 29",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_29_austen.ogg"
      },
      {
        "title": "Chapter 30",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_30_austen.ogg"
      },
      {
        "title": "Chapter 31",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_31_austen.ogg"
      },
      {
        "title": "Chapter 32",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_32_austen.ogg"
      },
      {
        "title": "Chapter 33",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_33_austen.ogg"
      },
      {
        "title": "Chapter 34",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_34_austen.ogg"
      },
      {
        "title": "Chapter 35",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_35_austen.ogg"
      },
      {
        "title": "Chapter 36",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_36_austen.ogg"
      },
      {
        "title": "Chapter 37",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_37_austen.ogg"
      },
      {
        "title": "Chapter 38",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_38_austen.ogg"
      },
      {
        "title": "Chapter 39",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_39_austen.ogg"
      },
      {
        "title": "Chapter 40",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_40_austen.ogg"
      },
      {
        "title": "Chapter 41",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_41_austen.ogg"
      },
      {
        "title": "Chapter 42",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_42_austen.ogg"
      },
      {
        "title": "Chapter 43",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_43_austen.ogg"
      },
      {
        "title": "Chapter 44",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_44_austen.ogg"
      },
      {
        "title": "Chapter 45",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_45_austen.ogg"
      },
      {
        "title": "Chapter 46",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_46_austen.ogg"
      },
      {
        "title": "Chapter 47",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_47_austen.ogg"
      },
      {
        "title": "Chapter 48",
        "url": "https://dn801308.us.archive.org/0/items/mansfield_park_librivox/mansfieldpark_48_austen.ogg"
      }
    ]
  },
  {
    "id": "oliver_twist_librivox",
    "title": "Oliver Twist",
    "author": "Charles Dickens",
    "reader": "LibriVox Volunteers",
    "runtime": "17:01:14",
    "server": "dn801302.us.archive.org",
    "cover": "#555555",
    "chapters": [
      {
        "title": "Oliver Twist - Chapter 01",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_01.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 02",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_02.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 03",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_03.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 04",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_04.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 05",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_05.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 06",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_06.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 07",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_07.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 08",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_08.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 09",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_09.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 10",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_10.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 11",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_11.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 12",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_12.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 13",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_13.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 14",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_14.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 15",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_15.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 16",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_16.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 17",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_17.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 18",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_18.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 19",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_19.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 20",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_20.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 21",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_21.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 22",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_22.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 23",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_23.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 24",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_24.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 25",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_25.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 26",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_26.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 27",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_27.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 28",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_28.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 29",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_29.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 30",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_30.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 31",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_31.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 32",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_32.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 33",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_33.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 34",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_34.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 35",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_35.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 36",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_36.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 37",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_37.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 38",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_38.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 39",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_39.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 40",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_40.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 41",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_41.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 42",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_42.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 43",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_43.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 44",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_44.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 45",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_45.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 46",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_46.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 47",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_47.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 48",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_48.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 49",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_49.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 50",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_50.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 51",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_51.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 52",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_52.ogg"
      },
      {
        "title": "Oliver Twist - Chapter 53",
        "url": "https://dn801302.us.archive.org/0/items/oliver_twist_librivox/dickens_oliver_twist_53.ogg"
      }
    ]
  },
  {
    "id": "persuasion_0708_librivox",
    "title": "Persuasion",
    "author": "Jane Austen",
    "reader": "LibriVox Volunteers",
    "runtime": "8:30:53",
    "server": "dn801308.us.archive.org",
    "cover": "#575649",
    "chapters": [
      {
        "title": "Chapter 01",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_01_austen.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_02_austen.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_03_austen.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_04_austen.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_05_austen.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_06_austen.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_07_austen.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_08_austen.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_09_austen.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_10_austen.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_11_austen.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_12_austen.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_13_austen.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_14_austen.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_15_austen.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_16_austen.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_17_austen.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_18_austen.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_19_austen.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_20_austen.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_21_austen.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_22_austen.ogg"
      },
      {
        "title": "Chapter 23",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_23_austen.ogg"
      },
      {
        "title": "Chapter 24",
        "url": "https://dn801308.us.archive.org/0/items/persuasion_0708_librivox/persuasion_24_austen.ogg"
      }
    ]
  },
  {
    "id": "peter_pan_0707_librivox",
    "title": "Peter Pan",
    "author": "J. M. Barrie",
    "reader": "LibriVox Volunteers",
    "runtime": "5:04:09",
    "server": "dn801703.us.archive.org",
    "cover": "#53564E",
    "chapters": [
      {
        "title": "01 - Peter Breaks Through",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_01_barrie.ogg"
      },
      {
        "title": "02 - The Shadow",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_02_barrie.ogg"
      },
      {
        "title": "03 - Come Away, Come Away!",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_03_barrie.ogg"
      },
      {
        "title": "04 - The Flight",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_04_barrie.ogg"
      },
      {
        "title": "05 - The Island Come True",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_05_barrie.ogg"
      },
      {
        "title": "06 - The Little House",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_06_barrie.ogg"
      },
      {
        "title": "07 - The Home Under the Ground",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_07_barrie.ogg"
      },
      {
        "title": "08 - The Mermaid's Lagoon",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_08_barrie.ogg"
      },
      {
        "title": "09 - The Neverbird",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_09_barrie.ogg"
      },
      {
        "title": "10 - The Happy Home",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_10_barrie.ogg"
      },
      {
        "title": "11 - Wendy's Story",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_11_barrie.ogg"
      },
      {
        "title": "12 - The Children are Carried Off",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_12_barrie.ogg"
      },
      {
        "title": "13 - Do You Believe in Fairies?",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_13_barrie.ogg"
      },
      {
        "title": "14 - The Pirate Ship",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_14_barrie.ogg"
      },
      {
        "title": "15 - Hook or Me This time",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_15_barrie.ogg"
      },
      {
        "title": "16 - The Return Home",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_16_barrie.ogg"
      },
      {
        "title": "17 - When Wendy Grew Up",
        "url": "https://dn801703.us.archive.org/0/items/peter_pan_0707_librivox/peterpan_17_barrie.ogg"
      }
    ]
  },
  {
    "id": "pickwickpapers_0709_librivox",
    "title": "The Pickwick Papers",
    "author": "Charles Dickens",
    "reader": "LibriVox Volunteers",
    "runtime": "32:00:24",
    "server": "dn801708.us.archive.org",
    "cover": "#565645",
    "chapters": [
      {
        "title": "01 - The Pickwickians",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_01_dickens.ogg"
      },
      {
        "title": "02 - The first Day's Journey, and the first Evening's Adventures; with their Consequences",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_02_dickens.ogg"
      },
      {
        "title": "03 - A New Acquaintance--The Stroller's Tale--A Disagreeable Interruption, And An Unpleasant Encounter",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_03_dickens.ogg"
      },
      {
        "title": "04 - A Field Day and Bivouac--More new Friends--An Invitation to the Country",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_04_dickens.ogg"
      },
      {
        "title": "05 - A short one--Showing, among other Matters, how Mr. Pickwick undertook to drive, and Mr. Winkle to ride, and how they both did it",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_05_dickens.ogg"
      },
      {
        "title": "06 - An Old-Fashioned Card-Party -- The Clergyman's Verses -- The Story Of The Convict's Return",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_06_dickens.ogg"
      },
      {
        "title": "07 - How Mr. Winkle, instead of shooting at the Pigeon and killing the Crow, shot at the Crow and wounded the Pigeon; the Dingley Dell Cricket Club plays All-Muggleton, and All-Muggleton dines at the Dingley Dell Expense; with other interesting matters",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_07_dickens.ogg"
      },
      {
        "title": "08 - Strongly illustrative of the Position, that the Course of True Love is not a Railway",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_08_dickens.ogg"
      },
      {
        "title": "09 - A Discovery and a Chase",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_09_dickens.ogg"
      },
      {
        "title": "10 - Clearing up all Doubts (if any existed) of the Disinterestedness of Mr. A. Jingle's Character",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_10_dickens.ogg"
      },
      {
        "title": "11 - Involving another Journey, and an Antiquarian Discovery; Recording Mr. Pickwick's Determination to be present at an Election; and containing a Manuscript of the old Clergyman's",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_11_dickens.ogg"
      },
      {
        "title": "12 - Descriptive of a very important Proceeding on the Part of Mr. Pickwick; no less an Epoch in his Life, than in this History",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_12_dickens.ogg"
      },
      {
        "title": "13 - Some Account of Eatanswill; of the State of Parties therein; and of the Election of a Member to serve in Parliament for that ancient, loyal, and patriotic Borough",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_13_dickens.ogg"
      },
      {
        "title": "14 - Comprising a brief Description of the Company at the Peacock assembled; and a Tale told by a Bagman",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_14_dickens.ogg"
      },
      {
        "title": "15 - In which is given a faithful Portraiture of two distinguished Persons; and an accurate Description of a public Breakfast in their House and Grounds: which public Breakfast leads to the Recognition of an old Acquaintance",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_15_dickens.ogg"
      },
      {
        "title": "16 - Too Full of Adventure To Be Briefly Described",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_16_dickens.ogg"
      },
      {
        "title": "17 - Showing that an Attack of Rheumatism, in some Cases, acts as a Quickener to inventive Genius",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_17_dickens.ogg"
      },
      {
        "title": "18 - Briefly illustrative of two Points; first, the Power of Hysterics, and, secondly, the Force of Circumstances",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_18_dickens.ogg"
      },
      {
        "title": "19 - A pleasant Day with an unpleasant Termination",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_19_dickens.ogg"
      },
      {
        "title": "20 - Showing how Dodson and Fogg were Men of Business, and their Clerks Men of pleasure; and how an affecting Interview took place between Mr. Weller and his long-lost Parent; showing also what Choice Spirits assembled at the Magpie and Stump, and what a",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_20_dickens.ogg"
      },
      {
        "title": "21 - In which the old Man launches forth into his favourite Theme, and relates a Story about a queer Client",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_21_dickens.ogg"
      },
      {
        "title": "22 - Mr. Pickwick journeys to Ipswich and meets with a romantic Adventure with a middle-aged Lady in yellow Curl-papers",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_22_dickens.ogg"
      },
      {
        "title": "23 - In which Mr. Samuel Weller begins to devote his Energies to the Return Match between himself and Mr. Trotter",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_23_dickens.ogg"
      },
      {
        "title": "24 - Wherein Mr. Peter Magnus grows jealous, and the middle-aged Lady apprehensive, which brings the Pickwickians within the Grasp of the Law",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_24_dickens.ogg"
      },
      {
        "title": "25 - Showing, among a Variety of pleasant Matters, how majestic and impartial Mr. Nupkins was; and how Mr. Weller returned Mr. Job Trotter's Shuttlecock as heavily as it came--With another Matter, which will be found in its Place",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_25_dickens.ogg"
      },
      {
        "title": "26 - Which contains a brief Account of the Progress of the Action of Bardell against Pickwick",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_26_dickens.ogg"
      },
      {
        "title": "27 - Samuel Weller makes a Pilgrimage to Dorking, and beholds his Mother-in-law",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_27_dickens.ogg"
      },
      {
        "title": "28 - A good-humoured Christmas Chapter, containing an Account of a Wedding, and some other Sports beside: which although in their Way even as good Customs as Marriage itself, are not quite so religiously kept up, in these degenerate Times",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_28_dickens.ogg"
      },
      {
        "title": "29 - The Story of the Goblins who stole a Sexton",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_29_dickens.ogg"
      },
      {
        "title": "30 - How the Pickwickians made and cultivated the Acquaintance of a Couple of nice young Men belonging to one of the liberal Professions; how they disported themselves on the Ice; and how their Visit came to a Conclusion",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_30_dickens.ogg"
      },
      {
        "title": "31 - Which is all about the Law, and sundry Great Authorities learned therein",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_31_dickens.ogg"
      },
      {
        "title": "32 - Describes, far more fully than the Court Newsman ever did, a Bachelor's Party, given by Mr. Bob Sawyer at his Lodgings in the Borough",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_32_dickens.ogg"
      },
      {
        "title": "33 - Mr. Weller the elder delivers some Critical Sentiments respecting Literary Composition; and, assisted by his Son Samuel, pays a small Instalment of Retaliation to the Account of the Reverend Gentleman with the Red Nose",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_33_dickens.ogg"
      },
      {
        "title": "34 - Is wholly devoted to a full and faithful Report of the memorable Trial of Bardell against Pickwick",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_34_dickens.ogg"
      },
      {
        "title": "35 - In which Mr. Pickwick thinks he had better go to Bath; and goes accordingly",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_35_dickens.ogg"
      },
      {
        "title": "36 - The chief Features of which will be found to be an authentic Version of the Legend of Prince Bladud, and a most extraordinary Calamity that befell Mr. Winkle",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_36_dickens.ogg"
      },
      {
        "title": "37 - Honourably accounts for Mr. Weller's Absence, by describing a Soiree to which he was invited and went; also relates how he was intrusted by Mr. Pickwick with a Private Mission of Delicacy and Importance",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_37_dickens.ogg"
      },
      {
        "title": "38 - How Mr. Winkle, when he stepped out of the Frying-pan, walked gently and comfortably into the Fire",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_38_dickens.ogg"
      },
      {
        "title": "39 - Mr. Samuel Weller, being intrusted with a Mission of Love, proceeds to execute it; with what Success will hereinafter appear",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_39_dickens.ogg"
      },
      {
        "title": "40 - Introduces Mr. Pickwick to a new and not uninteresting Scene in the great Drama of Life",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_40_dickens.ogg"
      },
      {
        "title": "41 - What befell Mr. Pickwick when he got into the Fleet; what Prisoners he saw there; and how he passed the Night",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_41_dickens.ogg"
      },
      {
        "title": "42 - Illustrative, like the preceding one, of the old Proverb, that Adversity brings a Man acquainted with strange Bedfellows--Likewise containing Mr. Pickwick's extraordinary and startling Announcement to Mr. Samuel Weller",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_42_dickens.ogg"
      },
      {
        "title": "43 - Showing how Mr. Samuel Weller got into Difficulties",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_43_dickens.ogg"
      },
      {
        "title": "44 - Treats of divers little Matters which occurred in the Fleet, and of Mr. Winkle's mysterious Behaviour; and shows how the poor Chancery Prisoner obtained his Release at last",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_44_dickens.ogg"
      },
      {
        "title": "45 - Descriptive of an affecting Interview between Mr. Samuel Weller and a Family Party. Mr. Pickwick makes a Tour of the diminutive World he inhabits, and resolves to mix with it, in Future, as little as possible",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_45_dickens.ogg"
      },
      {
        "title": "46 - Records a touching Act of delicate Feeling not unmixed with Pleasantry, achieved and performed by Messrs. Dodson and Fogg",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_46_dickens.ogg"
      },
      {
        "title": "47 - Is chiefly devoted to Matters of Business, and the temporal Advantage of Dodson and Fogg--Mr. Winkle reappears under extraordinary Circumstances--Mr. Pickwick's Benevolence proves stronger than his Obstinacy",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_47_dickens.ogg"
      },
      {
        "title": "48 - Relates how Mr. Pickwick, with the Assistance of Samuel Weller, essayed to soften the Heart of Mr. Benjamin Allen, and to mollify the Wrath of Mr. Robert Sawyer",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_48_dickens.ogg"
      },
      {
        "title": "49 - Containing the Story of the Bagman's Uncle",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_49_dickens.ogg"
      },
      {
        "title": "50 - How Mr. Pickwick sped upon his Mission, and how he was reinforced in the Outset by a most unexpected Auxiliary",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_50_dickens.ogg"
      },
      {
        "title": "51 - In which Mr. Pickwick encounters an old Acquaintance--To which fortunate Circumstance the Reader is mainly indebted for Matter of thrilling Interest herein set down, concerning two great Public Men of Might and Power",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_51_dickens.ogg"
      },
      {
        "title": "52 - Involving a serious Change in the Weller Family, and the untimely Downfall of Mr. Stiggins",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_52_dickens.ogg"
      },
      {
        "title": "53 - Comprising the final Exit of Mr. Jingle and Job Trotter, with a great Morning of business in Gray's Inn Square--Concluding with a Double Knock at Mr. Perker's Door",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_53_dickens.ogg"
      },
      {
        "title": "54 - Containing some Particulars relative to the Double Knock, and other Matters: among which certain interesting Disclosures relative to Mr. Snodgrass and a Young Lady are by no Means irrelevant to this History",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_54_dickens.ogg"
      },
      {
        "title": "55 - Mr. Solomon Pell, assisted by a Select Committee of Coachmen, arranges the affairs of the elder Mr. Weller",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_55_dickens.ogg"
      },
      {
        "title": "56 - An important Conference takes place between Mr. Pickwick and Samuel Weller, at which his Parent assists--An old Gentleman in a snuff- coloured Suit arrives unexpectedly",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_56_dickens.ogg"
      },
      {
        "title": "57 - In which the Pickwick Club is finally dissolved, and everything concluded to the Satisfaction of Everybody",
        "url": "https://dn801708.us.archive.org/0/items/pickwickpapers_0709_librivox/pickwickpapers_57_dickens.ogg"
      }
    ]
  },
  {
    "id": "possessed_1404_librivox",
    "title": "The Possessed",
    "author": "Fyodor Dostoevsky",
    "reader": "Expatriate",
    "runtime": "25:37:01",
    "server": "dn601309.us.archive.org",
    "cover": "#54423C",
    "chapters": [
      {
        "title": "01 - Pt. 1, Ch. 01: Introductory (Sec. 1-2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_01_dostoyevsky.ogg"
      },
      {
        "title": "02 - Pt. 1, Ch. 01: Introductory (Sec. 3-5)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_02_dostoyevsky.ogg"
      },
      {
        "title": "03 - Pt. 1, Ch. 01: Introductory (Sec. 6-7)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_03_dostoyevsky.ogg"
      },
      {
        "title": "04 - Pt. 1, Ch. 01: Introductory (Sec. 8)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_04_dostoyevsky.ogg"
      },
      {
        "title": "05 - Pt. 1, Ch. 01: Introductory (Sec. 9)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_05_dostoyevsky.ogg"
      },
      {
        "title": "06 - Pt. 1, Ch. 02: Prince Harry\\",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_06_dostoyevsky.ogg"
      },
      {
        "title": "07 - Pt. 1, Ch. 02: Prince Harry\\",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_07_dostoyevsky.ogg"
      },
      {
        "title": "08 - Pt. 1, Ch. 02: Prince Harry\\",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_08_dostoyevsky.ogg"
      },
      {
        "title": "09 - Pt. 1, Ch. 02: Prince Harry\\",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_09_dostoyevsky.ogg"
      },
      {
        "title": "10 - Pt. 1, Ch. 02: Prince Harry\\",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_10_dostoyevsky.ogg"
      },
      {
        "title": "11 - Pt. 1, Ch. 02: Prince Harry\\",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_11_dostoyevsky.ogg"
      },
      {
        "title": "12 - Pt. 1, Ch. 03: The Sins of Others (Sec. 1-2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_12_dostoyevsky.ogg"
      },
      {
        "title": "13 - Pt. 1, Ch. 03: The Sins of Others (Sec. 3-4)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_13_dostoyevsky.ogg"
      },
      {
        "title": "14 - Pt. 1, Ch. 03: The Sins of Others (Sec. 5-6)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_14_dostoyevsky.ogg"
      },
      {
        "title": "15 - Pt. 1, Ch. 03: The Sins of Others (Sec. 7)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_15_dostoyevsky.ogg"
      },
      {
        "title": "16 - Pt. 1, Ch. 03: The Sins of Others (Sec. 8)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_16_dostoyevsky.ogg"
      },
      {
        "title": "17 - Pt. 1, Ch. 03: The Sins of Others (Sec. 9-10)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_17_dostoyevsky.ogg"
      },
      {
        "title": "18 - Pt. 1, Ch. 04: The Cripple (Sec. 1-2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_18_dostoyevsky.ogg"
      },
      {
        "title": "19 - Pt. 1, Ch. 04: The Cripple (Sec. 3-4)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_19_dostoyevsky.ogg"
      },
      {
        "title": "20 - Pt. 1, Ch. 04: The Cripple (Sec. 5-6)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_20_dostoyevsky.ogg"
      },
      {
        "title": "21 - Pt. 1, Ch. 04: The Cripple (Sec. 7)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_21_dostoyevsky.ogg"
      },
      {
        "title": "22 - Pt. 1, Ch. 05: The Subtle Serpent (Sec. 1-3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_22_dostoyevsky.ogg"
      },
      {
        "title": "23 - Pt. 1, Ch. 05: The Subtle Serpent (Sec. 4)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_23_dostoyevsky.ogg"
      },
      {
        "title": "24 - Pt. 1, Ch. 05: The Subtle Serpent (Sec. 5)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_24_dostoyevsky.ogg"
      },
      {
        "title": "25 - Pt. 1, Ch. 05: The Subtle Serpent (Sec. 6)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_25_dostoyevsky.ogg"
      },
      {
        "title": "26 - Pt. 1, Ch. 05: The Subtle Serpent (Sec. 7)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_26_dostoyevsky.ogg"
      },
      {
        "title": "27 - Pt. 1, Ch. 05: The Subtle Serpent (Sec. 8)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_27_dostoyevsky.ogg"
      },
      {
        "title": "28 - Pt. 2, Ch. 01: Night (Sec. 1-2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_28_dostoyevsky.ogg"
      },
      {
        "title": "29 - Pt. 2, Ch. 01: Night (Sec. 3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_29_dostoyevsky.ogg"
      },
      {
        "title": "30 - Pt. 2, Ch. 01: Night (Sec. 4-5)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_30_dostoyevsky.ogg"
      },
      {
        "title": "31 - Pt. 2, Ch. 01: Night (Sec. 6)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_31_dostoyevsky.ogg"
      },
      {
        "title": "32 - Pt. 2, Ch. 01: Night (Sec. 7)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_32_dostoyevsky.ogg"
      },
      {
        "title": "33 - Pt. 2, Ch. 02: Night (cont.) (Sec. 1)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_33_dostoyevsky.ogg"
      },
      {
        "title": "34 - Pt. 2, Ch. 02: Night (cont.) (Sec. 2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_34_dostoyevsky.ogg"
      },
      {
        "title": "35 - Pt. 2, Ch. 02: Night (cont.) (Sec. 3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_35_dostoyevsky.ogg"
      },
      {
        "title": "36 - Pt. 2, Ch. 02: Night (cont.) (Sec. 4)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_36_dostoyevsky.ogg"
      },
      {
        "title": "37 - Pt. 2, Ch. 03: The Duel (Sec. 1-4)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_37_dostoyevsky.ogg"
      },
      {
        "title": "38 - Pt. 2, Ch. 04: All In Expectation (Sec. 1)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_38_dostoyevsky.ogg"
      },
      {
        "title": "39 - Pt. 2, Ch. 04: All In Expectation (Sec. 2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_39_dostoyevsky.ogg"
      },
      {
        "title": "40 - Pt. 2, Ch. 04: All In Expectation (Sec. 3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_40_dostoyevsky.ogg"
      },
      {
        "title": "41 - Pt. 2, Ch. 05: On the Eve of the Fête (Sec. 1)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_41_dostoyevsky.ogg"
      },
      {
        "title": "42 - Pt. 2, Ch. 05: On the Eve of the Fête (Sec. 2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_42_dostoyevsky.ogg"
      },
      {
        "title": "43 - Pt. 2, Ch. 05: On the Eve of the Fête (Sec. 3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_43_dostoyevsky.ogg"
      },
      {
        "title": "44 - Pt. 2, Ch. 06: Pyotr Stepanovich Is Busy (Sec. 1-2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_44_dostoyevsky.ogg"
      },
      {
        "title": "45 - Pt. 2, Ch. 06: Pyotr Stepanovich Is Busy (Sec. 3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_45_dostoyevsky.ogg"
      },
      {
        "title": "46 - Pt. 2, Ch. 06: Pyotr Stepanovich Is Busy (Sec. 4-5)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_46_dostoyevsky.ogg"
      },
      {
        "title": "47 - Pt. 2, Ch. 06: Pyotr Stepanovich Is Busy (Sec. 6)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_47_dostoyevsky.ogg"
      },
      {
        "title": "48 - Pt. 2, Ch. 06: Pyotr Stepanovich Is Busy (Sec. 7)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_48_dostoyevsky.ogg"
      },
      {
        "title": "49 - Pt. 2, Ch. 07: A Meeting (Sec. 1)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_49_dostoyevsky.ogg"
      },
      {
        "title": "50 - Pt. 2, Ch. 07: A Meeting (Sec. 2a)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_50_dostoyevsky.ogg"
      },
      {
        "title": "51 - Pt. 2, Ch. 07: A Meeting (Sec. 2b)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_51_dostoyevsky.ogg"
      },
      {
        "title": "52 - Pt. 2, Ch. 08: Ivan the Tsarevitch",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_52_dostoyevsky.ogg"
      },
      {
        "title": "53 - Pt. 2, Ch. 09: A Raid At Stefan Trofimovitch's",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_53_dostoyevsky.ogg"
      },
      {
        "title": "54 - Pt. 2, Ch. 10: Filibusters\\",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_54_dostoyevsky.ogg"
      },
      {
        "title": "55 - Pt. 2, Ch. 10: Filibusters\\",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_55_dostoyevsky.ogg"
      },
      {
        "title": "56 - Pt. 2, Ch. 10: Filibusters\\",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_56_dostoyevsky.ogg"
      },
      {
        "title": "57 - Pt. 3, Ch. 01: The Fête—First Part (Sec. 1-2a)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_57_dostoyevsky.ogg"
      },
      {
        "title": "58 - Pt. 3, Ch. 01: The Fête—First Part (Sec. 2b)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_58_dostoyevsky.ogg"
      },
      {
        "title": "59 - Pt. 3, Ch. 01: The Fête—First Part (Sec. 3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_59_dostoyevsky.ogg"
      },
      {
        "title": "60 - Pt. 3, Ch. 01: The Fête—First Part (Sec. 4)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_60_dostoyevsky.ogg"
      },
      {
        "title": "61 - Pt. 3, Ch. 02: The End of the Fête (Sec. 1-2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_61_dostoyevsky.ogg"
      },
      {
        "title": "62 - Pt. 3, Ch. 02: The End of the Fête (Sec. 3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_62_dostoyevsky.ogg"
      },
      {
        "title": "63 - Pt. 3, Ch. 02: The End of the Fête (Sec. 4)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_63_dostoyevsky.ogg"
      },
      {
        "title": "64 - Pt. 3, Ch. 03: A Romance Ended (Sec. 1)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_64_dostoyevsky.ogg"
      },
      {
        "title": "65 - Pt. 3, Ch. 03: A Romance Ended (Sec. 2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_65_dostoyevsky.ogg"
      },
      {
        "title": "66 - Pt. 3, Ch. 03: A Romance Ended (Sec. 3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_66_dostoyevsky.ogg"
      },
      {
        "title": "67 - Pt. 3, Ch. 04: The Last Resolution (Sec. 1)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_67_dostoyevsky.ogg"
      },
      {
        "title": "68 - Pt. 3, Ch. 04: The Last Resolution (Sec. 2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_68_dostoyevsky.ogg"
      },
      {
        "title": "69 - Pt. 3, Ch. 04: The Last Resolution (Sec. 3-4)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_69_dostoyevsky.ogg"
      },
      {
        "title": "70 - Pt. 3, Ch. 05: A Wanderer (Sec. 1)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_70_dostoyevsky.ogg"
      },
      {
        "title": "71 - Pt. 3, Ch. 05: A Wanderer (Sec. 2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_71_dostoyevsky.ogg"
      },
      {
        "title": "72 - Pt. 3, Ch. 05: A Wanderer (Sec. 3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_72_dostoyevsky.ogg"
      },
      {
        "title": "73 - Pt. 3, Ch. 05: A Wanderer (Sec. 4-6)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_73_dostoyevsky.ogg"
      },
      {
        "title": "74 - Pt. 3, Ch. 06: A Busy Night (Sec. 1)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_74_dostoyevsky.ogg"
      },
      {
        "title": "75 - Pt. 3, Ch. 06: A Busy Night (Sec. 2a)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_75_dostoyevsky.ogg"
      },
      {
        "title": "76 - Pt. 3, Ch. 06: A Busy Night (Sec. 2b-3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_76_dostoyevsky.ogg"
      },
      {
        "title": "77 - Pt. 3, Ch. 07: Stepan Trofimovitch's Last Wandering (Sec. 1a)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_77_dostoyevsky.ogg"
      },
      {
        "title": "78 - Pt. 3, Ch. 07: Stepan Trofimovitch's Last Wandering (Sec. 1b)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_78_dostoyevsky.ogg"
      },
      {
        "title": "79 - Pt. 3, Ch. 07: Stepan Trofimovitch's Last Wandering (Sec. 2)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_79_dostoyevsky.ogg"
      },
      {
        "title": "80 - Pt. 3, Ch. 07: Stepan Trofimovitch's Last Wandering (Sec. 3)",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_80_dostoyevsky.ogg"
      },
      {
        "title": "81 - Pt. 3, Ch. 08: Conclusion",
        "url": "https://dn601309.us.archive.org/0/items/possessed_1404_librivox/possessed_81_dostoyevsky.ogg"
      }
    ]
  },
  {
    "id": "prince_and_pauper_librivox",
    "title": "The Prince and the Pauper",
    "author": "Mark Twain",
    "reader": "John Greenman",
    "runtime": "6:55:44",
    "server": "dn601309.us.archive.org",
    "cover": "#5B544B",
    "chapters": [
      {
        "title": "01 - The birth of the Prince and the Pauper / 02 - Tom's early life / 03 - Tom's meeting with the Prince",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_01-02-03_twain.ogg"
      },
      {
        "title": "04 - The Prince / 05 - Tom as a patrician",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_04-05_twain.ogg"
      },
      {
        "title": "06 - Tom receives instructions",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_06_twain.ogg"
      },
      {
        "title": "07 - Tom's first royal dinner / 08 - The question of the Seal",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_07-08_twain.ogg"
      },
      {
        "title": "09 - The river pageant / 10 - The Prince in the toils",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_09-10_twain.ogg"
      },
      {
        "title": "11 - At Guildhall",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_11_twain.ogg"
      },
      {
        "title": "12 - The Prince and his deliverer",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_12_twain.ogg"
      },
      {
        "title": "13 - The disappearance of the Prince",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_13_twain.ogg"
      },
      {
        "title": "14 - 'Le Roi est mortÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂÃÂvive le Roi'",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_14_twain.ogg"
      },
      {
        "title": "15 - Tom as King",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_15_twain.ogg"
      },
      {
        "title": "16 - The state dinner / 17 - Foo-foo the First",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_16-17_twain.ogg"
      },
      {
        "title": "18 - The Prince with the tramps / 19 - The Prince with the peasants",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_18-19_twain.ogg"
      },
      {
        "title": "20 - The Prince and the hermit / 21 - Hendon to the rescue",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_20-21_twain.ogg"
      },
      {
        "title": "22 - A victim of treachery / 23 - The Prince a prisoner",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_22-23_twain.ogg"
      },
      {
        "title": "24 - The escape / 25 - Hendon Hall",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_24-25_twain.ogg"
      },
      {
        "title": "26 - Disowned / 27 - In prison",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_26-27_twain.ogg"
      },
      {
        "title": "28 - The sacrifice / 29 - To London / 30 - Tom's progress",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_28-29-30_twain.ogg"
      },
      {
        "title": "31 - The Recognition procession",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_31_twain.ogg"
      },
      {
        "title": "32 - Coronation Day",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_32_twain.ogg"
      },
      {
        "title": "33 - Edward as King / Conclusion - Justice and Retribution",
        "url": "https://dn601309.us.archive.org/0/items/prince_and_pauper_librivox/Prince_33-Conc_twain.ogg"
      }
    ]
  },
  {
    "id": "secret_garden_librivox",
    "title": "The Secret Garden",
    "author": "Frances Hodgson Burnett",
    "reader": "Kara Shallenberg",
    "runtime": "9:08:25",
    "server": "dn801702.us.archive.org",
    "cover": "#685141",
    "chapters": [
      {
        "title": "01 - There is No One Left",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_01_burnett.ogg"
      },
      {
        "title": "02 - Mistress Mary Quite Contrary",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_02_burnett.ogg"
      },
      {
        "title": "03 - Across the Moor",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_03_burnett.ogg"
      },
      {
        "title": "04 - Martha",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_04_burnett.ogg"
      },
      {
        "title": "05 - The Cry in the Corridor",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_05_burnett.ogg"
      },
      {
        "title": "06 - There was Someone Crying, There Was!",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_06_burnett.ogg"
      },
      {
        "title": "07 - The Key to the Garden",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_07_burnett.ogg"
      },
      {
        "title": "08 - The Robin Who Showed the Way",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_08_burnett.ogg"
      },
      {
        "title": "09 - The Strangest House Anyone Ever Lived In",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_09_burnett.ogg"
      },
      {
        "title": "10 - Dickon",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_10_burnett.ogg"
      },
      {
        "title": "11 - The Nest of the Missel Thrush",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_11_burnett.ogg"
      },
      {
        "title": "12 - 'Might I have a Bit of Earth?'",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_12_burnett.ogg"
      },
      {
        "title": "13 - 'I Am Colin'",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_13_burnett.ogg"
      },
      {
        "title": "14 - A Young Rajah",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_14_burnett.ogg"
      },
      {
        "title": "15 - Nest Building",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_15_burnett.ogg"
      },
      {
        "title": "16 - 'I Won't' Said Mary",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_16_burnett.ogg"
      },
      {
        "title": "17 - A Tantrum",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_17_burnett.ogg"
      },
      {
        "title": "18 - 'Tha' Munnot Waste no Time'",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_18_burnett.ogg"
      },
      {
        "title": "19 - 'It Has Come!'",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_19_burnett.ogg"
      },
      {
        "title": "20 - 'I Shall Live Forever - and Ever - and Ever!'",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_20_burnett.ogg"
      },
      {
        "title": "21 - Ben Weatherstaff",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_21_burnett.ogg"
      },
      {
        "title": "22 - When the Sun Went Down",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_22_burnett.ogg"
      },
      {
        "title": "23 - Magic",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_23_burnett.ogg"
      },
      {
        "title": "24 - 'Let Them Laugh'",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_24_burnett.ogg"
      },
      {
        "title": "25 - The Curtain",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_25_burnett.ogg"
      },
      {
        "title": "26 - 'It's Mother!'",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_26_burnett.ogg"
      },
      {
        "title": "27 - In The Garden",
        "url": "https://dn801702.us.archive.org/0/items/secret_garden_librivox/secretgarden_27_burnett.ogg"
      }
    ]
  },
  {
    "id": "0_sense_and_sensibility_librivox",
    "title": "Sense and Sensibility",
    "author": "Jane Austen",
    "reader": "LibriVox Volunteers",
    "runtime": "12:11:09",
    "server": "dn801203.us.archive.org",
    "cover": "#565557",
    "chapters": [
      {
        "title": "Chapter 01",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_01_austen.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_02_austen.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_03_austen.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_04_austen.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_05_austen.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_06_austen.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_07_austen.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_08_austen.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_09_austen.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_10_austen.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_11_austen.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_12_austen.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_13_austen.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_14_austen.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_15_austen.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_16_austen.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_17_austen.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_18_austen.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_19_austen.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_20_austen.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_21_austen.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_22_austen.ogg"
      },
      {
        "title": "Chapter 23",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_23_austen.ogg"
      },
      {
        "title": "Chapter 24",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_24_austen.ogg"
      },
      {
        "title": "Chapter 25",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_25_austen.ogg"
      },
      {
        "title": "Chapter 26",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_26_austen.ogg"
      },
      {
        "title": "Chapter 27",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_27_austen.ogg"
      },
      {
        "title": "Chapter 28",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_28_austen.ogg"
      },
      {
        "title": "Chapter 29",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_29_austen.ogg"
      },
      {
        "title": "Chapter 30",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_30_austen.ogg"
      },
      {
        "title": "Chapter 31",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_31_austen.ogg"
      },
      {
        "title": "Chapter 32",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_32_austen.ogg"
      },
      {
        "title": "Chapter 33",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_33_austen.ogg"
      },
      {
        "title": "Chapter 34",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_34_austen.ogg"
      },
      {
        "title": "Chapter 35",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_35_austen.ogg"
      },
      {
        "title": "Chapter 36",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_36_austen.ogg"
      },
      {
        "title": "Chapter 37",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_37_austen.ogg"
      },
      {
        "title": "Chapter 38",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_38_austen.ogg"
      },
      {
        "title": "Chapter 39",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_39_austen.ogg"
      },
      {
        "title": "Chapter 40",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_40_austen.ogg"
      },
      {
        "title": "Chapter 41",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_41_austen.ogg"
      },
      {
        "title": "Chapter 42",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_42_austen.ogg"
      },
      {
        "title": "Chapter 43",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_43_austen.ogg"
      },
      {
        "title": "Chapter 44",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_44_austen.ogg"
      },
      {
        "title": "Chapter 45",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_45_austen.ogg"
      },
      {
        "title": "Chapter 46",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_46_austen.ogg"
      },
      {
        "title": "Chapter 47",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_47_austen.ogg"
      },
      {
        "title": "Chapter 48",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_48_austen.ogg"
      },
      {
        "title": "Chapter 49",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_49_austen.ogg"
      },
      {
        "title": "Chapter 50",
        "url": "https://dn801203.us.archive.org/0/items/0_sense_and_sensibility_librivox/senseandsensibility_50_austen.ogg"
      }
    ]
  },
  {
    "id": "taras_bulba_1703_librivox",
    "title": "Taras Bulba and Other Tales",
    "author": "Nikolai Gogol",
    "reader": "LibriVox Volunteers",
    "runtime": "12:30:01",
    "server": "dn801700.us.archive.org",
    "cover": "#5F5442",
    "chapters": [
      {
        "title": "00 - Introduction",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_00_gogol.ogg"
      },
      {
        "title": "01 - Taras Bulba Chapter I",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_01_gogol.ogg"
      },
      {
        "title": "02 - Taras Bulba Chapter II",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_02_gogol.ogg"
      },
      {
        "title": "03 - Taras Bulba Chapter III",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_03_gogol.ogg"
      },
      {
        "title": "04 - Taras Bulba Chapter IV",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_04_gogol.ogg"
      },
      {
        "title": "05 - Taras Bulba Chapter V",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_05_gogol.ogg"
      },
      {
        "title": "06 - Taras Bulba Chapter VI",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_06_gogol.ogg"
      },
      {
        "title": "07 - Taras Bulba Chapter VII",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_07_gogol.ogg"
      },
      {
        "title": "08 - Taras Bulba Chapter VIII",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_08_gogol.ogg"
      },
      {
        "title": "09 - Taras Bulba Chapter IX",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_09_gogol.ogg"
      },
      {
        "title": "10 - Taras Bulba Chapter X",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_10_gogol.ogg"
      },
      {
        "title": "11 - Taras Bulba Chapter XI",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_11_gogol.ogg"
      },
      {
        "title": "12 - Taras Bulba Chapter XII",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_12_gogol.ogg"
      },
      {
        "title": "13 - St. John's Eve",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_13_gogol.ogg"
      },
      {
        "title": "14 - The Cloak Part I",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_14_gogol.ogg"
      },
      {
        "title": "15 - The Cloak Part II",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_15_gogol.ogg"
      },
      {
        "title": "16 - How The Two Ivans Quarrelled Chapter I",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_16_gogol.ogg"
      },
      {
        "title": "17 - How The Two Ivans Quarrelled Chapter II",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_17_gogol.ogg"
      },
      {
        "title": "18 - How The Two Ivans Quarrelled Chapter III",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_18_gogol.ogg"
      },
      {
        "title": "19 - How The Two Ivans Quarrelled Chapter IV",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_19_gogol.ogg"
      },
      {
        "title": "20 - How The Two Ivans Quarrelled Chapter V",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_20_gogol.ogg"
      },
      {
        "title": "21 - How The Two Ivans Quarrelled Chapter VI",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_21_gogol.ogg"
      },
      {
        "title": "22 - How The Two Ivans Quarrelled Chapter VII",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_22_gogol.ogg"
      },
      {
        "title": "23 - The Mysterious Portrait Part I, Part 1",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_23_gogol.ogg"
      },
      {
        "title": "24 - The Mysterious Portrait Part I, Part 2",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_24_gogol.ogg"
      },
      {
        "title": "25 - The Mysterious Portrait Part II",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_25_gogol.ogg"
      },
      {
        "title": "26 - The Calash",
        "url": "https://dn801700.us.archive.org/0/items/taras_bulba_1703_librivox/tarasbulba_26_gogol.ogg"
      }
    ]
  },
  {
    "id": "three_musketeers_0712_librivox",
    "title": "The Three Musketeers",
    "author": "Alexandre Dumas",
    "reader": "LibriVox Volunteers",
    "runtime": "24:49:46",
    "server": "dn801300.us.archive.org",
    "cover": "#5E553D",
    "chapters": [
      {
        "title": "00 - Author's Preface",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_00_dumas.ogg"
      },
      {
        "title": "01 - The Three Presents of D'Artagnan the Elder",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_01_dumas.ogg"
      },
      {
        "title": "02 - The Antechamber of M. De Treville",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_02_dumas.ogg"
      },
      {
        "title": "03 - The Audience",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_03_dumas.ogg"
      },
      {
        "title": "04 - The Shoulder of Athos, The Baldric of Porthos and the Handerchief of Aramis",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_04_dumas.ogg"
      },
      {
        "title": "05 - The King's Musketeers and the Cardinal's Guards",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_05_dumas.ogg"
      },
      {
        "title": "06 - His Majesty King Louis XIII",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_06_dumas.ogg"
      },
      {
        "title": "07 - The Interior of 'The Musketeers'",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_07_dumas.ogg"
      },
      {
        "title": "08 - Concerning A Court Intrigue",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_08_dumas.ogg"
      },
      {
        "title": "09 - D'Artagnan Shows HImself",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_09_dumas.ogg"
      },
      {
        "title": "10 - A Mousetrap in the Seventeenth Century",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_10_dumas.ogg"
      },
      {
        "title": "11 - In Which the Plot Thickens",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_11_dumas.ogg"
      },
      {
        "title": "12 - George Villiers, Duke of Buckingham",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_12_dumas.ogg"
      },
      {
        "title": "13 - Monsieur Bonacieux",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_13_dumas.ogg"
      },
      {
        "title": "14 - The Man of Meung",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_14_dumas.ogg"
      },
      {
        "title": "15 - Men of the Robe and Men of the Sword",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_15_dumas.ogg"
      },
      {
        "title": "16 - M. Seguier, Keeper of the Seals, Looks More Than Once for the Bell in Order to Ring It, As He Did Before",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_16_dumas.ogg"
      },
      {
        "title": "17 - Bonacieux at Home",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_17_dumas.ogg"
      },
      {
        "title": "18 - Lover and Husband",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_18_dumas.ogg"
      },
      {
        "title": "19 - Plan of Campaign",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_19_dumas.ogg"
      },
      {
        "title": "20 - The Journey",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_20_dumas.ogg"
      },
      {
        "title": "21 - The Countess de Winter",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_21_dumas.ogg"
      },
      {
        "title": "22 - The Ballet of La Merlaison",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_22_dumas.ogg"
      },
      {
        "title": "23 - The Rendevous",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_23_dumas.ogg"
      },
      {
        "title": "24 - The Pavilion",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_24_dumas.ogg"
      },
      {
        "title": "25 - Porthos",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_25_dumas.ogg"
      },
      {
        "title": "26 - Aramis and His Thesis",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_26_dumas.ogg"
      },
      {
        "title": "27 - The Wife of Athos",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_27_dumas.ogg"
      },
      {
        "title": "28 - The Return",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_28_dumas.ogg"
      },
      {
        "title": "29 - Hunting for the Equipments",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_29_dumas.ogg"
      },
      {
        "title": "30 - D'Artagnan and the Englishman",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_30_dumas.ogg"
      },
      {
        "title": "31 - English and French",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_31_dumas.ogg"
      },
      {
        "title": "32 - A Procurator's Dinner",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_32_dumas.ogg"
      },
      {
        "title": "33 - Soubrette and Mistress",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_33_dumas.ogg"
      },
      {
        "title": "34 - In Which the Equipment of Aramis and Porthos is Treated of",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_34_dumas.ogg"
      },
      {
        "title": "35 - A Gascon A Match for Cupid",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_35_dumas.ogg"
      },
      {
        "title": "36 - Dream of Vengeance",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_36_dumas.ogg"
      },
      {
        "title": "37 - Milady's Secret",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_37_dumas.ogg"
      },
      {
        "title": "38 - How, Without Incommoding HImself, Athos Procured His Equipment",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_38_dumas.ogg"
      },
      {
        "title": "39 - A Terrible Vision",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_39_dumas.ogg"
      },
      {
        "title": "40 - A Vision",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_40_dumas.ogg"
      },
      {
        "title": "41 - The Seige of La Rochelle",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_41_dumas.ogg"
      },
      {
        "title": "42 - The Anjou Wine",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_42_dumas.ogg"
      },
      {
        "title": "43 - The Sign of the Red Dovecot",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_43_dumas.ogg"
      },
      {
        "title": "44 - The Utility of Stovepipes",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_44_dumas.ogg"
      },
      {
        "title": "45 - A Conjugal Scene",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_45_dumas.ogg"
      },
      {
        "title": "46 - The Bastion Saint-Gervais",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_46_dumas.ogg"
      },
      {
        "title": "47 - The Council of the Musketeers",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_47_dumas.ogg"
      },
      {
        "title": "48 - A Family Affair",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_48_dumas.ogg"
      },
      {
        "title": "49 - Fatality",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_49_dumas.ogg"
      },
      {
        "title": "50 - Chat Between Brother and Sister",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_50_dumas.ogg"
      },
      {
        "title": "51 - Officer",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_51_dumas.ogg"
      },
      {
        "title": "52 - Captivity: The First Day",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_52_dumas.ogg"
      },
      {
        "title": "53 - Captivity: The Second Day",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_53_dumas.ogg"
      },
      {
        "title": "54 - Captivity: The Third Day",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_54_dumas.ogg"
      },
      {
        "title": "55 - Captivity: The Fourth Day",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_55_dumas.ogg"
      },
      {
        "title": "56 - Captivity: The Fifth Day",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_56_dumas.ogg"
      },
      {
        "title": "57 - Means for Classical Tragedy",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_57_dumas.ogg"
      },
      {
        "title": "58 - Escape",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_58_dumas.ogg"
      },
      {
        "title": "59 - What Took Place at Portsmouth",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_59_dumas.ogg"
      },
      {
        "title": "60 - In France",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_60_dumas.ogg"
      },
      {
        "title": "61 - The Carmelite Convent at Bethune",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_61_dumas.ogg"
      },
      {
        "title": "62 - Two Varieties of Demons",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_62_dumas.ogg"
      },
      {
        "title": "63 - The Drop of Water",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_63_dumas.ogg"
      },
      {
        "title": "64 - The Man in the Red Cloak",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_64_dumas.ogg"
      },
      {
        "title": "65 - Trial",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_65_dumas.ogg"
      },
      {
        "title": "66 - Execution",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_66_dumas.ogg"
      },
      {
        "title": "67 - Conclusion",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_67_dumas.ogg"
      },
      {
        "title": "68 - Epilogue",
        "url": "https://dn801300.us.archive.org/0/items/three_musketeers_0712_librivox/three_musketeers_68_dumas.ogg"
      }
    ]
  },
  {
    "id": "20000_leagues_under_the_seas_librivox",
    "title": "Twenty Thousand Leagues Under the Seas",
    "author": "Jules Verne",
    "reader": "LibriVox Volunteers",
    "runtime": "16:30:09",
    "server": "dn801202.us.archive.org",
    "cover": "#575550",
    "chapters": [
      {
        "title": "1-01: A Runaway Reef",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-01_verne.ogg"
      },
      {
        "title": "1-02: The Pros and Cons",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-02_verne.ogg"
      },
      {
        "title": "1-03: As Master Wishes",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-03_verne.ogg"
      },
      {
        "title": "1-04: Ned Land",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-04_verne.ogg"
      },
      {
        "title": "1-05: At Random!",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-05_verne.ogg"
      },
      {
        "title": "1-06: At Full Steam",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-06_verne.ogg"
      },
      {
        "title": "1-07: A Whale of Unknown Species",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-07_verne.ogg"
      },
      {
        "title": "1-08: Mobilis in Mobili",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-08_verne.ogg"
      },
      {
        "title": "1-09: The Tantrums of Ned Land",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-09_verne.ogg"
      },
      {
        "title": "1-10: The Man of the Waters",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-10_verne.ogg"
      },
      {
        "title": "1-11: The Nautilus",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-11_verne.ogg"
      },
      {
        "title": "1-12: Everything through Electricity",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-12_verne.ogg"
      },
      {
        "title": "1-13: Some Figures",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-13_verne.ogg"
      },
      {
        "title": "1-14: The Black Current",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-14_verne.ogg"
      },
      {
        "title": "1-15: An Invitation in Writing",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-15_verne.ogg"
      },
      {
        "title": "1-16: Strolling the Plains",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-16_verne.ogg"
      },
      {
        "title": "1-17: An Underwater Forest",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-17_verne.ogg"
      },
      {
        "title": "1-18: Four Thousand Leagues Under the Pacific",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-18_verne.ogg"
      },
      {
        "title": "1-19: Vanikoro",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-19_verne.ogg"
      },
      {
        "title": "1-20: The Torres Strait",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-20_verne.ogg"
      },
      {
        "title": "1-21: Some Days Ashore",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-21_verne.ogg"
      },
      {
        "title": "1-22: The Lightning Bolts of Captain Nemo",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-22_verne.ogg"
      },
      {
        "title": "1-23: Aegri Somnia",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-23_verne.ogg"
      },
      {
        "title": "1-24: The Coral Realm",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_1-24_verne.ogg"
      },
      {
        "title": "2-01: The Indian Ocean",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-01_verne.ogg"
      },
      {
        "title": "2-02: A New Proposition from Captain Nemo",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-02_verne.ogg"
      },
      {
        "title": "2-03: A Pearl Worth Ten Million",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-03_verne.ogg"
      },
      {
        "title": "2-04: The Red Sea",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-04_verne.ogg"
      },
      {
        "title": "2-05: Arabian Tunnel",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-05_verne.ogg"
      },
      {
        "title": "2-06: The Greek Islands",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-06_verne.ogg"
      },
      {
        "title": "2-07: The Mediterranean in Forty-Eight Hours",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-07_verne.ogg"
      },
      {
        "title": "2-08: The Bay of Vigo",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-08_verne.ogg"
      },
      {
        "title": "2-09: A Lost Continent",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-09_verne.ogg"
      },
      {
        "title": "2-10: The Underwater Coalfields",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-10_verne.ogg"
      },
      {
        "title": "2-11: The Sargasso Sea",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-11_verne.ogg"
      },
      {
        "title": "2-12: Sperm Whales and Baleen Whales",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-12_verne.ogg"
      },
      {
        "title": "2-13: The Ice Bank",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-13_verne.ogg"
      },
      {
        "title": "2-14: The South Pole",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-14_verne.ogg"
      },
      {
        "title": "2-15: Accident or Incident?",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-15_verne.ogg"
      },
      {
        "title": "2-16: Shortage of Air",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-16_verne.ogg"
      },
      {
        "title": "2-17: From Cape Horn to the Amazon",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-17_verne.ogg"
      },
      {
        "title": "2-18: The Devilfish",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-18_verne.ogg"
      },
      {
        "title": "2-19: The Gulf Stream",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-19_verne.ogg"
      },
      {
        "title": "2-20: In Latitude 47 degrees 24' and Longitude 17 degrees 28'",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-20_verne.ogg"
      },
      {
        "title": "2-21: A Mass Execution",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-21_verne.ogg"
      },
      {
        "title": "2-22: The Last Words of Captain Nemo",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-22_verne.ogg"
      },
      {
        "title": "2-23: Conclusion",
        "url": "https://dn801202.us.archive.org/0/items/20000_leagues_under_the_seas_librivox/20000leaguesundertheseas_2-23_verne.ogg"
      }
    ]
  },
  {
    "id": "war_of_the_worlds_librivox",
    "title": "The War of the Worlds",
    "author": "H. G. Wells",
    "reader": "LibriVox Volunteers",
    "runtime": "6:43:20",
    "server": "dn601300.us.archive.org",
    "cover": "#555556",
    "chapters": [
      {
        "title": "The War of the Worlds - Book 1 - Chapter 01",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_01_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 02",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_02_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 03",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_03_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 04",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_04_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 05",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_05_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 06",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_06_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 07",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_07_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 08",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_08_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 09",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_09_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 10",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_10_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 11",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_11_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 12",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_12_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 13",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_13_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 14",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_14_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 15",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_15_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 16",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_16_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 1 - Chapter 17",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_17_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 2 - Chapter 01",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_18_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 2 - Chapter 02",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_19_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 2 - Chapter 03",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_20_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 2 - Chapter 04",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_21_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 2 - Chapter 05",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_22_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 2 - Chapter 06",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_23_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 2 - Chapter 07",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_24_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 2 - Chapter 08",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_25_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 2 - Chapter 09",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_26_wells.ogg"
      },
      {
        "title": "The War of the Worlds - Book 2 - Chapter 10",
        "url": "https://dn601300.us.archive.org/0/items/war_of_the_worlds_librivox/war_of_the_worlds_27_wells.ogg"
      }
    ]
  },
  {
    "id": "wind_in_the_willows_collab_librivox",
    "title": "The Wind in the Willows",
    "author": "Kenneth Grahame",
    "reader": "LibriVox Volunteers",
    "runtime": "6:30:07",
    "server": "dn801707.us.archive.org",
    "cover": "#62543E",
    "chapters": [
      {
        "title": "01 - The River Bank",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_01_grahame.ogg"
      },
      {
        "title": "02 - The Open Road",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_02_grahame.ogg"
      },
      {
        "title": "03 - The Wild Wood",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_03_grahame.ogg"
      },
      {
        "title": "04 - Mr. Badger",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_04_grahame.ogg"
      },
      {
        "title": "05 - Dulce Domum",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_05_grahame.ogg"
      },
      {
        "title": "06 - Mr. Toad",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_06_grahame.ogg"
      },
      {
        "title": "07 - The Piper at the Gates of Dawn",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_07_grahame.ogg"
      },
      {
        "title": "08 - Toad's Adventures",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_08_grahame.ogg"
      },
      {
        "title": "09 - Wayfarers All",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_09_grahame.ogg"
      },
      {
        "title": "10 - The Further Adventures of Toad",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_10_grahame.ogg"
      },
      {
        "title": "11 - Like Summer Tempests Came His Tears",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_11_grahame.ogg"
      },
      {
        "title": "12 - The Return of Ulysses",
        "url": "https://dn801707.us.archive.org/0/items/wind_in_the_willows_collab_librivox/wind_in_the_willows_12_grahame.ogg"
      }
    ]
  },
  {
    "id": "wizard_of_oz",
    "title": "The Wonderful Wizard of Oz",
    "author": "L. Frank Baum",
    "reader": "J. Hall",
    "runtime": "3:44:51",
    "server": "dn601703.us.archive.org",
    "cover": "#594E34",
    "chapters": [
      {
        "title": "00 - Introduction",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_00_baum.ogg"
      },
      {
        "title": "01 - TheCyclone",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_01_baum.ogg"
      },
      {
        "title": "02 - The Council with the Munchkins",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_02_baum.ogg"
      },
      {
        "title": "03 - How Dorothy Saved the Scarecrow",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_03_baum.ogg"
      },
      {
        "title": "04 - The Road Through the Forest",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_04_baum.ogg"
      },
      {
        "title": "05 - The Rescue of the Tin Woodman",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_05_baum.ogg"
      },
      {
        "title": "06 - The Cowardly Lion",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_06_baum.ogg"
      },
      {
        "title": "07 - The Journey to the Great Oz",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_07_baum.ogg"
      },
      {
        "title": "08 - The Deadly Poppy Field",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_08_baum.ogg"
      },
      {
        "title": "09 - The Queen of the Field Mice",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_09_baum.ogg"
      },
      {
        "title": "10 - The Guardian of the Gates",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_10_baum.ogg"
      },
      {
        "title": "11 - The Emerald City of Oz",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_11_baum.ogg"
      },
      {
        "title": "12 - The Search for the Wicked Witch",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_12_baum.ogg"
      },
      {
        "title": "13 - The Rescue",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_13_baum.ogg"
      },
      {
        "title": "14 - The Winged Monkeys",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_14_baum.ogg"
      },
      {
        "title": "15 - The Discovery of Oz the Terrible",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_15_baum.ogg"
      },
      {
        "title": "16 - The Magic Art of the Great Humbug",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_16_baum.ogg"
      },
      {
        "title": "17 - How the Balloon Was Launched",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_17_baum.ogg"
      },
      {
        "title": "18 - Away to the South",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_18_baum.ogg"
      },
      {
        "title": "19 - Attacked by the Fighting Trees",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_19_baum.ogg"
      },
      {
        "title": "20 - The Dainty China Country",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_20_baum.ogg"
      },
      {
        "title": "21 - The Lion Becomes the King of Beasts",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_21_baum.ogg"
      },
      {
        "title": "22 - The Country of the Quadlings",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_22_baum.ogg"
      },
      {
        "title": "23 - Glinda The Good Witch Grants Dorothy's Wish",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_23_baum.ogg"
      },
      {
        "title": "24 - Home Again",
        "url": "https://dn601703.us.archive.org/0/items/wizard_of_oz/wizardofoz_24_baum.ogg"
      }
    ]
  },
  {
    "id": "works_poe_raven_edition_vol1_1109",
    "title": "The Works of Edgar Allan Poe, Raven Edition, Volume 1",
    "author": "Edgar Allan Poe",
    "reader": "LibriVox Volunteers",
    "runtime": "10:00:35",
    "server": "dn601707.us.archive.org",
    "cover": "#765118",
    "chapters": [
      {
        "title": "01 - Edgar Allan Poe: An Appreciation",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_01_poe.ogg"
      },
      {
        "title": "02 - Edgar Allan Poe, by James Russell Lowell",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_02_poe.ogg"
      },
      {
        "title": "03 - Death of Edgar A. Poe, by N. P. Willis",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_03_poe.ogg"
      },
      {
        "title": "04 - The Unparalleled Adventures of One Hans Pfaal, Part 1",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_04_poe.ogg"
      },
      {
        "title": "05 - The Unparalleled Adventures of One Hans Pfaal, Part 2",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_05_poe.ogg"
      },
      {
        "title": "06 - The Unparalleled Adventures of One Hans Pfaal, Part 3",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_06_poe.ogg"
      },
      {
        "title": "07 - Notes to Hans Pfaal",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_07_poe.ogg"
      },
      {
        "title": "08 - The Gold-Bug, Part 1",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_08_poe.ogg"
      },
      {
        "title": "09 - The Gold-Bug, Part 2",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_09_poe.ogg"
      },
      {
        "title": "10 - Four Beasts in One - The Homo-Cameleopard",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_10_poe.ogg"
      },
      {
        "title": "11 - The Murders in the Rue Morgue, Part 1",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_11_poe.ogg"
      },
      {
        "title": "12 - The Murders in the Rue Morgue, Part 2",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_12_poe.ogg"
      },
      {
        "title": "13 - The Mystery of Marie Roget, Part 1",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_13_poe.ogg"
      },
      {
        "title": "14 - The Mystery of Marie Roget, Part 2",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_14_poe.ogg"
      },
      {
        "title": "15 - The Mystery of Marie Roget, Part 3",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_15_poe.ogg"
      },
      {
        "title": "16 - The Mystery of Marie Roget, Part 4",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_16_poe.ogg"
      },
      {
        "title": "17 - The Balloon-Hoax",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_17_poe.ogg"
      },
      {
        "title": "18 - Manuscript Found in a Bottle",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_18_poe.ogg"
      },
      {
        "title": "19 - The Oval Portrait",
        "url": "https://dn601707.us.archive.org/0/items/works_poe_raven_edition_vol1_1109/worksofpoevol1_19_poe.ogg"
      }
    ]
  },
  {
    "id": "works_poe_raven_edition_vol2_0912",
    "title": "The Works of Edgar Allan Poe, Raven Edition, Volume 2",
    "author": "Edgar Allan Poe",
    "reader": "LibriVox Volunteers",
    "runtime": "10:51:47",
    "server": "dn601701.us.archive.org",
    "cover": "#3A5E4B",
    "chapters": [
      {
        "title": "01 - The Purloined Letter",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_01_poe.ogg"
      },
      {
        "title": "02 - The Thousand and Second Tale of Scheherezade",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_02_poe.ogg"
      },
      {
        "title": "03 - A Descent into the Maelström",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_03_poe.ogg"
      },
      {
        "title": "04 - Von Kempelen and His Discovery",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_04_poe.ogg"
      },
      {
        "title": "05 - Mesmeric Revelation",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_05_poe.ogg"
      },
      {
        "title": "06 - The Facts in the Case of M. Valdemar",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_06_poe.ogg"
      },
      {
        "title": "07 - The Black Cat",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_07_poe.ogg"
      },
      {
        "title": "08 - The Fall of the House of Usher",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_08_poe.ogg"
      },
      {
        "title": "09 - Silence--A Fable",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_09_poe.ogg"
      },
      {
        "title": "10 - The Masque of the Red Death",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_10_poe.ogg"
      },
      {
        "title": "11 - The Cask of Amontillado",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_11_poe.ogg"
      },
      {
        "title": "12 - The Imp of the Perverse",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_12_poe.ogg"
      },
      {
        "title": "13 - The Island of the Fay",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_13_poe.ogg"
      },
      {
        "title": "14 - The Assignation",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_14_poe.ogg"
      },
      {
        "title": "15 - The Pit and the Pendulum",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_15_poe.ogg"
      },
      {
        "title": "16 - The Premature Burial",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_16_poe.ogg"
      },
      {
        "title": "17 - The Domain of Arnheim",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_17_poe.ogg"
      },
      {
        "title": "18 - Landor's Cottage",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_18_poe.ogg"
      },
      {
        "title": "19 - William Wilson",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_19_poe.ogg"
      },
      {
        "title": "20 - The Tell-Tale Heart",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_20_poe.ogg"
      },
      {
        "title": "21 - Berenice",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_21_poe.ogg"
      },
      {
        "title": "22 - Eleanora",
        "url": "https://dn601701.us.archive.org/0/items/works_poe_raven_edition_vol2_0912/ravencollectedpoevol2_22_poe.ogg"
      }
    ]
  },
  {
    "id": "worksofpoe_vol3_1301_librivox",
    "title": "The Works of Edgar Allan Poe, Raven Edition, Volume 3",
    "author": "Edgar Allan Poe",
    "reader": "LibriVox Volunteers",
    "runtime": "11:30:14",
    "server": "dn601302.us.archive.org",
    "cover": "#54564A",
    "chapters": [
      {
        "title": "00 - A. Gordon Pym Introduction",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_00_poe.ogg"
      },
      {
        "title": "01 - A. Gordon Pym Chapter 1",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_01_poe.ogg"
      },
      {
        "title": "02 - A. Gordon Pym Chapter 2",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_02_poe.ogg"
      },
      {
        "title": "03 - A. Gordon Pym Chapter 3",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_03_poe.ogg"
      },
      {
        "title": "04 - A. Gordon Pym Chapter 4",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_04_poe.ogg"
      },
      {
        "title": "05 - A. Gordon Pym Chapter 5",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_05_poe.ogg"
      },
      {
        "title": "06 - A. Gordon Pym Chapter 6",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_06_poe.ogg"
      },
      {
        "title": "07 - A. Gordon Pym Chapter 7",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_07_poe.ogg"
      },
      {
        "title": "08 - A. Gordon Pym Chapter 8",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_08_poe.ogg"
      },
      {
        "title": "09 - A. Gordon Pym Chapter 9",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_09_poe.ogg"
      },
      {
        "title": "10 - A. Gordon Pym Chapter 10",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_10_poe.ogg"
      },
      {
        "title": "11 - A. Gordon Pym Chapter 11",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_11_poe.ogg"
      },
      {
        "title": "12 - A. Gordon Pym Chapter 12",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_12_poe.ogg"
      },
      {
        "title": "13 - A. Gordon Pym Chapter 13",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_13_poe.ogg"
      },
      {
        "title": "14 - A. Gordon Pym Chapter 14",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_14_poe.ogg"
      },
      {
        "title": "15 - A. Gordon Pym Chapter 15",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_15_poe.ogg"
      },
      {
        "title": "16 - A. Gordon Pym Chapter 16",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_16_poe.ogg"
      },
      {
        "title": "17 - A. Gordon Pym Chapter 17",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_17_poe.ogg"
      },
      {
        "title": "18 - A. Gordon Pym Chapter 18",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_18_poe.ogg"
      },
      {
        "title": "19 - A. Gordon Pym Chapter 19",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_19_poe.ogg"
      },
      {
        "title": "20 - A. Gordon Pym Chapter 20",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_20_poe.ogg"
      },
      {
        "title": "21 - A. Gordon Pym Chapter 21",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_21_poe.ogg"
      },
      {
        "title": "22 - A. Gordon Pym Chapter 22",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_22_poe.ogg"
      },
      {
        "title": "23 - A. Gordon Pym Chapter 23",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_23_poe.ogg"
      },
      {
        "title": "24 - A. Gordon Pym Chapter 24",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_24_poe.ogg"
      },
      {
        "title": "25 - A. Gordon Pym Chapter 25",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_25_poe.ogg"
      },
      {
        "title": "26 - Ligeia",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_26_poe.ogg"
      },
      {
        "title": "27 - Morella",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_27_poe.ogg"
      },
      {
        "title": "28 - A Tale of the Ragged Mountains",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_28_poe.ogg"
      },
      {
        "title": "29 - The Spectacles, part 1",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_29_poe.ogg"
      },
      {
        "title": "30 - The Spectacles, part 2",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_30_poe.ogg"
      },
      {
        "title": "31 - King Pest",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_31_poe.ogg"
      },
      {
        "title": "32 - Three Sundays in a Week",
        "url": "https://dn601302.us.archive.org/0/items/worksofpoe_vol3_1301_librivox/worksofpoevol3_32_poe.ogg"
      }
    ]
  },
  {
    "id": "poeraven_vol4_1308_librivox",
    "title": "The Works of Edgar Allan Poe, Raven Edition, Volume 4",
    "author": "Edgar Allan Poe",
    "reader": "LibriVox Volunteers",
    "runtime": "9:16:55",
    "server": "dn601308.us.archive.org",
    "cover": "#655151",
    "chapters": [
      {
        "title": "01 - The Devil in the Belfry",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_01_poe.ogg"
      },
      {
        "title": "02 - Lionizing",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_02_poe.ogg"
      },
      {
        "title": "03 - X-ing a Paragraph",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_03_poe.ogg"
      },
      {
        "title": "04 - Metzengerstein",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_04_poe.ogg"
      },
      {
        "title": "05 - The System of Doctor Tarr and Professor Fether",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_05_poe.ogg"
      },
      {
        "title": "06 - How to Write a Blackwood Article",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_06_poe.ogg"
      },
      {
        "title": "07 - A Predicament",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_07_poe.ogg"
      },
      {
        "title": "08 - Mystification",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_08_poe.ogg"
      },
      {
        "title": "09 - Diddling",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_09_poe.ogg"
      },
      {
        "title": "10 - The Angel of the Odd",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_10_poe.ogg"
      },
      {
        "title": "11 - Mellonta Tauta",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_11_poe.ogg"
      },
      {
        "title": "12 - The Duc de l'Omelette",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_12_poe.ogg"
      },
      {
        "title": "13 - The Oblong Box",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_13_poe.ogg"
      },
      {
        "title": "14 - Loss of Breath",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_14_poe.ogg"
      },
      {
        "title": "15 - The Man That Was Used Up",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_15_poe.ogg"
      },
      {
        "title": "16 - The Business Man",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_16_poe.ogg"
      },
      {
        "title": "17 - The Landscape Garden",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_17_poe.ogg"
      },
      {
        "title": "18 - Maelzel's Chess Player, part 1",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_18_poe.ogg"
      },
      {
        "title": "19 - Maelzel's Chess Player, part 2",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_19_poe.ogg"
      },
      {
        "title": "20 - The Power of Words",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_20_poe.ogg"
      },
      {
        "title": "21 - The Colloquy of Monos and Una",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_21_poe.ogg"
      },
      {
        "title": "22 - The Conversation of Eiros and Charmion",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_22_poe.ogg"
      },
      {
        "title": "23 - Shadow - a Parable",
        "url": "https://dn601308.us.archive.org/0/items/poeraven_vol4_1308_librivox/workspoevol4_23_poe.ogg"
      }
    ]
  },
  {
    "id": "worksofpoe5_1311_librivox",
    "title": "The Works of Edgar Allan Poe, Raven Edition, Volume 5",
    "author": "Edgar Allan Poe",
    "reader": "LibriVox Volunteers",
    "runtime": "8:41:58",
    "server": "dn601306.us.archive.org",
    "cover": "#453023",
    "chapters": [
      {
        "title": "01 - Philosophy of Furniture",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_01_poe.ogg"
      },
      {
        "title": "02 - A Tale of Jerusalem",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_02_poe.ogg"
      },
      {
        "title": "03 - The Sphinx",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_03_poe.ogg"
      },
      {
        "title": "04 - Hop-Frog",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_04_poe.ogg"
      },
      {
        "title": "05 - The Man of the Crowd",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_05_poe.ogg"
      },
      {
        "title": "06 - Never Bet the Devil Your Head",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_06_poe.ogg"
      },
      {
        "title": "07 - Thou Art the Man",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_07_poe.ogg"
      },
      {
        "title": "08 - Why the Little Frenchman Wears his Hand in a Sling",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_08_poe.ogg"
      },
      {
        "title": "09 - Bon-Bon",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_09_poe.ogg"
      },
      {
        "title": "10 - Some Words with a Mummy",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_10_poe.ogg"
      },
      {
        "title": "11 - The Poetic Principle",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_11_poe.ogg"
      },
      {
        "title": "12 - Old English Poetry",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_12_poe.ogg"
      },
      {
        "title": "13 - Poems - Preface",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_13_poe.ogg"
      },
      {
        "title": "14 - The Raven",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_14_poe.ogg"
      },
      {
        "title": "15 - The Bells",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_15_poe.ogg"
      },
      {
        "title": "16 - Ulalume",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_16_poe.ogg"
      },
      {
        "title": "17 - To Helen I",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_17_poe.ogg"
      },
      {
        "title": "18 - Annabel Lee",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_18_poe.ogg"
      },
      {
        "title": "19 - A Valentine",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_19_poe.ogg"
      },
      {
        "title": "20 - An Enigma",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_20_poe.ogg"
      },
      {
        "title": "21 - To My Mother",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_21_poe.ogg"
      },
      {
        "title": "22 - For Annie",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_22_poe.ogg"
      },
      {
        "title": "23 - To F--",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_23_poe.ogg"
      },
      {
        "title": "24 - To Frances S. Osgood",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_24_poe.ogg"
      },
      {
        "title": "25 - Eldorado",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_25_poe.ogg"
      },
      {
        "title": "26 - Eulalie",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_26_poe.ogg"
      },
      {
        "title": "27 - A Dream within a Dream",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_27_poe.ogg"
      },
      {
        "title": "28 - To Marie Louise (Shew) I",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_28_poe.ogg"
      },
      {
        "title": "29 - To Marie Louise (Shew) II",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_29_poe.ogg"
      },
      {
        "title": "30 - The City in the Sea",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_30_poe.ogg"
      },
      {
        "title": "31 - The Sleeper",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_31_poe.ogg"
      },
      {
        "title": "32 - Bridal Ballad",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_32_poe.ogg"
      },
      {
        "title": "33 - Lenore",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_33_poe.ogg"
      },
      {
        "title": "34 - To One in Paradise",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_34_poe.ogg"
      },
      {
        "title": "35 - The Coliseum",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_35_poe.ogg"
      },
      {
        "title": "36 - The Haunted Palace",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_36_poe.ogg"
      },
      {
        "title": "37 - The Conqueror Worm",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_37_poe.ogg"
      },
      {
        "title": "38 - Silence",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_38_poe.ogg"
      },
      {
        "title": "39 - Dream-Land",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_39_poe.ogg"
      },
      {
        "title": "40 - Hymn",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_40_poe.ogg"
      },
      {
        "title": "41 - To Zante",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_41_poe.ogg"
      },
      {
        "title": "42 - Scenes from 'Politian'",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_42_poe.ogg"
      },
      {
        "title": "43 - Letter to Mr. B--",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_43_poe.ogg"
      },
      {
        "title": "44 - Sonnet - to Science",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_44_poe.ogg"
      },
      {
        "title": "45 - Al Aaraaf",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_45_poe.ogg"
      },
      {
        "title": "46 - Tamerlane",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_46_poe.ogg"
      },
      {
        "title": "47 - To Helen II",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_47_poe.ogg"
      },
      {
        "title": "48 - The Valley of Unrest",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_48_poe.ogg"
      },
      {
        "title": "49 - Israfel",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_49_poe.ogg"
      },
      {
        "title": "50 - To --- I",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_50_poe.ogg"
      },
      {
        "title": "51 - To --- II",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_51_poe.ogg"
      },
      {
        "title": "52 - To the River ---",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_52_poe.ogg"
      },
      {
        "title": "53 - Song",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_53_poe.ogg"
      },
      {
        "title": "54 - Spirits of the Dead",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_54_poe.ogg"
      },
      {
        "title": "55 - A Dream",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_55_poe.ogg"
      },
      {
        "title": "56 - Romance",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_56_poe.ogg"
      },
      {
        "title": "57 - Fairy-Land",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_57_poe.ogg"
      },
      {
        "title": "58 - The Lake --- to ---",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_58_poe.ogg"
      },
      {
        "title": "59 - Evening Star",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_59_poe.ogg"
      },
      {
        "title": "60 - 'The Happiest Day'",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_60_poe.ogg"
      },
      {
        "title": "61 - Imitation",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_61_poe.ogg"
      },
      {
        "title": "62 - Hymn to Aristogeiton and Harmodius",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_62_poe.ogg"
      },
      {
        "title": "63 - Dreams",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_63_poe.ogg"
      },
      {
        "title": "64 - 'In Youth I Have Known One'",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_64_poe.ogg"
      },
      {
        "title": "65 - A Paean",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_65_poe.ogg"
      },
      {
        "title": "66 - Alone",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_66_poe.ogg"
      },
      {
        "title": "67 - To Isadore",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_67_poe.ogg"
      },
      {
        "title": "68 - The Village Street",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_68_poe.ogg"
      },
      {
        "title": "69 - 69 - The Forest Reverie",
        "url": "https://dn601306.us.archive.org/0/items/worksofpoe5_1311_librivox/worksofpoevol5_69_poe.ogg"
      }
    ]
  },
  {
    "id": "300aesopsfables_ma_librivox",
    "title": "Aesop's Fables",
    "author": "Aesop",
    "reader": "Michael Armenta",
    "runtime": "5:54:14",
    "server": "dn601204.us.archive.org",
    "cover": "#555555",
    "chapters": [
      {
        "title": "00 - Preface",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_00_townsend.ogg"
      },
      {
        "title": "01 - Fables 1-20",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_01_townsend.ogg"
      },
      {
        "title": "02 - Fables 21-40",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_02_townsend.ogg"
      },
      {
        "title": "03 - Fables 41-60",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_03_townsend.ogg"
      },
      {
        "title": "04 - Fables 61 - 80",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_04_townsend.ogg"
      },
      {
        "title": "05 - Fables 81-100",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_05_townsend.ogg"
      },
      {
        "title": "06 - Fables 101 - 120",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_06_townsend.ogg"
      },
      {
        "title": "07 - Fables 121 - 140",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_07_townsend.ogg"
      },
      {
        "title": "08 - Fables 141 - 160",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_08_townsend.ogg"
      },
      {
        "title": "09 - Fables 161-180",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_09_townsend.ogg"
      },
      {
        "title": "10 - Fables 181 - 200",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_10_townsend.ogg"
      },
      {
        "title": "11 - Fables 201 - 220",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_11_townsend.ogg"
      },
      {
        "title": "12 - Fables 221 - 240",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_12_townsend.ogg"
      },
      {
        "title": "13 - Fables 241 - 260",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_13_townsend.ogg"
      },
      {
        "title": "14 - Fables 261 - 280",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_14_townsend.ogg"
      },
      {
        "title": "15 - Fables 281 - 300",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_15_townsend.ogg"
      },
      {
        "title": "16 - Fables 301 - 312",
        "url": "https://dn601204.us.archive.org/0/items/300aesopsfables_ma_librivox/threehundredaesopsfables_16_townsend.ogg"
      }
    ]
  },
  {
    "id": "voyage_beagle_0810_librivox",
    "title": "The Voyage of the Beagle",
    "author": "Charles Darwin",
    "reader": "LibriVox Volunteers",
    "runtime": "21:50:23",
    "server": "dn801301.us.archive.org",
    "cover": "#565366",
    "chapters": [
      {
        "title": "00 - Preface",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_00_darwin.ogg"
      },
      {
        "title": "01-1 - St. Jago and Cape De Verd Islands",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_01-1_darwin.ogg"
      },
      {
        "title": "01-2 - St. Jago and Cape De Verd Islands",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_01-2_darwin.ogg"
      },
      {
        "title": "02-1 - Rio de Janeiro",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_02-1_darwin.ogg"
      },
      {
        "title": "02-2 - Rio de Janeiro",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_02-2_darwin.ogg"
      },
      {
        "title": "03-1 - Maldonado",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_03-1_darwin.ogg"
      },
      {
        "title": "03-2 - Maldonado",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_03-2_darwin.ogg"
      },
      {
        "title": "04-1 - Rio Negro to Bahia Blanca",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_04-1_darwin.ogg"
      },
      {
        "title": "04-2 - Rio Negro to Bahia Blanca",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_04-2_darwin.ogg"
      },
      {
        "title": "05-1 - Bahia Blanca",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_05-1_darwin.ogg"
      },
      {
        "title": "05-2 - Bahia Blanca",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_05-2_darwin.ogg"
      },
      {
        "title": "06-1 - Bahia Blanca to Buenos Ayres",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_06-1_darwin.ogg"
      },
      {
        "title": "06-2 - Bahia Blanca to Buenos Ayres",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_06-2_darwin.ogg"
      },
      {
        "title": "07-1 - Buenos Ayres and St. Fe",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_07-1_darwin.ogg"
      },
      {
        "title": "07-2 - Buenos Ayres and St. Fe",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_07-2_darwin.ogg"
      },
      {
        "title": "08-1 - Banda Oriental and Patagonia",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_08-1_darwin.ogg"
      },
      {
        "title": "08-2 - Banda Oriental and Patagonia",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_08-2_darwin.ogg"
      },
      {
        "title": "08-3 - Banda Oriental and Patagonia",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_08-3_darwin.ogg"
      },
      {
        "title": "09-1 - Santa Cruz, Patagonia, and the Falkland Islands",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_09-1_darwin.ogg"
      },
      {
        "title": "09-2 - Santa Cruz, Patagonia, and the Falkland Islands",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_09-2_darwin.ogg"
      },
      {
        "title": "10-1 - Tierra del Fuego",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_10-1_darwin.ogg"
      },
      {
        "title": "10-2 - Tierra del Fuego",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_10-2_darwin.ogg"
      },
      {
        "title": "11-1 - Strait of Magellan and Climate of the Southern Coasts",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_11-1_darwin.ogg"
      },
      {
        "title": "11-2 - Strait of Magellan and Climate of the Southern Coasts",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_11-2_darwin.ogg"
      },
      {
        "title": "12-1 - Central Chile",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_12-1_darwin.ogg"
      },
      {
        "title": "12-2 - Central Chile",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_12-2_darwin.ogg"
      },
      {
        "title": "13-1 - Chiloe and Chonos Islands",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_13-1_darwin.ogg"
      },
      {
        "title": "13-2 - Chiloe and Chonos Islands",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_13-2_darwin.ogg"
      },
      {
        "title": "14-1 - Chiloe and Concepcion: Great Earthquake",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_14-1_darwin.ogg"
      },
      {
        "title": "14-2 - Chiloe and Concepcion: Great Earthquake",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_14-2_darwin.ogg"
      },
      {
        "title": "15-1 - Passage of the Cordillera",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_15-1_darwin.ogg"
      },
      {
        "title": "15-2 - Passage of the Cordillera",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_15-2_darwin.ogg"
      },
      {
        "title": "16-1 - Northern Chile and Peru",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_16-1_darwin.ogg"
      },
      {
        "title": "16-2 - Northern Chile and Peru",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_16-2_darwin.ogg"
      },
      {
        "title": "16-3 - Northern Chile and Peru",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_16-3_darwin.ogg"
      },
      {
        "title": "17-1 - Galapagos Archipelago",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_17-1_darwin.ogg"
      },
      {
        "title": "17-2 - Galapagos Archipelago",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_17-2_darwin.ogg"
      },
      {
        "title": "17-3 - Galapagos Archipelago",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_17-3_darwin.ogg"
      },
      {
        "title": "18-1 - Tahiti and New Zealand",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_18-1_darwin.ogg"
      },
      {
        "title": "18-2 - Tahiti and New Zealand",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_18-2_darwin.ogg"
      },
      {
        "title": "18-3 - Tahiti and New Zealand",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_18-3_darwin.ogg"
      },
      {
        "title": "19-1 - Australia",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_19-1_darwin.ogg"
      },
      {
        "title": "19-2 - Australia",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_19-2_darwin.ogg"
      },
      {
        "title": "20-1 - Keeling Island: Coral Formations",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_20-1_darwin.ogg"
      },
      {
        "title": "20-2 - Keeling Island: Coral Formations",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_20-2_darwin.ogg"
      },
      {
        "title": "20-3 - Keeling Island: Coral Formations",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_20-3_darwin.ogg"
      },
      {
        "title": "21-1 - Mauritius to England",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_21-1_darwin.ogg"
      },
      {
        "title": "21-2 - Mauritius to England",
        "url": "https://dn801301.us.archive.org/0/items/voyage_beagle_0810_librivox/voyageofthebeagle_21-2_darwin.ogg"
      }
    ]
  },
  {
    "id": "prince_librivox",
    "title": "The Prince",
    "author": "Niccolò Machiavelli",
    "reader": "LibriVox Volunteers",
    "runtime": "5:54:34",
    "server": "dn601701.us.archive.org",
    "cover": "#7B4C3B",
    "chapters": [
      {
        "title": "The Prince - Translator",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_00a_machiavelli.ogg"
      },
      {
        "title": "The Prince - The Man and His Work",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_00b_machiavelli.ogg"
      },
      {
        "title": "The Prince - Author",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_00c_machiavelli.ogg"
      },
      {
        "title": "The Prince - Ch. 01-03",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_01_machiavelli.ogg"
      },
      {
        "title": "The Prince - Ch. 04-06",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_02_machiavelli.ogg"
      },
      {
        "title": "The Prince - Ch. 07-08",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_03_machiavelli.ogg"
      },
      {
        "title": "The Prince - Ch. 09-11",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_04_machiavelli.ogg"
      },
      {
        "title": "The Prince - Ch. 12-13",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_05_machiavelli.ogg"
      },
      {
        "title": "The Prince - Ch. 14-16",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_06_machiavelli.ogg"
      },
      {
        "title": "The Prince - Ch. 17-18",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_07_machiavelli.ogg"
      },
      {
        "title": "The Prince - Ch. 19",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_08_machiavelli.ogg"
      },
      {
        "title": "The Prince - Ch. 20-22",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_09_machiavelli.ogg"
      },
      {
        "title": "The Prince - Ch. 23-26",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_10_machiavelli.ogg"
      },
      {
        "title": "The Prince - Appendix 01",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_11_machiavelli.ogg"
      },
      {
        "title": "The Life Of Castruccio Castracani Of Lucca",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_12a_machiavelli.ogg"
      },
      {
        "title": "The Life Of Castruccio Castracani Of Lucca",
        "url": "https://dn601701.us.archive.org/0/items/prince_librivox/prince_12b_machiavelli.ogg"
      }
    ]
  },
  {
    "id": "utopia_j_librivox",
    "title": "Utopia",
    "author": "Thomas More",
    "reader": "Jenilee",
    "runtime": "3:53:48",
    "server": "dn801307.us.archive.org",
    "cover": "#545556",
    "chapters": [
      {
        "title": "00 - Introduction",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_00_more.ogg"
      },
      {
        "title": "01 - Discourses of Raphael Hythloday, Part 1",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_01_more.ogg"
      },
      {
        "title": "02 - Discourses of Raphael Hythloday, Part 2",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_02_more.ogg"
      },
      {
        "title": "03 - Discourses of Raphael Hythloday, Part 3",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_03_more.ogg"
      },
      {
        "title": "04 - Of Their Towns, Particularly of Amaurot",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_04_more.ogg"
      },
      {
        "title": "05 - Of Their Magistrates",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_05_more.ogg"
      },
      {
        "title": "06 - Of Their Trades, and Manner of Life",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_06_more.ogg"
      },
      {
        "title": "07 - Of Their Traffic",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_07_more.ogg"
      },
      {
        "title": "08 - Of the Travelling of the Utopians",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_08_more.ogg"
      },
      {
        "title": "09 - Of Their Slaves and of Their Marriages",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_09_more.ogg"
      },
      {
        "title": "10 - Of Their Military Discipline",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_10_more.ogg"
      },
      {
        "title": "11 - Of the Religions of the Utopians",
        "url": "https://dn801307.us.archive.org/0/items/utopia_j_librivox/utopia_11_more.ogg"
      }
    ]
  },
  {
    "id": "beowulf_te_librivox",
    "title": "Beowulf",
    "author": "Anonymous",
    "reader": "Tad E.",
    "runtime": "2:45:49",
    "server": "dn801705.us.archive.org",
    "cover": "#4B3B2D",
    "chapters": [
      {
        "title": "01 - Prelude-Section 2",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_01_gummerre.ogg"
      },
      {
        "title": "02 - Sections 3-5",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_02_gummerre.ogg"
      },
      {
        "title": "03 - Sections 6-8",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_03_gummerre.ogg"
      },
      {
        "title": "04 - Sections 9-11",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_04_gummerre.ogg"
      },
      {
        "title": "05 - Sections 12-14",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_05_gummerre.ogg"
      },
      {
        "title": "06 - Sections 15-17",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_06_gummerre.ogg"
      },
      {
        "title": "07 - Sections 18-20",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_07_gummerre.ogg"
      },
      {
        "title": "08 - Sections 21-23",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_08_gummerre.ogg"
      },
      {
        "title": "09 - Sections 24-26",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_09_gummerre.ogg"
      },
      {
        "title": "10 - Sections 27-29",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_10_gummerre.ogg"
      },
      {
        "title": "11 - Sections 30-32",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_11_gummerre.ogg"
      },
      {
        "title": "12 - Sections 33-35",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_12_gummerre.ogg"
      },
      {
        "title": "13 - Sections 36-38",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_13_gummerre.ogg"
      },
      {
        "title": "14 - Sections 39-41",
        "url": "https://dn801705.us.archive.org/0/items/beowulf_te_librivox/beowulf_14_gummerre.ogg"
      }
    ]
  },
  {
    "id": "war_and_peace_01_librivox",
    "title": "War and Peace",
    "author": "Leo Tolstoy",
    "reader": "LibriVox Volunteers",
    "runtime": "64:36:04",
    "server": "dn801302.us.archive.org",
    "cover": "#5A544D",
    "chapters": [
      {
        "title": "Chapter 01",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_20_tolstoy.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_21_tolstoy.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_22_tolstoy.ogg"
      },
      {
        "title": "Chapter 23",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_23_tolstoy.ogg"
      },
      {
        "title": "Chapter 24",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_24_tolstoy.ogg"
      },
      {
        "title": "Chapter 25",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_25_tolstoy.ogg"
      },
      {
        "title": "Chapter 26",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_26_tolstoy.ogg"
      },
      {
        "title": "Chapter 27",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_27_tolstoy.ogg"
      },
      {
        "title": "Chapter 28",
        "url": "https://dn801302.us.archive.org/0/items/war_and_peace_01_librivox/war_and_peace_01_28_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_20_tolstoy.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801709.us.archive.org/0/items/war_and_peace_02_0801_librivox/war_and_peace_02_21_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn601300.us.archive.org/0/items/war_and_peace_03_0712_librivox/war_and_peace_03_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801703.us.archive.org/0/items/war_and_peace_04_0802_librivox/war_and_peace_04_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_20_tolstoy.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_21_tolstoy.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn801706.us.archive.org/0/items/war_and_peace_05_0805_librivox/war_and_peace_05_22_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_20_tolstoy.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_21_tolstoy.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_22_tolstoy.ogg"
      },
      {
        "title": "Chapter 23",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_23_tolstoy.ogg"
      },
      {
        "title": "Chapter 24",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_24_tolstoy.ogg"
      },
      {
        "title": "Chapter 25",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_25_tolstoy.ogg"
      },
      {
        "title": "Chapter 26",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_06_0808_librivox/war_and_peace_06_26_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801309.us.archive.org/0/items/war_and_peace_07_0808_librivox/war_and_peace_07_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_20_tolstoy.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_21_tolstoy.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn801305.us.archive.org/0/items/war_and_peace_08_0810_librivox/war_and_peace_08_22_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_20_tolstoy.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_21_tolstoy.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_22_tolstoy.ogg"
      },
      {
        "title": "Chapter 23",
        "url": "https://dn801701.us.archive.org/0/items/war_and_peace_09_0811_librivox/war_and_peace_09_23_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_20_tolstoy.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_21_tolstoy.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_22_tolstoy.ogg"
      },
      {
        "title": "Chapter 23",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_23_tolstoy.ogg"
      },
      {
        "title": "Chapter 24",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_24_tolstoy.ogg"
      },
      {
        "title": "Chapter 25",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_25_tolstoy.ogg"
      },
      {
        "title": "Chapter 26",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_26_tolstoy.ogg"
      },
      {
        "title": "Chapter 27",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_27_tolstoy.ogg"
      },
      {
        "title": "Chapter 28",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_28_tolstoy.ogg"
      },
      {
        "title": "Chapter 29",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_29_tolstoy.ogg"
      },
      {
        "title": "Chapter 30",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_30_tolstoy.ogg"
      },
      {
        "title": "Chapter 31",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_31_tolstoy.ogg"
      },
      {
        "title": "Chapter 32",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_32_tolstoy.ogg"
      },
      {
        "title": "Chapter 33",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_33_tolstoy.ogg"
      },
      {
        "title": "Chapter 34",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_34_tolstoy.ogg"
      },
      {
        "title": "Chapter 35",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_35_tolstoy.ogg"
      },
      {
        "title": "Chapter 36",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_36_tolstoy.ogg"
      },
      {
        "title": "Chapter 37",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_37_tolstoy.ogg"
      },
      {
        "title": "Chapter 38",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_38_tolstoy.ogg"
      },
      {
        "title": "Chapter 39",
        "url": "https://dn801307.us.archive.org/0/items/war_and_peace_10_0904_librivox/war_and_peace_10_39_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_20_tolstoy.ogg"
      },
      {
        "title": "Chapter 21",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_21_tolstoy.ogg"
      },
      {
        "title": "Chapter 22",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_22_tolstoy.ogg"
      },
      {
        "title": "Chapter 23",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_23_tolstoy.ogg"
      },
      {
        "title": "Chapter 24",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_24_tolstoy.ogg"
      },
      {
        "title": "Chapter 25",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_25_tolstoy.ogg"
      },
      {
        "title": "Chapter 26",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_26_tolstoy.ogg"
      },
      {
        "title": "Chapter 27",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_27_tolstoy.ogg"
      },
      {
        "title": "Chapter 28",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_28_tolstoy.ogg"
      },
      {
        "title": "Chapter 29",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_29_tolstoy.ogg"
      },
      {
        "title": "Chapter 30",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_30_tolstoy.ogg"
      },
      {
        "title": "Chapter 31",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_31_tolstoy.ogg"
      },
      {
        "title": "Chapter 32",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_32_tolstoy.ogg"
      },
      {
        "title": "Chapter 33",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_33_tolstoy.ogg"
      },
      {
        "title": "Chapter 34",
        "url": "https://dn801308.us.archive.org/0/items/war_and_peace_11_0909/war_and_peace_11_34_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn601707.us.archive.org/0/items/war_and_peace_12_0911_librivox/war_and_peace_12_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn601708.us.archive.org/0/items/war_and_peace_13_0912_librivox/war_and_peace_13_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn801705.us.archive.org/0/items/war_and_peace_14_1003_librivox/war_and_peace_14_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 17",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_17_tolstoy.ogg"
      },
      {
        "title": "Chapter 18",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_18_tolstoy.ogg"
      },
      {
        "title": "Chapter 19",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_19_tolstoy.ogg"
      },
      {
        "title": "Chapter 20",
        "url": "https://dn601703.us.archive.org/0/items/war_and_peace_15_1105_librivox/war_and_peace_15_20_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_12_tolstoy.ogg"
      },
      {
        "title": "Chapter 13",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_13_tolstoy.ogg"
      },
      {
        "title": "Chapter 14",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_14_tolstoy.ogg"
      },
      {
        "title": "Chapter 15",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_15_tolstoy.ogg"
      },
      {
        "title": "Chapter 16",
        "url": "https://dn601308.us.archive.org/0/items/war_and_peace_16_1105_librivox/war_and_peace_16_16_tolstoy.ogg"
      },
      {
        "title": "Chapter 01",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_01_tolstoy.ogg"
      },
      {
        "title": "Chapter 02",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_02_tolstoy.ogg"
      },
      {
        "title": "Chapter 03",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_03_tolstoy.ogg"
      },
      {
        "title": "Chapter 04",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_04_tolstoy.ogg"
      },
      {
        "title": "Chapter 05",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_05_tolstoy.ogg"
      },
      {
        "title": "Chapter 06",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_06_tolstoy.ogg"
      },
      {
        "title": "Chapter 07",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_07_tolstoy.ogg"
      },
      {
        "title": "Chapter 08",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_08_tolstoy.ogg"
      },
      {
        "title": "Chapter 09",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_09_tolstoy.ogg"
      },
      {
        "title": "Chapter 10",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_10_tolstoy.ogg"
      },
      {
        "title": "Chapter 11",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_11_tolstoy.ogg"
      },
      {
        "title": "Chapter 12",
        "url": "https://dn601304.us.archive.org/0/items/war_and_peace_17_1105_librivox/war_and_peace_17_12_tolstoy.ogg"
      }
    ]
  },
  {
    "id": "annakarenina1_1011_librivox",
    "title": "Anna Karenina",
    "author": "Leo Tolstoy",
    "reader": "LibriVox Volunteers",
    "runtime": "38:31:27",
    "server": "dn801707.us.archive.org",
    "cover": "#67523D",
    "chapters": [
      {
        "title": "Book 1 - Chapter 01",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_01_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 02",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_02_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 03",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_03_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 04",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_04_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 05",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_05_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 06",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_06_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 07",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_07_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 08",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_08_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 09",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_09_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 10",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_10_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 11",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_11_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 12",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_12_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 13",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_13_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 14",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_14_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 15",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_15_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 16",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_16_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 17",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_17_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 18",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_18_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 19",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_19_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 20",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_20_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 21",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_21_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 22",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_22_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 23",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_23_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 24",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_24_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 25",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_25_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 26",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_26_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 27",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_27_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 28",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_28_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 29",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_29_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 30",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_30_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 31",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_31_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 32",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_32_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 33",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_33_tolstoy.ogg"
      },
      {
        "title": "Book 1 - Chapter 34",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina1_1011_librivox/annakarenina1_34_tolstoy.ogg"
      },
      {
        "title": "01 - Chapter 01",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_01_tolstoy.ogg"
      },
      {
        "title": "02 - Chapter 02",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_02_tolstoy.ogg"
      },
      {
        "title": "03 - Chapter 03",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_03_tolstoy.ogg"
      },
      {
        "title": "04 - Chapter 04",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_04_tolstoy.ogg"
      },
      {
        "title": "05 - Chapter 05",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_05_tolstoy.ogg"
      },
      {
        "title": "06 - Chapter 06",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_06_tolstoy.ogg"
      },
      {
        "title": "07 - Chapter 07",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_07_tolstoy.ogg"
      },
      {
        "title": "08 - Chapter 08",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_08_tolstoy.ogg"
      },
      {
        "title": "09 - Chapter 09",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_09_tolstoy.ogg"
      },
      {
        "title": "10 - Chapter 10",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_10_tolstoy.ogg"
      },
      {
        "title": "11 - Chapter 11",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_11_tolstoy.ogg"
      },
      {
        "title": "12 - Chapter 12",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_12_tolstoy.ogg"
      },
      {
        "title": "13 - Chapter 13",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_13_tolstoy.ogg"
      },
      {
        "title": "14 - Chapter 14",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_14_tolstoy.ogg"
      },
      {
        "title": "15 - Chapter 15",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_15_tolstoy.ogg"
      },
      {
        "title": "16 - Chapter 16",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_16_tolstoy.ogg"
      },
      {
        "title": "17 - Chapter 17",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_17_tolstoy.ogg"
      },
      {
        "title": "18 - Chapter 18",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_18_tolstoy.ogg"
      },
      {
        "title": "19 - Chapter 19",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_19_tolstoy.ogg"
      },
      {
        "title": "20 - Chapter 20",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_20_tolstoy.ogg"
      },
      {
        "title": "21 - Chapter 21",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_21_tolstoy.ogg"
      },
      {
        "title": "22 - Chapter 22",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_22_tolstoy.ogg"
      },
      {
        "title": "23 - Chapter 23",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_23_tolstoy.ogg"
      },
      {
        "title": "24 - Chapter 24",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_24_tolstoy.ogg"
      },
      {
        "title": "25 - Chapter 25",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_25_tolstoy.ogg"
      },
      {
        "title": "26 - Chapter 26",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_26_tolstoy.ogg"
      },
      {
        "title": "27 - Chapter 27",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_27_tolstoy.ogg"
      },
      {
        "title": "28 - Chapter 28",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_28_tolstoy.ogg"
      },
      {
        "title": "29 - Chapter 29",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_29_tolstoy.ogg"
      },
      {
        "title": "30 - Chapter 30",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_30_tolstoy.ogg"
      },
      {
        "title": "31 - Chapter 31",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_31_tolstoy.ogg"
      },
      {
        "title": "32 - Chapter 32",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_32_tolstoy.ogg"
      },
      {
        "title": "33 - Chapter 33",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_33_tolstoy.ogg"
      },
      {
        "title": "34 - Chapter 34",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_34_tolstoy.ogg"
      },
      {
        "title": "35 - Chapter 35",
        "url": "https://dn801707.us.archive.org/0/items/annakarenina_2_1004_librivox/annakarenina2_35_tolstoy.ogg"
      },
      {
        "title": "01 - Chapter 1",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_01_tolstoy.ogg"
      },
      {
        "title": "02 - Chapter 2",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_02_tolstoy.ogg"
      },
      {
        "title": "03 - Chapter 3",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_03_tolstoy.ogg"
      },
      {
        "title": "04 - Chapter 4",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_04_tolstoy.ogg"
      },
      {
        "title": "05 - Chapter 5",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_05_tolstoy.ogg"
      },
      {
        "title": "06 - Chapter 06",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_06_tolstoy.ogg"
      },
      {
        "title": "07 - Chapter 07",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_07_tolstoy.ogg"
      },
      {
        "title": "08 - Chapter 08",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_08_tolstoy.ogg"
      },
      {
        "title": "09 - Chapter 9",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_09_tolstoy.ogg"
      },
      {
        "title": "10 - Chapter 10",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_10_tolstoy.ogg"
      },
      {
        "title": "11 - Chapter 11",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_11_tolstoy.ogg"
      },
      {
        "title": "12 - Chapter 12",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_12_tolstoy.ogg"
      },
      {
        "title": "13 - Chapter 13",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_13_tolstoy.ogg"
      },
      {
        "title": "14 - Chapter 14",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_14_tolstoy.ogg"
      },
      {
        "title": "15 - Chapter 15",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_15_tolstoy.ogg"
      },
      {
        "title": "16 - Chapter 16",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_16_tolstoy.ogg"
      },
      {
        "title": "17 - Chapter 17",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_17_tolstoy.ogg"
      },
      {
        "title": "18 - Chapter 18",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_18_tolstoy.ogg"
      },
      {
        "title": "19 - Chapter 19",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_19_tolstoy.ogg"
      },
      {
        "title": "20 - Chapter 20",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_20_tolstoy.ogg"
      },
      {
        "title": "21 - Chapter 21",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_21_tolstoy.ogg"
      },
      {
        "title": "22 - Chapter 22",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_22_tolstoy.ogg"
      },
      {
        "title": "23 - Chapter 23",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_23_tolstoy.ogg"
      },
      {
        "title": "24 - Chapter 24",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_24_tolstoy.ogg"
      },
      {
        "title": "25 - Chapter 25",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_25_tolstoy.ogg"
      },
      {
        "title": "26 - Chapter 26",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_26_tolstoy.ogg"
      },
      {
        "title": "27 - Chapter 27",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_27_tolstoy.ogg"
      },
      {
        "title": "28 - Chapter 28",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_28_tolstoy.ogg"
      },
      {
        "title": "29 - Chapter 29",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_29_tolstoy.ogg"
      },
      {
        "title": "30 - Chapter 30",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_30_tolstoy.ogg"
      },
      {
        "title": "31 - Chapter 31",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_31_tolstoy.ogg"
      },
      {
        "title": "32 - Chapter 32",
        "url": "https://dn601304.us.archive.org/0/items/annakarenina_3_1007_librivox/annakarenina3_32_tolstoy.ogg"
      },
      {
        "title": "01 - Chapter 1",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_01_tolstoy.ogg"
      },
      {
        "title": "02 - Chapter 2",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_02_tolstoy.ogg"
      },
      {
        "title": "03 - Chapter 3",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_03_tolstoy.ogg"
      },
      {
        "title": "04 - Chapter 4",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_04_tolstoy.ogg"
      },
      {
        "title": "05 - Chapter 5",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_05_tolstoy.ogg"
      },
      {
        "title": "06 - Chapter 6",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_06_tolstoy.ogg"
      },
      {
        "title": "07 - Chapter 7",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_07_tolstoy.ogg"
      },
      {
        "title": "08 - Chapter 8",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_08_tolstoy.ogg"
      },
      {
        "title": "09 - Chapter 9",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_09_tolstoy.ogg"
      },
      {
        "title": "10 - Chapter 10",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_10_tolstoy.ogg"
      },
      {
        "title": "11 - Chapter 11",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_11_tolstoy.ogg"
      },
      {
        "title": "12 - Chapter 12",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_12_tolstoy.ogg"
      },
      {
        "title": "13 - Chapter 13",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_13_tolstoy.ogg"
      },
      {
        "title": "14 - Chapter 14",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_14_tolstoy.ogg"
      },
      {
        "title": "15 - Chapter 15",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_15_tolstoy.ogg"
      },
      {
        "title": "16 - Chapter 16",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_16_tolstoy.ogg"
      },
      {
        "title": "17 - Chapter 17",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_17_tolstoy.ogg"
      },
      {
        "title": "18 - Chapter 18",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_18_tolstoy.ogg"
      },
      {
        "title": "19 - Chapter 19",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_19_tolstoy.ogg"
      },
      {
        "title": "20 - Chapter 20",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_20_tolstoy.ogg"
      },
      {
        "title": "21 - Chapter 21",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_21_tolstoy.ogg"
      },
      {
        "title": "22 - Chapter 22",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_22_tolstoy.ogg"
      },
      {
        "title": "23 - Chapter 23",
        "url": "https://dn801702.us.archive.org/0/items/annakarenina_4_1008_librivox/annakarenina4_23_tolstoy.ogg"
      },
      {
        "title": "01 - Book 5 Chapter 1",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_01_tolstoy.ogg"
      },
      {
        "title": "02 - Book 5 Chapter 2",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_02_tolstoy.ogg"
      },
      {
        "title": "03 - Book 5 Chapter 3",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_03_tolstoy.ogg"
      },
      {
        "title": "04 - Book 5 Chapter 4",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_04_tolstoy.ogg"
      },
      {
        "title": "05 - Book 5 Chapter 5",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_05_tolstoy.ogg"
      },
      {
        "title": "06 - Book 5 Chapter 6",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_06_tolstoy.ogg"
      },
      {
        "title": "07 - Book 5 Chapter 7",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_07_tolstoy.ogg"
      },
      {
        "title": "08 - Book 5 Chapter 8",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_08_tolstoy.ogg"
      },
      {
        "title": "09 - Book 5 Chapter 9",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_09_tolstoy.ogg"
      },
      {
        "title": "10 - Book 5 Chapter 10",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_10_tolstoy.ogg"
      },
      {
        "title": "11 - Book 5 Chapter 11",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_11_tolstoy.ogg"
      },
      {
        "title": "12 - Book 5 Chapter 12",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_12_tolstoy.ogg"
      },
      {
        "title": "13 - Book 5 Chapter 13",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_13_tolstoy.ogg"
      },
      {
        "title": "14 - Book 5 Chapter 14",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_14_tolstoy.ogg"
      },
      {
        "title": "15 - Book 5 Chapter 15",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_15_tolstoy.ogg"
      },
      {
        "title": "16 - Book 5 Chapter 16",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_16_tolstoy.ogg"
      },
      {
        "title": "17 - Book 5 Chapter 17",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_17_tolstoy.ogg"
      },
      {
        "title": "18 - Book 5 Chapter 18",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_18_tolstoy.ogg"
      },
      {
        "title": "19 - Book 5 Chapter 19",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_19_tolstoy.ogg"
      },
      {
        "title": "20 - Book 5 Chapter 20",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_20_tolstoy.ogg"
      },
      {
        "title": "21 - Book 5 Chapter 21",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_21_tolstoy.ogg"
      },
      {
        "title": "22 - Book 5 Chapter 22",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_22_tolstoy.ogg"
      },
      {
        "title": "23 - Book 5 Chapter 23",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_23_tolstoy.ogg"
      },
      {
        "title": "24 - Book 5 Chapter 24",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_24_tolstoy.ogg"
      },
      {
        "title": "25 - Book 5 Chapter 25",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_25_tolstoy.ogg"
      },
      {
        "title": "26 - Book 5 Chapter 26",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_26_tolstoy.ogg"
      },
      {
        "title": "27 - Book 5 Chapter 27",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_27_tolstoy.ogg"
      },
      {
        "title": "28 - Book 5 Chapter 28",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_28_tolstoy.ogg"
      },
      {
        "title": "29 - Book 5 Chapter 29",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_29_tolstoy.ogg"
      },
      {
        "title": "30 - Book 5 Chapter 30",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_30_tolstoy.ogg"
      },
      {
        "title": "31 - Book 5 Chapter 31",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_31_tolstoy.ogg"
      },
      {
        "title": "32 - Book 5 Chapter 32",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_32_tolstoy.ogg"
      },
      {
        "title": "33 - Book 5 Chapter 33",
        "url": "https://dn801700.us.archive.org/0/items/annakarenina_5_1008_librivox/annakarenina5_33_tolstoy.ogg"
      },
      {
        "title": "01 - Chapter 01",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_01_tolstoy.ogg"
      },
      {
        "title": "02 - Chapter 02",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_02_tolstoy.ogg"
      },
      {
        "title": "03 - Chapter 03",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_03_tolstoy.ogg"
      },
      {
        "title": "04 - Chapter 04",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_04_tolstoy.ogg"
      },
      {
        "title": "05 - Chapter 05",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_05_tolstoy.ogg"
      },
      {
        "title": "06 - Chapter 06",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_06_tolstoy.ogg"
      },
      {
        "title": "07 - Chapter 07",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_07_tolstoy.ogg"
      },
      {
        "title": "08 - Chapter 08",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_08_tolstoy.ogg"
      },
      {
        "title": "09 - Chapter 09",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_09_tolstoy.ogg"
      },
      {
        "title": "10 - Chapter 10",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_10_tolstoy.ogg"
      },
      {
        "title": "11 - Chapter 11",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_11_tolstoy.ogg"
      },
      {
        "title": "12 - Chapter 12",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_12_tolstoy.ogg"
      },
      {
        "title": "13 - Chapter 13",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_13_tolstoy.ogg"
      },
      {
        "title": "14 - Chapter 14",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_14_tolstoy.ogg"
      },
      {
        "title": "15 - Chapter 15",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_15_tolstoy.ogg"
      },
      {
        "title": "16 - Chapter 16",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_16_tolstoy.ogg"
      },
      {
        "title": "17 - Chapter 17",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_17_tolstoy.ogg"
      },
      {
        "title": "18 - Chapter 18",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_18_tolstoy.ogg"
      },
      {
        "title": "19 - Chapter 19",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_19_tolstoy.ogg"
      },
      {
        "title": "20 - Chapter 20",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_20_tolstoy.ogg"
      },
      {
        "title": "21 - Chapter 21",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_21_tolstoy.ogg"
      },
      {
        "title": "22 - Chapter 22",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_22_tolstoy.ogg"
      },
      {
        "title": "23 - Chapter 23",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_23_tolstoy.ogg"
      },
      {
        "title": "24 - Chapter 24",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_24_tolstoy.ogg"
      },
      {
        "title": "25 - Chapter 25",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_25_tolstoy.ogg"
      },
      {
        "title": "26 - Chapter 26",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_26_tolstoy.ogg"
      },
      {
        "title": "27 - Chapter 27",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_27_tolstoy.ogg"
      },
      {
        "title": "28 - Chapter 28",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_28_tolstoy.ogg"
      },
      {
        "title": "29 - Chapter 29",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_29_tolstoy.ogg"
      },
      {
        "title": "30 - Chapter 30",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_30_tolstoy.ogg"
      },
      {
        "title": "31 - Chapter 31",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_31_tolstoy.ogg"
      },
      {
        "title": "32 - Chapter 32",
        "url": "https://dn801302.us.archive.org/0/items/annakarenina_6_1010_librivox/annakarenina6_32_tolstoy.ogg"
      },
      {
        "title": "01 - Chapter 1",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_01_tolstoy.ogg"
      },
      {
        "title": "02 - Chapter 2",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_02_tolstoy.ogg"
      },
      {
        "title": "03 - Chapter 3",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_03_tolstoy.ogg"
      },
      {
        "title": "04 - Chapter 4",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_04_tolstoy.ogg"
      },
      {
        "title": "05 - Chapter 5",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_05_tolstoy.ogg"
      },
      {
        "title": "06 - Chapter 6",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_06_tolstoy.ogg"
      },
      {
        "title": "07 - Chapter 7",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_07_tolstoy.ogg"
      },
      {
        "title": "08 - Chapter 8",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_08_tolstoy.ogg"
      },
      {
        "title": "09 - Chapter 9",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_09_tolstoy.ogg"
      },
      {
        "title": "10 - Chapter 10",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_10_tolstoy.ogg"
      },
      {
        "title": "11 - Chapter 11",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_11_tolstoy.ogg"
      },
      {
        "title": "12 - Chapter 12",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_12_tolstoy.ogg"
      },
      {
        "title": "13 - Chapter 13",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_13_tolstoy.ogg"
      },
      {
        "title": "14 - Chapter 14",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_14_tolstoy.ogg"
      },
      {
        "title": "15 - Chapter 15",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_15_tolstoy.ogg"
      },
      {
        "title": "16 - Chapter 16",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_16_tolstoy.ogg"
      },
      {
        "title": "17 - Chapter 17",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_17_tolstoy.ogg"
      },
      {
        "title": "18 - Chapter 18",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_18_tolstoy.ogg"
      },
      {
        "title": "19 - Chapter 19",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_19_tolstoy.ogg"
      },
      {
        "title": "20 - Chapter 20",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_20_tolstoy.ogg"
      },
      {
        "title": "21 - Chapter 21",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_21_tolstoy.ogg"
      },
      {
        "title": "22 - Chapter 22",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_22_tolstoy.ogg"
      },
      {
        "title": "23 - Chapter 23",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_23_tolstoy.ogg"
      },
      {
        "title": "24 - Chapter 24",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_24_tolstoy.ogg"
      },
      {
        "title": "25 - Chapter 25",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_25_tolstoy.ogg"
      },
      {
        "title": "26 - Chapter 26",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_26_tolstoy.ogg"
      },
      {
        "title": "27 - Chapter 27",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_27_tolstoy.ogg"
      },
      {
        "title": "28 - Chapter 28",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_28_tolstoy.ogg"
      },
      {
        "title": "29 - Chapter 29",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_29_tolstoy.ogg"
      },
      {
        "title": "30 - Chapter 30",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_30_tolstoy.ogg"
      },
      {
        "title": "31 - Chapter 31",
        "url": "https://dn601700.us.archive.org/0/items/annakarenina7_1009_librivox/annakarenina7_31_tolstoy.ogg"
      },
      {
        "title": "01 - Chapter 1",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_01_tolstoy.ogg"
      },
      {
        "title": "02 - Chapter 2",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_02_tolstoy.ogg"
      },
      {
        "title": "03 - Chapter 3",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_03_tolstoy.ogg"
      },
      {
        "title": "04 - Chapter 4",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_04_tolstoy.ogg"
      },
      {
        "title": "05 - Chapter 5",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_05_tolstoy.ogg"
      },
      {
        "title": "06 - Chapter 6",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_06_tolstoy.ogg"
      },
      {
        "title": "07 - Chapter 7",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_07_tolstoy.ogg"
      },
      {
        "title": "08 - Chapter 8",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_08_tolstoy.ogg"
      },
      {
        "title": "09 - Chapter 9",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_09_tolstoy.ogg"
      },
      {
        "title": "10 - Chapter 10",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_10_tolstoy.ogg"
      },
      {
        "title": "11 - Chapter 11",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_11_tolstoy.ogg"
      },
      {
        "title": "12 - Chapter 12",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_12_tolstoy.ogg"
      },
      {
        "title": "13 - Chapter 13",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_13_tolstoy.ogg"
      },
      {
        "title": "14 - Chapter 15",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_14_tolstoy.ogg"
      },
      {
        "title": "15 - Chapter 15",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_15_tolstoy.ogg"
      },
      {
        "title": "16 - Chapter 16",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_16_tolstoy.ogg"
      },
      {
        "title": "17 - Chapter 17",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_17_tolstoy.ogg"
      },
      {
        "title": "18 - Chapter 18",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_18_tolstoy.ogg"
      },
      {
        "title": "19 - Chapter 19",
        "url": "https://dn801701.us.archive.org/0/items/annakarenina_8_1008_librivox/annakarenina8_19_tolstoy.ogg"
      }
    ]
  },
  {
    "id": "leviathan_1_2_0802_librivox",
    "title": "Leviathan",
    "author": "Thomas Hobbes",
    "reader": "LibriVox Volunteers",
    "runtime": "22:27:37",
    "server": "dn801308.us.archive.org",
    "cover": "#565556",
    "chapters": [
      {
        "title": "00 - Introduction",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_00_hobbes.ogg"
      },
      {
        "title": "01 - Of Sense",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_01_hobbes.ogg"
      },
      {
        "title": "02 - Of Imagination",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_02_hobbes.ogg"
      },
      {
        "title": "03 - Of the Consequence or Train of Imaginations",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_03_hobbes.ogg"
      },
      {
        "title": "04 - Of Speech",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_04_hobbes.ogg"
      },
      {
        "title": "05 - Of Reason and Science",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_05_hobbes.ogg"
      },
      {
        "title": "06 - Of the Interior Beginnings of Voluntary Motions, Commonly Called the Passions; and the Speeches by Which They are Expressed",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_06_hobbes.ogg"
      },
      {
        "title": "07 - Of the Ends or Resolutions of Discourse",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_07_hobbes.ogg"
      },
      {
        "title": "08 - Of the Virtues Commonly Called Intellectual; and their Contrary Defects",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_08_hobbes.ogg"
      },
      {
        "title": "09 - Of the Several Subjects of Knowledge",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_09_hobbes.ogg"
      },
      {
        "title": "10 - Of Power,Worth,Dignity, Honour and Worthiness",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_10_hobbes.ogg"
      },
      {
        "title": "11 - Of the Difference of Manners",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_11_hobbes.ogg"
      },
      {
        "title": "12 - Of Religion",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_12_hobbes.ogg"
      },
      {
        "title": "13 - Of the Natural Condition of Mankind as Concerning Their Felicity and Misery",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_13_hobbes.ogg"
      },
      {
        "title": "14 - Of the First and Second Natural Laws, and of Contracts",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_14_hobbes.ogg"
      },
      {
        "title": "15 - Of Other Laws of Nature",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_15_hobbes.ogg"
      },
      {
        "title": "16 - Of Persons, Authors, and Things Personated",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_16_hobbes.ogg"
      },
      {
        "title": "17 - Of the Causes, Generation, and Definition of a Commonwealth",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_17_hobbes.ogg"
      },
      {
        "title": "18 - XVIII - Of the Rights of Sovereigns by Institution",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_18_hobbes.ogg"
      },
      {
        "title": "19 - Of the Several Kinds of Commonwealth by Institution, and of Succession to the Sovereign Power",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_19_hobbes.ogg"
      },
      {
        "title": "20 - Of Dominion Paternal and Despotical",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_20_hobbes.ogg"
      },
      {
        "title": "21 - Of the Liberty of Subjects",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_21_hobbes.ogg"
      },
      {
        "title": "22 - Of Systems Subject, Political and Private",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_22_hobbes.ogg"
      },
      {
        "title": "23 - Of the Public Ministers of Sovereign Power",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_23_hobbes.ogg"
      },
      {
        "title": "24 - Of the Nutrition and Procreation of a Commonwealth",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_24_hobbes.ogg"
      },
      {
        "title": "25 - Of Counsel",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_25_hobbes.ogg"
      },
      {
        "title": "26 - Of Civil Laws",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_26_hobbes.ogg"
      },
      {
        "title": "27 - Of Crimes, Excuses, and Extenuations",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_27_hobbes.ogg"
      },
      {
        "title": "28 - Of Punishments and Rewards",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_28_hobbes.ogg"
      },
      {
        "title": "29 - Of Those Things that Weaken or Tend to the Dissolution of a Commonwealth",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_29_hobbes.ogg"
      },
      {
        "title": "30 - Of the Office of the Sovereign Representative",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_30_hobbes.ogg"
      },
      {
        "title": "31 - Of the Kingdom of God by Nature",
        "url": "https://dn801308.us.archive.org/0/items/leviathan_1_2_0802_librivox/leviathan_31_hobbes.ogg"
      },
      {
        "title": "01 - Of the Principles of Christian Politics",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_01_hobbes.ogg"
      },
      {
        "title": "02 - Chapter XXXIII - Of the Number, Antiquity, Scope, Authority, and Interpreters of the Books of Holy Scripture",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_02_hobbes.ogg"
      },
      {
        "title": "03 - Chapter XXXIV - Of the Signification of Spirit, Angel, and Inspiration in the Books of Holy Scripture",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_03_hobbes.ogg"
      },
      {
        "title": "04 - Chapter XXXV - Of the Signification in Scripture of Kingdom of God, of Holy, Sacred, and Sacrament",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_04_hobbes.ogg"
      },
      {
        "title": "05 - Chapter XXXVI - Of the Word of God, and of Prophets",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_05_hobbes.ogg"
      },
      {
        "title": "06 - Chapter XXXVII - Of Miracles and Their Use",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_06_hobbes.ogg"
      },
      {
        "title": "07 - Chapter XXXVIII - Of the Signification in Scripture of Eternal Life, Hell, Salvation, the World to Come, and Redemption",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_07_hobbes.ogg"
      },
      {
        "title": "08 - Chapter XXXIX - Of the Signification in Scripture of the Word Church",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_08_hobbes.ogg"
      },
      {
        "title": "09 - Chapter XL - Of the Rights of the Kingdom of God, in Abraham, Moses, the High Priests, and the Kings of Judah",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_09_hobbes.ogg"
      },
      {
        "title": "10 - Chapter XLI - Of the office of our blessed saviour",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_10_hobbes.ogg"
      },
      {
        "title": "11 - Chapter XLII - Of Power Ecclesiastical, Part 1",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_11_hobbes.ogg"
      },
      {
        "title": "12 - Chapter XLII - Of Power Ecclesiastical, Part 2",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_12_hobbes.ogg"
      },
      {
        "title": "13 - Chapter XLII - Of Power Ecclesiastical, Part 3",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_13_hobbes.ogg"
      },
      {
        "title": "14 - Chapter XLII - Of Power Ecclesiastical, Part 4",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_14_hobbes.ogg"
      },
      {
        "title": "15 - Chapter XLII - Of Power Ecclesiastical, Part 5",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_15_hobbes.ogg"
      },
      {
        "title": "16 - Chapter XLII - Of Power Ecclesiastical, Part 6",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_16_hobbes.ogg"
      },
      {
        "title": "17 - Chapter XLIII - Of What is Necessary for a Man's Redemption into the Kingdom of Heaven",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_17_hobbes.ogg"
      },
      {
        "title": "18 - Chapter XLIV - Of Spiritual Darkness from the Misinterpretation of Scripture, Part 1",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_18_hobbes.ogg"
      },
      {
        "title": "19 - Chapter XLIV - Of Spiritual Darkness from Misinterpretation of Scripture, Part 2",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_19_hobbes.ogg"
      },
      {
        "title": "20 - Chapter XLV - Of Demonology and Other Relics of the Religion of the Gentiles, Part 1",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_20_hobbes.ogg"
      },
      {
        "title": "21 - Chapter XLV - Of Demonology and Other Relics of the Religion of the Gentiles, Part 2",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_21_hobbes.ogg"
      },
      {
        "title": "22 - Chapter XLVI - Of Darkness from Vain Philosophy and Fabulous Traditions",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_22_hobbes.ogg"
      },
      {
        "title": "23 - Chapter XLVII - Of the Benefit that Proceedeth from Such Darkness, and to Whom it Accrueth",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_23_hobbes.ogg"
      },
      {
        "title": "24 - Chapter XLVIII - A Review and Conclusion",
        "url": "https://dn801306.us.archive.org/0/items/leviathan_3_4_0812_librivox/leviathan2_24_hobbes.ogg"
      }
    ]
  },
  {
    "id": "gulliver_ld_librivox",
    "title": "Gulliver's Travels",
    "author": "Jonathan Swift",
    "reader": "Lizzie Driver",
    "runtime": "11:10:32",
    "server": "dn601707.us.archive.org",
    "cover": "#5D553D",
    "chapters": [
      {
        "title": "00 - Introduction",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_00_swift.ogg"
      },
      {
        "title": "01 - Part 1, Chapter 1",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_01_swift.ogg"
      },
      {
        "title": "02 - Part 1, Chapter 2",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_02_swift.ogg"
      },
      {
        "title": "03 - Part 1, Chapter 3",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_03_swift.ogg"
      },
      {
        "title": "04 - Part 1, Chapter 4",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_04_swift.ogg"
      },
      {
        "title": "05 - Part 1, Chapter 5",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_05_swift.ogg"
      },
      {
        "title": "06 - Part 1, Chapter 6",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_06_swift.ogg"
      },
      {
        "title": "07 - Part 1, Chapter 7",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_07_swift.ogg"
      },
      {
        "title": "08 - Part 1, Chapter 8",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_08_swift.ogg"
      },
      {
        "title": "09 - Part 2, Chapter 1",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_09_swift.ogg"
      },
      {
        "title": "10 - Part 2, Chapter 2",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_10_swift.ogg"
      },
      {
        "title": "11 - Part 2, Chapter 3",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_11_swift.ogg"
      },
      {
        "title": "12 - Part 2, Chapter 4",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_12_swift.ogg"
      },
      {
        "title": "13 - Part 2, Chapter 5",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_13_swift.ogg"
      },
      {
        "title": "14 - Part 2, Chapter 6",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_14_swift.ogg"
      },
      {
        "title": "15 - Part 2, Chapter 7",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_15_swift.ogg"
      },
      {
        "title": "16 - Part 2, Chapter 8",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_16_swift.ogg"
      },
      {
        "title": "17 - Part 3, Chapter 1",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_17_swift.ogg"
      },
      {
        "title": "18 - Part 3, Chapter 2",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_18_swift.ogg"
      },
      {
        "title": "19 - Part 3, Chapter 3",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_19_swift.ogg"
      },
      {
        "title": "20 - Part 3, Chapter 4",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_20_swift.ogg"
      },
      {
        "title": "21 - Part 3, Chapter 5",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_21_swift.ogg"
      },
      {
        "title": "22 - Part 3, Chapter 6",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_22_swift.ogg"
      },
      {
        "title": "23 - Part 3, Chapter 7",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_23_swift.ogg"
      },
      {
        "title": "24 - Part 3, Chapter 8",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_24_swift.ogg"
      },
      {
        "title": "25 - Part 3, Chapter 9",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_25_swift.ogg"
      },
      {
        "title": "26 - Part 3, Chapter 10",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_26_swift.ogg"
      },
      {
        "title": "27 - Part 3, Chapter 11",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_27_swift.ogg"
      },
      {
        "title": "28 - Part 4, Chapter 1",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_28_swift.ogg"
      },
      {
        "title": "29 - Part 4, Chapter 2",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_29_swift.ogg"
      },
      {
        "title": "30 - Part 4, Chapter 3",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_30_swift.ogg"
      },
      {
        "title": "31 - Part 4, Chapter 4",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_31_swift.ogg"
      },
      {
        "title": "32 - Part 4, Chapter 5",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_32_swift.ogg"
      },
      {
        "title": "33 - Part 4, Chapter 6",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_33_swift.ogg"
      },
      {
        "title": "34 - Part 4, Chapter 7",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_34_swift.ogg"
      },
      {
        "title": "35 - Part 4, Chapter 8",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_35_swift.ogg"
      },
      {
        "title": "36 - Part 4, Chapter 9",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_36_swift.ogg"
      },
      {
        "title": "37 - Part 4, Chapter 10",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_37_swift.ogg"
      },
      {
        "title": "38 - Part 4, Chapter 11",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_38_swift.ogg"
      },
      {
        "title": "39 - Part 4, Chapter 12",
        "url": "https://dn601707.us.archive.org/0/items/gulliver_ld_librivox/gulliverstravels_39_swift.ogg"
      }
    ]
  },
  {
    "id": "my_inventions_1812_librivox",
    "title": "My Inventions and Other Works",
    "author": "Nikola Tesla",
    "reader": "LibriVox Volunteers",
    "runtime": "5:44:00",
    "server": "dn801704.us.archive.org",
    "cover": "#4D4D4D",
    "chapters": [
      {
        "title": "01 - My Inventions Part 1: My Early Life",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_01_tesla.ogg"
      },
      {
        "title": "02 - My Inventions Part 2: My First Efforts at Invention",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_02_tesla.ogg"
      },
      {
        "title": "03 - My Inventions Part 3: My Later Endeavors. The Discovery of the Rotating Magnetic Field",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_03_tesla.ogg"
      },
      {
        "title": "04 - My Inventions Part 4: The Discovery of the Tesla Coil and Transformer, May 1919",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_04_tesla.ogg"
      },
      {
        "title": "05 - My Inventions Part 5: The Magnifying Transmitter, June 1919",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_05_tesla.ogg"
      },
      {
        "title": "06 - My Inventions Part 6: The Art of Telatomatics, October 1919",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_06_tesla.ogg"
      },
      {
        "title": "07 - Famous Scientific Illusions, February 1919",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_07_tesla.ogg"
      },
      {
        "title": "08 - Tesla’s Egg of Columbus, March 1919",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_08_tesla.ogg"
      },
      {
        "title": "09 - Tesla on High Frequency Generators, April 1919",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_09_tesla.ogg"
      },
      {
        "title": "10 - The True Wireless, May 1919",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_10_tesla.ogg"
      },
      {
        "title": "11 - Tesla Bulbs, June 1919",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_11_tesla.ogg"
      },
      {
        "title": "12 - The Moon’s Rotation Part 1, April 1919",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_12_tesla.ogg"
      },
      {
        "title": "13 - The Moon’s Rotation Part 2, June 1919",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_13_tesla.ogg"
      },
      {
        "title": "14 - Electrical Oscillators, July 1919",
        "url": "https://dn801704.us.archive.org/0/items/my_inventions_1812_librivox/myinventions_14_tesla.ogg"
      }
    ]
  },
  {
    "id": "idiot_mg_librivox",
    "title": "The Idiot",
    "author": "Fyodor Dostoevsky",
    "reader": "Martin Geeson, Alia Makki and Jan Moorehouse",
    "runtime": "27:16:26",
    "server": "dn801700.us.archive.org",
    "cover": "#7C4E28",
    "chapters": [
      {
        "title": "01 - Part I, Chapter 1",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_01_dostoyevsky.ogg"
      },
      {
        "title": "02 - Part I, Chapter 2",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_02_dostoyevsky.ogg"
      },
      {
        "title": "03 - Part I, Chapter 3",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_03_dostoyevsky.ogg"
      },
      {
        "title": "04 - Part I, Chapter 4",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_04_dostoyevsky.ogg"
      },
      {
        "title": "05 - Part I, Chapter 5",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_05_dostoyevsky.ogg"
      },
      {
        "title": "06 - Part I, Chapter 6",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_06_dostoyevsky.ogg"
      },
      {
        "title": "07 - Part I, Chapter 7",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_07_dostoyevsky.ogg"
      },
      {
        "title": "08 - Part I, Chapter 8",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_08_dostoyevsky.ogg"
      },
      {
        "title": "09 - Part I, Chapter 9",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_09_dostoyevsky.ogg"
      },
      {
        "title": "10 - Part I, Chapter 9",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_10_dostoyevsky.ogg"
      },
      {
        "title": "11 - Part I, Chapter 11",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_11_dostoyevsky.ogg"
      },
      {
        "title": "12 - Part I, Chapter 12",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_12_dostoyevsky.ogg"
      },
      {
        "title": "13 - Part I, Chapter 13",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_13_dostoyevsky.ogg"
      },
      {
        "title": "14 - Part I, Chapter 14",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_14_dostoyevsky.ogg"
      },
      {
        "title": "15 - Part I, Chapter 15",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_15_dostoyevsky.ogg"
      },
      {
        "title": "16 - Part I, Chapter 16",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_16_dostoyevsky.ogg"
      },
      {
        "title": "17 - Part II, Chapter 1",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_17_dostoyevsky.ogg"
      },
      {
        "title": "18 - Part II, Chapter 2",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_18_dostoyevsky.ogg"
      },
      {
        "title": "19 - Part II, Chapter XIX",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_19_dostoyevsky.ogg"
      },
      {
        "title": "20 - Part II, Chapter 4",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_20_dostoyevsky.ogg"
      },
      {
        "title": "21 - Part II, Chapter 5",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_21_dostoyevsky.ogg"
      },
      {
        "title": "22 - Part II, Chapter 6",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_22_dostoyevsky.ogg"
      },
      {
        "title": "23 - Part II, Chapter 7",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_23_dostoyevsky.ogg"
      },
      {
        "title": "24 - Part II, Chapter 8",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_24_dostoyevsky.ogg"
      },
      {
        "title": "25 - Part II, Chapter 9",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_25_dostoyevsky.ogg"
      },
      {
        "title": "26 - Part II, Chapter 10",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_26_dostoyevsky.ogg"
      },
      {
        "title": "27 - Part II, Chapter 11",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_27_dostoyevsky.ogg"
      },
      {
        "title": "28 - Part II, Chapter 12",
        "url": "https://dn801700.us.archive.org/0/items/idiot_mg_librivox/theidiot_28_dostoyevsky.ogg"
      },
      {
        "title": "01 - Part III, Chapter 1",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_01_dostoyevsky.ogg"
      },
      {
        "title": "02 - Part III, Chapter 2",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_02_dostoyevsky.ogg"
      },
      {
        "title": "03 - Part III, Chapter 3",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_03_dostoyevsky.ogg"
      },
      {
        "title": "04 - Part III, Chapter 4",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_04_dostoyevsky.ogg"
      },
      {
        "title": "05 - Part III, Chapter 5",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_05_dostoyevsky.ogg"
      },
      {
        "title": "06 - Part III, Chapter 6",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_06_dostoyevsky.ogg"
      },
      {
        "title": "07 - Part III, Chapter 7",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_07_dostoyevsky.ogg"
      },
      {
        "title": "08 - Part III, Chapter 8",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_08_dostoyevsky.ogg"
      },
      {
        "title": "09 - Part III, Chapter 9",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_09_dostoyevsky.ogg"
      },
      {
        "title": "10 - Part III, Chapter 10",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_10_dostoyevsky.ogg"
      },
      {
        "title": "11 - Part IV, Chapter 1",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_11_dostoyevsky.ogg"
      },
      {
        "title": "12 - Part IV, Chapter 2",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_12_dostoyevsky.ogg"
      },
      {
        "title": "13 - Part IV, Chapter 3",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_13_dostoyevsky.ogg"
      },
      {
        "title": "14 - Part IV, Chapter 4",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_14_dostoyevsky.ogg"
      },
      {
        "title": "15 - Part IV, Chapter 5",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_15_dostoyevsky.ogg"
      },
      {
        "title": "16 - Part IV, Chapter 6",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_16_dostoyevsky.ogg"
      },
      {
        "title": "17 - Part IV, Chapter 7",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_17_dostoyevsky.ogg"
      },
      {
        "title": "18 - Part IV, Chapter 8",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_18_dostoyevsky.ogg"
      },
      {
        "title": "19 - Part IV, Chapter 9",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_19_dostoyevsky.ogg"
      },
      {
        "title": "20 - Part IV, Chapter 10",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_20_dostoyevsky.ogg"
      },
      {
        "title": "21 - Part IV, Chapter 11",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_21_dostoyevsky.ogg"
      },
      {
        "title": "22 - Part IV, Chapter 12",
        "url": "https://dn801301.us.archive.org/0/items/idiot_part_03_04_jm_1511_librivox/idiot0304_22_dostoyevsky.ogg"
      }
    ]
  },
  {
    "id": "king_in_yellow_librivox",
    "title": "The King in Yellow",
    "author": "Robert W. Chambers",
    "reader": "Peter Yearsley, Maria Celano, Betsie Bush and Sandra",
    "runtime": "8:27:03",
    "server": "dn601300.us.archive.org",
    "cover": "#615343",
    "chapters": [
      {
        "title": "The Repairer of Reputations - Part One",
        "url": "https://dn601300.us.archive.org/0/items/king_in_yellow_librivox/king_in_yellow_01_chambers.ogg"
      },
      {
        "title": "The Repairer of Reputations - Part Two",
        "url": "https://dn601300.us.archive.org/0/items/king_in_yellow_librivox/king_in_yellow_02_chambers.ogg"
      },
      {
        "title": "The Repairer of Reputations - Part Three",
        "url": "https://dn601300.us.archive.org/0/items/king_in_yellow_librivox/king_in_yellow_03_chambers.ogg"
      },
      {
        "title": "The Mask",
        "url": "https://dn601300.us.archive.org/0/items/king_in_yellow_librivox/king_in_yellow_04_chambers.ogg"
      },
      {
        "title": "The Court Of The Dragon",
        "url": "https://dn601300.us.archive.org/0/items/king_in_yellow_librivox/king_in_yellow_05_chambers.ogg"
      },
      {
        "title": "The Yellow Sign",
        "url": "https://dn601300.us.archive.org/0/items/king_in_yellow_librivox/king_in_yellow_06_chambers.ogg"
      },
      {
        "title": "The Demoiselle D",
        "url": "https://dn601300.us.archive.org/0/items/king_in_yellow_librivox/king_in_yellow_07_chambers.ogg"
      },
      {
        "title": "(Short Fragments)",
        "url": "https://dn601300.us.archive.org/0/items/king_in_yellow_librivox/king_in_yellow_08_chambers.ogg"
      },
      {
        "title": "The Street of the Four Winds",
        "url": "https://dn601300.us.archive.org/0/items/king_in_yellow_librivox/king_in_yellow_09_chambers.ogg"
      },
      {
        "title": "01 - The Street of the First Shell - Part 1",
        "url": "https://dn801701.us.archive.org/0/items/king_in_yellow_2_librivox/king_in_yellow_part2_01_chambers.ogg"
      },
      {
        "title": "02 - The Street of the First Shell - Part 2",
        "url": "https://dn801701.us.archive.org/0/items/king_in_yellow_2_librivox/king_in_yellow_part2_02_chambers.ogg"
      },
      {
        "title": "03 - The Street of the First Shell - Part 3",
        "url": "https://dn801701.us.archive.org/0/items/king_in_yellow_2_librivox/king_in_yellow_part2_03_chambers.ogg"
      },
      {
        "title": "04 - The Street of the First Shell - Part 4",
        "url": "https://dn801701.us.archive.org/0/items/king_in_yellow_2_librivox/king_in_yellow_part2_04_chambers.ogg"
      },
      {
        "title": "05 - The Street of Our Lady of the Fields - Parts 1 & 2",
        "url": "https://dn801701.us.archive.org/0/items/king_in_yellow_2_librivox/king_in_yellow_part2_05_chambers.ogg"
      },
      {
        "title": "06 - The Street of Our Lady of the Fields - Parts 3 & 4",
        "url": "https://dn801701.us.archive.org/0/items/king_in_yellow_2_librivox/king_in_yellow_part2_06_chambers.ogg"
      },
      {
        "title": "07 - The Street of Our Lady of the Fields - Parts 5 6",
        "url": "https://dn801701.us.archive.org/0/items/king_in_yellow_2_librivox/king_in_yellow_part2_07_chambers.ogg"
      },
      {
        "title": "08 - Rue Barree",
        "url": "https://dn801701.us.archive.org/0/items/king_in_yellow_2_librivox/king_in_yellow_part2_08_chambers.ogg"
      }
    ]
  }
];
module.exports = { BOOKS: BOOKS };
