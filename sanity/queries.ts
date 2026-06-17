import { defineQuery } from 'groq'


export const introQuery = defineQuery(`*[_type == "intro"][0]{
  name, role, bio, email, githubUrl, linkedinUrl, personalUrl, whatsappNum
}`)

export type IntroResult = {
  name: string | null
  role: string | null
  bio: string | null
  email: string | null
  githubUrl: string | null
  linkedinUrl: string | null
  personalUrl: string | null
  whatsappNum: string | null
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


export const postsQuery = defineQuery(`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    author,
    publishedAt,
    excerpt,
    category,
    readTime,
    "mainImage": mainImage { asset, alt }
  }
`)

export type PostsResult = Array<{
  _id: string
  title: string | null
  slug: { current: string | null } | null
  author: string | null
  publishedAt: string | null
  excerpt: string | null
  category: string | null
  readTime: number | null
  mainImage: { asset: unknown; alt: string | null } | null
}>

export const postBySlugQuery = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    author,
    publishedAt,
    excerpt,
    category,
    readTime,
    body
  }
`)

export type PostBySlugResult = {
  _id: string
  title: string | null
  slug: { current: string | null } | null
  author: string | null
  publishedAt: string | null
  excerpt: string | null
  category: string | null
  readTime: number | null
  body: unknown[] | null
} | null
