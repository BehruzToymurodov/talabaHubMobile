import { useNavigation } from '@react-navigation/native'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import React, { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FlatList, Pressable, Text, TextInput, View } from 'react-native'
import {
	brands,
	discounts,
	recentlyViewed,
	saved,
	verification,
} from '../../api'
import { useTheme } from '../../app/ThemeProvider'
import { PartnersRow } from '../../components/brands/PartnersRow'
import { DiscountCard } from '../../components/discounts/DiscountCard'
import { FeaturedCarousel } from '../../components/discounts/FeaturedCarousel'
import { FinishSetupBanner } from '../../components/onboarding/FinishSetupBanner'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { Skeleton } from '../../components/ui/Skeleton'
import { categories } from '../../data/seed'
import { useFiltersStore } from '../../store/filtersStore'
import { useSessionStore } from '../../store/sessionStore'
import { useToastStore } from '../../store/uiStore'
import { Brand, Discount } from '../../types'
import {
	getOnboardingProgress,
	isOnboardingComplete,
	markOnboarding,
} from '../../utils/onboarding'
import { buildRecommendations } from '../../utils/recommendations'
import { FiltersSheet } from './FiltersSheet'

export const ExploreScreen: React.FC = () => {
	const { theme } = useTheme()
	const { user } = useSessionStore()
	const { t } = useTranslation()
	const { showToast } = useToastStore()
	const navigation = useNavigation()
	const queryClient = useQueryClient()
	const { filters, setFilters } = useFiltersStore()
	const [showFilters, setShowFilters] = useState(false)
	const [onboardingComplete, setOnboardingComplete] = useState(true)

	const { data: discountList = [], isLoading: discountsLoading } = useQuery({
		queryKey: ['discounts'],
		queryFn: discounts.listDiscounts,
	})

	const { data: brandList = [] } = useQuery({
		queryKey: ['brands'],
		queryFn: brands.listBrands,
	})

	const { data: savedIds = [] } = useQuery({
		queryKey: ['saved', user?.id],
		queryFn: () => saved.listSaved(user!.id),
		enabled: !!user,
	})

	const { data: viewedIds = [] } = useQuery({
		queryKey: ['viewed', user?.id],
		queryFn: () => recentlyViewed.getRecentlyViewed(user!.id),
		enabled: !!user,
	})

	const { data: verificationRequest } = useQuery({
		queryKey: ['verification', user?.id],
		queryFn: () => verification.getVerification(user!.id),
		enabled: !!user,
	})

	useEffect(() => {
		if (!user) return
		markOnboarding(user.id, { explored: true })
	}, [user])

	useEffect(() => {
		if (!user) return
		;(async () => {
			if (verificationRequest?.status === 'verified') {
				await markOnboarding(user.id, { verified: true })
			}
			if (savedIds.length > 0) {
				await markOnboarding(user.id, { saved: true })
			}
			const progress = await getOnboardingProgress(user.id)
			setOnboardingComplete(isOnboardingComplete(progress))
		})()
	}, [user, savedIds, verificationRequest])

	const brandMap = useMemo(() => {
		return brandList.reduce<Record<string, Brand>>((acc, brand) => {
			acc[brand.id] = brand
			return acc
		}, {})
	}, [brandList])

	const filtered = useMemo(() => {
		let list = [...discountList]

		if (filters.query) {
			const q = filters.query.toLowerCase()
			list = list.filter(item => {
				const brand = brandMap[item.brandId]
				return (
					item.title.toLowerCase().includes(q) ||
					item.description.toLowerCase().includes(q) ||
					item.city.toLowerCase().includes(q) ||
					item.category.toLowerCase().includes(q) ||
					brand?.name.toLowerCase().includes(q)
				)
			})
		}

		if (filters.category)
			list = list.filter(item => item.category === filters.category)
		if (filters.city) list = list.filter(item => item.city === filters.city)
		if (filters.brandId)
			list = list.filter(item => item.brandId === filters.brandId)
		if (filters.type) list = list.filter(item => item.type === filters.type)

		if (filters.expiringSoon) {
			const soon = new Date()
			soon.setDate(soon.getDate() + 30)
			list = list.filter(item => new Date(item.expiry) <= soon)
		}

		if (filters.sort === 'trending') {
			list = list.sort(
				(a, b) =>
					(b.featured ? 1 : 0) - (a.featured ? 1 : 0) ||
					b.percentage - a.percentage,
			)
		}
		if (filters.sort === 'newest') {
			list = list.sort(
				(a, b) => new Date(b.expiry).getTime() - new Date(a.expiry).getTime(),
			)
		}
		if (filters.sort === 'expiring') {
			list = list.sort(
				(a, b) => new Date(a.expiry).getTime() - new Date(b.expiry).getTime(),
			)
		}

		return list
	}, [discountList, filters, brandMap])

	const featured = useMemo(
		() => discountList.filter(item => item.featured),
		[discountList],
	)

	const recommendations = useMemo(
		() => buildRecommendations(discountList, savedIds, viewedIds),
		[discountList, savedIds, viewedIds],
	)

	const recentlyViewedDeals = useMemo(
		() =>
			viewedIds
				.map(id => discountList.find(item => item.id === id))
				.filter(Boolean) as Discount[],
		[viewedIds, discountList],
	)

	const handleToggleSave = async (discountId: string) => {
		if (!user) return
		await saved.toggleSaved(user.id, discountId)
		await markOnboarding(user.id, { saved: true })
		showToast('Saved update', 'success')
		queryClient.invalidateQueries({ queryKey: ['saved', user.id] })
	}

	const handleCardPress = (id: string) => {
		navigation.navigate('DiscountDetail' as never, { id } as never)
	}

	return (
		<View style={{ flex: 1, backgroundColor: theme.colors.background }}>
			<FlatList
				data={filtered}
				keyExtractor={item => item.id}
				ListHeaderComponent={
					<View style={{ padding: theme.spacing.lg }}>
						{!onboardingComplete ? (
							<FinishSetupBanner
								title={t('onboardingBannerTitle')}
								description={t('onboardingBannerDesc')}
								onPress={() =>
									navigation.navigate('VerificationWizard' as never)
								}
							/>
						) : null}
						<Text
							style={[theme.typography.title, { color: theme.colors.text }]}
						>
							{t('exploreTitle')}
						</Text>
						<Text style={{ color: theme.colors.textMuted, marginTop: 6 }}>
							Search local partners and unlock student savings.
						</Text>

						<View
							style={{
								marginTop: theme.spacing.lg,
								flexDirection: 'row',
								gap: 10,
							}}
						>
							<View
								style={{
									flex: 1,
									backgroundColor: theme.colors.surface,
									borderRadius: theme.radius.md,
									borderWidth: 1,
									borderColor: theme.colors.border,
									paddingHorizontal: theme.spacing.md,
								}}
							>
								<TextInput
									placeholder='Search deals'
									placeholderTextColor={theme.colors.textMuted}
									value={filters.query}
									onChangeText={text => setFilters({ query: text })}
									style={{ height: 46, color: theme.colors.text }}
								/>
							</View>
							<Pressable
								onPress={() => setShowFilters(true)}
								style={{
									paddingHorizontal: 14,
									borderRadius: theme.radius.md,
									backgroundColor: theme.colors.primary,
									alignItems: 'center',
									justifyContent: 'center',
								}}
							>
								<Text style={{ color: 'white', fontWeight: '600' }}>
									{t('exploreFilters')}
								</Text>
							</Pressable>
						</View>

						<View style={{ marginTop: theme.spacing.lg }}>
							<SectionHeader title={t('exploreFeatured')} />
							<FeaturedCarousel
								items={featured}
								brands={brandMap}
								onPress={id =>
									navigation.navigate(
										'DiscountDetail' as never,
										{ id } as never,
									)
								}
							/>
						</View>

						<View style={{ marginTop: theme.spacing.lg }}>
							<SectionHeader title={t('exploreCategories')} />
							<View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
								{categories.map(category => {
									const active = filters.category === category
									return (
										<Pressable
											key={category}
											onPress={() =>
												setFilters({ category: active ? undefined : category })
											}
											style={{
												paddingHorizontal: 12,
												paddingVertical: 8,
												borderRadius: theme.radius.md,
												borderWidth: 1,
												borderColor: active
													? theme.colors.primary
													: theme.colors.border,
												backgroundColor: active
													? theme.colors.primarySoft
													: 'transparent',
											}}
										>
											<Text style={{ color: theme.colors.text }}>
												{category}
											</Text>
										</Pressable>
									)
								})}
							</View>
						</View>

						<View style={{ marginTop: theme.spacing.lg }}>
							<SectionHeader title='Partners' />
							<PartnersRow
								brands={brandList}
								onPress={brandId =>
									navigation.navigate(
										'BrandDetail' as never,
										{ id: brandId } as never,
									)
								}
							/>
						</View>

						<View style={{ marginTop: theme.spacing.lg }}>
							<SectionHeader title='Recommended for you' />
							<View style={{ gap: theme.spacing.md }}>
								{recommendations.slice(0, 3).map(item => {
									const brand = brandMap[item.brandId]
									if (!brand) return null
									return (
										<DiscountCard
											key={item.id}
											discount={item}
											brand={brand}
											saved={savedIds.includes(item.id)}
											onToggleSave={() => handleToggleSave(item.id)}
											onPress={() => handleCardPress(item.id)}
										/>
									)
								})}
							</View>
						</View>

						{recentlyViewedDeals.length > 0 ? (
							<View style={{ marginTop: theme.spacing.lg }}>
								<SectionHeader title='Recently viewed' />
								<View style={{ gap: theme.spacing.md }}>
									{recentlyViewedDeals.slice(0, 3).map(item => {
										const brand = brandMap[item.brandId]
										if (!brand) return null
										return (
											<DiscountCard
												key={item.id}
												discount={item}
												brand={brand}
												saved={savedIds.includes(item.id)}
												onToggleSave={() => handleToggleSave(item.id)}
												onPress={() => handleCardPress(item.id)}
											/>
										)
									})}
								</View>
							</View>
						) : null}

						<View style={{ marginTop: theme.spacing.lg }}>
							<SectionHeader title='All deals' />
						</View>
					</View>
				}
				renderItem={({ item }) => {
					const brand = brandMap[item.brandId]
					if (!brand) return null
					return (
						<View style={{ paddingHorizontal: theme.spacing.lg }}>
							<DiscountCard
								discount={item}
								brand={brand}
								saved={savedIds.includes(item.id)}
								onToggleSave={() => handleToggleSave(item.id)}
								onPress={() => handleCardPress(item.id)}
							/>
						</View>
					)
				}}
				ListEmptyComponent={
					<View style={{ padding: theme.spacing.lg }}>
						{discountsLoading ? (
							<View style={{ gap: theme.spacing.md }}>
								<View style={{ gap: 8 }}>
									<Skeleton height={18} width={140} />
									<Skeleton height={90} />
								</View>
								<View style={{ gap: 8 }}>
									<Skeleton height={18} width={160} />
									<Skeleton height={90} />
								</View>
							</View>
						) : (
							<Text style={{ color: theme.colors.textMuted }}>
								No discounts match your filters.
							</Text>
						)}
					</View>
				}
			/>
			<FiltersSheet
				brands={brandList}
				isOpen={showFilters}
				onClose={() => setShowFilters(false)}
			/>
		</View>
	)
}
