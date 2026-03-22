export function generateDraw() {
    const numbers = new Set<number>()
  
    while (numbers.size < 5) {
      numbers.add(Math.floor(Math.random() * 45) + 1)
    }
  
    return Array.from(numbers)
  }
  
  export function countMatches(userScores: number[], draw: number[]) {
    return userScores.filter(score => draw.includes(score)).length
  }
  
  // 🔥 NEW FUNCTION (Winner Logic)
  export function getMatchResult(matchCount: number) {
    if (matchCount === 5) return "Jackpot 🏆"
    if (matchCount === 4) return "2nd Prize 🎉"
    if (matchCount === 3) return "3rd Prize 👍"
    return "No Win ❌"
  }