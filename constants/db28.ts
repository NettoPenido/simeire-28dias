export type ActivityType = "MEAL" | "WORKOUT" | "SUPP" | "RECOVERY";

export type Exercise = {
  id: string;
  name: string;
  sets?: number;
  reps?: string;
  notes?: string;
};

export type Activity = {
  id: string;
  type: ActivityType;
  time: string; // "07:00"
  title: string;
  subtitle?: string;
  exercises?: Exercise[]; // only for workout blocks
};

export type DayPlan = {
  day: number;
  activities: Activity[];
};

export const DB_28: { days: DayPlan[] } = {
  "days": [
    {
      "day": 1,
      "activities": [
        {
          "id": "D1_A01",
          "type": "MEAL",
          "time": "07:00",
          "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal"
        },
        {
          "id": "D1_A02",
          "type": "MEAL",
          "time": "07:10",
          "title": "Café preto sem açúcar (opcional)"
        },
        {
          "id": "D1_A03",
          "type": "WORKOUT",
          "time": "07:30",
          "title": "Caminhada 35–45 min (ritmo moderado — sem correr)"
        },
        {
          "id": "D1_A05",
          "type": "RECOVERY",
          "time": "09:00",
          "title": "Hidratação: meta total de 3 litros de água"
        },
        {
          "id": "D1_A04",
          "type": "RECOVERY",
          "time": "10:00",
          "title": "Tomar sol por 10–15 min (se possível)"
        },
        {
          "id": "D1_A06",
          "type": "RECOVERY",
          "time": "12:00",
          "title": "Hidratação: urina clara = hidratação correta"
        },
        {
          "id": "D1_A07",
          "type": "MEAL",
          "time": "13:00",
          "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)",
          "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)"
        },
        {
          "id": "D1_A17",
          "type": "SUPP",
          "time": "13:10",
          "title": "Ômega-3 — dose 1"
        },
        {
          "id": "D1_A18",
          "type": "SUPP",
          "time": "13:15",
          "title": "Vitamina D3 + K2"
        },

        // ✅ ALTERADO: treino das 16:00 (apenas)
        {
          "id": "D1_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Quadríceps",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D1_A09", "name": "Agachamento", "sets": 4, "reps": "10" },
            { "id": "D1_A10", "name": "Cadeira extensora", "sets": 4, "reps": "12" },
            { "id": "D1_A11", "name": "Leg press", "sets": 4, "reps": "12" },
            { "id": "D1_A12", "name": "Hack / Smith (pés à frente)", "sets": 3, "reps": "12" },
            { "id": "D1_A13", "name": "Mesa flexora", "sets": 3, "reps": "12" },
            { "id": "D1_A14", "name": "Panturrilha", "sets": 4, "reps": "15" },
            { "id": "D1_A14B", "name": "Cardio inclinado", "sets": 1, "reps": "15 min" }
          ]
        },

        {
          "id": "D1_A15",
          "type": "MEAL",
          "time": "17:30",
          "title": "PÓS-TREINO (proteína apenas)",
          "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado"
        },
        {
          "id": "D1_A19",
          "type": "SUPP",
          "time": "17:35",
          "title": "Creatina 3–5 g"
        },
        {
          "id": "D1_A16",
          "type": "MEAL",
          "time": "18:30",
          "title": "REFEIÇÃO 2 (ajuste hormonal)",
          "subtitle": "180g frango grelhado + brócolis + cenoura + 3 colheres arroz + azeite"
        },
        {
          "id": "D1_A20",
          "type": "SUPP",
          "time": "18:40",
          "title": "Ômega-3 — dose 2"
        },
        {
          "id": "D1_A21",
          "type": "SUPP",
          "time": "22:00",
          "title": "Magnésio antes de dormir"
        },
        {
          "id": "D1_A22",
          "type": "RECOVERY",
          "time": "22:20",
          "title": "Desligar telas 30–40 min antes de dormir"
        },
        {
          "id": "D1_A23",
          "type": "RECOVERY",
          "time": "23:00",
          "title": "Dormir pelo menos 7 horas"
        }
      ]
    },

    {
      "day": 2,
      "activities": [
        {
          "id": "D2_A01",
          "type": "MEAL",
          "time": "07:00",
          "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal"
        },
        {
          "id": "D2_A02",
          "type": "MEAL",
          "time": "07:10",
          "title": "Café preto sem açúcar (opcional)"
        },
        {
          "id": "D2_A03",
          "type": "WORKOUT",
          "time": "07:30",
          "title": "Caminhada 35–45 min (ritmo moderado — sem correr)"
        },
        {
          "id": "D2_A05",
          "type": "RECOVERY",
          "time": "09:00",
          "title": "Hidratação: meta total de 3 litros de água"
        },
        {
          "id": "D2_A04",
          "type": "RECOVERY",
          "time": "10:00",
          "title": "Tomar sol por 10–15 min (se possível)"
        },
        {
          "id": "D2_A06",
          "type": "RECOVERY",
          "time": "12:00",
          "title": "Hidratação: urina clara = hidratação correta"
        },
        {
          "id": "D2_A07",
          "type": "MEAL",
          "time": "13:00",
          "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)",
          "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)"
        },
        {
          "id": "D2_A17",
          "type": "SUPP",
          "time": "13:10",
          "title": "Ômega-3 — dose 1"
        },
        {
          "id": "D2_A18",
          "type": "SUPP",
          "time": "13:15",
          "title": "Vitamina D3 + K2"
        },

        // ✅ ALTERADO: treino das 16:00 (apenas)
        {
          "id": "D2_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Superiores Costas",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D2_A09", "name": "Puxada frente", "sets": 4, "reps": "10" },
            { "id": "D2_A10", "name": "Remada curvada", "sets": 4, "reps": "10" },
            { "id": "D2_A11", "name": "Remada baixa", "sets": 3, "reps": "12" },
            { "id": "D2_A12", "name": "Rosca direta", "sets": 3, "reps": "12" },
            { "id": "D2_A13", "name": "Rosca martelo", "sets": 3, "reps": "12" },
            { "id": "D2_A14", "name": "Cardio moderado", "sets": 1, "reps": "20 min" }
          ]
        },

        {
          "id": "D2_A15",
          "type": "MEAL",
          "time": "17:30",
          "title": "PÓS-TREINO (proteína apenas)",
          "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado"
        },
        {
          "id": "D2_A19",
          "type": "SUPP",
          "time": "17:35",
          "title": "Creatina 3–5 g"
        },
        {
          "id": "D2_A16",
          "type": "MEAL",
          "time": "18:30",
          "title": "REFEIÇÃO 2 (ajuste hormonal)",
          "subtitle": "180g carne vermelha + abobrinha + salada + 1 batata média"
        },
        {
          "id": "D2_A20",
          "type": "SUPP",
          "time": "18:40",
          "title": "Ômega-3 — dose 2"
        },
        {
          "id": "D2_A21",
          "type": "SUPP",
          "time": "22:00",
          "title": "Magnésio antes de dormir"
        },
        {
          "id": "D2_A22",
          "type": "RECOVERY",
          "time": "22:20",
          "title": "Desligar telas 30–40 min antes de dormir"
        },
        {
          "id": "D2_A23",
          "type": "RECOVERY",
          "time": "23:00",
          "title": "Dormir pelo menos 7 horas"
        }
      ]
    },

    {
      "day": 3,
      "activities": [
        {
          "id": "D3_A01",
          "type": "MEAL",
          "time": "07:00",
          "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal"
        },
        {
          "id": "D3_A02",
          "type": "MEAL",
          "time": "07:10",
          "title": "Café preto sem açúcar (opcional)"
        },
        {
          "id": "D3_A03",
          "type": "WORKOUT",
          "time": "07:30",
          "title": "Caminhada 35–45 min (ritmo moderado — sem correr)"
        },
        {
          "id": "D3_A05",
          "type": "RECOVERY",
          "time": "09:00",
          "title": "Hidratação: meta total de 3 litros de água"
        },
        {
          "id": "D3_A04",
          "type": "RECOVERY",
          "time": "10:00",
          "title": "Tomar sol por 10–15 min (se possível)"
        },
        {
          "id": "D3_A06",
          "type": "RECOVERY",
          "time": "12:00",
          "title": "Hidratação: urina clara = hidratação correta"
        },
        {
          "id": "D3_A07",
          "type": "MEAL",
          "time": "13:00",
          "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)",
          "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)"
        },
        {
          "id": "D3_A17",
          "type": "SUPP",
          "time": "13:10",
          "title": "Ômega-3 — dose 1"
        },
        {
          "id": "D3_A18",
          "type": "SUPP",
          "time": "13:15",
          "title": "Vitamina D3 + K2"
        },

        // ✅ ALTERADO: treino das 16:00 (apenas)
        {
          "id": "D3_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Glúteo",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D3_A09", "name": "Cadeira abdutora", "sets": 3, "reps": "15" },
            { "id": "D3_A10", "name": "Elevação de quadril", "sets": 3, "reps": "10" },
            { "id": "D3_A11", "name": "Glúteo na polia", "sets": 4, "reps": "12" },
            { "id": "D3_A12", "name": "Glúteo 4 apoios (perna reta no banco)", "sets": 3, "reps": "10" },
            { "id": "D3_A13", "name": "Glúteo coice (pode ser no banco)", "sets": 3, "reps": "10" },
            { "id": "D3_A14", "name": "Abdução coice lateral (no chão)", "sets": 3, "reps": "10" },
            { "id": "D3_A14B", "name": "Cardio leve", "sets": 1, "reps": "15–20 min" }
          ]
        },

        {
          "id": "D3_A15",
          "type": "MEAL",
          "time": "17:30",
          "title": "PÓS-TREINO (proteína apenas)",
          "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado"
        },
        {
          "id": "D3_A19",
          "type": "SUPP",
          "time": "17:35",
          "title": "Creatina 3–5 g"
        },
        {
          "id": "D3_A16",
          "type": "MEAL",
          "time": "18:30",
          "title": "REFEIÇÃO 2 (ajuste hormonal)",
          "subtitle": "200g peixe + legumes refogados + 3 colheres mandioca"
        },
        {
          "id": "D3_A20",
          "type": "SUPP",
          "time": "18:40",
          "title": "Ômega-3 — dose 2"
        },
        {
          "id": "D3_A21",
          "type": "SUPP",
          "time": "22:00",
          "title": "Magnésio antes de dormir"
        },
        {
          "id": "D3_A22",
          "type": "RECOVERY",
          "time": "22:20",
          "title": "Desligar telas 30–40 min antes de dormir"
        },
        {
          "id": "D3_A23",
          "type": "RECOVERY",
          "time": "23:00",
          "title": "Dormir pelo menos 7 horas"
        }
      ]
    },

    {
      "day": 4,
      "activities": [
        {
          "id": "D4_A01",
          "type": "MEAL",
          "time": "07:00",
          "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal"
        },
        {
          "id": "D4_A02",
          "type": "MEAL",
          "time": "07:10",
          "title": "Café preto sem açúcar (opcional)"
        },
        {
          "id": "D4_A03",
          "type": "WORKOUT",
          "time": "07:30",
          "title": "Caminhada 35–45 min (ritmo moderado — sem correr)"
        },
        {
          "id": "D4_A05",
          "type": "RECOVERY",
          "time": "09:00",
          "title": "Hidratação: meta total de 3 litros de água"
        },
        {
          "id": "D4_A04",
          "type": "RECOVERY",
          "time": "10:00",
          "title": "Tomar sol por 10–15 min (se possível)"
        },
        {
          "id": "D4_A06",
          "type": "RECOVERY",
          "time": "12:00",
          "title": "Hidratação: urina clara = hidratação correta"
        },
        {
          "id": "D4_A07",
          "type": "MEAL",
          "time": "13:00",
          "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)",
          "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)"
        },
        {
          "id": "D4_A17",
          "type": "SUPP",
          "time": "13:10",
          "title": "Ômega-3 — dose 1"
        },
        {
          "id": "D4_A18",
          "type": "SUPP",
          "time": "13:15",
          "title": "Vitamina D3 + K2"
        },

        // ✅ ALTERADO: treino das 16:00 (apenas)
        {
          "id": "D4_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Superiores",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D4_A09", "name": "Flexão (joelhos apoiados)", "sets": 3, "reps": "12" },
            { "id": "D4_A10", "name": "Supino reto (banco com halteres)", "sets": 3, "reps": "12" },
            { "id": "D4_A11", "name": "Crucifixo", "sets": 3, "reps": "12" },
            { "id": "D4_A12", "name": "Tríceps corda", "sets": 3, "reps": "12" },
            { "id": "D4_A12B", "name": "Tríceps coice (com halteres) (opcional)", "sets": 3, "reps": "12" },
            { "id": "D4_A13", "name": "Tríceps banco", "sets": 3, "reps": "12" },
            { "id": "D4_A13B", "name": "Elevação frontal", "sets": 3, "reps": "12" },
            { "id": "D4_A13C", "name": "Elevação lateral", "sets": 3, "reps": "12" },
            { "id": "D4_A13D", "name": "Abdominal (pés fixos)", "sets": 3, "reps": "20" },
            { "id": "D4_A13E", "name": "Abdominal (tesoura)", "sets": 3, "reps": "20" },
            { "id": "D4_A14", "name": "Cardio", "sets": 1, "reps": "15 min" }
          ]
        },

        {
          "id": "D4_A15",
          "type": "MEAL",
          "time": "17:30",
          "title": "PÓS-TREINO (proteína apenas)",
          "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado"
        },
        {
          "id": "D4_A19",
          "type": "SUPP",
          "time": "17:35",
          "title": "Creatina 3–5 g"
        },
        {
          "id": "D4_A16",
          "type": "MEAL",
          "time": "18:30",
          "title": "REFEIÇÃO 2 (ajuste hormonal)",
          "subtitle": "180g frango + salada grande + 3 colheres arroz"
        },
        {
          "id": "D4_A20",
          "type": "SUPP",
          "time": "18:40",
          "title": "Ômega-3 — dose 2"
        },
        {
          "id": "D4_A21",
          "type": "SUPP",
          "time": "22:00",
          "title": "Magnésio antes de dormir"
        },
        {
          "id": "D4_A22",
          "type": "RECOVERY",
          "time": "22:20",
          "title": "Desligar telas 30–40 min antes de dormir"
        },
        {
          "id": "D4_A23",
          "type": "RECOVERY",
          "time": "23:00",
          "title": "Dormir pelo menos 7 horas"
        }
      ]
    },

    {
      "day": 5,
      "activities": [
        {
          "id": "D5_A01",
          "type": "MEAL",
          "time": "07:00",
          "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal"
        },
        {
          "id": "D5_A02",
          "type": "MEAL",
          "time": "07:10",
          "title": "Café preto sem açúcar (opcional)"
        },
        {
          "id": "D5_A03",
          "type": "WORKOUT",
          "time": "07:30",
          "title": "Caminhada 35–45 min (ritmo moderado — sem correr)"
        },
        {
          "id": "D5_A05",
          "type": "RECOVERY",
          "time": "09:00",
          "title": "Hidratação: meta total de 3 litros de água"
        },
        {
          "id": "D5_A04",
          "type": "RECOVERY",
          "time": "10:00",
          "title": "Tomar sol por 10–15 min (se possível)"
        },
        {
          "id": "D5_A06",
          "type": "RECOVERY",
          "time": "12:00",
          "title": "Hidratação: urina clara = hidratação correta"
        },
        {
          "id": "D5_A07",
          "type": "MEAL",
          "time": "13:00",
          "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)",
          "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)"
        },
        {
          "id": "D5_A19",
          "type": "SUPP",
          "time": "13:10",
          "title": "Ômega-3 — dose 1"
        },
        {
          "id": "D5_A20",
          "type": "SUPP",
          "time": "13:15",
          "title": "Vitamina D3 + K2"
        },

        // ✅ ALTERADO: treino das 16:00 (apenas)
        {
          "id": "D5_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Posteriores",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D5_A09", "name": "Levantamento terra", "sets": 3, "reps": "10" },
            { "id": "D5_A10", "name": "Agachamento sumô", "sets": 3, "reps": "12" },
            { "id": "D5_A11", "name": "Cadeira flexora", "sets": 3, "reps": "12" },
            { "id": "D5_A12", "name": "Mesa flexora", "sets": 3, "reps": "12" },
            { "id": "D5_A12B", "name": "Elevação pélvica", "sets": 3, "reps": "12" },
            { "id": "D5_A13", "name": "Stiff", "sets": 3, "reps": "12" },
            { "id": "D5_A14", "name": "Cardio", "sets": 1, "reps": "20 min" }
          ]
        },

        {
          "id": "D5_A17",
          "type": "MEAL",
          "time": "17:30",
          "title": "PÓS-TREINO (proteína apenas)",
          "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado"
        },
        {
          "id": "D5_A21",
          "type": "SUPP",
          "time": "17:35",
          "title": "Creatina 3–5 g"
        },
        {
          "id": "D5_A18",
          "type": "MEAL",
          "time": "18:30",
          "title": "REFEIÇÃO 2 (ajuste hormonal)",
          "subtitle": "180g carne + couve refogada + 1 batata doce média"
        },
        {
          "id": "D5_A22",
          "type": "SUPP",
          "time": "18:40",
          "title": "Ômega-3 — dose 2"
        },
        {
          "id": "D5_A23",
          "type": "SUPP",
          "time": "22:00",
          "title": "Magnésio antes de dormir"
        },
        {
          "id": "D5_A24",
          "type": "RECOVERY",
          "time": "22:20",
          "title": "Desligar telas 30–40 min antes de dormir"
        },
        {
          "id": "D5_A25",
          "type": "RECOVERY",
          "time": "23:00",
          "title": "Dormir pelo menos 7 horas"
        }
      ]
    },

    // Dias 6 e 7 (descanso) — mantidos
    {
      "day": 6,
      "activities": [
        { "id": "D6_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D6_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D6_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D6_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D6_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D6_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D6_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D6_A10", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D6_A11", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },
        { "id": "D6_A08", "type": "RECOVERY", "time": "16:00", "title": "Dia de descanso (sem musculação)", "subtitle": "Manter caminhada e checklist" },
        { "id": "D6_A12", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D6_A09", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "200g peixe ou frango + legumes + azeite + 3 colheres arroz" },
        { "id": "D6_A13", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D6_A14", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D6_A15", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D6_A16", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },
    {
      "day": 7,
      "activities": [
        { "id": "D7_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D7_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D7_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D7_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D7_A17", "type": "RECOVERY", "time": "09:30", "title": "Acompanhamento semanal (1x/semana)", "subtitle": "Peso + cintura + fotos (frente/lado) + força + fome + roupas" },
        { "id": "D7_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D7_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D7_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D7_A10", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D7_A11", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },
        { "id": "D7_A08", "type": "RECOVERY", "time": "16:00", "title": "Dia de descanso (sem musculação)", "subtitle": "Manter caminhada e checklist" },
        { "id": "D7_A12", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D7_A09", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "Dia 7 inflamatório: 2 ovos + 150g carne + salada + azeite (sem carboidrato)" },
        { "id": "D7_A13", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D7_A14", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D7_A15", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D7_A16", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    // ✅ Semana 2 — mesmas substituições (dias 8–12)
    {
      "day": 8,
      "activities": [
        { "id": "D8_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D8_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D8_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D8_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D8_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D8_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D8_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D8_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D8_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D8_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Quadríceps",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D8_A09", "name": "Agachamento", "sets": 4, "reps": "10" },
            { "id": "D8_A10", "name": "Cadeira extensora", "sets": 4, "reps": "12" },
            { "id": "D8_A11", "name": "Leg press", "sets": 4, "reps": "12" },
            { "id": "D8_A12", "name": "Hack / Smith (pés à frente)", "sets": 3, "reps": "12" },
            { "id": "D8_A13", "name": "Mesa flexora", "sets": 3, "reps": "12" },
            { "id": "D8_A14", "name": "Panturrilha", "sets": 4, "reps": "15" },
            { "id": "D8_A14B", "name": "Cardio inclinado", "sets": 1, "reps": "15 min" }
          ]
        },

        { "id": "D8_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D8_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D8_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g frango grelhado + brócolis + cenoura + 3 colheres arroz + azeite" },
        { "id": "D8_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D8_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D8_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D8_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 9,
      "activities": [
        { "id": "D9_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D9_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D9_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D9_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D9_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D9_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D9_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D9_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D9_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D9_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Superiores Costas",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D9_A09", "name": "Puxada frente", "sets": 4, "reps": "10" },
            { "id": "D9_A10", "name": "Remada curvada", "sets": 4, "reps": "10" },
            { "id": "D9_A11", "name": "Remada baixa", "sets": 3, "reps": "12" },
            { "id": "D9_A12", "name": "Rosca direta", "sets": 3, "reps": "12" },
            { "id": "D9_A13", "name": "Rosca martelo", "sets": 3, "reps": "12" },
            { "id": "D9_A14", "name": "Cardio moderado", "sets": 1, "reps": "20 min" }
          ]
        },

        { "id": "D9_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D9_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D9_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g carne vermelha + abobrinha + salada + 1 batata média" },
        { "id": "D9_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D9_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D9_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D9_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 10,
      "activities": [
        { "id": "D10_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D10_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D10_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D10_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D10_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D10_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D10_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D10_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D10_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D10_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Glúteo",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D10_A09", "name": "Cadeira abdutora", "sets": 3, "reps": "15" },
            { "id": "D10_A10", "name": "Elevação de quadril", "sets": 3, "reps": "10" },
            { "id": "D10_A11", "name": "Glúteo na polia", "sets": 4, "reps": "12" },
            { "id": "D10_A12", "name": "Glúteo 4 apoios (perna reta no banco)", "sets": 3, "reps": "10" },
            { "id": "D10_A13", "name": "Glúteo coice (pode ser no banco)", "sets": 3, "reps": "10" },
            { "id": "D10_A14", "name": "Abdução coice lateral (no chão)", "sets": 3, "reps": "10" },
            { "id": "D10_A14B", "name": "Cardio leve", "sets": 1, "reps": "15–20 min" }
          ]
        },

        { "id": "D10_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D10_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D10_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "200g peixe + legumes refogados + 3 colheres mandioca" },
        { "id": "D10_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D10_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D10_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D10_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 11,
      "activities": [
        { "id": "D11_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D11_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D11_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D11_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D11_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D11_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D11_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D11_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D11_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D11_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Superiores",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D11_A09", "name": "Flexão (joelhos apoiados)", "sets": 3, "reps": "12" },
            { "id": "D11_A10", "name": "Supino reto (banco com halteres)", "sets": 3, "reps": "12" },
            { "id": "D11_A11", "name": "Crucifixo", "sets": 3, "reps": "12" },
            { "id": "D11_A12", "name": "Tríceps corda", "sets": 3, "reps": "12" },
            { "id": "D11_A12B", "name": "Tríceps coice (com halteres) (opcional)", "sets": 3, "reps": "12" },
            { "id": "D11_A13", "name": "Tríceps banco", "sets": 3, "reps": "12" },
            { "id": "D11_A13B", "name": "Elevação frontal", "sets": 3, "reps": "12" },
            { "id": "D11_A13C", "name": "Elevação lateral", "sets": 3, "reps": "12" },
            { "id": "D11_A13D", "name": "Abdominal (pés fixos)", "sets": 3, "reps": "20" },
            { "id": "D11_A13E", "name": "Abdominal (tesoura)", "sets": 3, "reps": "20" },
            { "id": "D11_A14", "name": "Cardio", "sets": 1, "reps": "15 min" }
          ]
        },

        { "id": "D11_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D11_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D11_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g frango + salada grande + 3 colheres arroz" },
        { "id": "D11_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D11_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D11_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D11_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 12,
      "activities": [
        { "id": "D12_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D12_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D12_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D12_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D12_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D12_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D12_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D12_A19", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D12_A20", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D12_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Posteriores",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D12_A09", "name": "Levantamento terra", "sets": 3, "reps": "10" },
            { "id": "D12_A10", "name": "Agachamento sumô", "sets": 3, "reps": "12" },
            { "id": "D12_A11", "name": "Cadeira flexora", "sets": 3, "reps": "12" },
            { "id": "D12_A12", "name": "Mesa flexora", "sets": 3, "reps": "12" },
            { "id": "D12_A12B", "name": "Elevação pélvica", "sets": 3, "reps": "12" },
            { "id": "D12_A13", "name": "Stiff", "sets": 3, "reps": "12" },
            { "id": "D12_A14", "name": "Cardio", "sets": 1, "reps": "20 min" }
          ]
        },

        { "id": "D12_A17", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D12_A21", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D12_A18", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g carne + couve refogada + 1 batata doce média" },
        { "id": "D12_A22", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D12_A23", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D12_A24", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D12_A25", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    // Dias 13 e 14 (descanso) — mantidos
    {
      "day": 13,
      "activities": [
        { "id": "D13_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D13_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D13_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D13_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D13_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D13_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D13_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D13_A10", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D13_A11", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },
        { "id": "D13_A08", "type": "RECOVERY", "time": "16:00", "title": "Dia de descanso (sem musculação)", "subtitle": "Manter caminhada e checklist" },
        { "id": "D13_A12", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D13_A09", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "200g peixe ou frango + legumes + azeite + 3 colheres arroz" },
        { "id": "D13_A13", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D13_A14", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D13_A15", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D13_A16", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },
    {
      "day": 14,
      "activities": [
        { "id": "D14_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D14_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D14_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D14_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D14_A17", "type": "RECOVERY", "time": "09:30", "title": "Acompanhamento semanal (1x/semana)", "subtitle": "Peso + cintura + fotos (frente/lado) + força + fome + roupas" },
        { "id": "D14_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D14_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D14_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D14_A10", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D14_A11", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },
        { "id": "D14_A08", "type": "RECOVERY", "time": "16:00", "title": "Dia de descanso (sem musculação)", "subtitle": "Manter caminhada e checklist" },
        { "id": "D14_A12", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D14_A09", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "Dia 7 inflamatório: 2 ovos + 150g carne + salada + azeite (sem carboidrato)" },
        { "id": "D14_A13", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D14_A14", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D14_A15", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D14_A16", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    // ✅ Semana 3 — mesmas substituições (dias 15–19)
    {
      "day": 15,
      "activities": [
        { "id": "D15_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D15_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D15_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D15_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D15_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D15_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D15_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D15_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D15_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D15_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Quadríceps",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D15_A09", "name": "Agachamento", "sets": 4, "reps": "10" },
            { "id": "D15_A10", "name": "Cadeira extensora", "sets": 4, "reps": "12" },
            { "id": "D15_A11", "name": "Leg press", "sets": 4, "reps": "12" },
            { "id": "D15_A12", "name": "Hack / Smith (pés à frente)", "sets": 3, "reps": "12" },
            { "id": "D15_A13", "name": "Mesa flexora", "sets": 3, "reps": "12" },
            { "id": "D15_A14", "name": "Panturrilha", "sets": 4, "reps": "15" },
            { "id": "D15_A14B", "name": "Cardio inclinado", "sets": 1, "reps": "15 min" }
          ]
        },

        { "id": "D15_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D15_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D15_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g frango grelhado + brócolis + cenoura + 3 colheres arroz + azeite" },
        { "id": "D15_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D15_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D15_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D15_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 16,
      "activities": [
        { "id": "D16_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D16_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D16_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D16_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D16_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D16_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D16_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D16_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D16_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D16_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Superiores Costas",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D16_A09", "name": "Puxada frente", "sets": 4, "reps": "10" },
            { "id": "D16_A10", "name": "Remada curvada", "sets": 4, "reps": "10" },
            { "id": "D16_A11", "name": "Remada baixa", "sets": 3, "reps": "12" },
            { "id": "D16_A12", "name": "Rosca direta", "sets": 3, "reps": "12" },
            { "id": "D16_A13", "name": "Rosca martelo", "sets": 3, "reps": "12" },
            { "id": "D16_A14", "name": "Cardio moderado", "sets": 1, "reps": "20 min" }
          ]
        },

        { "id": "D16_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D16_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D16_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g carne vermelha + abobrinha + salada + 1 batata média" },
        { "id": "D16_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D16_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D16_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D16_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 17,
      "activities": [
        { "id": "D17_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D17_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D17_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D17_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D17_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D17_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D17_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D17_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D17_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D17_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Glúteo",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D17_A09", "name": "Cadeira abdutora", "sets": 3, "reps": "15" },
            { "id": "D17_A10", "name": "Elevação de quadril", "sets": 3, "reps": "10" },
            { "id": "D17_A11", "name": "Glúteo na polia", "sets": 4, "reps": "12" },
            { "id": "D17_A12", "name": "Glúteo 4 apoios (perna reta no banco)", "sets": 3, "reps": "10" },
            { "id": "D17_A13", "name": "Glúteo coice (pode ser no banco)", "sets": 3, "reps": "10" },
            { "id": "D17_A14", "name": "Abdução coice lateral (no chão)", "sets": 3, "reps": "10" },
            { "id": "D17_A14B", "name": "Cardio leve", "sets": 1, "reps": "15–20 min" }
          ]
        },

        { "id": "D17_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D17_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D17_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "200g peixe + legumes refogados + 3 colheres mandioca" },
        { "id": "D17_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D17_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D17_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D17_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 18,
      "activities": [
        { "id": "D18_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D18_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D18_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D18_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D18_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D18_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D18_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D18_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D18_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D18_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Superiores",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D18_A09", "name": "Flexão (joelhos apoiados)", "sets": 3, "reps": "12" },
            { "id": "D18_A10", "name": "Supino reto (banco com halteres)", "sets": 3, "reps": "12" },
            { "id": "D18_A11", "name": "Crucifixo", "sets": 3, "reps": "12" },
            { "id": "D18_A12", "name": "Tríceps corda", "sets": 3, "reps": "12" },
            { "id": "D18_A12B", "name": "Tríceps coice (com halteres) (opcional)", "sets": 3, "reps": "12" },
            { "id": "D18_A13", "name": "Tríceps banco", "sets": 3, "reps": "12" },
            { "id": "D18_A13B", "name": "Elevação frontal", "sets": 3, "reps": "12" },
            { "id": "D18_A13C", "name": "Elevação lateral", "sets": 3, "reps": "12" },
            { "id": "D18_A13D", "name": "Abdominal (pés fixos)", "sets": 3, "reps": "20" },
            { "id": "D18_A13E", "name": "Abdominal (tesoura)", "sets": 3, "reps": "20" },
            { "id": "D18_A14", "name": "Cardio", "sets": 1, "reps": "15 min" }
          ]
        },

        { "id": "D18_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D18_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D18_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g frango + salada grande + 3 colheres arroz" },
        { "id": "D18_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D18_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D18_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D18_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 19,
      "activities": [
        { "id": "D19_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D19_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D19_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D19_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D19_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D19_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D19_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D19_A19", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D19_A20", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D19_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Posteriores",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D19_A09", "name": "Levantamento terra", "sets": 3, "reps": "10" },
            { "id": "D19_A10", "name": "Agachamento sumô", "sets": 3, "reps": "12" },
            { "id": "D19_A11", "name": "Cadeira flexora", "sets": 3, "reps": "12" },
            { "id": "D19_A12", "name": "Mesa flexora", "sets": 3, "reps": "12" },
            { "id": "D19_A12B", "name": "Elevação pélvica", "sets": 3, "reps": "12" },
            { "id": "D19_A13", "name": "Stiff", "sets": 3, "reps": "12" },
            { "id": "D19_A14", "name": "Cardio", "sets": 1, "reps": "20 min" }
          ]
        },

        { "id": "D19_A17", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D19_A21", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D19_A18", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g carne + couve refogada + 1 batata doce média" },
        { "id": "D19_A22", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D19_A23", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D19_A24", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D19_A25", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    // Dias 20 e 21 (descanso) — mantidos
    {
      "day": 20,
      "activities": [
        { "id": "D20_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D20_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D20_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D20_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D20_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D20_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D20_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D20_A10", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D20_A11", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },
        { "id": "D20_A08", "type": "RECOVERY", "time": "16:00", "title": "Dia de descanso (sem musculação)", "subtitle": "Manter caminhada e checklist" },
        { "id": "D20_A12", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D20_A09", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "200g peixe ou frango + legumes + azeite + 3 colheres arroz" },
        { "id": "D20_A13", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D20_A14", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D20_A15", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D20_A16", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },
    {
      "day": 21,
      "activities": [
        { "id": "D21_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D21_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D21_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D21_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D21_A17", "type": "RECOVERY", "time": "09:30", "title": "Acompanhamento semanal (1x/semana)", "subtitle": "Peso + cintura + fotos (frente/lado) + força + fome + roupas" },
        { "id": "D21_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D21_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D21_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D21_A10", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D21_A11", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },
        { "id": "D21_A08", "type": "RECOVERY", "time": "16:00", "title": "Dia de descanso (sem musculação)", "subtitle": "Manter caminhada e checklist" },
        { "id": "D21_A12", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D21_A09", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "Dia 7 inflamatório: 2 ovos + 150g carne + salada + azeite (sem carboidrato)" },
        { "id": "D21_A13", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D21_A14", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D21_A15", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D21_A16", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    // ✅ Semana 4 — mesmas substituições (dias 22–26)
    {
      "day": 22,
      "activities": [
        { "id": "D22_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D22_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D22_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D22_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D22_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D22_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D22_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D22_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D22_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D22_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Quadríceps",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D22_A09", "name": "Agachamento", "sets": 4, "reps": "10" },
            { "id": "D22_A10", "name": "Cadeira extensora", "sets": 4, "reps": "12" },
            { "id": "D22_A11", "name": "Leg press", "sets": 4, "reps": "12" },
            { "id": "D22_A12", "name": "Hack / Smith (pés à frente)", "sets": 3, "reps": "12" },
            { "id": "D22_A13", "name": "Mesa flexora", "sets": 3, "reps": "12" },
            { "id": "D22_A14", "name": "Panturrilha", "sets": 4, "reps": "15" },
            { "id": "D22_A14B", "name": "Cardio inclinado", "sets": 1, "reps": "15 min" }
          ]
        },

        { "id": "D22_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D22_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D22_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g frango grelhado + brócolis + cenoura + 3 colheres arroz + azeite" },
        { "id": "D22_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D22_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D22_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D22_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 23,
      "activities": [
        { "id": "D23_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D23_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D23_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D23_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D23_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D23_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D23_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D23_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D23_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D23_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Superiores Costas",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D23_A09", "name": "Puxada frente", "sets": 4, "reps": "10" },
            { "id": "D23_A10", "name": "Remada curvada", "sets": 4, "reps": "10" },
            { "id": "D23_A11", "name": "Remada baixa", "sets": 3, "reps": "12" },
            { "id": "D23_A12", "name": "Rosca direta", "sets": 3, "reps": "12" },
            { "id": "D23_A13", "name": "Rosca martelo", "sets": 3, "reps": "12" },
            { "id": "D23_A14", "name": "Cardio moderado", "sets": 1, "reps": "20 min" }
          ]
        },

        { "id": "D23_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D23_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D23_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g carne vermelha + abobrinha + salada + 1 batata média" },
        { "id": "D23_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D23_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D23_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D23_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 24,
      "activities": [
        { "id": "D24_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D24_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D24_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D24_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D24_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D24_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D24_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D24_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D24_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D24_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Glúteo",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D24_A09", "name": "Cadeira abdutora", "sets": 3, "reps": "15" },
            { "id": "D24_A10", "name": "Elevação de quadril", "sets": 3, "reps": "10" },
            { "id": "D24_A11", "name": "Glúteo na polia", "sets": 4, "reps": "12" },
            { "id": "D24_A12", "name": "Glúteo 4 apoios (perna reta no banco)", "sets": 3, "reps": "10" },
            { "id": "D24_A13", "name": "Glúteo coice (pode ser no banco)", "sets": 3, "reps": "10" },
            { "id": "D24_A14", "name": "Abdução coice lateral (no chão)", "sets": 3, "reps": "10" },
            { "id": "D24_A14B", "name": "Cardio leve", "sets": 1, "reps": "15–20 min" }
          ]
        },

        { "id": "D24_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D24_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D24_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "200g peixe + legumes refogados + 3 colheres mandioca" },
        { "id": "D24_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D24_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D24_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D24_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 25,
      "activities": [
        { "id": "D25_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D25_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D25_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D25_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D25_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D25_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D25_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D25_A17", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D25_A18", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D25_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Superiores",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D25_A09", "name": "Flexão (joelhos apoiados)", "sets": 3, "reps": "12" },
            { "id": "D25_A10", "name": "Supino reto (banco com halteres)", "sets": 3, "reps": "12" },
            { "id": "D25_A11", "name": "Crucifixo", "sets": 3, "reps": "12" },
            { "id": "D25_A12", "name": "Tríceps corda", "sets": 3, "reps": "12" },
            { "id": "D25_A12B", "name": "Tríceps coice (com halteres) (opcional)", "sets": 3, "reps": "12" },
            { "id": "D25_A13", "name": "Tríceps banco", "sets": 3, "reps": "12" },
            { "id": "D25_A13B", "name": "Elevação frontal", "sets": 3, "reps": "12" },
            { "id": "D25_A13C", "name": "Elevação lateral", "sets": 3, "reps": "12" },
            { "id": "D25_A13D", "name": "Abdominal (pés fixos)", "sets": 3, "reps": "20" },
            { "id": "D25_A13E", "name": "Abdominal (tesoura)", "sets": 3, "reps": "20" },
            { "id": "D25_A14", "name": "Cardio", "sets": 1, "reps": "15 min" }
          ]
        },

        { "id": "D25_A15", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D25_A19", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D25_A16", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g frango + salada grande + 3 colheres arroz" },
        { "id": "D25_A20", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D25_A21", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D25_A22", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D25_A23", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    {
      "day": 26,
      "activities": [
        { "id": "D26_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D26_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D26_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D26_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D26_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D26_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D26_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D26_A19", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D26_A20", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },

        {
          "id": "D26_A08",
          "type": "WORKOUT",
          "time": "16:00",
          "title": "Posteriores",
          "subtitle": "Musculação 45–50 min | descanso 40–60s",
          "exercises": [
            { "id": "D26_A09", "name": "Levantamento terra", "sets": 3, "reps": "10" },
            { "id": "D26_A10", "name": "Agachamento sumô", "sets": 3, "reps": "12" },
            { "id": "D26_A11", "name": "Cadeira flexora", "sets": 3, "reps": "12" },
            { "id": "D26_A12", "name": "Mesa flexora", "sets": 3, "reps": "12" },
            { "id": "D26_A12B", "name": "Elevação pélvica", "sets": 3, "reps": "12" },
            { "id": "D26_A13", "name": "Stiff", "sets": 3, "reps": "12" },
            { "id": "D26_A14", "name": "Cardio", "sets": 1, "reps": "20 min" }
          ]
        },

        { "id": "D26_A17", "type": "MEAL", "time": "17:30", "title": "PÓS-TREINO (proteína apenas)", "subtitle": "Opções: 1 iogurte natural integral + whey (se usar) OU 2 ovos cozidos OU 100g frango desfiado" },
        { "id": "D26_A21", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D26_A18", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "180g carne + couve refogada + 1 batata doce média" },
        { "id": "D26_A22", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D26_A23", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D26_A24", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D26_A25", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },

    // Dias 27 e 28 (descanso + acompanhamento) — mantidos
    {
      "day": 27,
      "activities": [
        { "id": "D27_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D27_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D27_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D27_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D27_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D27_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D27_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D27_A10", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D27_A11", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },
        { "id": "D27_A08", "type": "RECOVERY", "time": "16:00", "title": "Dia de descanso (sem musculação)", "subtitle": "Manter caminhada e checklist" },
        { "id": "D27_A12", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D27_A09", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "200g peixe ou frango + legumes + azeite + 3 colheres arroz" },
        { "id": "D27_A13", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D27_A14", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D27_A15", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D27_A16", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    },
    {
      "day": 28,
      "activities": [
        { "id": "D28_A01", "type": "MEAL", "time": "07:00", "title": "250 ml água morna + 1 colher (sopa) vinagre de maçã + pitada de sal" },
        { "id": "D28_A02", "type": "MEAL", "time": "07:10", "title": "Café preto sem açúcar (opcional)" },
        { "id": "D28_A03", "type": "WORKOUT", "time": "07:30", "title": "Caminhada 35–45 min (ritmo moderado — sem correr)" },
        { "id": "D28_A05", "type": "RECOVERY", "time": "09:00", "title": "Hidratação: meta total de 3 litros de água" },
        { "id": "D28_A17", "type": "RECOVERY", "time": "09:30", "title": "Acompanhamento semanal (1x/semana)", "subtitle": "Peso + cintura + fotos (frente/lado) + força + fome + roupas" },
        { "id": "D28_A04", "type": "RECOVERY", "time": "10:00", "title": "Tomar sol por 10–15 min (se possível)" },
        { "id": "D28_A06", "type": "RECOVERY", "time": "12:00", "title": "Hidratação: urina clara = hidratação correta" },
        { "id": "D28_A07", "type": "MEAL", "time": "13:00", "title": "REFEIÇÃO 1 (quebra do jejum – base fixa)", "subtitle": "2 ovos inteiros + 150g carne/frango/peixe + salada à vontade + 1 colher sopa azeite + (abacate opcional)" },
        { "id": "D28_A10", "type": "SUPP", "time": "13:10", "title": "Ômega-3 — dose 1" },
        { "id": "D28_A11", "type": "SUPP", "time": "13:15", "title": "Vitamina D3 + K2" },
        { "id": "D28_A08", "type": "RECOVERY", "time": "16:00", "title": "Dia de descanso (sem musculação)", "subtitle": "Manter caminhada e checklist" },
        { "id": "D28_A12", "type": "SUPP", "time": "17:35", "title": "Creatina 3–5 g" },
        { "id": "D28_A09", "type": "MEAL", "time": "18:30", "title": "REFEIÇÃO 2 (ajuste hormonal)", "subtitle": "Dia 7 inflamatório: 2 ovos + 150g carne + salada + azeite (sem carboidrato)" },
        { "id": "D28_A13", "type": "SUPP", "time": "18:40", "title": "Ômega-3 — dose 2" },
        { "id": "D28_A14", "type": "SUPP", "time": "22:00", "title": "Magnésio antes de dormir" },
        { "id": "D28_A15", "type": "RECOVERY", "time": "22:20", "title": "Desligar telas 30–40 min antes de dormir" },
        { "id": "D28_A16", "type": "RECOVERY", "time": "23:00", "title": "Dormir pelo menos 7 horas" }
      ]
    }
  ]
};