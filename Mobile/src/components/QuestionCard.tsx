import { useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { colors, ui } from "../theme";
import { imageUrl } from "../services/api";
import type { Question } from "../types";

export type AnswerState = { selected: string; revealed: boolean };
type Props = {
  question: Question;
  answer: AnswerState;
  onAnswer: (answer: AnswerState) => void;
};
function QuestionImage({ path }: { path: string }) {
  const [ratio, setRatio] = useState(1.4);
  const [failed, setFailed] = useState(false);
  return failed ? (
    <Text style={ui.error}>
      Não foi possível carregar a imagem desta questão.
    </Text>
  ) : (
    <Image
      source={{ uri: imageUrl(path) }}
      style={{ width: "100%", aspectRatio: ratio }}
      resizeMode="contain"
      accessibilityLabel="Imagem do enunciado"
      onLoad={({ nativeEvent }) => {
        const { width, height } = nativeEvent.source;
        if (width && height) setRatio(width / height);
      }}
      onError={() => setFailed(true)}
    />
  );
}
export function QuestionCard({ question: q, answer, onAnswer }: Props) {
  const alternatives = ["a", "b", "c", "d", "e"]
    .map((letter) => ({
      letter,
      text: q[`alt_${letter}` as keyof Question] as string | null,
    }))
    .filter((option) => option.text?.trim());
  async function openMaterial() {
    const url = q.material?.trim();
    if (!/^https?:\/\//i.test(url)) {
      Alert.alert("Material de apoio", q.material);
      return;
    }
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        "Material de apoio",
        "Não foi possível abrir o link. Tente novamente.",
      );
    }
  }
  return (
    <View style={ui.card}>
      <View style={styles.meta}>
        <Text style={styles.badge}>
          {q.instituicao} · {q.ano}
        </Text>
        <Text style={styles.difficulty}>{q.nomed || "Sem classificação"}</Text>
      </View>
      <Text style={ui.eyebrow}>{q.nomet}</Text>
      <Text selectable style={ui.body}>
        {q.enunciado}
      </Text>
      {q.imagem?.trim() ? <QuestionImage path={q.imagem} /> : null}
      <View
        style={{ gap: 10 }}
        accessibilityRole="radiogroup"
        accessibilityLabel="Alternativas"
      >
        {alternatives.map(({ letter, text }) => (
          <Pressable
            key={letter}
            accessibilityRole="radio"
            accessibilityState={{ checked: answer.selected === letter }}
            accessibilityLabel={text || undefined}
            onPress={() => onAnswer({ ...answer, selected: letter })}
            style={[
              styles.alternative,
              answer.selected === letter && styles.selected,
            ]}
          >
            <Text
              style={[
                styles.letter,
                answer.selected === letter && {
                  color: colors.white,
                  backgroundColor: colors.wine,
                },
              ]}
            >
              {letter.toUpperCase()}
            </Text>
            <Text style={[ui.body, { flex: 1 }]}>
              {text?.replace(/^\s*[a-eA-E]\s*[).:-]\s*/, "")}
            </Text>
          </Pressable>
        ))}
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: answer.revealed }}
        onPress={() => onAnswer({ ...answer, revealed: !answer.revealed })}
        style={ui.secondary}
      >
        <Text style={ui.secondaryText}>
          {answer.revealed ? "Ocultar gabarito" : "Ver gabarito e comentário"}
        </Text>
      </Pressable>
      {answer.revealed && (
        <View style={styles.explanation}>
          <Text style={ui.label}>Gabarito</Text>
          <Text selectable style={ui.body}>
            {q.resposta}
          </Text>
          <Text style={[ui.label, { marginTop: 12 }]}>Comentário</Text>
          <Text selectable style={ui.body}>
            {q.comentario}
          </Text>
          {q.material?.trim() ? (
            <Pressable
              accessibilityRole="link"
              onPress={() => void openMaterial()}
              style={[ui.button, { marginTop: 16 }]}
            >
              <Text style={ui.buttonText}>Abrir material de apoio ↗</Text>
            </Pressable>
          ) : null}
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  badge: {
    backgroundColor: colors.cream,
    color: colors.wine,
    fontSize: 12,
    fontWeight: "800",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  difficulty: { color: colors.muted, fontSize: 12, fontWeight: "600" },
  alternative: {
    flexDirection: "row",
    gap: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
    alignItems: "flex-start",
    minHeight: 48,
  },
  selected: { borderColor: colors.wine, backgroundColor: "#fff3d6" },
  letter: {
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: colors.paper,
    color: colors.wine,
    padding: 6,
    fontWeight: "800",
    minWidth: 30,
    textAlign: "center",
  },
  explanation: { borderTopWidth: 1, borderColor: colors.line, paddingTop: 16 },
});
