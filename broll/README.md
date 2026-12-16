# B-roll

Each folder is a [HyperFrames](https://hyperframes.heygen.com) composition: plain HTML plus a
GSAP timeline that the HyperFrames CLI renders to video. The site plays the renders as b-roll
inside the camera viewfinders on the home page (`components/story/viewfinder.tsx`).

| Folder      | Scene on the site       | Real work it shows        |
| ----------- | ----------------------- | ------------------------- |
| `features`  | Shot 01 · Features      | Juno at JupiterOne        |
| `apps`      | Shot 02 · Apps          | miii-cli                  |
| `security`  | Shot 03 · Security      | mii-ai-security           |
| `community` | Scene 05 · Community    | the people around the work |
| `builds`    | Scene 03 · Two worlds   | @akshaay.builds, built for fun (handheld) |

The work world uses `apps` again in Scene 03, beside `builds`.

## Re-render one clip

Needs Node 22+, FFmpeg and Chrome.

```bash
cd broll/apps
npx hyperframes@0.10.46 render --quiet --crf 26 -o ../../public/broll/apps.mp4
ffmpeg -y -ss 6 -i ../../public/broll/apps.mp4 -frames:v 1 -q:v 4 ../../public/broll/apps.jpg
```

Preview while editing: `npx hyperframes@0.10.46 preview` inside the folder.
