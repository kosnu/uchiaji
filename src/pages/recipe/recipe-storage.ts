import type { Recipe } from './recipe'

const storageKey = 'uchiaji.recipe.v1'

function isPreparation(value: unknown): value is Recipe['original'] {
  return typeof value === 'object' && value !== null &&
    'ingredients' in value && typeof value.ingredients === 'string' &&
    'steps' in value && typeof value.steps === 'string'
}

export function readRecipe(): { recipe: Recipe | null; error: string } {
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return { recipe: null, error: '' }
    const recipe = JSON.parse(raw)
    if (!recipe || typeof recipe.title !== 'string' || !isPreparation(recipe.original) ||
        (recipe.personal !== undefined && !isPreparation(recipe.personal))) {
      throw new Error('Invalid recipe')
    }
    return { recipe, error: '' }
  } catch {
    return { recipe: null, error: 'このブラウザに保存したレシピを読み込めませんでした。' }
  }
}

export function writeRecipe(recipe: Recipe) {
  localStorage.setItem(storageKey, JSON.stringify(recipe))
}
