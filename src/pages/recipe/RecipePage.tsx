import { Button } from '@base-ui/react/button'
import { useState } from 'react'
import { RecipeForm } from './RecipeForm'
import type { Recipe } from './recipe'
import { readRecipe, writeRecipe } from './recipe-storage'
import styles from './Recipe.module.css'

export function RecipePage() {
  const [initial] = useState(readRecipe)
  const [recipe, setRecipe] = useState(initial.recipe)
  const [error, setError] = useState(initial.error)
  const [editing, setEditing] = useState(false)
  const [showOriginal, setShowOriginal] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  function save(next: Recipe) {
    try {
      writeRecipe(next)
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
