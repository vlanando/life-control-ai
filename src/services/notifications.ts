import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Task } from './tasks';

export async function initializeNotifications() {
  if (Platform.OS === 'web') return; // Web notifications need browser permission and have platform-specific limits.
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true, shouldPlaySound: true, shouldSetBadge: false,
      shouldShowBanner: true, shouldShowList: true
    })
  });
  const permission = await Notifications.getPermissionsAsync();
  if (!permission.granted) await Notifications.requestPermissionsAsync();
}
export async function scheduleTaskReminder(task: Task, when?: Date) {
  if (Platform.OS === 'web') return null;
  const date = when ?? new Date(Date.now() + 60 * 60 * 1000);
  if (date.getTime() <= Date.now()) return null;
  return Notifications.scheduleNotificationAsync({
    content: { title: 'Lembrete de tarefa', body: task.title, sound: true, data: { taskId: task.id } },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date }
  });
}