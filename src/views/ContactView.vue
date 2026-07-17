<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
  consent: false,
})

const errors = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
  consent: '',
})

const isSubmitted = ref(false)

function clearErrors() {
  errors.name = ''
  errors.email = ''
  errors.subject = ''
  errors.message = ''
  errors.consent = ''
}

function validateForm() {
  clearErrors()

  let isValid = true

  if (form.name.trim().length < 2) {
    errors.name = 'Please enter your name.'
    isValid = false
  }

  if (!form.email.includes('@')) {
    errors.email = 'Please enter a valid email address.'
    isValid = false
  }

  if (!form.subject) {
    errors.subject = 'Please select a subject.'
    isValid = false
  }

  if (form.message.trim().length < 10) {
    errors.message = 'Your message must contain at least 10 characters.'
    isValid = false
  }

  if (!form.consent) {
    errors.consent = 'Please confirm that we may respond to your enquiry.'
    isValid = false
  }

  return isValid
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.subject = ''
  form.message = ''
  form.consent = false
}

function submitForm() {
  isSubmitted.value = false

  if (!validateForm()) {
    return
  }

  isSubmitted.value = true
  resetForm()
}
</script>

<template>
  <main class="contact-page">
    <section class="contact-hero">
      <div>
        <p class="eyebrow">Contact Aquarium World</p>

        <h1>Start a conversation with our team.</h1>

        <p class="hero-description">
          Ask us about aquarium zones, accessibility, facilities, educational experiences or
          conservation work.
        </p>
      </div>

      <aside class="hours-card">
        <span class="status-dot"></span>

        <div>
          <small>Open every day</small>
          <strong>09:00 – 18:00</strong>
        </div>
      </aside>
    </section>

    <section class="contact-layout">
      <div class="contact-information">
        <p class="section-label">Visitor enquiries</p>

        <h2>How can we help?</h2>

        <p class="information-description">
          Complete the form and tell us what you would like to know. Please include enough detail
          for our team to provide a useful response.
        </p>

        <div class="information-card">
          <span>Opening hours</span>
          <strong>Every day, 09:00–18:00</strong>
        </div>

        <div class="information-card">
          <span>General enquiries</span>
          <strong>hello@aquariumworld.com</strong>
        </div>

        <div class="information-card">
          <span>Location</span>
          <strong>Ocean Way, Sydney</strong>
        </div>

        <p class="demo-note">
          The contact details currently use demonstration information for this student project.
        </p>
      </div>

      <div class="form-wrapper">
        <div v-if="isSubmitted" class="success-message" role="status">
          <span aria-hidden="true">✓</span>

          <div>
            <strong>Thank you for your message.</strong>
            <p>Your enquiry has been recorded successfully.</p>
          </div>
        </div>

        <form novalidate @submit.prevent="submitForm">
          <div class="field-row">
            <div class="form-field">
              <label for="name">Your name</label>

              <input
                id="name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                placeholder="Enter your name"
                :aria-invalid="Boolean(errors.name)"
                aria-describedby="name-error"
              />

              <p v-if="errors.name" id="name-error" class="error-message">
                {{ errors.name }}
              </p>
            </div>

            <div class="form-field">
              <label for="email">Email address</label>

              <input
                id="email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder="name@example.com"
                :aria-invalid="Boolean(errors.email)"
                aria-describedby="email-error"
              />

              <p v-if="errors.email" id="email-error" class="error-message">
                {{ errors.email }}
              </p>
            </div>
          </div>

          <div class="form-field">
            <label for="subject">What is your question about?</label>

            <select
              id="subject"
              v-model="form.subject"
              :aria-invalid="Boolean(errors.subject)"
              aria-describedby="subject-error"
            >
              <option value="" disabled>Select a subject</option>
              <option value="zones">Aquarium zones</option>
              <option value="accessibility">Accessibility</option>
              <option value="facilities">Visitor facilities</option>
              <option value="education">Education and experiences</option>
              <option value="conservation">Conservation work</option>
              <option value="other">Something else</option>
            </select>

            <p v-if="errors.subject" id="subject-error" class="error-message">
              {{ errors.subject }}
            </p>
          </div>

          <div class="form-field">
            <label for="message">Your message</label>

            <textarea
              id="message"
              v-model="form.message"
              rows="7"
              placeholder="How can our team help?"
              :aria-invalid="Boolean(errors.message)"
              aria-describedby="message-help message-error"
            ></textarea>

            <div class="message-details">
              <span id="message-help">Minimum 10 characters</span>
              <span>{{ form.message.length }} characters</span>
            </div>

            <p v-if="errors.message" id="message-error" class="error-message">
              {{ errors.message }}
            </p>
          </div>

          <div class="checkbox-field">
            <input
              id="consent"
              v-model="form.consent"
              type="checkbox"
              aria-describedby="consent-error"
            />

            <label for="consent">
              I confirm that Aquarium World may use these details to respond to my enquiry.
            </label>
          </div>

          <p v-if="errors.consent" id="consent-error" class="error-message consent-error">
            {{ errors.consent }}
          </p>

          <button type="submit">
            Send message
            <span aria-hidden="true">→</span>
          </button>
        </form>
      </div>
    </section>
  </main>
</template>

<style scoped>
.contact-page {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding-bottom: 120px;
}

.contact-hero {
  min-height: 480px;
  padding: 110px 0 75px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 70px;
  border-bottom: 1px solid var(--color-border);
}

.contact-hero > div:first-child {
  max-width: 820px;
}

.eyebrow,
.section-label {
  margin: 0 0 18px;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: white;
  font-size: clamp(55px, 7vw, 96px);
  font-weight: 500;
  line-height: 0.96;
  letter-spacing: -0.055em;
}

.hero-description {
  max-width: 700px;
  margin: 30px 0 0;
  color: var(--color-muted);
  font-size: 18px;
  line-height: 1.75;
}

.hours-card {
  flex-shrink: 0;
  padding: 17px 20px;
  display: flex;
  align-items: center;
  gap: 13px;
  border: 1px solid rgba(133, 242, 208, 0.22);
  border-radius: 15px;
  background: rgba(133, 242, 208, 0.06);
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-mint);
  box-shadow: 0 0 15px rgba(133, 242, 208, 0.8);
}

.hours-card div {
  display: flex;
  flex-direction: column;
}

.hours-card small {
  color: var(--color-muted);
  font-size: 11px;
}

.hours-card strong {
  margin-top: 3px;
  color: var(--color-mint);
  font-size: 14px;
}

.contact-layout {
  padding-top: 90px;
  display: grid;
  grid-template-columns: 0.75fr 1.25fr;
  align-items: start;
  gap: 90px;
}

.contact-information {
  position: sticky;
  top: 120px;
}

.contact-information h2 {
  margin: 0;
  color: white;
  font-size: clamp(40px, 5vw, 62px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.045em;
}

.information-description {
  margin: 25px 0 32px;
  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.75;
}

.information-card {
  padding: 18px 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-top: 1px solid var(--color-border);
}

.information-card span {
  color: var(--color-muted);
  font-size: 12px;
}

.information-card strong {
  color: white;
  font-size: 15px;
  font-weight: 500;
}

.demo-note {
  margin: 22px 0 0;
  color: var(--color-muted);
  font-size: 12px;
  line-height: 1.6;
}

.form-wrapper {
  padding: 40px;
  border: 1px solid var(--color-border);
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.04);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.2);
}

.success-message {
  margin-bottom: 30px;
  padding: 18px;
  display: flex;
  align-items: center;
  gap: 14px;
  border: 1px solid rgba(133, 242, 208, 0.28);
  border-radius: 14px;
  background: rgba(133, 242, 208, 0.08);
}

.success-message > span {
  width: 35px;
  height: 35px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: #032535;
  background: var(--color-mint);
}

.success-message strong {
  color: white;
}

.success-message p {
  margin: 4px 0 0;
  color: var(--color-muted);
  font-size: 13px;
}

form {
  display: grid;
  gap: 25px;
}

.field-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.form-field {
  display: flex;
  flex-direction: column;
}

.form-field label {
  margin-bottom: 9px;
  color: white;
  font-size: 13px;
}

input,
select,
textarea {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  outline: none;
  color: white;
  background: rgba(2, 21, 33, 0.72);
  transition:
    border-color 180ms ease,
    box-shadow 180ms ease;
}

input,
select {
  min-height: 52px;
  padding: 0 15px;
}

textarea {
  padding: 15px;
  resize: vertical;
}

input::placeholder,
textarea::placeholder {
  color: #658998;
}

select option {
  color: #102a3a;
  background: white;
}

input:focus,
select:focus,
textarea:focus {
  border-color: var(--color-cyan);
  box-shadow: 0 0 0 3px rgba(77, 217, 232, 0.12);
}

input[aria-invalid='true'],
select[aria-invalid='true'],
textarea[aria-invalid='true'] {
  border-color: #ff9c9c;
}

.message-details {
  margin-top: 8px;
  display: flex;
  justify-content: space-between;
  gap: 15px;
  color: var(--color-muted);
  font-size: 11px;
}

.error-message {
  margin: 8px 0 0;
  color: #ffb2b2;
  font-size: 12px;
}

.checkbox-field {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.checkbox-field input {
  width: 18px;
  height: 18px;
  min-height: auto;
  margin-top: 2px;
  accent-color: var(--color-cyan);
}

.checkbox-field label {
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.6;
}

.consent-error {
  margin-top: -16px;
}

button {
  width: fit-content;
  min-height: 54px;
  padding: 0 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  border: 0;
  border-radius: 13px;
  color: #032535;
  background: linear-gradient(135deg, var(--color-cyan), var(--color-mint));
  font-weight: 600;
  cursor: pointer;
  transition: transform 180ms ease;
}

button:hover {
  transform: translateY(-3px);
}

@media (max-width: 850px) {
  .contact-hero {
    min-height: auto;
    flex-direction: column;
    align-items: flex-start;
  }

  .contact-layout {
    grid-template-columns: 1fr;
    gap: 55px;
  }

  .contact-information {
    position: static;
  }
}

@media (max-width: 600px) {
  .contact-page {
    width: min(100% - 32px, 1180px);
    padding-bottom: 80px;
  }

  .contact-hero {
    padding-top: 70px;
  }

  h1 {
    font-size: 52px;
  }

  .contact-layout {
    padding-top: 60px;
  }

  .form-wrapper {
    padding: 25px 18px;
    border-radius: 18px;
  }

  .field-row {
    grid-template-columns: 1fr;
  }

  button {
    width: 100%;
  }
}
</style>
