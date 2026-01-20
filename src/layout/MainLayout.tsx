import Header from "../components/Header.tsx";
import styles from './MainLayout.module.less'
import { Outlet } from "react-router-dom";
const MainLayout = () => {
    return (
    <div className={styles.container}>
        <div className={styles.header}>
            <Header/>
        </div>
        <Outlet/>
    </div>
    )
}
export default MainLayout