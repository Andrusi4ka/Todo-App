import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import styles from "./App.module.css"

createRoot(document.getElementById('root')!).render(
    <div className={styles.container}>
        <App />
    </div>

)
