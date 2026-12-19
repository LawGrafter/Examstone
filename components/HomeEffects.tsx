'use client'

import { useEffect } from 'react'
import { initHome } from './home-effects'

export default function HomeEffects() {
  useEffect(() => initHome(), [])
  return null
}
