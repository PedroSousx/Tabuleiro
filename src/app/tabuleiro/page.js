import Linha from "./components/Linha";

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
        <>
        <h1>Tabuleiro</h1>
        {Array.from({length: 8}).map((_, linha) => (
            <Linha key={linha} linha={linha} getPecaInicial={getPecaInicial} />
        ))}
        </>
    );
}