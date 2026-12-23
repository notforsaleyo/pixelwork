// Pixelbolt bakes the shirt; its moving silhouette also casts the shadow.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { compileBodies } from '../../.agents/upstream/Pixelbolt/src/bodies.js'

const input = JSON.parse(readFileSync('laundry.bodies.json', 'utf8'))
const { recipe, metadata, warnings } = compileBodies(input)
if (warnings?.length) throw Error(warnings.join('\n'))

const motion = [0, 0, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 0, 0, 0, 0]
if (recipe.frames.length !== motion.length) throw Error('Expected a 16-frame loop')

for (const [i, frame] of recipe.frames.entries()) {
  const tee = frame.ops.find(op => op.op === 'grid')
  // Project the cloth onto a foreshortened patch of lawn, lit from the left.
  const shadow = Array.from({ length: 6 }, () => Array(50).fill('.'))
  tee.rows.forEach((row, y) => {
    const height = 51 - tee.y - y
    for (let x = 0; x < row.length; x++) {
      if (row[x] === '.') continue
      const sx = Math.round(54 + (tee.x + x - 54) * .84 + .38 * height) - 42
      const sy = Math.floor((height - 8) / 6)
      if (sy < 0 || sy >= shadow.length || sx < 0 || sx >= shadow[0].length) continue
      const grass = recipe.symbols.meadow[51 + sy][42 + sx]
      shadow[sy][sx] = sy === 0 || sy === 5 || 'abn'.includes(grass) ? 'q' : 'r'
    }
  })
  frame.ops.splice(1, 0, { op: 'grid', x: 42, y: 51, rows: shadow.map(row => row.join('')) })

  // Flower heads lean with the gust; their stems stay rooted.
  for (const [x, y, lag] of [[5, 54, 0], [104, 55, 3]]) {
    const sway = motion.at(i - lag)
    frame.ops.push(
      { op: 'line', x: x + 1, y: y + 6, x2: x + 1 + sway, y2: y + 2, color: 's' },
      { op: 'stamp', symbol: 'daisy', x: x + sway, y }
    )
  }
}

mkdirSync('out', { recursive: true })
writeFileSync('out/laundry.json', JSON.stringify(recipe, null, 2) + '\n')
console.log('Cloth loop:', metadata.effects.breeze.loop)
