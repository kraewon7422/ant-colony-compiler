# Third-party data

The code in this repository is MIT-licensed (see `LICENSE`). The Korea map embeds two small
pieces of public map data, converted once into the grid the simulation uses. No data is fetched
at run time.

## Coastline: Natural Earth

- Source: Natural Earth, 1:10m land polygons, <https://www.naturalearthdata.com/>
- License: public domain. "All versions of Natural Earth raster and vector map data found on
  this website are in the public domain."
- Use here: rasterised to a 192 × 120 land/sea grid (about 5 km per cell).

## Elevation: Terrain Tiles on AWS

- Source: Terrain Tiles (Terrarium PNG, zoom 6), Registry of Open Data on AWS,
  <https://registry.opendata.aws/terrain-tiles/>, originally produced by Mapzen.
- For this area the tiles are built from SRTM (NASA), GMTED2010 (USGS) and ETOPO1 (NOAA),
  which are public-domain US government data. Attribution, as the tile documentation asks:
  - SRTM: NASA / USGS
  - GMTED2010: USGS
  - ETOPO1: NOAA National Geophysical Data Center
  - Tiles: Mapzen, Terrain Tiles on AWS
- Use here: resampled to the same 192 × 120 grid in 50 m steps. It only slows ants on steep
  ground and draws hill shading.
