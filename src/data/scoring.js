export function getRecommendations(answers) {
  const base = {
    jerusalem: 80,
    north:     75,
    coastal:   72,
    telaviv:   70,
    beersheva: 65,
  }

  let scores = { ...base }

  // По цели
  if (answers.goal === "protect") {
    scores.jerusalem += 15
    scores.telaviv   += 10
    scores.beersheva -= 10
  }
  if (answers.goal === "grow") {
    scores.north     += 12
    scores.beersheva += 15
    scores.telaviv   -= 5
  }
  if (answers.goal === "income") {
    scores.coastal   += 15
    scores.north     += 10
  }
  if (answers.goal === "aliya") {
    scores.north     += 10
    scores.coastal   += 8
  }

  // По бюджету
  if (answers.amount === "small") {
    scores.telaviv   -= 20
    scores.north     += 10
    scores.beersheva += 8
  }
  if (answers.amount === "xlarge") {
    scores.telaviv   += 10
    scores.jerusalem += 8
  }

  // По горизонту
  if (answers.horizon === "short") {
    scores.beersheva += 10
    scores.north     += 8
    scores.jerusalem -= 5
  }
  if (answers.horizon === "long") {
    scores.jerusalem += 12
    scores.telaviv   += 8
  }

  // По происхождению капитала
  if (answers.location === "cis") {
    scores.jerusalem += 5 // безопасная гавань
  }

  return Object.entries(scores)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3)
    .map(([id, score]) => ({ id, score: Math.min(score, 98) }))
}

export function getInvestorProfile(answers) {
  const goal = answers.goal
  const profileMap = {
    protect: "Capital Keeper",
    grow:    "Global Nomad",
    income:  "Global Nomad",
    aliya:   "Lifestyle Aliyah",
  }
  return profileMap[goal] || "Capital Keeper"
}
