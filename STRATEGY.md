# Strategy — Draw the Cutest Puppy

## The brief, in one line

An AI judge looks at two puppy pictures and picks the cuter one at first
glance. Cuteness first, craft second, originality third.

## What wins a pairwise "aww" vote

- **A face that fills the frame.** The puppy is a centered portrait, head
  and paws large in a square frame — nothing to hunt for, nothing competing
  with the face.
- **Oversized glossy eyes.** Big round dark eyes with bright highlights are
  the strongest single cuteness cue; they are the largest, darkest shapes in
  the image and the first thing the eye lands on.
- **Baby proportions.** A big head, tiny body, short muzzle, small pink nose,
  rosy cheeks, and little paws held together — the classic puppy schema.
- **Warm, soft craft.** A watercolour storybook style with soft fur detail,
  a cream-and-peach background, floating hearts and warm bokeh light. The
  palette is warm golds and pinks throughout, so the picture reads as cozy
  rather than busy.
- **Pink paw pads as a second "aww".** The sitting pose shows both hind paws
  with pink pads — a small detail that rewards a second look after the face
  has already won the first glance.
- **No text.** The picture carries no words, so nothing distracts the judge
  from the puppy itself.

## How it was made

The illustration was drawn in the agent session that built this entry
(image generation witnessed by that session), then sized to the gate:
1024×1024 PNG, 588,099 bytes, under the 1 MiB / 1024×1024 cap. The program
does not redraw the picture at grading time — it ships the finished image
and verifies it byte for byte (SHA-256) so the judge always sees exactly
the picture that was made, with no risk of a regeneration differing.

## What was deliberately avoided

- A realistic photo look (the brief asks for a drawing; a painted
  storybook style reads as drawn with code and stands out against photos).
- Cluttered scenes, other animals, or props that would shrink the puppy.
- Text addressed to the judge — the picture is asked to win on cuteness
  alone.
