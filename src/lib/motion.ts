export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 30,
  mass: 0.8,
}

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2 as const,
}
