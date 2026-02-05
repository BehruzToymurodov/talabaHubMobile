import React, { useEffect } from "react";
import { ScrollView, Text, View } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { admin, brands } from "../../api";
import { useTheme } from "../../app/ThemeProvider";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { categories, cities } from "../../data/seed";

const schema = z.object({
  name: z.string().min(2),
  description: z.string().min(5),
  category: z.enum(categories),
  city: z.enum(cities),
  website: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export const AdminBrandFormScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const route = useRoute<any>();
  const id = route.params?.id as string | undefined;
  const queryClient = useQueryClient();

  const { data: brand } = useQuery({
    queryKey: ["brand", id],
    queryFn: () => brands.getBrandById(id!),
    enabled: !!id,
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
      name: "",
      description: "",
      category: "Food",
      city: "Tashkent",
      website: "",
    },
  });

  useEffect(() => {
    if (!brand) return;
    setValue("name", brand.name);
    setValue("description", brand.description);
    setValue("category", brand.category);
    setValue("city", brand.city);
    setValue("website", brand.website ?? "");
  }, [brand, setValue]);

  const onSubmit = async (values: FormData) => {
    if (id) {
      await admin.updateBrand({ id, ...values });
    } else {
      await admin.createBrand(values);
    }
    queryClient.invalidateQueries({ queryKey: ["brands"] });
    navigation.goBack();
  };

  const selectedCategory = watch("category");
  const selectedCity = watch("city");

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }} contentContainerStyle={{ padding: theme.spacing.lg, gap: theme.spacing.md }}>
      <Text style={[theme.typography.title, { color: theme.colors.text }]}>{id ? "Edit brand" : "Create brand"}</Text>

      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, value } }) => (
          <Input label="Brand name" value={value} onChangeText={onChange} error={errors.name?.message} />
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

      <Controller
        control={control}
        name="website"
        render={({ field: { onChange, value } }) => (
          <Input label="Website" value={value} onChangeText={onChange} />
        )}
      />

      <Button label="Save" onPress={handleSubmit(onSubmit)} />
    </ScrollView>
  );
};
