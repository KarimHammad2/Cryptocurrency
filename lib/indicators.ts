// Technical indicator calculations

export function calculateSMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = []

  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(null)
      continue
    }

    const slice = data.slice(i - period + 1, i + 1)
    const sum = slice.reduce((acc, val) => acc + val, 0)
    result.push(sum / period)
  }

  return result
}

export function calculateEMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = []
  const multiplier = 2 / (period + 1)

  // Calculate SMA for first value
  let ema = 0
  for (let i = 0; i < period; i++) {
    ema += data[i]
  }
  ema = ema / period

  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(null)
    } else if (i === period - 1) {
      result.push(ema)
    } else {
      ema = (data[i] - ema) * multiplier + ema
      result.push(ema)
    }
  }

  return result
}

export function calculateRSI(data: number[], period = 14): (number | null)[] {
  const result: (number | null)[] = []

  if (data.length < period + 1) {
    return data.map(() => null)
  }

  const gains: number[] = []
  const losses: number[] = []

  // Calculate price changes
  for (let i = 1; i < data.length; i++) {
    const change = data[i] - data[i - 1]
    gains.push(change > 0 ? change : 0)
    losses.push(change < 0 ? -change : 0)
  }

  // Calculate RSI
  for (let i = 0; i < data.length; i++) {
    if (i < period) {
      result.push(null)
      continue
    }

    const gainSlice = gains.slice(i - period, i)
    const lossSlice = losses.slice(i - period, i)

    const avgGain = gainSlice.reduce((a, b) => a + b, 0) / period
    const avgLoss = lossSlice.reduce((a, b) => a + b, 0) / period

    if (avgLoss === 0) {
      result.push(100)
      continue
    }

    const rs = avgGain / avgLoss
    const rsi = 100 - 100 / (1 + rs)
    result.push(rsi)
  }

  return result
}
