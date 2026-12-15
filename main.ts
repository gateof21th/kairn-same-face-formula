import { mkdirSync, writeFileSync } from "node:fs";

// One reusable formula: paste LOCK + STYLE verbatim every run, change only slots.
const formula = `SAME FACE: paste LOCK+STYLE verbatim; edit [slots] only
LOCK Mara,32: oval face,high cheekbones,narrow chin; wide-set almond hazel eyes,1-eye gap; straight dark brows,narrow straight nose,small mouth,full lower lip; warm-olive skin,pores,faint freckles; black wavy centre-part hair,widow's-peak hairline,mole left jaw; never beautify/age.
STYLE+LIGHT: 35mm editorial,muted teal-rust,matte grain; soft key camera-left 45°,3200K,teal fill,thin right rim; low contrast,soft shadow.
TEMPLATE:[LOCK]+[STYLE],[SCENE=rainy cafe],[POSE=seated 3/4,gaze camera],[WARDROBE=rust knit],[CAMERA=50mm waist-up]; same seed+face-ref front+3/4 w.8; neg:other person,plastic skin,extra fingers,beauty filter,neon,flash.
SCENES:1 cafe/rust/seated 2 night market/denim/walking 3 studio/backdrop/arms crossed; LOCK+LIGHT identical.
CHECK pass/fail:mole+peak? eye gap/shape,brow,nose,lip same? light left/3200K/teal-rust only? pores not plastic? 5 fingers? Any no=reject,seed±1,never edit LOCK. New character=swap LOCK.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`wrote ${formula.length} chars`);
