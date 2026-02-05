import { StatusBar } from 'expo-status-bar'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { AppProviders } from './src/app/AppProviders'
import { RootNavigator } from './src/navigation/RootNavigator'

export default function App() {
	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<SafeAreaProvider>
				<AppProviders>
					<RootNavigator />
					<StatusBar style='auto' />
				</AppProviders>
			</SafeAreaProvider>
		</GestureHandlerRootView>
	)
}
