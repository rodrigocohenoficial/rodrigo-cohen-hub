import { MODULO_1 } from "./textos/modulo1";
import { MODULO_2 } from "./textos/modulo2";
import { MODULO_3 } from "./textos/modulo3";
import { MODULO_4 } from "./textos/modulo4";
import { MODULO_5 } from "./textos/modulo5";
import type { Textos } from "./textos/tipos";

export const CONTEUDO: Textos = {
  ...MODULO_1,
  ...MODULO_2,
  ...MODULO_3,
  ...MODULO_4,
  ...MODULO_5,
};
