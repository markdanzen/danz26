import { defineField, defineType } from 'sanity'

export const introSchema = defineType({
  name: 'intro',
  title: 'Intro',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string' }),
    defineField({ name: 'role', title: 'Role', type: 'string' }),
    defineField({ name: 'bio', title: 'Bio', type: 'text', rows: 3 }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'githubUrl', title: 'GitHub URL', type: 'url' }),
    defineField({ name: 'linkedinUrl', title: 'LinkedIn URL', type: 'url' }),
    defineField({ name: 'personalUrl', title: 'Personal URL', type: 'url' }),
    defineField({ name: 'whatsappNum', title: 'WhatsApp Number', type: 'string' }),
  ],
})
