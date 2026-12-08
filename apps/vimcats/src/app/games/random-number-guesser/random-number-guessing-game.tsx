'use client'

import { Button } from '@repo/ui/button'
import { Input } from '@repo/ui/input'
import { useState } from 'react'
import { RandomNumberGuessingGameEngineProps } from './page'

export default function RandomNumberGuessingGame({
  randomNumber,
  endGame,
  maxGuessCount,
}: RandomNumberGuessingGameEngineProps) {
  const [guessCount, setGuessCount] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [guess, setGuess] = useState(0)
  const [hasWon, setGameOver] = useState(false)

  function submitGuess(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const newGuessCount = guessCount + 1
    if (guess === randomNumber) {
      setFeedback(`You won in ${newGuessCount} guesses!`)
      setGameOver(true)
    } else if (newGuessCount === maxGuessCount) {
      setFeedback(`You lose!  The correct number was ${randomNumber} :(`)
      setGameOver(true)
    } else if (guess < randomNumber) {
      setFeedback('Higher')
    } else if (guess > randomNumber) {
      setFeedback('Lower')
    }
    setGuessCount(newGuessCount)
  }
  function onSubmitEndGame(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setGuessCount(0)
    setFeedback('')
    setGameOver(false)
    endGame()
  }
  return (
    <div
      className={`${maxGuessCount - 1 === guessCount ? 'bg-red-50' : ''} ${maxGuessCount == guessCount ? 'bg-red-200' : ''} ${hasWon ? '!bg-green-100' : ''} p-10 rounded-md transition-colors`}
    >
      {hasWon ? (
        <form className="flex flex-col gap-4" onSubmit={onSubmitEndGame}>
          <div>{feedback}</div>
          <Button type="submit">End Game</Button>
        </form>
      ) : (
        <form className="flex flex-col gap-4" onSubmit={submitGuess}>
          <Input
            name="guess"
            id="guess"
            type="number"
            placeholder="Enter your guess"
            value={guess}
            setValue={(newValue) => setGuess(Number(newValue))}
          />
          <div>{feedback}</div>
          <div>You have guessed {guessCount} times</div>
          <div>You have {maxGuessCount - guessCount} guesses left</div>
          <Button type="submit">Feeling lucky?</Button>
        </form>
      )}
    </div>
  )
}
