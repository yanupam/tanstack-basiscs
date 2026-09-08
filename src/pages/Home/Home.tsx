import { Link } from 'react-router-dom'
import { interviewQuestions } from '../../interviewQuestions'
import styles from './Home.module.scss'

const Home = () => {
  return (
    <div className={styles.home}>
      <h2>Home</h2>
      <p>Frontend interview practice questions:</p>
      <div className={styles.grid}>
        {interviewQuestions.map((question) => (
          <Link key={question.path} to={question.path} className={styles.card}>
            <div className={styles.cardLabel}>{question.label}</div>
            <div className={styles.cardDescription}>{question.description}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home
