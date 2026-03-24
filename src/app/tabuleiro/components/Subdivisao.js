import styles from '../styles/Subdivisao.module.css'


export default function Subdivisao(props) {
    return(
        <div className={`${styles.subdivisao} ${props.escura ? styles.preta : styles.branca}`}>
            {props.peca && (
                <div className={`${styles.peca} ${props.peca === 'preta' ? styles.pecaPreta : styles.pecaBranca}`}></div>
            )}
        </div>
    )
}