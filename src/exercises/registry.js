import IntroCard from "./IntroCard.jsx";
import ListenPick from "./ListenPick.jsx";
import FirstSyllable from "./FirstSyllable.jsx";
import FirstVowel from "./FirstVowel.jsx";
import PickWord from "./PickWord.jsx";
import BuildWord from "./BuildWord.jsx";
import FillBlank from "./FillBlank.jsx";
import TraceLetter from "./TraceLetter.jsx";
import ReadAloud from "./ReadAloud.jsx";

// Registro: tipo de ejercicio -> componente
// "listeninv" (sílabas inversas) reutiliza ListenPick: solo cambia el contenido
// Sin dibujos (#51): el tipo "read" (palabra -> pictograma) se eliminó del motor.
export const EXERCISES = {
  intro: IntroCard,
  listen: ListenPick,
  listeninv: ListenPick,
  firstsyl: FirstSyllable,
  firstvowel: FirstVowel,
  pickword: PickWord,
  build: BuildWord,
  fill: FillBlank,
  trace: TraceLetter,
  readaloud: ReadAloud,
};
