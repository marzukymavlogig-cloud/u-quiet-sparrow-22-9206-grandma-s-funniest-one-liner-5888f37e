// Grandma's Funniest One-Liner — make.fun entry
// Writes exactly one line of text (max 120 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), per the gate.
// Deterministic: no randomness, time, network, or dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drafted candidates (20; all counted against the 120-char gate):
//  1. I put your photo on the fridge. The cat keeps knocking you off, so I taped you up. You're stuck with me now, sweetheart.
//  2. Your grandfather says my meatloaf could fix the Wi-Fi. He also ate three slices, so his opinion is bought.
//  3. I learned to send photos. Here's my thumb, the ceiling, and one good one of the soup. You're welcome, sweetheart.
//  4. Don't tell your mother I gave you pie before dinner. She got her rules from me, and I can change them.
//  5. I found your baby tooth in my sewing box. You're getting it back at Christmas or it's becoming a button. Love, Grandma
//  6. The bridge ladies asked about you. I told them you're thriving. Don't make a liar out of an 84-year-old.
//  7. I watered your plant while you were gone. It leaned toward me. We don't need to tell it you're back.
//  8. Sweetheart, I tried your yoga video. I'm on the floor in a pose called 'call your grandson.' Bring soup. Love, Grandma
//  9. Grandpa snored through the sermon. Pastor said amen, Grandpa said 'medium rare.' We're in the back pew. Love, Grandma
// 10. I put extra cinnamon in your applesauce. If your mother asks, it was an accident that happens every time.
// 11. My hearing aid whistled through bingo. I won twice before anyone realized I was just announcing myself.
// 12. I saved you the corner brownie, sweetheart. Your uncle is circling it like weather, so don't be late Sunday.
// 13. I told the neighbor's dog you're my favorite. He looked offended, so now the title is shared. Don't tell him.
// 14. Grandpa fixed the porch light by hitting it. Forty years married and that's still his whole toolbox.
// 15. I ironed your shirt and found $5 in the pocket. Finders keepers is in the Bible somewhere, probably.
// 16. Come Sunday. I'm making dumplings, and your chair still wobbles exactly how you left it in 2009.
// 17. I beat Grandpa at cards. He says I cheated. I say fifty years of practice just looks like cheating.
// 18. I hid the good chocolates from Grandpa in the vegetable drawer, sweetheart. Safest place in this house. Love, Grandma
// 19. Your cousin brought store-bought pie. We all smiled. It's in my freezer now, in case anyone needs evidence.
// 20. I practiced my smile for your video call, then talked to my own forehead for ten minutes. It was lovely.
//
// Winner: #9. It is a complete little scene a real grandma would text the
// family group chat — not a caricature (no caps-lock, autocorrect or "LOL
// means lots of love" stock bits). The setup is ordinary church, the turn
// is Grandpa answering "amen" with a steak order, and the last beat is the
// consequence she reports with dry resignation: demoted to the back pew.
// Setup, punchline, consequence and her sign-off ("Love, Grandma") all land
// in a single read, and the specific detail ("medium rare", "back pew")
// keeps it fresh against soup/bingo/password clichés. Runners-up: #5 (fresh
// and weird, but a smaller laugh), #8 (warm, but yoga-floor is a known
// shape), #18 (authentic mischief, gentler punchline).
const LINE =
  "Grandpa snored through the sermon. Pastor said amen, Grandpa said 'medium rare.' We're in the back pew. Love, Grandma";

const MIN_CHARS = 1;
const MAX_CHARS = 120;

/**
 * Assert that `line` satisfies the bounty gate before anything is written:
 * exactly one non-blank line of 1–120 characters. Character count uses
 * code points ([...line]) so multi-byte characters count once, matching
 * how a reader counts the line. Exits non-zero on any violation so a bad
 * edit can never silently produce an out-of-gate entry.txt.
 */
function assertValidLine(line: string): number {
  const chars = [...line].length;
  if (line.includes("\n") || line.includes("\r")) {
    console.error("entry must be exactly one line");
    process.exit(1);
  }
  if (chars < MIN_CHARS || chars > MAX_CHARS || line.trim().length === 0) {
    console.error(
      `entry.txt would violate the gate: ${chars} chars (need ${MIN_CHARS}–${MAX_CHARS}, non-blank)`,
    );
    process.exit(1);
  }
  return chars;
}

const chars = assertValidLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${chars} chars -> ${join(outDir, "entry.txt")})`);
