import { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { addTask, getTasks, Task, toggleTask, deleteTask } from '../src/services/tasks';
import { scheduleTaskReminder } from '../src/services/notifications';
import { analyzeTasks } from '../src/ai/analyst';

const purple = '#7052C7';
export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [draft, setDraft] = useState('');
  const [analysis, setAnalysis] = useState('Seu analista está pronto para organizar seu dia.');
  const refresh = async () => setTasks(await getTasks());
  useEffect(() => { refresh().catch(console.warn); }, []);
  const create = async () => {
    if (!draft.trim()) return;
    const task = await addTask(draft.trim());
    setDraft('');
    await scheduleTaskReminder(task);
    await refresh();
  };
  const runAnalysis = async () => {
    setAnalysis('Analisando suas tarefas...');
    try { setAnalysis(await analyzeTasks(tasks)); }
    catch { setAnalysis('Não foi possível iniciar a IA neste aparelho. Consulte a configuração do modelo no guia.'); }
  };
  const confirmDelete = (id: number) => {
    const remove = async () => { await deleteTask(id); await refresh(); };
    if (Platform.OS === 'web') { if (confirm('Excluir esta tarefa?')) remove(); }
    else Alert.alert('Excluir tarefa', 'Deseja excluir esta tarefa?', [
      { text: 'Cancelar', style: 'cancel' }, { text: 'Excluir', style: 'destructive', onPress: remove }
    ]);
  };
  return <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F7FC' }}>
    <View style={{ padding: 22, gap: 18 }}>
      <Text style={{ color: '#8A7BAE', fontWeight: '700', letterSpacing: 2 }}>LIFE CONTROL</Text>
      <Text style={{ fontSize: 30, fontWeight: '800', color: '#252139' }}>Seu dia, sob controle.</Text>
      <Text style={{ color: '#777187' }}>Tudo salvo no aparelho. Suas tarefas continuam disponíveis offline.</Text>
      <View style={{ backgroundColor: '#EEE9FB', borderRadius: 18, padding: 16, gap: 8 }}>
        <Text style={{ fontSize: 17, color: '#4C3985', fontWeight: '800' }}>✦ Analista inteligente</Text>
        <Text style={{ color: '#514A63' }}>{analysis}</Text>
        <Pressable onPress={runAnalysis} style={{ backgroundColor: purple, padding: 12, borderRadius: 12, alignSelf: 'flex-start' }}>
          <Text style={{ color: 'white', fontWeight: '700' }}>Analisar meu dia</Text>
        </Pressable>
      </View>
      <Text style={{ fontSize: 20, fontWeight: '800', color: '#252139' }}>Adicionar tarefa</Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <TextInput value={draft} onChangeText={setDraft} placeholder="Ex.: estudar matemática" returnKeyType="done" onSubmitEditing={create}
          style={{ flex: 1, backgroundColor: 'white', borderColor: '#E7E2F0', borderWidth: 1, borderRadius: 13, padding: 14 }} />
        <Pressable onPress={create} style={{ backgroundColor: purple, borderRadius: 13, paddingHorizontal: 18, justifyContent: 'center' }}>
          <Text style={{ color: 'white', fontSize: 22, fontWeight: '700' }}>+</Text>
        </Pressable>
      </View>
      <Text style={{ fontSize: 20, fontWeight: '800', color: '#252139' }}>Minhas tarefas ({tasks.length})</Text>
    </View>
    <FlatList data={tasks} keyExtractor={item => String(item.id)} contentContainerStyle={{ paddingHorizontal: 22, paddingBottom: 40, gap: 10 }}
      ListEmptyComponent={<Text style={{ color: '#888196' }}>Nenhuma tarefa ainda. Adicione a primeira!</Text>}
      renderItem={({ item }) => <View style={{ backgroundColor: 'white', padding: 15, borderRadius: 15, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Pressable onPress={async () => { await toggleTask(item.id, !item.done); await refresh(); }}
          style={{ width: 24, height: 24, borderRadius: 8, borderWidth: 2, borderColor: purple, backgroundColor: item.done ? purple : 'white' }} />
        <Text style={{ flex: 1, color: item.done ? '#A49DB1' : '#302B40', textDecorationLine: item.done ? 'line-through' : 'none' }}>{item.title}</Text>
        <Pressable onPress={() => confirmDelete(item.id)}><Text style={{ color: '#B36B83' }}>Excluir</Text></Pressable>
      </View>} />
  </SafeAreaView>;
}