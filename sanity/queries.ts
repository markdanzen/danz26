import { defineQuery } from 'groq'

export const introQuery = defineQuery(`*[_type == "intro"][0]{
  name, role, bio, email, githubUrl, linkedinUrl, personalUrl
}`)

export type IntroResult = {
  name: string | null
  role: string | null
  bio: string | null
  email: string | null
  githubUrl: string | null
  linkedinUrl: string | null
  personalUrl: string | null
} | null

export const experiencesQuery = defineQuery(`*[_type == "experience"] | order(order asc){
  _id, company, role, period, description
}`)

export type ExperiencesResult = Array<{
  _id: string
  company: string | null
  role: string | null
  period: string | null
  description: string | null
}>

export const projectsQuery = defineQuery(`*[_type == "project"] | order(order asc){
  _id, name, description, tags, url
}`)

export type ProjectsResult = Array<{
  _id: string
  name: string | null
  description: string | null
  tags: string[] | null
  url: string | null
}>

export const skillsQuery = defineQuery(`*[_type == "skill"] | order(order asc){
  _id, name
}`)

export type SkillsResult = Array<{
  _id: string
  name: string | null
}>
