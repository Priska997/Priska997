### I build voice agents for macOS.

I’m Yaqi Yu, a core contributor to **[Open Voice Cursor](https://github.com/voice-cursor/open-voice-cursor)**. It’s a Swift app that lets you talk your Mac through a task and change your mind halfway through.

> “Open the report.” *Click.* “Wait, the other one.”

I fixed a bug in that pause. The model had finished answering, but the window was still changing. The next request could pick up the old reply. It now starts with a fresh screenshot and the correction. [See the fix and the regression test](https://github.com/voice-cursor/open-voice-cursor/commit/8e764dbb7e9b593615099ef035a94c1cb3e87305).

[Download for Mac](https://github.com/voice-cursor/open-voice-cursor/releases/latest) · [How we check a click](https://github.com/voice-cursor/open-voice-cursor/blob/main/docs/architecture.md#streaming-and-pre-click-verification) · [My local model integration](https://github.com/voice-cursor/open-voice-cursor/pull/7)

### How fast can it react to a new screen?

On our Speed Grid, each click reveals the next target. With a typed prompt, Quick mode hit **10/10 targets in all three runs**. The median gaps between clicks were 892, 912, and 946 ms. [Test setup and all runs](https://github.com/voice-cursor/open-voice-cursor/blob/main/docs/arena.md#numbers-used-in-the-readme)

[![Replay of the 912 ms run alongside one Skydive reference run](https://raw.githubusercontent.com/voice-cursor/open-voice-cursor/6f55d467a421d04ded34d3349d9009d9ce38d51b/docs/assets/arena-race.gif)](https://github.com/voice-cursor/open-voice-cursor/blob/main/docs/arena.md)

### Other things I’ve built

- [TimeBrush](https://github.com/Priska997/timebrush) turns a short video into a still photo in your browser. Click a pixel to see which frame it came from.
- [Unspine](https://github.com/Priska997/unspine) turns a video of a book’s pages into a searchable PDF and illustrated Markdown. OCR runs locally.
- [t3-panels](https://github.com/Priska997/t3-panels) groups coding agents by ticket and shows how much Claude, Codex, and Antigravity quota you have left.

Before voice agents, I built GPU infrastructure on Google Cloud for video and image generation. I studied computer engineering at the University of Washington.

<details>
<summary>My past year of contributions as a waveform</summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/waveform-dark.svg">
  <img src="assets/waveform-light.svg" width="100%" alt="My GitHub contributions over the last year, drawn as a waveform with one bar per day">
</picture>
</details>
