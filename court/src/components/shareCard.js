/** Draws the verdict as a 1080×1350 PNG with <canvas> and downloads it. */
function wrap(ctx, text, maxWidth) {
  const words = text.split(' ')
  const lines = []
  let line = ''
  for (const word of words) {
    const test = line ? line + ' ' + word : word
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}

export async function downloadVerdictCard(trial, verdict, sentence) {
  await document.fonts?.ready
  const W = 1080
  const H = 1350
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#f4ecd8'
  ctx.fillRect(0, 0, W, H)
  ctx.strokeStyle = '#2b2118'
  ctx.lineWidth = 6
  ctx.strokeRect(40, 40, W - 80, H - 80)
  ctx.lineWidth = 2
  ctx.strokeRect(56, 56, W - 112, H - 112)

  ctx.fillStyle = '#2b2118'
  ctx.textAlign = 'center'
  ctx.font = '600 30px Inter, sans-serif'
  ctx.fillText('COURT OF EVERYTHING', W / 2, 130)
  ctx.font = '26px "Special Elite", monospace'
  ctx.fillText(`${trial.court.name} · Case No. ${trial.caseNo}`, W / 2, 175)

  ctx.font = '120px serif'
  ctx.fillText(trial.judge.emoji, W / 2, 330)

  ctx.font = '900 54px Fraunces, Georgia, serif'
  let y = 430
  for (const line of wrap(ctx, `The People v. “${trial.subject}”`, W - 200)) {
    ctx.fillText(line, W / 2, y)
    y += 64
  }

  // stamp
  const color = verdict.tone === 'guilty' ? '#c0392b' : verdict.tone === 'innocent' ? '#1e7d4f' : '#8a6100'
  ctx.save()
  ctx.translate(W / 2, y + 150)
  ctx.rotate(-0.12)
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = 10
  ctx.font = '900 110px Fraunces, Georgia, serif'
  const sw = ctx.measureText(verdict.stamp).width + 80
  ctx.strokeRect(-sw / 2, -95, sw, 150)
  ctx.fillText(verdict.stamp, 0, 20)
  ctx.restore()

  ctx.fillStyle = '#2b2118'
  ctx.font = '34px "Special Elite", monospace'
  y += 320
  ctx.fillText(verdict.sub, W / 2, y)
  y += 70
  ctx.font = '600 32px Inter, sans-serif'
  const label = verdict.tone === 'guilty' ? 'Sentence' : verdict.tone === 'innocent' ? 'Reward' : 'Outcome'
  for (const line of wrap(ctx, `${label}: ${sentence}`, W - 220)) {
    ctx.fillText(line, W / 2, y)
    y += 44
  }

  ctx.font = '26px Inter, sans-serif'
  ctx.fillStyle = '#6b5a45'
  ctx.fillText(`Presiding: ${trial.judge.name}`, W / 2, H - 150)
  ctx.fillText('Get judged: nvrrmindd.github.io/react/court/dist', W / 2, H - 105)

  const link = document.createElement('a')
  link.download = `verdict-${trial.caseNo}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}
