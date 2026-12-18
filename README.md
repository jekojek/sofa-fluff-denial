# Sofa Fluff Denial — 1 golden retriever, 1 raised paw, 1 gutted teal sofa, 1024x1024

[![make.fun · u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![rank](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/jekojek/sofa-fluff-denial/rank.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![reward](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/jekojek/sofa-fluff-denial/reward.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)

A golden retriever sits proudly in the middle of the crime scene — white
cushion fluff worn like a wig, one paw raised in solemn denial, eyes sliding
sideways — while the gutted teal sofa behind it tells the whole story. One
glance, one joke: *it was already like that.*

![Sofa Fluff Denial entry image](entry.png)

Bounty: https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1
Referral: https://make.fun/?ref=xesesfrd

## Run it

Node 22, standard library only, no network, no arguments. `main.ts` validates
the committed `entry.png` against the gate and copies it byte-for-byte to
`/output/entry.png`:

```sh
node main.ts
# local check without touching /output:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && ls -l out/entry.png
```

## Brief checklist (all present in the picture)

1. Golden retriever, centre frame, sitting proudly with chest out.
2. Exploded sofa cushion fluff everywhere — floor, rug, sofa, air.
3. Fluff worn on the head like a wig, plus tufts in both ears.
4. Pretending innocence: sideways guilty glance, smug closed-mouth smile.
5. One paw raised as if swearing an oath of denial, fluff stuck to it.
6. Torn-open teal sofa behind, stuffing bursting from the gutted cushion.
7. A ripped cushion on the floor beside the dog, stuffing spilling out.
8. Warm family living room — lamp, window light, framed photos, books.
9. Editorial-cartoon storytelling: cause (sofa), evidence (fluff),
   suspect (dog) all readable in one frame.
10. Family-friendly, no text, no watermark.
11. Square 1024x1024, face and raised paw carry the gag at thumbnail size.
12. Expressive charm first: the denial is in the eyes, not in a caption.

## Validation

- Method: gate check in `main.ts` (PNG signature, IHDR 1024x1024, full
  chunk walk ending exactly at IEND, size at most 1,048,576 bytes), then a
  byte-for-byte copy; run twice locally and compared with `cmp`.
- Comparator: the published gate — whole PNG/JPEG, 1024x1024, at most
  1 MiB; an invalid picture scores Valid 0 and never reaches the judge.
- Result: two local runs produced identical bytes (see BUILD notes in the
  submission record); entry.png is 1024x1024 and under the 1 MiB cap.
- Alternatives considered and dropped: a busier multi-dog scene (dilutes
  the one-joke read) and a caption-led version (the brief rewards the
  expression, and lettering risks spelling errors).
- Limitation: pairwise judging is subjective; the picture optimises the
  published order — on-subject accuracy, comedic clarity, expressive
  charm, storytelling, craft — but no local test can measure judge taste.
- Reproduce: `MAKEFUN_OUTPUT_DIR=out node main.ts` twice into two folders
  and `cmp` the two `entry.png` files; they must be byte-identical.
