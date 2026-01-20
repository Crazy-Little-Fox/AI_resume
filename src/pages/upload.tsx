import styles from './upload.module.less'
import UpFile from '../components/UpFile';
const services = [
  { title: 'AI 智能优化', desc: '利用先进的人工智能技术...', icon: '✨', color: 'orange' },
  { title: '快速高效', desc: '仅需几秒钟即可完成...', icon: '⚡', color: 'purple' },
  { title: '隐私安全', desc: '您的简历数据完全保密...', icon: '🛡️', color: 'blue' },
];
const Upload = () => {
    return (
        <div className={styles.container}>
            <div className={styles.discription}>
                <h1>上传您的简历</h1>
                <p>让柯基助手帮您优化,提高求职成功率
                    <img src="/images/dog.svg"/>
                </p>
            </div>
            <div className={styles.input}>
                <UpFile/>
            </div>
            <div className={styles.services}>
                <div className={styles.servicesContainer}>
                {services.map((item, index) => (
                    <div key={index} className={styles.card}>
                    <div className={`${styles.iconBox} ${styles[item.color]}`}>
                        {/* 这里放置你的 SVG 图标 */}
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    </div>
                ))}
                </div>

            </div>
            <div className={styles.tip}></div>
        </div>
    )
}
export default Upload;