import IntroCard from "./IntroCard.jsx";
import ListenPick from "./ListenPick.jsx";
import ReadWord from "./ReadWord.jsx";
import FirstSyllable from "./FirstSyllable.jsx";
import FirstVowel from "./FirstVowel.jsx";
import PickWord from "./PickWord.jsx";
import FillBlank from "./FillBlank.jsx";
import ReadAloud from "./ReadAloud.jsx";

// Registro: tipo de ejercicio -> componente
// "listeninv" (sílabas inversas) reutiliza ListenPick: solo cambia el contenido
export const EXERCISES = {
  intro: IntroCard,
  listen: ListenPick,
  listeninv: ListenPick,
  read: ReadWord,
  firstsyl: FirstSyllable,
  firstvowel: FirstVowel,
  pickword: PickWord,
  fill: FillBlank,
  readaloud: ReadAloud,
};
