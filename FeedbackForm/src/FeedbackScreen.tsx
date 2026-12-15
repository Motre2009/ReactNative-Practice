import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  feedbackSchema,
  FeedbackFormData,
  FeedbackFormInput,
} from './feedbackSchema';
import { InputField } from './InputField';
import { RatingSelector } from './RatingSelector';

export default function FeedbackScreen() {
  const insets = useSafeAreaInsets();
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<FeedbackFormInput, unknown, FeedbackFormData>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      name: '',
      email: '',
      rating: 5,
      comment: '',
      isAnonymous: false,
    },
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const onSubmit = (data: FeedbackFormData) => {
    Alert.alert(
      'Дякуємо за відгук!',
      `Ім'я: ${data.isAnonymous ? 'Анонім' : data.name}\nEmail: ${data.email}\nОцінка: ${data.rating} ★\nКоментар: ${data.comment}`,
      [{ text: 'Чудово', onPress: () => reset() }]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 32 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Залишити відгук</Text>
        <Text style={styles.subtitle}>
          Поділіться вашими враженнями від сервісу
        </Text>

        <Controller
          control={control}
          name="name"
          render={({
            field: { onChange, onBlur, value },
            fieldState: { error },
          }) => (
            <InputField
              label="Ваше ім'я"
              placeholder="Олександр Коваленко"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={error?.message}
              onClear={() => onChange('')}
              returnKeyType="next"
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({
            field: { onChange, onBlur, value },
            fieldState: { error },
          }) => (
            <InputField
              label="Електронна пошта"
              placeholder="example@domain.com"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={error?.message}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              onClear={() => onChange('')}
              returnKeyType="next"
            />
          )}
        />

        <View style={styles.field}>
          <Text style={styles.label}>Оцінка</Text>
          <Controller
            control={control}
            name="rating"
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <>
                <RatingSelector value={value} onChange={onChange} />
                {error ? (
                  <Text style={styles.errorText}>{error.message}</Text>
                ) : null}
              </>
            )}
          />
        </View>

        <Controller
          control={control}
          name="comment"
          render={({
            field: { onChange, onBlur, value },
            fieldState: { error },
          }) => (
            <InputField
              label="Текст відгуку"
              placeholder="Розкажіть, що вам сподобалось або що можна покращити"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={error?.message}
              onClear={() => onChange('')}
              multiline={true}
              numberOfLines={4}
              textAlignVertical="top"
              style={styles.commentInput}
            />
          )}
        />

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Анонімний відгук</Text>
          <Controller
            control={control}
            name="isAnonymous"
            render={({ field: { onChange, value } }) => (
              <Switch
                value={value}
                onValueChange={onChange}
                trackColor={{ false: '#D1D5DB', true: '#93C5FD' }}
                thumbColor={value ? '#2563EB' : '#F9FAFB'}
              />
            )}
          />
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.submitButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => handleSubmit(onSubmit)()}
          disabled={isSubmitting}
        >
          <Text style={styles.submitButtonText}>Надіслати відгук</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 24,
    fontSize: 15,
    color: '#6B7280',
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 6,
  },
  errorText: {
    marginTop: 4,
    fontSize: 13,
    color: '#EF4444',
  },
  commentInput: {
    minHeight: 110,
    paddingTop: 12,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 24,
  },
  switchLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  submitButton: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: '#1D4ED8',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
