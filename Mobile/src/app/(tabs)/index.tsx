import { router } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { colors, ui } from "../../theme";

export default function Home() {
  return (
    <ScrollView style={ui.screen} contentContainerStyle={{ paddingBottom: 28 }}>
      <View style={styles.hero}>
        <Image
          source={require("../../../assets/hero.png")}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          accessible={false}
        />
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: "rgba(40, 10, 15, 0.48)" },
          ]}
        />
        <View style={{ gap: 12 }}>
          <Text style={[ui.eyebrow, { color: colors.cream }]}>
            SEU PRÓXIMO PASSO COMEÇA AQUI
          </Text>
          <Text style={styles.heroTitle}>
            Pratique hoje.{"\n"}Conquiste amanhã.
          </Text>
          <Text style={{ color: colors.white, lineHeight: 24, fontSize: 16 }}>
            Questões de Língua Portuguesa para sua preparação para os
            vestibulares.
          </Text>
        </View>
      </View>
      <View style={ui.content}>
        <Text style={ui.eyebrow}>ESCOLHA SUA ÁREA</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/gramatica")}
          style={[ui.card, styles.area]}
        >
          <MaterialCommunityIcons
            name="format-letter-case"
            color={colors.wine}
            size={36}
          />
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.heading}>Gramática</Text>
            <Text style={ui.subtitle}>A língua em cada detalhe.</Text>
          </View>
          <MaterialCommunityIcons
            name="arrow-right"
            size={24}
            color={colors.wine}
          />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/literatura")}
          style={[ui.card, styles.area, { backgroundColor: colors.cream }]}
        >
          <MaterialCommunityIcons
            name="book-open-variant"
            color={colors.wine}
            size={36}
          />
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.heading}>Literatura</Text>
            <Text style={ui.subtitle}>Ideias que atravessam o tempo.</Text>
          </View>
          <MaterialCommunityIcons
            name="arrow-right"
            size={24}
            color={colors.wine}
          />
        </Pressable>
        <View style={{ gap: 10, paddingTop: 12 }}>
          <Text style={styles.heading}>Nosso objetivo</Text>
          <Text style={ui.body}>
            Facilitar seu acesso a questões de Língua Portuguesa. Escolha a
            área, filtre por tema, banca e dificuldade e confira os comentários
            e materiais de apoio.
          </Text>
        </View>
        <View style={{ gap: 10 }}>
          <Text style={styles.heading}>Sobre nós</Text>
          <Text style={ui.body}>
            Somos o Megamind, uma equipe de cinco estudantes da rede SESI-SENAI
            de Vinhedo. Este projeto foi desenvolvido no terceiro ano como
            conclusão do curso SENAI.
          </Text>
        </View>
        <Text
          style={{ color: colors.muted, fontSize: 12, textAlign: "center" }}
        >
          Megamind @ SESI-SENAI
        </Text>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  hero: {
    minHeight: 300,
    justifyContent: "flex-end",
    padding: 26,
    overflow: "hidden",
  },
  heroTitle: {
    color: colors.cream,
    fontSize: 36,
    lineHeight: 41,
    fontWeight: "800",
  },
  area: { flexDirection: "row", alignItems: "center", gap: 14, minHeight: 110 },
  heading: { fontSize: 22, fontWeight: "800", color: colors.wine },
});
