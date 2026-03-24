import Linha from "./components/Linha";
import styles from "./page.module.css";

export default function Tabuleiro() {
    const getPecaInicial = (linha, coluna) => {
        const casaEscura = (linha + coluna) % 2 === 1;

        if (linha <= 2) {
            return !casaEscura ? 'preta' : null;
        }

        if (linha >= 5) {
            return casaEscura ? 'branca' : null;
        }

        return null;
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.titulo}>Tabuleiro</h1>
            <div className={styles.tabuleiro}>
                {Array.from({length: 8}).map((_, linha) => (
                    <Linha key={linha} linha={linha} getPecaInicial={getPecaInicial} />
                ))}
            </div>
        </div>
    );
}