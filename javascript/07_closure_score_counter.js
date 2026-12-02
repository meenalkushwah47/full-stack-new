/*
TASK 7: Score Counter
Topics: closures
Create a counter that remembers the score between function calls.
*/

function createScoreCounter(start = 0) {
  let score = start;

  return {
    add(points) {
      score += points;
      return score;
    },
    getScore() {
      return score;
    }
  };
}

const gameScore = createScoreCounter();
console.log(gameScore.add(10)); // 10
console.log(gameScore.add(5));  // 15
console.log(gameScore.getScore()); // 15
