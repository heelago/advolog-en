# Stage 12: films on the site

**Done**
- `docs/media/` holds the seven films and seven posters: `film1`, `film2`, `film3`, `film4`, `tools`, `short1`, `short2`, each as `-web.mp4` and `-poster.jpg`. Total 39,901,483 bytes (39.9 MB). The largest is `film2-web.mp4`, 7.8 MB.
- Places: It just needed a coat and She still fixes my collar on Home, What's in the pocket? and Walk in ready on How it's built, This time, I asked on Why, Free hands on Start below step 3, all seven on About at `#films`. One page is on About only.
- Each film plays on tap and loads nothing before that except its poster. The title and the description are visible and tied to the player.
- `site.css`: the film layout. 300 px wide beside the text, full width on a phone. Films are left out of print.
- `check.py`: `check_links` now reads `poster` too. It read only `href` and `src`.

**Descriptions that differ from the copy**
- What's in the pocket?: the copy listed the workbench from another film. It now lists the tools this film shows.
- Free hands: the copy said the person walks out holding one page. In the film the papers go into the coat pocket and the person leaves with a child and a suitcase.
- One page: the copy had none, so this one is new: "Film, 24 seconds, music and captions, no voice. A person asks an AI chat a health question and gets a scroll so long that it wraps around them. The chat gets a coat with the Advolog label, and one page comes out of its pocket."

**For later stages**
- The two shorts are approved. The other five have no answer yet. To swap one, replace its two files under the same names. If its length or story changes, change its description in both places: its own page and About.
- `sitemap.xml` is unchanged. A section of a page doesn't need its own entry.

**Looked at** the five pages at 390 px and 1280 px in a headless browser: no sideways scroll, no script errors, no request to another site, no film loaded before play. All seven start playing there. No real phone was used. The first screen of Start at 390 px is identical to the one before this stage.

**Check output, last lines**

```
check.py: ok
flow_states: ok
```
