import { Platform } from 'react-native';
import { Task } from '../services/tasks';

/**
 * Safe offline baseline. The native local-LLM adapter is intentionally isolated:
 * install/download a compatible GGUF model and wire llama.rn here after testing
 * on the target devices. Never pretend a cloud model works offline.
 */
export async function analyzeTasks(tasks: Task[]): Promise<string> {
  const open = tasks.filter(t => !t.done);
  const done = tasks.filter(t => t.done);
  if (!open.length) return `Você concluiu ${done.length} tarefa(s). Sua lista está livre. Que tal planejar o próximo passo?`;
  const first = open[0];
  const summary = `Você tem ${open.length} tarefa(s) pendente(s) e ${done.length} concluída(s). Comece por: "${first.title}". Escolha uma tarefa importante, reserve um horário realista e evite colocar tudo no mesmo período.`;
  if (Platform.OS === 'web') return summary + ' Para conversa generativa avançada offline na web, será necessário integrar um modelo compatível com WebGPU e baixar os pesos no navegador.';
  return summary + ' O modo analítico básico já funciona offline. Para liberar conversa generativa avançada, configure um modelo GGUF compatível no módulo de IA.';
}