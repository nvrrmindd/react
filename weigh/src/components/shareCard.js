/** Draws a square result card on a canvas and downloads it as PNG. */
export function downloadCard({ weightText, title, lines }) {
  const size = 1080
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  const bg = ctx.createLinearGradient(0, 0, 0, size)
  bg.addColorStop(0, '#cfe6ff')
  bg.addColorStop(1, '#fff6e5')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, size, size)

  // ground
  ctx.fillStyle = '#9ed08a'
  ctx.fillRect(0, size - 120, size, 120)

  ctx.textAlign = 'center'
  ctx.fillStyle = '#2b2f45'
  ctx.font = '600 40px Nunito, sans-serif'
  ctx.fillText(`I weigh ${weightText}, which is…`, size / 2, 130)

  ctx.font = '84px "DM Serif Display", Georgia, serif'
  wrap(ctx, title, size / 2, 240, size - 140, 92)

  ctx.font = '700 44px Nunito, sans-serif'
  lines.slice(0, 6).forEach((line, i) => {
    ctx.fillText(line, size / 2, 470 + i * 76)
  })

  ctx.font = '700 32px Nunito, sans-serif'
  ctx.fillStyle = '#ffffff'
  ctx.fillText('weight in everything', size / 2, size - 50)

  const a = document.createElement('a')
  a.download = 'my-weight-in-everything.png'
  a.href = canvas.toDataURL('image/png')
  a.click()
}

function wrap(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ')
  let line = ''
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y)
      line = word
      y += lineHeight
    } else line = test
  }
  ctx.fillText(line, x, y)
}
