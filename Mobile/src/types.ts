export type Area = "Gramática" | "Literatura";
export type Filters = { nomet: string; instituicao: string; nomed: string };
export type FilterOptions = {
  temas: string[];
  bancas: string[];
  dificuldades: string[];
};
export type Question = {
  idq: number;
  nomea: Area;
  nomet: string;
  instituicao: string;
  ano: number;
  nomed: string | null;
  imagem: string | null;
  enunciado: string;
  alt_a: string | null;
  alt_b: string | null;
  alt_c: string | null;
  alt_d: string | null;
  alt_e: string | null;
  resposta: string;
  comentario: string;
  material: string;
};
