import style from './UpFile.module.less'
import { useRef, useState } from 'react'
const MAX_SIZE = 6 * 1024 * 1024;
const Input = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [dragOver,SetDragOver] = useState<boolean>(false);
    const [file,setFile] = useState<File | null>(null);
    const upFile = (force=false)=> {
        if(file && !force) return;
        inputRef.current?.click();
    }
    const handleDragleave = ()=> {
        SetDragOver(false);
    }
    const handleDragOver = (e:React.DragEvent<HTMLDivElement>)=> {
        e.preventDefault();
        SetDragOver(true);
    }
    const handleDrop = (e:React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        SetDragOver(false);
        const files = e.dataTransfer.files;
        console.log('file',files[0]);
        if(files[0]?.size > MAX_SIZE) return;
        setFile(files[0]);
    }
    const handleFilechange = (e:React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        console.log('file',files[0]);
        if(files[0]?.size > MAX_SIZE) return;
        setFile(files[0]);
    }
    const handleReselect = (e:React.MouseEvent<HTMLDivElement>) => {
        setFile(null);
        SetDragOver(false);
        e.stopPropagation();
        upFile(true);
    }
    return (
        <>
            <div
            className={`${style.content} ${(dragOver || file) ? style.dragover: ''}`}
            onClick={() => upFile()}
            onDragLeave={handleDragleave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            >
                <div className={style.circle}>
                <img src={(dragOver || file) ? "/images/success.svg":"/images/upfile.svg"}/>
                </div>
                {file ?
                    <div className={style.ability}>
                        <div onClick={handleReselect} className={style.reSelect}><span>发错了？&nbsp;</span>重新选择</div>
                        <button>开始优化</button>
                    </div>
                    :
                    <div className={style.ability}>
                        <h3>拖拽文件到这里或 点击上传</h3>
                        <p>支持PDF、Word格式，文件大小不超过5MB</p>
                    </div>
                }
            </div>
            <input
            ref={inputRef}
            onChange={handleFilechange}
            type='file'
            style={{ display: 'none' }}
            accept='.pdf,.doc,.docx'
            />
        </>
    )
}
export default Input;