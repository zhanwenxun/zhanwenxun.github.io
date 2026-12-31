# Wenxun Zhan’s personal website

This Jekyll site contains a research profile, publications, and a Beyond Research page for Wenxun Zhan (占文勋). [Personal website](https://zhanwenxun.github.io/).

| Page | Route |
| --- | --- |
| About Me | `/` |
| Publications | `/publications/` |
| Beyond Research | `/hobbies/` |

## Local development

Use Ruby and Bundler. On Windows, RubyInstaller with DevKit can build the native gems. The current Windows preview was tested with Ruby 3.4.

```sh
bundle install
bundle exec jekyll build
bundle exec jekyll serve --livereload
```

Open [http://localhost:4000/](http://localhost:4000/).

## Update content

- Update the public profile, avatar, university logo and links in `_config.yml`. Set `og_image` when a suitable share image is available.
- Edit `_data/academic.yml` for interests, education, experience and honors. Edit `_data/publications.yml` once to update both publications lists.
- Add news entries to `_data/news.yml` with a quoted ISO date and text. Put title, description and optional link in `_data/research_projects.yml` for each public project. Empty lists hide those sections.
- Add web copies of personal and travel photos to `_data/gallery.yml` with a site-relative `image` path, `alt`, and an optional `thumbnail`, `caption` or `location`. The web copies strip metadata. The originals in `images/travel/` and `images/头像.jpg` are kept locally and excluded from the generated site and Git.
- Manage the supplied personality illustration through `infj.image` and `infj.attribution` in `_data/travel.yml`.
- Replace `assets/cv/Wenxun_Zhan_CV_Public.pdf` with a reviewed public PDF when details change. Keep the private CV outside the site.

## Travel map

The ECharts map is available on the [live Beyond Research page](https://zhanwenxun.github.io/hobbies/). To preview it in a separate local server:

```sh
bundle exec jekyll serve --config "_config.yml,_config.local.yml" --port 4002
```

Open [Beyond Research locally](http://localhost:4002/hobbies/). Edit the visited codes in `_data/travel.yml` or the English labels in `_data/travel_regions.yml`. The map loads `assets/maps/tianditu-china-provinces.geojson` from the same site. The map and its data are static files. The list of visited regions remains available if the map fails to load.

The geometry is from Tianditu via [GeoJSON.cn](https://geojson.cn/data/atlas/tiandi). It was converted from the [v1.0.0 national TopoJSON](https://geojson.cn/api/data/atlas/tiandi/100000.topo.json) with all 34 provincial-level regions and 8 line features. The viewport focuses on the provincial overview. The GeoJSON retains the original geometry and source metadata. Check source terms and applicable map-display requirements before substituting data or changing the view. [GeoJSON.cn usage notice](https://geojson.cn/about) · [National standard map service](https://bzdt.ch.mnr.gov.cn/)

The map bundle uses Apache ECharts 6.1.0 with MapChart, TooltipComponent and SVGRenderer. Its notices are in `assets/js/vendor/echarts/`.

## License and credits

See [LICENSE](LICENSE) for the original MIT code notice. The design is based on [Siming Deng’s site template](https://github.com/LarrySimingDeng/larrysimingdeng.github.io) and [Minimal Mistakes](https://mademistakes.com/). Third-party assets retain their own notices where applicable.
