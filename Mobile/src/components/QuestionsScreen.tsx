import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { messageOf, request } from "../services/api";
import { colors, ui } from "../theme";
import type { Area, FilterOptions, Filters, Question } from "../types";
import { FilterSelect } from "./FilterSelect";
import { QuestionCard, type AnswerState } from "./QuestionCard";

const emptyFilters: Filters = { nomet: "", instituicao: "", nomed: "" };
const emptyOptions: FilterOptions = { temas: [], bancas: [], dificuldades: [] };
const emptyAnswer: AnswerState = { selected: "", revealed: false };

export function QuestionsScreen({ area }: { area: Area }) {
  const { token, handleError } = useAuth();
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [options, setOptions] = useState<FilterOptions>(emptyOptions);
  const [result, setResult] = useState<{
    key: string;
    questions: Question[];
    error: string;
  }>({ key: "", questions: [], error: "" });
  const [answers, setAnswers] = useState<Record<number, AnswerState>>({});
  const [filterError, setFilterError] = useState("");
  const [reload, setReload] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const query = new URLSearchParams({ nomea: area });
  Object.entries(filters).forEach(([key, value]) => {
    if (value) query.set(key, value);
  });
  const queryString = query.toString();
  const requestKey = JSON.stringify([queryString, reload, token]);
  const loading = result.key !== requestKey;
  const questions = loading ? [] : result.questions;
  const error = loading ? "" : result.error;

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    request<FilterOptions>(
      `/api/questoes/filtros?nomea=${encodeURIComponent(area)}`,
      { token, signal: controller.signal },
    )
      .then((data) => {
        if (
          !Array.isArray(data.temas) ||
          !Array.isArray(data.bancas) ||
          !Array.isArray(data.dificuldades)
        )
          throw new Error("Não foi possível carregar as opções de filtro.");
        if (!controller.signal.aborted) {
          setOptions(data);
          setFilterError("");
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setFilterError(messageOf(err));
          handleError(err);
        }
      });
    return () => controller.abort();
  }, [area, token, reload, handleError]);

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    request<Question[]>(`/api/questoes?${queryString}`, {
      token,
      signal: controller.signal,
    })
      .then((data) => {
        if (!Array.isArray(data))
          throw new Error("A API não retornou uma lista de questões.");
        if (!controller.signal.aborted)
          setResult({ key: requestKey, questions: data, error: "" });
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setResult({ key: requestKey, questions: [], error: messageOf(err) });
          handleError(err);
        }
      });
    return () => controller.abort();
  }, [queryString, requestKey, token, handleError]);

  const count = Object.values(filters).filter(Boolean).length;
  function change(key: keyof Filters, value: string) {
    setFilters((previous) => ({ ...previous, [key]: value }));
  }
  return (
    <FlatList
      style={ui.screen}
      contentContainerStyle={styles.list}
      data={questions}
      keyExtractor={(item) => String(item.idq)}
      extraData={answers}
      initialNumToRender={3}
      windowSize={5}
      refreshControl={
        <RefreshControl
          refreshing={loading}
          onRefresh={() => setReload((value) => value + 1)}
          tintColor={colors.wine}
          colors={[colors.wine]}
        />
      }
      ListHeaderComponent={
        <View style={{ gap: 18, marginBottom: 20 }}>
          <Text style={ui.eyebrow}>UMA QUESTÃO DE CADA VEZ</Text>
          <Text style={ui.title}>
            {area === "Gramática"
              ? "Explore a língua."
              : "Entre nas histórias."}
          </Text>
          <Text style={ui.subtitle}>
            Escolha suas questões e estude com gabarito comentado.
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showFilters }}
            onPress={() => setShowFilters(!showFilters)}
            style={ui.secondary}
          >
            <Text style={ui.secondaryText}>
              {showFilters
                ? "Fechar filtros"
                : `Filtrar questões${count ? ` (${count})` : ""}`}
            </Text>
          </Pressable>
          {showFilters && (
            <View style={[ui.card, { padding: 16 }]}>
              <FilterSelect
                label="Tema"
                value={filters.nomet}
                options={options.temas}
                onChange={(value) => change("nomet", value)}
              />
              <FilterSelect
                label="Banca"
                value={filters.instituicao}
                options={options.bancas}
                onChange={(value) => change("instituicao", value)}
              />
              <FilterSelect
                label="Dificuldade"
                value={filters.nomed}
                options={options.dificuldades}
                onChange={(value) => change("nomed", value)}
              />
              <Pressable
                accessibilityRole="button"
                onPress={() => setFilters(emptyFilters)}
                style={ui.secondary}
              >
                <Text style={ui.secondaryText}>Limpar filtros</Text>
              </Pressable>
            </View>
          )}
          {filterError ? (
            <View style={{ gap: 8 }}>
              <Text style={ui.error} accessibilityRole="alert">
                {filterError}
              </Text>
              <Pressable
                accessibilityRole="button"
                style={ui.secondary}
                onPress={() => setReload((value) => value + 1)}
              >
                <Text style={ui.secondaryText}>Recarregar filtros</Text>
              </Pressable>
            </View>
          ) : null}
          {!loading && !error && (
            <Text style={ui.label} accessibilityLiveRegion="polite">
              {questions.length}{" "}
              {questions.length === 1
                ? "questão encontrada"
                : "questões encontradas"}
            </Text>
          )}
        </View>
      }
      renderItem={({ item }) => (
        <QuestionCard
          question={item}
          answer={answers[item.idq] || emptyAnswer}
          onAnswer={(answer) =>
            setAnswers((previous) => ({ ...previous, [item.idq]: answer }))
          }
        />
      )}
      ItemSeparatorComponent={() => <View style={{ height: 18 }} />}
      ListEmptyComponent={
        loading ? (
          <View style={styles.empty}>
            <ActivityIndicator color={colors.wine} size="large" />
            <Text style={ui.subtitle}>Carregando questões...</Text>
          </View>
        ) : error ? (
          <View style={{ gap: 12 }}>
            <Text style={ui.error} accessibilityRole="alert">
              {error}
            </Text>
            <Pressable
              accessibilityRole="button"
              style={ui.button}
              onPress={() => setReload((value) => value + 1)}
            >
              <Text style={ui.buttonText}>Tentar novamente</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.empty}>
            <Text style={[ui.title, { fontSize: 22 }]}>
              Nenhuma questão por aqui.
            </Text>
            <Text style={ui.subtitle}>
              Experimente outros filtros para continuar estudando.
            </Text>
            <Pressable
              accessibilityRole="button"
              style={ui.secondary}
              onPress={() => setFilters(emptyFilters)}
            >
              <Text style={ui.secondaryText}>Limpar filtros</Text>
            </Pressable>
          </View>
        )
      }
    />
  );
}
const styles = StyleSheet.create({
  list: {
    padding: 20,
    paddingBottom: 36,
    maxWidth: 720,
    width: "100%",
    alignSelf: "center",
  },
  empty: { gap: 16, paddingVertical: 24, alignItems: "center" },
});
