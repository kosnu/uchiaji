import { Button } from '@base-ui/react/button'
import { Input } from '@base-ui/react/input'
import type { FormEvent } from 'react'
import type { Recipe } from './recipe'
import styles from './Recipe.module.css'

export function RecipeForm({ recipe, save, cancel }: {
  recipe: Recipe | null
  save: (recipe: Recipe) => void
  cancel: () => void
}) {
  const preparation = recipe?.personal ?? recipe?.original

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const values = {
      title: recipe?.title ?? '',
      ingredients: '',
      steps: '',
    }
    for (const key of ['title', 'ingredients', 'steps'] as const) {
      const field = form.elements.namedItem(key)
      if (!(field instanceof HTMLInputElement) && !(field instanceof HTMLTextAreaElement)) continue
      const value = String(data.get(key) ?? '').trim()
      field.setCustomValidity(value ? '' : '空白以外の文字を入力してください。')
      if (!field.reportValidity()) return
      values[key] = value
    }
    const { title, ingredients, steps } = values
    const version = { ingredients, steps }
    save(recipe ? { ...recipe, personal: version } : { title, original: version })
  }

  return (
    <form onSubmit={submit} onInput={(event) => { const field = event.target; if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity('') }}>
      {!recipe && <label className={styles.field}>料理名<Input className={styles.control} name="title" required maxLength={100} /></label>}
      <label className={styles.field}>材料・分量<textarea className={styles.control} name="ingredients" required rows={4} defaultValue={preparation?.ingredients} /></label>
      <label className={styles.field}>作り方<textarea className={styles.control} name="steps" required rows={4} defaultValue={preparation?.steps} /></label>
      <div className={styles.actions}>
        {recipe && <Button className={styles.secondary} type="button" onClick={cancel}>キャンセル</Button>}
        <Button className={styles.button} type="submit">{recipe ? '自分版を保存' : 'レシピを登録'}</Button>
      </div>
    </form>
  )
}
