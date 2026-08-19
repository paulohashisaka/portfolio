import { useEffect, useRef } from 'react'

export default function LiquidTrail() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) return undefined

    let width = window.innerWidth
    let height = window.innerHeight
    let columns = 0
    let rows = 0
    let stride = 0
    let size = 0
    let velocityX, velocityY, previousX, previousY, density, previousDensity, pressure, divergence, curl, pixels
    let frame = 0
    let running = false
    let lastPointer = null
    let idleFrames = 0
    const indexAt = (x, y) => x + stride * y

    const setBoundary = (boundary, field) => {
      for (let x = 1; x <= columns; x += 1) {
        field[indexAt(x, 0)] = boundary === 2 ? -field[indexAt(x, 1)] : field[indexAt(x, 1)]
        field[indexAt(x, rows + 1)] = boundary === 2 ? -field[indexAt(x, rows)] : field[indexAt(x, rows)]
      }
      for (let y = 1; y <= rows; y += 1) {
        field[indexAt(0, y)] = boundary === 1 ? -field[indexAt(1, y)] : field[indexAt(1, y)]
        field[indexAt(columns + 1, y)] = boundary === 1 ? -field[indexAt(columns, y)] : field[indexAt(columns, y)]
      }
      field[indexAt(0, 0)] = .5 * (field[indexAt(1, 0)] + field[indexAt(0, 1)])
      field[indexAt(0, rows + 1)] = .5 * (field[indexAt(1, rows + 1)] + field[indexAt(0, rows)])
      field[indexAt(columns + 1, 0)] = .5 * (field[indexAt(columns, 0)] + field[indexAt(columns + 1, 1)])
      field[indexAt(columns + 1, rows + 1)] = .5 * (field[indexAt(columns, rows + 1)] + field[indexAt(columns + 1, rows)])
    }

    const solve = (boundary, target, source, amount, divisor, iterations = 5) => {
      const inverse = 1 / divisor
      for (let iteration = 0; iteration < iterations; iteration += 1) {
        for (let y = 1; y <= rows; y += 1) for (let x = 1; x <= columns; x += 1) {
          const position = indexAt(x, y)
          target[position] = (source[position] + amount * (target[position - 1] + target[position + 1] + target[position - stride] + target[position + stride])) * inverse
        }
        setBoundary(boundary, target)
      }
    }

    const diffuse = (boundary, target, source, diffusion, timestep) => {
      const amount = timestep * diffusion * columns * rows
      solve(boundary, target, source, amount, 1 + 4 * amount)
    }

    const project = () => {
      for (let y = 1; y <= rows; y += 1) for (let x = 1; x <= columns; x += 1) {
        const position = indexAt(x, y)
        divergence[position] = -.5 * ((velocityX[position + 1] - velocityX[position - 1]) / columns + (velocityY[position + stride] - velocityY[position - stride]) / rows)
        pressure[position] = 0
      }
      setBoundary(0, divergence); setBoundary(0, pressure)
      solve(0, pressure, divergence, 1, 4, 8)
      for (let y = 1; y <= rows; y += 1) for (let x = 1; x <= columns; x += 1) {
        const position = indexAt(x, y)
        velocityX[position] -= .5 * columns * (pressure[position + 1] - pressure[position - 1])
        velocityY[position] -= .5 * rows * (pressure[position + stride] - pressure[position - stride])
      }
      setBoundary(1, velocityX); setBoundary(2, velocityY)
    }

    const advect = (boundary, target, source, flowX, flowY, timestep) => {
      const timestepX = timestep * columns
      const timestepY = timestep * rows
      for (let y = 1; y <= rows; y += 1) for (let x = 1; x <= columns; x += 1) {
        const position = indexAt(x, y)
        let sourceX = Math.max(.5, Math.min(columns + .5, x - timestepX * flowX[position]))
        let sourceY = Math.max(.5, Math.min(rows + .5, y - timestepY * flowY[position]))
        const x0 = Math.floor(sourceX), x1 = x0 + 1, y0 = Math.floor(sourceY), y1 = y0 + 1
        const weightX = sourceX - x0, weightY = sourceY - y0
        target[position] = (1 - weightX) * ((1 - weightY) * source[indexAt(x0, y0)] + weightY * source[indexAt(x0, y1)]) + weightX * ((1 - weightY) * source[indexAt(x1, y0)] + weightY * source[indexAt(x1, y1)])
      }
      setBoundary(boundary, target)
    }

    const addVorticity = (strength) => {
      for (let y = 1; y <= rows; y += 1) for (let x = 1; x <= columns; x += 1) {
        const position = indexAt(x, y)
        curl[position] = (velocityY[position + 1] - velocityY[position - 1] - velocityX[position + stride] + velocityX[position - stride]) * .5
      }
      for (let y = 2; y < rows; y += 1) for (let x = 2; x < columns; x += 1) {
        const position = indexAt(x, y)
        let gradientX = Math.abs(curl[position + 1]) - Math.abs(curl[position - 1])
        let gradientY = Math.abs(curl[position + stride]) - Math.abs(curl[position - stride])
        const length = Math.hypot(gradientX, gradientY) + .0001
        gradientX /= length; gradientY /= length
        velocityX[position] += gradientY * -curl[position] * strength
        velocityY[position] += gradientX * curl[position] * strength
      }
    }

    const reset = () => {
      width = window.innerWidth; height = window.innerHeight
      columns = Math.max(76, Math.min(150, Math.round(width / 9)))
      rows = Math.max(48, Math.round(columns * height / width))
      stride = columns + 2; size = stride * (rows + 2)
      velocityX = new Float32Array(size); velocityY = new Float32Array(size)
      previousX = new Float32Array(size); previousY = new Float32Array(size)
      density = new Float32Array(size); previousDensity = new Float32Array(size)
      pressure = new Float32Array(size); divergence = new Float32Array(size); curl = new Float32Array(size)
      canvas.width = columns; canvas.height = rows
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`
      pixels = ctx.createImageData(columns, rows)
    }

    const inject = (clientX, clientY, deltaX, deltaY) => {
      const centerX = 1 + clientX / width * columns
      const centerY = 1 + clientY / height * rows
      const radius = Math.max(4, columns * .035)
      const forceX = Math.max(-.65, Math.min(.65, deltaX / width * 8))
      const forceY = Math.max(-.65, Math.min(.65, deltaY / height * 8))
      for (let offsetY = -Math.ceil(radius); offsetY <= Math.ceil(radius); offsetY += 1) for (let offsetX = -Math.ceil(radius); offsetX <= Math.ceil(radius); offsetX += 1) {
        const x = Math.round(centerX + offsetX), y = Math.round(centerY + offsetY)
        if (x < 1 || x > columns || y < 1 || y > rows) continue
        const weight = Math.exp(-(offsetX * offsetX + offsetY * offsetY) / (radius * radius * .58))
        const position = indexAt(x, y)
        density[position] = Math.min(1.35, density[position] + weight * .23)
        velocityX[position] += (forceX - offsetY * .0025) * weight
        velocityY[position] += (forceY + offsetX * .0025) * weight
      }
      idleFrames = 0
      if (!running) { running = true; frame = requestAnimationFrame(update) }
    }

    const draw = () => {
      let strongest = 0
      for (let y = 1; y <= rows; y += 1) for (let x = 1; x <= columns; x += 1) {
        const position = indexAt(x, y)
        const value = density[position]
        strongest = Math.max(strongest, value)
        const pixel = ((y - 1) * columns + (x - 1)) * 4
        const gradient = Math.hypot(density[position + 1] - density[position - 1], density[position + stride] - density[position - stride])
        const softBody = Math.pow(Math.max(0, value), .82) * 16
        const liquidEdge = Math.min(52, gradient * 310)
        pixels.data[pixel] = 24; pixels.data[pixel + 1] = 24; pixels.data[pixel + 2] = 22
        pixels.data[pixel + 3] = Math.min(62, softBody + liquidEdge)
      }
      ctx.putImageData(pixels, 0, 0)
      return strongest
    }

    const update = () => {
      const timestep = .075
      previousX.set(velocityX); previousY.set(velocityY)
      diffuse(1, velocityX, previousX, .000045, timestep); diffuse(2, velocityY, previousY, .000045, timestep)
      project()
      previousX.set(velocityX); previousY.set(velocityY)
      advect(1, velocityX, previousX, previousX, previousY, timestep); advect(2, velocityY, previousY, previousX, previousY, timestep)
      addVorticity(.072); project()
      previousDensity.set(density); diffuse(0, density, previousDensity, .00002, timestep)
      previousDensity.set(density); advect(0, density, previousDensity, velocityX, velocityY, timestep)
      for (let position = 0; position < size; position += 1) { density[position] *= .989; velocityX[position] *= .996; velocityY[position] *= .996 }
      const strongest = draw()
      idleFrames += 1
      if (strongest > .008 && idleFrames < 520) frame = requestAnimationFrame(update)
      else { running = false; ctx.clearRect(0, 0, columns, rows) }
    }

    const onPointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
      const current = { x: event.clientX, y: event.clientY }
      if (!lastPointer) { lastPointer = current; return }
      const deltaX = current.x - lastPointer.x, deltaY = current.y - lastPointer.y
      const distance = Math.hypot(deltaX, deltaY)
      if (distance > 2) {
        const steps = Math.min(10, Math.max(1, Math.ceil(distance / 13)))
        for (let step = 1; step <= steps; step += 1) {
          const ratio = step / steps
          inject(lastPointer.x + deltaX * ratio, lastPointer.y + deltaY * ratio, deltaX / steps, deltaY / steps)
        }
        lastPointer = current
      }
    }

    const resetPointer = () => { lastPointer = null }
    reset()
    window.addEventListener('resize', reset)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', resetPointer)
    return () => {
      window.removeEventListener('resize', reset); window.removeEventListener('pointermove', onPointerMove); window.removeEventListener('pointerleave', resetPointer)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={canvasRef} className="liquid-trail" aria-hidden="true" />
}
