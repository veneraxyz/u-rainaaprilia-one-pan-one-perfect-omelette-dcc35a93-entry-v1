import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe: string = `ONE-PAN PERFECT OMELETTE

Serves 1: 3 large eggs, 1 tbsp milk, 1 tbsp butter, 1/4 tsp salt, pinch pepper, 40 g cheddar, 30 g mushrooms, 2 tbsp spring onions, 1 tbsp parsley.

1. Whisk eggs, milk, salt, pepper 30 sec until pale and frothy.
2. Melt butter in a 20 cm non-stick pan on medium heat 1 min until just foaming, not browned.
3. Saute mushrooms 2 min until their liquid evaporates, add eggs, stir gently 20 sec.
4. Edges set, top glossy and just set, not runny, about 1 min: scatter cheese and spring onions on one half.
5. Turn heat to low, cover, 1 min, fold, plate, rest 30 sec off heat, top with parsley.

VARIATIONS: Japanese: 40 g Gruyere, 1 tsp white miso in eggs, 30 g shiitake for mushrooms. Thai: 40 g mozzarella, 1 tsp fish sauce in eggs, 30 g bean sprouts with cheese, 1 tbsp coriander for parsley.

TIPS: (1) Dry mushrooms or eggs steam, not set. (2) Stop while glossy; residual heat sets the centre. (3) Butter foaming, never browned, for golden, not bitter, outside.`;

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
