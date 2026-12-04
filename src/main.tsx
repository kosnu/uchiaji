import { Button } from '@base-ui/react/button'
import { Input } from '@base-ui/react/input'
import { useState, type FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import './theme.css'
import styles from './Recipe.module.css'

type Preparation = { ingredients: string; steps: string }
type Recipe = { title: string; original: Preparation; personal?: Preparation }
const storageKey = 'uchiaji.recipe.v1'

function isPreparation(value: unknown): value is Preparation {
  return typeof value === 'object' && value !== null &&
    'ingredients' in value && typeof value.ingredients === 'string' &&
    'steps' in value && typeof value.steps === 'string'
}

function readRecipe(): { recipe: Recipe | null; error: string } {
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

function RecipeForm({ recipe, save, cancel }: {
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

function App() {
  const [initial] = useState(readRecipe)
  const [recipe, setRecipe] = useState(initial.recipe)
  const [error, setError] = useState(initial.error)
  const [editing, setEditing] = useState(false)
  const [showOriginal, setShowOriginal] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  function save(next: Recipe) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      setError('レシピを保存できませんでした。入力を残しています。')
      return
    }
    setRecipe(next)
    setError('')
    setEditing(false)
    setShowOriginal(false)
    setAnnouncement(next.personal ? '自分版を保存しました。' : 'レシピを登録しました。')
  }

  const showingPersonal = !!recipe?.personal && !showOriginal
  const displayed = showingPersonal ? recipe?.personal : recipe?.original

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>わたしのレシピ帳</span>
        <h1>うち味</h1>
        <p>今日のひと工夫を、うちの定番に。</p>
      </header>
      <p className={styles.status} role="status">{announcement}</p>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <section className={styles.paper} aria-labelledby="recipe-heading">
        {!recipe || editing ? (
          <>
            <h2 id="recipe-heading">{recipe ? '自分版を作る' : '最初のレシピを登録'}</h2>
            {recipe && <p>元のレシピはそのまま残ります。</p>}
            <RecipeForm recipe={recipe} save={save} cancel={() => { setEditing(false); setError('') }} />
          </>
        ) : (
          <>
            <span className={styles.badge}>{showingPersonal ? '自分版' : '元のレシピ'}</span>
            <h2 id="recipe-heading">{recipe.title}</h2>
            <h3>材料・分量</h3>
            <p className={styles.lines}>{displayed?.ingredients}</p>
            <h3>作り方</h3>
            <p className={styles.lines}>{displayed?.steps}</p>
            <div className={styles.actions}>
              {recipe.personal && (
                <Button type="button" className={styles.secondary} onClick={() => setShowOriginal(!showOriginal)}>
                  {showOriginal ? '自分版を見る' : '元のレシピを見る'}
                </Button>
              )}
              <Button className={styles.button} type="button" onClick={() => { setEditing(true); setAnnouncement('') }}>
                {recipe.personal ? '自分版を編集' : '自分版を作る'}
              </Button>
            </div>
          </>
        )}
      </section>
      <footer className={styles.footer}>レシピはこのブラウザだけに保存されます。</footer>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
