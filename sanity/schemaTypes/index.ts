import { type SchemaTypeDefinition } from 'sanity'
import { introSchema } from '../schemas/intro'
import { experienceSchema } from '../schemas/experience'
import { projectSchema } from '../schemas/project'
import { skillSchema } from '../schemas/skill'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [introSchema, experienceSchema, projectSchema, skillSchema],
}
