import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { LinearGradient } from 'expo-linear-gradient'
import { MotiView } from 'moti'
import React, { useEffect, useRef } from 'react'
import { Text, View } from 'react-native'
import { useTheme } from '../../app/ThemeProvider'
import { RootStackParamList } from '../../navigation/types'
import { useSessionStore } from '../../store/sessionStore'

export const IntroScreen: React.FC = () => {
	const { theme } = useTheme()
	const navigation =
		useNavigation<NativeStackNavigationProp<RootStackParamList>>()
	const { user, isReady, bootstrap } = useSessionStore()
	const hasNavigated = useRef(false)

	useEffect(() => {
		if (!isReady) bootstrap()
	}, [isReady, bootstrap])

	useEffect(() => {
		if (!isReady || hasNavigated.current) return
		const timer = setTimeout(() => {
			hasNavigated.current = true
			navigation.reset({
				index: 0,
				routes: [{ name: user ? 'App' : 'Auth' }],
			})
		}, 1200)
		return () => clearTimeout(timer)
	}, [isReady, user, navigation])

	return (
		<LinearGradient
			colors={['#0F1D3A', '#1C3D7A', '#2A6CF6']}
			style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
		>
			<MotiView
				from={{ opacity: 0, scale: 0.8 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ type: 'timing', duration: 900 }}
				style={{ alignItems: 'center', gap: 16 }}
			>
				<View
					style={{
						width: 96,
						height: 112,
						borderRadius: 28,
						backgroundColor: 'rgba(255,255,255,0.14)',
						borderWidth: 1,
						borderColor: 'rgba(255,255,255,0.4)',
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					<View
						style={{
							width: 64,
							height: 74,
							borderRadius: 20,
							backgroundColor: 'rgba(255,255,255,0.9)',
							alignItems: 'center',
							justifyContent: 'center',
						}}
					>
						<Text
							style={{
								fontSize: 26,
								fontWeight: '800',
								color: theme.colors.primary,
							}}
						>
							TH
						</Text>
					</View>
				</View>
				<Text style={{ color: 'white', fontSize: 20, fontWeight: '700' }}>
					TalabaHub
				</Text>
				<Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>
					Student verification made simple
				</Text>
			</MotiView>
		</LinearGradient>
	)
}
