// Mỗi theme gồm 2 màu cho LinearGradient (trên → dưới)
const THEMES = {
  sunny: ['#4A90E2', '#87CEEB'],     // xanh dương → xanh da trời
  cloudy: ['#6B7B8C', '#A0AEC0'],    // xám xanh → xám nhạt
  rainy: ['#2C3E50', '#4A5568'],     // xanh đen → xám đậm
  night: ['#1A1A2E', '#16213E'],     // đêm tối
  snow: ['#8CA6DB', '#B8C6DB'],      // xanh băng
};

// Nhận mã icon từ API (vd "01d", "10n") → trả về mảng màu
export function getGradientByIcon(iconCode = '01d') {
  const isNight = iconCode.endsWith('n');   // "n" = night
  const prefix = iconCode.slice(0, 2);      // "01", "10"...

  if (isNight) return THEMES.night;
  if (['09', '10', '11'].includes(prefix)) return THEMES.rainy;
  if (prefix === '13') return THEMES.snow;
  if (['02', '03', '04'].includes(prefix)) return THEMES.cloudy;
  return THEMES.sunny; // mặc định "01" = nắng
}