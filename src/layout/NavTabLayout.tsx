import { NavLink, Outlet } from "react-router-dom";
import styles from './NavTabLayout.module.less'

const NavTabLayout = () => {
    return (
        <>
        <div className={styles.nav}>
            <NavLink to="upload" className={({isActive})=> 
            `${styles.navItem} ${styles.upload} ${isActive ? styles.active : ''} `}>
                <div>
                    <img src="/images/upload.svg"></img>
                    <span>上传简历</span>
                </div>
            </NavLink>
            <NavLink to="diary" className={({isActive})=>`${styles.navItem} ${styles.diary} ${isActive ? styles.active :''} `}>
                <div>
                    <img src="/images/diary.svg"/>
                    <span>简历库</span>
                </div>
            </NavLink>
        </div>
        <div>
            <Outlet/>
        </div>
        </>
    )
}
export default NavTabLayout;