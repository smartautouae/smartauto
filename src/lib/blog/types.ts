export type PostStatus = 'draft' | 'published'

export type Post = {
  id:                string
  title:             string
  slug:              string
  meta_description:  string | null
  seo_title:         string | null
  faq_jsonld:        string | null
  cover_image_url:   string | null
  cover_alt:         string | null
  body:              string
  status:            PostStatus
  published_at:      string | null
  created_at:        string
  updated_at:        string
}

export type PostInput = {
  title:             string
  slug:              string
  meta_description:  string | null
  seo_title:         string | null
  faq_jsonld:        string | null
  cover_image_url:   string | null
  cover_alt:         string | null
  body:              string
  status:            PostStatus
  published_at:      string | null
}
