#!/usr/bin/env bash
# Downloads the assets used by the afelsa.es homepage clone into public/sites/afelsa/.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/sites/afelsa
mkdir -p "$OUT/img" "$OUT/video" "$OUT/instagram"
U=https://afelsa.es/wp-content/uploads

get() { # url dest
  [ -s "$2" ] || curl -fsSL "$1" -o "$2"
}

# Logo
get "$U/2025/07/logo-afelsa-white.png" "$OUT/img/logo-afelsa-white.png"

# Hero videos
get "$U/2025/09/Revestimientos-y-pav.mp4" "$OUT/video/revestimientos-y-pav.mp4"
get "$U/2025/07/Web-Afelsa-videos-1920-x-1080-px.mp4" "$OUT/video/web-afelsa-banos.mp4"
get "$U/2025/07/Copia-de-Web-Afelsa-videos-1920-x-1080-px.mp4" "$OUT/video/web-afelsa-exterior.mp4"

# Category CTA backgrounds
get "$U/2025/07/Ceiba-Roble-23x120-ambiente-1-e1616774005601.webp" "$OUT/img/cat-ceramica.webp"
get "$U/2025/08/ROCA_TERRAN_APA0157838401200_OCTUBRE_25373_t_Ambient_Pictures_TF_Mob_solu_xxl_v2.jpg" "$OUT/img/cat-platos-ducha.jpg"
get "$U/2025/08/ROCA_TARGA_A5A325FSM0_FUJIFILM_1168_t_Ambient_Pictures_TF_Mob_solu_xxl_v2-scaled.jpg" "$OUT/img/cat-griferia.jpg"
get "$U/2025/09/TURA-4.jpg" "$OUT/img/cat-sanitarios.jpg"
get "$U/2025/08/Ona_Roca_A851719511_A5A3A9ENB0_A817672C60_A812117000_Ri_S2.2_1725-_DSF8224_t_Ambient_Pictures_TF_Mob_solu_xxl_v2-1-scaled.jpg" "$OUT/img/cat-muebles-bano.jpg"
get "$U/2025/08/Roca_Brisa_AP90157832001650_AM34314012M_AM37308012M_A5A216EC00_A5B1D03C00_A817570C00_A816731001_14_t_Ambient_Pictures_TF_Mob_solu_xxl_v2.jpg" "$OUT/img/cat-mamparas-roca.jpg"
get "$U/2025/08/K2A-2000.jpg" "$OUT/img/cat-mamparas-duscholux.jpg"
get "$U/2025/09/Elegancia-que-revela-caracter-2.png" "$OUT/img/cat-cocinas-delta.png"
get "$U/2025/08/nuevo_clasico_cocinas_5.jpeg" "$OUT/img/cat-cocinas-roca.jpeg"

# Gallery
get "$U/2025/07/bano-hall-4.webp" "$OUT/img/gal-bano-hall-4.webp"
get "$U/2025/07/cocina.webp" "$OUT/img/gal-cocina.webp"
get "$U/2025/07/banner-afelsa2.png" "$OUT/img/gal-banner-afelsa2.png"
get "$U/2025/07/bano1.webp" "$OUT/img/gal-bano1.webp"
get "$U/2025/07/bano-hall-8.webp" "$OUT/img/gal-bano-hall-8.webp"

# Proyectos background slideshow
get "$U/2025/07/07-HDEZ-DENIA-WEB.jpg" "$OUT/img/proy-hdez-denia.jpg"
get "$U/2025/07/Romeral-House-17-scaled-1.jpg" "$OUT/img/proy-romeral-house.jpg"

# Blog thumbnails
get "$U/2025/08/sobriedad_atrevida_cocinas_6-1-1024x985.jpeg" "$OUT/img/blog-solid-surface.jpeg"
get "$U/2025/08/004_03988_02_t_Ambient_Pictures_TF_Mob_solu_xxl_v2-1024x724.jpg" "$OUT/img/blog-grifos-cocina.jpg"
get "$U/2025/09/INSPIRA-10-1024x768.jpg" "$OUT/img/blog-iluminacion.jpg"

# Instagram feed (cached by the source's Smash Balloon plugin)
IG=$U/sb-instagram-feed-images
get "$IG/afelsacanarias.webp" "$OUT/instagram/avatar.webp"
for id in \
  916053600_18408646525202008_6099625965949178597 \
  891095424_18407473189202008_4738150178882047948 \
  884845059_18406137898202008_7746114685064688632 \
  880105412_18404899810202008_1040998861740398578 \
  865107437_18403520860202008_4587693314581626519 \
  842235198_18402244396202008_4409385375573945947 \
  838442813_18401044093202008_1194224902196137507 \
  828626959_18399908683202008_2194922841114766075; do
  get "$IG/${id}_nfull.webp" "$OUT/instagram/${id%%_*}.webp"
done
echo "done"
