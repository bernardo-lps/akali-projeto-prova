import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.title}>Akali Main</div>
      <ul className={styles.links}>
        <li><Link to="/" className={styles.link}>Home</Link></li>
        <li><Link to="/historia" className={styles.link}>História</Link></li>
        <li><Link to="/habilidades" className={styles.link}>Habilidades</Link></li>
        <li><Link to="/skins" className={styles.link}>Skins</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;