import React, { useEffect } from "react";
import { ScrollView, Text, TextInput, View } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { admin, discounts, brands } from "../../api";
import { useTheme } from "../../app/ThemeProvider";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { categories, cities } from "../../data/seed";
import { Toggle } from "../../components/ui/Toggle";

const schema = z.object({
  title: z.string().min(3),
  description: z.string().min(5),
  percentage: z.number().min(1).max(90),
  expiry: z.string().min(6),
  category: z.enum(categories),
  city: z.enum(cities),
  type: z.enum(["online", "in_store"]),
  brandId: z.string().min(2),
  featured: z.boolean(),
  code: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export const AdminDiscountFormScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const route = useRoute<any>();
  const id = route.params?.id as string | undefined;
  const queryClient = useQueryClient();

  const { data: discount } = useQuery({
    queryKey: ["discount", id],
    queryFn: () => discounts.getDiscountById(id!),
    enabled: !!id,
  });

  const { data: brandList = [] } = useQuery({
    queryKey: ["brands"],
    queryFn: brands.listBrands,
  });

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      description: "",
      percentage: 10,
      expiry: "2026-12-31",
      category: "Food",
      city: "Tashkent",
      type: "online",
      brandId: "",
      featured: false,
      code: "",
    },
  });

  useEffect(() => {
    if (!discount) return;
    setValue("title", discount.title);
    setValue("description", discount.description);
    setValue("percentage", discount.percentage);
    setValue("expiry", discount.expiry);
    setValue("category", discount.category);
    setValue("city", discount.city);
    setValue("type", discount.type);
    setValue("brandId", discount.brandId);
    setValue("featured", !!discount.featured);
    setValue("code", discount.code ?? "");
  }, [discount, setValue]);

  const onSubmit = async (values: FormData) => {
    if (id) {
      await admin.updateDiscount({
        id,
        ...values,
      });
    } else {
      await admin.createDiscount(values);
    }
    queryClient.invalidateQueries({ queryKey: ["discounts"] });
    navigation.goBack();
  };

  const selectedCategory = watch("category");
  const selectedCity = watch("city");
  const selectedType = watch("type");
  const selectedBrand = watch("brandId");

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }} contentContainerStyle={{ padding: theme.spacing.lg, gap: theme.spacing.md }}>
      <Text style={[theme.typography.title, { color: theme.colors.text }]}>
        {id ? "Edit discount" : "Create discount"}
      </Text>

      <Controller
        control={control}
        name="title"
        render={({ field: { onChange, value } }) => (
          <Input label="Title" value={value} onChangeText={onChange} error={errors.title?.message} />
        )}
      />
      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Description"
            value={value}
            onChangeText={onChange}
            error={errors.description?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="percentage"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Percent off"
            value={String(value)}
            onChangeText={(text) => onChange(Number(text))}
            keyboardType="numeric"
          />
        )}
      />
      <Controller
        control={control}
        name="expiry"
        render={({ field: { onChange, value } }) => (
          <Input label="Expiry (YYYY-MM-DD)" value={value} onChangeText={onChange} />
        )}
      />

      <View style={{ gap: 8 }}>
        <Text style={{ color: theme.colors.textMuted }}>Category</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <Text
                key={category}
                onPress={() => setValue("category", category)}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: theme.radius.md,
                  borderWidth: 1,
                  borderColor: active ? theme.colors.primary : theme.colors.border,
                  backgroundColor: active ? theme.colors.primarySoft : "transparent",
                  color: theme.colors.text,
                }}
              >
                {category}
              </Text>
            );
          })}
        </View>
      </View>

      <View style={{ gap: 8 }}>
        <Text style={{ color: theme.colors.textMuted }}>City</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {cities.map((city) => {
            const active = selectedCity === city;
            return (
              <Text
                key={city}
                onPress={() => setValue("city", city)}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: theme.radius.md,
                  borderWidth: 1,
                  borderColor: active ? theme.colors.primary : theme.colors.border,
                  backgroundColor: active ? theme.colors.primarySoft : "transparent",
                  color: theme.colors.text,
                }}
              >
                {city}
              </Text>
            );
          })}
        </View>
      </View>

      <View style={{ gap: 8 }}>
        <Text style={{ color: theme.colors.textMuted }}>Type</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {(["online", "in_store"] as const).map((type) => {
            const active = selectedType === type;
            return (
              <Text
                key={type}
                onPress={() => setValue("type", type)}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: theme.radius.md,
                  borderWidth: 1,
                  borderColor: active ? theme.colors.primary : theme.colors.border,
                  backgroundColor: active ? theme.colors.primarySoft : "transparent",
                  color: theme.colors.text,
                }}
              >
                {type === "online" ? "Online" : "In-store"}
              </Text>
            );
          })}
        </View>
      </View>

      <View style={{ gap: 8 }}>
        <Text style={{ color: theme.colors.textMuted }}>Brand</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {brandList.map((brand) => {
            const active = selectedBrand === brand.id;
            return (
              <Text
                key={brand.id}
                onPress={() => setValue("brandId", brand.id)}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: theme.radius.md,
                  borderWidth: 1,
                  borderColor: active ? theme.colors.primary : theme.colors.border,
                  backgroundColor: active ? theme.colors.primarySoft : "transparent",
                  color: theme.colors.text,
                }}
              >
                {brand.name}
              </Text>
            );
          })}
        </View>
      </View>

      <Controller
        control={control}
        name="code"
        render={({ field: { onChange, value } }) => (
          <Input label="Custom code (optional)" value={value} onChangeText={onChange} />
        )}
      />

      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <Text style={{ color: theme.colors.text }}>Featured</Text>
        <Toggle value={watch("featured")} onChange={(value) => setValue("featured", value)} />
      </View>

      <Button label="Save" onPress={handleSubmit(onSubmit)} />
    </ScrollView>
  );
};
