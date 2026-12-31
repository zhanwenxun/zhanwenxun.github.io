(() => {
  const figure = document.querySelector('[data-travel-map]');
  if (!figure || !window.TravelECharts) return;

  const container = figure.querySelector('.travel-map__graphic');
  const status = figure.querySelector('.travel-map__status');
  const picker = figure.querySelector('select');
  const mapName = 'tianditu-china-provincial';
  const visited = new Set(
    Array.from(document.querySelectorAll('[data-visited-code]'), item => item.dataset.visitedCode)
  );

  async function renderMap() {
    const response = await fetch(figure.dataset.geojson, { mode: 'same-origin' });
    if (!response.ok) throw new Error('Travel GeoJSON could not be loaded.');
    const geoJSON = await response.json();
    const names = JSON.parse(document.getElementById('travel-region-names').textContent);
    if (geoJSON.type !== 'FeatureCollection' || !Array.isArray(geoJSON.features)) {
      throw new Error('Expected a GeoJSON FeatureCollection.');
    }

    // Give the source's administrative lines their own IDs so they are
    // retained by ECharts without being offered as destinations.
    const regions = new Map();
    const features = geoJSON.features.map((item, index) => {
      const province = ['Polygon', 'MultiPolygon'].includes(item.geometry.type);
      const id = province ? String(item.properties.code) : `boundary-${index}`;
      if (province && (!names[id] || regions.has(id))) {
        throw new Error('The GeoJSON does not match the English region labels.');
      }
      if (province) regions.set(id, names[id]);
      return { ...item, properties: { ...item.properties, travelId: id } };
    });

    if (regions.size !== Object.keys(names).length || !visited.size ||
        [...visited].some(code => !regions.has(code))) {
      throw new Error('Travel regions could not be matched to the GeoJSON.');
    }

    const sorted = [...regions].sort((a, b) => a[1].localeCompare(b[1], 'en'));
    for (const [code, name] of sorted) picker.add(new Option(name, code));

    TravelECharts.registerMap(mapName, { geoJSON: { ...geoJSON, features } });
    figure.hidden = false;
    const chart = TravelECharts.init(container, null, { renderer: 'svg' });
    const regionLabel = code => `${regions.get(code)} — ${visited.has(code) ? 'Visited' : 'Not yet visited'}`;
    const setSelection = code => {
      chart.dispatchAction({ type: 'downplay', seriesId: 'travel' });
      picker.value = code;
      status.textContent = regions.has(code) ? regionLabel(code) : '';
      if (code) chart.dispatchAction({ type: 'highlight', seriesId: 'travel', name: code });
    };

    function updatePalette() {
      const style = getComputedStyle(figure);
      const color = name => style.getPropertyValue(name).trim();
      const data = features.map(feature => {
        const id = feature.properties.travelId;
        const seen = visited.has(id);
        if (!regions.has(id)) {
          return {
            name: id,
            silent: true,
            tooltip: { show: false },
            itemStyle: { borderColor: color('--travel-boundary') },
            emphasis: { disabled: true },
          };
        }

        return {
          name: id,
          itemStyle: { areaColor: color(seen ? '--travel-visited' : '--travel-unvisited') },
          emphasis: {
            itemStyle: {
              areaColor: color(seen ? '--travel-visited-hover' : '--travel-unvisited-hover'),
              borderColor: color('--travel-boundary'),
              borderWidth: 1.25,
            },
          },
        };
      });
      chart.setOption({
        animation: false,
        tooltip: {
          trigger: 'item',
          confine: true,
          renderMode: 'richText',
          backgroundColor: color('--profile-surface'),
          borderColor: color('--profile-line'),
          textStyle: { color: color('--profile-ink'), fontSize: 13 },
          formatter: event => regions.has(event.name) ? regionLabel(event.name) : '',
        },
        series: [{
          id: 'travel',
          type: 'map',
          map: mapName,
          nameProperty: 'travelId',
          // Frame the provincial overview for the local preview without
          // changing the source geometry.
          boundingCoords: [[72.5, 54.1], [135.8, 15.4]],
          clip: true,
          left: '3%',
          right: '3%',
          top: '3%',
          bottom: '3%',
          aspectScale: 0.79,
          roam: false,
          selectedMode: false,
          itemStyle: { borderColor: color('--travel-stroke'), borderWidth: 0.65 },
          label: { show: false },
          emphasis: { label: { show: false } },
          data,
        }],
      });
      chart.dispatchAction({ type: 'hideTip' });
      if (picker.value) {
        chart.dispatchAction({ type: 'highlight', seriesId: 'travel', name: picker.value });
      }
    }

    updatePalette();
    chart.on('click', event => {
      if (!regions.has(event.name)) return;
      setSelection(event.name);
    });
    picker.addEventListener('change', () => {
      chart.dispatchAction({ type: 'hideTip' });
      setSelection(picker.value);
    });
    new ResizeObserver(() => chart.resize()).observe(container);
    new MutationObserver(updatePalette).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
  }

  // The English list is rendered by Jekyll and remains visible if the map fails.
  renderMap().catch(() => { figure.hidden = true; });
})();
