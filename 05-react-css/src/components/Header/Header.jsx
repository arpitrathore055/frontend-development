import styles from './Header.module.css'

const Header=()=>{
    return (
        <div className={styles.header}>
            <h2 className={styles.logo}>Header</h2>
            <button className={styles.btn}>Header Button</button>
        </div>
    )
}

export default Header