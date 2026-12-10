// Letter to Your Future Self: One Crypto Lesson (Node 22, standard library only).
// Writes one fixed letter to $MAKEFUN_OUTPUT_DIR/entry.txt. The letter is a constant:
// no time, no randomness, no network, no external files. The judge reads exactly the
// bytes written, so there is no trailing newline.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LETTER = `Dear future me,

It's 3:12 a.m. The candles are red and they keep falling, and my chest is tight in a way I can feel in my teeth. I'm writing this before I do it, because I want one honest record of it.

I held this position for eleven months. Eleven months of reading the updates, watching the team ship, believing in it. Nothing about the project changed tonight. The team didn't leave. The chain didn't stop. No news broke. The only thing that changed is me. I got scared, and selling is the fastest way to make the fear stop.

So I'm selling — right now, at the bottom of a red night — because I can't sit with the feeling for one more hour.

Here's what that cost me. By morning, the price was back above where I sold. Not a year later. By morning. The loss wasn't something the market did to me. I paid it myself. It was the price of one night without fear, and a bad trade: eight hours of quiet, paid for with eleven months of patience.

I want to remember that, because next time it won't feel like a lesson. It will feel like a good reason. Fear always sounds reasonable at 3 a.m.

So here is the rule, written on paper too: if it's 3 a.m., sleep first. Decide again at noon with the same facts. If the project is still the project and the team is still the team, the feeling is the only thing that changed, and feelings don't get to make permanent decisions.

Future me, the next time the whole screen turns red and you find this letter again, you'll already know how both endings go. Sell again, watch it climb back, and write another letter just like this one. Or wait.

Wait.

— Me`;

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LETTER);
