import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Icon, Label, NativeTabs } from 'expo-router/unstable-native-tabs';
import { DynamicColorIOS, useColorScheme } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  const activeColor = DynamicColorIOS({ dark: '#FFFFFF', light: '#000000' });

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <NativeTabs
        tintColor={activeColor}
        labelStyle={{ color: DynamicColorIOS({ dark: '#FFFFFF', light: '#000000' }) }}
      >
        <NativeTabs.Trigger name="index" hidden />
        <NativeTabs.Trigger name="chats">
          <Label>Chats</Label>
          <Icon sf={{ default: 'message', selected: 'message.fill' }} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="archive">
          <Label>Archive</Label>
          <Icon sf={{ default: 'archivebox', selected: 'archivebox.fill' }} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="settings">
          <Label>Settings</Label>
          <Icon sf={{ default: 'gear', selected: 'gear' }} />
        </NativeTabs.Trigger>
      </NativeTabs>
    </ThemeProvider>
  );
}