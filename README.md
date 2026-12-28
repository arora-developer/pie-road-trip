# Pie Road Trip

[Visit the website](https://arora-developer.github.io/pie-road-trip/)

Ayan Arora’s baking project covers one pie per U.S. state. Search by state, two-letter postal code, ingredient or pie name. Saved pies stay in the current browser. Recipe URLs work as direct links.

## Add an episode

1. Open [videos.js](https://github.com/arora-developer/pie-road-trip/edit/main/videos.js) with an account that can edit this repository.
2. Find the right state. Paste the public YouTube video link between its quotation marks. Leave the comma in place. Standard watch links, short links, Shorts and 11-character video IDs work.
3. Commit to the main branch and wait for GitHub Pages to update. Open that state’s recipe and check playback. If playback is blocked, check that embedding is allowed on YouTube.

An empty entry shows a coming-soon message. Adding a valid video also includes that recipe in the **With video** filter. No API key is needed.

## Update a recipe

Edit the state’s entry in [recipes.js](recipes.js). Keep the states in alphabetical order so the map and illustrations line up. Times are estimates including cooling. Recipes are original starter versions for the project and have not been kitchen-tested. Update the ingredients and directions after each bake.

The site is static HTML, CSS and JavaScript. Open index.html locally to preview. GitHub Pages serves the root of main. The site uses no database and no build step.

## Credits and state notes

The collection mixes state symbols and project picks inspired by regional ingredients. Background reading includes the [National Conference of State Legislatures](https://www.ncsl.org/resources/map-monday-a-slice-of-america-one-pie-at-a-time) and [Food Network’s regional guide](https://www.foodnetwork.com/restaurants/photos/50-states-of-pie).

* [Delaware peach pie](https://legis.delaware.gov/SessionLaws/Chapter/GetPdfDocument?fileAttachmentId=355742), [Maine wild blueberry pie](https://www.legislature.maine.gov/legis/statutes/1/title1sec226.html) and [Massachusetts Boston cream pie](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleI/Chapter2/Section41) have state dessert designations.
* See state records for [Florida Key lime and Texas pecan pies](https://www.flsenate.gov/Session/Bill/2022/567/Analyses/h0567z.PIE.PDF), [Illinois pumpkin pie](https://dnr.illinois.gov/content/dam/soi/en/web/dnr/education/documents/pumpkinpieinfo.pdf), [Vermont apple pie](https://legislature.vermont.gov/statutes/section/01/011/00512) and [Louisiana’s meat pie](https://www.legis.la.gov/Legis/Law.aspx?d=181344).
* [Indiana’s state tourism office](https://visitindiana.in.gov/about-indiana/emblems-symbols/) describes the Senate resolution for sugar cream pie.
* Review [FoodSafety.gov cooking temperatures](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures) when baking.

Artwork was generated for this project with OpenAI image generation. The map uses U.S. Census Bureau boundaries via [US Atlas](https://github.com/topojson/us-atlas). Local fonts are Fraunces and DM Sans. See [licenses.txt](licenses.txt).
