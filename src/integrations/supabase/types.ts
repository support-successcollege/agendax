export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      ai_advice: {
        Row: {
          content: string
          created_at: string
          id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      article_comments: {
        Row: {
          approved_at: string | null
          article_id: string
          author_email: string | null
          author_name: string
          content: string
          created_at: string
          id: string
          is_approved: boolean
        }
        Insert: {
          approved_at?: string | null
          article_id: string
          author_email?: string | null
          author_name: string
          content: string
          created_at?: string
          id?: string
          is_approved?: boolean
        }
        Update: {
          approved_at?: string | null
          article_id?: string
          author_email?: string | null
          author_name?: string
          content?: string
          created_at?: string
          id?: string
          is_approved?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "article_comments_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      article_reactions: {
        Row: {
          article_id: string
          created_at: string
          id: string
          reaction_type: string
          session_id: string
        }
        Insert: {
          article_id: string
          created_at?: string
          id?: string
          reaction_type: string
          session_id: string
        }
        Update: {
          article_id?: string
          created_at?: string
          id?: string
          reaction_type?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_reactions_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      articles: {
        Row: {
          author: string
          author_slug: string | null
          category: string
          category_slug: string
          content: string
          content_updated_at: string | null
          created_at: string
          date: string
          excerpt: string
          id: string
          image_url: string
          is_breaking: boolean | null
          is_draft: boolean
          is_featured: boolean | null
          published_at: string | null
          quality_checked_at: string | null
          quality_issues: Json
          quality_score: number | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          author?: string
          author_slug?: string | null
          category: string
          category_slug: string
          content: string
          content_updated_at?: string | null
          created_at?: string
          date?: string
          excerpt: string
          id?: string
          image_url: string
          is_breaking?: boolean | null
          is_draft?: boolean
          is_featured?: boolean | null
          published_at?: string | null
          quality_checked_at?: string | null
          quality_issues?: Json
          quality_score?: number | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author?: string
          author_slug?: string | null
          category?: string
          category_slug?: string
          content?: string
          content_updated_at?: string | null
          created_at?: string
          date?: string
          excerpt?: string
          id?: string
          image_url?: string
          is_breaking?: boolean | null
          is_draft?: boolean
          is_featured?: boolean | null
          published_at?: string | null
          quality_checked_at?: string | null
          quality_issues?: Json
          quality_score?: number | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "articles_author_slug_fkey"
            columns: ["author_slug"]
            isOneToOne: false
            referencedRelation: "authors"
            referencedColumns: ["slug"]
          },
        ]
      }
      articles_backup_20260818: {
        Row: {
          author: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          scheduled_at: string | null
          slug: string | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          scheduled_at?: string | null
          slug?: string | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          scheduled_at?: string | null
          slug?: string | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260902: {
        Row: {
          author: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260902_0630: {
        Row: {
          author: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260902_2246: {
        Row: {
          author: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260903: {
        Row: {
          author: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260903_2240_postrun: {
        Row: {
          author: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260904: {
        Row: {
          author: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260905: {
        Row: {
          author: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260906: {
        Row: {
          author: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260906_2130: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260906_2226: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260907: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260907_run2: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260908: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260908_2235_postrun: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260909: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260910: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260910_2230: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260910_run2: {
        Row: {
          author: string
          author_slug: string | null
          category: string
          category_slug: string
          content: string
          content_updated_at: string | null
          created_at: string
          date: string
          excerpt: string
          id: string
          image_url: string
          is_breaking: boolean | null
          is_draft: boolean
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          author: string
          author_slug?: string | null
          category: string
          category_slug: string
          content: string
          content_updated_at?: string | null
          created_at: string
          date: string
          excerpt: string
          id: string
          image_url: string
          is_breaking?: boolean | null
          is_draft: boolean
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title: string
          updated_at: string
        }
        Update: {
          author?: string
          author_slug?: string | null
          category?: string
          category_slug?: string
          content?: string
          content_updated_at?: string | null
          created_at?: string
          date?: string
          excerpt?: string
          id?: string
          image_url?: string
          is_breaking?: boolean | null
          is_draft?: boolean
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      articles_backup_20260911: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260911_1925: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260911_2230: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260911_run2: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260912: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260912_0730: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260912_1240_run: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260912_1325: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260912_2129: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260912_2230: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260913: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260913_0630_run: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260913_2030_run: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260913b: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260914: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260914_0430: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260914_0526: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260914_0730: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260914_0830_postrun: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260914_1325: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260914_2325: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260915: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260915_0430: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260915_2330_postrun: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260916: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260916_0126: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260916_2130_run: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260916_2226: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260916_full: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260916_post: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260916_r2: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260916_run2: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260917: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_backup_20260917_r2: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          quality_checked_at: string | null
          quality_issues: Json | null
          quality_score: number | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          quality_checked_at?: string | null
          quality_issues?: Json | null
          quality_score?: number | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          quality_checked_at?: string | null
          quality_issues?: Json | null
          quality_score?: number | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_deleted_20260903: {
        Row: {
          author: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          created_at: string | null
          date: string | null
          delete_reason: string | null
          deleted_at: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          delete_reason?: string | null
          deleted_at?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          delete_reason?: string | null
          deleted_at?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_deleted_20260909: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_edit_log: {
        Row: {
          field: string | null
          id: string | null
          note: string | null
          old_value: string | null
          run_at: string | null
        }
        Insert: {
          field?: string | null
          id?: string | null
          note?: string | null
          old_value?: string | null
          run_at?: string | null
        }
        Update: {
          field?: string | null
          id?: string | null
          note?: string | null
          old_value?: string | null
          run_at?: string | null
        }
        Relationships: []
      }
      articles_preedit_20260914_altman: {
        Row: {
          author: string | null
          author_slug: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          content_updated_at: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          author_slug?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          content_updated_at?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      articles_preimage_8f361c1f: {
        Row: {
          content: string | null
          excerpt: string | null
          id: string | null
          title: string | null
        }
        Insert: {
          content?: string | null
          excerpt?: string | null
          id?: string | null
          title?: string | null
        }
        Update: {
          content?: string | null
          excerpt?: string | null
          id?: string | null
          title?: string | null
        }
        Relationships: []
      }
      articles_recovery_20260903: {
        Row: {
          content: string | null
          excerpt: string | null
          id: string | null
          note: string | null
          saved_at: string | null
          title: string | null
        }
        Insert: {
          content?: string | null
          excerpt?: string | null
          id?: string | null
          note?: string | null
          saved_at?: string | null
          title?: string | null
        }
        Update: {
          content?: string | null
          excerpt?: string | null
          id?: string | null
          note?: string | null
          saved_at?: string | null
          title?: string | null
        }
        Relationships: []
      }
      articles_rejected_20260831: {
        Row: {
          author: string | null
          category: string | null
          category_slug: string | null
          content: string | null
          created_at: string | null
          date: string | null
          excerpt: string | null
          id: string | null
          image_url: string | null
          is_breaking: boolean | null
          is_draft: boolean | null
          is_featured: boolean | null
          published_at: string | null
          review_note: string | null
          review_score: number | null
          scheduled_at: string | null
          slug: string | null
          source_links: Json | null
          source_name: string | null
          source_published_at: string | null
          source_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string | null
          category_slug?: string | null
          content?: string | null
          created_at?: string | null
          date?: string | null
          excerpt?: string | null
          id?: string | null
          image_url?: string | null
          is_breaking?: boolean | null
          is_draft?: boolean | null
          is_featured?: boolean | null
          published_at?: string | null
          review_note?: string | null
          review_score?: number | null
          scheduled_at?: string | null
          slug?: string | null
          source_links?: Json | null
          source_name?: string | null
          source_published_at?: string | null
          source_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      authors: {
        Row: {
          avatar_url: string | null
          beat: string | null
          bio: string
          category_slugs: string[]
          created_at: string
          is_active: boolean
          kind: string
          method: string
          model_note: string
          name: string
          role: string
          slug: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          beat?: string | null
          bio?: string
          category_slugs?: string[]
          created_at?: string
          is_active?: boolean
          kind?: string
          method?: string
          model_note?: string
          name: string
          role: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          beat?: string | null
          bio?: string
          category_slugs?: string[]
          created_at?: string
          is_active?: boolean
          kind?: string
          method?: string
          model_note?: string
          name?: string
          role?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          display_order: number | null
          id: string
          is_active: boolean | null
          name: string
          slug: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      course_coupons: {
        Row: {
          code: string
          course_id: string
          created_at: string
          discount_percent: number
          expires_at: string | null
          grants_free_access: boolean
          id: string
          is_active: boolean
          max_uses: number | null
          updated_at: string
          uses_count: number
        }
        Insert: {
          code: string
          course_id: string
          created_at?: string
          discount_percent?: number
          expires_at?: string | null
          grants_free_access?: boolean
          id?: string
          is_active?: boolean
          max_uses?: number | null
          updated_at?: string
          uses_count?: number
        }
        Update: {
          code?: string
          course_id?: string
          created_at?: string
          discount_percent?: number
          expires_at?: string | null
          grants_free_access?: boolean
          id?: string
          is_active?: boolean
          max_uses?: number | null
          updated_at?: string
          uses_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "course_coupons_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_enrollments: {
        Row: {
          coupon_code: string | null
          course_id: string
          discount_percent: number | null
          email: string
          enrolled_at: string
          full_name: string
          id: string
          notes: string | null
          paid_amount: number | null
          paid_at: string | null
          paid_currency: string | null
          payment_status: string
          paypal_order_id: string | null
          phone: string | null
          user_id: string | null
        }
        Insert: {
          coupon_code?: string | null
          course_id: string
          discount_percent?: number | null
          email: string
          enrolled_at?: string
          full_name: string
          id?: string
          notes?: string | null
          paid_amount?: number | null
          paid_at?: string | null
          paid_currency?: string | null
          payment_status?: string
          paypal_order_id?: string | null
          phone?: string | null
          user_id?: string | null
        }
        Update: {
          coupon_code?: string | null
          course_id?: string
          discount_percent?: number | null
          email?: string
          enrolled_at?: string
          full_name?: string
          id?: string
          notes?: string | null
          paid_amount?: number | null
          paid_at?: string | null
          paid_currency?: string | null
          payment_status?: string
          paypal_order_id?: string | null
          phone?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_lessons: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          display_order: number | null
          duration_minutes: number | null
          id: string
          is_free: boolean
          module_id: string
          presentation_url: string | null
          title: string
          video_file_url: string | null
          video_url: string | null
        }
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          display_order?: number | null
          duration_minutes?: number | null
          id?: string
          is_free?: boolean
          module_id: string
          presentation_url?: string | null
          title: string
          video_file_url?: string | null
          video_url?: string | null
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          display_order?: number | null
          duration_minutes?: number | null
          id?: string
          is_free?: boolean
          module_id?: string
          presentation_url?: string | null
          title?: string
          video_file_url?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_lessons_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      course_modules: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          display_order: number | null
          id: string
          title: string
        }
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          title: string
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          category: string | null
          cover_image_url: string | null
          created_at: string
          currency: string
          description: string | null
          display_order: number | null
          duration_hours: number | null
          id: string
          instructor_bio: string | null
          instructor_name: string | null
          is_published: boolean
          level: string | null
          original_price: number | null
          price: number
          short_description: string | null
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          cover_image_url?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          display_order?: number | null
          duration_hours?: number | null
          id?: string
          instructor_bio?: string | null
          instructor_name?: string | null
          is_published?: boolean
          level?: string | null
          original_price?: number | null
          price?: number
          short_description?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          cover_image_url?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          display_order?: number | null
          duration_hours?: number | null
          id?: string
          instructor_bio?: string | null
          instructor_name?: string | null
          is_published?: boolean
          level?: string | null
          original_price?: number | null
          price?: number
          short_description?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      daily_briefs: {
        Row: {
          brief_date: string
          created_at: string
          items: Json
        }
        Insert: {
          brief_date: string
          created_at?: string
          items?: Json
        }
        Update: {
          brief_date?: string
          created_at?: string
          items?: Json
        }
        Relationships: []
      }
      editors_picks: {
        Row: {
          article_id: string
          created_at: string
          id: string
          note: string | null
          pick_date: string
          rank: number
        }
        Insert: {
          article_id: string
          created_at?: string
          id?: string
          note?: string | null
          pick_date?: string
          rank: number
        }
        Update: {
          article_id?: string
          created_at?: string
          id?: string
          note?: string | null
          pick_date?: string
          rank?: number
        }
        Relationships: [
          {
            foreignKeyName: "editors_picks_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      event_registrations: {
        Row: {
          attendance_status: string
          email: string
          event_id: string
          full_name: string
          id: string
          phone: string | null
          registered_at: string
          user_id: string | null
        }
        Insert: {
          attendance_status?: string
          email: string
          event_id: string
          full_name: string
          id?: string
          phone?: string | null
          registered_at?: string
          user_id?: string | null
        }
        Update: {
          attendance_status?: string
          email?: string
          event_id?: string
          full_name?: string
          id?: string
          phone?: string | null
          registered_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_registrations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          cover_image_url: string | null
          created_at: string
          description: string | null
          duration_minutes: number | null
          event_date: string
          event_time: string | null
          id: string
          is_published: boolean
          location: string | null
          location_type: string
          max_attendees: number | null
          price: number
          registration_deadline: string | null
          slug: string
          speaker_bio: string | null
          speaker_name: string | null
          title: string
          updated_at: string
        }
        Insert: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          event_date: string
          event_time?: string | null
          id?: string
          is_published?: boolean
          location?: string | null
          location_type?: string
          max_attendees?: number | null
          price?: number
          registration_deadline?: string | null
          slug: string
          speaker_bio?: string | null
          speaker_name?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          event_date?: string
          event_time?: string | null
          id?: string
          is_published?: boolean
          location?: string | null
          location_type?: string
          max_attendees?: number | null
          price?: number
          registration_deadline?: string | null
          slug?: string
          speaker_bio?: string | null
          speaker_name?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      featured_log: {
        Row: {
          article_id: string
          featured_at: string
          id: number
          picked_by: string
        }
        Insert: {
          article_id: string
          featured_at?: string
          id?: never
          picked_by?: string
        }
        Update: {
          article_id?: string
          featured_at?: string
          id?: never
          picked_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "featured_log_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      funding_deals: {
        Row: {
          amount_label: string | null
          announced_on: string
          article_id: string | null
          company: string
          created_at: string
          id: string
          investors: string | null
          kind: string
          round: string | null
        }
        Insert: {
          amount_label?: string | null
          announced_on?: string
          article_id?: string | null
          company: string
          created_at?: string
          id?: string
          investors?: string | null
          kind: string
          round?: string | null
        }
        Update: {
          amount_label?: string | null
          announced_on?: string
          article_id?: string | null
          company?: string
          created_at?: string
          id?: string
          investors?: string | null
          kind?: string
          round?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "funding_deals_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      hero_rotation: {
        Row: {
          article_id: string
          picked_at: string
          rank: number
        }
        Insert: {
          article_id: string
          picked_at?: string
          rank: number
        }
        Update: {
          article_id?: string
          picked_at?: string
          rank?: number
        }
        Relationships: [
          {
            foreignKeyName: "hero_rotation_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: true
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      industry_events: {
        Row: {
          created_at: string
          event_date: string
          id: string
          is_active: boolean
          location: string | null
          organizer: string | null
          source: string
          time_label: string | null
          title: string
          updated_at: string
          url: string | null
        }
        Insert: {
          created_at?: string
          event_date: string
          id?: string
          is_active?: boolean
          location?: string | null
          organizer?: string | null
          source: string
          time_label?: string | null
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          created_at?: string
          event_date?: string
          id?: string
          is_active?: boolean
          location?: string | null
          organizer?: string | null
          source?: string
          time_label?: string | null
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      ingest_config: {
        Row: {
          daily_target: number
          id: boolean
          lookback_hours: number
          max_story_age_hours: number
          queue_buffer: number
          schedule_horizon_hours: number
          updated_at: string
          weekend_target: number
        }
        Insert: {
          daily_target?: number
          id?: boolean
          lookback_hours?: number
          max_story_age_hours?: number
          queue_buffer?: number
          schedule_horizon_hours?: number
          updated_at?: string
          weekend_target?: number
        }
        Update: {
          daily_target?: number
          id?: boolean
          lookback_hours?: number
          max_story_age_hours?: number
          queue_buffer?: number
          schedule_horizon_hours?: number
          updated_at?: string
          weekend_target?: number
        }
        Relationships: []
      }
      ingest_items: {
        Row: {
          angle: string | null
          article_id: string | null
          attempts: number
          bucket: string | null
          category_hint: string | null
          created_at: string
          error: string | null
          id: string
          priority: number
          published_at: string | null
          source_image_url: string | null
          source_name: string
          source_published_at: string | null
          source_summary: string | null
          source_title: string
          status: string
          update_of: string | null
          updated_at: string
          url: string
          url_key: string
        }
        Insert: {
          angle?: string | null
          article_id?: string | null
          attempts?: number
          bucket?: string | null
          category_hint?: string | null
          created_at?: string
          error?: string | null
          id?: string
          priority?: number
          published_at?: string | null
          source_image_url?: string | null
          source_name: string
          source_published_at?: string | null
          source_summary?: string | null
          source_title: string
          status?: string
          update_of?: string | null
          updated_at?: string
          url: string
          url_key: string
        }
        Update: {
          angle?: string | null
          article_id?: string | null
          attempts?: number
          bucket?: string | null
          category_hint?: string | null
          created_at?: string
          error?: string | null
          id?: string
          priority?: number
          published_at?: string | null
          source_image_url?: string | null
          source_name?: string
          source_published_at?: string | null
          source_summary?: string | null
          source_title?: string
          status?: string
          update_of?: string | null
          updated_at?: string
          url?: string
          url_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "ingest_items_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ingest_items_update_of_fkey"
            columns: ["update_of"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      ingest_runs: {
        Row: {
          articles_created: number
          created_at: string
          duration_ms: number | null
          id: string
          items_new: number
          items_queued: number
          items_seen: number
          kind: string
          notes: Json
          sources_failed: number
          sources_ok: number
          trigger: string
        }
        Insert: {
          articles_created?: number
          created_at?: string
          duration_ms?: number | null
          id?: string
          items_new?: number
          items_queued?: number
          items_seen?: number
          kind: string
          notes?: Json
          sources_failed?: number
          sources_ok?: number
          trigger?: string
        }
        Update: {
          articles_created?: number
          created_at?: string
          duration_ms?: number | null
          id?: string
          items_new?: number
          items_queued?: number
          items_seen?: number
          kind?: string
          notes?: Json
          sources_failed?: number
          sources_ok?: number
          trigger?: string
        }
        Relationships: []
      }
      ingest_scan_buffer: {
        Row: {
          image_url: string | null
          item_published_at: string | null
          scanned_at: string
          source_name: string
          summary: string
          title: string
          url: string
          url_key: string
          weight: number
        }
        Insert: {
          image_url?: string | null
          item_published_at?: string | null
          scanned_at?: string
          source_name: string
          summary?: string
          title: string
          url: string
          url_key: string
          weight?: number
        }
        Update: {
          image_url?: string | null
          item_published_at?: string | null
          scanned_at?: string
          source_name?: string
          summary?: string
          title?: string
          url?: string
          url_key?: string
          weight?: number
        }
        Relationships: []
      }
      integration_secrets: {
        Row: {
          key: string
          preview: string
          updated_at: string
          updated_by: string | null
          value: string
        }
        Insert: {
          key: string
          preview?: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Update: {
          key?: string
          preview?: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      job_applications: {
        Row: {
          cover_letter: string | null
          created_at: string
          cv_url: string | null
          email: string
          full_name: string
          id: string
          job_id: string
          phone: string | null
        }
        Insert: {
          cover_letter?: string | null
          created_at?: string
          cv_url?: string | null
          email: string
          full_name: string
          id?: string
          job_id: string
          phone?: string | null
        }
        Update: {
          cover_letter?: string | null
          created_at?: string
          cv_url?: string | null
          email?: string
          full_name?: string
          id?: string
          job_id?: string
          phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          application_type: string
          application_url: string | null
          company_name: string
          created_at: string
          description: string
          display_order: number | null
          id: string
          image_url: string | null
          is_active: boolean
          job_type: string
          location: string
          salary_range: string | null
          title: string
          updated_at: string
        }
        Insert: {
          application_type?: string
          application_url?: string | null
          company_name: string
          created_at?: string
          description: string
          display_order?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          job_type: string
          location: string
          salary_range?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          application_type?: string
          application_url?: string | null
          company_name?: string
          created_at?: string
          description?: string
          display_order?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          job_type?: string
          location?: string
          salary_range?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      lesson_resources: {
        Row: {
          created_at: string
          display_order: number | null
          file_type: string | null
          file_url: string
          id: string
          lesson_id: string
          title: string
        }
        Insert: {
          created_at?: string
          display_order?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          lesson_id: string
          title: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          lesson_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_resources_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "course_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_views: {
        Row: {
          completed: boolean
          id: string
          lesson_id: string
          user_id: string | null
          viewed_at: string
        }
        Insert: {
          completed?: boolean
          id?: string
          lesson_id: string
          user_id?: string | null
          viewed_at?: string
        }
        Update: {
          completed?: boolean
          id?: string
          lesson_id?: string
          user_id?: string | null
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_views_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "course_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      manager_runs: {
        Row: {
          actions_taken: Json
          approved_note: string | null
          created_at: string
          id: string
          kind: string
          proposals: Json
          ran_at: string
          report_md: string | null
          status: string
          summary: Json
        }
        Insert: {
          actions_taken?: Json
          approved_note?: string | null
          created_at?: string
          id?: string
          kind?: string
          proposals?: Json
          ran_at?: string
          report_md?: string | null
          status?: string
          summary?: Json
        }
        Update: {
          actions_taken?: Json
          approved_note?: string | null
          created_at?: string
          id?: string
          kind?: string
          proposals?: Json
          ran_at?: string
          report_md?: string | null
          status?: string
          summary?: Json
        }
        Relationships: []
      }
      news_sources: {
        Row: {
          auto_disabled_at: string | null
          bucket: string | null
          created_at: string
          feed_url: string
          first_failed_at: string | null
          homepage: string | null
          id: string
          is_active: boolean
          last_fetched_at: string | null
          last_item_count: number
          last_status: string | null
          name: string
          updated_at: string
          weight: number
        }
        Insert: {
          auto_disabled_at?: string | null
          bucket?: string | null
          created_at?: string
          feed_url: string
          first_failed_at?: string | null
          homepage?: string | null
          id?: string
          is_active?: boolean
          last_fetched_at?: string | null
          last_item_count?: number
          last_status?: string | null
          name: string
          updated_at?: string
          weight?: number
        }
        Update: {
          auto_disabled_at?: string | null
          bucket?: string | null
          created_at?: string
          feed_url?: string
          first_failed_at?: string | null
          homepage?: string | null
          id?: string
          is_active?: boolean
          last_fetched_at?: string | null
          last_item_count?: number
          last_status?: string | null
          name?: string
          updated_at?: string
          weight?: number
        }
        Relationships: []
      }
      newsletter_sends: {
        Row: {
          article_ids: string[]
          category: string | null
          created_at: string
          id: string
          recipients_count: number
          subject: string
          test: boolean
        }
        Insert: {
          article_ids?: string[]
          category?: string | null
          created_at?: string
          id?: string
          recipients_count?: number
          subject: string
          test?: boolean
        }
        Update: {
          article_ids?: string[]
          category?: string | null
          created_at?: string
          id?: string
          recipients_count?: number
          subject?: string
          test?: boolean
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          interest_category: string | null
          is_active: boolean
          phone: string | null
        }
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          interest_category?: string | null
          is_active?: boolean
          phone?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          interest_category?: string | null
          is_active?: boolean
          phone?: string | null
        }
        Relationships: []
      }
      page_views: {
        Row: {
          article_id: string | null
          id: string
          ip_hash: string | null
          path: string | null
          referrer: string | null
          short_id: string | null
          user_agent: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          viewed_at: string
          visitor_id: string | null
        }
        Insert: {
          article_id?: string | null
          id?: string
          ip_hash?: string | null
          path?: string | null
          referrer?: string | null
          short_id?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          viewed_at?: string
          visitor_id?: string | null
        }
        Update: {
          article_id?: string | null
          id?: string
          ip_hash?: string | null
          path?: string | null
          referrer?: string | null
          short_id?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          viewed_at?: string
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "page_views_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      product_inquiries: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          message: string | null
          phone: string | null
          product_id: string
        }
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          message?: string | null
          phone?: string | null
          product_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          message?: string | null
          phone?: string | null
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_inquiries_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          created_at: string
          currency: string
          description: string | null
          enable_inquiry: boolean
          external_checkout_url: string | null
          id: string
          image_url: string | null
          is_active: boolean
          price: number | null
          sort_order: number
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          currency?: string
          description?: string | null
          enable_inquiry?: boolean
          external_checkout_url?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          price?: number | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency?: string
          description?: string | null
          enable_inquiry?: boolean
          external_checkout_url?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          price?: number | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      sidebar_widgets: {
        Row: {
          action_type: string
          button_text: string
          categories: string[] | null
          created_at: string
          description: string | null
          display_order: number | null
          form_fields: Json | null
          icon: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          link_url: string
          title: string
          updated_at: string
          widget_type: string
        }
        Insert: {
          action_type?: string
          button_text?: string
          categories?: string[] | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          form_fields?: Json | null
          icon?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          link_url: string
          title: string
          updated_at?: string
          widget_type?: string
        }
        Update: {
          action_type?: string
          button_text?: string
          categories?: string[] | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          form_fields?: Json | null
          icon?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          link_url?: string
          title?: string
          updated_at?: string
          widget_type?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          value: Json
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      social_accounts: {
        Row: {
          auto_publish: boolean
          credentials: Json
          enabled: boolean
          platform: string
          updated_at: string
        }
        Insert: {
          auto_publish?: boolean
          credentials?: Json
          enabled?: boolean
          platform: string
          updated_at?: string
        }
        Update: {
          auto_publish?: boolean
          credentials?: Json
          enabled?: boolean
          platform?: string
          updated_at?: string
        }
        Relationships: []
      }
      social_automation_events: {
        Row: {
          automation_id: string | null
          comment_id: string
          comment_text: string | null
          created_at: string
          error: string | null
          matched: boolean
          platform: string
          sender_id: string | null
          sent: boolean
        }
        Insert: {
          automation_id?: string | null
          comment_id: string
          comment_text?: string | null
          created_at?: string
          error?: string | null
          matched?: boolean
          platform: string
          sender_id?: string | null
          sent?: boolean
        }
        Update: {
          automation_id?: string | null
          comment_id?: string
          comment_text?: string | null
          created_at?: string
          error?: string | null
          matched?: boolean
          platform?: string
          sender_id?: string | null
          sent?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "social_automation_events_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "social_automations"
            referencedColumns: ["id"]
          },
        ]
      }
      social_automations: {
        Row: {
          article_id: string
          created_at: string
          expires_at: string
          id: string
          keywords: string[]
          last_event_at: string | null
          link_url: string
          matched_count: number
          message: string
          platform: string
          post_external_id: string | null
          public_reply: string
          sent_count: number
          status: string
          updated_at: string
        }
        Insert: {
          article_id: string
          created_at?: string
          expires_at?: string
          id?: string
          keywords?: string[]
          last_event_at?: string | null
          link_url?: string
          matched_count?: number
          message?: string
          platform: string
          post_external_id?: string | null
          public_reply?: string
          sent_count?: number
          status?: string
          updated_at?: string
        }
        Update: {
          article_id?: string
          created_at?: string
          expires_at?: string
          id?: string
          keywords?: string[]
          last_event_at?: string | null
          link_url?: string
          matched_count?: number
          message?: string
          platform?: string
          post_external_id?: string | null
          public_reply?: string
          sent_count?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_automations_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      social_carousels: {
        Row: {
          article_id: string
          caption: string
          created_at: string
          error: string | null
          id: string
          slides: Json
          status: string
          updated_at: string
        }
        Insert: {
          article_id: string
          caption?: string
          created_at?: string
          error?: string | null
          id?: string
          slides?: Json
          status?: string
          updated_at?: string
        }
        Update: {
          article_id?: string
          caption?: string
          created_at?: string
          error?: string | null
          id?: string
          slides?: Json
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_carousels_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      social_posts: {
        Row: {
          article_id: string
          created_at: string
          error: string | null
          external_id: string | null
          id: string
          platform: string
          post_text: string | null
          status: string
        }
        Insert: {
          article_id: string
          created_at?: string
          error?: string | null
          external_id?: string | null
          id?: string
          platform: string
          post_text?: string | null
          status?: string
        }
        Update: {
          article_id?: string
          created_at?: string
          error?: string | null
          external_id?: string | null
          id?: string
          platform?: string
          post_text?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_posts_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      social_queue: {
        Row: {
          article_id: string
          carousel_id: string | null
          created_at: string
          error: string | null
          id: string
          kind: string
          platforms: string[]
          posted_at: string | null
          result: Json | null
          scheduled_at: string
          source: string
          status: string
          updated_at: string
        }
        Insert: {
          article_id: string
          carousel_id?: string | null
          created_at?: string
          error?: string | null
          id?: string
          kind?: string
          platforms?: string[]
          posted_at?: string | null
          result?: Json | null
          scheduled_at: string
          source?: string
          status?: string
          updated_at?: string
        }
        Update: {
          article_id?: string
          carousel_id?: string | null
          created_at?: string
          error?: string | null
          id?: string
          kind?: string
          platforms?: string[]
          posted_at?: string | null
          result?: Json | null
          scheduled_at?: string
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_queue_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_queue_carousel_id_fkey"
            columns: ["carousel_id"]
            isOneToOne: false
            referencedRelation: "social_carousels"
            referencedColumns: ["id"]
          },
        ]
      }
      social_settings: {
        Row: {
          auto_fill: boolean
          auto_stories: boolean
          dm_automation: boolean
          dm_button_label: string
          dm_follow_button_label: string
          dm_follow_invite: string
          dm_message_format: string
          dm_message_template: string
          dm_public_reply: boolean
          dm_window_days: number
          id: number
          linkedin_link_in_comment: boolean
          posts_per_day: number
          publish_hours: string[]
          updated_at: string
        }
        Insert: {
          auto_fill?: boolean
          auto_stories?: boolean
          dm_automation?: boolean
          dm_button_label?: string
          dm_follow_button_label?: string
          dm_follow_invite?: string
          dm_message_format?: string
          dm_message_template?: string
          dm_public_reply?: boolean
          dm_window_days?: number
          id?: number
          linkedin_link_in_comment?: boolean
          posts_per_day?: number
          publish_hours?: string[]
          updated_at?: string
        }
        Update: {
          auto_fill?: boolean
          auto_stories?: boolean
          dm_automation?: boolean
          dm_button_label?: string
          dm_follow_button_label?: string
          dm_follow_invite?: string
          dm_message_format?: string
          dm_message_template?: string
          dm_public_reply?: boolean
          dm_window_days?: number
          id?: number
          linkedin_link_in_comment?: boolean
          posts_per_day?: number
          publish_hours?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      widget_clicks: {
        Row: {
          clicked_at: string
          id: string
          widget_id: string
        }
        Insert: {
          clicked_at?: string
          id?: string
          widget_id: string
        }
        Update: {
          clicked_at?: string
          id?: string
          widget_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "widget_clicks_widget_id_fkey"
            columns: ["widget_id"]
            isOneToOne: false
            referencedRelation: "sidebar_widgets"
            referencedColumns: ["id"]
          },
        ]
      }
      widget_form_submissions: {
        Row: {
          created_at: string
          data: Json
          id: string
          widget_id: string
        }
        Insert: {
          created_at?: string
          data?: Json
          id?: string
          widget_id: string
        }
        Update: {
          created_at?: string
          data?: Json
          id?: string
          widget_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "widget_form_submissions_widget_id_fkey"
            columns: ["widget_id"]
            isOneToOne: false
            referencedRelation: "sidebar_widgets"
            referencedColumns: ["id"]
          },
        ]
      }
      widget_impressions: {
        Row: {
          id: string
          viewed_at: string
          widget_id: string
        }
        Insert: {
          id?: string
          viewed_at?: string
          widget_id: string
        }
        Update: {
          id?: string
          viewed_at?: string
          widget_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "widget_impressions_widget_id_fkey"
            columns: ["widget_id"]
            isOneToOne: false
            referencedRelation: "sidebar_widgets"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      auto_featured_article: { Args: never; Returns: string }
      buffer_scan_items: { Args: { _items: Json }; Returns: number }
      claim_ingest_item: {
        Args: { _buckets?: string[] }
        Returns: {
          angle: string | null
          article_id: string | null
          attempts: number
          bucket: string | null
          category_hint: string | null
          created_at: string
          error: string | null
          id: string
          priority: number
          published_at: string | null
          source_image_url: string | null
          source_name: string
          source_published_at: string | null
          source_summary: string | null
          source_title: string
          status: string
          update_of: string | null
          updated_at: string
          url: string
          url_key: string
        }
        SetofOptions: {
          from: "*"
          to: "ingest_items"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_approved_comments: {
        Args: { p_article_id: string }
        Returns: {
          approved_at: string
          article_id: string
          author_name: string
          content: string
          created_at: string
          id: string
          is_approved: boolean
        }[]
      }
      get_article_daily_views: {
        Args: { p_article_id: string }
        Returns: {
          view_count: number
          view_date: string
        }[]
      }
      get_article_reaction_counts: {
        Args: { p_article_id: string }
        Returns: {
          dislikes: number
          likes: number
        }[]
      }
      get_article_stats: {
        Args: { p_article_id: string }
        Returns: {
          latest_view: string
          referrer: string
          view_count: number
        }[]
      }
      get_article_view_counts: {
        Args: never
        Returns: {
          article_id: string
          view_count: number
        }[]
      }
      get_course_outline: {
        Args: { p_course_id: string }
        Returns: {
          course_id: string
          description: string
          display_order: number
          duration_minutes: number
          id: string
          is_free: boolean
          module_id: string
          title: string
        }[]
      }
      get_hot_articles: {
        Args: { p_hours?: number; p_limit?: number }
        Returns: {
          article_id: string
          views: number
        }[]
      }
      get_user_article_reaction: {
        Args: { p_article_id: string; p_session_id: string }
        Returns: string
      }
      get_visitor_stats: {
        Args: never
        Returns: {
          unique_month: number
          unique_today: number
          unique_total: number
          unique_week: number
        }[]
      }
      get_widget_click_counts: {
        Args: never
        Returns: {
          click_count: number
          widget_id: string
        }[]
      }
      get_widget_view_counts: {
        Args: never
        Returns: {
          view_count: number
          widget_id: string
        }[]
      }
      has_course_access: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      headline_performance: {
        Args: never
        Returns: {
          side: string
          title: string
          views: number
        }[]
      }
      ingest_category_stats: {
        Args: never
        Returns: {
          bucket: string
          name: string
          published_today: number
          queued: number
        }[]
      }
      ingest_daily_stats: {
        Args: never
        Returns: {
          category_count: number
          daily_target: number
          lookback_hours: number
          published_today: number
          queue_buffer: number
          queued: number
          weekend_target: number
        }[]
      }
      bump_automation: { Args: { p_id: string; p_sent: boolean }; Returns: undefined }
      integration_secret_keys: { Args: never; Returns: string[] }
      integration_secrets_status: {
        Args: never
        Returns: {
          is_set: boolean
          key: string
          preview: string
          updated_at: string
        }[]
      }
      next_publish_slot: { Args: { _step_minutes?: number }; Returns: string }
      redeem_course_coupon: {
        Args: { p_code: string; p_course_id: string }
        Returns: {
          discount_percent: number
          grants_free_access: boolean
          message: string
          valid: boolean
        }[]
      }
      refresh_hero_rotation: { Args: never; Returns: number }
      set_featured_article: {
        Args: { _article_id: string }
        Returns: undefined
      }
      set_integration_secret: {
        Args: { p_key: string; p_value: string }
        Returns: undefined
      }
      slugify_title: { Args: { _title: string }; Returns: string }
      submit_pending_comment: {
        Args: {
          p_article_id: string
          p_author_email: string
          p_author_name: string
          p_content: string
        }
        Returns: string
      }
      submit_widget_form: {
        Args: { p_data: Json; p_widget_id: string }
        Returns: string
      }
      subscribe_newsletter: {
        Args: {
          p_email: string
          p_full_name: string
          p_interest_category: string
          p_phone: string
        }
        Returns: string
      }
      toggle_article_reaction: {
        Args: {
          p_article_id: string
          p_reaction_type: string
          p_session_id: string
        }
        Returns: string
      }
      touch_news_sources: { Args: { _updates: Json }; Returns: number }
      unique_article_slug: {
        Args: { _id: string; _title: string }
        Returns: string
      }
      unsubscribe_newsletter: { Args: { _id: string }; Returns: boolean }
      validate_course_coupon: {
        Args: { p_code: string; p_course_id: string }
        Returns: {
          discount_percent: number
          grants_free_access: boolean
          message: string
          valid: boolean
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
