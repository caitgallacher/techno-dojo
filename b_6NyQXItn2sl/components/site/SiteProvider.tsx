'use client'

import { createContext, useCallback, useContext, useState } from 'react'
import { Player } from './Player'
import { PracticeSheet, type SheetPractice } from './PracticeSheet'
import { Consent } from './Consent'

type Site = {
  openPlayer: (pick?: 'calm' | 'steady') => void
  openSheet: (p: SheetPractice) => void
}

const Ctx = createContext<Site>({ openPlayer: () => {}, openSheet: () => {} })
export const useSite = () => useContext(Ctx)

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [player, setPlayer] = useState<null | 'calm' | 'steady'>(null)
  const [sheet, setSheet] = useState<SheetPractice | null>(null)
  const openPlayer = useCallback((pick: 'calm' | 'steady' = 'calm') => { setSheet(null); setPlayer(pick) }, [])
  const openSheet = useCallback((p: SheetPractice) => setSheet(p), [])
  return (
    <Ctx.Provider value={{ openPlayer, openSheet }}>
      {children}
      {sheet && <PracticeSheet p={sheet} onClose={() => setSheet(null)} onPlayHere={() => openPlayer('calm')} />}
      {player && <Player initial={player} onClose={() => setPlayer(null)} />}
      <Consent />
    </Ctx.Provider>
  )
}
