// Centralized mock data for the Rhythm dashboard

export const user = {
  name: 'Marina Costa',
  email: 'usuario@usuario.com',
  avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
  level: 12,
  xp: 2340,
  xpToNext: 3000,
  streak: 47,
  plan: 'Pro',
};

export const todayHabits = [
  { id: 'h1', name: 'Meditar 10min', category: 'Mente', done: true, streak: 47, time: '06:30', icon: '🧘' },
  { id: 'h2', name: 'Ler 20 páginas', category: 'Conhecimento', done: true, streak: 23, time: '07:00', icon: '📚' },
  { id: 'h3', name: 'Exercício físico', category: 'Saúde', done: true, streak: 12, time: '06:00', icon: '💪' },
  { id: 'h4', name: 'Beber 2L de água', category: 'Saúde', done: false, streak: 5, time: 'ao longo do dia', icon: '💧' },
  { id: 'h5', name: 'Escrever diário', category: 'Mente', done: true, streak: 31, time: '22:00', icon: '✍️' },
  { id: 'h6', name: 'Caminhada 30min', category: 'Saúde', done: false, streak: 8, time: '18:00', icon: '🚶' },
  { id: 'h7', name: 'Sem telas após 22h', category: 'Foco', done: false, streak: 3, time: '22:00', icon: '🌙' },
];

export const allHabits = [
  ...todayHabits,
  { id: 'h8', name: 'Estudar inglês 15min', category: 'Conhecimento', done: true, streak: 19, time: '12:00', icon: '🇬🇧' },
  { id: 'h9', name: 'Planejar o dia', category: 'Foco', done: true, streak: 52, time: '08:00', icon: '📋' },
  { id: 'h10', name: 'Alongamento', category: 'Saúde', done: false, streak: 4, time: '07:30', icon: '🤸' },
  { id: 'h11', name: 'Refeição sem açúcar', category: 'Saúde', done: true, streak: 14, time: '12:30', icon: '🥗' },
  { id: 'h12', name: 'Praticar gratidão', category: 'Mente', done: true, streak: 28, time: '21:30', icon: '🙏' },
];

export const categories = [
  { id: 'all', name: 'Todos', count: 12, color: '#4ade80' },
  { id: 'health', name: 'Saúde', count: 5, color: '#f97316' },
  { id: 'mind', name: 'Mente', count: 3, color: '#a855f7' },
  { id: 'focus', name: 'Foco', count: 2, color: '#3b82f6' },
  { id: 'knowledge', name: 'Conhecimento', count: 2, color: '#eab308' },
];

export const weekData = [
  { day: 'Seg', value: 71, habits: 5 },
  { day: 'Ter', value: 86, habits: 6 },
  { day: 'Qua', value: 100, habits: 7 },
  { day: 'Qui', value: 57, habits: 4 },
  { day: 'Sex', value: 86, habits: 6 },
  { day: 'Sáb', value: 71, habits: 5 },
  { day: 'Dom', value: 43, habits: 3 },
];

export const monthData = [
  { month: 'Jan', value: 42 },
  { month: 'Fev', value: 55 },
  { month: 'Mar', value: 61 },
  { month: 'Abr', value: 68 },
  { month: 'Mai', value: 74 },
  { month: 'Jun', value: 80 },
  { month: 'Jul', value: 85 },
  { month: 'Ago', value: 88 },
  { month: 'Set', value: 91 },
  { month: 'Out', value: 93 },
  { month: 'Nov', value: 95 },
  { month: 'Dez', value: 96 },
];

export const goals = [
  { id: 'g1', title: 'Ler 600 páginas', current: 432, target: 600, unit: 'páginas', deadline: '31 Dez', progress: 72, category: 'Conhecimento', color: '#4ade80' },
  { id: 'g2', title: 'Meditar 100 dias', current: 47, target: 100, unit: 'dias', deadline: '15 Out', progress: 47, category: 'Mente', color: '#a855f7' },
  { id: 'g3', title: 'Correr 50km no mês', current: 32, target: 50, unit: 'km', deadline: '31 Jul', progress: 64, category: 'Saúde', color: '#f97316' },
  { id: 'g4', title: '100 dias sem açúcar', current: 14, target: 100, unit: 'dias', deadline: '10 Nov', progress: 14, category: 'Saúde', color: '#3b82f6' },
  { id: 'g5', title: 'Aprender 500 palavras', current: 280, target: 500, unit: 'palavras', deadline: '20 Dez', progress: 56, category: 'Conhecimento', color: '#eab308' },
];

export const challenges = [
  { id: 'c1', title: 'Desafio 30 dias de meditação', days: 30, completed: 18, participants: 1240, progress: 60, status: 'active', reward: 'Selos + 500 XP' },
  { id: 'c2', title: 'Maio sem açúcar', days: 31, completed: 14, participants: 890, progress: 45, status: 'active', reward: 'Selos + 800 XP' },
  { id: 'c3', title: 'Leia 20 livros em 2026', days: 365, completed: 8, participants: 2100, progress: 40, status: 'active', reward: 'Selos + 2000 XP' },
  { id: 'c4', title: 'Desafio 5k de corrida', days: 60, completed: 60, participants: 560, progress: 100, status: 'completed', reward: 'Selos + 1000 XP' },
  { id: 'c5', title: 'Gratidão diária 90 dias', days: 90, completed: 28, participants: 430, progress: 31, status: 'active', reward: 'Selos + 600 XP' },
];

export const achievements = [
  { id: 'a1', name: 'Primeiro Check-in', desc: 'Complete seu primeiro hábito', unlocked: true, icon: '🎯', rarity: 'comum' },
  { id: 'a2', name: 'Streak 7 dias', desc: 'Mantenha 7 dias de consistência', unlocked: true, icon: '🔥', rarity: 'incomum' },
  { id: 'a3', name: 'Streak 30 dias', desc: 'Mantenha 30 dias de consistência', unlocked: true, icon: '⚡', rarity: 'raro' },
  { id: 'a4', name: 'Madrugador', desc: 'Complete um hábito antes das 7h', unlocked: true, icon: '🌅', rarity: 'incomum' },
  { id: 'a5', name: 'Maratonista', desc: 'Complete 50 hábitos em um mês', unlocked: true, icon: '🏃', rarity: 'raro' },
  { id: 'a6', name: 'Streak 100 dias', desc: 'Mantenha 100 dias de consistência', unlocked: false, icon: '💎', rarity: 'épico' },
  { id: 'a7', name: 'Poliglota', desc: 'Estude 3 idiomas por 30 dias', unlocked: false, icon: '🌍', rarity: 'épico' },
  { id: 'a8', name: 'Zen Master', desc: 'Medite 365 dias seguidos', unlocked: false, icon: '🧘', rarity: 'lendário' },
  { id: 'a9', name: 'Inabalável', desc: 'Complete 1000 check-ins', unlocked: false, icon: '👑', rarity: 'lendário' },
  { id: 'a10', name: 'Foco Total', desc: '100 horas de Pomodoro', unlocked: false, icon: '⏰', rarity: 'épico' },
  { id: 'a11', name: 'Escritor', desc: 'Escreva 100 entradas no diário', unlocked: true, icon: '✍️', rarity: 'raro' },
  { id: 'a12', name: 'Social', desc: 'Convide 5 amigos', unlocked: false, icon: '🤝', rarity: 'comum' },
];

export const diaryEntries = [
  { id: 'd1', date: '19 Jul 2026', mood: '😊', title: 'Dia produtivo', content: 'Hoje consegui completar todos os hábitos da manhã antes das 9h. Sinto que estou entrando em um ritmo natural — acordar cedo não é mais uma luta. A meditação está mudando minha forma de reagir ao stress.', tags: ['produtividade', 'rotina'] },
  { id: 'd2', date: '18 Jul 2026', mood: '😌', title: 'Reflexão de fim de semana', content: 'Final de semana mais tranquilo. A caminhada ao ar livre me fez bem. Percebi que quando durmo antes das 23h, minha taxa de adesão sobe 40% — insight valioso da IA.', tags: ['descanso', 'saúde'] },
  { id: 'd3', date: '17 Jul 2026', mood: '😤', title: 'Dia difícil', content: 'Tive uma reunião estressante e quase quebrei o streak. Mas lembrei do porquê — disciplina é fazer mesmo quando não está fácil. Completei o mínimo.', tags: ['resiliência'] },
  { id: 'd4', date: '16 Jul 2026', mood: '🤩', title: 'Novo recorde!', content: 'Bati meu recorde de páginas lidas em um dia — 45 páginas! O desafio de leitura está me empurrando. Sinto que estou voltando a ser a leitora que eu era.', tags: ['leitura', 'meta'] },
  { id: 'd5', date: '15 Jul 2026', mood: '😊', title: 'Consistência paga', content: '47 dias de streak. Quando comecei achei que não ia durar uma semana. O segredo foi não tentar perfeição — foi tentar consistência.', tags: ['streak', 'mindset'] },
];

export const pomodoroSessions = [
  { id: 'p1', habit: 'Ler 20 páginas', duration: 25, completed: true, date: 'Hoje 14:30' },
  { id: 'p2', habit: 'Estudar inglês', duration: 25, completed: true, date: 'Hoje 15:00' },
  { id: 'p3', habit: 'Escrever diário', duration: 25, completed: true, date: 'Hoje 15:35' },
  { id: 'p4', habit: 'Ler 20 páginas', duration: 50, completed: true, date: 'Ontem 14:00' },
  { id: 'p5', habit: 'Estudar inglês', duration: 25, completed: true, date: 'Ontem 14:35' },
];

export const aiInsights = [
  { id: 'i1', type: 'pattern', title: 'Padrão detectado', desc: 'Você cumpre 40% mais hábitos quando dorme antes das 23h. Considere fixar o horário de dormir.', impact: 'alto', icon: '🌙' },
  { id: 'i2', type: 'suggestion', title: 'Sugestão de hábito', desc: 'Baseado no seu perfil, adicionar "caminhada após almoço" pode aumentar sua energia à tarde.', impact: 'médio', icon: '🚶' },
  { id: 'i3', type: 'plan', title: 'Plano da semana', desc: 'Sua semana ideal: 6 hábitos/dia na semana, 4 no fim de semana. Foco em manter o streak de meditação.', impact: 'alto', icon: '📋' },
  { id: 'i4', type: 'insight', title: 'Insight de consistência', desc: 'Sua taxa de adesão subiu 129% nos últimos 6 meses. O hábito de gratidão parece ser o gatilho.', impact: 'alto', icon: '📈' },
  { id: 'i5', type: 'adjustment', title: 'Ajuste recomendado', desc: 'Mova "Beber água" para a manhã — você falha 60% quando deixa para a tarde.', impact: 'médio', icon: '💧' },
  { id: 'i6', type: 'summary', title: 'Resumo semanal', desc: 'Semana sólida: 36/42 check-ins (86%). Destaque para leitura. Pontos fracos: hidratação e exercício no fim de semana.', impact: 'baixo', icon: '📊' },
];

export const heatmapData = Array.from({ length: 7 * 20 }, (_, i) => {
  const r = Math.sin(i * 1.3) * 0.5 + 0.5;
  return Math.floor(r * 4);
});

export const stats = {
  totalCheckins: 1247,
  totalHabits: 12,
  bestStreak: 47,
  avgAdherence: 85,
  thisWeekCheckins: 36,
  thisMonthCheckins: 142,
  totalPomodoroMinutes: 1840,
  totalReadingPages: 432,
};

export const notifications = [
  { id: 'n1', title: 'Streak em risco!', desc: 'Você ainda não fez check-in em "Beber água" hoje.', time: 'há 2h', type: 'warning' },
  { id: 'n2', title: 'Nova conquista desbloqueada', desc: 'Você desbloqueou "Escritor" — 100 entradas no diário.', time: 'há 5h', type: 'success' },
  { id: 'n3', title: 'Resumo semanal pronto', desc: 'Sua análise da semana está disponível.', time: 'ontem', type: 'info' },
  { id: 'n4', title: 'Desafio termina em 12 dias', desc: 'Desafio de 30 dias de meditação está 60% completo.', time: 'ontem', type: 'info' },
];
