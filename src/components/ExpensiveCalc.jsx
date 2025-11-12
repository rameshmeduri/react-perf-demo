
import React, { useMemo } from 'react'
import { nthPrime } from '../utils/prime.js'

export default function ExpensiveCalc({ n }) {
  const value = useMemo(() => nthPrime(n), [n])
  return (
    <div style={{ marginTop: 12 }}>
      <div><b>{n}</b>th prime = <code>{value}</code></div>
    </div>
  )
}
