import type { ComponentType } from 'react'
import { Avatar } from './Avatar'
import { BrandSheet } from './BrandSheet'
import {
  CarouselCover, CarouselEnd, TipFuel, TipFun, TipOverthink, TipPace, TipTreat,
} from './carousel'
import { CoupleOf5ksPost, DistancesPost, FirstHalfPost, GoalPost, MySwimmingEraPost, RanAHalfPost, ToDoPost, TriWordsPost, WhatDoYouEatPost } from './lineup'
import {
  FirstYearPost, LaunchPost, QuotePost, RestPost, SwimmingEraPost, TrackerPost,
} from './posts'
import { DrawnEnd, DrawnFuel, DrawnFun, DrawnOverthink, DrawnPace, DrawnTreat } from './tips'
import { WordEnd, WordFuel, WordFun, WordOverthink, WordPace, WordTreat } from './wordTips'

export type ArtboardEntry = {
  id: string
  title: string
  width: number
  height: number
  Component: ComponentType
}

const post = (id: string, title: string, Component: ComponentType): ArtboardEntry => ({
  id, title, width: 1080, height: 1350, Component,
})

/** Every artboard, in gallery order. `id` is the URL parameter and the export filename. */
export const artboards: ArtboardEntry[] = [
  { id: 'brand-sheet', title: 'Brand sheet', width: 1440, height: 1590, Component: BrandSheet },
  { id: 'profile-picture', title: 'Profile picture', width: 1080, height: 1080, Component: Avatar },
  post('goal-2027', 'I will do a triathlon in 2027', GoalPost),
  post('first-post', 'First post', LaunchPost),
  post('to-do-2027', '2027 to do list', ToDoPost),
  post('couple-of-5ks', 'It’s just a couple of 5ks', CoupleOf5ksPost),
  post('triathlon-distances', 'How long is a triathlon', DistancesPost),
  post('my-first-half', 'My first half', FirstHalfPost),
  post('triathlon-words', 'Triathlon words', TriWordsPost),
  post('my-swimming-era', 'My swimming era', MySwimmingEraPost),
  post('what-do-you-eat', 'What do you eat', WhatDoYouEatPost),
  post('ran-a-half', 'Ran a half', RanAHalfPost),
  post('day-4-text', 'Text post, day 4', QuotePost),
  post('recovery', 'Recovery post', RestPost),
  post('progress-tracker', 'Progress tracker', TrackerPost),
  post('day-13-hand-drawn', 'Hand-drawn post, day 13', SwimmingEraPost),
  post('day-28-hand-drawn', 'Hand-drawn post, day 28', FirstYearPost),
  post('0-to-211-1', '0 to 2:11, cover', CarouselCover),
  post('0-to-211-2', '0 to 2:11, slide 2', TipPace),
  post('0-to-211-3', '0 to 2:11, slide 3', TipOverthink),
  post('0-to-211-4', '0 to 2:11, slide 4', TipFuel),
  post('0-to-211-5', '0 to 2:11, slide 5', TipFun),
  post('0-to-211-6', '0 to 2:11, slide 6', TipTreat),
  post('0-to-211-7', '0 to 2:11, slide 7', CarouselEnd),
  post('drawn-tip-1', 'Drawn tip 1', DrawnPace),
  post('drawn-tip-2', 'Drawn tip 2', DrawnOverthink),
  post('drawn-tip-3', 'Drawn tip 3', DrawnFuel),
  post('drawn-tip-4', 'Drawn tip 4', DrawnFun),
  post('drawn-tip-5', 'Drawn tip 5', DrawnTreat),
  post('drawn-tip-end', 'Drawn tips, last slide', DrawnEnd),
  post('word-tip-1', 'Word tip 1', WordPace),
  post('word-tip-2', 'Word tip 2', WordOverthink),
  post('word-tip-3', 'Word tip 3', WordFuel),
  post('word-tip-4', 'Word tip 4', WordFun),
  post('word-tip-5', 'Word tip 5', WordTreat),
  post('word-tip-end', 'Word tips, last slide', WordEnd),
]
