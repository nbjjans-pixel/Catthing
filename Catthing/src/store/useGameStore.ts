import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Cat } from '../game/types'
import type { CatDraft } from '../game/generateCat'

function uid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return 'c' + Math.random().toString(36).slice(2) + Date.now().toString(36)
}

interface GameState {
  cats: Cat[]
  /** Ids of every part variant the player has discovered. */
  discovered: string[]
  /** Finalise a generated cat with a name and add it to the collection. */
  adoptCat: (draft: CatDraft, name: string) => Cat
  renameCat: (id: string, name: string) => void
  releaseCat: (id: string) => void
  resetEverything: () => void
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      cats: [],
      discovered: [],

      adoptCat: (draft, name) => {
        const cat: Cat = {
          ...draft,
          id: uid(),
          name: name.trim() || 'Unnamed Cat',
          adoptedAt: Date.now(),
        }
        set((state) => {
          const discovered = new Set(state.discovered)
          for (const partId of Object.values(draft.traits)) {
            discovered.add(partId)
          }
          return { cats: [cat, ...state.cats], discovered: [...discovered] }
        })
        return cat
      },

      renameCat: (id, name) =>
        set((state) => ({
          cats: state.cats.map((c) =>
            c.id === id ? { ...c, name: name.trim() || c.name } : c,
          ),
        })),

      releaseCat: (id) =>
        set((state) => ({ cats: state.cats.filter((c) => c.id !== id) })),

      resetEverything: () => set({ cats: [], discovered: [] }),
    }),
    {
      name: 'focus-cat-storage',
      version: 1,
    },
  ),
)
