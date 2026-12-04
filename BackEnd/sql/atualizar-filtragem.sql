-- Para bancos que já receberam o bd_LP.sql original: atualiza apenas a view.
-- A ordem das colunas originais é preservada; novas colunas ficam no final.
CREATE OR REPLACE VIEW filtragem AS
SELECT idq, nomea, nomet, instituicao, nomed, enunciado,
       alt_a, alt_b, alt_c, alt_d, alt_e,
       resposta, comentario, material, ano, imagem,
       alt_a AS alternativa_a, alt_b AS alternativa_b, alt_c AS alternativa_c,
       alt_d AS alternativa_d, alt_e AS alternativa_e
FROM area a
INNER JOIN tema t ON a.ida = t.area
INNER JOIN questao q ON t.idt = q.tema
INNER JOIN vestibular v ON q.vestibular = v.idv
LEFT JOIN dificuldade d ON q.dificuldade = d.idd;
