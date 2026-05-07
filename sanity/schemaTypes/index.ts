import { type SchemaTypeDefinition } from 'sanity'
import { introSchema } from '../schemas/intro'
import { experienceSchema } from '../schemas/experience'
import { projectSchema } from '../schemas/project'
import { skillSchema } from '../schemas/skill'
import { postSchema } from '../schemas/blog'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [introSchema, experienceSchema, projectSchema, skillSchema, postSchema],
}
