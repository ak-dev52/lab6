<script setup>
import { computed } from 'vue'
import { Field, Form, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'

const schema = yup.object({
  email: yup
    .string()
    .required('Email is required')
    .email('Invalid email'),

  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Minimum 8 characters')
    .matches(/\d/, 'At least one digit')
    .matches(/[a-z]/, 'At least one lowercase letter')
    .matches(/[A-Z]/, 'At least one uppercase letter')
    .matches(/[^A-Za-z0-9]/, 'At least one special symbol'),

  agreement: yup
    .boolean()
    .oneOf([true], 'You must agree with the license agreement'),
})

const passwordChecks = computed(() => (password = '') => [
  { label: 'Length at least 8', passed: password.length >= 8 },
  { label: 'Contains digits', passed: /\d/.test(password) },
  { label: 'Contains lowercase letters', passed: /[a-z]/.test(password) },
  { label: 'Contains uppercase letters', passed: /[A-Z]/.test(password) },
  { label: 'Contains special symbols', passed: /[^A-Za-z0-9]/.test(password) },
])

const isPasswordStrong = (password = '') => {
  return (
    password.length >= 8 &&
    /\d/.test(password) &&
    /[a-z]/.test(password) &&
    /[A-Z]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  )
}

const isEmailValid = (email = '') => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function onSubmit(values, actions) {
  alert(`Registered: ${values.email}`)
  actions.resetForm()
}
</script>

<template>
  <main class="page">
    <section class="card">
      <h1>Registration form</h1>

      <Form
        v-slot="{ values }"
        :validation-schema="schema"
        :initial-values="{ email: '', password: '', agreement: false }"
        @submit="onSubmit"
      >
        <div class="layout">
          <div class="form-part">
            <div class="field-wrap">
              <label for="email">Email</label>
              <Field name="email" v-slot="{ field, meta: fieldMeta }">
                <input
                  id="email"
                  type="email"
                  v-bind="field"
                  placeholder="example@mail.com"
                  :class="{
                    valid: fieldMeta.dirty && fieldMeta.valid,
                    invalid: fieldMeta.dirty && !fieldMeta.valid,
                  }"
                />
              </Field>
              <ErrorMessage name="email" class="error" />
            </div>

            <div class="field-wrap">
              <label for="password">Password</label>
              <Field name="password" v-slot="{ field, meta: fieldMeta }">
                <input
                  id="password"
                  type="password"
                  v-bind="field"
                  placeholder="Enter password"
                  :class="{
                    valid: fieldMeta.dirty && fieldMeta.valid,
                    invalid: fieldMeta.dirty && !fieldMeta.valid,
                  }"
                />
              </Field>
              <ErrorMessage name="password" class="error" />
            </div>

            <div class="checkbox-row">
              <Field
                name="agreement"
                type="checkbox"
                :value="true"
                :unchecked-value="false"
                v-slot="{ field }"
              >
                <input
                  id="agreement"
                  type="checkbox"
                  :name="field.name"
                  :checked="field.checked"
                  @change="field.onChange"
                  @blur="field.onBlur"
                />
              </Field>
              <label for="agreement">I agree with license agreement</label>
            </div>
            <ErrorMessage name="agreement" class="error" />

            <button
              class="primary-btn"
              type="submit"
              :disabled="!(isEmailValid(values.email) && isPasswordStrong(values.password) && values.agreement === true)"
            >
              Register
            </button>
          </div>

          <div class="criteria">
            <h2>Password criteria</h2>
            <ul>
              <li
                v-for="criterion in passwordChecks(values.password)"
                :key="criterion.label"
                :class="criterion.passed ? 'ok' : 'bad'"
              >
                {{ criterion.label }}
              </li>
            </ul>
          </div>
        </div>
      </Form>
    </section>
  </main>
</template>