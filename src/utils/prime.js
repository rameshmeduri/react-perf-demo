
// Very naive nth prime to simulate heavy CPU work
export function nthPrime(n) {
  if (n < 1) return 2
  let count = 0
  let num = 1
  while (count < n) {
    num++
    if (isPrime(num)) count++
  }
  return num
}

function isPrime(x) {
  if (x < 2) return false
  if (x % 2 === 0) return x === 2
  const limit = Math.floor(Math.sqrt(x))
  for (let i = 3; i <= limit; i += 2) {
    if (x % i === 0) return false
  }
  return true
}
