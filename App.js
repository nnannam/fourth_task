import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  Pressable,
  Alert,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    comment: '',
    subscribe: false,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const passwordRef = useRef(null);
  const confirmRef = useRef(null);
  const phoneRef = useRef(null);
  const commentRef = useRef(null);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\+?[0-9\-\s()]{7,20}$/;

  function validate(currentForm) {
    const e = {};

    // name
    if (!currentForm.name || currentForm.name.trim().length === 0) {
      e.name = 'Введите имя.';
    } else if (currentForm.name.trim().length < 2) {
      e.name = 'Имя должно содержать минимум 2 символа.';
    }

    // email
    if (!currentForm.email || currentForm.email.trim().length === 0) {
      e.email = 'Введите email.';
    } else if (!emailRegex.test(currentForm.email.trim())) {
      e.email = 'Некорректный email.';
    }

    // password
    if (!currentForm.password || currentForm.password.length === 0) {
      e.password = 'Введите пароль.';
    } else if (currentForm.password.length < 6) {
      e.password = 'Пароль должен быть минимум 6 символов.';
    }

    // confirm
    if (!currentForm.confirmPassword || currentForm.confirmPassword.length === 0) {
      e.confirmPassword = 'Подтвердите пароль.';
    } else if (currentForm.confirmPassword !== currentForm.password) {
      e.confirmPassword = 'Пароли не совпадают.';
    }

    // phone (optional)
    if (currentForm.phone && currentForm.phone.trim().length > 0) {
      if (!phoneRegex.test(currentForm.phone.trim())) {
        e.phone = 'Некорректный номер телефона.';
      }
    }

    // comment
    if (currentForm.comment && currentForm.comment.length > 200) {
      e.comment = 'Комментарий не должен превышать 200 символов.';
    }

    return e;
  }

  useEffect(() => {
    const e = validate(form);
    setErrors(e);
  }, [form]);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleBlur(field) {
    setTouched((p) => ({ ...p, [field]: true }));
  }

  function handleRegister() {
    const e = validate(form);
    setErrors(e);
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
      phone: true,
      comment: true,
    });

    if (Object.keys(e).length === 0) {
      Alert.alert('Успех', `Регистрация завершена для ${form.name.trim()}`);
    } else {
      const firstError = e[Object.keys(e)[0]];
      Alert.alert('Ошибки в форме', firstError || 'Проверьте введённые данные.');
    }
  }

  const commentLength = form.comment.length;
  const commentMax = 200;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.title}>Регистрация</Text>

          {/* NAME */}
          <Text style={styles.label}>Имя</Text>
          <TextInput
            style={styles.input}
            placeholder="Введите имя"
            value={form.name}
            onChangeText={(t) => handleChange('name', t)}
            onBlur={() => handleBlur('name')}
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          {errors.name && touched.name && <Text style={styles.error}>{errors.name}</Text>}

          {/* EMAIL */}
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="example@mail.com"
            value={form.email}
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={(t) => handleChange('email', t)}
            onBlur={() => handleBlur('email')}
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          {errors.email && touched.email && <Text style={styles.error}>{errors.email}</Text>}

          {/* PASSWORD */}
          <Text style={styles.label}>Пароль</Text>
          <TextInput
            ref={passwordRef}
            style={styles.input}
            placeholder="Пароль"
            secureTextEntry={true}
            value={form.password}
            onChangeText={(t) => handleChange('password', t)}
            onBlur={() => handleBlur('password')}
            returnKeyType="next"
            onSubmitEditing={() => confirmRef.current?.focus()}
          />
          {errors.password && touched.password && <Text style={styles.error}>{errors.password}</Text>}

          {/* CONFIRM PASSWORD */}
          <Text style={styles.label}>Подтвердите пароль</Text>
          <TextInput
            ref={confirmRef}
            style={styles.input}
            placeholder="Повторите пароль"
            secureTextEntry={true}
            value={form.confirmPassword}
            onChangeText={(t) => handleChange('confirmPassword', t)}
            onBlur={() => handleBlur('confirmPassword')}
            returnKeyType="next"
            onSubmitEditing={() => phoneRef.current?.focus()}
          />
          {errors.confirmPassword && touched.confirmPassword && (
            <Text style={styles.error}>{errors.confirmPassword}</Text>
          )}

          {/* PHONE (optional) */}
          <Text style={styles.label}>Телефон (необязательно)</Text>
          <TextInput
            ref={phoneRef}
            style={styles.input}
            placeholder="+7 900 000-00-00"
            keyboardType="phone-pad"
            value={form.phone}
            onChangeText={(t) => handleChange('phone', t)}
            onBlur={() => handleBlur('phone')}
            returnKeyType="next"
            onSubmitEditing={() => commentRef.current?.focus()}
          />
          {errors.phone && touched.phone && <Text style={styles.error}>{errors.phone}</Text>}

          {/* COMMENT */}
          <Text style={styles.label}>Комментарий</Text>
          <TextInput
            ref={commentRef}
            style={[styles.input, styles.textarea]}
            placeholder="Расскажите о себе (макс. 200 символов)"
            multiline={true}
            numberOfLines={4}
            maxLength={commentMax}
            value={form.comment}
            onChangeText={(t) => handleChange('comment', t)}
            onBlur={() => handleBlur('comment')}
          />
          <View style={styles.rowBetween}>
            {errors.comment && touched.comment ? (
              <Text style={styles.error}>{errors.comment}</Text>
            ) : (
              <Text style={styles.hint}>Макс {commentMax} символов</Text>
            )}
            <Text style={styles.hint}>{commentLength}/{commentMax}</Text>
          </View>

          {/* SWITCH */}
          <View style={styles.switchRow}>
            <Text style={styles.label}>Подписаться на рассылку</Text>
            <Switch
              value={form.subscribe}
              onValueChange={(v) => handleChange('subscribe', v)}
            />
          </View>

          {/* REGISTER BUTTON */}
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed ? styles.buttonPressed : null,
            ]}
            onPress={handleRegister}
          >
            <Text style={styles.buttonText}>Зарегистрироваться</Text>
          </Pressable>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7dcf4ff',
  },
  scroll: {
    padding: 20,
    alignItems: 'center',
    paddingTop: 80,
  },
  card: {
    width: '100%',
    maxWidth: 800,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginTop: 10,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  textarea: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  error: {
    color: '#b91c1c',
    marginTop: 6,
  },
  hint: {
    color: '#6b7280',
    fontSize: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  button: {
    marginTop: 18,
    backgroundColor: '#e43eb2ff',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.995 }],
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
