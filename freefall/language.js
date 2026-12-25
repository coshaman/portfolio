// Only the neutral entry point chooses a language. Shared localized links are stable.
(() => {
  const languages = [...document.querySelectorAll('a[hreflang]')].map(a => a.hreflang)
  let saved, zone
  try { saved = localStorage.getItem('freefall.language') } catch {}
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone } catch {}
  // Avoid inferring a language for multilingual regions from the UTC offset.
  const regions = {
    ko: ['Asia/Seoul'],
    ja: ['Asia/Tokyo'],
    fr: ['Europe/Paris', 'Europe/Monaco', 'America/Martinique', 'America/Guadeloupe', 'Indian/Reunion'],
    es: ['Europe/Madrid', 'Atlantic/Canary', 'Africa/Ceuta',
      ...'Mexico_City Monterrey Tijuana Cancun Chihuahua Hermosillo Mazatlan Merida Matamoros Ojinaga Ciudad_Juarez Bahia_Banderas Bogota Santiago Lima Buenos_Aires Cordoba Caracas Montevideo Guatemala Guayaquil Asuncion Panama La_Paz Managua El_Salvador Tegucigalpa Costa_Rica Santo_Domingo Havana Puerto_Rico'.split(' ').map(city => 'America/' + city)],
    pt: ['Europe/Lisbon', 'Atlantic/Azores', 'Atlantic/Madeira', 'Africa/Luanda', 'Africa/Maputo',
      ...'Sao_Paulo Bahia Manaus Rio_Branco Fortaleza Belem Araguaina Maceio Recife Santarem Cuiaba Campo_Grande Noronha Boa_Vista Porto_Velho Eirunepe'.split(' ').map(city => 'America/' + city)]
  }
  const regional = zone?.startsWith('America/Argentina/') ? 'es'
    : Object.keys(regions).find(code => regions[code].includes(zone))
  const preferred = (navigator.languages || [navigator.language]).map(tag => tag.split('-')[0])
  const code = languages.includes(saved) ? saved : regional || preferred.find(lang => languages.includes(lang)) || 'en'
  location.replace('./' + code + '/' + location.search + location.hash)
})()
