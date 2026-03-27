import { useState } from 'react'
import recipes from './data/recipes.json'
import styles from './App.module.css'
import RecipeList from './components/RecipeList/RecipeList.jsx'
import RecipeSearch from './components/SearchRecipe/RecipeSearch.jsx'

export default function App() {
  const [orderedRecipes, setOrderedRecipes] = useState(recipes)
  const [searchTerm,setSearchTerm] = useState("")

  const filterRecipe = orderedRecipes.filter((recipe)=>
  recipe.name.toLowerCase().includes(searchTerm.toLocaleLowerCase()));

  function handleToggleOrder() {
    setOrderedRecipes((prev) => [...prev].reverse())
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerRow}>
          <h1 className={styles.title}>Recipe Book</h1>
          <button
            type="button"
            className={styles.toggle}
            onClick={handleToggleOrder}
          >
            Reverse order
          </button>
        </div>
      </header>
      <main className={styles.main}>
        <RecipeSearch searchTerm={searchTerm} onChange={setSearchTerm}> </RecipeSearch>
        <RecipeList recipes={filterRecipe}  />
      </main>

  
    </div>
  )
}
