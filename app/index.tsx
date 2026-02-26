import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { DB_28 } from "../constants/db28";

const STORAGE_KEY = "fitcore_doneMap_v1";
const DAY_KEY = "fitcore_selectedDay_v1";

const WEEKLY_KEY = "fitcore_weeklyCheckins_v1";
const PROGRAM_START_DATE = new Date(2026, 1, 16); // 16/02/2026 (Segunda)

type ActivityType = "MEAL" | "WORKOUT" | "SUPP" | "RECOVERY";
type Filter = "ALL" | ActivityType;

type Row =
  | {
      kind: "activity";
      id: string;
      type: ActivityType;
      time: string;
      title: string;
      subtitle?: string;
      hasExercises: boolean;
      workoutProgress?: { done: number; total: number };
    }
  | {
      kind: "exercise";
      id: string;
      parentWorkoutId: string;
      time: string;
      name: string;
      sets?: number;
      reps?: string;
      notes?: string;
      parentType: ActivityType; // sempre WORKOUT
    };

type WeeklyCheckin = {
  week: number; // 1..4
  dateISO: string; // yyyy-mm-dd
  weight?: string;
  abdominal?: string;
  waist?: string;
  hip?: string;
  chest?: string;
  thigh?: string;
  arm?: string;
  mood?: string;
  notes?: string;
};

function sortByTime(a: { time: string }, b: { time: string }) {
  const toNum = (t: string) => {
    const [hh, mm] = t.split(":").map((x) => parseInt(x, 10));
    return hh * 60 + mm;
  };
  return toNum(a.time) - toNum(b.time);
}

function computeDayTotals(activities: any[], doneMap: Record<string, boolean>) {
  let total = 0;
  let done = 0;

  for (const a of activities) {
    const hasExercises = Array.isArray(a.exercises) && a.exercises.length > 0;

    if (hasExercises) {
      total += a.exercises.length;
      done += a.exercises.filter((e: any) => doneMap[e.id]).length;
    } else {
      total += 1;
      if (doneMap[a.id]) done += 1;
    }
  }

  const pct = total ? Math.round((done / total) * 100) : 0;
  return { total, done, pct };
}

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

function formatBR(d: Date) {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export default function HomeTab() {
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>({});
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [filter, setFilter] = useState<Filter>("ALL");

  const [weeklyMap, setWeeklyMap] = useState<Record<string, WeeklyCheckin>>({});
  const [weekPickerOpen, setWeekPickerOpen] = useState(false);
  const [checkinOpen, setCheckinOpen] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState<number>(1);

  const [form, setForm] = useState<WeeklyCheckin>({
    week: 1,
    dateISO: new Date().toISOString().slice(0, 10),
  });

  const day = DB_28.days.find((d: any) => d.day === selectedDay);
  const activities = day?.activities ?? [];

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) setDoneMap(JSON.parse(saved));

        const savedDay = await AsyncStorage.getItem(DAY_KEY);
        if (savedDay) setSelectedDay(Number(savedDay));

        const savedWeekly = await AsyncStorage.getItem(WEEKLY_KEY);
        if (savedWeekly) setWeeklyMap(JSON.parse(savedWeekly));
      } catch {
        // ignore
      }
    })();
  }, []);

  const toggle = async (id: string) => {
    const updated = { ...doneMap, [id]: !doneMap[id] };
    setDoneMap(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const selectDay = async (d: number) => {
    setSelectedDay(d);
    await AsyncStorage.setItem(DAY_KEY, String(d));
  };

  const autoWeek = useMemo(
    () => Math.floor((selectedDay - 1) / 7) + 1,
    [selectedDay]
  );

  useEffect(() => {
    setSelectedWeek(autoWeek);
  }, [autoWeek]);

  const openWeekPicker = () => {
    setWeekPickerOpen(true);
  };

  const openCheckinForWeek = (week: number) => {
    const key = String(week);
    const existing = weeklyMap[key];

    const startDay = (week - 1) * 7 + 1;
    const endDay = Math.min(week * 7, 28);
    const startDate = addDays(PROGRAM_START_DATE, startDay - 1);

    setForm(
      existing ?? {
        week,
        dateISO: new Date().toISOString().slice(0, 10),
        notes: `Semana ${week} (Dias ${startDay}-${endDay}) • Início ${formatBR(
          startDate
        )}`,
      }
    );

    setSelectedWeek(week);
    setWeekPickerOpen(false);
    setCheckinOpen(true);
  };

  const saveWeeklyCheckin = async () => {
    const week = selectedWeek;
    const key = String(week);
    const updated = {
      ...weeklyMap,
      [key]: {
        ...form,
        week,
        dateISO: new Date().toISOString().slice(0, 10),
      },
    };
    setWeeklyMap(updated);
    await AsyncStorage.setItem(WEEKLY_KEY, JSON.stringify(updated));
    setCheckinOpen(false);
  };

  const hasWeeklyCheckin = (week: number) => !!weeklyMap[String(week)];

  const dayTotals = useMemo(() => {
    return computeDayTotals(activities, doneMap);
  }, [activities, doneMap]);

  const overall = useMemo(() => {
    let grandTotal = 0;
    let grandDone = 0;
    let daysComplete = 0;

    for (const d of DB_28.days as any[]) {
      const t = computeDayTotals(d.activities ?? [], doneMap);
      grandTotal += t.total;
      grandDone += t.done;
      if (t.total > 0 && t.done === t.total) daysComplete += 1;
    }

    const pct = grandTotal ? Math.round((grandDone / grandTotal) * 100) : 0;
    return { grandTotal, grandDone, pct, daysComplete };
  }, [doneMap]);

  const isDayComplete = (dayNumber: number) => {
    const d = DB_28.days.find((x: any) => x.day === dayNumber);
    if (!d) return false;
    const totals = computeDayTotals(d.activities ?? [], doneMap);
    return totals.total > 0 && totals.done === totals.total;
  };

  const rowsAll: Row[] = useMemo(() => {
    const base = [...activities].sort(sortByTime);
    const out: Row[] = [];

    for (const a of base) {
      const hasExercises =
        Array.isArray((a as any).exercises) && (a as any).exercises.length > 0;

      if (hasExercises) {
        const ex = (a as any).exercises as Array<{
          id: string;
          name: string;
          sets?: number;
          reps?: string;
          notes?: string;
        }>;

        const done = ex.filter((e) => doneMap[e.id]).length;
        const total = ex.length;

        out.push({
          kind: "activity",
          id: a.id,
          type: a.type,
          time: a.time,
          title: a.title,
          subtitle: a.subtitle,
          hasExercises: true,
          workoutProgress: { done, total },
        });

        for (const e of ex) {
          out.push({
            kind: "exercise",
            id: e.id,
            parentWorkoutId: a.id,
            time: a.time,
            name: e.name,
            sets: e.sets,
            reps: e.reps,
            notes: e.notes,
            parentType: "WORKOUT",
          });
        }
      } else {
        out.push({
          kind: "activity",
          id: a.id,
          type: a.type,
          time: a.time,
          title: a.title,
          subtitle: a.subtitle,
          hasExercises: false,
        });
      }
    }

    return out;
  }, [activities, doneMap]);

  const rowsFiltered: Row[] = useMemo(() => {
    if (filter === "ALL") return rowsAll;

    if (filter === "WORKOUT") {
      return rowsAll.filter(
        (r) =>
          (r.kind === "activity" && r.type === "WORKOUT") || r.kind === "exercise"
      );
    }

    return rowsAll.filter((r) => r.kind === "activity" && r.type === filter);
  }, [rowsAll, filter]);

  const typeLabel = (t: ActivityType) => {
    switch (t) {
      case "MEAL":
        return "Refeição";
      case "WORKOUT":
        return "Treino";
      case "SUPP":
        return "Suplemento";
      case "RECOVERY":
        return "Recuperação";
    }
  };

  const badgeColor = (t: ActivityType) => {
    switch (t) {
      case "MEAL":
        return "#4aa3ff";
      case "WORKOUT":
        return "#24c08a";
      case "SUPP":
        return "#b48bff";
      case "RECOVERY":
        return "#95a1b8";
    }
  };

  const FilterPill = ({
    label,
    value,
    onPress,
    rightMark,
  }: {
    label: string;
    value?: Filter;
    onPress?: () => void;
    rightMark?: boolean;
  }) => {
    const active = value ? filter === value : false;
    return (
      <Pressable
        onPress={() => {
          if (onPress) return onPress();
          if (value) setFilter(value);
        }}
        style={[
          styles.filterBtn,
          active && { backgroundColor: "#24c08a", borderColor: "#24c08a" },
        ]}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Text style={[styles.filterText, active && { color: "#0b1220" }]}>
            {label}
          </Text>
          {rightMark ? <View style={styles.dot} /> : null}
        </View>
      </Pressable>
    );
  };

  const checkinHasAny = hasWeeklyCheckin(1) || hasWeeklyCheckin(2) || hasWeeklyCheckin(3) || hasWeeklyCheckin(4);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Simeire Morais</Text>
        <Text style={styles.subtitle}>Dia {selectedDay} de 28</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Progresso do Dia</Text>
          <View style={styles.progressBarBg}>
            <View
              style={[styles.progressBarFill, { width: `${dayTotals.pct}%` }]}
            />
          </View>
          <Text style={styles.progressText}>
            {dayTotals.pct}% concluído ({dayTotals.done}/{dayTotals.total})
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Progresso Geral (28 dias)</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${overall.pct}%` }]} />
          </View>
          <Text style={styles.progressText}>
            {overall.pct}% no total ({overall.grandDone}/{overall.grandTotal}) •
            Dias concluídos: {overall.daysComplete}/28
          </Text>
        </View>

        <View style={styles.dayStrip}>
          <FlatList
            data={Array.from({ length: 28 }, (_, i) => i + 1)}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(n) => String(n)}
            contentContainerStyle={{ gap: 8, paddingVertical: 6 }}
            renderItem={({ item: n }) => {
              const active = n === selectedDay;
              const complete = isDayComplete(n);
              return (
                <Pressable
                  onPress={() => selectDay(n)}
                  style={[styles.dayBtn, active && styles.dayBtnActive]}
                >
                  <Text
                    style={[
                      styles.dayBtnText,
                      active && styles.dayBtnTextActive,
                    ]}
                  >
                    {complete ? "✓" : n}
                  </Text>
                </Pressable>
              );
            }}
          />
        </View>

        {/* Filtros (tudo na mesma linha, incluindo Check-in semanal) */}
        <View style={styles.filters}>
          <FilterPill label="Todos" value="ALL" />
          <FilterPill label="Treinos" value="WORKOUT" />
          <FilterPill label="Refeições" value="MEAL" />
          <FilterPill label="Suplementos" value="SUPP" />
          <FilterPill label="Recuperação" value="RECOVERY" />

          <FilterPill
            label={`Check-in semanal`}
            onPress={openWeekPicker}
            rightMark={checkinHasAny}
          />
        </View>

        {/* Modal 1: escolher semana */}
        <Modal
          visible={weekPickerOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setWeekPickerOpen(false)}
        >
          <Pressable style={styles.pickerOverlay} onPress={() => setWeekPickerOpen(false)}>
            <View style={styles.pickerCard}>
              <Text style={styles.pickerTitle}>Selecione a semana</Text>

              {[1, 2, 3, 4].map((w) => {
                const active = w === autoWeek;
                const saved = hasWeeklyCheckin(w);
                return (
                  <Pressable
                    key={w}
                    onPress={() => openCheckinForWeek(w)}
                    style={[
                      styles.weekRow,
                      active && { borderColor: "#24c08a" },
                    ]}
                  >
                    <Text style={styles.weekRowText}>
                      Semana {w} {active ? "(atual)" : ""}
                    </Text>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                      {saved ? <Text style={styles.savedTxt}>Salvo</Text> : <Text style={styles.savedTxtMuted}>—</Text>}
                      <Text style={styles.weekGo}>›</Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </Pressable>
        </Modal>

        {/* Modal 2: formulário */}
        <Modal
          visible={checkinOpen}
          transparent
          animationType="slide"
          onRequestClose={() => setCheckinOpen(false)}
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={styles.modalOverlay}
          >
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>
                Check-in Semanal — Semana {selectedWeek}
              </Text>

              <Text style={styles.modalSub}>
                Registre 1x por semana (peso + medidas + humor).
              </Text>

              <ScrollView contentContainerStyle={{ paddingBottom: 14 }}>
                <View style={styles.grid}>
                  <View style={styles.field}>
                    <Text style={styles.label}>Peso (kg)</Text>
                    <TextInput
                      value={form.weight ?? ""}
                      onChangeText={(v) => setForm((p) => ({ ...p, weight: v }))}
                      placeholder="Ex: 90,4"
                      placeholderTextColor="#7f8aa3"
                      keyboardType="decimal-pad"
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.field}>
                    <Text style={styles.label}>Abdômen (cm)</Text>
                    <TextInput
                      value={form.abdominal ?? ""}
                      onChangeText={(v) =>
                        setForm((p) => ({ ...p, abdominal: v }))
                      }
                      placeholder="Na altura do umbigo"
                      placeholderTextColor="#7f8aa3"
                      keyboardType="decimal-pad"
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.field}>
                    <Text style={styles.label}>Cintura (cm)</Text>
                    <TextInput
                      value={form.waist ?? ""}
                      onChangeText={(v) => setForm((p) => ({ ...p, waist: v }))}
                      placeholder="Parte mais fina"
                      placeholderTextColor="#7f8aa3"
                      keyboardType="decimal-pad"
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.field}>
                    <Text style={styles.label}>Quadril (cm)</Text>
                    <TextInput
                      value={form.hip ?? ""}
                      onChangeText={(v) => setForm((p) => ({ ...p, hip: v }))}
                      placeholder="Mais largo do bumbum"
                      placeholderTextColor="#7f8aa3"
                      keyboardType="decimal-pad"
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.field}>
                    <Text style={styles.label}>Peitoral (cm)</Text>
                    <TextInput
                      value={form.chest ?? ""}
                      onChangeText={(v) => setForm((p) => ({ ...p, chest: v }))}
                      placeholder="Tórax"
                      placeholderTextColor="#7f8aa3"
                      keyboardType="decimal-pad"
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.field}>
                    <Text style={styles.label}>Coxa (cm)</Text>
                    <TextInput
                      value={form.thigh ?? ""}
                      onChangeText={(v) => setForm((p) => ({ ...p, thigh: v }))}
                      placeholder="Meio da coxa"
                      placeholderTextColor="#7f8aa3"
                      keyboardType="decimal-pad"
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.field}>
                    <Text style={styles.label}>Braço (cm)</Text>
                    <TextInput
                      value={form.arm ?? ""}
                      onChangeText={(v) => setForm((p) => ({ ...p, arm: v }))}
                      placeholder="Relaxado"
                      placeholderTextColor="#7f8aa3"
                      keyboardType="decimal-pad"
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.field}>
                    <Text style={styles.label}>Humor (0–10)</Text>
                    <TextInput
                      value={form.mood ?? ""}
                      onChangeText={(v) => setForm((p) => ({ ...p, mood: v }))}
                      placeholder="Ex: 8"
                      placeholderTextColor="#7f8aa3"
                      keyboardType="number-pad"
                      style={styles.input}
                    />
                  </View>
                </View>

                <View style={[styles.field, { width: "100%" }]}>
                  <Text style={styles.label}>Observações</Text>
                  <TextInput
                    value={form.notes ?? ""}
                    onChangeText={(v) => setForm((p) => ({ ...p, notes: v }))}
                    placeholder="Dicas: medir no mesmo horário, mesma fita, não apertar..."
                    placeholderTextColor="#7f8aa3"
                    multiline
                    style={[styles.input, { height: 90, textAlignVertical: "top" }]}
                  />
                </View>
              </ScrollView>

              <View style={styles.modalActions}>
                <Pressable
                  onPress={() => setCheckinOpen(false)}
                  style={[styles.actionBtn, styles.actionBtnGhost]}
                >
                  <Text style={[styles.actionText, { color: "#d7def0" }]}>
                    Cancelar
                  </Text>
                </Pressable>

                <Pressable
                  onPress={saveWeeklyCheckin}
                  style={[styles.actionBtn, styles.actionBtnPrimary]}
                >
                  <Text style={[styles.actionText, { color: "#0b1220" }]}>
                    Salvar
                  </Text>
                </Pressable>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>

        <FlatList
          data={rowsFiltered}
          keyExtractor={(item) => item.kind + ":" + item.id}
          contentContainerStyle={{ paddingBottom: 24 }}
          renderItem={({ item }) => {
            if (item.kind === "exercise") {
              const checked = !!doneMap[item.id];
              return (
                <Pressable
                  onPress={() => toggle(item.id)}
                  style={styles.exerciseRow}
                >
                  <View
                    style={[styles.checkbox, checked && styles.checkboxChecked]}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.exerciseName}>{item.name}</Text>
                    <Text style={styles.exerciseMeta}>
                      {item.sets ? `${item.sets} séries` : "—"} •{" "}
                      {item.reps ? item.reps : "—"}
                      {item.notes ? ` • ${item.notes}` : ""}
                    </Text>
                  </View>
                  <Text style={styles.rightHint}>{checked ? "OK" : ""}</Text>
                </Pressable>
              );
            }

            const checked = item.hasExercises
              ? (item.workoutProgress?.done ?? 0) ===
                (item.workoutProgress?.total ?? 0)
              : !!doneMap[item.id];

            const badge = badgeColor(item.type);

            return (
              <Pressable
                onPress={() => {
                  if (!item.hasExercises) toggle(item.id);
                }}
                style={styles.item}
              >
                <View style={{ alignItems: "flex-start", gap: 6 }}>
  <Text style={[styles.time, { color: badgeColor(item.type) }]}>
    {item.time}
  </Text>

  <View style={[styles.badge, { borderColor: badgeColor(item.type) }]}>
    <Text style={[styles.badgeText, { color: badgeColor(item.type) }]}>
      {typeLabel(item.type)}
    </Text>
  </View>
</View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.itemText}>{item.title}</Text>
                  {!!item.subtitle && <Text style={styles.itemSub}>{item.subtitle}</Text>}
                  {item.hasExercises ? (
                    <Text style={styles.itemSub}>
                      Progresso do treino: {item.workoutProgress?.done ?? 0}/
                      {item.workoutProgress?.total ?? 0}
                    </Text>
                  ) : null}
                </View>

                <View style={[styles.checkbox, checked && styles.checkboxChecked]} />
              </Pressable>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0b1220" },
  container: { flex: 1, padding: 16, gap: 14 },

  title: { color: "white", fontWeight: "900", fontSize: 22 },
  subtitle: { color: "#aab3c5", fontWeight: "700", marginTop: -6 },

  card: {
    backgroundColor: "#121b2f",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#1e2a47",
  },
  cardTitle: { color: "white", fontWeight: "900", marginBottom: 10 },
  progressBarBg: {
    height: 10,
    backgroundColor: "#0f1730",
    borderRadius: 999,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1e2a47",
  },
  progressBarFill: { height: "100%", backgroundColor: "#24c08a" },
  progressText: { color: "#aab3c5", marginTop: 8, fontWeight: "700" },

  dayStrip: { marginTop: 6 },
  dayBtn: {
    width: 44,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0f1730",
    borderWidth: 1,
    borderColor: "#1e2a47",
  },
  dayBtnActive: {
    backgroundColor: "#24c08a",
    borderColor: "#24c08a",
  },
  dayBtnText: { color: "#d7def0", fontWeight: "800" },
  dayBtnTextActive: { color: "#0b1220" },

  // ✅ filtros voltam a ficar alinhados e bonitos
  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    alignItems: "center",
  },
  filterBtn: {
    borderWidth: 1,
    borderColor: "#24c08a",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: "transparent",
  },
  filterText: { color: "#24c08a", fontWeight: "800", fontSize: 12 },

  dot: { width: 8, height: 8, borderRadius: 8, backgroundColor: "#24c08a" },

  item: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: "#121b2f",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  time: { fontSize: 12, fontWeight: "800" },
  badge: {
    borderWidth: 1,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  badgeText: { fontSize: 11, fontWeight: "800" },

  itemText: { color: "white", fontSize: 14, fontWeight: "700" },
  itemSub: { color: "#aab3c5", fontSize: 12, marginTop: 4 },

  rightHint: { color: "#aab3c5", fontWeight: "800" },

  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#24c08a",
    borderRadius: 6,
    marginTop: 2,
  },
  checkboxChecked: { backgroundColor: "#24c08a" },

  exerciseRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: "#0f1730",
    borderWidth: 1,
    borderColor: "#1e2a47",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    marginLeft: 22,
  },
  exerciseName: { color: "white", fontSize: 13, fontWeight: "700" },
  exerciseMeta: { color: "#aab3c5", fontSize: 12, marginTop: 4 },

  // picker semanas
  pickerOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  pickerCard: {
    width: "100%",
    maxWidth: 520,
    backgroundColor: "#0b1220",
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: "#1e2a47",
  },
  pickerTitle: { color: "white", fontWeight: "900", fontSize: 14, marginBottom: 10 },
  weekRow: {
    borderWidth: 1,
    borderColor: "#1e2a47",
    backgroundColor: "#121b2f",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  weekRowText: { color: "white", fontWeight: "800" },
  weekGo: { color: "#aab3c5", fontWeight: "900", fontSize: 18 },
  savedTxt: { color: "#24c08a", fontWeight: "900" },
  savedTxtMuted: { color: "#7f8aa3", fontWeight: "900" },

  // modal form
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "flex-end",
  },
  modalCard: {
    backgroundColor: "#0b1220",
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "#1e2a47",
  },
  modalTitle: { color: "white", fontWeight: "900", fontSize: 16 },
  modalSub: { color: "#aab3c5", marginTop: 6, marginBottom: 12 },

  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  field: { width: "48%", marginBottom: 10 },
  label: { color: "#aab3c5", fontWeight: "800", fontSize: 12, marginBottom: 6 },
  input: {
    backgroundColor: "#121b2f",
    borderWidth: 1,
    borderColor: "#1e2a47",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "white",
    fontWeight: "700",
  },

  modalActions: { flexDirection: "row", gap: 10 },
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  actionBtnGhost: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#1e2a47",
  },
  actionBtnPrimary: { backgroundColor: "#24c08a" },
  actionText: { fontWeight: "900" },
});
