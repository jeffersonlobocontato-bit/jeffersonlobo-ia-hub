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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      about_content: {
        Row: {
          description: string
          id: string
          name: string | null
          profile_image: string | null
          read_line: string | null
          title: string
          updated_at: string | null
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          description: string
          id?: string
          name?: string | null
          profile_image?: string | null
          read_line?: string | null
          title: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          description?: string
          id?: string
          name?: string | null
          profile_image?: string | null
          read_line?: string | null
          title?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      academia_investimentos: {
        Row: {
          campanha: string | null
          canal: string
          created_at: string
          data: string
          id: string
          observacao: string | null
          valor: number
        }
        ComputedFields: never
        Insert: {
          campanha?: string | null
          canal: string
          created_at?: string
          data: string
          id?: string
          observacao?: string | null
          valor: number
        }
        Update: {
          campanha?: string | null
          canal?: string
          created_at?: string
          data?: string
          id?: string
          observacao?: string | null
          valor?: number
        }
        Relationships: []
      }
      academia_leads: {
        Row: {
          consentimento_em: string
          created_at: string
          email: string
          id: string
          material: string
          nome: string
          origem: NonNullable<Json>
          politica_versao: string
          revogado_em: string | null
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          consentimento_em: string
          created_at?: string
          email: string
          id?: string
          material: string
          nome: string
          origem?: NonNullable<Json>
          politica_versao: string
          revogado_em?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          consentimento_em?: string
          created_at?: string
          email?: string
          id?: string
          material?: string
          nome?: string
          origem?: NonNullable<Json>
          politica_versao?: string
          revogado_em?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      ads_metrics_daily: {
        Row: {
          ad_id: string
          ad_name: string | null
          adset_id: string | null
          campaign_id: string | null
          date: string
          impressions: number
          landing_page_views: number
          link_clicks: number
          reach: number
          spend: number
          synced_at: string
          thruplays: number
          video_views: number
        }
        ComputedFields: never
        Insert: {
          ad_id: string
          ad_name?: string | null
          adset_id?: string | null
          campaign_id?: string | null
          date: string
          impressions?: number
          landing_page_views?: number
          link_clicks?: number
          reach?: number
          spend?: number
          synced_at?: string
          thruplays?: number
          video_views?: number
        }
        Update: {
          ad_id?: string
          ad_name?: string | null
          adset_id?: string | null
          campaign_id?: string | null
          date?: string
          impressions?: number
          landing_page_views?: number
          link_clicks?: number
          reach?: number
          spend?: number
          synced_at?: string
          thruplays?: number
          video_views?: number
        }
        Relationships: []
      }
      ads_sync_status: {
        Row: {
          cron_token: string
          id: number
          last_error: string | null
          last_ok_at: string | null
          last_run_at: string | null
          rows_upserted: number | null
        }
        ComputedFields: never
        Insert: {
          cron_token?: string
          id?: number
          last_error?: string | null
          last_ok_at?: string | null
          last_run_at?: string | null
          rows_upserted?: number | null
        }
        Update: {
          cron_token?: string
          id?: number
          last_error?: string | null
          last_ok_at?: string | null
          last_run_at?: string | null
          rows_upserted?: number | null
        }
        Relationships: []
      }
      ads_utm_map: {
        Row: {
          active: boolean
          ad_id: string
          label: string | null
          utm_campaign: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          ad_id: string
          label?: string | null
          utm_campaign?: string | null
        }
        Update: {
          active?: boolean
          ad_id?: string
          label?: string | null
          utm_campaign?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          active: boolean | null
          author_kind: string | null
          category: string
          content_md: string | null
          cover_alt: string | null
          cover_image: string | null
          created_at: string | null
          created_by: string | null
          date: string
          editorial_review: Json | null
          excerpt: string
          faq: Json | null
          id: string
          linkedin_url: string | null
          published_at: string | null
          reading_minutes: number | null
          seo_description: string | null
          seo_title: string | null
          slug: string
          sources: Json | null
          status: string
          subtitle: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          author_kind?: string | null
          category: string
          content_md?: string | null
          cover_alt?: string | null
          cover_image?: string | null
          created_at?: string | null
          created_by?: string | null
          date: string
          editorial_review?: Json | null
          excerpt: string
          faq?: Json | null
          id?: string
          linkedin_url?: string | null
          published_at?: string | null
          reading_minutes?: number | null
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          sources?: Json | null
          status?: string
          subtitle?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          active?: boolean | null
          author_kind?: string | null
          category?: string
          content_md?: string | null
          cover_alt?: string | null
          cover_image?: string | null
          created_at?: string | null
          created_by?: string | null
          date?: string
          editorial_review?: Json | null
          excerpt?: string
          faq?: Json | null
          id?: string
          linkedin_url?: string | null
          published_at?: string | null
          reading_minutes?: number | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          sources?: Json | null
          status?: string
          subtitle?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      book_content: {
        Row: {
          cover_image: string | null
          description: string
          id: string
          purchase_link: string | null
          sample_link: string | null
          subtitle: string
          title: string
          updated_at: string | null
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          cover_image?: string | null
          description: string
          id?: string
          purchase_link?: string | null
          sample_link?: string | null
          subtitle: string
          title: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          cover_image?: string | null
          description?: string
          id?: string
          purchase_link?: string | null
          sample_link?: string | null
          subtitle?: string
          title?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      book_features: {
        Row: {
          active: boolean | null
          created_at: string | null
          description: string
          display_order: number
          icon: string
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          created_at?: string | null
          description: string
          display_order: number
          icon: string
          id?: string
          title: string
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          description?: string
          display_order?: number
          icon?: string
          id?: string
          title?: string
        }
        Relationships: []
      }
      book_reviews: {
        Row: {
          active: boolean | null
          created_at: string | null
          display_order: number
          id: string
          rating: number
          review_text: string
          reviewer_name: string
          reviewer_title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          created_at?: string | null
          display_order: number
          id?: string
          rating?: number
          review_text: string
          reviewer_name: string
          reviewer_title: string
          updated_at?: string | null
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          display_order?: number
          id?: string
          rating?: number
          review_text?: string
          reviewer_name?: string
          reviewer_title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      briefing_requests: {
        Row: {
          cargo: string | null
          cidade: string | null
          created_at: string
          data_evento: string | null
          email: string
          empresa: string | null
          formato: string | null
          id: string
          mensagem: string | null
          nome: string
          publico: string | null
          status: string
          tipo: string
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          cargo?: string | null
          cidade?: string | null
          created_at?: string
          data_evento?: string | null
          email: string
          empresa?: string | null
          formato?: string | null
          id?: string
          mensagem?: string | null
          nome: string
          publico?: string | null
          status?: string
          tipo: string
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          cargo?: string | null
          cidade?: string | null
          created_at?: string
          data_evento?: string | null
          email?: string
          empresa?: string | null
          formato?: string | null
          id?: string
          mensagem?: string | null
          nome?: string
          publico?: string | null
          status?: string
          tipo?: string
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      chat_leads: {
        Row: {
          apelido: string | null
          created_at: string
          id: string
          interesses: string[] | null
          mensagens: Json | null
          nome: string
          primeira_interacao: string
          ultima_interacao: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          apelido?: string | null
          created_at?: string
          id?: string
          interesses?: string[] | null
          mensagens?: Json | null
          nome: string
          primeira_interacao?: string
          ultima_interacao?: string
          whatsapp: string
        }
        Update: {
          apelido?: string | null
          created_at?: string
          id?: string
          interesses?: string[] | null
          mensagens?: Json | null
          nome?: string
          primeira_interacao?: string
          ultima_interacao?: string
          whatsapp?: string
        }
        Relationships: []
      }
      click_events: {
        Row: {
          created_at: string
          element_class: string | null
          element_id: string | null
          element_text: string | null
          id: string
          page_path: string
          session_id: string
          viewport_height: number
          viewport_width: number
          x_position: number
          y_position: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          element_class?: string | null
          element_id?: string | null
          element_text?: string | null
          id?: string
          page_path: string
          session_id: string
          viewport_height: number
          viewport_width: number
          x_position: number
          y_position: number
        }
        Update: {
          created_at?: string
          element_class?: string | null
          element_id?: string | null
          element_text?: string | null
          id?: string
          page_path?: string
          session_id?: string
          viewport_height?: number
          viewport_width?: number
          x_position?: number
          y_position?: number
        }
        Relationships: []
      }
      contact_info: {
        Row: {
          email: string
          id: string
          instagram_url: string | null
          linkedin_url: string | null
          updated_at: string | null
          updated_by: string | null
          whatsapp: string
          youtube_url: string | null
        }
        ComputedFields: never
        Insert: {
          email: string
          id?: string
          instagram_url?: string | null
          linkedin_url?: string | null
          updated_at?: string | null
          updated_by?: string | null
          whatsapp: string
          youtube_url?: string | null
        }
        Update: {
          email?: string
          id?: string
          instagram_url?: string | null
          linkedin_url?: string | null
          updated_at?: string | null
          updated_by?: string | null
          whatsapp?: string
          youtube_url?: string | null
        }
        Relationships: []
      }
      content_pipeline_runs: {
        Row: {
          authored_post_id: string | null
          created_at: string
          curation_post_id: string | null
          error_message: string | null
          id: string
          raw_items: Json | null
          run_date: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          authored_post_id?: string | null
          created_at?: string
          curation_post_id?: string | null
          error_message?: string | null
          id?: string
          raw_items?: Json | null
          run_date: string
          status?: string
          updated_at?: string
        }
        Update: {
          authored_post_id?: string | null
          created_at?: string
          curation_post_id?: string | null
          error_message?: string | null
          id?: string
          raw_items?: Json | null
          run_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_pipeline_runs_authored_post_id_fkey"
            columns: ["authored_post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_pipeline_runs_curation_post_id_fkey"
            columns: ["curation_post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      content_sources: {
        Row: {
          active: boolean
          created_at: string
          id: string
          kind: string
          last_fetch_at: string | null
          last_fetch_status: string | null
          name: string
          person_name: string | null
          person_title: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          kind?: string
          last_fetch_at?: string | null
          last_fetch_status?: string | null
          name: string
          person_name?: string | null
          person_title?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          kind?: string
          last_fetch_at?: string | null
          last_fetch_status?: string | null
          name?: string
          person_name?: string | null
          person_title?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      cta_events: {
        Row: {
          created_at: string | null
          cta_location: string
          cta_name: string
          id: string
          page_path: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          cta_location: string
          cta_name: string
          id?: string
          page_path: string
          session_id: string
        }
        Update: {
          created_at?: string | null
          cta_location?: string
          cta_name?: string
          id?: string
          page_path?: string
          session_id?: string
        }
        Relationships: []
      }
      curso_acessos: {
        Row: {
          created_at: string
          curso_slug: string
          email: string
          hotmart_transacao: string | null
          id: string
          nome: string | null
          observacao: string | null
          origem: string
          pedido_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          curso_slug: string
          email: string
          hotmart_transacao?: string | null
          id?: string
          nome?: string | null
          observacao?: string | null
          origem?: string
          pedido_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          curso_slug?: string
          email?: string
          hotmart_transacao?: string | null
          id?: string
          nome?: string | null
          observacao?: string | null
          origem?: string
          pedido_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      curso_config: {
        Row: {
          chave: string
          curso_slug: string
          updated_at: string
          valor: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          curso_slug: string
          updated_at?: string
          valor?: string
        }
        Update: {
          chave?: string
          curso_slug?: string
          updated_at?: string
          valor?: string
        }
        Relationships: []
      }
      curso_downloads: {
        Row: {
          caminho: string
          created_at: string
          curso_slug: string
          email: string | null
          id: string
          marca_dagua: boolean
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          caminho: string
          created_at?: string
          curso_slug: string
          email?: string | null
          id?: string
          marca_dagua?: boolean
          user_id?: string | null
        }
        Update: {
          caminho?: string
          created_at?: string
          curso_slug?: string
          email?: string | null
          id?: string
          marca_dagua?: boolean
          user_id?: string | null
        }
        Relationships: []
      }
      curso_inclusoes: {
        Row: {
          created_at: string
          curso_slug: string
          inclui_slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          curso_slug: string
          inclui_slug: string
        }
        Update: {
          created_at?: string
          curso_slug?: string
          inclui_slug?: string
        }
        Relationships: []
      }
      curso_pedidos: {
        Row: {
          aprovado_em: string | null
          capi_enviado_em: string | null
          capi_resultado: string | null
          created_at: string
          curso_slug: string
          email: string
          forma_pagamento: string | null
          id: string
          is_test: boolean
          lote: number | null
          nome: string | null
          origem: NonNullable<Json>
          pagamento_id: string | null
          parcelas: number | null
          preferencia_id: string | null
          provedor: string
          rastreio: NonNullable<Json>
          status: string
          updated_at: string
          valor: number
          valor_pago: number | null
        }
        ComputedFields: never
        Insert: {
          aprovado_em?: string | null
          capi_enviado_em?: string | null
          capi_resultado?: string | null
          created_at?: string
          curso_slug: string
          email: string
          forma_pagamento?: string | null
          id?: string
          is_test?: boolean
          lote?: number | null
          nome?: string | null
          origem?: NonNullable<Json>
          pagamento_id?: string | null
          parcelas?: number | null
          preferencia_id?: string | null
          provedor?: string
          rastreio?: NonNullable<Json>
          status?: string
          updated_at?: string
          valor: number
          valor_pago?: number | null
        }
        Update: {
          aprovado_em?: string | null
          capi_enviado_em?: string | null
          capi_resultado?: string | null
          created_at?: string
          curso_slug?: string
          email?: string
          forma_pagamento?: string | null
          id?: string
          is_test?: boolean
          lote?: number | null
          nome?: string | null
          origem?: NonNullable<Json>
          pagamento_id?: string | null
          parcelas?: number | null
          preferencia_id?: string | null
          provedor?: string
          rastreio?: NonNullable<Json>
          status?: string
          updated_at?: string
          valor?: number
          valor_pago?: number | null
        }
        Relationships: []
      }
      curso_progresso: {
        Row: {
          aula_slug: string
          concluida_em: string
          curso_slug: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aula_slug: string
          concluida_em?: string
          curso_slug: string
          user_id: string
        }
        Update: {
          aula_slug?: string
          concluida_em?: string
          curso_slug?: string
          user_id?: string
        }
        Relationships: []
      }
      curso_tutor_mensagens: {
        Row: {
          aula_slug: string | null
          created_at: string
          curso_slug: string
          email: string | null
          id: string
          pergunta: string
          resposta: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          aula_slug?: string | null
          created_at?: string
          curso_slug: string
          email?: string | null
          id?: string
          pergunta: string
          resposta?: string | null
          user_id?: string | null
        }
        Update: {
          aula_slug?: string | null
          created_at?: string
          curso_slug?: string
          email?: string | null
          id?: string
          pergunta?: string
          resposta?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      hero_content: {
        Row: {
          cta_primary: string
          cta_secondary: string
          cta_tertiary: string | null
          cta_tertiary_target: string | null
          headline: string
          hero_video_url: string | null
          id: string
          stat1_label: string
          stat1_number: string
          stat2_label: string
          stat2_number: string
          stat3_label: string
          stat3_number: string
          subtitle: string
          updated_at: string | null
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          cta_primary: string
          cta_secondary: string
          cta_tertiary?: string | null
          cta_tertiary_target?: string | null
          headline: string
          hero_video_url?: string | null
          id?: string
          stat1_label: string
          stat1_number: string
          stat2_label: string
          stat2_number: string
          stat3_label: string
          stat3_number: string
          subtitle: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          cta_primary?: string
          cta_secondary?: string
          cta_tertiary?: string | null
          cta_tertiary_target?: string | null
          headline?: string
          hero_video_url?: string | null
          id?: string
          stat1_label?: string
          stat1_number?: string
          stat2_label?: string
          stat2_number?: string
          stat3_label?: string
          stat3_number?: string
          subtitle?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      hotmart_eventos: {
        Row: {
          acao: string | null
          created_at: string
          curso_slug: string | null
          email: string | null
          erro: string | null
          evento: string | null
          id: string
          payload: NonNullable<Json>
          produto_id: string | null
          transacao: string | null
        }
        ComputedFields: never
        Insert: {
          acao?: string | null
          created_at?: string
          curso_slug?: string | null
          email?: string | null
          erro?: string | null
          evento?: string | null
          id?: string
          payload: NonNullable<Json>
          produto_id?: string | null
          transacao?: string | null
        }
        Update: {
          acao?: string | null
          created_at?: string
          curso_slug?: string | null
          email?: string | null
          erro?: string | null
          evento?: string | null
          id?: string
          payload?: NonNullable<Json>
          produto_id?: string | null
          transacao?: string | null
        }
        Relationships: []
      }
      ia_content_map: {
        Row: {
          ativo: boolean | null
          competencia: Database["public"]["Enums"]["competencia_tipo"]
          created_at: string
          descricao: string | null
          id: string
          ordem: number | null
          tipo: string
          titulo: string
          url: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean | null
          competencia: Database["public"]["Enums"]["competencia_tipo"]
          created_at?: string
          descricao?: string | null
          id?: string
          ordem?: number | null
          tipo: string
          titulo: string
          url: string
        }
        Update: {
          ativo?: boolean | null
          competencia?: Database["public"]["Enums"]["competencia_tipo"]
          created_at?: string
          descricao?: string | null
          id?: string
          ordem?: number | null
          tipo?: string
          titulo?: string
          url?: string
        }
        Relationships: []
      }
      ia_maturity_leads: {
        Row: {
          access_token: string
          competencias: Json | null
          concluido: boolean | null
          created_at: string
          email: string
          finalidade: Database["public"]["Enums"]["finalidade_tipo"]
          id: string
          nivel_maturidade:
            | Database["public"]["Enums"]["maturidade_nivel"]
            | null
          nome: string
          recomendacoes: Json | null
          respostas: Json | null
          score_avancado: number | null
          score_basico: number | null
          score_geral: number | null
          score_intermediario: number | null
          updated_at: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string
          competencias?: Json | null
          concluido?: boolean | null
          created_at?: string
          email: string
          finalidade: Database["public"]["Enums"]["finalidade_tipo"]
          id?: string
          nivel_maturidade?:
            | Database["public"]["Enums"]["maturidade_nivel"]
            | null
          nome: string
          recomendacoes?: Json | null
          respostas?: Json | null
          score_avancado?: number | null
          score_basico?: number | null
          score_geral?: number | null
          score_intermediario?: number | null
          updated_at?: string
          whatsapp: string
        }
        Update: {
          access_token?: string
          competencias?: Json | null
          concluido?: boolean | null
          created_at?: string
          email?: string
          finalidade?: Database["public"]["Enums"]["finalidade_tipo"]
          id?: string
          nivel_maturidade?:
            | Database["public"]["Enums"]["maturidade_nivel"]
            | null
          nome?: string
          recomendacoes?: Json | null
          respostas?: Json | null
          score_avancado?: number | null
          score_basico?: number | null
          score_geral?: number | null
          score_intermediario?: number | null
          updated_at?: string
          whatsapp?: string
        }
        Relationships: []
      }
      ia_maturity_questions: {
        Row: {
          competencia: Database["public"]["Enums"]["competencia_tipo"]
          created_at: string
          finalidade: Database["public"]["Enums"]["finalidade_tipo"]
          id: string
          nivel: Database["public"]["Enums"]["nivel_tipo"]
          ordem: number
          pergunta: string
        }
        ComputedFields: never
        Insert: {
          competencia: Database["public"]["Enums"]["competencia_tipo"]
          created_at?: string
          finalidade: Database["public"]["Enums"]["finalidade_tipo"]
          id?: string
          nivel: Database["public"]["Enums"]["nivel_tipo"]
          ordem: number
          pergunta: string
        }
        Update: {
          competencia?: Database["public"]["Enums"]["competencia_tipo"]
          created_at?: string
          finalidade?: Database["public"]["Enums"]["finalidade_tipo"]
          id?: string
          nivel?: Database["public"]["Enums"]["nivel_tipo"]
          ordem?: number
          pergunta?: string
        }
        Relationships: []
      }
      ia_maturity_recommendations: {
        Row: {
          acao_30d: string | null
          acao_60d: string | null
          acao_90d: string | null
          acao_pf_30d: string | null
          acao_pf_60d: string | null
          acao_pf_90d: string | null
          acao_pj_30d: string | null
          acao_pj_60d: string | null
          acao_pj_90d: string | null
          aprendizado_pf: Json | null
          aprendizado_pj: Json | null
          ativo: boolean | null
          competencia: string
          created_at: string | null
          descricao: string
          id: string
          nivel: string
          ordem: number
          por_que_importa: string | null
          recursos: Json | null
          titulo: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          acao_30d?: string | null
          acao_60d?: string | null
          acao_90d?: string | null
          acao_pf_30d?: string | null
          acao_pf_60d?: string | null
          acao_pf_90d?: string | null
          acao_pj_30d?: string | null
          acao_pj_60d?: string | null
          acao_pj_90d?: string | null
          aprendizado_pf?: Json | null
          aprendizado_pj?: Json | null
          ativo?: boolean | null
          competencia: string
          created_at?: string | null
          descricao: string
          id?: string
          nivel?: string
          ordem?: number
          por_que_importa?: string | null
          recursos?: Json | null
          titulo: string
          updated_at?: string | null
        }
        Update: {
          acao_30d?: string | null
          acao_60d?: string | null
          acao_90d?: string | null
          acao_pf_30d?: string | null
          acao_pf_60d?: string | null
          acao_pf_90d?: string | null
          acao_pj_30d?: string | null
          acao_pj_60d?: string | null
          acao_pj_90d?: string | null
          aprendizado_pf?: Json | null
          aprendizado_pj?: Json | null
          ativo?: boolean | null
          competencia?: string
          created_at?: string | null
          descricao?: string
          id?: string
          nivel?: string
          ordem?: number
          por_que_importa?: string | null
          recursos?: Json | null
          titulo?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      knowledge_base: {
        Row: {
          categoria: string
          conteudo: string
          created_at: string
          embedding: string | null
          fonte: string
          id: string
          metadata: Json | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categoria: string
          conteudo: string
          created_at?: string
          embedding?: string | null
          fonte: string
          id?: string
          metadata?: Json | null
          titulo: string
          updated_at?: string
        }
        Update: {
          categoria?: string
          conteudo?: string
          created_at?: string
          embedding?: string | null
          fonte?: string
          id?: string
          metadata?: Json | null
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      pagamento_eventos: {
        Row: {
          acao: string | null
          created_at: string
          erro: string | null
          id: string
          payload: NonNullable<Json>
          pedido_id: string | null
          provedor: string
          recurso_id: string | null
          tipo: string | null
        }
        ComputedFields: never
        Insert: {
          acao?: string | null
          created_at?: string
          erro?: string | null
          id?: string
          payload?: NonNullable<Json>
          pedido_id?: string | null
          provedor?: string
          recurso_id?: string | null
          tipo?: string | null
        }
        Update: {
          acao?: string | null
          created_at?: string
          erro?: string | null
          id?: string
          payload?: NonNullable<Json>
          pedido_id?: string | null
          provedor?: string
          recurso_id?: string | null
          tipo?: string | null
        }
        Relationships: []
      }
      palestra_formats: {
        Row: {
          active: boolean | null
          audience: string | null
          created_at: string | null
          cta_label: string | null
          deliverables: Json | null
          description: string
          display_order: number
          duration: string | null
          icon: string | null
          id: string
          image_position: string | null
          image_url: string | null
          kicker: string | null
          slug: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          audience?: string | null
          created_at?: string | null
          cta_label?: string | null
          deliverables?: Json | null
          description: string
          display_order?: number
          duration?: string | null
          icon?: string | null
          id?: string
          image_position?: string | null
          image_url?: string | null
          kicker?: string | null
          slug: string
          title: string
          updated_at?: string | null
        }
        Update: {
          active?: boolean | null
          audience?: string | null
          created_at?: string | null
          cta_label?: string | null
          deliverables?: Json | null
          description?: string
          display_order?: number
          duration?: string | null
          icon?: string | null
          id?: string
          image_position?: string | null
          image_url?: string | null
          kicker?: string | null
          slug?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      podcast_config: {
        Row: {
          id: string
          last_sync: string | null
          podcast_description: string | null
          podcast_image: string | null
          podcast_title: string
          rss_url: string
          updated_at: string | null
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_sync?: string | null
          podcast_description?: string | null
          podcast_image?: string | null
          podcast_title: string
          rss_url: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          id?: string
          last_sync?: string | null
          podcast_description?: string | null
          podcast_image?: string | null
          podcast_title?: string
          rss_url?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      podcast_episodes: {
        Row: {
          active: boolean | null
          audio_url: string
          created_at: string | null
          description: string | null
          duration: string | null
          episode_number: number | null
          guid: string
          id: string
          image_url: string | null
          published_date: string
          season_number: number | null
          series_id: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          audio_url: string
          created_at?: string | null
          description?: string | null
          duration?: string | null
          episode_number?: number | null
          guid: string
          id?: string
          image_url?: string | null
          published_date: string
          season_number?: number | null
          series_id?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          active?: boolean | null
          audio_url?: string
          created_at?: string | null
          description?: string | null
          duration?: string | null
          episode_number?: number | null
          guid?: string
          id?: string
          image_url?: string | null
          published_date?: string
          season_number?: number | null
          series_id?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "podcast_episodes_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "podcast_series"
            referencedColumns: ["id"]
          },
        ]
      }
      podcast_series: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          position: number
          slug: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          position?: number
          slug: string
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          position?: number
          slug?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      press_campaigns: {
        Row: {
          assunto: string | null
          corpo: string
          created_at: string
          created_by: string | null
          filtros: NonNullable<Json>
          id: string
          link_destino: string | null
          link_slug: string | null
          media_tipo: string
          media_url: string | null
          nome: string
          release_group: string | null
          sent_at: string | null
          status: string
          tipo: string
          titulo: string | null
          total_alvo: number
          total_enviado: number
          total_erro: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assunto?: string | null
          corpo: string
          created_at?: string
          created_by?: string | null
          filtros?: NonNullable<Json>
          id?: string
          link_destino?: string | null
          link_slug?: string | null
          media_tipo?: string
          media_url?: string | null
          nome: string
          release_group?: string | null
          sent_at?: string | null
          status?: string
          tipo: string
          titulo?: string | null
          total_alvo?: number
          total_enviado?: number
          total_erro?: number
          updated_at?: string
        }
        Update: {
          assunto?: string | null
          corpo?: string
          created_at?: string
          created_by?: string | null
          filtros?: NonNullable<Json>
          id?: string
          link_destino?: string | null
          link_slug?: string | null
          media_tipo?: string
          media_url?: string | null
          nome?: string
          release_group?: string | null
          sent_at?: string | null
          status?: string
          tipo?: string
          titulo?: string | null
          total_alvo?: number
          total_enviado?: number
          total_erro?: number
          updated_at?: string
        }
        Relationships: []
      }
      press_contacts: {
        Row: {
          cargo: string | null
          censo_ibge_2022: number | null
          contato: string | null
          created_at: string
          email: string | null
          endereco: string | null
          focal: string | null
          id: string
          meio: string | null
          municipio: string | null
          notas: string | null
          opt_out: boolean
          regiao: string | null
          site: string | null
          tags: string[] | null
          telefone: string | null
          updated_at: string
          veiculo: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          cargo?: string | null
          censo_ibge_2022?: number | null
          contato?: string | null
          created_at?: string
          email?: string | null
          endereco?: string | null
          focal?: string | null
          id?: string
          meio?: string | null
          municipio?: string | null
          notas?: string | null
          opt_out?: boolean
          regiao?: string | null
          site?: string | null
          tags?: string[] | null
          telefone?: string | null
          updated_at?: string
          veiculo: string
          whatsapp?: string | null
        }
        Update: {
          cargo?: string | null
          censo_ibge_2022?: number | null
          contato?: string | null
          created_at?: string
          email?: string | null
          endereco?: string | null
          focal?: string | null
          id?: string
          meio?: string | null
          municipio?: string | null
          notas?: string | null
          opt_out?: boolean
          regiao?: string | null
          site?: string | null
          tags?: string[] | null
          telefone?: string | null
          updated_at?: string
          veiculo?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      press_email_clicks: {
        Row: {
          clicked_at: string
          id: string
          ip_hash: string | null
          send_id: string
          url: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string
          id?: string
          ip_hash?: string | null
          send_id: string
          url: string
          user_agent?: string | null
        }
        Update: {
          clicked_at?: string
          id?: string
          ip_hash?: string | null
          send_id?: string
          url?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "press_email_clicks_send_id_fkey"
            columns: ["send_id"]
            isOneToOne: false
            referencedRelation: "press_sends"
            referencedColumns: ["id"]
          },
        ]
      }
      press_email_opens: {
        Row: {
          id: string
          ip_hash: string | null
          opened_at: string
          send_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          ip_hash?: string | null
          opened_at?: string
          send_id: string
          user_agent?: string | null
        }
        Update: {
          id?: string
          ip_hash?: string | null
          opened_at?: string
          send_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "press_email_opens_send_id_fkey"
            columns: ["send_id"]
            isOneToOne: false
            referencedRelation: "press_sends"
            referencedColumns: ["id"]
          },
        ]
      }
      press_list_members: {
        Row: {
          contact_id: string
          created_at: string
          list_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          list_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          list_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "press_list_members_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "press_contact_engagement"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "press_list_members_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "press_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "press_list_members_list_id_fkey"
            columns: ["list_id"]
            isOneToOne: false
            referencedRelation: "press_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      press_lists: {
        Row: {
          created_at: string
          created_by: string | null
          descricao: string | null
          id: string
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      press_sends: {
        Row: {
          campaign_id: string
          canal: string
          contact_id: string
          created_at: string
          error: string | null
          id: string
          message_id: string | null
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          canal: string
          contact_id: string
          created_at?: string
          error?: string | null
          id?: string
          message_id?: string | null
          sent_at?: string | null
          status?: string
        }
        Update: {
          campaign_id?: string
          canal?: string
          contact_id?: string
          created_at?: string
          error?: string | null
          id?: string
          message_id?: string | null
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "press_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "press_campaign_stats"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "press_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "press_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "press_sends_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "press_contact_engagement"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "press_sends_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "press_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      product_cases: {
        Row: {
          active: boolean
          category: string
          created_at: string
          description: string
          display_order: number
          domain: string
          focal_x: number
          focal_y: number
          id: string
          image_alt: string | null
          image_url: string | null
          mockup: string
          name: string
          tags: NonNullable<Json>
          updated_at: string
          zoom: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category: string
          created_at?: string
          description: string
          display_order?: number
          domain: string
          focal_x?: number
          focal_y?: number
          id?: string
          image_alt?: string | null
          image_url?: string | null
          mockup?: string
          name: string
          tags?: NonNullable<Json>
          updated_at?: string
          zoom?: number
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          description?: string
          display_order?: number
          domain?: string
          focal_x?: number
          focal_y?: number
          id?: string
          image_alt?: string | null
          image_url?: string | null
          mockup?: string
          name?: string
          tags?: NonNullable<Json>
          updated_at?: string
          zoom?: number
        }
        Relationships: []
      }
      scroll_events: {
        Row: {
          created_at: string
          id: string
          max_scroll_depth: number
          page_path: string
          scroll_depth_percent: number
          session_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          max_scroll_depth: number
          page_path: string
          scroll_depth_percent: number
          session_id: string
        }
        Update: {
          created_at?: string
          id?: string
          max_scroll_depth?: number
          page_path?: string
          scroll_depth_percent?: number
          session_id?: string
        }
        Relationships: []
      }
      services: {
        Row: {
          active: boolean | null
          created_at: string | null
          description: string
          display_order: number
          icon: string
          id: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          created_at?: string | null
          description: string
          display_order: number
          icon: string
          id?: string
          title: string
          updated_at?: string | null
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          description?: string
          display_order?: number
          icon?: string
          id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      site_analytics: {
        Row: {
          city: string | null
          country: string | null
          created_at: string
          duration_seconds: number | null
          id: string
          ip_address: string | null
          landing_page: string | null
          page_path: string
          page_title: string | null
          referrer: string | null
          referrer_domain: string | null
          screen_height: number | null
          screen_width: number | null
          session_id: string
          traffic_source: string | null
          user_agent: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          created_at?: string
          duration_seconds?: number | null
          id?: string
          ip_address?: string | null
          landing_page?: string | null
          page_path: string
          page_title?: string | null
          referrer?: string | null
          referrer_domain?: string | null
          screen_height?: number | null
          screen_width?: number | null
          session_id: string
          traffic_source?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          city?: string | null
          country?: string | null
          created_at?: string
          duration_seconds?: number | null
          id?: string
          ip_address?: string | null
          landing_page?: string | null
          page_path?: string
          page_title?: string | null
          referrer?: string | null
          referrer_domain?: string | null
          screen_height?: number | null
          screen_width?: number | null
          session_id?: string
          traffic_source?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: []
      }
      speaking_logos: {
        Row: {
          active: boolean | null
          created_at: string | null
          display_order: number
          id: string
          link: string | null
          logo_url: string | null
          name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          created_at?: string | null
          display_order?: number
          id?: string
          link?: string | null
          logo_url?: string | null
          name: string
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          display_order?: number
          id?: string
          link?: string | null
          logo_url?: string | null
          name?: string
        }
        Relationships: []
      }
      stage_photos: {
        Row: {
          active: boolean | null
          caption: string | null
          created_at: string | null
          display_order: number
          event_name: string | null
          focal_x: number
          focal_y: number
          id: string
          image_position: string | null
          image_url: string
          zoom: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          caption?: string | null
          created_at?: string | null
          display_order?: number
          event_name?: string | null
          focal_x?: number
          focal_y?: number
          id?: string
          image_position?: string | null
          image_url: string
          zoom?: number
        }
        Update: {
          active?: boolean | null
          caption?: string | null
          created_at?: string | null
          display_order?: number
          event_name?: string | null
          focal_x?: number
          focal_y?: number
          id?: string
          image_position?: string | null
          image_url?: string
          zoom?: number
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          active: boolean | null
          author_company: string | null
          author_name: string
          author_photo: string | null
          author_title: string
          created_at: string | null
          display_order: number
          event_name: string | null
          id: string
          quote: string
          rating: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          author_company?: string | null
          author_name: string
          author_photo?: string | null
          author_title: string
          created_at?: string | null
          display_order: number
          event_name?: string | null
          id?: string
          quote: string
          rating?: number | null
          updated_at?: string | null
        }
        Update: {
          active?: boolean | null
          author_company?: string | null
          author_name?: string
          author_photo?: string | null
          author_title?: string
          created_at?: string | null
          display_order?: number
          event_name?: string | null
          id?: string
          quote?: string
          rating?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      trust_stats: {
        Row: {
          active: boolean | null
          created_at: string | null
          display_order: number
          icon: string
          id: string
          label: string
          updated_at: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          created_at?: string | null
          display_order: number
          icon: string
          id?: string
          label: string
          updated_at?: string | null
          value: string
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          display_order?: number
          icon?: string
          id?: string
          label?: string
          updated_at?: string | null
          value?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      video_projects: {
        Row: {
          config: NonNullable<Json>
          cover_url: string | null
          created_at: string
          display_order: number
          duration_seconds: number | null
          id: string
          status: string
          template: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          cover_url?: string | null
          created_at?: string
          display_order?: number
          duration_seconds?: number | null
          id?: string
          status?: string
          template?: string
          title?: string
          updated_at?: string
        }
        Update: {
          config?: NonNullable<Json>
          cover_url?: string | null
          created_at?: string
          display_order?: number
          duration_seconds?: number | null
          id?: string
          status?: string
          template?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      press_campaign_stats: {
        Row: {
          aberturas_totais: number | null
          aberturas_unicas: number | null
          assunto: string | null
          campaign_id: string | null
          created_at: string | null
          enviados: number | null
          erros: number | null
          nome: string | null
          pulados: number | null
          sent_at: string | null
          status: string | null
          tipo: string | null
          total_alvo: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      press_contact_engagement: {
        Row: {
          campanhas_abertas: number | null
          contact_id: string | null
          contato: string | null
          email: string | null
          meio: string | null
          municipio: string | null
          regiao: string | null
          total_aberturas: number | null
          total_recebidos: number | null
          ultima_abertura: string | null
          veiculo: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      press_municipio_stats: {
        Row: {
          aberturas_totais: number | null
          aberturas_unicas: number | null
          campaign_id: string | null
          enviados: number | null
          municipio: string | null
          regiao: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "press_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "press_campaign_stats"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "press_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "press_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      press_region_stats: {
        Row: {
          aberturas_totais: number | null
          aberturas_unicas: number | null
          campaign_id: string | null
          enviados: number | null
          erros: number | null
          regiao: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "press_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "press_campaign_stats"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "press_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "press_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      press_segment_stats: {
        Row: {
          aberturas_totais: number | null
          aberturas_unicas: number | null
          campaign_id: string | null
          enviados: number | null
          erros: number | null
          meio: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "press_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "press_campaign_stats"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "press_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "press_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      academia_canal: { Args: { _origem: string }; Returns: string }
      academia_visita_robo: {
        Args: { _altura: number; _largura: number; _ua: string }
        Returns: boolean
      }
      acesso_ativo_por_email: {
        Args: { _curso: string; _email: string }
        Returns: boolean
      }
      create_maturity_lead: {
        Args: {
          p_email: string
          p_finalidade: string
          p_nome: string
          p_whatsapp: string
        }
        Returns: {
          access_token: string
          id: string
        }[]
      }
      finalize_maturity_lead: {
        Args: {
          p_competencias: Json
          p_id: string
          p_nivel_maturidade: string
          p_respostas: Json
          p_score_avancado: number
          p_score_basico: number
          p_score_geral: number
          p_score_intermediario: number
          p_token: string
        }
        Returns: boolean
      }
      get_click_density: {
        Args: { end_date?: string; start_date?: string; target_page: string }
        Returns: {
          count: number
          x: number
          y: number
        }[]
      }
      get_cta_stats: {
        Args: { end_date?: string; start_date?: string }
        Returns: {
          cta_location: string
          cta_name: string
          total_clicks: number
          unique_sessions: number
        }[]
      }
      get_maturity_lead: {
        Args: { p_id: string; p_token: string }
        Returns: {
          access_token: string
          competencias: Json | null
          concluido: boolean | null
          created_at: string
          email: string
          finalidade: Database["public"]["Enums"]["finalidade_tipo"]
          id: string
          nivel_maturidade:
            | Database["public"]["Enums"]["maturidade_nivel"]
            | null
          nome: string
          recomendacoes: Json | null
          respostas: Json | null
          score_avancado: number | null
          score_basico: number | null
          score_geral: number | null
          score_intermediario: number | null
          updated_at: string
          whatsapp: string
        }[]
        SetofOptions: {
          from: "*"
          to: "ia_maturity_leads"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_maturity_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          avg_score_geral: number
          total_concluidos: number
        }[]
      }
      get_page_stats: {
        Args: { end_date?: string; start_date?: string }
        Returns: {
          avg_duration: number
          page_path: string
          unique_visitors: number
          views: number
        }[]
      }
      get_press_release_og: {
        Args: { p_slug: string }
        Returns: {
          corpo: string
          created_at: string
          id: string
          link_destino: string
          media_tipo: string
          media_url: string
          nome: string
          titulo: string
        }[]
      }
      get_public_contact_info: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          instagram_url: string
          linkedin_url: string
          whatsapp: string
          youtube_url: string
        }[]
      }
      get_unique_visitors: {
        Args: { end_date?: string; start_date?: string }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      painel_academia: { Args: { p_ate: string; p_de: string }; Returns: Json }
      painel_ads: { Args: { p_ate: string; p_de: string }; Returns: Json }
      registrar_lead_academia: {
        Args: {
          p_email: string
          p_material: string
          p_nome: string
          p_origem?: Json
          p_politica_versao: string
          p_whatsapp: string
        }
        Returns: string
      }
      search_knowledge: {
        Args: {
          match_count?: number
          match_threshold?: number
          query_embedding: string
        }
        Returns: {
          categoria: string
          conteudo: string
          fonte: string
          id: string
          similarity: number
          titulo: string
        }[]
      }
      status_pedido_curso: { Args: { _id: string }; Returns: string }
      tem_acesso_curso: { Args: { _curso: string }; Returns: boolean }
      update_maturity_respostas: {
        Args: { p_id: string; p_respostas: Json; p_token: string }
        Returns: boolean
      }
      valor_pedido_curso: { Args: { _id: string }; Returns: number }
    }
    Enums: {
      app_role: "admin" | "user"
      competencia_tipo:
        | "estrategia"
        | "processos"
        | "dados"
        | "ferramentas"
        | "pessoas"
        | "etica"
        | "seguranca"
        | "governanca"
      finalidade_tipo: "PF" | "PJ"
      maturidade_nivel: "Iniciante" | "Em evolução" | "Avançado"
      nivel_tipo: "BASICO" | "INTERMEDIARIO" | "AVANCADO"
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
  public: {
    Enums: {
      app_role: ["admin", "user"],
      competencia_tipo: [
        "estrategia",
        "processos",
        "dados",
        "ferramentas",
        "pessoas",
        "etica",
        "seguranca",
        "governanca",
      ],
      finalidade_tipo: ["PF", "PJ"],
      maturidade_nivel: ["Iniciante", "Em evolução", "Avançado"],
      nivel_tipo: ["BASICO", "INTERMEDIARIO", "AVANCADO"],
    },
  },
} as const
