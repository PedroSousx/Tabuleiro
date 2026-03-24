import Subdivisao from './Subdivisao';
import styles from '../styles/Linha.module.css'

export default function Linha({ linha, getPecaInicial }) {
    return (
        <div className={styles.linha}>
            {
                Array.from({length: 8}).map((_, coluna) => (
                    <Subdivisao 
                    key={coluna}
                    escura={(linha + coluna) % 2 === 1}
                    peca={getPecaInicial(linha, coluna)} />
                ))
            }
        </div>
    );
}