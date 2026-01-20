import styles from './Header.module.less'
const Header = () => {
    return (
    <div className={styles.container}>
        <div className={styles.logo}>🐾</div>
        <div className={styles.title}>
            <div>柯基简历助手</div>
            <div>让简历更出色，让求职更成功</div>
        </div>
    </div>
    )
}
export default Header;
