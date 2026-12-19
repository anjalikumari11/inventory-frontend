import lavenderFlowers from '../../../assets/botanical/lavender-cosmos.png'
import pinkFlowers from '../../../assets/botanical/pink-cosmos.png'
import purpleFlowers from '../../../assets/botanical/purple-wildflowers.png'
import yellowFlowers from '../../../assets/botanical/yellow-wildflowers.png'

export const botanicalThemes = {
  recover: { accent: '#a79acd', glow: 'rgba(167, 154, 205, .38)', floralAsset: lavenderFlowers },
  performance: { accent: '#d8a0b5', glow: 'rgba(216, 160, 181, .38)', floralAsset: pinkFlowers },
  balance: { accent: '#b49bd3', glow: 'rgba(180, 155, 211, .38)', floralAsset: purpleFlowers },
  energy: { accent: '#e3c477', glow: 'rgba(227, 196, 119, .35)', floralAsset: yellowFlowers },
  default: { accent: '#b8afd0', glow: 'rgba(184, 175, 208, .32)', floralAsset: lavenderFlowers },
}

export function getBotanicalTheme(productId) {
  const key = productId?.split('-')[0]
  return botanicalThemes[key] || botanicalThemes.default
}
